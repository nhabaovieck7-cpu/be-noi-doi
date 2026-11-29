/* Bé Nói Đôi service worker — precache app + neural MP3s for offline use */
const CACHE = 'be-noi-doi-v1';
const ASSETS = [
  "./audio/ja/akachan.mp3",
  "./audio/ja/arigatou.mp3",
  "./audio/ja/ashi.mp3",
  "./audio/ja/atama.mp3",
  "./audio/ja/baibai.mp3",
  "./audio/ja/banana.mp3",
  "./audio/ja/buta.mp3",
  "./audio/ja/choucho.mp3",
  "./audio/ja/fuku.mp3",
  "./audio/ja/gohan.mp3",
  "./audio/ja/gomenne.mp3",
  "./audio/ja/ha.mp3",
  "./audio/ja/hamigaki.mp3",
  "./audio/ja/hiza.mp3",
  "./audio/ja/ichigo.mp3",
  "./audio/ja/inu.mp3",
  "./audio/ja/itadakimasu.mp3",
  "./audio/ja/juusu.mp3",
  "./audio/ja/kaeru.mp3",
  "./audio/ja/kami.mp3",
  "./audio/ja/kazoku.mp3",
  "./audio/ja/konnichiwa.mp3",
  "./audio/ja/kuchi.mp3",
  "./audio/ja/kuma.mp3",
  "./audio/ja/me.mp3",
  "./audio/ja/mimi.mp3",
  "./audio/ja/miruku.mp3",
  "./audio/ja/misoshiru.mp3",
  "./audio/ja/mizu.mp3",
  "./audio/ja/neko.mp3",
  "./audio/ja/nenne.mp3",
  "./audio/ja/niwatori.mp3",
  "./audio/ja/obaasan.mp3",
  "./audio/ja/obachan.mp3",
  "./audio/ja/ofuro.mp3",
  "./audio/ja/ohana.mp3",
  "./audio/ja/ohayou.mp3",
  "./audio/ja/oishii.mp3",
  "./audio/ja/ojichan.mp3",
  "./audio/ja/ojiisan.mp3",
  "./audio/ja/okaasan.mp3",
  "./audio/ja/okashi.mp3",
  "./audio/ja/onaka.mp3",
  "./audio/ja/oneechan.mp3",
  "./audio/ja/onigiri.mp3",
  "./audio/ja/oniichan.mp3",
  "./audio/ja/otousan.mp3",
  "./audio/ja/oyasumi.mp3",
  "./audio/ja/pan.mp3",
  "./audio/ja/ringo.mp3",
  "./audio/ja/sakana.mp3",
  "./audio/ja/saru.mp3",
  "./audio/ja/sensei.mp3",
  "./audio/ja/tamago.mp3",
  "./audio/ja/te.mp3",
  "./audio/ja/toire.mp3",
  "./audio/ja/tomodachi.mp3",
  "./audio/ja/tori.mp3",
  "./audio/ja/uma.mp3",
  "./audio/ja/usagi.mp3",
  "./audio/ja/ushi.mp3",
  "./audio/ja/yasai.mp3",
  "./audio/ja/yubi.mp3",
  "./audio/ja/zou.mp3",
  "./audio/manifest.json",
  "./audio/vi/akachan.mp3",
  "./audio/vi/arigatou.mp3",
  "./audio/vi/ashi.mp3",
  "./audio/vi/atama.mp3",
  "./audio/vi/baibai.mp3",
  "./audio/vi/banana.mp3",
  "./audio/vi/buta.mp3",
  "./audio/vi/choucho.mp3",
  "./audio/vi/fuku.mp3",
  "./audio/vi/gohan.mp3",
  "./audio/vi/gomenne.mp3",
  "./audio/vi/ha.mp3",
  "./audio/vi/hamigaki.mp3",
  "./audio/vi/hiza.mp3",
  "./audio/vi/ichigo.mp3",
  "./audio/vi/inu.mp3",
  "./audio/vi/itadakimasu.mp3",
  "./audio/vi/juusu.mp3",
  "./audio/vi/kaeru.mp3",
  "./audio/vi/kami.mp3",
  "./audio/vi/kazoku.mp3",
  "./audio/vi/konnichiwa.mp3",
  "./audio/vi/kuchi.mp3",
  "./audio/vi/kuma.mp3",
  "./audio/vi/me.mp3",
  "./audio/vi/mimi.mp3",
  "./audio/vi/miruku.mp3",
  "./audio/vi/misoshiru.mp3",
  "./audio/vi/mizu.mp3",
  "./audio/vi/neko.mp3",
  "./audio/vi/nenne.mp3",
  "./audio/vi/niwatori.mp3",
  "./audio/vi/obaasan.mp3",
  "./audio/vi/obachan.mp3",
  "./audio/vi/ofuro.mp3",
  "./audio/vi/ohana.mp3",
  "./audio/vi/ohayou.mp3",
  "./audio/vi/oishii.mp3",
  "./audio/vi/ojichan.mp3",
  "./audio/vi/ojiisan.mp3",
  "./audio/vi/okaasan.mp3",
  "./audio/vi/okashi.mp3",
  "./audio/vi/onaka.mp3",
  "./audio/vi/oneechan.mp3",
  "./audio/vi/onigiri.mp3",
  "./audio/vi/oniichan.mp3",
  "./audio/vi/otousan.mp3",
  "./audio/vi/oyasumi.mp3",
  "./audio/vi/pan.mp3",
  "./audio/vi/ringo.mp3",
  "./audio/vi/sakana.mp3",
  "./audio/vi/saru.mp3",
  "./audio/vi/sensei.mp3",
  "./audio/vi/tamago.mp3",
  "./audio/vi/te.mp3",
  "./audio/vi/toire.mp3",
  "./audio/vi/tomodachi.mp3",
  "./audio/vi/tori.mp3",
  "./audio/vi/uma.mp3",
  "./audio/vi/usagi.mp3",
  "./audio/vi/ushi.mp3",
  "./audio/vi/yasai.mp3",
  "./audio/vi/yubi.mp3",
  "./audio/vi/zou.mp3",
  "./css/app.css",
  "./css/fonts.css",
  "./fonts/mplus-700.ttf",
  "./fonts/mplus-800.ttf",
  "./fonts/nunito-700.ttf",
  "./fonts/nunito-800.ttf",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512-maskable.png",
  "./icons/icon-512.png",
  "./index.html",
  "./js/app.js",
  "./js/audio.js",
  "./js/data.js",
  "./js/db.js",
  "./js/store.js",
  "./manifest.webmanifest"
];

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE);
    for (let i = 0; i < ASSETS.length; i++) {
      try {
        await cache.add(ASSETS[i]);
      } catch (err) {
        console.warn('SW skip', ASSETS[i], err);
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
      return caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  event.respondWith((async function () {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch (err) {
      if (req.mode === 'navigate') {
        const page = await caches.match('./index.html');
        if (page) return page;
      }
      throw err;
    }
  })());
});
