/* MF Google sign-in — Stage 48, hardened Stage 52.
   Ready patterns (namethatui): modal dialog, social sign-in button,
   avatar chip, dropdown menu. Firebase Auth (free tier) is lazy-loaded
   only when the user opens login, so first paint/speed are untouched.
   Progress sync design: on sign-in, local mf.* progress is merged with
   Firestore mf_users/{uid} and pulled back on other devices.
   Stage 52 fixes: redirect sign-in (iOS) now completes on return —
   a mf.authRedirect flag forces Firebase boot + getRedirectResult()
   after the round-trip (before, nothing booted and login silently
   never finished); popup-blocked falls back to redirect; display
   name/photo are HTML-escaped; modal traps focus and returns it. */
(()=>{
'use strict';
var FBV='10.12.2', bootP=null, user=null, authMod=null, lastFocus=null, syncing=false;
var DEV_EMAIL='mohamedmosha142@gmail.com'; /* Stage 62: ONLY the developer's login email is verified */
var publicProfile=null, verifyStatus=null, graduateProfile=null;
var profileEditSeq=0,profileDirty=null,profileDirtyUid=null,profileDirtyAt=0;
function FS(){return authMod.fs}
function isDev(u){return !!(u&&u.email&&u.emailVerified&&u.email.toLowerCase()===DEV_EMAIL)}
function isVerified(u){return isDev(u)||!!(publicProfile&&publicProfile.verified)}
/* The public profile name is the name the user chose to show; the
   Auth displayName can be stale on a device that has not refreshed
   since the name was edited elsewhere. Public wins everywhere. */
function displayName(){return (publicProfile&&publicProfile.name)
  ||(user&&user.displayName)||''}
var CROWN='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 8.5 7.2 12 12 5l4.8 7L21 8.5 19.4 18H4.6L3 8.5Zm1.8 11h14.4v2H4.8v-2Z"/></svg>';
function devPillHTML(){return '<span class="dev-pill" title="مطوّر MF">'+CROWN+'<span>المطوّر</span></span>'}
function devCrownHTML(){return '<span class="dev-crown" title="المطوّر">'+CROWN+'</span>'}
function badgeHTML(u){return isVerified(u)?' <span class="verified-badge" title="حساب موثّق" aria-label="حساب موثّق"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#1d9bf0" d="M12 1.7l2.5 2 3.1-.5 1 3 3 1-.5 3.1 2 2.5-2 2.5.5 3.1-3 1-1 3-3.1-.5-2.5 2-2.5-2-3.1.5-1-3-3-1 .5-3.1-2-2.5 2-2.5-.5-3.1 3-1 1-3 3.1.5z"/><path fill="#fff" d="m10.6 15.6-3-3 1.4-1.4 1.6 1.6 4.4-4.4 1.4 1.4z"/></svg></span>':''}
/* Stage 68: custom photo must win everywhere, instantly. It is cached
   on-device (keyed by uid) the moment it is set/loaded, so entry never
   flashes or falls back to the Google photo while Firestore loads. */
function cachedPhoto(uid){try{return localStorage.getItem('mf.customPhoto.'+(uid||getFlag('mf.lastUid')||''))||''}catch(e){return ''}}
function cachePhoto(uid,photo){try{if(uid&&photo&&photo.indexOf('data:')===0){localStorage.setItem('mf.customPhoto.'+uid,photo);flag('mf.lastUid',uid)}}catch(e){}}
function safePhoto(p){
  /* Round-17: same allowlist as app.js profileAvatarHTML — the header
     avatar must not load an arbitrary URL from a public doc. */
  return (typeof p==='string'&&(/^(data:image\/(jpeg|png|webp|gif);base64,)/.test(p)
    ||/^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//.test(p)))?p:'';
}
function currentPhoto(){
  var c=safePhoto(cachedPhoto(user&&user.uid));
  if(c)return c;
  if(publicProfile&&publicProfile.photo)return safePhoto(publicProfile.photo);
  return safePhoto((user&&user.photoURL)||'');
}
function publicRef(uid){return FS().doc(authMod.db,'mf_public',uid)}
function verifyRef(uid){return FS().doc(authMod.db,'mf_verify_requests',uid)}
function loadPublicProfile(){
  if(!user||!authMod)return Promise.resolve(null);
  /* round-18: capture the account — a switch mid-flight must not
     write the old profile patch into the new account's doc */
  var u=user,uid=u.uid,loadAt=Date.now();
  return FS().getDoc(publicRef(uid)).then(snap=>{
    if(!user||user.uid!==uid||deletingAccount)return null;
    if(snap.exists()){publicProfile=snap.data()||{}}
    else publicProfile={name:String(u.displayName||'').slice(0,100),photo:u.photoURL||'',bio:'',verified:isDev(u),developer:isDev(u)};
    /* An edit made while this load was in flight (or whose write had
       not landed when the snapshot was taken) is newer than the
       snapshot — overlay it so a stale load cannot revert the
       name/bio/photo locally or via the patch below. A load that
       starts after the edit settled is authoritative and clears it. */
    if(profileDirty&&profileDirtyUid===uid){
      if(!profileDirtyAt||loadAt<=profileDirtyAt)
        Object.assign(publicProfile,profileDirty);
      else profileDirty=null}
    if(!snap.exists())
      return FS().setDoc(publicRef(uid),publicProfile,{merge:true}).then(()=>{return publicProfile});
    /* Never email. Dev stays verified. A custom photo (data:) is
       never overwritten by the Google one; if this device has it
       cached but the doc lost it, restore it. The public name is
       NOT refreshed from Auth: a stale Auth displayName on this
       device used to overwrite a newer name edited elsewhere —
       only fill it when the public doc has none. */
    var patch={};
    /* Account audit: legacy/manual docs with oversized or wrong-typed
       name/bio/photo made EVERY owner update fail publicOk() in the
       rules — sanitize the fields the owner is allowed to fix. */
    if(typeof publicProfile.name!=='string'||publicProfile.name.length>100)
      patch.name=String(publicProfile.name||u.displayName||'').slice(0,100);
    else if(!publicProfile.name&&u.displayName)
      patch.name=String(u.displayName).slice(0,100);
    if(typeof publicProfile.bio!=='string'||publicProfile.bio.length>300)
      patch.bio=String(publicProfile.bio||'').slice(0,300);
    var cached=cachedPhoto(uid);
    if(publicProfile.photo&&typeof publicProfile.photo==='string'
      &&publicProfile.photo.indexOf('data:')===0&&safePhoto(publicProfile.photo))
      cachePhoto(uid,publicProfile.photo);
    else if(cached)patch.photo=cached;
    else if(!safePhoto(publicProfile.photo))patch.photo=safePhoto(u.photoURL||'');
    if(isDev(u)){patch.verified=true;patch.developer=true}
    var changed=Object.keys(patch).some(k=>{return publicProfile[k]!==patch[k]});
    publicProfile=Object.assign({},publicProfile,patch);
    if(!changed)return publicProfile; /* no Firestore write on plain entry */
    return FS().setDoc(publicRef(uid),patch,{merge:true}).then(()=>{return publicProfile});
  }).then(()=>{if(!user||user.uid!==uid)return publicProfile;
    if(publicProfile){flag('mf.bio',publicProfile.bio||null);
      if(publicProfile.name)flag('mf.displayName',publicProfile.name)}
    render();return publicProfile}).catch(()=>{return publicProfile});
}
/* An approved request whose public doc lost verified (partial
   account deletion, manual doc removal) used to be a dead end:
   requestVerification returned 'verified' without restoring it,
   and the admin queue only lists pending. Restore it — the rules
   allow the owner to set verified=true ONLY when an approved
   request exists, so this cannot self-verify. */
function ensureVerified(){
  if(isVerified(user)){verifyStatus=null;return Promise.resolve('verified')}
  var uid=user.uid;
  return loadPublicProfile().then(()=>{
    requireUid(uid);
    if(isVerified(user)){verifyStatus=null;return 'verified'}
    return FS().setDoc(publicRef(uid),{verified:true},{merge:true})
      .then(()=>{if(publicProfile)publicProfile.verified=true;
        else publicProfile={name:displayName(),verified:true};
        verifyStatus=null;render();return 'verified'});
  });
}
function loadVerifyStatus(recheck){
  if(!user||!authMod||isVerified(user))return Promise.resolve(verifyStatus);
  var uid=user.uid;
  return FS().getDoc(verifyRef(uid))
    .then(snap=>{if(!user||user.uid!==uid)return verifyStatus;
      verifyStatus=snap.exists()?(snap.data().status||'pending'):null;
      if(verifyStatus==='approved')
        return ensureVerified().catch(()=>{verifyStatus='approved';return verifyStatus});
      /* approval writes the public doc first, the request second:
         a pending request can already mean a verified profile */
      if(recheck&&verifyStatus==='pending')
        return loadPublicProfile().then(()=>{return verifyStatus});
      return verifyStatus})
    .catch(()=>{return verifyStatus});
}
function $(s){return document.querySelector(s)}
function toast(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>{t.classList.remove('show')},3200)}
function configured(){return !!(window.MF_FIREBASE&&window.MF_FIREBASE.apiKey)}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>{return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function flag(k,v){try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch(e){}}
function getFlag(k){try{return localStorage.getItem(k)}catch(e){return null}}
function authError(e){
  if(!e||e.code==='auth/popup-closed-by-user'||e.code==='auth/cancelled-popup-request')return;
  if(e.code==='auth/unauthorized-domain')toast('الدخول لسه بيتم تجهيزه على النطاق ده');
  else if(e.code==='auth/network-request-failed')toast('النت قطع أثناء الدخول، جرب تاني');
  else toast('حصلت مشكلة في الدخول، جرب تاني');
}
/* Stage 259: apply a signed-in user the moment sign-in resolves.
   The credential/popup promise carries the user, but the code used
   to discard it and wait for onAuthStateChanged — on a slow phone
   the header/profile kept saying "not signed in" for a few seconds
   after a successful login, then the account suddenly appeared.
   One shared applier for the observer AND every sign-in result;
   the observer's duplicate call for the same uid is a no-op beyond
   refreshing the user object (no profile reset, no double sync). */
var authStateKnown=false;
function applyAuthUser(u){
  if(u&&user&&user.uid===u.uid){user=u;render();return}
  if(!u&&!user&&authStateKnown){render();return}
  authStateKnown=true;
  /* Account audit: signing out must not leave the 18+ declaration,
     bio or custom photo for the next person on this device (guest
     progress itself stays, as designed). A dead session on fresh
     load (mf.signedIn set, no user) clears them too; a guest with
     no prior session keeps their own declaration across reloads. */
  if(!u&&(user||getFlag('mf.signedIn'))){flag('mf.ageConsent18',null);flag('mf.bio',null);
    flag('mf.customPhoto.'+((user&&user.uid)||getFlag('mf.lastUid')||''),null)}
  /* Stage 95 partition: a different uid on this device must not
     inherit/merge the previous user's local progress. */
  if(u){var prevUid=getFlag('mf.lastUid');
    if(prevUid&&prevUid!==u.uid){
      flag('mf.customPhoto.'+prevUid,null);
      ['mf.state','mf.pron','mf.gameBest','mf.srsDir','mf.srsDone','mf.srsDoneDay','mf.bio','mf.displayName','mf.ageConsent18','mf.authRedirect'].forEach(k=>{flag(k,null)});
      try{window.dispatchEvent(new CustomEvent('mf:state-synced'))}catch(e){}
    }
    flag('mf.lastUid',u.uid);
  }
  user=u;publicProfile=null;verifyStatus=null;graduateProfile=null;profileDirty=null;
  flag('mf.signedIn',u?'1':null);flag('mf.isDev',u&&isDev(u)?'1':null);
  flag('mf.displayName',u?(getFlag('mf.displayName')||u.displayName||null):null);
  render();
  try{window.dispatchEvent(new CustomEvent('mf:auth-changed'))}catch(e){}
  if(u){
    loadPublicProfile().then(()=>{return loadVerifyStatus()}).then(()=>{
      try{window.dispatchEvent(new CustomEvent('mf:profile-loaded'))}catch(e){}});
    syncProgress();
  }
}
function boot(){
  if(bootP)return bootP;
  bootP=Promise.all([
    import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-firestore.js')
  ]).then(m=>{
    var app=m[0].initializeApp(window.MF_FIREBASE);
    authMod={a:m[1],auth:m[1].getAuth(app),fs:m[2],db:m[2].getFirestore(app)};
    authMod.auth.languageCode=getFlag('mf.sitelang')==='"en"'?'en':'ar';
    m[1].onAuthStateChanged(authMod.auth,applyAuthUser);
    /* Complete a redirect sign-in (iOS / popup-blocked fallback).
       getRedirectResult surfaces errors (e.g. unauthorized domain)
       that onAuthStateChanged alone would swallow. */
    if(getFlag('mf.authRedirect')){
      flag('mf.authRedirect',null);
      m[1].getRedirectResult(authMod.auth).then(r=>{
        if(r&&r.user){applyAuthUser(r.user);closeModal();toast('أهلًا بيك في MF')}
      }).catch(authError);
    }
    return authMod;
  }).catch(e=>{bootP=null;throw e});
  return bootP;
}
/* Round-14: sync ONLY progress keys (whitelist). The old "every mf.*
   key" sweep uploaded device-local flags (mf.freeDictBuild…) and,
   worse, resurrected deleted mf.pron/mf.gameBest from the remote copy
   after a reset/import, because remote-only keys were merged back. */
var SYNC_KEYS=['mf.state','mf.pron','mf.gameBest','mf.srsDone','mf.srsDoneDay'];
function localProgress(){
  var out={};
  try{SYNC_KEYS.forEach(k=>{var v=localStorage.getItem(k);
    if(v!=null)out[k]=v})}catch(e){}
  return out;
}
function parseObj(s){try{var v=JSON.parse(s||'{}');
  return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch(e){return null}}
function mergePron(rStr,lStr){
  /* Account audit: a corrupt local copy must never overwrite the
     good remote one (the old catch returned localStr). */
  var r=parseObj(rStr),l=parseObj(lStr);
  if(!r)return l?lStr:'{}';if(!l)return rStr;
  try{
    var n=(o,k,h)=>{var v=o&&+o[k];return Number.isFinite(v)?Math.min(h,Math.max(0,Math.round(v))):0};
    var ra=n(r,'attempts',1e6),la=n(l,'attempts',1e6),w=la>=ra?l:r;
    return JSON.stringify({attempts:Math.max(ra,la),best:Math.max(n(r,'best',100),n(l,'best',100)),
      sum:Math.max(n(r,'sum',1e8),n(l,'sum',1e8)),last:n(w,'last',100)});
  }catch(e){return rStr}
}
function mergeGameBest(rStr,lStr){
  var rp=parseObj(rStr),lp=parseObj(lStr);
  if(!rp)return lp?lStr:'{}';if(!lp)return rStr;
  try{var o={};
    [rp,lp].forEach(src=>{
      if(src&&typeof src==='object'&&!Array.isArray(src))Object.keys(src).forEach(k=>{
        var v=+src[k];if(/^[\w-]{1,30}$/.test(k)&&Number.isFinite(v))
          o[k]=Math.max(o[k]||0,Math.min(1000,Math.max(0,Math.round(v))))})});
    return JSON.stringify(o);
  }catch(e){return rStr}
}
function mergeEntry(m,k,a,b){
  if(a&&b&&typeof a==='object'&&typeof b==='object')return false;
  if(b&&typeof b==='object')m[k]=b;
  else if(!a||typeof a!=='object')delete m[k];
  return true}
function mergeState(remoteStr,localStr){
  /* Progress must never be lost either way: union completed units /
     tests / SRS cards and keep the higher XP, whichever device synced
     last. Day+value pairs (streak/lastDay, gameXpToday/gameXpDay) are
     taken WHOLE from the side with the later day — maxing each field
     separately resurrects a dead streak on a fresh date, or pairs a
     spent games cap with a new day. Same day: higher value wins
     (idempotent re-sync; never sum, that double-counts one ledger).
     Other mf.* keys: local (this device) wins. */
  try{
    var r=parseObj(remoteStr), l=parseObj(localStr);
    if(!l)return r?remoteStr:'{}';
    if(!r)return localStr;
    /* null/wrong-typed sub-maps (legacy/manual docs) used to crash
       the merge into the local-only fallback, dropping remote XP */
    [r,l].forEach(o=>{['done','tests','srs','certificates','writing',
      'lessonDone','gates'].forEach(k=>{
      if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}})})
    /* Stage 95 reset tombstone: the side with the newer reset wins
       outright, so reset/import is not undone by max/union merge. */
    if((+l.resetAt||0)>(+r.resetAt||0))return localStr;
    if((+r.resetAt||0)>(+l.resetAt||0))return remoteStr;
    var maxMap=(a,b)=>{var o={};var val=v=>{return v===true?100:(+v||0)};Object.keys(a||{}).forEach(k=>{o[k]=val(a[k])});Object.keys(b||{}).forEach(k=>{o[k]=Math.max(o[k]||0,val(b[k]))});return o};
    var m={}; /* known fields only below: unknown/corrupt keys from either side must not poison every future merge */
    m.xp=Math.max(+r.xp||0,+l.xp||0);
    var dayPair=(rDay,rVal,lDay,lVal,cap)=>{
      rDay=typeof rDay==='string'?rDay:'';lDay=typeof lDay==='string'?lDay:'';
      var rv=Math.max(0,+rVal||0),lv=Math.max(0,+lVal||0);
      if(cap){rv=Math.min(cap,rv);lv=Math.min(cap,lv)}
      if(rDay===lDay)return[rDay,Math.max(rv,lv)];
      return rDay>lDay?[rDay,rv]:[lDay,lv]};
    var sp=dayPair(r.lastDay,r.streak,l.lastDay,l.streak,0);
    m.lastDay=sp[0];m.streak=sp[1];
    /* streak union: activity on consecutive days across devices is
       one chain — yesterday's 5 on one device + today on the other
       is 6, not the later device's restarted 1 */
    if(r.lastDay&&l.lastDay&&sp[1]>=1
      &&Math.abs((Date.parse(r.lastDay)-Date.parse(l.lastDay))/864e5)===1)
      m.streak=Math.max(sp[1],+(r.lastDay>l.lastDay?l:r).streak+1||1);
    var gp=dayPair(r.gameXpDay,r.gameXpToday,l.gameXpDay,l.gameXpToday,60);
    m.gameXpDay=gp[0];m.gameXpToday=gp[1];
    var pp=dayPair(r.pronXpDay,r.pronXpToday,l.pronXpDay,l.pronXpToday,30);
    m.pronXpDay=pp[0];m.pronXpToday=pp[1];
    var xp2=dayPair(r.srsXpDay,r.srsXpToday,l.srsXpDay,l.srsXpToday,40);
    m.srsXpDay=xp2[0];m.srsXpToday=xp2[1];
    var nw=dayPair(r.srsNewDay,r.srsNewToday,l.srsNewDay,l.srsNewToday,20);
    m.srsNewDay=nw[0];m.srsNewToday=nw[1];
    var px=dayPair(r.practiceXpDay,r.practiceXpToday,l.practiceXpDay,l.practiceXpToday,60);
    m.practiceXpDay=px[0];m.practiceXpToday=px[1];
    m.done=maxMap(r.done,l.done);
    m.tests=maxMap(r.tests,l.tests);
    m.srs=Object.assign({},r.srs||{});
    Object.keys(l.srs||{}).forEach(k=>{var a=m.srs[k],b=l.srs[k];
      if(mergeEntry(m.srs,k,a,b))return
      var w=((+b.reps||0)>(+a.reps||0)||((+b.reps||0)===(+a.reps||0)&&(b.due||'')>(a.due||'')))?b:a,
          o=w===b?a:b;
      /* Round-19: the synced copy may be trimmed (ipa/audio dropped
         to fit Firestore) — merging it back must not erase the
         fuller local card's extras. */
      m.srs[k]=Object.assign({},o,w);
      if(!m.srs[k].ipa&&o.ipa)m.srs[k].ipa=o.ipa;
      if(!m.srs[k].audio&&o.audio)m.srs[k].audio=o.audio});
    m.certificates=Object.assign({},r.certificates||{});
    Object.keys(l.certificates||{}).forEach(k=>{var a=m.certificates[k],b=l.certificates[k];
      if(mergeEntry(m.certificates,k,a,b))return
      /* pct/date from the better result; the printed name from the
         newer name edit — equal-pct merges used to drop a just-edited
         (or cleared) name and resurrect the remote one */
      var base=(+b.pct||0)>(+a.pct||0)?b:a,na=+a.nameAt||0,nb=+b.nameAt||0;
      var ns=nb>na?b:na>nb?a:(b.name?b:a);
      m.certificates[k]=Object.assign({},base===b?a:b,base,
        {name:ns.name||'',nameAt:ns===b?nb:na})});
    m.writing=Object.assign({},r.writing||{});
    Object.keys(l.writing||{}).forEach(k=>{var a=m.writing[k],b=l.writing[k];
      if(mergeEntry(m.writing,k,a,b))return
      var w=String(b.updated||'')>=String(a.updated||'')?b:a,o=w===b?a:b;
      m.writing[k]=Object.assign({},w);
      /* Round-19: same stamp, longer text wins — a trimmed synced
         copy must not overwrite the full local writing. */
      if(String(a.updated||'')===String(b.updated||'')
        &&String(o.text||'').length>String(w.text||'').length)
        m.writing[k].text=o.text;
      m.writing[k].xpDone=!!(a.xpDone||b.xpDone)});
    m.lessonDone={};[r.lessonDone||{},l.lessonDone||{}].forEach(src=>{
      Object.keys(src).forEach(k=>{
        m.lessonDone[k]=Array.from(new Set([].concat(m.lessonDone[k]||[],src[k]||[])))})});
    m.badges=Array.from(new Set([].concat(r.badges||[],l.badges||[])));
    m.gates=Object.assign({},r.gates||{});
    for(var k in l.gates)m.gates[k]=!!(m.gates[k]||l.gates[k]);
    m.resetAt=Math.max(+r.resetAt||0,+l.resetAt||0);
    /* placement + plan follow the NEWER edit (placementAt /
       plan.updated), and the placement score travels with its own
       result — max-merging the score paired an old 80% with a new
       recommendation, and a stale device overwrote a newer plan */
    /* newer side wins, unless it has no placement at all */
    var pw=l.placement&&(+l.placementAt||0)>=(+r.placementAt||0)?l:(r.placement?r:l); /* stage296: empty guest side must not erase a saved placement */
    m.placement=pw.placement||'';
    m.placementAt=+pw.placementAt||0;
    m.startSub=/^(A1|A2|B1|B2|C1|C2)\.[123]$/.test(pw.startSub||'')?pw.startSub:'';
    var ps=(pw.tests||{}).placement;
    if(ps==null)delete m.tests.placement;else m.tests.placement=ps;
    m.plan=r.plan&&l.plan?((+l.plan.updated||0)>=(+r.plan.updated||0)?l.plan:r.plan)
      :(l.plan||r.plan);
    return JSON.stringify(m);
  }catch(e){return remoteStr||localStr}
}
var syncQueued=false,syncTrimToast=false,syncDirty=false,syncFailToast=false;
function byteLen(s){return new Blob([s]).size}
/* Round-19: mf_users.progress is capped at 900K chars by the rules
   and the whole Firestore doc at ~1MiB — a heavy SRS+writing user
   (600 writing texts, thousands of cards, Arabic = 2 bytes/char)
   silently stopped syncing. The LOCAL copy stays complete; only
   the uploaded copy is trimmed, least-critical first: old writing
   texts (stubs keep checks/xpDone), then SRS ipa/audio extras
   (schedule + fr/ar kept; mergeState restores extras locally),
   then never-reviewed / farthest-due cards as a last resort. */
function trimStateForSync(str,budget){
  var fit=x=>{return x.length<=880000&&byteLen(x)<=budget};
  if(fit(str))return str;
  var o;try{o=JSON.parse(str)}catch(e){return str}
  if(!o||typeof o!=='object'||Array.isArray(o))return str;
  var r=null,out=()=>{var x=JSON.stringify(o);return fit(x)?x:null};
  var wk=Object.keys(o.writing||{}).sort((a,b)=>{
    return ((o.writing[b]||{}).updated||'')>((o.writing[a]||{}).updated||'')?1:-1});
  var cap=(n,keep)=>{wk.forEach((k,i)=>{var w=o.writing[k];
    if(w)w.text=i<keep?String(w.text||'').slice(0,n)
      .replace(/[\uD800-\uDBFF]$/,''):''})};
  cap(600,30);r=out();if(r)return r;
  cap(0,0);r=out();if(r)return r;
  Object.values(o.srs||{}).forEach(c=>{
    if(c){delete c.ipa;delete c.audio}});
  r=out();if(r)return r;
  var sk=Object.keys(o.srs||{}).sort((a,b)=>{
    var x=o.srs[a]||{},y=o.srs[b]||{};
    return ((x.reps||x.step)?1:0)-((y.reps||y.step)?1:0)
      ||((y.due||'')>(x.due||'')?1:-1)});
  while(sk.length&&!r){
    sk.splice(0,Math.max(50,Math.floor(sk.length/10)))
      .forEach(k=>{delete o.srs[k]});
    r=out()}
  return r||JSON.stringify(o);
}
function syncProgress(){
  if(!user||!authMod||deletingAccount)return Promise.resolve();
  syncDirty=true;
  if(syncing){syncQueued=true;return Promise.resolve()}
  syncing=true;
  /* round-18: capture the account — signing out/in as someone else
     while getDoc is in flight wrote the new name/email/photo into
     the old account's doc (and merged its progress locally) */
  var u=user,uid=u.uid;
  var ref=FS().doc(authMod.db,'mf_users',uid);
  return FS().getDoc(ref).then(snap=>{
    if(!user||user.uid!==uid||deletingAccount)return 'abort';
    var data=(snap.exists()&&snap.data())||{};
    var remoteAll=data.progress||{}, local=localProgress();
    var remote={};SYNC_KEYS.forEach(k=>{
      if(typeof remoteAll[k]==='string')remote[k]=remoteAll[k]});
    var resetAt=str=>{try{return +JSON.parse(str||'{}').resetAt||0}catch(e){return 0}};
    var lReset=resetAt(local['mf.state']),rReset=resetAt(remote['mf.state']);
    var merged;
    if(lReset>rReset)merged=Object.assign({},local);       /* reset/import wins whole */
    else if(rReset>lReset)merged=Object.assign({},remote); /* other device reset wins */
    else{
      merged=Object.assign({},remote,local);
      if(remote['mf.state']||local['mf.state'])
        merged['mf.state']=mergeState(remote['mf.state'],local['mf.state']);
      if(remote['mf.pron']||local['mf.pron'])
        merged['mf.pron']=mergePron(remote['mf.pron'],local['mf.pron']);
      if(remote['mf.gameBest']||local['mf.gameBest'])
        merged['mf.gameBest']=mergeGameBest(remote['mf.gameBest'],local['mf.gameBest']);
      /* srsDone+day are a pair (JSON strings compare lexicographically):
         later day wins whole, same day takes the max count */
      var rDay=remote['mf.srsDoneDay']||'',lDay=local['mf.srsDoneDay']||'';
      /* round-27: a missing count on the winning side must not pair
         the other side's stale count with the newer day */
      if(rDay>lDay){merged['mf.srsDoneDay']=rDay;merged['mf.srsDone']=remote['mf.srsDone']||'0'}
      else if(lDay>rDay){merged['mf.srsDoneDay']=lDay;merged['mf.srsDone']=local['mf.srsDone']||'0'}
      else if(rDay&&rDay===lDay)
        merged['mf.srsDone']=String(Math.max(parseInt(remote['mf.srsDone'])||0,
          parseInt(local['mf.srsDone'])||0))
    }
    /* Reset branch took one side whole — run it through the merge
       with itself so unknown/corrupt top-level keys are dropped
       there too instead of poisoning local + cloud. */
    if(merged['mf.state']&&lReset!==rReset)
      merged['mf.state']=mergeState(merged['mf.state'],merged['mf.state']);
    Object.keys(merged).forEach(k=>{if(merged[k]==null)delete merged[k]});
    var stateBefore=null;try{stateBefore=localStorage.getItem('mf.state')}catch(e){}
    SYNC_KEYS.forEach(k=>{try{
      if(merged[k]==null){if(rReset>lReset)localStorage.removeItem(k)}
      else if(localStorage.getItem(k)!==merged[k])localStorage.setItem(k,merged[k]);
    }catch(e){}});
    flag('mf.lastSyncAt',String(Date.now()));
    /* Stage 95: pulled progress must show now, not after reload, and
       must not be clobbered by stale in-memory state on next save. */
    try{if(merged['mf.state']&&merged['mf.state']!==stateBefore)
      window.dispatchEvent(new CustomEvent('mf:state-synced'))}catch(e){}
    /* Round-19: upload copy may be trimmed to fit the doc ceiling;
       `merged` above already landed in localStorage complete. */
    var photo=currentPhoto(),up=Object.assign({},merged),trimmed=false;
    /* Rules caps for the small progress keys: a corrupt/huge local
       copy must not block the whole sync write forever. */
    [['mf.pron',10000],['mf.gameBest',10000],['mf.srsDone',100],['mf.srsDoneDay',100]]
      .forEach(p=>{if(up[p[0]]&&up[p[0]].length>p[1])
        up[p[0]]=p[1]>100?'{}':up[p[0]].slice(0,100)});
    if(up['mf.state']){
      var other=0;SYNC_KEYS.forEach(k=>{
        if(k!=='mf.state'&&up[k])other+=byteLen(up[k])});
      /* the data: photo lives in mf_public; its mf_users copy is
         never read back, so it yields space first when state is big */
      if(photo.indexOf('data:')===0&&byteLen(up['mf.state'])>650000)photo='';
      var t=trimStateForSync(up['mf.state'],940000-other-byteLen(photo));
      if(t!==up['mf.state']){up['mf.state']=t;trimmed=true}
    }
    if(JSON.stringify(up)===JSON.stringify(remote)&&Object.keys(remoteAll).length===Object.keys(remote).length)return null; /* nothing new to save */
    /* no merge:true — a merged write would keep deleted progress
       keys (mf.pron after reset) alive inside the remote map */
    return FS().setDoc(ref,{name:String(displayName()||'').slice(0,200),email:u.email||'',
      photo:photo,progress:up,updatedAt:Date.now()})
      .then(()=>{if(trimmed&&!syncTrimToast){syncTrimToast=true;
        toast('تقدمك كبير: النسخة المتزامنة مختصرة، والكاملة على جهازك زي ما هي')}});
  }).then(r=>{if(r==='abort')return;syncDirty=false;syncFailToast=false;
      if(!getFlag('mf.syncToastShown')){flag('mf.syncToastShown','1');toast('تقدمك اتحفظ في حسابك')}})
    .catch(e=>{
      /* Offline: getDoc rejects (no Firestore persistence), so the
         write never even queues — keep syncDirty and retry on the
         online event below instead of silently dropping the sync.
         A size/other rejection while online must not stay silent. */
      if(e&&(e.code==='invalid-argument'||e.code==='resource-exhausted')
        &&!syncTrimToast){syncTrimToast=true;
        toast('المزامنة ما تمتش عشان الحجم، وتقدمك محفوظ على جهازك')}
      else if(!syncFailToast&&!(typeof navigator!=='undefined'&&navigator.onLine===false)){
        syncFailToast=true;
        toast('المزامنة ما تمتش، وتقدمك على جهازك وهيتزامن لما النت يرجع')}})
    .finally(()=>{syncing=false;if(syncQueued){syncQueued=false;syncProgress()}});
}

/* Stage 135: Google Identity Services — the official Google button
   opens the account-chooser box directly (accounts.google.com popup)
   over MF; the returned ID token signs into Firebase via
   signInWithCredential. No Firebase handler page is ever shown.
   If GIS cannot load/render (offline, in-app webview), the custom
   button stays and uses signInWithPopup on our own authDomain. */
var gisP=null;
function gisCredential(resp){
  if(!resp||!resp.credential){authError(null);return}
  boot().then(m=>{
    var cred=m.a.GoogleAuthProvider.credential(resp.credential);
    return m.a.signInWithCredential(m.auth,cred);
  }).then(r=>{
    if(r&&r.user)applyAuthUser(r.user);
    closeModal();toast('أهلًا بيك في MF');
    setTimeout(()=>{var chip=$('#authSlot .user-chip');if(chip)chip.focus()},350);
  }).catch(authError);
}
function loadGIS(){
  if(gisP)return gisP;
  var cid=window.MF_FIREBASE&&window.MF_FIREBASE.googleClientId;
  if(!cid)return Promise.reject(new Error('no-client-id'));
  gisP=new Promise((resolve,reject)=>{
    var done=false;
    var fail=()=>{if(!done){done=true;reject(new Error('gis-load'))}};
    var sc=document.createElement('script');
    sc.src='https://accounts.google.com/gsi/client';sc.async=true;
    sc.onload=()=>{
      try{
        window.google.accounts.id.initialize({
          client_id:cid,callback:gisCredential,
          auto_select:false,cancel_on_tap_outside:true});
        var host=$('#gisBtn');
        if(host){
          host.innerHTML='';
          window.google.accounts.id.renderButton(host,{
            type:'standard',theme:'outline',size:'large',
            text:'continue_with',shape:'rectangular',
            logo_alignment:'center',locale:getFlag('mf.sitelang')==='"en"'?'en':'ar',
            width:Math.min(400,Math.max(260,host.clientWidth||320))});
          /* Swap only once Google's button actually rendered. */
          setTimeout(()=>{
            if(host.querySelector('iframe,div[role="button"]')){
              host.hidden=false;
              var gb=$('#googleBtn');if(gb)gb.hidden=true;
            }
          },600);
        }
        if(!done){done=true;resolve(true)}
      }catch(e){fail()}
    };
    sc.onerror=fail;
    setTimeout(fail,6000);
    document.head.appendChild(sc);
  }).catch(e=>{gisP=null;throw e});
  return gisP;
}
function popupSignIn(m){
  /* Stage 134: account-chooser POPUP over the site on every device
     (incl. iPhone) — never a redirect to the Firebase handler page.
     prompt=select_account always shows the user's Google accounts. */
  var provider=new m.a.GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  return m.a.signInWithPopup(m.auth,provider);
}
function signIn(){
  if(!configured()){toast('تسجيل الدخول بيتم تفعيله دلوقتي، جرب كمان شوية');return}
  var btn=$('#googleBtn'), note=$('#popupNote');
  if(note)note.hidden=true;
  if(btn){btn.disabled=true;btn.classList.add('loading')}
  /* If Firebase already booted (it preloads when the modal opens),
     open the popup SYNCHRONOUSLY inside the tap — Safari/Chrome only
     allow popups tied directly to the user gesture, an awaited import
     first is what got the popup blocked and forced the old redirect. */
  var attempt=authMod?popupSignIn(authMod):boot().then(popupSignIn);
  attempt.then(r=>{
    if(r&&r.user)applyAuthUser(r.user);
    closeModal();toast('أهلًا بيك في MF');
    setTimeout(()=>{var chip=$('#authSlot .user-chip');if(chip)chip.focus()},350);
  }).catch(e=>{
    if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment')){
      /* No redirect page: explain in the modal and let them retry /
         open in the real browser (in-app webviews block popups). */
      if(note)note.hidden=false;
      toast('المتصفح منع نافذة اختيار الحساب');
    }else authError(e);
  }).finally(()=>{if(btn){btn.disabled=false;btn.classList.remove('loading')}});
}
var syncTimer=null,deletingAccount=false;
function queueSync(){
  /* Stage 95: debounced upload on save while signed in. */
  if(!user||!authMod||deletingAccount)return;
  syncDirty=true;
  clearTimeout(syncTimer);
  syncTimer=setTimeout(()=>{syncTimer=null;syncProgress()},2500);
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&syncTimer){clearTimeout(syncTimer);syncTimer=null;syncProgress()}
  else if(!document.hidden&&syncDirty&&!syncTimer)syncProgress();
});
/* Offline queue: progress saved offline syncs as soon as the
   connection returns, without waiting for the next save/reload. */
window.addEventListener('online',()=>{
  if(syncDirty&&user&&authMod&&!deletingAccount)syncProgress()});
function signOut(){
  var pending=null;
  if(syncTimer){clearTimeout(syncTimer);syncTimer=null;pending=syncProgress()}
  if(!authMod)return;
  var doOut=()=>{
  authMod.a.signOut(authMod.auth).then(()=>{
    /* Stage 95: clear cached identity; keep mf.lastUid only as the
       partition marker so the next different uid starts clean. */
    var lastUid=getFlag('mf.lastUid');
    if(lastUid)flag('mf.customPhoto.'+lastUid,null);
    flag('mf.signedIn',null);flag('mf.displayName',null);flag('mf.isDev',null);flag('mf.bio',null);
    _renderSig='';render();
    toast('خرجت من حسابك');
  }).catch(()=>{toast('حصلت مشكلة في الخروج، جرب تاني')});};
  if(pending)Promise.race([pending,new Promise(r=>{setTimeout(r,4000)})]).then(doOut,doOut);
  else doOut();
}
function initials(n){return [...(n||'؟').trim()][0]||'؟'}
var _renderSig='';
function render(){
  var slot=$('#authSlot');
  /* Stage 92 perf: hashchange used to rewrite the avatar <img> (a data:
     URL) on every route — skip when nothing visible changed. */
  var sig=(location.hash==='#/profile'?'p':'')+'|'+(user?user.uid+'|'+currentPhoto()+'|'+displayName()+'|'+isVerified(user):(getFlag('mf.signedIn')||'')+'|'+cachedPhoto()+'|'+(getFlag('mf.displayName')||''));
  if(sig===_renderSig&&slot&&slot.innerHTML)return;_renderSig=sig;
  /* Stage 64 (ready profile pattern): on the profile page itself the
     header avatar is redundant — hide it there, show it elsewhere. */
  if(slot)slot.hidden=(location.hash==='#/profile');
  if(slot){
    if(user||getFlag('mf.signedIn')==='1'){
      /* Stage 63/135: avatar ONLY in header; signed-in placeholder
         (cached photo/name) never flashes the login button. */
      var dev=user?isDev(user):getFlag('mf.isDev')==='1';
      var photo=user?currentPhoto():safePhoto(cachedPhoto());
      var name=user?displayName():getFlag('mf.displayName');
      slot.innerHTML='<a class="user-chip'+(dev?' dev-chip':'')+'" href="#/profile" aria-label="الملف الشخصي'+(dev?' — المطوّر':'')+'">'
        +(photo?'<img src="'+esc(photo)+'" alt="" width="34" height="34" referrerpolicy="no-referrer">'
                        :'<span class="user-ava" aria-hidden="true">'+esc(initials(name))+'</span>')
        +(dev?devCrownHTML():'')+'</a>';
    }else{
      slot.innerHTML='<button type="button" class="login-btn">تسجيل الدخول</button>';
      slot.querySelector('.login-btn').addEventListener('click',openModal);
    }
  }
  var note=$('#authNote');
  if(note)note.hidden=configured();
  var gb=$('#googleBtn');
  if(gb&&!gb.classList.contains('loading'))gb.disabled=!configured();
  /* Stage 66: welcome title carries the signed-in name as written in
     the site; guests keep the plain welcome. */
  var wh=document.querySelector('.phero h1');
  if(wh){var wn=user?displayName():(getFlag('mf.signedIn')==='1'?(getFlag('mf.displayName')||''):'');
    var enW=getFlag('mf.sitelang')==='\"en\"',brand='<span class="phero-brand" dir="ltr">MF</span>'; /* stage296: keep English welcome English */
    wh.innerHTML=(enW?(wn?'Welcome, '+esc(wn)+',<br>to ':'Welcome to '):(wn?'مرحبًا بك '+esc(wn)+'<br>في ':'مرحبًا بك في '))
      +brand+(enW?(wn?' — learn French':'<br>learn French'):(wn?' لتعلم اللغة الفرنسية':'<br>لتعلم اللغة الفرنسية'));}
}
function focusables(m){
  return Array.prototype.filter.call(
    m.querySelectorAll('button,a[href],[tabindex]:not([tabindex="-1"])'),
    el=>{return !el.disabled&&el.offsetParent!==null});
}
/* Stage 134: preload Firebase the moment a finger lands on any login
   button, so by the Google tap the popup can open synchronously. */
document.addEventListener('pointerdown',e=>{
  if(e.target.closest&&e.target.closest('.login-btn')&&configured()){boot().catch(()=>{});loadGIS().catch(()=>{})}
},{passive:true});
function openModal(){
  var m=$('#loginModal');if(!m||!m.hidden)return;
  lastFocus=document.activeElement;
  m.hidden=false;document.body.classList.add('modal-open');
  var b=$('#googleBtn');if(b&&!b.hidden)b.focus();else{var g=$('#gisBtn');if(g)g.setAttribute('tabindex','-1'),g.focus()}
  if(configured()){boot().catch(()=>{});loadGIS().catch(()=>{})}
}
function closeModal(){
  var m=$('#loginModal');if(!m||m.hidden)return;
  m.hidden=true;document.body.classList.remove('modal-open');
  if(lastFocus&&document.contains(lastFocus))lastFocus.focus();
  else{var chip=$('#authSlot .user-chip, #authSlot .login-btn');if(chip)chip.focus()}
  lastFocus=null;
}
document.addEventListener('DOMContentLoaded',()=>{
  render();
  window.addEventListener('hashchange',render);
  var gb=$('#googleBtn');if(gb)gb.addEventListener('click',signIn);
  var m=$('#loginModal');
  if(m){
    m.addEventListener('click',e=>{if(e.target===m)closeModal()});
    var x=m.querySelector('.modal-close');if(x)x.addEventListener('click',closeModal);
    var priv=m.querySelector('.modal-privacy a');
    if(priv)priv.addEventListener('click',closeModal);
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){closeModal();return}
    /* Focus trap: Tab cycles inside the open modal only. */
    if(e.key==='Tab'&&m&&!m.hidden){
      var f=focusables(m);if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
      else if(!m.contains(document.activeElement)){e.preventDefault();first.focus()}
    }
  });
  /* Stage 50: Firebase loads ONLY on login tap, or on return visits of a
     signed-in user (mf.signedIn flag) — anonymous first paint pays zero.
     Stage 52: also boot when returning from a redirect sign-in, or the
     iOS flow never completes. */
  var redirecting=!!getFlag('mf.authRedirect');
  var returning=getFlag('mf.signedIn')==='1'||redirecting;
  if(configured()&&returning){var go=()=>{boot().catch(()=>{})};
    /* Stage 92 perf: Firebase (auth+firestore modules) used to boot at
       first idle and freeze entry on phones. Cached avatar/name paint
       instantly; the real boot waits for a quiet moment after load,
       unless the user heads to profile/developer or taps login. */
    var needsNow=()=>{return /^#\/(profile|developer|graduates|messages|u\b)/.test(location.hash)};
    if(redirecting||needsNow())go();
    else{
      var booted=false,bootOnce=()=>{if(booted)return;booted=true;go()};
      window.addEventListener('hashchange',()=>{if(needsNow())bootOnce()});
      var arm=()=>{if('requestIdleCallback' in window)requestIdleCallback(bootOnce,{timeout:2500});else setTimeout(bootOnce,1500)};
      if(document.readyState==='complete')setTimeout(arm,800);
      else window.addEventListener('load',()=>{setTimeout(arm,800)},{once:true});
    }}
  if(/[?&#]login\b/.test(location.href))openModal();
});
/* Stage 134: profile edits are optimistic + time-boxed. Before, save
   chained updateProfile -> setDoc -> full progress sync -> bio setDoc
   with no timeout: on a slow second device Firestore's setDoc promise
   stays pending until server ack, so the button hung on "بيحفظ…".
   Now the UI updates instantly, one merged write runs in background,
   and after 9s we report queued (Firestore syncs it when back). */
function withTimeout(p,ms){return Promise.race([p,new Promise(r=>{setTimeout(()=>{r('queued')},ms||9000)})])}
function updateProfileFields(name,bio,tried){
  name=String(name||'').trim().slice(0,60);
  if(!name)return Promise.reject(new Error('empty'));
  /* Account audit: bio===undefined means the form rendered before
     the public profile loaded (empty textarea) — preserve the saved
     bio instead of wiping it, and do not let the stale Auth name in
     that form overwrite a newer public name. */
  if(bio==null&&!publicProfile&&user&&authMod&&!tried)
    return loadPublicProfile().then(()=>{return updateProfileFields(
      publicProfile&&publicProfile.name&&name===user.displayName
        ?publicProfile.name:name,bio,1)});
  if(bio!=null)bio=String(bio).trim().slice(0,300);
  var uid=user&&user.uid,seq=++profileEditSeq,
    prev={name:publicProfile&&publicProfile.name,bio:publicProfile&&publicProfile.bio,
      fn:getFlag('mf.displayName'),fb:getFlag('mf.bio')};
  profileDirty=Object.assign({},profileDirtyUid===uid?profileDirty:null,{name:name});
  if(bio!=null)profileDirty.bio=bio;
  profileDirtyUid=uid;profileDirtyAt=0;
  if(publicProfile){publicProfile.name=name;
    if(bio!=null)publicProfile.bio=bio}
  flag('mf.displayName',name);if(bio!=null)flag('mf.bio',bio||null);render();
  return boot().then(m=>{
    if(uid)requireUid(uid);else requireUser();
    /* the public doc is authoritative; the Auth displayName is a
       secondary copy — its failure alone must not report the
       (already saved) profile edit as failed */
    var authP=m.a.updateProfile(user,{displayName:name}).catch(()=>{});
    var patch={name:name};if(bio!=null)patch.bio=bio;
    var pub=FS().setDoc(publicRef(user.uid),patch,{merge:true});
    return withTimeout(pub.then(()=>{return authP}))
      .then(r=>{if(profileEditSeq===seq)profileDirtyAt=Date.now();render();return r});
  }).catch(e=>{
    /* A denied write must not leave the unsaved name/bio showing
       as saved (profile + flags) until the next load. */
    if(profileEditSeq===seq&&user&&user.uid===uid){
      profileDirty=null;
      if(publicProfile){publicProfile.name=prev.name;
        if(bio!=null)publicProfile.bio=prev.bio}
      flag('mf.displayName',prev.fn);if(bio!=null)flag('mf.bio',prev.fb);render()}
    throw e});
}
function updateName(name){return updateProfileFields(name)}
function updatePhoto(dataUrl){
  if(!dataUrl||dataUrl.length>180000||!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(dataUrl))return Promise.reject(new Error('photo-size'));
  var uid=user&&user.uid,seq=++profileEditSeq,
    prev={photo:publicProfile&&publicProfile.photo,cache:uid?cachedPhoto(uid):''};
  profileDirty=Object.assign({},profileDirtyUid===uid?profileDirty:null,{photo:dataUrl});
  profileDirtyUid=uid;profileDirtyAt=0;
  if(!publicProfile)publicProfile={name:displayName(),verified:isDev(user)};
  publicProfile.photo=dataUrl;
  if(user)cachePhoto(user.uid,dataUrl);
  render(); /* instant preview everywhere, upload continues behind */
  return boot().then(()=>{
    if(uid)requireUid(uid);else requireUser();
    cachePhoto(user.uid,dataUrl);
    return withTimeout(FS().setDoc(publicRef(user.uid),
      {photo:dataUrl},{merge:true}))
      .then(r=>{if(profileEditSeq===seq)profileDirtyAt=Date.now();
        toast(r==='queued'?'صورتك اتحفظت وهتتزامن لما النت يرجع':'صورتك اتحدّثت');return dataUrl});
  }).catch(e=>{
    if(profileEditSeq===seq&&user&&user.uid===uid){
      profileDirty=null;
      if(publicProfile)publicProfile.photo=prev.photo;
      flag('mf.customPhoto.'+uid,prev.cache||null);render()}
    throw e});
}
function requestVerification(){
  return boot().then(()=>{
    requireUser();
    if(isVerified(user))return 'verified';
    if(verifyStatus==='pending')return 'pending';
    /* the admin reviews the name/photo the public actually sees */
    return loadPublicProfile().then(()=>{
    requireUser();
    if(isVerified(user))return 'verified';
    var ref=verifyRef(user.uid);
    return FS().getDoc(ref)
     .then(snap=>{
       if(snap.exists()){var st=snap.data().status;
         if(st==='approved')return ensureVerified();
         if(st==='pending'){verifyStatus='pending';return 'pending'}
         /* round-27: a legacy/manual 'rejected' doc could never be
            re-requested — rules only let the owner update a pending
            doc, and merge kept the stale approvedAt. Delete first
            (owner delete is allowed), then create fresh. */
         return FS().deleteDoc(ref).then(()=>{return create()})}
       return create();
       function create(){
         return FS().setDoc(ref,
          {uid:user.uid,name:String(displayName()||'').slice(0,200),photo:currentPhoto(),status:'pending',createdAt:Date.now()})
          .then(()=>{verifyStatus='pending';toast('طلب التوثيق اتبعت');return 'pending'})}
     });
    });
  });
}
function listVerifyRequests(){
  return boot().then(()=>{
    requireAdmin();
    var q=FS().query(FS().collection(authMod.db,'mf_verify_requests'),
      FS().where('status','==','pending'),FS().limit(200));
    return FS().getDocs(q).then(snap=>{
      var out=[];snap.forEach(d=>{out.push(Object.assign({uid:d.id},d.data()))});
      /* oldest first: the queue is reviewed in request order */
      return out.sort((a,b)=>{return (a.createdAt||0)-(b.createdAt||0)})});
  });
}
function approveVerification(uid){
  return boot().then(()=>{
    requireAdmin();
    return FS().setDoc(publicRef(uid),{verified:true},{merge:true}).then(()=>{
      return FS().setDoc(verifyRef(uid),
        {status:'approved',approvedAt:Date.now()},{merge:true});
    }).then(()=>{toast('الحساب بقى موثّق');return true});
  });
}
function rejectVerification(uid){
  return boot().then(()=>{
    requireAdmin();
    /* Rules already allow admin delete on mf_verify_requests, so no
       rules republish is needed. Deleting (not status:'rejected')
       lets the user send a fresh request later. */
    return FS().deleteDoc(verifyRef(uid))
      .then(()=>{toast('طلب التوثيق اتلغى');return true});
  });
}
/* Stage 138: MF graduates — opt-in public listing for B2+ only.
   Consent is explicit; contact is a link the graduate chooses to
   publish (never the account email). Removing consent deletes doc. */
function gradRef(uid){return FS().doc(authMod.db,'mf_graduates',uid)}
function cleanContact(v){
  v=String(v||'').trim().slice(0,200);
  if(!v)return '';
  if(!/^https:\/\/(wa\.me|api\.whatsapp\.com|www\.instagram\.com|instagram\.com|t\.me|www\.tiktok\.com)\//.test(v))throw new Error('contact');
  return v;
}
function publishGraduate(d){
  return boot().then(()=>{
    requireUser();
    /* Account audit: publishing before the public profile loaded
       used a stale name and wiped the graduate bio with '' */
    var pre=publicProfile?Promise.resolve():loadPublicProfile();
    return pre.then(()=>{
    requireUser();
    if(!isVerified(user))throw new Error('not-verified');
    var level=['B2','C1','C2'].includes(d&&d.level)?d.level:'';
    var pct=Math.round(Math.min(100,Math.max(0,+(d&&d.pct)||0)));
    if(!level||pct<50)throw new Error('level');
    var doc={name:String(displayName()||'طالب MF').slice(0,100),
      photo:currentPhoto().slice(0,200000),level:level,pct:pct,
      bio:String(d&&d.bio!=null?d.bio:(publicProfile&&publicProfile.bio)||'').trim().slice(0,300),
      contact:cleanContact(d&&d.contact),consent:true,status:'pending',
      tip:String((d&&d.tip)||'').trim().slice(0,300),acceptChat:!(d&&d.acceptChat===false),acceptVideo:!(d&&d.acceptVideo===false),updatedAt:Date.now()};
    return withTimeout(FS().setDoc(gradRef(user.uid),doc)).then(r=>{
      graduateProfile=doc;toast(r==='queued'?'اتحفظ وهيتزامن لما النت يرجع':'طلبك اتبعت للإدارة للمراجعة');return doc});
    });
  });
}
function unpublishGraduate(){
  return boot().then(()=>{
    requireUser();
    return FS().deleteDoc(gradRef(user.uid)).then(()=>{
      graduateProfile=null;toast('اتشلت من خريجو MF');return true});
  });
}
function myGraduate(){
  /* round-27: an approved cache hid admin removal/unpublish on
     another device for the whole session — always re-read, keep
     the cache only as an offline fallback */
  return boot().then(()=>{
    if(!user)return null;
    var uid=user.uid;
    return FS().getDoc(gradRef(uid)).then(snap=>{
      if(!user||user.uid!==uid)return null;
      graduateProfile=snap.exists()?snap.data():null;return graduateProfile});
  }).catch(()=>{return graduateProfile});
}
function listGraduates(){
  return boot().then(()=>{
    var q=FS().query(FS().collection(authMod.db,'mf_graduates'),
      FS().where('status','==','approved'),FS().limit(60));
    return FS().getDocs(q).then(snap=>{
      var out=[];snap.forEach(d=>{var v=d.data()||{};
        if(v.consent===true&&v.status==='approved'&&['B2','C1','C2'].includes(v.level))
          out.push({uid:d.id,name:v.name||'طالب MF',photo:v.photo||'',level:v.level,
            pct:Math.round(+v.pct||0),bio:v.bio||'',contact:v.contact||'',tip:v.tip||'',acceptChat:v.acceptChat!==false,acceptVideo:v.acceptVideo!==false})});
      var rank={C2:3,C1:2,B2:1};
      return out.sort((a,b)=>{return rank[b.level]-rank[a.level]||b.pct-a.pct});
    });
  });
}
function listGraduateRequests(){
  return boot().then(()=>{
    requireAdmin();
    var q=FS().query(FS().collection(authMod.db,'mf_graduates'),
      FS().where('status','==','pending'),FS().limit(200));
    return FS().getDocs(q).then(snap=>{
      var out=[];snap.forEach(d=>{var v=d.data()||{};
        out.push({uid:d.id,name:v.name||'طالب MF',photo:v.photo||'',level:v.level||'',
          pct:Math.round(+v.pct||0),bio:v.bio||'',contact:v.contact||'',tip:v.tip||'',
          acceptChat:v.acceptChat!==false,acceptVideo:v.acceptVideo!==false,
          updatedAt:v.updatedAt||0})});
      return out});
  });
}
function approveGraduate(uid){
  return boot().then(()=>{
    requireAdmin();
    return FS().setDoc(gradRef(uid),{status:'approved',approvedAt:Date.now()},{merge:true})
      .then(()=>{toast('الخريج بقى ظاهر ومرشد MF');return true});
  });
}
function rejectGraduate(uid){
  return boot().then(()=>{
    requireAdmin();
    return FS().deleteDoc(gradRef(uid))
      .then(()=>{toast('طلب الخريج اتلغى');return true});
  });
}
function isMentor(uid){
  return boot().then(()=>{
    return FS().getDoc(gradRef(uid)).then(snap=>{
      var v=snap.exists()?snap.data():null;
      return !!(v&&v.status==='approved'&&v.consent===true)?v.level||'':''});
  }).catch(()=>{return ''});
}

/* Stage 140: in-site graduate chat + video. Contact starts as a
   REQUEST; the graduate approves/rejects before any message or
   WebRTC signal can be written (enforced again in Firestore rules).
   Block/report are first-class safety actions. */
function contactRef(id){return FS().doc(authMod.db,'mf_contact_requests',id)}
function requireUser(){if(!user)throw new Error('signed-out');return user}
function requireAdmin(){if(!isDev(user))throw new Error('not-admin')}
function requireUid(uid){if(!user||user.uid!==uid)throw new Error('signed-out')}
function requestContact(g,type,intro){
  return boot().then(()=>{
    var u=requireUser();
    if(!g||!g.uid||g.uid===u.uid)throw new Error('graduate');
    type=type==='video'?'video':'chat';
    /* round-27: rules pin requesterName/Photo to the public profile
       (anti-impersonation) — load it first so the values match
       even when the request is sent right after sign-in */
    return loadPublicProfile().then(()=>{
      requireUid(u.uid);
      /* Re-read the doc itself: the in-memory profile may carry a
         cached photo whose patch write was denied/offline, and the
         rules pin these fields to the stored doc exactly. */
      return FS().getDoc(publicRef(u.uid)).then(snap=>{
      requireUid(u.uid);
      var pd=snap.exists()?(snap.data()||{}):{};
      var now=Date.now();
      var doc={requesterUid:u.uid,graduateUid:g.uid,participants:[u.uid,g.uid],
        type:type,status:'pending',intro:String(intro||'').trim().slice(0,500),
        requesterName:String(pd.name||'طالب MF').slice(0,100),
        requesterPhoto:String(pd.photo||'').slice(0,200000),
        graduateName:String(g.name||'طالب MF').slice(0,100),
        graduatePhoto:String(g.photo||'').slice(0,200000),
        createdAt:now,updatedAt:now};
      return FS().addDoc(FS().collection(authMod.db,'mf_contact_requests'),doc)
        .then(ref=>{toast('طلبك اتبعت للخريج للموافقة');return Object.assign({id:ref.id},doc)});
      });
    });
  });
}
function getContact(id){
  /* round-27: admin report review — rules already let the admin
     read a reported conversation; the UI had no way to open one
     that the admin is not a participant in. */
  return boot().then(()=>{
    requireAdmin();
    return FS().getDoc(contactRef(id)).then(snap=>{
      return snap.exists()?Object.assign({id:snap.id},snap.data()):null});
  });
}
function watchContacts(cb,errCb){
  var unsub=null,cancelled=false;
  boot().then(()=>{
    if(cancelled||!user){if(cb)cb([]);return}
    var q=FS().query(FS().collection(authMod.db,'mf_contact_requests'),
      FS().where('participants','array-contains',user.uid),FS().limit(100));
    unsub=FS().onSnapshot(q,snap=>{
      var out=[];snap.forEach(d=>{out.push(Object.assign({id:d.id},d.data()))});
      /* Round-15: order by last ACTIVITY — a new message bumps the
         conversation (sendMessage stamps lastMessageAt), not only
         request decisions. */
      var cap=Date.now()+300000,act=c=>{return Math.min(cap,
        Math.max(c.lastMessageAt||0,c.updatedAt||0,c.createdAt||0))};
      out.sort((a,b)=>{return act(b)-act(a)});
      if(cb)cb(out);
    },e=>{if(errCb)errCb(e)});
  }).catch(e=>{if(errCb)errCb(e)});
  return ()=>{cancelled=true;if(unsub)unsub()};
}
function decideContact(id,status){
  return boot().then(()=>{
    requireUser();
    if(!['approved','rejected','cancelled','blocked','ended'].includes(status))throw new Error('status');
    return FS().setDoc(contactRef(id),
      {status:status,updatedAt:Date.now(),decidedAt:Date.now()},{merge:true})
      .then(()=>{toast(status==='approved'?'وافقت على الطلب':status==='rejected'?'رفضت الطلب':'اتحدثت المحادثة');return true});
  });
}
function watchMessages(id,cb,errCb){
  var unsub=null,cancelled=false;
  boot().then(()=>{
    if(cancelled||!user)return;
    var q=FS().query(FS().collection(authMod.db,'mf_contact_requests',id,'messages'),
      FS().orderBy('createdAt','desc'),FS().limit(200));
    unsub=FS().onSnapshot(q,snap=>{
      var out=[];snap.forEach(d=>{out.push(Object.assign({id:d.id},d.data()))});out.reverse();
      if(cb)cb(out);
    },e=>{if(errCb)errCb(e)});
  }).catch(e=>{if(errCb)errCb(e)});
  return ()=>{cancelled=true;if(unsub)unsub()};
}
function sendMessage(id,text){
  return boot().then(()=>{
    var u=requireUser();text=String(text||'').trim().slice(0,1000);
    if(!text)throw new Error('empty');
    var now=Date.now();
    return FS().addDoc(FS().collection(authMod.db,'mf_contact_requests',id,'messages'),
      {senderUid:u.uid,text:text,createdAt:now}).then(ref=>{
      /* Round-15 inbox metadata: last-message stamp/preview drives
         list order + unread. Best-effort — if the updated Firestore
         rules are not published yet this write is denied, and the
         message itself must still count as sent. */
      var readBy={};readBy[u.uid]=now;
      return FS().setDoc(contactRef(id),
        {lastMessageAt:now,lastMessageBy:u.uid,
         lastMessageText:text.slice(0,120),updatedAt:now,readBy:readBy},
        {merge:true}).catch(()=>{}).then(()=>{return ref});
    });
  });
}
function markContactRead(id){
  return boot().then(()=>{
    var u=requireUser();var readBy={};readBy[u.uid]=Date.now();
    /* best-effort like sendMessage's stamp (rules may lag deploy) */
    return FS().setDoc(contactRef(id),{readBy:readBy},{merge:true})
      .catch(()=>{});
  }).catch(()=>{});
}
function sendSignal(id,sessionId,kind,payload){
  return boot().then(()=>{
    var u=requireUser();
    return FS().addDoc(FS().collection(authMod.db,'mf_contact_requests',id,'signals'),
      {senderUid:u.uid,sessionId:String(sessionId).slice(0,80),kind:kind,
       payload:JSON.stringify(payload||{}).slice(0,30000),createdAt:Date.now()});
  });
}
function watchSignals(id,cb,errCb){
  var unsub=null,cancelled=false,seen={};
  boot().then(()=>{
    if(cancelled||!user)return;
    var q=FS().query(FS().collection(authMod.db,'mf_contact_requests',id,'signals'),
      FS().orderBy('createdAt','desc'),FS().limit(200));
    unsub=FS().onSnapshot(q,snap=>{
      snap.docChanges().slice().reverse().forEach(ch=>{
        if(ch.type!=='added'||seen[ch.doc.id])return;seen[ch.doc.id]=1;
        var v=ch.doc.data()||{};if(v.senderUid===user.uid)return;
        var payload={};try{payload=JSON.parse(v.payload||'{}')}catch(e){}
        if(cb)cb({id:ch.doc.id,senderUid:v.senderUid,sessionId:v.sessionId,
          kind:v.kind,payload:payload,createdAt:v.createdAt});
      });
    },e=>{if(errCb)errCb(e)});
  }).catch(e=>{if(errCb)errCb(e)});
  return ()=>{cancelled=true;if(unsub)unsub()};
}
function blockUser(otherUid,requestId){
  return boot().then(()=>{
    var u=requireUser();
    var ref=FS().doc(authMod.db,'mf_blocks',u.uid+'_'+otherUid);
    /* re-blocking: the block doc may already exist and rules deny
       update, so check first (a missing doc may read-deny = absent) */
    return FS().getDoc(ref).catch(()=>{return null})
      .then(snap=>{
        if(snap&&snap.exists())return null;
        return FS().setDoc(ref,{blockerUid:u.uid,blockedUid:otherUid,createdAt:Date.now()});
      })
      .then(()=>{
        /* round-24: the block doc alone already stops messages/signals
           in the rules; a failed status stamp must not report the
           block itself as failed. */
        if(requestId)return FS().setDoc(contactRef(requestId),
          {status:'blocked',updatedAt:Date.now(),decidedAt:Date.now()},{merge:true})
          .catch(()=>null);
      }).then(()=>{toast('اتحظر المستخدم ومش هيقدر يتواصل معاك');return true});
  });
}
function reportUser(otherUid,requestId,reason,details){
  return boot().then(()=>{
    var u=requireUser();
    if(!['spam','harassment','inappropriate','scam','other'].includes(reason))reason='other';
    return FS().addDoc(FS().collection(authMod.db,'mf_reports'),
      {reporterUid:u.uid,reportedUid:otherUid,requestId:requestId,reason:reason,
       details:String(details||'').trim().slice(0,1000),status:'pending',createdAt:Date.now()})
      .then(()=>{toast('بلاغك وصل للإدارة للمراجعة');return true});
  });
}
function listReports(){
  return boot().then(()=>{
    requireAdmin();
    var q=FS().query(FS().collection(authMod.db,'mf_reports'),
      /* round-27: no orderBy (would need a composite index), so a
         small limit could hide the newest reports behind arbitrary
         older ones — fetch a wider pending set, sort client-side */
      FS().where('status','==','pending'),FS().limit(200));
    return FS().getDocs(q).then(snap=>{
      var out=[];snap.forEach(d=>{out.push(Object.assign({id:d.id},d.data()))});
      return out.sort((a,b)=>{return (b.createdAt||0)-(a.createdAt||0)})});
  });
}
function resolveReport(id){
  return boot().then(()=>{
    requireAdmin();
    return FS().setDoc(FS().doc(authMod.db,'mf_reports',id),
      {status:'resolved',resolvedAt:Date.now()},{merge:true})
      .then(()=>{toast('البلاغ اتقفل');return true});
  });
}
/* Round-15 account deletion. Order matters: reauthenticate first
   (Firebase requires a recent login for deleteUser, and picking a
   different Google account fails as user-mismatch), then delete the
   Firestore docs that need the newest rules (mf_public,
   mf_verify_requests) FIRST — if those rules are not published yet
   the delete is denied and we abort with the account untouched —
   then graduate listing + private progress, and the Auth user last.
   Contact requests/messages/reports are shared records: deleting
   them would erase the other participant's copy, so they stay (the
   profile UI says so plainly before confirming). */
function deleteAccount(){
  if(typeof navigator!=='undefined'&&navigator.onLine===false){
    var off=new Error('offline');off.code='offline';return Promise.reject(off)}
  if(!authMod||!user)return boot().then(()=>{
    requireUser();return deleteAccount()});
  var u=user,uid=u.uid,m=authMod;
  deletingAccount=true;
  if(syncTimer){clearTimeout(syncTimer);syncTimer=null}
  var provider=new m.a.GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  /* popup synchronously inside the tap, like signIn (Safari) */
  var reauth;
  try{reauth=m.a.reauthenticateWithPopup(u,provider)}
  catch(e){deletingAccount=false;return Promise.reject(e)}
  /* Round-19: track how far deletion got. If Auth deletion fails
     after docs are gone, the account is NOT "untouched" — the error
     carries .partial so the UI says so and points at retrying
     (deleteDoc on a missing doc succeeds, so a second run simply
     finishes the job; local progress is still on the device). */
  var gone=0;
  /* An in-flight sync whose setDoc was already issued could land
     after mf_users is deleted and recreate it (orphan progress+email
     after deleteUser). Reauth first (popup needs the tap), then let
     any running sync settle before deleting docs. */
  var waitSync=()=>{return syncing
    ?new Promise(r=>{setTimeout(r,200)}).then(waitSync):Promise.resolve()};
  return reauth.then(waitSync).then(()=>{
    if(!user||user.uid!==uid)throw new Error('user-mismatch');
    var fs=m.fs,db=m.db;
    var del=ref=>{return fs.deleteDoc(ref).then(()=>{gone++})};
    return del(fs.doc(db,'mf_public',uid))
      .then(()=>{return del(fs.doc(db,'mf_verify_requests',uid))})
      .then(()=>{return del(gradRef(uid))})
      .then(()=>{return del(fs.doc(db,'mf_users',uid))})
      .then(()=>{return m.a.deleteUser(u)});
  }).then(()=>{
    ['mf.state','mf.pron','mf.gameBest','mf.srsDir','mf.srsDone',
     'mf.srsDoneDay','mf.bio','mf.signedIn','mf.displayName','mf.isDev',
     'mf.lastUid','mf.customPhoto.'+uid,'mf.syncToastShown','mf.lastSyncAt',
     'mf.ageConsent18','mf.authRedirect']
      .forEach(k=>{flag(k,null)});
    publicProfile=null;verifyStatus=null;graduateProfile=null;user=null;
    deletingAccount=false;_renderSig='';render();
    try{window.dispatchEvent(new CustomEvent('mf:state-synced'))}catch(e){}
    toast('اتحذف حسابك وبياناتك من MF');
    return true;
  }).catch(e=>{deletingAccount=false;
    if(gone&&e)e.partial=true;throw e});
}
function fetchDeveloperProfile(){
  return boot().then(()=>{
    var q=FS().query(FS().collection(authMod.db,'mf_public'),
      FS().where('developer','==',true),FS().limit(1));
    return FS().getDocs(q).then(snap=>{
      var out=null;snap.forEach(d=>{var v=d.data()||{};
        out={name:v.name||'محمود عصام صلاح',photo:v.photo||'',bio:v.bio||'',verified:true,developer:true}});
      return out});
  });
}
function fetchPublicProfile(uid){
  return boot().then(()=>{
    return FS().getDoc(publicRef(uid)).then(snap=>{
      if(!snap.exists())return null;
      var d=snap.data()||{};
      /* Public view: name + photo + badge ONLY. Email never leaves owner doc. */
      return {name:d.name||'طالب MF',photo:d.photo||'',bio:d.bio||'',verified:!!d.verified,developer:!!d.developer};
    });
  });
}
window.MF_AUTH={open:openModal,close:closeModal,queueSync:queueSync,user:()=>{return user},
  signOut:signOut,updateName:updateName,updateProfileFields:updateProfileFields,updatePhoto:updatePhoto,developerProfile:fetchDeveloperProfile,isDev:isDev,isVerified:isVerified,
  profileData:()=>{return publicProfile},photo:currentPhoto,
  requestVerification:requestVerification,verifyStatus:()=>{return verifyStatus},
  refreshVerify:()=>{return loadVerifyStatus(true)},listVerifyRequests:listVerifyRequests,
  approveVerification:approveVerification,rejectVerification:rejectVerification,
  publicProfile:fetchPublicProfile,publishGraduate:publishGraduate,unpublishGraduate:unpublishGraduate,myGraduate:myGraduate,listGraduates:listGraduates,listGraduateRequests:listGraduateRequests,approveGraduate:approveGraduate,rejectGraduate:rejectGraduate,isMentor:isMentor,requestContact:requestContact,getContact:getContact,watchContacts:watchContacts,decideContact:decideContact,watchMessages:watchMessages,sendMessage:sendMessage,markContactRead:markContactRead,sendSignal:sendSignal,watchSignals:watchSignals,blockUser:blockUser,reportUser:reportUser,listReports:listReports,resolveReport:resolveReport,
  deleteAccount:deleteAccount,
  ready:()=>{return boot()}};
})();
