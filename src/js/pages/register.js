import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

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
  if(user) window.location.href = "/home.html";
}

const registerButton = document.querySelector("button.submit");
registerButton.addEventListener("click", registerUserEvent);
async function registerUserEvent()
{
  const emailInput    = document.querySelector("input.email-input");
  const passwordInput = document.querySelector("input.password-input");

  const email    = emailInput.value;
  const password = passwordInput.value;

  try
  {
    await createUserWithEmailAndPassword(auth, email, password);
    window.location.href = "/login.html";
  }
  catch(error)
  {
    let message = "Ocorreu um erro ao registrar o usuário. Por favor, tente novamente.\n";

    switch (error.code)
    {
      case "auth/email-already-in-use":
        message += "Este e-mail já está em uso. Por favor, use outro.";
        break;
      case "auth/invalid-email":
        message += "O formato do e-mail é inválido.";
        break;
      case "auth/weak-password":
        message += "A senha deve ter pelo menos 6 caracteres.";
        break;
    }
  }
}

const backButton = document.querySelector("button.back-button");
backButton.addEventListener("click", () => window.location.href = "/login.html");

window.addEventListener("load", checkIfLoggedUser);
function checkIfLoggedUser()
{
  const anonymousUserId = localStorage.getItem("anonymousUserId");
  const userId          = localStorage.getItem("userId");

  if (anonymousUserId || userId)
    window.location.href = "/home.html";
}
