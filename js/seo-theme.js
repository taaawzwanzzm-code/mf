/* Shared theme boot for static SEO/404 pages (CSP: no inline scripts).
   Same rule as the app: saved mf.theme wins, default is light — the
   device dark setting alone never flips the site. */
try{var _t=JSON.parse(localStorage.getItem('mf.theme')||'"light"')==='dark'?'dark':'light';
document.documentElement.dataset.theme=_t;
var _m=document.querySelector('meta[name="theme-color"]');
if(_m)_m.setAttribute('content',_t==='dark'?'#0a1122':'#f7f6f2')}catch(e){document.documentElement.dataset.theme='light'}
document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('.theme-toggle').forEach(function(b){
  b.addEventListener('click',function(){
   var d=document.documentElement.dataset.theme!=='dark';
   document.documentElement.dataset.theme=d?'dark':'light';
   try{localStorage.setItem('mf.theme',JSON.stringify(d?'dark':'light'))}catch(e){}
   var m=document.querySelector('meta[name="theme-color"]');
   if(m)m.setAttribute('content',d?'#0a1122':'#f7f6f2')})})});
