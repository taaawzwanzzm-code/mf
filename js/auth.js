/* MF Google sign-in — Stage 48.
   Ready patterns (namethatui): modal dialog, social sign-in button,
   avatar chip, dropdown menu. Firebase Auth (free tier) is lazy-loaded
   only when the user opens login, so first paint/speed are untouched.
   Progress sync design: on sign-in, local mf.* progress is merged into
   Firestore mf_users/{uid} and pulled back on other devices. */
(function(){
'use strict';
var FBV='10.12.2', bootP=null, user=null, authMod=null;
function $(s){return document.querySelector(s)}
function toast(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},3200)}
function configured(){return !!(window.MF_FIREBASE&&window.MF_FIREBASE.apiKey)}
function boot(){
  if(bootP)return bootP;
  bootP=Promise.all([
    import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-firestore.js')
  ]).then(function(m){
    var app=m[0].initializeApp(window.MF_FIREBASE);
    authMod={a:m[1],auth:m[1].getAuth(app),fs:m[2],db:m[2].getFirestore(app)};
    m[1].onAuthStateChanged(authMod.auth,function(u){user=u;try{if(u)localStorage.setItem('mf.signedIn','1');else localStorage.removeItem('mf.signedIn')}catch(e){}render();if(u)syncProgress()});
    return authMod;
  }).catch(function(e){bootP=null;throw e});
  return bootP;
}
function localProgress(){
  var out={};
  try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
    if(k&&k.indexOf('mf.')===0&&k!=='mf.reloadedFor'&&k!=='mf.signedIn')out[k]=localStorage.getItem(k)}}catch(e){}
  return out;
}
function syncProgress(){
  if(!user||!authMod)return;
  var ref=authMod.fs.doc(authMod.db,'mf_users',user.uid);
  authMod.fs.getDoc(ref).then(function(snap){
    var remote=(snap.exists()&&snap.data().progress)||{};
    var local=localProgress(), merged=Object.assign({},remote,local);
    Object.keys(merged).forEach(function(k){try{localStorage.setItem(k,merged[k])}catch(e){}});
    return authMod.fs.setDoc(ref,{name:user.displayName||'',email:user.email||'',
      photo:user.photoURL||'',progress:merged,updatedAt:Date.now()},{merge:true});
  }).then(function(){toast('تقدمك اتحفظ في حسابك')}).catch(function(){});
}
function signIn(){
  if(!configured()){toast('تسجيل الدخول بيتم تفعيله دلوقتي، جرب كمان شوية');return}
  var btn=$('#googleBtn');if(btn){btn.disabled=true;btn.classList.add('loading')}
  boot().then(function(m){
    var provider=new m.a.GoogleAuthProvider();
    /* iOS Safari popup is unreliable: redirect there, popup elsewhere. */
    var ios=/iP(hone|ad|od)/.test(navigator.userAgent);
    return ios?m.a.signInWithRedirect(m.auth,provider)
              :m.a.signInWithPopup(m.auth,provider);
  }).then(function(){closeModal();toast('أهلًا بيك في MF')})
  .catch(function(e){
    if(e&&e.code==='auth/unauthorized-domain')toast('الدخول لسه بيتم تجهيزه على النطاق ده');
    else if(e&&e.code!=='auth/popup-closed-by-user')toast('حصلت مشكلة في الدخول، جرب تاني');
  }).finally(function(){if(btn){btn.disabled=false;btn.classList.remove('loading')}});
}
function signOut(){
  if(!authMod)return;
  authMod.a.signOut(authMod.auth).then(function(){toast('خرجت من حسابك، تقدمك محفوظ على الجهاز')});
}
function initials(n){return (n||'؟').trim().charAt(0)}
function render(){
  var slot=$('#authSlot'), dslot=$('#drawerAuth');
  [slot,dslot].forEach(function(el){
    if(!el)return;
    if(user){
      el.innerHTML='<button type="button" class="user-chip" aria-haspopup="menu" aria-expanded="false">'
        +(user.photoURL?'<img src="'+user.photoURL+'" alt="" width="30" height="30" referrerpolicy="no-referrer">'
                        :'<span class="user-ava">'+initials(user.displayName)+'</span>')
        +'<span class="user-name">'+(user.displayName||'حسابي')+'</span></button>'
        +'<div class="user-menu" role="menu" hidden>'
        +'<a role="menuitem" href="#/dashboard">لوحة تقدمي</a>'
        +'<button type="button" role="menuitem" class="signout">تسجيل الخروج</button></div>';
      var chip=el.querySelector('.user-chip'),menu=el.querySelector('.user-menu');
      chip.addEventListener('click',function(){
        var open=menu.hidden;menu.hidden=!open;chip.setAttribute('aria-expanded',String(open))});
      el.querySelector('.signout').addEventListener('click',signOut);
    }else{
      el.innerHTML='<button type="button" class="login-btn">تسجيل الدخول</button>';
      el.querySelector('.login-btn').addEventListener('click',openModal);
    }
  });
  var note=$('#authNote');
  if(note)note.hidden=configured();
  var gb=$('#googleBtn');
  if(gb)gb.disabled=!configured();
}
function openModal(){
  var m=$('#loginModal');if(!m)return;
  m.hidden=false;document.body.classList.add('modal-open');
  var b=$('#googleBtn');if(b)b.focus();
  if(configured())boot().catch(function(){});
}
function closeModal(){
  var m=$('#loginModal');if(!m)return;
  m.hidden=true;document.body.classList.remove('modal-open');
}
document.addEventListener('DOMContentLoaded',function(){
  render();
  var gb=$('#googleBtn');if(gb)gb.addEventListener('click',signIn);
  var m=$('#loginModal');
  if(m){
    m.addEventListener('click',function(e){if(e.target===m)closeModal()});
    var x=m.querySelector('.modal-close');if(x)x.addEventListener('click',closeModal);
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
  document.addEventListener('click',function(e){
    document.querySelectorAll('.user-menu').forEach(function(menu){
      if(!menu.hidden&&!menu.parentElement.contains(e.target))menu.hidden=true});
  });
  /* Stage 50: Firebase loads ONLY on login tap, or on return visits of a
     signed-in user (mf.signedIn flag) — anonymous first paint pays zero. */
  var returning=false;try{returning=localStorage.getItem('mf.signedIn')==='1'}catch(e){}
  if(configured()&&returning){var go=function(){boot().catch(function(){})};
    if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:3000});else setTimeout(go,1200)}
  if(/[?&#]login\b/.test(location.href))openModal();
});
window.MF_AUTH={open:openModal,close:closeModal,user:function(){return user}};
})();
