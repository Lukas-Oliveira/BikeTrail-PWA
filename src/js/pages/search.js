const homeTabButton    = document.querySelector("button.home-tab");
const searchTabButton  = document.querySelector("button.search-tab");
const accountTabButton = document.querySelector("button.account-tab");

homeTabButton.addEventListener("click", () => window.location.href = "/home.html");
accountTabButton.addEventListener("click", () => window.location.href = "/account.html");

function initAutocomplete()
{
  let inputTargetDestination = document.querySelector("div.search-container > input.target-destination");

  const autocomplete = new google.maps.places.Autocomplete(inputTargetDestination, {
    componentRestrictions: { country: "br" },
    fields: ["place_id", "geometry", "name", "formatted_address"]
  });

  autocomplete.addListener("place_changed", () => {
    const place = autocomplete.getPlace();
    saveDestination(
      {
        latitude : place.geometry.location.lat(),
        longitude: place.geometry.location.lng(),
        name     : place.name
      }
    );
  });
}

function saveDestination(destinationTarget)
{
  const destination = {
    latitude: destinationTarget.latitude,
    longitude: destinationTarget.longitude,
    name: destinationTarget.name
  };
  localStorage.setItem("biketrail-target-destination", JSON.stringify(destination));
  window.location.href = "/home.html";
}

function loadGooglePlaces()
{
  const scriptElement = document.createElement("script");

  scriptElement.src    = `https://maps.googleapis.com/maps/api/js?key=${API_CREDENTIAL}&libraries=places`;
  scriptElement.async  = true;
  scriptElement.defer  = true;
  scriptElement.onload = initAutocomplete;

  document.head.appendChild(scriptElement);
}

loadGooglePlaces();
