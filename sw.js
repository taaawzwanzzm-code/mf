const CACHE='mf-v39-stage37';
const MEDIA='mf-media-v1'; /* audio/video/images survive version bumps */
const CORE=['./','index.html','css/style.css','js/app.js','assets/logo.svg','assets/photos/hero-eiffel.webp','assets/photos/hero-eiffel-sm.webp','assets/photos/hero-eiffel-mobile.webp','assets/photos/cafe-sm.webp','assets/photos/study-sm.webp','assets/photos/library-sm.webp','assets/photos/croissant-sm.webp','assets/photos/eiffel-sm.webp','manifest.webmanifest','version.json','404.html','sitemap.xml','robots.txt','assets/icon-192.png','assets/icon-512.png',
'data/meta.js','data/a1.js','data/a2.js','data/b1.js','data/b2.js','data/c1.js','data/c2.js',
'data/parts/s2-a1a.js','data/parts/s2-a1b.js','data/parts/s2-a2a.js','data/parts/s2-a2b.js','data/stage2-loader.js',
'data/parts/s3-b1a.js','data/parts/s3-b1b.js','data/parts/s3-b2a.js','data/parts/s3-b2b.js','data/stage3-loader.js',
'data/audio-map.js','data/extra.js','data/culture.js','data/slang.js','data/library-extra.js','data/library31-a.js','data/library31-b.js','data/practice31.js','data/found35-a.js','data/found35-b.js','data/found35-c.js','data/library-a.js','data/library-b.js','data/library-c.js','data/reading-comp.js','data/deep-a1.js','data/deep-a2.js','data/deep-b1.js','data/deep-b2.js','data/deep-c1.js','data/deep-c2.js','data/parts/s4-c1a.js','data/parts/s4-c1b.js','data/parts/s4-c2a.js','data/parts/s4-c2b.js','data/stage4-loader.js'];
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
   if(res.status===200&&!e.request.headers.get('range')){const copy=res.clone();caches.open(MEDIA).then(c=>c.put(e.request,copy))}return res}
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
