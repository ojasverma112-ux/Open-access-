const prefix='openaccess-'+self.registration.scope+'-';
const release='3.0.1';
const cacheName=prefix+release;
const assets=['./','index.html','guides.html','desk.html','catalog.json','catalog.csv','styles.css','favicon.svg','manifest.webmanifest','icon-192.png','icon-512.png','register.js',...['app','catalog','core','desk','discovery','extras','math'].map(name=>'src/'+name+'.mjs')];
const known=new Set(assets.map(path=>new URL(path,self.registration.scope).href));
// Request an entire release together, bypassing older HTTP and CDN entries.
const versioned=path=>new URL(path,self.registration.scope).href+'?release='+release;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(assets.map(path=>new Request(versioned(path),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  url.search='';
  if(event.request.method!=='GET'||!known.has(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    return await cache.match(versioned(url.href))||fetch(event.request);
  })());
});
