const CACHE='roznamah-v120';
const SHELL=['./','./index.html','./tools.js','./games.js','./settings.js','./cards.js','./gif.js','./duas.js','./names99.js','./manifest.webmanifest','./chime.mp3'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.indexOf('roznamah')===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(!u.pathname.startsWith('/-/roznamah/'))return;
  var _nav=(r.mode==='navigate')||(r.destination==='document');
  var _req=_nav?new Request(r.url,{cache:'reload',credentials:'same-origin'}):r;
  e.respondWith(
    fetch(_req).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp)).catch(()=>{});return res})
      .catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')))
  );
});

/* ---------- الإشعارات ---------- */
self.addEventListener('message',function(e){
  var d=e.data||{};
  if(d.type==='notif'&&d.title){
    var o=d.opts||{};
    o.icon=o.icon||'./icon-192.png';
    o.badge=o.badge||'./icon-192.png';
    e.waitUntil(self.registration.showNotification(d.title,o));
  }
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}
    if(clients.openWindow)return clients.openWindow('./');
  }));
});
