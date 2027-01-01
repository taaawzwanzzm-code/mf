try{document.documentElement.dataset.route=(location.hash&&location.hash!=='#/'&&location.hash!=='#/home')?'inner':'home'}catch(e){}
try{var _t=JSON.parse(localStorage.getItem('mf.theme')||'"light"')==='dark'?'dark':'light';document.documentElement.dataset.theme=_t;if(_t==='dark')document.querySelector('meta[name="theme-color"]').setAttribute('content','#0a1122')}catch(e){document.documentElement.dataset.theme='light'}
/* Stage 149: English site language from the first paint — whole
   site + French explanations in English, no Arabic flash. The English
   dictionary loads only for English users and is cached after. */
try{if(JSON.parse(localStorage.getItem('mf.sitelang')||'"ar"')==='en'){
 document.documentElement.lang='en';document.documentElement.dir='ltr';document.documentElement.classList.add('en-wait');setTimeout(function(){document.documentElement.classList.remove('en-wait')},8000)}}catch(e){}
/* Stage 230: capture the install event from the first paint. The banner
   used to appear before app.js/SW registration caught
   beforeinstallprompt, so tapping Install found no event and only
   showed fallback text instead of actually installing. */
window.__mfInstallEvent=null;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__mfInstallEvent=e;dispatchEvent(new Event('mf-install-ready'))});
addEventListener('appinstalled',function(){window.__mfInstallEvent=null});
/* Stage 345: Google Fonts CSS preloads in parallel and only becomes a
   stylesheet here, so it no longer blocks first paint (PageSpeed
   render-blocking). display=optional already prevents late swaps. */
try{var _fc=document.getElementById('fontCss');if(_fc)_fc.rel='stylesheet'}catch(e){}

/* Stage394: small side install prompt overlays; no reserved space/gap. */

/* Stage432 performance: direct entry to قهوة فرنساوي used to wait for
   app.min.js first, only then discover data/cafe.js (21KB gz) and the
   YouTube thumbnail host — serial waits that pushed cafe LCP past 3s
   in mobile Lighthouse. On a cafe deep link, preload the catalogue and
   preconnect thumbnails in parallel from the head; on any inner route
   drop the welcome-image preload so it cannot compete with the page
   actually being opened. Homepage behaviour is unchanged. */
try{var _h=location.hash||'';
 if(_h&&_h!=='#/'&&_h!=='#/home'){
  document.querySelectorAll('link[rel="preload"][as="image"]').forEach(function(l){l.remove()});
  if(/^#\/cafe(\/|$)/.test(_h)){
   var _v='432',_m=(document.currentScript&&document.currentScript.src||'').match(/[?&]v=(\d+)/);if(_m)_v=_m[1];
   var _pc=document.createElement('link');_pc.rel='preconnect';_pc.href='https://i.ytimg.com';document.head.appendChild(_pc);
   ['data/cafe.js','data/cafe-courses.js'].forEach(function(f){var _pl=document.createElement('link');_pl.rel='preload';_pl.as='script';_pl.href=f+'?v='+_v;document.head.appendChild(_pl)}); /* Stage444: courses file was discovered serially after app.js */
  }
 }}catch(e){}
