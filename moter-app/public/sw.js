// Service worker بسيط لتخزين الـ App Shell مؤقتًا (offline-first خفيف).
// ملاحظة: عند استخدام "npm run build" فإن vite-plugin-pwa يولّد sw.js أكثر
// اكتمالًا تلقائيًا (يشمل كل ملفات build). هذا الملف بديل يدوي بسيط
// إن أردت التحكم يدويًا بدل الاعتماد على الإضافة.

const CACHE_NAME = "moter-shell-v1";
const APP_SHELL = ["/", "/index.html", "/manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first للتنقل، Cache-first للأصول الثابتة
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match("/index.html"))
    );
    return;
  }
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  );
});
