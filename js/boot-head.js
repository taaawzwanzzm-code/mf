try{document.documentElement.dataset.route=(location.hash&&location.hash!=='#/'&&location.hash!=='#/home')?'inner':'home'}catch(e){}
try{var _t=JSON.parse(localStorage.getItem('mf.theme')||'"light"')==='dark'?'dark':'light';document.documentElement.dataset.theme=_t;if(_t==='dark')document.querySelector('meta[name="theme-color"]').setAttribute('content','#0a1122')}catch(e){document.documentElement.dataset.theme='light'}
/* Stage 149: English site language from the first paint — whole
   site + French explanations in English, no Arabic flash. The English
   dictionary loads only for English users and is cached after. */
try{if(JSON.parse(localStorage.getItem('mf.sitelang')||'"ar"')==='en'){
 document.documentElement.lang='en';document.documentElement.dir='ltr'}}catch(e){}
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

/* Stage384: reserve the install prompt's space before first paint when
   it is going to show, so the large top prompt never covers/clips the
   welcome card and nothing shifts when it appears. */
try{var _standalone=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true;
var _touch=matchMedia('(pointer: coarse)').matches||((navigator.maxTouchPoints||0)>0&&!matchMedia('(hover: hover)').matches&&Math.min(screen.width||innerWidth,innerHeight)<=1180);
var _done=localStorage.getItem('mf.installPromptDone2')==='1';
var _snoozed=!_touch&&+localStorage.getItem('mf.installPromptSnooze2')>Date.now();
if(!_standalone&&!_done&&!_snoozed)document.documentElement.classList.add('install-expected')}catch(e){}
