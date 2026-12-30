/* first-paint auth: cached avatar/login at once, auth.js takes over */
  try{var _s=document.getElementById('authSlot'),_e=function(x){return String(x||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  if(localStorage.getItem('mf.signedIn')==='1'){var _ph='';try{_ph=localStorage.getItem('mf.customPhoto.'+(localStorage.getItem('mf.lastUid')||''))||''}catch(e){}
   if(localStorage.getItem('mf.verified')!=='1'&&localStorage.getItem('mf.isDev')!=='1'&&_ph.indexOf('data:')===0)_ph='';if(!/^(data:image\/(jpeg|png|webp|gif);base64,|https:\/\/[a-z0-9-]+\.googleusercontent\.com\/)/.test(_ph))_ph=''; /* same avatar allowlist as app.js/auth.js */
   var _nm=localStorage.getItem('mf.displayName')||'',_dv=localStorage.getItem('mf.isDev')==='1';
   _s.innerHTML='<a class="user-chip'+(_dv?' dev-chip':'')+'" href="#/profile" aria-label="الملف الشخصي'+(_dv?' — المطوّر':'')+'">'+(_ph?'<img src="'+_e(_ph)+'" alt="" width="34" height="34" referrerpolicy="no-referrer">':'<span class="user-ava" aria-hidden="true">'+_e((_nm.trim()[0]||'م'))+'</span>')+(_dv?'<span class="dev-crown" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#231a02" d="M3 18h18l-1.6-9.5-4.9 4L12 5l-2.5 7.5-4.9-4Z"/></svg></span>':'')+'</a>'}
  else _s.innerHTML='<button type="button" class="login-btn">تسجيل الدخول</button>'}catch(e){}
