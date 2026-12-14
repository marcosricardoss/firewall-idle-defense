const CACHE='firewall-v1.1.1-field';
const FILES=['./','./index.html','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
const gamePage=new URL('./index.html',self.registration.scope).href;

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE)
    .then(cache=>cache.addAll(FILES.map(file=>new Request(file,{cache:'reload'}))))
    .then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key.startsWith('firewall-')&&key!==CACHE)
      .map(key=>caches.delete(key))))
    .then(()=>self.clients.claim()));
});

async function loadGame(){
  const cache=await caches.open(CACHE);
  let response;
  try{
    response=await fetch(gamePage,{cache:'no-cache'});
  }catch(error){
    const saved=await cache.match(gamePage);
    if(saved)return saved;
    throw error;
  }
  if(!response.ok)return await cache.match(gamePage)||response;
  await cache.put(gamePage,response.clone()).catch(()=>{});
  return response;
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  url.search='';
  if(request.mode==='navigate'&&(url.href===self.registration.scope||url.href===gamePage)){
    event.respondWith(loadGame());
    return;
  }
  event.respondWith(caches.match(request,{cacheName:CACHE}).then(saved=>saved||fetch(request)));
});
