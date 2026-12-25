const prefix='openaccess-'+self.registration.scope+'-';
const cacheName=prefix+'v3.0.0';
const assets=['./','index.html','guides.html','desk.html','catalog.json','catalog.csv','styles.css','favicon.svg','manifest.webmanifest','icon-192.png','icon-512.png','register.js',...['app','catalog','core','desk','discovery','extras','math'].map(name=>'src/'+name+'.mjs')];
const known=new Set(assets.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets))));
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
    return await cache.match(url.href)||fetch(event.request);
  })());
});
