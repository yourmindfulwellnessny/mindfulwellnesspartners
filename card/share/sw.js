/* Guarda "My Card" en el teléfono para que el QR abra sin internet.
   Al cambiar cualquier archivo de esta carpeta, subir el número de versión. */
var CACHE='mwp-card-v1';
var FILES=['./','logo.png','photo.jpg','playfair.woff2','cormorant.woff2','cormorant-italic.woff2','manifest.webmanifest','icon-192.png','icon-180.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('mwp-card-')===0&&n!==CACHE;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(c){return c.match(e.request,{ignoreSearch:true});}).then(function(r){return r||fetch(e.request);}));
});
