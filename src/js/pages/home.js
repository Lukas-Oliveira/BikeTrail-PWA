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

const homeTabButton    = document.querySelector("button.home-tab");
const searchTabButton  = document.querySelector("button.search-tab");
const accountTabButton = document.querySelector("button.account-tab");

searchTabButton.addEventListener("click", () => window.location.href = "/search.html");
accountTabButton.addEventListener("click", () => window.location.href = "/account.html");
