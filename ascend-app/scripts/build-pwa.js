// Runs after `expo export -p web`. Turns dist/ into an installable,
// offline-capable home-screen app for GitHub Pages.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const base = '/ascend/'; // must match experiments.baseUrl in app.json + the GitHub repo name

// 1. Icons
for (const f of ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  fs.copyFileSync(path.join(root, 'assets', f), path.join(dist, f));
}

// 1b. Flatten: move every file out of sub-folders into the root, so the
// GitHub web uploader (which often drops folders) gets everything.
const moved = {};
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (dir === dist) continue;
    if (fs.existsSync(path.join(dist, f)) || Object.values(moved).includes(f)) throw new Error('Name clash while flattening: ' + f);
    moved[base + path.relative(dist, p).split(path.sep).join('/')] = f;
    fs.renameSync(p, path.join(dist, f));
  }
})(dist);
for (const f of fs.readdirSync(dist)) {
  const p = path.join(dist, f);
  if (fs.statSync(p).isDirectory()) { fs.rmSync(p, { recursive: true }); continue; }
  if (!/\.(js|html)$/.test(f)) continue;
  let src = fs.readFileSync(p, 'utf8');
  for (const [from, to] of Object.entries(moved)) src = src.split(from).join(base + to);
  fs.writeFileSync(p, src);
}

// 2. Manifest
fs.writeFileSync(path.join(dist, 'manifest.json'), JSON.stringify({
  name: 'Ascend',
  short_name: 'Ascend',
  description: 'Daily quest tracker: gym, DSA, water and habits.',
  start_url: base,
  scope: base,
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#081315',
  theme_color: '#0d2226',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
}, null, 2));

// 3. Service worker: precache every built file so the app works offline
const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (!/\.(map)$/.test(f) && f !== 'sw.js') files.push(base + path.relative(dist, p).split(path.sep).join('/'));
  }
})(dist);
const version = Date.now().toString(36);
fs.writeFileSync(path.join(dist, 'sw.js'), `const CACHE = 'ascend-${version}';
const FILES = ${JSON.stringify([base, ...files.filter((f) => !f.endsWith('/index.html'))], null, 1)};
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('${base}', copy)); return r; }).catch(() => caches.match('${base}')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
`);

// 4. Home-screen tags + service worker registration in index.html
const idxPath = path.join(dist, 'index.html');
let html = fs.readFileSync(idxPath, 'utf8');
html = html.replace(/<meta name="viewport"[^>]*>/, '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, shrink-to-fit=no">');
const head = `
<link rel="manifest" href="${base}manifest.json">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Ascend">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#0d2226">
<style>html,body{background:#081315;overscroll-behavior:none}</style>
<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('${base}sw.js',{scope:'${base}'}).catch(()=>{}))}</script>
`;
html = html.replace('</head>', head + '</head>');
fs.writeFileSync(idxPath, html);

// 5. GitHub Pages: don't let Jekyll hide the _expo folder; serve the app for unknown paths
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
fs.copyFileSync(idxPath, path.join(dist, '404.html'));

console.log(`PWA ready: ${files.length} files precached, version ${version}`);
