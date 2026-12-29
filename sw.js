/* Menyimpan salinan supaya situs tetap terbuka tanpa internet. Selalu mencoba versi terbaru dulu,
   jadi pengunjung lama ikut mendapat perbaikan. Naikkan angka di SIMPANAN setiap kali mengganti situs. */
const SIMPANAN = "muko-13";
const BERKAS = ["./", "merek.js", "css/gaya.css", "js/jepang.js", "js/jlpt-baca.js", "js/simpan.js", "js/muko.js", "js/pemandangan.js", "js/tampil.js", "js/logika.js", "js/kuis.js", "js/halaman.js", "js/jlpt.js", "js/app.js", "data/huruf.js", "data/komponen.js", "data/komponen-2.js", "data/kanji.js", "data/kanji-n4.js", "data/kanji-n3.js", "data/kanji-n2.js", "data/kosakata.js", "data/kosakata-n5.js", "data/pola-n5.js", "data/kalimat-n5.js", "data/kosakata-n4.js", "data/pola-n4.js", "data/kalimat-n4.js", "data/kosakata-n3.js", "data/pola-n3.js", "data/kalimat-n3.js", "data/kosakata-n2.js", "data/pola-n2.js", "data/kalimat-n2.js", "data/percakapan.js", "data/jlpt-n5.js", "data/jlpt-n4.js", "data/jlpt-n3.js", "data/jlpt-n2.js", "data/goresan.js", "data/goresan-n4.js", "data/goresan-n3.js", "data/goresan-n2.js"];
const HURUF = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(SIMPANAN).then(c => c.addAll(BERKAS.map(x => new Request(x, { cache: "reload" })))).catch(() => { })); });
/* hanya menghapus simpanan lama milik situs ini, bukan milik situs lain di alamat yang sama */
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("muko-") && x !== SIMPANAN).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url), sendiri = q.url.startsWith(self.registration.scope);
  if (q.method !== "GET" || !(sendiri || HURUF.includes(u.origin))) return;
  const halaman = q.mode === "navigate";
  e.respondWith((async () => {
    try {
      const r = await (sendiri && !halaman ? fetch(q, { cache: "no-cache" }) : fetch(q));
      if ((r.ok && !u.search) || (!sendiri && (r.ok || r.type === "opaque"))) { const s = r.clone(); e.waitUntil(caches.open(SIMPANAN).then(c => c.put(q, s)).catch(() => { })); }
      return r;
    } catch (x) {
      const c = await caches.open(SIMPANAN);
      return (await c.match(q, { ignoreSearch: sendiri })) || (halaman && await c.match("./")) || Response.error();
    }
  })());
});
