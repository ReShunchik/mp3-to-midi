/**
 * Cross-origin isolation on hosts that cannot send headers (GitHub Pages). Without it
 * onnxruntime runs on one thread, which is far too slow without a GPU. Only the page and its
 * scripts pass through here; models and requests to other sites are not touched.
 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (new URL(r.url).origin !== location.origin || !["document", "script", "worker"].includes(r.destination)) return;
  e.respondWith(fetch(r).then((res) => {
    if (res.type === "opaqueredirect" || res.status === 0) return res;
    const headers = new Headers(res.headers);
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
    headers.set("Cross-Origin-Embedder-Policy", "require-corp");
    headers.set("Cross-Origin-Resource-Policy", "same-origin");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  }));
});
