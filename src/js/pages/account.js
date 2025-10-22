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

    await signOut(auth);
    window.location.href = "/login.html";
  }
  catch(error)
  {
    consoler.error("Erro ao fazer logout:", error.message);
  }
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
