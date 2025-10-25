import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged  } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

const firebaseConfig = {
  apiKey: "AIzaSyDQenb2upq8q5xAzDdstagLlU2cSAGKf6I",
  authDomain: "biketrail-b87e8.firebaseapp.com",
  projectId: "biketrail-b87e8",
  storageBucket: "biketrail-b87e8.firebasestorage.app",
  messagingSenderId: "1037915408821",
  appId: "1:1037915408821:web:41669495c3121e6de831fc",
  measurementId: "G-57J4WQ5V7Q"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Monitora o estado de autenticação
// Verifica se o usuário já está logado ao carregar a página
onAuthStateChanged(auth, onAuthStateChangedEvent);
function onAuthStateChangedEvent(user)
{
  const anonymousUserId = localStorage.getItem("anonymousUserId");

  if (!user && !anonymousUserId)
    window.location.href = "/login.html";
}

let map;
let userLocationMarker;
let originMarker;
let destinationMarker;
let routePolyline;
let isTrackingRoute;

let routeObject = {
  id: "",
  account: "",
  startLatitude: 0.0,
  startLongitude: 0.0,
  endLatitude: 0.0,
  endLongitude: 0.0,
  distance: 0,
  polylinePoints: ""
}

async function initMap()
{
  await google.maps.importLibrary("geometry");

  const position = { lat: -8.050000, lng: -34.900002 };

  map =  new google.maps.Map(document.getElementById("map"), {
    center: position,
    zoom: 12,
    zoomControl: false,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    cameraControl: false
  });

  if (navigator.geolocation)
  {
    navigator.geolocation.watchPosition(position => updateUserLocation(position));
    navigator.geolocation.getCurrentPosition(async position => printRoute(position));
  }
}

function updateUserLocation(position)
{
  const userLocation = {
    lat: position.coords.latitude,
    lng: position.coords.longitude
  };

  if (!userLocationMarker)
  {
    userLocationMarker = new google.maps.Marker({
      position: { lat: userLocation.lat, lng: userLocation.lng },
      map: map,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: "blue",
        fillOpacity: 0.8,
        strokeColor: "white",
        strokeHeight: 2,
      }
    });
  }
  else
    userLocationMarker.setPosition(userLocation);

  map.setCenter(userLocation);
  map.setZoom(15);

  checkIfUserReachedDestination(userLocation);
}

function checkIfUserReachedDestination(userLocation)
{
  let destinationLocation = JSON.parse(localStorage.getItem("biketrail-target-destination"));

  if (destinationLocation != null)
  {
    const userLocationCoordinates = new google.maps.LatLng(userLocation.lat, userLocation.lng);
    const destinationCoordinates  = new google.maps.LatLng(destinationLocation.latitude, destinationLocation.longitude);

    const distance = google.maps.geometry.spherical.computeDistanceBetween(userLocationCoordinates, destinationCoordinates);

    if (distance <= 100)
    {
      openDialog();
      
      isTrackingRoute = false;
      originMarker.setMap(null);
      destinationMarker.setMap(null);
      routePolyline.setMap(null);
      localStorage.removeItem("biketrail-target-destination");

      routeObject.id             = crypto.randomUUID();
      routeObject.account        = getCurrentUser();
      routeObject.startLatitude  = originMarker.getPosition().lat();
      routeObject.startLongitude = originMarker.getPosition().lng();
      routeObject.endLatitude    = destinationMarker.getPosition().lat();
      routeObject.endLongitude   = destinationMarker.getPosition().lng();

      addFinishedRoute(routeObject);
    }
  }
}

function addFinishedRoute(newRoute)
{
  let finishedRoutes = JSON.parse(localStorage.getItem("biketrail-finished-routes"));
  if (!finishedRoutes)
    finishedRoutes = [];

  finishedRoutes.push(newRoute);
  localStorage.setItem("biketrail-finished-routes", JSON.stringify(finishedRoutes));
}

async function printRoute(position)
{
  const userLocation        = { latitude: position.coords.latitude, longitude: position.coords.longitude };
  const destinationLocation = JSON.parse(localStorage.getItem("biketrail-target-destination"));

  if (destinationLocation != null)
  {
    isTrackingRoute = true;
    const origin      = { latitude: userLocation.latitude       , longitude: userLocation.longitude };
    const destination = { latitude: destinationLocation.latitude, longitude: destinationLocation.longitude };

    const decodedPolyline = await calculateRoute(origin, destination);

    originMarker = new google.maps.Marker({
      position: { lat: origin.latitude, lng: origin.longitude },
      map: map,
      title: "Ponto de Partida"
    });
    destinationMarker = new google.maps.Marker({
      position: { lat: destination.latitude, lng: destination.longitude },
      map: map,
      title: "Ponto de Chegada"
    });
    routePolyline = new google.maps.Polyline({
      path: decodedPolyline,
      strokeColor: "#00A5E0",
      strokeOpacity: 1.0,
      strokeWeight: 4,
      map: map
    });
  }
}

async function calculateRoute(origin, destination)
{
  const requestHeaders = {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": "AIzaSyCgQJFeMTvdfuwlFtSanMsg5R9y5-FAZdE",
    "X-Goog-FieldMask": "routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline"
  };
  const requestBody = {
    origin: {
      location: {
        latLng: {
          latitude: origin.latitude,
          longitude: origin.longitude
        }
      }
    },
    destination: {
      location: {
        latLng: {
          latitude: destination.latitude,
          longitude: destination.longitude
        }
      }
    },
    travelMode: "BICYCLE",
    computeAlternativeRoutes: false,
    languageCode: "pt-BR",
    units: "METRIC"
  };

  const response = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", { method: "POST", headers: { ...requestHeaders }, body: JSON.stringify(requestBody)});
  const data = await response.json();

  if (String(response.status).startsWith("4"))
  {
    throw new Error(`Erro do cliente: status ${response.status} - ${response.statusText}`);
  }

  routeObject.distance = data.routes[0].distanceMeters;
  routeObject.polylinePoints = data.routes[0].polyline.encodedPolyline;

  const encodedPolyline = data.routes[0].polyline.encodedPolyline
  const decodedPolyline = google.maps.geometry.encoding.decodePath(encodedPolyline);

  return decodedPolyline;
}

function openDialog()
{
  document.getElementById("dialog").style.display = "flex";
}

const dialogButton = document.querySelector("div#dialog > div.dialog-box > button");
dialogButton.addEventListener("click", () => closeDialog());
function closeDialog()
{
  document.getElementById("dialog").style.display = "none";
}

function getCurrentUser()
{
  const userId = localStorage.getItem("userId");
  return (userId !== null) ? userId : "Anonymous";
}

function loadGoogleMaps()
{
  const scriptElement = document.createElement("script");

  scriptElement.src    = "https://maps.googleapis.com/maps/api/js?key=AIzaSyCgQJFeMTvdfuwlFtSanMsg5R9y5-FAZdE";
  scriptElement.async  = true;
  scriptElement.defer  = true;
  scriptElement.onload = initMap;

  document.head.appendChild(scriptElement);
}

const homeTabButton    = document.querySelector("button.home-tab");
const searchTabButton  = document.querySelector("button.search-tab");
const accountTabButton = document.querySelector("button.account-tab");

searchTabButton.addEventListener("click", () => window.location.href = "/search.html");
accountTabButton.addEventListener("click", () => window.location.href = "/account.html");

loadGoogleMaps();
