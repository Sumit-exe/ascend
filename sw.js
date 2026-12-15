const CACHE = 'ascend-mxo891nl';
const FILES = [
 "/ascend/",
 "/ascend/apple-touch-icon.png",
 "/ascend/Barlow_400Regular.9373fb661b5c2954ab84d1b7f42774fe.ttf",
 "/ascend/Barlow_500Medium.bdffb48240a3383080812d6830ff6f54.ttf",
 "/ascend/Barlow_600SemiBold.29527ab52af2334e2bcb6290c8692f70.ttf",
 "/ascend/Barlow_700Bold.72871854aabdd7a79c4fc5038cb4faaf.ttf",
 "/ascend/ChakraPetch_600SemiBold.2c5f0890be62b29479ab1453e038fbbf.ttf",
 "/ascend/ChakraPetch_700Bold.905455c99ecaff560f87ca42f904c0a8.ttf",
 "/ascend/favicon.ico",
 "/ascend/icon-192.png",
 "/ascend/icon-512.png",
 "/ascend/index-9cd3b0c1cd0ad4888331c2fd1debee8c.js",
 "/ascend/manifest.json",
 "/ascend/metadata.json"
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('/ascend/', copy)); return r; }).catch(() => caches.match('/ascend/')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
