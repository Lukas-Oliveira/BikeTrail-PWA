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
