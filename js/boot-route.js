
/* Stage475: welcome text is final from first paint and never
   carries the user name (owner order) — identical in static HTML,
   boot and app render, so nothing shifts or flickers on entry. */
try{var _h=document.querySelector('.phero h1'),_sub=document.querySelector('.phero-sub');
if(_h&&(!location.hash||location.hash==='#/'||location.hash==='#/home')){
 var _en=document.documentElement.lang==='en';
 var _brand=document.createElement('bdi');_brand.className='phero-brand';_brand.dir='ltr';_brand.textContent='Mafrench';
 var _line=function(t){var e=document.createElement('span');e.className='phero-line';e.textContent=t;return e};
 var _intro=function(t){var e=_line(t);e.append(' ',_brand);return e};
 _h.textContent='';
 if(_en){_h.append(_line('Welcome'),_intro('to'),_line('learn French'));
  if(_sub)_sub.textContent='A complete curriculum based on the European CEFR framework.'}
 else{_h.append(_line('مرحبًا بك'),_intro('في'),_line('لتعلم اللغة الفرنسية'));
  if(_sub){_sub.textContent='';var _cefr=document.createElement('bdi');_cefr.dir='ltr';_cefr.textContent='CEFR';_sub.append('منهج كامل على إطار ',_cefr,' الأوروبي.')}}}}catch(e){}
/* deep link: don't flash the homepage hero before the router runs */
try{var h=location.hash;if(h&&h!=='#/'&&h!=='#/home'){var _bb=document.getElementById('backBar');if(_bb)_bb.hidden=false;var _tb=document.getElementById('topbar');if(_tb)_tb.hidden=true;var _ft=document.getElementById('siteFooter');if(_ft)_ft.hidden=true;document.getElementById('main').innerHTML=/^#\/cafe(\/|$)/.test(h)?'<section class="cafe-hero"><p class="cafe-eyebrow">☕ '+(document.documentElement.lang==='en'?'French Coffee':'قهوة فرنساوي')+'</p><h2>'+(document.documentElement.lang==='en'?'Watch and listen inside Mafrench':'اتفرج واسمع من جوه Mafrench')+'</h2><p>'+(document.documentElement.lang==='en'?'534 videos organised by level and category, including 103 long podcasts of 15+ minutes, all male teachers speaking solo on camera, strictly selected without music or women. Tap any card and it plays in its place; speed and fullscreen are in the player settings gear, without leaving the site.':'534 فيديو مرتبين حسب المستوى والتصنيف، منهم 103 بودكاست طويل 15 دقيقة فأكثر، كلهم مدرسين رجالة بيتكلموا لوحدهم قدام الكاميرا ومختارين بفحص صارم من غير موسيقى ولا نساء. دوس على أي كارت وهيشتغل في مكانه، والسرعة والتكبير من ترس إعدادات المشغل نفسه، من غير ما تخرج من الموقع.')+'</p><p class="cafe-count">534 '+(document.documentElement.lang==='en'?'videos':'فيديو')+' · A1–C2 · '+(document.documentElement.lang==='en'?'100% real people':'100% أشخاص حقيقية')+'</p></section><section class="skeleton-page" role="status" aria-label="بنجهّز المحتوى"><div class="skeleton-grid"><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div></div></section>':'<section class="skeleton-page" role="status" aria-label="بنجهّز المحتوى"><div class="skeleton skeleton-title"></div><div class="skeleton-grid"><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div></div></section>'} }catch(e){}
/* Stage 351: static homepage level cards carry the learner's real
   progress from the first paint (read straight from local state),
   so nothing flashes 0% while app.js is still loading. */
try{var _st=JSON.parse(localStorage.getItem('mf.state')||'{}'),_done=_st.done||{};
document.querySelectorAll('[data-static-level]').forEach(function(card){
 var lv=card.getAttribute('data-static-level'),segs=card.querySelectorAll('.seg-progress i'),
     pctEl=card.querySelector('.lc-pct'),bar=card.querySelector('.seg-progress'),done=0,total=12;
 if(lv==='PREA1'){var pd=(_st.prea1&&_st.prea1.done)||{};total=30;
  done=Object.keys(pd).filter(function(k){return pd[k]}).length;
  /* 10 segments = 10 units, 3 lessons each */
  segs.forEach(function(s,i){var c=0;for(var j=1;j<=3;j++)if(pd[(i+1)+'-'+j])c++;
   if(c===3)s.className='on'});
 }else{for(var u=1;u<=12;u++){if(_done[lv+'-'+u]){done++;if(segs[u-1])segs[u-1].className='on'}}}
 var pct=total?Math.round(done/total*100):0;
 if(pctEl)pctEl.textContent=pct+'%';
 if(bar){bar.setAttribute('aria-valuenow',pct);
  bar.setAttribute('aria-label',lv==='PREA1'?('تقدم المستوى التمهيدي: '+done+' من 30 درسًا'):('تقدم مستوى '+lv+': '+done+' من 12 وحدة'))}
})}catch(e){}

/* Stage406 performance: auth-config+auth.min (27KB parse + Firebase
   readiness) no longer compete with first paint/TBT. Cached avatar
   already shows instantly (boot-auth). Auth loads on login tap,
   profile/developer route, first interaction, or idle — sooner for
   signed-in users so progress sync is not delayed materially. */
(function(){var done=false,v='406';
 try{var m=(document.currentScript&&document.currentScript.src||'').match(/[?&]v=(\d+)/);if(m)v=m[1]}catch(e){}
 function load(open){if(done){if(open){var t=setInterval(function(){if(window.MF_AUTH){clearInterval(t);MF_AUTH.open()}},100);setTimeout(function(){clearInterval(t)},10000)}return}done=true;
  var a=document.createElement('script');a.src='js/auth-config.js?v='+v;
  a.onload=function(){var b=document.createElement('script');b.src='js/auth.min.js?v='+v;
   b.onload=function(){if(open&&window.MF_AUTH)MF_AUTH.open()};document.head.appendChild(b)};
  document.head.appendChild(a)}
 window.__mfLoadAuth=load;
 document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('.login-btn')&&!window.MF_AUTH){e.preventDefault();load(true)}},true);
 function route(){if(/^#\/(profile|u|developer)(\/|$)/.test(location.hash))load(false)}
 addEventListener('hashchange',route);route();
 var signed=false;try{signed=localStorage.getItem('mf.signedIn')==='1'}catch(e){}
 function arm(){var go=function(){load(false)};
  /* Stage429: a guest needs no auth until login/profile/tap, so idle
     loading it only taxed first-paint TBT. Signed-in keeps the fast
     idle load so progress sync is not delayed. */
  if(!signed)return; /* Build498: guest auth loads only on login/profile tap, never competing with navigation */
  if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:2500});
  else setTimeout(go,2500)}
 if(document.readyState==='complete')arm();else addEventListener('load',arm,{once:true});
})();
