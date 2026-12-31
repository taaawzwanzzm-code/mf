
/* Stage384: final welcome text (with the saved name / English mode)
   from the first paint — app.js used to swap it in later, changing the
   card height and making the text look cut/shifting on entry. */
try{var _h=document.querySelector('.phero h1'),_sub=document.querySelector('.phero-sub');
if(_h&&(!location.hash||location.hash==='#/'||location.hash==='#/home')){
 var _en=document.documentElement.lang==='en';
 var _name=localStorage.getItem('mf.signedIn')==='1'?(localStorage.getItem('mf.displayName')||''):'';
 var _brand=document.createElement('span');_brand.className='phero-brand';_brand.dir='ltr';_brand.textContent='Mafrench-Online';
 _h.textContent='';
 if(_en){_h.append(_name?('Welcome, '+_name+','):'Welcome to ',document.createElement('br'));
  if(_name)_h.append('to ');_h.append(_brand,' — learn French');
  if(_sub)_sub.textContent='A complete curriculum based on the European CEFR framework.'}
 else{_h.append(_name?('مرحبًا بك '+_name):'مرحبًا بك في ',document.createElement('br'));
  if(_name)_h.append('في ');_h.append(_brand,' لتعلم اللغة الفرنسية')}}}catch(e){}
/* deep link: don't flash the homepage hero before the router runs */
try{var h=location.hash;if(h&&h!=='#/'&&h!=='#/home')document.getElementById('main').innerHTML='<section class="skeleton-page" role="status" aria-label="بنجهّز المحتوى"><div class="skeleton skeleton-title"></div><div class="skeleton-grid"><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div></div></section>'}catch(e){}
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
