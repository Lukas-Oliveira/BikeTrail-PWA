import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut  } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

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

onAuthStateChanged(auth, onAuthStateChangedEvent);
function onAuthStateChangedEvent(user)
{
  const anonymousUserId = localStorage.getItem("anonymousUserId");

  if (!user && !anonymousUserId)
    window.location.href = "/login.html";
}

const logoutButton = document.querySelector("button.logout");
logoutButton.addEventListener("click", logoutButtonEvent);
async function logoutButtonEvent()
{
  try
  {
    localStorage.removeItem("anonymousUserId");
    localStorage.removeItem("userId");
    localStorage.removeItem("biketrail-target-destination");

    await signOut(auth);
    window.location.href = "/login.html";
  }
  catch(error)
  {
    consoler.error("Erro ao fazer logout:", error.message);
  }
}

function loadFinishedRoutes()
{
  let currentUserId  = localStorage.getItem("userId") ?? "Anonymous";
  let finishedRoutes = JSON.parse(localStorage.getItem("biketrail-finished-routes"));

  finishedRoutes = finishedRoutes.filter(finishedRoute => finishedRoute.account === currentUserId);

  if (finishedRoutes)
    finishedRoutes.forEach(finishedRoute => renderRouteObject(finishedRoute));
}

function renderRouteObject(route)
{
  const list = document.querySelector("ul.finished-routes");

  const liElement = document.createElement("li");
  const divElement = document.createElement("div")
  divElement.classList.add("finished-route");

  const heading5Element = document.createElement("h5");
  heading5Element.innerText = route.id;
  divElement.appendChild(heading5Element);

  const originLatitudeP = document.createElement("p");
  originLatitudeP.innerText = `Origem Latitude: ${route.startLatitude}`;
  divElement.appendChild(originLatitudeP);

  const originLongitudeP = document.createElement("p");
  originLongitudeP.innerText = `Origem Longitude: ${route.startLongitude}`;
  divElement.appendChild(originLongitudeP);

  const destinationLatitudeP = document.createElement("p");
  destinationLatitudeP.innerText = `Destino Latitude: ${route.endLatitude}`;
  divElement.appendChild(destinationLatitudeP);

  const destinationLongitudeP = document.createElement("p");
  destinationLongitudeP.innerText = `Destino Longitude: ${route.endLongitude}`;
  divElement.appendChild(destinationLongitudeP);

  const distanceP = document.createElement("p");
  distanceP.innerText = `Distância Percorrida: ${route.distance}`;
  divElement.appendChild(distanceP);

  const removeButton = document.createElement("button");
  removeButton.classList.add("remove");
  removeButton.innerText = "Remover";
  divElement.appendChild(removeButton);
  removeButton.addEventListener("click", () => removeFinishedRoute(route));

  liElement.appendChild(divElement);
  list.appendChild(liElement);
}

function removeFinishedRoute(route)
{
  let routeId = route.id;

  let finishedRoutes = JSON.parse(localStorage.getItem("biketrail-finished-routes"));
  finishedRoutes = finishedRoutes.filter(finishedRoute => finishedRoute.id !== routeId);

  localStorage.setItem("biketrail-finished-routes", JSON.stringify(finishedRoutes));
  window.location.reload();
}

const homeTabButton    = document.querySelector("button.home-tab");
const searchTabButton  = document.querySelector("button.search-tab");
const accountTabButton = document.querySelector("button.account-tab");

homeTabButton.addEventListener("click", () => window.location.href = "/home.html");
searchTabButton.addEventListener("click", () => window.location.href = "/search.html");

window.addEventListener("load", loadProfileIdEvent);
function loadProfileIdEvent()
{
  const profileIdElement = document.querySelector("div.profile-container > h3");
  const currentUserId    = localStorage.getItem("userId") ?? "Anonymous";

  profileIdElement.textContent = currentUserId;
}

loadFinishedRoutes();
