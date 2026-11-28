/* Fonctionne hors connexion : garde une copie de l'appli sur le téléphone. */
const CACHE = "carnet-v3", META = "carnet-meta";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== META).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Réseau d'abord (pour les mises à jour), copie locale si hors connexion
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match("index.html"))));
});

/* Rappel quotidien : Chrome Android réveille le service worker ~1×/jour (moment choisi par Chrome). */
const pad = n => String(n).padStart(2, "0");
const keyOf = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
async function meta(path, value) {
  const c = await caches.open(META);
  if (value !== undefined) return c.put(path, new Response(value));
  const r = await c.match(path); return r ? r.text() : null;
}
async function maybeNotify() {
  const now = new Date(), today = keyOf(now);
  if ((await meta("./__notified")) === today) return;
  const days = new Set(JSON.parse((await meta("./__days")) || "[]"));
  // Le matin, on parle d'hier ; à partir de midi, d'aujourd'hui
  const y = new Date(now); y.setDate(y.getDate() - 1);
  const target = now.getHours() < 12 ? keyOf(y) : today;
  if (days.has(target)) return;
  await self.registration.showNotification("Mon petit carnet", {
    body: target === today ? "Tu n'as encore rien noté aujourd'hui 🌸" : "Tu n'as rien noté hier 🌸",
    icon: "icon-192.png", badge: "icon-192.png", tag: "rappel"
  });
  await meta("./__notified", today);
}
self.addEventListener("periodicsync", e => { if (e.tag === "rappel-quotidien") e.waitUntil(maybeNotify()); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => ws.length ? ws[0].focus() : clients.openWindow("./")));
});
