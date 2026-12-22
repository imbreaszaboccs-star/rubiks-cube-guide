// Keeps the app working without internet. Online, it always gets the newest version.
const CACHE = 'cube-v2';
const FILES = ['./', 'manifest.webmanifest', 'lib/three.min.js', 'lib/rubik-latin-wght-normal.woff2',
  'lib/rubik-latin-ext-wght-normal.woff2', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

const VOICE = 'hello hold-WB hold-WG hold-WO hold-WR hold-YB hold-YG hold-YO hold-YR step0-part1 step0-part10 step0-part11 step0-part12 step0-part13 step0-part14 step0-part15 step0-part16 step0-part17 step0-part2 step0-part3 step0-part4 step0-part5 step0-part6 step0-part7 step0-part8 step0-part9 step1-part1 step1-part2 step1-part3 step1-part4 step1-part5 step1-part6 step2-part1 step2-part2 step2-part3 step2-part4 step2-part5 step3-part1 step3-part10 step3-part11 step3-part12 step3-part2 step3-part3 step3-part4 step3-part5 step3-part6 step3-part7 step3-part8 step3-part9 step4-part1 step4-part2 step4-part3 step4-part4 step5-part1 step5-part2 step5-part3 step5-part4 step6-part1 step6-part2 step6-part3 step6-part4 step7-part1 step7-part2 step7-part3 step7-part4 step7-part5 turn-D turn-D-prime turn-D2 turn-F turn-F-prime turn-F2 turn-L turn-L-prime turn-L2 turn-R turn-R-prime turn-R2 turn-U turn-U-prime turn-U2 turn-hold-YO'.split(' ').map(n => `audio/${n}.mp3`);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
  // The voice is bigger, so it is saved in the background and one missing file does no harm.
  caches.open(CACHE).then(async c => { for (const f of VOICE) if (!(await c.match(f))) await c.add(f).catch(() => {}); });
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
