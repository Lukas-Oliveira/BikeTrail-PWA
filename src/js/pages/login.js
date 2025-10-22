import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged  } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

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
  if(user)
  {
    localStorage.setItem("userId", user.email);
    window.location.href = "/home.html";
  }
}

const loginButton  = document.querySelector("button.submit");
loginButton.addEventListener("click", logintButtonEvent);
async function logintButtonEvent()
{
  const emailInput    = document.querySelector("input.email-input");
  const passwordInput = document.querySelector("input.password-input");
  
  const email    = emailInput.value;
  const password = passwordInput.value;
  
  try
  {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "/home.html";
  }
  catch(error)
  {
    let message = "Ocorreu um erro ao fazer login. Por favor, tente novamente.\n";

    switch(error.code)
    {
      case "auth/invalid-email":
        message += "E-mail inválido. Por favor, verifique o formato.";
        break;
      case "auth/user-disabled":
        message += "Esta conta foi desativada.";
        break;
      case "auth/user-not-found":
        message += "Nenhum usuário encontrado com este e-mail.";
        break;
      case "auth/wrong-password":
        message += "Senha incorreta.";
        break;
    }

    console.error("Erro ao efetuar login:", message);
  }
}

const anonymousLoginButton = document.querySelector("button.anonymous-login");
anonymousLoginButton.addEventListener("click", anonymousLoginButtonEvent);
function anonymousLoginButtonEvent()
{
  const anonymousUserId = crypto.randomUUID();
  localStorage.setItem("anonymousUserId", anonymousUserId);
  window.location.href = "/home.html";
}

const registerButton = document.querySelector("button.register");
registerButton.addEventListener("click", () => window.location.href = "/register.html");

// Verifica se o recurso de Service Worker está habilitado
// no navegador. Caso esteja habilitado, registra um
// Service Worker.
if ("serviceWorker" in navigator)
{
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(_ => console.log("Service Worker registrado!"))
      .catch(err => console.error("Erro no Service Worker", err));
  });
}

window.addEventListener("load", checkIfLoggedUser);
function checkIfLoggedUser()
{
  const anonymousUserId = localStorage.getItem("anonymousUserId");
  const userId          = localStorage.getItem("userId");

  if (anonymousUserId || userId)
    window.location.href = "/home.html";
}
