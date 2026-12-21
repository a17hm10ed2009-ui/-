/* Play Games — shell cache so the app opens instantly and the single-player
   games work offline. Online rooms always go to the network. */
const CACHE='playgames-v180';
const SHELL=['./','./index.html','../','../index.html','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./manifest.webmanifest'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}));
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});

self.addEventListener('fetch',function(e){
  const req=e.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin!==self.location.origin)return; /* Firebase and anything else: straight to the network */
  if(req.mode==='navigate'){
    /* HTML shell: always go to the network (no-store so the browser's HTTP cache
       cannot serve a previous build), and fall back to the cached shell offline. */
    e.respondWith(fetch(req,{cache:'no-store'}).then(function(r){
      const copy=r.clone();
      caches.open(CACHE).then(function(c){c.put('./index.html',copy)});
      return r;
    }).catch(function(){return caches.match('./index.html')}));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    return hit||fetch(req).then(function(r){
      if(r&&r.status===200){
        const copy=r.clone();
        caches.open(CACHE).then(function(c){c.put(req,copy)});
      }
      return r;
    });
  }));
});
