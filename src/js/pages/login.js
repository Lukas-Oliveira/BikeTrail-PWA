// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged  } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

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

// Botão para ir à página de 'Registro'
const registerButton = document.querySelector("button.register");
registerButton.addEventListener("click", () => window.location.href = "/register.html");

// Login de usuário
const emailInput    = document.querySelector("input.email-input");
const passwordInput = document.querySelector("input.password-input");
const submitButton  = document.querySelector("button.submit");

// Monitora o estado de autenticação
// Isso verifica se o usuário já está logado ao carregar a página
onAuthStateChanged(auth, (user) => {
  if (user)
  {
    // Redirecione para uma página
    localStorage.setItem("userId", user.email);
    window.location.href = "/home.html";
  }
  else
  {
    // Usuário não está logado
    console.log("Nenhum usuário logado.");
  }
});

submitButton.addEventListener("click", async () => {
  try
  {
    const email = emailInput.value;
    const password = passwordInput.value;

    // Tenta fazer login com e-mail e senha
    const userCredentials = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredentials.user;
    console.log("Login realizado com sucesso:", user);

    // Redirecione o usuário para uma página protegida após o login
    // alert("Login realizado com sucesso! Você será redirecionado.");
    window.location.href = "/home.html";
  }
  catch(error)
  {
    // Captura e exibe erros
    let message = "Ocorreu um erro ao fazer login. Por favor, tente novamente.";

    switch (error.code)
    {
      case "auth/invalid-email":
        message = "E-mail inválido. Por favor, verifique o formato.";
        break;
      
      case "auth/user-disabled":
        message = "Esta conta foi desativada.";
        break;
      
      case "auth/user-not-found":
        message = "Nenhum usuário encontrada com este e-mail.";
        break;
      
      case "auth/wrong-password":
        message = "Senha incorreta.";
        break;
      
      default:
        console.error("Erro de login:", error.message);
        break;
    }
  }
});

if ("serviceWorker" in navigator)
{
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(reg => console.log("Service Worker registrado!", reg))
      .catch(err => console.error("Erro no Service Worker", err));
  });
}

const anonymousLoginButton = document.querySelector("button.anonymous-login");
anonymousLoginButton.addEventListener("click", () => {
  const anonymousUserId = crypto.randomUUID();
  localStorage.setItem("anonymousUserId", anonymousUserId);
  window.location.href = "/home.html";
});

function checkIfLoggedUser()
{
  const anonymousUserId = localStorage.getItem("anonymousUserId");
  const userId          = localStorage.getItem("userId");

  if (anonymousUserId || userId)
  {
    window.location.href = "/home.html";
  }
}

window.addEventListener("load", checkIfLoggedUser);
