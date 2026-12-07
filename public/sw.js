/* Kahi service worker (scope /)
 * - Makes the app installable and quick to open from the home screen.
 * - Receives a photo shared from the Gallery (share_target).
 * - Keeps the Google fonts it has used, so posts still render offline.
 * - Never caches the AI route.
 */
const CACHE = "kh-shell-v2";
const FONTS = "kh-fonts-v2";
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("kh-") && ![CACHE, FONTS, "kh-share"].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);

  // Google Fonts: keep a copy of every stylesheet and font file used.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    // Keep only replies that really loaded (never an error page), and use the saved copy when offline.
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }
      catch { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  if (url.pathname === "/share" && e.request.method === "POST") {
    e.respondWith((async () => {
      try {
        const form = await e.request.formData();
        const file = form.getAll("media").find(f => f && f.size);
        const c = await caches.open("kh-share");
        await c.delete("/shared-photo");
        if (file) await c.put("/shared-photo", new Response(file, { headers: { "content-type": file.type || "image/jpeg" } }));
      } catch {}
      return Response.redirect("/?shared=1", 303);
    })());
    return;
  }

  if (e.request.method !== "GET" || url.pathname.startsWith("/api/")) return;

  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put("/", copy)); return r; })
        .catch(() => caches.match("/"))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
