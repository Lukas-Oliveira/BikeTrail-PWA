const logoutButton = document.querySelector("button.logout");
logoutButton.addEventListener("click", logoutButtonEvent);
async function logoutButtonEvent()
{
  try
  {
    localStorage.removeItem("anonymousUserId");
    localStorage.removeItem("biketrail-target-destination");

    window.location.href = "/login.html";
  }
  catch(error)
  {
    console.error("Erro ao fazer logout:", error.message);
  }
}

function loadFinishedRoutes()
{
  let currentUserId  = localStorage.getItem("userId") ?? "Anonymous";
  let finishedRoutes = JSON.parse(localStorage.getItem("biketrail-finished-routes"));

  if (finishedRoutes)
  {
    finishedRoutes = finishedRoutes.filter(finishedRoute => finishedRoute.account === currentUserId);
    finishedRoutes.forEach(finishedRoute => renderRouteObject(finishedRoute));
  }
}

function renderRouteObject(route)
{
  const list = document.querySelector("ul.finished-routes");

  const liElement = document.createElement("li");
  const divElement = document.createElement("div")
  divElement.classList.add("finished-route");

  const heading5Element = document.createElement("h5");
  heading5Element.innerText = route.id;
  divElement.appendChild(heading5Element);

  const originLatitudeP = document.createElement("p");
  originLatitudeP.innerText = `Origem Latitude: ${route.startLatitude}`;
  divElement.appendChild(originLatitudeP);

  const originLongitudeP = document.createElement("p");
  originLongitudeP.innerText = `Origem Longitude: ${route.startLongitude}`;
  divElement.appendChild(originLongitudeP);

  const destinationLatitudeP = document.createElement("p");
  destinationLatitudeP.innerText = `Destino Latitude: ${route.endLatitude}`;
  divElement.appendChild(destinationLatitudeP);

  const destinationLongitudeP = document.createElement("p");
  destinationLongitudeP.innerText = `Destino Longitude: ${route.endLongitude}`;
  divElement.appendChild(destinationLongitudeP);

  const distanceP = document.createElement("p");
  distanceP.innerText = `Distância Percorrida: ${route.distance}`;
  divElement.appendChild(distanceP);

  const removeButton = document.createElement("button");
  removeButton.classList.add("remove");
  removeButton.innerText = "Remover";
  divElement.appendChild(removeButton);
  removeButton.addEventListener("click", () => removeFinishedRoute(route));

  liElement.appendChild(divElement);
  list.appendChild(liElement);
}

function removeFinishedRoute(route)
{
  let routeId = route.id;

  let finishedRoutes = JSON.parse(localStorage.getItem("biketrail-finished-routes"));
  finishedRoutes = finishedRoutes.filter(finishedRoute => finishedRoute.id !== routeId);

  localStorage.setItem("biketrail-finished-routes", JSON.stringify(finishedRoutes));
  window.location.reload();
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

loadFinishedRoutes();
