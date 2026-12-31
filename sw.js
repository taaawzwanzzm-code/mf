const CACHE='mf-cache-379';
const ASSETS='mf-assets-v1'; /* Stage 135: ?v= stamped files immutable — survive build bumps, no cold start each build */
const MEDIA='mf-media-v2'; /* audio/video/images survive version bumps */
/* Stage 92 perf: precache ONLY the minimal shell. Version-stamped
   (?v=BUILD) assets are immutable, so they are cache-first — entry no
   longer waits on the network for CSS/JS/data it already has. HTML
   stays network-first (fresh updates) but with a 2.5s timeout falling
   back to cache, so a slow network can never freeze entry. */
const CORE=['index.html' /* stage351: './' duplicated index.html in precache; navigate fallback already serves index.html */,'css/style.min.css?v=379','js/app.min.js?v=379','js/boot-head.js?v=379','js/boot-auth.js?v=379','js/boot-route.js?v=379','data/meta.js?v=379','assets/logo-mf-book-xs.png?v=379','assets/photos/hero-eiffel-mobile-480.webp','app-manifest.webmanifest'] /* perf audit: version.json not precached — a stale copy could answer the update check offline */;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
 /* Stage370: critical shell must cache before activation; failure keeps previous consistent SW. */
 const critical=CORE.filter(u=>/^(index\.html|css\/style\.min\.css|js\/(app\.min|boot-head|boot-auth|boot-route)\.js|data\/meta\.js)/.test(u));
 await Promise.all(critical.map(u=>c.add(new Request(u,{cache:'reload'}))));
 await Promise.allSettled(CORE.filter(u=>!critical.includes(u)).map(u=>c.add(u)));
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((self.registration.navigationPreload?self.registration.navigationPreload.enable():Promise.resolve()).then(()=>caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mf-')&&k!==CACHE&&k!==MEDIA&&k!==ASSETS&&k!=='mf-freedict').map(k=>caches.delete(k))))).then(()=>Promise.all([caches.open(MEDIA),caches.open(ASSETS)])).then(async cs=>{for(const c of cs){const ks=await c.keys();await Promise.all(ks.filter(r=>/(logo|favicon|icon|mf-francais)[^/]*\.(png|ico)$/.test(new URL(r.url).pathname)).map(r=>c.delete(r)))}}).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==self.location.origin)return; /* fonts/CDN: network as-is */
 if(url.pathname.startsWith('/__/'))return;
 if(url.pathname.includes('/data/bigdict/')&&url.pathname.endsWith('.txt'))return; /* stage219: Range slices, never cache */ /* Stage 135: auth helper proxy — never cache/fallback */
 const isAsset=/\.(mp3|mp4|png|jpg|jpeg|webp|svg|woff2?|ttf)$/i.test(url.pathname);
 const stamped=/[?&]v=\d+/.test(url.search)&&/\.(js|css|png|jpg|jpeg|webp|svg)$/i.test(url.pathname); /* manifest excluded: network-first, fresh PWA icons (Stage 144) */ /* stamped = exact URL, never ignoreSearch (old-logo bug) */
 if(isAsset||stamped){ /* cache-first: immutable or rarely-changing */
  /* Stage 99: iOS Safari media elements issue Range requests and can
     refuse a full 200 cached response; answer 206 slices from cache. */
  const range=e.request.headers.get('range');
  if(range&&isAsset){let bgDone;e.waitUntil(new Promise(r=>bgDone=r));
   e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(async hit=>{
   /* round-24: a range cache-miss offline rejected the fetch
      (media error) instead of the honest 504 other assets get */
   if(!hit){const net=fetch(e.request).catch(()=>new Response('',{status:504,statusText:'Offline'}));
    if(/\.mp3$/i.test(url.pathname))fetch(url.href).then(async res=>{
     if(res.status!==200||(+res.headers.get('content-length')||0)>10485760)return;
     const c=await caches.open(MEDIA);await c.put(url.href,res);
     const ks=await c.keys();let over=ks.length-400;
     for(const r of ks){if(over<=0)break;
      if(/hero-eiffel[^/]*\.webp$/.test(new URL(r.url).pathname))continue;
      await c.delete(r);over--}}).catch(()=>{}).then(bgDone,bgDone);
    else bgDone();
    return net}
   bgDone();
   const buf=await hit.arrayBuffer();const m=/bytes=(\d*)-(\d*)/.exec(range);
   let start,end;
   if(m&&!m[1]&&m[2]){const n=+m[2];start=Math.max(0,buf.byteLength-n);end=buf.byteLength-1}
   else{start=m&&m[1]?+m[1]:0;end=m&&m[2]?Math.min(+m[2],buf.byteLength-1):buf.byteLength-1}
   if(start>=buf.byteLength||start>end)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+buf.byteLength}});
   return new Response(buf.slice(start,end+1),{status:206,headers:{
    'Content-Type':hit.headers.get('Content-Type')||'application/octet-stream',
    'Content-Range':`bytes ${start}-${end}/${buf.byteLength}`,
    'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})}).catch(()=>{bgDone();return new Response('',{status:504,statusText:'Offline'})}));
   return}
  e.respondWith(caches.match(e.request,{ignoreSearch:!stamped}).then(hit=>{
   if(hit)return hit;
   const net=fetch(e.request).then(res=>{
    const len=+res.headers.get('content-length')||0;
    if(res.status===200&&!e.request.headers.get('range')&&len<=10485760){
     const copy=res.clone();caches.open(stamped?ASSETS:MEDIA).then(async c=>{await c.put(e.request,copy);
      {const ks=await c.keys();const cap=stamped?120:400;let over=ks.length-cap;/* perf audit: FIFO eviction could delete the current shell JS/CSS (or hero) after many data/audio files, breaking offline entry — evict oldest non-shell first */const keep=/\/(app\.min\.js|auth\.min\.js|auth-config\.js|boot-[a-z]+\.js|style\.min\.css|meta\.js|logo-mf-book-sm\.png|hero-eiffel[^/]*\.webp)$/;for(const r of ks){if(over<=0)break;if(keep.test(new URL(r.url).pathname))continue;await c.delete(r);over--}}}).catch(()=>{})}
    return res});
   if(stamped&&/\.(js|css)$/i.test(url.pathname)){
    /* Stage370: never mix builds on slow network; old fallback is offline-only. */
    return net.catch(async()=>await caches.match(e.request,{ignoreSearch:true})
      ||new Response('',{status:504,statusText:'Offline'}))}
   return net.catch(async()=>stamped
    ?await caches.match(e.request,{ignoreSearch:true})||new Response('',{status:504,statusText:'Offline'})
    :new Response('',{status:504,statusText:'Offline'}))}));
  return;
 }
 /* network-first with timeout: HTML/version fresh when online,
    cache fallback offline or when the network hangs */
 /* Stage372: version.json always straight from network (no HTTP cache),
    so the update check can never be answered stale. */
 const rawNet=url.pathname.endsWith('version.json')
  ?fetch(url.href,{cache:'no-store'})
  :(e.preloadResponse?e.preloadResponse.then(r=>r||fetch(url.href,{cache:'no-cache',credentials:'same-origin'})):fetch(url.href,{cache:'no-cache',credentials:'same-origin'}));
 /* round-24: cache-put rides the network promise itself, so a slow
    HTML response that loses the 2.5s race still refreshes the cache
    for next time instead of being thrown away. */
 const net=rawNet.then(res=>{
   if(res.ok&&!url.pathname.endsWith('version.json')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(url.searchParams.has('mfbuild')?'index.html':e.request,copy)).catch(()=>{})}
   return res});
 const timed=e.request.mode==='navigate'
  ?Promise.race([net,new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),(url.searchParams.has('mfbuild')||url.pathname.startsWith('/games/story/'))?10000:2500))])
  :net;
 e.respondWith(timed.catch(()=>caches.match(e.request,{ignoreSearch:true}).then(async hit=>{
    if(hit)return hit;
    if(e.request.mode==='navigate'&&!url.pathname.startsWith('/games/story/')){
     const shell=await caches.match('index.html');
     if(shell)return shell;
     try{return await net}catch(_){/* truly offline: honest page below */}
     return new Response('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>MF</title><p>الموقع مش متاح من غير نت لسه — افتحه مرة وانت متصل وبعدين هيشتغل من غير نت.</p>',{status:504,headers:{'Content-Type':'text/html; charset=utf-8'}})}
    return new Response('',{status:504,statusText:'Offline'});})));
});
