// Service worker WattSense
// Data selalu diambil langsung dari jaringan agar angka tetap real-time.
// Fetch handler diperlukan agar aplikasi bisa dipasang dan dibungkus menjadi APK.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Hanya tangani GET, metode lain langsung diteruskan
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      new Response(
        "<!DOCTYPE html><html lang='id'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><body style='font-family:sans-serif;padding:24px;color:#0f172a'><h2>Tidak ada koneksi internet</h2><p>WattSense membutuhkan koneksi untuk mengambil data terbaru. Periksa jaringan Anda, lalu muat ulang halaman.</p></body></html>",
        {
          status: 503,
          headers: { "Content-Type": "text/html; charset=utf-8" }
        }
      )
    )
  );
});