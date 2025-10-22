const CACHE_NAME = "biketrail-v1.09";

const FILES_TO_CACHE = [
  "/account.html",
  "/home.html",
  "/login.html",
  "/register.html",
  "/search.html",
  "/css/account.min.css",
  "/css/home.min.css",
  "/css/login.min.css",
  "/css/register.min.css",
  "/css/search.min.css",
  "/icons/icone-48.png",
  "/icons/icone-96.png",
  "/icons/icone-144.png",
  "/img/account-tab-icon.png",
  "/img/activated-account-tab-icon.png",
  "/img/activated-home-tab-icon.png",
  "/img/activated-search-tab-icon.png",
  "/img/arrow-left.png",
  "/img/arrow-right.png",
  "/img/back-button.png",
  "/img/Cycle-Path-Picture.png",
  "/img/deactivated-account-tab-icon.png",
  "/img/deactivated-home-tab-icon.png",
  "/img/deactivated-search-tab-icon.png",
  "/img/home-tab-icon.png",
  "/img/profile_user_icon.png",
  "/img/search-tab-icon.png",
  "/js/account.min.js",
  "/js/home.min.js",
  "/js/login.min.js",
  "/js/register.min.js",
  "/js/search.min.js",
  "/manifest/manifest.json"
];

self.addEventListener("install", event => {
  console.log("Service Worker: Instalando...");

  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("Service Worker: Arquivos Cacheados");
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

self.addEventListener("activate", event => {
  console.log("Service Worker: Ativando...");

  event.waitUntil(
    caches.keys().then(keys => 
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log("Service Worker: Removendo cache antigo");
            return caches.delete(key);
          }
        })
      )
    )
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
