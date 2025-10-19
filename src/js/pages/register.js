// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"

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

// Botão para voltar à página de 'Login'
const backButton = document.querySelector("button.back-button");
backButton.addEventListener("click", () => window.location.href = "/login.html");

// Registro de usuário
const emailInput = document.querySelector("input.email-input");
const passwordInput = document.querySelector("input.password-input");
const submitButton = document.querySelector("button.submit");

submitButton.addEventListener("click", async () => {

  const email    = emailInput.value;
  const password = passwordInput.value;

  try
  {
    // Tenta criar o usuário com e-mail e senha
    const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredentials.user;
    console.log("Usuário registrado com sucesso:", user);

    // Redirecione o usuário
    alert("Cadastro realizado com sucesso!");
    window.location.href = "/login.html";
  }
  catch(error)
  {
    let message = "Ocorreu um erro ao registrar. Por favor, tente novamente.";

    switch (error.code)
    {
      case "auth/email-already-in-use":
        message = "Este e-mail já está em uso. Por favor, use outro.";
        break;

      case "auth/invalid-email":
        message = "O formato do e-mail é inválido.";
        break;

      case "auth/weak-password":
        message = "A senha deve ter pelo menos 6 caracteres.";
        break;
      
      default:
        console.error("Erro de registro:", error.message);
        break;
    }
  }
});

// Monitora o estado de autenticação
// Isso verifica se o usuário já está logado ao carregar a página
onAuthStateChanged(auth, (user) => {
  if (user)
  {
    // Usuário está logado
    console.log("Usuário já logado:", user.email);
    // Redirecione para uma página
    window.location.href = "/home.html";
  }
  else
  {
    // Usuário não está logado
    console.log("Nenhum usuário logado.");
  }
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
