const CACHE = 'ascend-mxo7jqgm';
const FILES = [
 "/ascend/",
 "/ascend/apple-touch-icon.png",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/100Thin/Barlow_100Thin.72e9db32bda6dbdfd6da0e9d74420ad0.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/100Thin_Italic/Barlow_100Thin_Italic.8f3831b74d2837bafff3b3b802929c49.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/200ExtraLight/Barlow_200ExtraLight.f7e57760641fada9e5bbab93c12e3614.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/200ExtraLight_Italic/Barlow_200ExtraLight_Italic.98958f423d96a38619408113e1a423de.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/300Light/Barlow_300Light.2f88cf8762c53a8be3c3ec53b8e01edf.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/300Light_Italic/Barlow_300Light_Italic.2a4be013f41213c4cca8db8449754665.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/400Regular/Barlow_400Regular.9373fb661b5c2954ab84d1b7f42774fe.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/400Regular_Italic/Barlow_400Regular_Italic.ed7d4bb9c5638c38a28ccd3149b334fb.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/500Medium/Barlow_500Medium.bdffb48240a3383080812d6830ff6f54.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/500Medium_Italic/Barlow_500Medium_Italic.4257d524ad11d173176df62fc3c03c60.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/600SemiBold/Barlow_600SemiBold.29527ab52af2334e2bcb6290c8692f70.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/600SemiBold_Italic/Barlow_600SemiBold_Italic.089c2031b86f3a8575428e825ab26dbf.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/700Bold/Barlow_700Bold.72871854aabdd7a79c4fc5038cb4faaf.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/700Bold_Italic/Barlow_700Bold_Italic.4b570971567053b1204438e248a88b30.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/800ExtraBold/Barlow_800ExtraBold.12075155b398a9e6cc43cb03300e00de.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/800ExtraBold_Italic/Barlow_800ExtraBold_Italic.b9bbe6d5299b39c2c272653a245e8d60.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/900Black/Barlow_900Black.3259b9d5da281613ed918c9d165c20a5.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/barlow/900Black_Italic/Barlow_900Black_Italic.24404d87029dab428f1102872581bd7f.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/300Light/ChakraPetch_300Light.3f9c4b4859854edd76044d5fd59f1cd8.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/300Light_Italic/ChakraPetch_300Light_Italic.6c820b8f98fea627fbeeeb954b481b40.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/400Regular/ChakraPetch_400Regular.12c7b5f81aa7ab4781673a2a4cf69b5c.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/400Regular_Italic/ChakraPetch_400Regular_Italic.a822a551828b4787a05c6487b7bc782c.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/500Medium/ChakraPetch_500Medium.4780773bba5e260130580694d237c910.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/500Medium_Italic/ChakraPetch_500Medium_Italic.d679092f2e53af6283cf086943c72621.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/600SemiBold/ChakraPetch_600SemiBold.2c5f0890be62b29479ab1453e038fbbf.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/600SemiBold_Italic/ChakraPetch_600SemiBold_Italic.6b3f7f26bfd04ffa5d4c22a7d3ad8e14.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/700Bold/ChakraPetch_700Bold.905455c99ecaff560f87ca42f904c0a8.ttf",
 "/ascend/assets/node_modules/@expo-google-fonts/chakra-petch/700Bold_Italic/ChakraPetch_700Bold_Italic.79e23734147404f65b4d6e544c5c7a06.ttf",
 "/ascend/favicon.ico",
 "/ascend/icon-192.png",
 "/ascend/icon-512.png",
 "/ascend/manifest.json",
 "/ascend/metadata.json",
 "/ascend/_expo/static/js/web/index-b0a58928def32c8ff52d54516224863e.js"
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
