/* Týden — Service Worker
   Netz zuerst, Zwischenspeicher als Rückfall. So bekommst du Aktualisierungen
   sofort und die App läuft trotzdem offline weiter.
   Anfragen an Google und Anthropic gehen immer direkt ins Netz. */
const CACHE = "tyden-0.18.0";   // mit VERSION in app.js gleichziehen
const SHELL = ["./", "./index.html", "./app.css", "./app.js", "./essen.js", "./backen.js", "./monat.js", "./tasten.js",
               "./notizen.js", "./notizen-fest.js", "./claude.js", "./sync.js", "./github.js", "./rezepte.js", "./datenschutz.html",
               "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (/googleapis|accounts\.google|anthropic|jina|gstatic|api\.github|firebase|firestore/.test(url.hostname)) return;
  if (url.origin !== location.origin) return;

  // Am HTTP-Zwischenspeicher des Browsers vorbei: GitHub Pages erlaubt 10 Minuten
  // Zwischenspeichern, und so kam nach einem Update schon eine alte sync.js zur neuen Seite.
  const frisch = e.request.mode === "navigate"
    ? new Request(e.request.url, {cache: "no-cache", credentials: "same-origin"})
    : new Request(e.request, {cache: "no-cache"});
  e.respondWith(
    fetch(frisch).then(res => {
      if (res && res.ok){
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(hit => hit || caches.match("./index.html")))
  );
});
