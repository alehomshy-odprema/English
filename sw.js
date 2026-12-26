// Keeps the app working without a connection. New files on the server show up by themselves.
// Other apps can live on the same github.io address, so touch only caches that start with "nse-".
const C='nse-1',FILES=['./', 'content.js', 'work.js', 'fonts.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'cabin-latin-400-normal.woff2', 'cabin-latin-ext-400-normal.woff2', 'cabin-latin-500-normal.woff2', 'cabin-latin-ext-500-normal.woff2', 'cabin-latin-600-normal.woff2', 'cabin-latin-ext-600-normal.woff2', 'cabin-latin-700-normal.woff2', 'cabin-latin-ext-700-normal.woff2', 'cabin-condensed-latin-700-normal.woff2', 'cabin-condensed-latin-ext-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nse-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?self.registration.scope:u.origin+u.pathname;
  e.respondWith((async()=>{
    const c=await caches.open(C),old=await c.match(key);
    if(old&&/\.(woff2|png)$/.test(u.pathname))return old;
    const net=fetch(e.request.mode==='navigate'?key:e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
    e.waitUntil(net.catch(()=>{}));
    if(!old)return net;
    // weak signal: after 2.5 seconds use the saved copy
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(z=>setTimeout(()=>z(old),2500))]);
  })());
});
