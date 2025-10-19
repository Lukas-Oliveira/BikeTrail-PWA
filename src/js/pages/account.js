// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, onAuthStateChanged, signOut  } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQenb2upq8q5xAzDdstagLlU2cSAGKf6I",
  authDomain: "biketrail-b87e8.firebaseapp.com",
  projectId: "biketrail-b87e8",
  storageBucket: "biketrail-b87e8.firebasestorage.app",
  messagingSenderId: "1037915408821",
  appId: "1:1037915408821:web:41669495c3121e6de831fc",
  measurementId: "G-57J4WQ5V7Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

const logoutButton = document.querySelector("button.logout");

onAuthStateChanged(auth, user => {

  const anonymousUserId = localStorage.getItem("anonymousUserId");

  if(!user && anonymousUserId === null)
  {
    // Se não houver usuário logado, redireciona para a página de login
    console.log("Nenhum usuário logado. Redirecionado para login.");
    window.location.href = "/login.html";
  }
  else
  {
    console.log("Usuário logado:", user.email);
  }
});

logoutButton.addEventListener("click", async () => {
  try
  {
    localStorage.removeItem("anonymousUserId");
    localStorage.removeItem("userId");

    await signOut(auth);
    window.location.href = "/login.html";
  }
  catch(error)
  {
    console.error("Erro ao fazer logout:", error.message);
    alert("Não foi possível sair. Tente novamente.");
  }
});

const homeTabButton    = document.querySelector("button.home-tab");
const searchTabButton  = document.querySelector("button.search-tab");
const accountTabButton = document.querySelector("button.account-tab");

homeTabButton.addEventListener("click", () => window.location.href = "/home.html");
searchTabButton.addEventListener("click", () => window.location.href = "/search.html");

function loadProfileId()
{
  const profileIdElement = document.querySelector("div.profile-container > h3");
  const currentUserId = localStorage.getItem("userId") ?? "Anonymous";

  profileIdElement.textContent = currentUserId;
}

window.onload = loadProfileId;
