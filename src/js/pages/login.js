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
  if (anonymousUserId)
    window.location.href = "/home.html";
}

const observer = new PerformanceObserver((list) => {
  const entries = list.getEntries();

  for (const entry of entries) {
    if (entry.entryType === "navigation" && entry.loadEventEnd > 0) {
      console.log("Página totalmente carregada!");
      console.log(`loadEventEnd: ${entry.loadEventEnd}`);
      // Função
      downloadTimestampMetric();
    }
  }
});

function downloadTimestampMetric()
{
  const current_timestamp = Date.now();
  const blob = new Blob([current_timestamp], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const anchorElement = document.createElement("a");

  anchorElement.href = url;
  anchorElement.download = "pwa_fully_loaded_timestamp.txt";
  anchorElement.click();

  URL.revokeObjectURL(url);
}

// observer.observe({ entryTypes: ["navigation"] });
// window.addEventListener("load", downloadTimestampMetric);
