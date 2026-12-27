const CACHE='mf-v86-stage83';
const MEDIA='mf-media-v2'; /* v2 Stage 74: regenerated dialogue videos must replace cached v1 copies */ /* audio/video/images survive version bumps */
/* Stage 41: precache ONLY the app shell. The old list precached ~5.7MB of
   lesson/library data on first visit, competing with first paint on phones.
   Data/audio are runtime-cached (below) when actually opened, so offline
   still works for everything the learner has visited. */
const CORE=['./','index.html','css/style.min.css?v=86','js/app.min.js?v=86','js/auth.min.js?v=86','js/auth-config.js?v=86','data/meta.js?v=86','assets/logo-sm.png','assets/photos/hero-eiffel-mobile.webp','assets/photos/hero-eiffel-sm.webp','manifest.webmanifest','version.json','404.html','assets/icon-192.png?v=86'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE)
 .then(c=>Promise.allSettled(CORE.map(u=>c.add(u))))
 .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((self.registration.navigationPreload?self.registration.navigationPreload.enable():Promise.resolve()).then(()=>caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mf-')&&k!==CACHE&&k!==MEDIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==self.location.origin)return; /* fonts/CDN: network as-is */
 const isAsset=/\.(mp3|mp4|png|jpg|jpeg|webp|svg|woff2?|ttf)$/i.test(url.pathname);
 if(isAsset){ /* cache-first: audio/images/fonts rarely change */
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
   /* Stage 53 file cap: media cache holds at most 400 entries (oldest
      pruned) and never stores a single file over 10MB, so offline audio
      can never silently fill the phone. */
   const len=+res.headers.get('content-length')||0;
   if(res.status===200&&!e.request.headers.get('range')&&len<=10485760){
    const copy=res.clone();caches.open(MEDIA).then(async c=>{await c.put(e.request,copy);
     const ks=await c.keys();for(let i=0;i<ks.length-400;i++)await c.delete(ks[i])}).catch(()=>{})}
   return res}
  ).catch(()=>new Response('',{status:504,statusText:'Offline'}))));
  return;
 }
 /* network-first: HTML/CSS/JS/data/version always fresh when online, cache fallback offline */
 e.respondWith((e.preloadResponse?e.preloadResponse.then(r=>r||fetch(e.request)):fetch(e.request)).then(res=>{
   if(res.ok&&!url.pathname.endsWith('version.json')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    if(hit)return hit;
    if(e.request.mode==='navigate')return caches.match('index.html');
    return new Response('',{status:504,statusText:'Offline'});})));
});
