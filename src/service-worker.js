const CACHE_NAME     = "biketrail-v1.23";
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
  "/js/account.min.js",
  "/js/home.min.js",
  "/js/login.min.js",
  "/js/register.min.js",
  "/js/search.min.js",
  "/icons/icone-48.png",
  "/icons/icone-96.png",
  "/icons/icone-144.png",
  "/img/activated-account-tab-icon.png",
  "/img/activated-home-tab-icon.png",
  "/img/activated-search-tab-icon.png",
  "/img/arrow-left.png",
  "/img/arrow-right.png",
  "/img/Cycle-Path-Picture.png",
  "/img/deactivated-account-tab-icon.png",
  "/img/deactivated-home-tab-icon.png",
  "/img/deactivated-search-tab-icon.png",
  "/img/profile_user_icon.png"
];

self.addEventListener("install", event => {
  console.log("[Service Worker] Instalando...");

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log("[Service Worker] Pré-cache de recursos...");
        return cache.addAll(FILES_TO_CACHE).catch(error => console.error("[Service Worker] Falha no pré-cache:", error));
      })
      .then(() => {
        console.log("[Service Worker] Instalação concluída...");
      })
      .catch(error => {
        console.error("[Service Worker] Erro durante a instalação...");
        throw error;
      })
  )

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  console.log("[Service Worker] Ativando...");

  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    })
    .then(() => self.clients.claim())
    .then(() => console.log("[Service Worker] Pronto para interceptar requisições..."))
    .catch(error => {
      console.error("[Service Worker] Erro durante ativação do service-worker:", error);
      throw error;
    })
  );
});

// Estratégia Network-First
self.addEventListener("fetch", async event => {
  const request = event.request;
  const url     = new URL(request.url);

  // Ignora requisições que não são do tipo 'GET' e
  if (request.method !== "GET")
    return;

  event.respondWith(
    fetch(event.request)
      .then(networkResponse => {
        const clone = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});

// Estratégia Cache-First
/*
  self.addEventListener("fetch", async event => {
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        // Se estiver no cache, retorna imediatamente
        if (cachedResponse)
          return cachedResponse;

        // Caso contrário, busca na rede
        return fetch(event.request).then(networkResponse => {
          // Salva a resposta nova no cache para uso futuro
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        });
      })
    );
  });
*/
