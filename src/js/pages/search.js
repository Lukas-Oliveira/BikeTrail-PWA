import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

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

const homeTabButton    = document.querySelector("button.home-tab");
const searchTabButton  = document.querySelector("button.search-tab");
const accountTabButton = document.querySelector("button.account-tab");

homeTabButton.addEventListener("click", () => window.location.href = "/home.html");
accountTabButton.addEventListener("click", () => window.location.href = "/account.html");

function initAutocomplete()
{
  let inputTargetDestination = document.querySelector("div.search-container > input.target-destination");

  const autocomplete = new google.maps.places.Autocomplete(inputTargetDestination, {
    componentRestrictions: { country: "br" },
    fields: ["place_id", "geometry", "name", "formatted_address"]
  });

  autocomplete.addListener("place_changed", () => {
    const place = autocomplete.getPlace();
    saveDestination(
      {
        latitude : place.geometry.location.lat(),
        longitude: place.geometry.location.lng(),
        name     : place.name
      }
    );
  });
}

function saveDestination(destinationTarget)
{
  const destination = {
    latitude: destinationTarget.latitude,
    longitude: destinationTarget.longitude,
    name: destinationTarget.name
  };
  localStorage.setItem("biketrail-target-destination", JSON.stringify(destination));
  window.location.href = "/home.html";
}

function loadGooglePlaces()
{
  const scriptElement = document.createElement("script");

  scriptElement.src    = "https://maps.googleapis.com/maps/api/js?key=AIzaSyCgQJFeMTvdfuwlFtSanMsg5R9y5-FAZdE&libraries=places";
  scriptElement.async  = true;
  scriptElement.defer  = true;
  scriptElement.onload = initAutocomplete;

  document.head.appendChild(scriptElement);
}

loadGooglePlaces();
