'use strict';
const MF_BUILD=10;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const D=window.MF_DATA||{};
applySampleLesson();
if(window.applyStage2)applyStage2();
if(window.applyStage3)applyStage3();
if(window.applyStage4)applyStage4();
const allUnits=()=>LEVELS.flatMap(lv=>(D[lv]?.units||[]).map(u=>({lv,u})));
const allWords=()=>allUnits().flatMap(({lv,u})=>u.vocab.map(w=>({...w,lv,unit:u.id,topic:u.titleAr})));
const store={get(k,d){try{const v=localStorage.getItem('mf.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('mf.'+k,JSON.stringify(v))}catch(e){}}};
const DEFSTATE={xp:0,done:{},tests:{},srs:{},streak:0,lastDay:'',badges:[],plan:null};
function cleanState(v){const o=(v&&typeof v==='object'&&!Array.isArray(v))?v:{};const obj=x=>(x&&typeof x==='object'&&!Array.isArray(x))?x:{};
 return{xp:Number.isFinite(+o.xp)?+o.xp:0,done:obj(o.done),tests:obj(o.tests),srs:obj(o.srs),
 streak:Number.isFinite(+o.streak)?+o.streak:0,lastDay:typeof o.lastDay==='string'?o.lastDay:'',
 badges:Array.isArray(o.badges)?o.badges.filter(x=>typeof x==='string'):[],plan:obj(o.plan).days?{days:+o.plan.days||0,perWeek:+o.plan.perWeek||0,start:String(o.plan.start||'')}:null}}
let state=cleanState(store.get('state',DEFSTATE));
const save=()=>store.set('state',state);
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function touchStreak(){const t=today();if(state.lastDay!==t){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);state.streak=state.lastDay===y?state.streak+1:1;state.lastDay=t;save()}}
function addXP(n,why){state.xp+=n;touchStreak();checkBadges();save();toast(`+${n} XP ${why||''}`)}
function checkBadges(){const done=Object.keys(state.done).length;const b=[['first','🌱 أول وحدة',done>=1],['ten','🔥 10 وحدات',done>=10],['half','🏅 نص الطريق',done>=36],['all','👑 C2 كامل',done>=72],['xp500','⭐ 500 XP',state.xp>=500],['xp2000','💎 2000 XP',state.xp>=2000],['streak7','📅 أسبوع متواصل',state.streak>=7]];
 state.badges=b.filter(x=>x[2]).map(x=>x[0]);}
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600)}
/* audio */
let muted=store.get('muted',false);
function beep(ok=true){if(muted)return;try{const ctx=beep.ctx||(beep.ctx=new(window.AudioContext||window.webkitAudioContext)());const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=ok?880:220;g.gain.setValueAtTime(.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2)}catch(e){}}
let curAudio=null;
function speak(text,slow=false,audioFile=''){
 if(curAudio){try{curAudio.pause()}catch(e){}curAudio=null}
 if(audioFile){const a=new Audio(audioFile);curAudio=a;a.playbackRate=slow?.65:1;try{a.preservesPitch=true}catch(e){}
  a.onerror=()=>speakTTS(text,slow);a.play().catch(()=>speakTTS(text,slow));return}
 speakTTS(text,slow)}
function speakTTS(text,slow){try{const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';u.rate=slow?.55:.92;const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('fr'));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('الصوت غير متاح في هذا المتصفح')}}
const speakBtn=(text,audio='')=>`<button class="speak" data-speak="${esc(text)}" data-audio="${esc(audio)}" aria-label="اسمع النطق">🔊</button> <button class="speak" data-speak="${esc(text)}" data-slow="1" data-audio="${esc(audio)}" aria-label="نطق بطيء">🐢</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-speak]');if(b)speak(b.dataset.speak,b.dataset.slow==='1',b.dataset.audio)});
/* theme/sound/menu */
function syncTop(){$('#themeBtn').textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙';$('#soundBtn').textContent=muted?'🔇':'🔊'}
$('#themeBtn').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;store.set('theme',t);syncTop()};
$('#soundBtn').onclick=()=>{muted=!muted;store.set('muted',muted);syncTop();beep(true)};
const closeMenu=()=>{const n=$('#mobileNav');if(n&&!n.hidden){n.hidden=true;$('#menuBtn').setAttribute('aria-expanded','false')}};
$('#menuBtn').onclick=e=>{e.stopPropagation();const n=$('#mobileNav');n.hidden=!n.hidden;$('#menuBtn').setAttribute('aria-expanded',String(!n.hidden))};
$('#mobileNav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('#mobileNav,#menuBtn'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
syncTop();
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const sample=(a,n,ex)=>shuffle(a.filter(x=>x!==ex)).slice(0,n);
/* exercise engine */
function exerciseHTML(ex,i){return `<div class="exercise" data-ex="${i}"><p><strong>${i+1}.</strong> ${ex.q}</p>${ex.audio?`<p>${speakBtn(ex.audioText||'',ex.audio)}</p>`:''}
 ${ex.type==='input'?`<input class="ex-input" aria-label="إجابتك" placeholder="اكتب إجابتك بالفرنساوي"><p><button class="btn small ex-check">تحقق</button></p>`
 :shuffle(ex.options.map((o,j)=>[o,j])).map(([o,j])=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}
 <div class="feedback" aria-live="polite"></div></div>`}
function wireExercises(root,exercises,onDone){let answered=0,correct=0;
 root.querySelectorAll('.exercise').forEach(el=>{const ex=exercises[+el.dataset.ex];let locked=false;
  const finish=ok=>{if(locked)return;locked=true;answered++;if(ok)correct++;beep(ok);el.querySelectorAll('.opt,.ex-check,.ex-input').forEach(x=>x.disabled=true);
   el.querySelector('.feedback').className='feedback '+(ok?'ok':'no');
   el.querySelector('.feedback').textContent=(ok?'✅ صح! ':'❌ مش صح. ')+ex.why;
   if(answered===exercises.length&&onDone)onDone(correct,exercises.length)};
  el.querySelectorAll('.opt').forEach(btn=>btn.onclick=()=>{const j=+btn.dataset.j;btn.classList.add(j===ex.answer?'right':'wrong');
   el.querySelectorAll('.opt').forEach(x=>{if(+x.dataset.j===ex.answer)x.classList.add('right')});finish(j===ex.answer)});
  const fold=v=>v.trim().toLowerCase().replace(/[’]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const chk=el.querySelector('.ex-check');if(chk){chk.onclick=()=>finish(ex.accept.map(fold).includes(fold(el.querySelector('.ex-input').value)));
   el.querySelector('.ex-input').addEventListener('keydown',e=>{if(e.key==='Enter')chk.click()})}});}
function lessonExercises(lv,u){const v=u.vocab,ex=[];
 const mk=(q,options,answer,why,extra={})=>ex.push({q,options,answer,why,...extra});
 [0,3,6].forEach(i=>{const w=v[i],opts=shuffle([w.ar,...sample(v,3,w).map(x=>x.ar)]);
  mk(`ما معنى <span class="fr" lang="fr">${esc(w.fr)}</span>؟`,opts,opts.indexOf(w.ar),`«${w.fr}» معناها «${w.ar}».`)});
 [1,4].forEach(i=>{const w=v[i],opts=shuffle([w.fr,...sample(v,3,w).map(x=>x.fr)]);
  mk(`إزاي تقول «${esc(w.ar)}» بالفرنساوي؟`,opts,opts.indexOf(w.fr),`الإجابة: ${w.fr} ${w.ipa}.`)});
 const lw=v[2],lopts=shuffle([lw.fr,...sample(v,3,lw).map(x=>x.fr)]);
 mk('اسمع واختر الكلمة اللي سمعتها:',lopts,lopts.indexOf(lw.fr),`الكلمة هي ${lw.fr} ومعناها ${lw.ar}.`,{audio:lw.audio,audioText:lw.base});
 (u.grammar.quiz||[]).slice(0,2).forEach(q=>mk(`<span class="fr" lang="fr">${esc(q.q)}</span>`,q.o,q.a,q.why));
 const gw=v.find(w=>w.gender==='مذكر'||w.gender==='مؤنث')||v[0];
 mk(`كلمة <span class="fr" lang="fr">${esc(gw.base)}</span> مذكر ولا مؤنث؟`,['مذكر','مؤنث'],gw.gender==='مؤنث'?1:0,`الصواب: ${gw.fr} (${gw.gender}).`);
 ex.push({type:'input',q:`اكتب بالفرنساوي كلمة معناها «${esc(v[5].ar)}» (من غير أداة التعريف):`,accept:[v[5].base,v[5].fr],why:`الإجابة: ${v[5].fr}.`});
 const dw=v[7],dopts=shuffle([dw.ar,...sample(v,3,dw).map(x=>x.ar)]);
 mk(`في الحوار والقراءة، كلمة <span class="fr" lang="fr">${esc(dw.base)}</span> معناها إيه؟`,dopts,dopts.indexOf(dw.ar),`معناها «${dw.ar}».`);
 mk(`صح ولا غلط: موضوع الوحدة هو «${esc(u.titleAr)}».`,['صح','غلط'],0,`صح، وكل كلمات الوحدة حوالين الموضوع ده.`);
 return ex.slice(0,12)}
/* views */
const main=$('#main');
function levelProgress(lv){const us=D[lv].units;const d=us.filter(u=>state.done[lv+'-'+u.id]).length;return Math.round(d/us.length*100)}
function viewHome(){const done=Object.keys(state.done).length;
 main.innerHTML=`
 <section class="hero"><div class="big-fr">Bonjour !</div>
 <h1>اتعلّم الفرنسية من الصفر لحد C2</h1>
 <p>دروس ومفردات بصوت فرنسي وقواعد مشروحة بالعربي، مجانًا ومن غير حساب.</p>
 <p><a class="btn gold" href="#/placement">اعرف مستواك في 3 دقائق</a> <a class="btn ghost" style="color:#fff;border-color:#ffffff66" href="#/levels">تصفح المستويات</a></p></section>
 <section class="block grid c4">
  <div class="card"><div class="stat">${state.xp}</div>نقطة XP</div>
  <div class="card"><div class="stat">${state.streak} 🔥</div>أيام متواصلة</div>
  <div class="card"><div class="stat">${done}/72</div>وحدة خلصتها</div>
  <div class="card"><div class="stat">${dueCards().length}</div>بطاقة مراجعة مستحقة</div>
 </section>
 <section class="block"><h2 class="title">المستويات الستة</h2><div class="grid c3">
 ${LEVELS.map(lv=>`<a class="card level-card reveal" style="--c:${D[lv].color}" href="#/level/${lv}"><div class="level-badge">${lv}</div><h3>${D[lv].nameAr}</h3><p class="fr muted" lang="fr">${esc(D[lv].nameFr)}</p><div class="progress" role="progressbar" aria-label="تقدم مستوى ${lv}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}"><i style="width:${levelProgress(lv)}%"></i></div><p class="muted">${levelProgress(lv)}% · 12 وحدة</p></a>`).join('')}
 </div></section>
 <section class="block grid c3">
  <div class="card reveal"><h3>🗣️ نطق حقيقي</h3><p>اسمع كل كلمة بصوت فرنسي، واتدرب بصوتك مع تسجيل وتشغيل وتعرف على الكلام.</p><a class="btn small" href="#/pronunciation">اتدرب على النطق</a></div>
  <div class="card reveal"><h3>🧠 مراجعة ذكية</h3><p>بطاقات بتتكرر في الوقت الصح عشان الكلمة تثبت في ذاكرتك الطويلة.</p><a class="btn small" href="#/review">راجع دلوقتي</a></div>
  <div class="card reveal"><h3>🎮 العب واتعلم</h3><p>لعبة ذاكرة وتحدي سرعة بالمفردات اللي درستها.</p><a class="btn small" href="#/games">العب</a></div>
 </section>`;
 animateIn()}
function animateIn(){if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 gsap.to('.reveal',{opacity:1,y:0,duration:.7,stagger:.08,ease:'power3.out'})}
 else $$('.reveal').forEach(e=>{e.style.opacity=1;e.style.transform='none'})}
function viewLevels(){main.innerHTML=`<h2 class="title">المستويات من A1 إلى C2</h2><div class="grid c2">
 ${LEVELS.map(lv=>`<a class="card level-card" style="--c:${D[lv].color}" href="#/level/${lv}"><div class="level-badge">${lv} · ${D[lv].nameAr}</div>
 <p>${D[lv].units.map(u=>esc(u.titleAr)).join(' · ')}</p><div class="progress" role="progressbar" aria-label="تقدم مستوى ${lv}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}"><i style="width:${levelProgress(lv)}%"></i></div>
 <p class="muted">تقدمك ${levelProgress(lv)}%</p></a>`).join('')}</div>
 <p style="margin-top:1rem"><a class="btn gold" href="#/placement">مش عارف تبدأ منين؟ اعمل اختبار المستوى</a></p>`}
function viewLevel(lv){const L=D[lv];if(!L)return view404();
 main.innerHTML=`<span class="pill">${lv}</span><h2 class="title">${lv} — ${L.nameAr} <span class="fr muted" lang="fr">${esc(L.nameFr)}</span></h2>
 <div class="progress" style="margin-bottom:1rem" role="progressbar" aria-label="تقدم المستوى" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}"><i style="width:${levelProgress(lv)}%"></i></div>
 <div class="grid c3">${L.units.map(u=>`<a class="card level-card" style="--c:${L.color}" href="#/lesson/${lv}/${u.id}">
 <span class="pill">وحدة ${u.id}</span> ${state.done[lv+'-'+u.id]?'✅':''}<h3>${esc(u.titleAr)}</h3>
 <p class="muted">قاعدة: ${esc(u.grammar.titleAr)} · 15 كلمة</p></a>`).join('')}</div>
 <p style="margin-top:1.2rem"><a class="btn gold" href="#/exam/${lv}">امتحان نهاية مستوى ${lv} (على نمط ${lv[0]==='C'?'DALF':'DELF'})</a></p>`}
function viewLesson(lv,id){const L=D[lv],u=L?.units.find(x=>x.id===+id);if(!u)return view404();
 const ex=lessonExercises(lv,u);
 main.innerHTML=`<a href="#/level/${lv}">← مستوى ${lv}</a>
 <h2 class="title">وحدة ${u.id}: ${esc(u.titleAr)}</h2>
 <div class="card"><h3>🎯 هدف الوحدة</h3><p>${esc(u.objective)}</p></div>
 <section class="block"><h2 class="title">📚 المفردات (15 كلمة)</h2><div style="overflow:auto"><table>
 <thead><tr><th>الفرنساوي</th><th>النطق IPA</th><th>النوع</th><th>المعنى</th><th>مثال</th><th>اسمع</th></tr></thead><tbody>
 ${u.vocab.map(w=>`<tr><td class="fr" lang="fr"><strong>${esc(w.fr)}</strong></td><td class="fr">${esc(w.ipa)}</td><td><span class="gender ${w.gender==='مؤنث'?'f':'m'}">${esc(w.gender)}</span></td><td>${esc(w.ar)}</td>
 <td><span class="fr" lang="fr">${esc(w.ex)}</span><br><span class="muted">${esc(w.exAr)}</span></td><td>${speakBtn(w.base,w.audio)}</td></tr>`).join('')}
 </tbody></table></div><p><button class="btn small" id="addSrs">➕ ضيف كلمات الوحدة للمراجعة الذكية</button></p></section>
 <section class="block card"><h2 class="title">🧩 القاعدة: <span class="fr" lang="fr">${esc(u.grammar.title)}</span></h2>
 <p><strong>${esc(u.grammar.titleAr)}</strong> — ${esc(u.grammar.when)}</p><p class="fr" lang="fr">${esc(u.grammar.form)}</p>
 ${u.grammar.examples.map(e=>`<p><span class="fr" lang="fr">${esc(e.t)}</span> ${speakBtn(e.t)}<br><span class="muted">${esc(e.ar)}</span></p>`).join('')}
 ${(u.grammar.mistakes||[]).map(m=>`<p>⚠️ غلطة شائعة: <span class="fr" lang="fr"><s>${esc(m.w)}</s> ← ${esc(m.r)}</span><br><span class="muted">${esc(m.why)}</span></p>`).join('')}
 </section>
 <section class="block"><h2 class="title">💬 حوار</h2><div class="dialogue">
 ${u.dialogue.map((d,i)=>`<div class="bubble ${i%2?'alt':''}"><span class="fr" lang="fr">${esc(d.fr)}</span> ${speakBtn(d.fr,'audio/dialogue/'+lv.toLowerCase()+'-'+u.id+'-'+(i+1)+'.mp3')}<br><span class="muted">${esc(d.ar)}</span></div>`).join('')}
 </div></section>
 <section class="block grid c2">
  <div class="card"><h3>🎧 استماع</h3><p>اسمع الحوار كله وحاول تفهم قبل ما تقرأ الترجمة.</p>
  <button class="btn small" id="listenAll">▶️ شغّل الحوار</button> <button class="btn small ghost" id="listenSlow">🐢 ببطء</button></div>
  <div class="card"><h3>🗣️ تحدث</h3><p>قول الجملة دي بصوت عالي وسجّل نفسك:</p>
  <p class="fr" lang="fr"><strong>${esc(u.dialogue[1].fr)}</strong></p><a class="btn small" href="#/pronunciation">افتح مدرب النطق</a></div>
  <div class="card"><h3>📖 قراءة</h3><p class="fr" lang="fr">${esc(u.reading.fr)}</p>${speakBtn(u.reading.fr)}
  <details><summary>الترجمة</summary><p>${esc(u.reading.ar)}</p></details></div>
  <div class="card"><h3>✍️ كتابة</h3><p>${esc(u.writing.prompt)}</p>
  <textarea id="writeBox" rows="4" aria-label="اكتب إجابتك" placeholder="Écris ici…"></textarea>
  <p class="muted" id="wordCount">0 كلمة</p>
  <details><summary>نموذج إجابة وتقييم ذاتي</summary><p class="fr" lang="fr">${esc(u.writing.model)}</p>
  <label><input type="checkbox" style="width:auto"> استخدمت 5 كلمات من الوحدة</label><br>
  <label><input type="checkbox" style="width:auto"> راجعت الاتفاق (مذكر/مؤنث وجمع)</label><br>
  <label><input type="checkbox" style="width:auto"> كل جملة بتبدأ بحرف كبير وبتنتهي بنقطة</label></details></div>
 </section>
 <section class="block"><h2 class="title">📝 تمارين (${ex.length})</h2><div id="exBox">${ex.map(exerciseHTML).join('')}</div>
 <div id="lessonResult"></div></section>
 <p><a class="btn ghost" href="#/test/${lv}/${u.id}">اختبار الوحدة</a>
 ${u.id<12?`<a class="btn" href="#/lesson/${lv}/${u.id+1}">الوحدة اللي بعدها ←</a>`:`<a class="btn gold" href="#/exam/${lv}">امتحان المستوى</a>`}</p>`;
 $('#addSrs').onclick=()=>{let added=0;u.vocab.forEach(w=>{const k=lv+'-'+u.id+'-'+w.fr;if(!state.srs[k]){state.srs[k]={fr:w.fr,ar:w.ar,ipa:w.ipa,audio:w.audio,due:today(),step:0};added++}});save();toast(added?('اتضافت '+added+' بطاقة للمراجعة 🧠'):'كلمات الوحدة دي موجودة أصلًا في المراجعة')};
 let playToken=0;
 const playAll=slow=>{const token=++playToken;let i=0;
  const next=()=>{if(token!==playToken||i>=u.dialogue.length)return;
   const line=u.dialogue[i],file='audio/dialogue/'+lv.toLowerCase()+'-'+u.id+'-'+(i+1)+'.mp3';i++;
   const a=new Audio(file);a.playbackRate=slow?.65:1;try{a.preservesPitch=true}catch(e){}
   a.onended=()=>setTimeout(next,350);
   a.onerror=()=>{speakTTS(line.fr,slow);setTimeout(next,slow?4200:3000)};
   a.play().catch(()=>{speakTTS(line.fr,slow);setTimeout(next,slow?4200:3000)})};
  next()};
 $('#listenAll').onclick=()=>playAll(false);$('#listenSlow').onclick=()=>playAll(true);
 $('#writeBox').oninput=e=>{$('#wordCount').textContent=(e.target.value.trim().split(/\s+/).filter(Boolean).length)+' كلمة'};
 wireExercises($('#exBox'),ex,(c,t)=>{const pct=Math.round(c/t*100);
  $('#lessonResult').innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${pct>=70?'🎉':'💪'}</div>
  <h3>نتيجتك ${c}/${t} (${pct}%)</h3><p>${pct>=70?'أحسنت! الوحدة اتسجلت كمكتملة.':'راجع الكلمات وحاول تاني، انت قربت.'}</p></div>`;
  if(pct>=70){celebrate();if(!state.done[lv+'-'+u.id]){state.done[lv+'-'+u.id]=pct;addXP(50,'لإكمال الوحدة')}else addXP(10,'للمراجعة')}save()})}
function quizFromWords(words,n){return sample(words,n).map(w=>{const pool=words.filter(x=>x.ar!==w.ar);
 const opts=shuffle([w.ar,...sample(pool,3).map(x=>x.ar)]);
 return{q:`ما معنى <span class="fr" lang="fr">${esc(w.fr)}</span>؟`,options:opts,answer:opts.indexOf(w.ar),why:`«${w.fr}» معناها «${w.ar}».`,lv:w.lv}})}
function runQuiz(title,exercises,onDone){main.innerHTML=`<h2 class="title">${title}</h2><div id="qBox">${exercises.map(exerciseHTML).join('')}</div><div id="qResult"></div>`;
 wireExercises($('#qBox'),exercises,(c,t)=>{const pct=Math.round(c/t*100);
  $('#qResult').innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${pct>=60?'🎉':'💪'}</div><h3>${c}/${t} (${pct}%)</h3><div id="qExtra"></div></div>`;
  onDone&&onDone(c,t,pct,$('#qExtra'))})}
function viewPlacement(){const words=allWords();let ex=[];
 LEVELS.forEach(lv=>{ex.push(...quizFromWords(words.filter(w=>w.lv===lv),3))});
 main.innerHTML=`<div class="card"><h2 class="title">🎯 اختبار تحديد المستوى</h2>
 <p>18 سؤال من A1 إلى C2. جاوب بصدق من غير ما تخمن كتير، وهنقولك تبدأ منين.</p>
 <button class="btn gold" id="startP">ابدأ الاختبار</button></div>`;
 $('#startP').onclick=()=>runQuiz('اختبار تحديد المستوى',ex,(c,t,pct,extra)=>{
  const per={};LEVELS.forEach(l=>per[l]=0);
  document.querySelectorAll('#qBox .exercise').forEach((el,i)=>{if(el.querySelector('.opt.right')&&el.querySelector('.feedback').classList.contains('ok'))per[ex[i].lv]++});
  const rec=LEVELS.find(l=>per[l]<2)||'C2';
  extra.innerHTML=`<p>المستوى المقترح ليك: <strong style="font-size:1.6rem">${rec}</strong></p>
  <a class="btn gold" href="#/level/${rec}">ابدأ من ${rec}</a>`;addXP(20,'لاختبار المستوى')})}
function viewTest(lv,id){const u=D[lv]?.units.find(x=>x.id===+id);if(!u)return view404();
 const ex=quizFromWords(u.vocab.map(w=>({...w,lv})),10);
 runQuiz(`اختبار وحدة ${id} — ${esc(u.titleAr)} (${lv})`,ex,(c,t,pct,extra)=>{
  state.tests[lv+'-'+id]=pct;save();if(pct>=70)addXP(30,'لاختبار الوحدة');
  extra.innerHTML=`<p>${pct>=70?'ناجح ✅ كمّل للوحدة اللي بعدها.':'أقل من 70% — راجع الدرس وحاول تاني.'}</p><a class="btn" href="#/lesson/${lv}/${id}">ارجع للدرس</a>`})}
function viewExam(lv){if(!D[lv])return view404();const words=allWords().filter(w=>w.lv===lv);
 const ex=quizFromWords(words,10);
 /* grammar from every unit of the level */
 shuffle(D[lv].units).slice(0,8).forEach(u=>{(u.grammar.quiz||[]).slice(0,1).forEach(q=>ex.push({q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,options:q.o,answer:q.a,why:q.why}))});
 /* bespoke lesson exercises incl. listening, sampled across units */
 const bespoke=[];D[lv].units.forEach(u=>{(u.bespokeExercises||[]).forEach(e=>{if(e.options)bespoke.push(e)})});
 ex.push(...sample(bespoke.filter(e=>e.audio),2),...sample(bespoke.filter(e=>!e.audio),6));
 const prod=D[lv].units[Math.floor(Math.random()*12)];
 runQuiz(`امتحان نهاية مستوى ${lv} — على نمط ${lv[0]==='C'?'DALF':'DELF'} (${ex.length} سؤال: مفردات + قواعد + فهم + استماع)`,shuffle(ex),(c,t,pct,extra)=>{
  state.tests['exam-'+lv]=pct;save();if(pct>=50)addXP(100,'لامتحان المستوى');
  extra.innerHTML=`<p>${pct>=50?'🎓 ناجح في محاكاة MF! (في DELF/DALF الحقيقي النجاح من 50% وبشرط ما تنزلش عن 5/25 في أي مهارة — الإنتاج الكتابي والشفهي تحت تقييم ذاتي)':'لسه محتاج مراجعة — النجاح من 50%.'}</p>
  <div style="text-align:start"><h3>✍️ إنتاج كتابي (زي ${lv[0]==='C'?'DALF':'DELF'})</h3><p>${esc(prod.writing?.prompt||'')}</p>
  <details><summary>نموذج إجابة للمراجعة الذاتية</summary><p class="fr" lang="fr">${esc(prod.writing?.model||'')}</p></details>
  <h3>🎤 إنتاج شفهي</h3><p>اتكلم دقيقتين عن موضوع الوحدة «${esc(prod.titleAr)}» من غير ما تقرا، وسجّل نفسك من صفحة النطق وقارن.</p></div>
  <a class="btn" href="#/level/${lv}">مستوى ${lv}</a>`})}
function viewVocab(){main.innerHTML=`<h2 class="title">📖 المفردات والقاموس</h2>
 <div class="grid c2"><input id="dictQ" type="search" placeholder="ابحث بالفرنساوي أو العربي…" aria-label="بحث في القاموس">
 <select id="dictLv" aria-label="المستوى"><option value="">كل المستويات</option>${LEVELS.map(l=>`<option>${l}</option>`).join('')}</select></div>
 <p class="muted" id="dictCount"></p><div style="overflow:auto"><table><thead><tr><th>الكلمة</th><th>IPA</th><th>النوع</th><th>المعنى</th><th>المستوى</th><th>اسمع</th></tr></thead>
 <tbody id="dictBody"></tbody></table></div>`;
 const render=()=>{const q=$('#dictQ').value.trim().toLowerCase(),lv=$('#dictLv').value;
  const fold=v=>v.toLowerCase().replace(/[’]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'');const all=allWords().filter(w=>(!lv||w.lv===lv)&&(!q||fold(w.fr).includes(fold(q))||fold(w.base).includes(fold(q))||w.ar.includes(q)));const rows=all.slice(0,200);
  $('#dictCount').textContent=`${all.length} نتيجة${all.length>200?' (بيعرض أول 200)':''}`;
  $('#dictBody').innerHTML=rows.map(w=>`<tr><td class="fr" lang="fr"><strong>${esc(w.fr)}</strong></td><td class="fr">${esc(w.ipa)}</td><td>${esc(w.gender)}</td><td>${esc(w.ar)}</td><td><span class="pill">${w.lv}</span></td><td>${speakBtn(w.base,w.audio)}</td></tr>`).join('')};
 $('#dictQ').oninput=render;$('#dictLv').onchange=render;render()}
function viewGrammar(){main.innerHTML=`<h2 class="title">🧩 مرجع القواعد</h2>
 ${LEVELS.map(lv=>`<section class="block"><h3>${lv} — ${D[lv].nameAr}</h3><div class="grid c2">
 ${[...new Map(D[lv].units.map(u=>[u.grammar.title,u.grammar])).values()].map(g=>`<div class="card">
 <h4 class="fr" lang="fr" style="text-align:start">${esc(g.title)}</h4><p><strong>${esc(g.titleAr)}</strong> — ${esc(g.when)}</p>
 <p class="fr" lang="fr">${esc(g.form)}</p>${g.examples.map(e=>`<p><span class="fr" lang="fr">${esc(e.t)}</span> ${speakBtn(e.t)}<br><span class="muted">${esc(e.ar)}</span></p>`).join('')}</div>`).join('')}
 </div></section>`).join('')}`}
const VERBS={être:['je suis','tu es','il est','nous sommes','vous êtes','ils sont'],avoir:['j’ai','tu as','il a','nous avons','vous avez','ils ont'],
aller:['je vais','tu vas','il va','nous allons','vous allez','ils vont'],faire:['je fais','tu fais','il fait','nous faisons','vous faites','ils font'],
parler:['je parle','tu parles','il parle','nous parlons','vous parlez','ils parlent'],finir:['je finis','tu finis','il finit','nous finissons','vous finissez','ils finissent'],
vendre:['je vends','tu vends','il vend','nous vendons','vous vendez','ils vendent'],pouvoir:['je peux','tu peux','il peut','nous pouvons','vous pouvez','ils peuvent'],
vouloir:['je veux','tu veux','il veut','nous voulons','vous voulez','ils veulent'],venir:['je viens','tu viens','il vient','nous venons','vous venez','ils viennent']};
const PERSONS=['je','tu','il/elle','nous','vous','ils/elles'];
function viewConjugation(){const verbs=Object.keys(VERBS);
 main.innerHTML=`<h2 class="title">🔤 مدرب التصريف</h2><div class="card">
 <label>الفعل <select id="verbSel">${verbs.map(v=>`<option>${v}</option>`).join('')}</select></label>
 <div id="conjTable" style="margin-top:1rem"></div></div>
 <div class="card" style="margin-top:1rem"><h3>اختبر نفسك</h3><div id="conjQuiz"></div></div>`;
 const render=()=>{const v=$('#verbSel').value;
  $('#conjTable').innerHTML=`<table><thead><tr><th>الضمير</th><th>المضارع</th><th>اسمع</th></tr></thead><tbody>
  ${VERBS[v].map((f,i)=>`<tr><td class="fr" lang="fr">${PERSONS[i]}</td><td class="fr" lang="fr"><strong>${esc(f)}</strong></td><td>${speakBtn(f)}</td></tr>`).join('')}</tbody></table>
  <p class="muted">أزمنة تانية هتلاقيها مشروحة في دروس القواعد: الماضي المركب، الناقص، المستقبل، الشرطي، والمنصوب (subjonctif) في المستويات المتقدمة.</p>`;
  const i=Math.floor(Math.random()*6),opts=shuffle([VERBS[v][i],...sample(VERBS[v],3,VERBS[v][i])]);
  const ex=[{q:`صرف <span class="fr" lang="fr">${v}</span> مع <span class="fr" lang="fr">${PERSONS[i]}</span>:`,options:opts,answer:opts.indexOf(VERBS[v][i]),why:`الصواب: ${VERBS[v][i]}.`}];
  $('#conjQuiz').innerHTML=ex.map(exerciseHTML).join('');
  wireExercises($('#conjQuiz'),ex,(c)=>{if(c)addXP(5,'للتصريف');setTimeout(()=>{if($('#verbSel'))render()},1600)})};
 $('#verbSel').onchange=render;render()}
const PRON_SENTENCES=['Bonjour, je m’appelle Marie.','Je voudrais un café, s’il vous plaît.','Où sont les toilettes ?','Le chat dort sur le canapé.','Nous allons à la plage demain.','Je ne comprends pas, pouvez-vous répéter ?','La liaison est importante en français.','Il fait beau aujourd’hui.'];
function viewPronunciation(){let idx=0,rec=null,chunks=[],stream=null;
 main.innerHTML=`<h2 class="title">🗣️ تدريب النطق</h2><div class="card" style="text-align:center">
 <p class="muted">اسمع، كرر بصوت عالي، سجّل نفسك وقارن.</p>
 <p class="fr serif" lang="fr" id="pronText" style="font-size:1.7rem"></p>
 <p><button class="btn" id="pronListen">🔊 اسمع</button> <button class="btn ghost" id="pronSlow">🐢 ببطء</button>
 <button class="btn gold" id="pronNext">جملة تانية ←</button></p>
 <p><button class="btn" id="recBtn">⏺️ سجّل صوتك</button> <button class="btn ghost" id="recStop" disabled>⏹️ وقف</button></p>
 <audio id="recPlay" controls hidden></audio>
 <p><button class="btn ghost" id="srBtn">🎙️ التعرف على كلامي</button></p>
 <p id="srOut" aria-live="polite"></p></div>
 <div class="card"><h3>ملحوظات نطق مهمة</h3>
 <ul><li><strong>الربط (liaison):</strong> <span class="fr" lang="fr">les‿amis</span> بتتنطق «ليزامي».</li>
 <li><strong>الأصوات الأنفية:</strong> <span class="fr" lang="fr">bon / vent / vin</span> كل واحدة مختلفة.</li>
 <li><strong>الحرف الأخير</strong> غالبًا صامت: <span class="fr" lang="fr">petit, vous, trop</span>.</li>
 <li><strong>u و ou:</strong> <span class="fr" lang="fr">tu</span> غير <span class="fr" lang="fr">tout</span>.</li></ul></div>`;
 const show=()=>{$('#pronText').textContent=PRON_SENTENCES[idx]};
 show();
 $('#pronListen').onclick=()=>speak(PRON_SENTENCES[idx]);
 $('#pronSlow').onclick=()=>speak(PRON_SENTENCES[idx],true);
 $('#pronNext').onclick=()=>{idx=(idx+1)%PRON_SENTENCES.length;show()};
 $('#recBtn').onclick=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({audio:true});
  rec=new MediaRecorder(stream);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
  rec.onstop=()=>{const url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));
   const a=$('#recPlay');a.src=url;a.hidden=false;stream.getTracks().forEach(t=>t.stop())};
  rec.start();$('#recStop').disabled=false;toast('بيسجل… اتكلم دلوقتي')}catch(e){toast('المتصفح منع الميكروفون أو مش متاح')}};
 $('#recStop').onclick=()=>{if(rec&&rec.state!=='inactive')rec.stop();$('#recStop').disabled=true;addXP(5,'لتدريب النطق')};
 $('#srBtn').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){$('#srOut').textContent='التعرف على الكلام مش متاح في متصفحك — استخدم التسجيل والمقارنة بنفسك.';return}
  const r=new SR();r.lang='fr-FR';r.interimResults=false;
  r.onresult=e=>{const said=e.results[0][0].transcript;
   const norm=s=>s.toLowerCase().replace(/[’]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?']/g,'').replace(/\s+/g,' ').trim();
   const ok=norm(said)===norm(PRON_SENTENCES[idx]);
   $('#srOut').innerHTML=`سمعتك بتقول: <span class="fr" lang="fr">${esc(said)}</span><br>${ok?'✅ نطق ممتاز!':'قارنها بالجملة الأصلية وحاول تاني.'}`;
   if(ok)addXP(10,'للنطق الصح')};
  r.onerror=()=>{$('#srOut').textContent='محصلش تعرف على الكلام، حاول تاني في مكان هادي.'};
  r.start();toast('اتكلم بالفرنساوي دلوقتي…')}}
function dueCards(){const t=today();return Object.entries(state.srs).filter(([,c])=>c&&c.due<=t).map(([k,c])=>({...c,_k:k}))}
function viewReview(){const due=dueCards();
 if(!Object.keys(state.srs).length){main.innerHTML=`<div class="card"><h2 class="title">🧠 المراجعة الذكية</h2>
 <p>لسه مفيش بطاقات. افتح أي درس ودوس «ضيف كلمات الوحدة للمراجعة»، أو ضيف أول وحدة A1 دلوقتي:</p>
 <button class="btn gold" id="seedSrs">ضيف كلمات أول وحدة</button></div>`;
  $('#seedSrs').onclick=()=>{D.A1.units[0].vocab.forEach(w=>state.srs['A1-1-'+w.fr]={fr:w.fr,ar:w.ar,ipa:w.ipa,audio:w.audio,due:today(),step:0});save();viewReview()};return}
 if(!due.length){main.innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">🎉</div>
 <h2>خلصت مراجعة النهاردة!</h2><p>عندك ${Object.keys(state.srs).length} بطاقة في المجموع. ارجع بكرة.</p>
 <a class="btn" href="#/levels">كمّل دروس جديدة</a></div>`;return}
 let i=0;const card=due[0];
 main.innerHTML=`<h2 class="title">🧠 المراجعة الذكية (${due.length} بطاقة مستحقة)</h2>
 <div class="flash" id="flash"><div class="flash-inner">
 <div class="face"><div><div class="fr serif" lang="fr" style="font-size:2.2rem">${esc(card.fr)}</div><p class="fr">${esc(card.ipa||'')}</p><p>دوس عشان تقلب البطاقة</p></div></div>
 <div class="face back"><div><div style="font-size:1.8rem;font-weight:800">${esc(card.ar)}</div><p class="fr" lang="fr">${esc(card.fr)}</p></div></div>
 </div></div>
 <p style="text-align:center">${speakBtn(card.fr.replace(/^(le |la |les |l['’])/,''),card.audio)}</p>
 <p style="text-align:center"><button class="btn" data-grade="0">نسيتها</button>
 <button class="btn gold" data-grade="1">فاكرها بصعوبة</button>
 <button class="btn" data-grade="2" style="background:var(--ok)">فاكرها كويس ✅</button></p>`;
 $('#flash').onclick=()=>$('#flash').classList.toggle('flipped');
 $$('[data-grade]').forEach(b=>b.onclick=e=>{e.stopPropagation();const g=+b.dataset.grade;
  const c=state.srs[card._k]||card;const days=[0,1,3,7,14,30,60];
  c.step=g===0?0:Math.min(c.step+g,days.length-1);
  c.due=new Date(Date.now()+days[c.step]*864e5).toISOString().slice(0,10);save();
  if(g===2)addXP(2,'للمراجعة');viewReview()})}
function viewGames(){const words=sample(allWords().filter(w=>w.lv==='A1'||w.lv==='A2'),6);
 const cards=shuffle(words.flatMap(w=>[{t:w.fr,k:w.fr},{t:w.ar,k:w.fr}]));
 main.innerHTML=`<h2 class="title">🎮 الألعاب</h2><div class="card"><h3>لعبة الذاكرة: طابق الكلمة بمعناها</h3>
 <p class="muted">النقاط: <strong id="memScore">0</strong>/6</p>
 <div class="grid c4" id="memGrid">${cards.map((c,i)=>`<button class="opt" data-k="${esc(c.k)}" data-i="${i}" style="min-height:74px;text-align:center">؟</button>`).join('')}</div></div>
 <div class="card" style="margin-top:1rem"><h3>⚡ تحدي السرعة</h3><p>10 أسئلة مفردات، جاوب بسرعة ودقة.</p>
 <button class="btn gold" id="speedBtn">ابدأ التحدي</button><div id="speedBox"></div></div>`;
 let open=[],score=0,lock=false;
 $$('#memGrid .opt').forEach((btn,i)=>btn.onclick=()=>{if(lock||btn.disabled||open.includes(btn))return;
  btn.textContent=cards[i].t;open.push(btn);
  if(open.length===2){const[a,b]=open;open=[];
   if(a.dataset.k===b.dataset.k){a.disabled=b.disabled=true;a.classList.add('right');b.classList.add('right');
    score++;$('#memScore').textContent=score;beep(true);
    if(score===6){addXP(30,'للفوز في لعبة الذاكرة');toast('🎉 كسبت لعبة الذاكرة!')}}
   else{lock=true;beep(false);setTimeout(()=>{a.textContent=b.textContent='؟';lock=false},800)}}});
 $('#speedBtn').onclick=()=>{const ex=quizFromWords(allWords(),10);const t0=Date.now();
  $('#speedBox').innerHTML=ex.map(exerciseHTML).join('');
  wireExercises($('#speedBox'),ex,(c,t)=>{const sec=Math.round((Date.now()-t0)/1000);
   $('#speedBox').insertAdjacentHTML('beforeend',`<div class="card" style="text-align:center"><h3>${c}/${t} في ${sec} ثانية ⚡</h3></div>`);
   addXP(c*3,'لتحدي السرعة')})}}
function viewDashboard(){const done=Object.keys(state.done).length;checkBadges();
 const badgeNames={first:'🌱 أول وحدة',ten:'🔥 10 وحدات',half:'🏅 نص الطريق',all:'👑 C2 كامل',xp500:'⭐ 500 XP',xp2000:'💎 2000 XP',streak7:'📅 أسبوع متواصل'};
 main.innerHTML=`<h2 class="title">📊 لوحة تقدمي</h2><div class="grid c4">
 <div class="card"><div class="stat">${state.xp}</div>XP</div>
 <div class="card"><div class="stat">${state.streak} 🔥</div>أيام متواصلة</div>
 <div class="card"><div class="stat">${done}/72</div>وحدة مكتملة</div>
 <div class="card"><div class="stat">${Object.keys(state.srs).length}</div>بطاقة مراجعة</div></div>
 <section class="block"><h3>تقدم المستويات</h3>${LEVELS.map(lv=>`<p><a href="#/level/${lv}">${lv}</a> <span class="progress" role="progressbar" aria-label="تقدم مستوى ${lv}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}" style="display:inline-block;width:60%;vertical-align:middle"><i style="width:${levelProgress(lv)}%"></i></span> ${levelProgress(lv)}%</p>`).join('')}</section>
 <section class="block"><h3>🏆 الشارات</h3><p>${Object.entries(badgeNames).map(([k,v])=>`<span class="pill" style="${state.badges.includes(k)?'':'opacity:.35'}">${v}</span>`).join(' ')}</p></section>
 <section class="block card"><h3>💾 نسخة احتياطية من تقدمك</h3>
 <p class="muted">تقدمك محفوظ على جهازك بس (localStorage). صدّره عشان تنقله لجهاز تاني.</p>
 <p><button class="btn small" id="exportBtn">⬇️ تصدير التقدم</button>
 <label class="btn small ghost" style="cursor:pointer">⬆️ استيراد<input type="file" id="importFile" accept=".json" hidden></label>
 <button class="btn small" id="resetBtn" style="background:var(--bad)">تصفير التقدم</button></p></section>`;
 $('#exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mf-progress.json';a.click()};
 $('#importFile').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{
  state=cleanState(JSON.parse(t));save();toast('تم استيراد التقدم ✅');viewDashboard()}catch(err){toast('الملف مش صالح')}})};
 $('#resetBtn').onclick=()=>{if(confirm('متأكد؟ هيتمسح كل تقدمك.')){state=cleanState(null);save();viewDashboard()}}}
function viewPlan(){main.innerHTML=`<h2 class="title">🗓️ خطة الدراسة</h2><div class="card">
 <p>اختر هدفك وهنقسم لك الوحدات على أيام:</p>
 <div class="grid c3">
 <button class="btn plan-btn" data-days="90">3 شهور (مكثف)</button>
 <button class="btn plan-btn" data-days="180">6 شهور (متوازن)</button>
 <button class="btn plan-btn" data-days="365">سنة (على مهلك)</button></div>
 <div id="planOut" style="margin-top:1rem"></div></div>`;
 $$('.plan-btn').forEach(b=>b.onclick=()=>{const days=+b.dataset.days;const perWeek=Math.ceil(72/(days/7));
  state.plan={days,perWeek,start:today()};save();addXP(5,'لعمل خطة دراسة');
  $('#planOut').innerHTML=`<p>✅ خطتك: <strong>${perWeek} وحدة في الأسبوع</strong> لمدة ${days} يوم، مع مراجعة ذكية كل يوم واختبار وحدة بعد كل درس وامتحان مستوى في نهاية كل مستوى.</p>
  <p>ابدأ من <a href="#/placement">اختبار المستوى</a> لو مش عارف مستواك، أو من <a href="#/level/A1">A1</a> لو بتبدأ من الصفر.</p>`});
 if(state.plan)$('#planOut').innerHTML=`<p class="muted">خطتك الحالية: ${state.plan.perWeek} وحدة/أسبوع لمدة ${state.plan.days} يوم (بدأت ${state.plan.start}).</p>`}
function viewSearch(){main.innerHTML=`<h2 class="title">🔍 البحث</h2>
 <input id="siteQ" type="search" placeholder="ابحث في الكلمات والوحدات والقواعد…" aria-label="بحث في الموقع">
 <div id="searchOut" style="margin-top:1rem"></div>`;
 $('#siteQ').oninput=e=>{const q=e.target.value.trim().toLowerCase();if(q.length<2){$('#searchOut').innerHTML='';return}
  const fold=v=>v.toLowerCase().replace(/[’]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'');const ws=allWords().filter(w=>fold(w.fr).includes(fold(q))||fold(w.base).includes(fold(q))||w.ar.includes(q)).slice(0,20);
  const us=allUnits().filter(({u})=>u.titleAr.includes(q)||u.grammar.title.toLowerCase().includes(q)).slice(0,20);
  $('#searchOut').innerHTML=`<h3>كلمات (${ws.length})</h3>${ws.map(w=>`<p><span class="fr" lang="fr"><strong>${esc(w.fr)}</strong></span> — ${esc(w.ar)} <span class="pill">${w.lv}</span> ${speakBtn(w.base,w.audio)}</p>`).join('')||'<p class="muted">لا نتائج</p>'}
  <h3>وحدات وقواعد (${us.length})</h3>${us.map(({lv,u})=>`<p><a href="#/lesson/${lv}/${u.id}">${lv} · وحدة ${u.id}: ${esc(u.titleAr)}</a> — قاعدة <span class="fr" lang="fr">${esc(u.grammar.title)}</span></p>`).join('')||'<p class="muted">لا نتائج</p>'}`}}
function viewAbout(){main.innerHTML=`<div class="card"><h2 class="title">عن MF</h2>
 <p>MF موقع مجاني بالكامل لتعليم الفرنسية للناطقين بالعربية، من الصفر (A1) إلى الإتقان (C2)، وفق الإطار الأوروبي المرجعي CEFR.</p>
 <p>72 وحدة، 1080 كلمة بصوت فرنسي، قواعد مشروحة بالعربي، حوارات وقراءة وكتابة وتحدث، تمارين بتصحيح فوري، مراجعة ذكية، وامتحانات على نمط DELF وDALF.</p>
 <p>مفيش حسابات ولا اشتراكات ولا إعلانات — تقدمك بيتحفظ على جهازك انت بس.</p>
 <p><a class="btn gold" href="#/placement">ابدأ باختبار المستوى</a></p></div>`}
function viewPrivacy(){main.innerHTML=`<div class="card"><h2 class="title">الخصوصية</h2>
 <p>MF لا يجمع أي بيانات شخصية. لا توجد حسابات، ولا خوادم، ولا تتبع.</p>
 <ul><li>تقدمك (XP، الوحدات، بطاقات المراجعة) محفوظ في متصفحك فقط عبر localStorage.</li>
 <li>تسجيلات النطق لا تغادر جهازك أبدًا.</li>
 <li>تقدر تصدّر تقدمك أو تمسحه في أي وقت من <a href="#/dashboard">لوحة التقدم</a>.</li>
 <li>الخطوط والمكتبات الحركية بتتحمل من شبكات توصيل عامة (Google Fonts وjsDelivr) عند توفر الإنترنت، والموقع يشتغل من غيرها.</li></ul></div>`}
function viewCredits(){main.innerHTML=`<div class="card"><h2 class="title">المصادر والتراخيص</h2>
 <table><thead><tr><th>العنصر</th><th>المصدر</th><th>الترخيص</th></tr></thead><tbody>
 <tr><td>المحتوى التعليمي (مفردات، قواعد، حوارات)</td><td>محتوى أصلي مكتوب لمشروع MF وame</td><td>أصلي</td></tr>
 <tr><td>الصوت الفرنسي — الكلمات والمتحدثة الأولى في الحوارات</td><td>Piper TTS — صوت fr_FR-siwis (مدوّنة SIWIS، جامعة إدنبرة)</td><td>CC BY 4.0 (بيانات الصوت)</td></tr>
 <tr><td>الصوت الفرنسي — المتحدث الثاني في الحوارات</td><td>Piper TTS — صوت fr_FR-gilles (CSS10 / LibriVox، قراءة Gilles G. Le Blanc)</td><td>CC0 (بيانات الصوت)</td></tr>
 <tr><td>محرك توليد الصوت</td><td>Piper (استُخدم محليًا لتوليد الملفات، ولا يُشحن مع الموقع)</td><td>GPL-3.0</td></tr>
 <tr><td>خط Cairo</td><td>Google Fonts</td><td>SIL Open Font License</td></tr>
 <tr><td>خطا Fraunces وInter</td><td>Google Fonts</td><td>SIL Open Font License</td></tr>
 <tr><td>GSAP (حركة)</td><td>jsDelivr CDN</td><td>ترخيص GSAP المجاني</td></tr>
 <tr><td>Lenis (تمرير ناعم)</td><td>jsDelivr CDN</td><td>MIT</td></tr>
 <tr><td>صور باريس والمقهى والمكتبة والكرواسون</td><td>Unsplash (images.unsplash.com) — صور حقيقية لمصورين مستقلين</td><td>Unsplash License (استخدام مجاني)</td></tr>
 <tr><td>الشعار والأيقونات</td><td>SVG أصلي مرسوم للموقع</td><td>أصلي</td></tr>
 </tbody></table><p class="muted">كل العناصر مجانية ومرخصة للاستخدام العام. لا توجد واجهات برمجة مدفوعة ولا مفاتيح API.</p></div>`}
function view404(){main.innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">🧭</div>
 <h2>الصفحة دي مش موجودة</h2><p><a class="btn" href="#/home">ارجع للرئيسية</a></p></div>`}
function router(){if(location.hash==='#main'){main.focus();return}const parts=(location.hash.replace(/^#\//,'')||'home').split('/');
 document.querySelectorAll('.nav a,.mobile-nav a').forEach(a=>{const on=a.getAttribute('href')==='#/'+parts[0];if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const[page,a,b]=parts;window.scrollTo({top:0});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){main.classList.remove('page-enter');void main.offsetWidth;main.classList.add('page-enter');
  requestAnimationFrame(()=>requestAnimationFrame(()=>main.classList.remove('page-enter')))}
 ({home:viewHome,levels:viewLevels,level:()=>viewLevel(a),lesson:()=>viewLesson(a,b),
   placement:viewPlacement,test:()=>viewTest(a,b),exam:()=>viewExam(a),vocab:viewVocab,
   grammar:viewGrammar,conjugation:viewConjugation,pronunciation:viewPronunciation,
   review:viewReview,games:viewGames,dashboard:viewDashboard,plan:viewPlan,search:viewSearch,
   about:viewAbout,privacy:viewPrivacy,credits:viewCredits}[page]||view404)();
 main.focus({preventScroll:true})}
window.addEventListener('hashchange',router);
router();
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 navigator.serviceWorker.register('sw.js').catch(()=>{})}

/* ===== Stage 1: premium home, motion, sample lesson A1-1 ===== */
function applySampleLesson(){try{const u=D.A1.units[0];
 u.titleAr='في المقهى: الأكل والشرب';u.titleFr='Au café';
 u.objective='هدف CEFR A1: في نهاية الدرس هتقدر تطلب أكل وشرب في مقهى فرنسي وتتفاعل ببساطة مع الجرسون، تستخدم 15 كلمة بنوعها (مذكر/مؤنث) ونطقها الصح، وتصرّف أفعال -er في المضارع (je mange, nous mangeons…) عشان تتكلم عن عاداتك اليومية.';
 u.explain='أول موقف حقيقي هتقابله في فرنسا: قاعد في مقهى وعايز تطلب. الدرس ده بيبني الموقف كلمة كلمة، وبعدين قاعدة المضارع اللي هتخليك تتكلم عن نفسك وعن غيرك.';
 const V={'riz':['/ʁi/','Je mange du riz avec du poulet.','باكل رز مع فراخ.'],
 'viande':['/vjɑ̃d/','La viande est délicieuse.','اللحمة لذيذة.'],
 'poulet':['/pu.lɛ/','Le poulet est chaud.','الفراخ سخنة.'],
 'poisson':['/pwa.sɔ̃/','Je ne mange pas de poisson.','أنا مش باكل سمك.'],
 'œuf':['/œf/','Un œuf, s\u2019il vous plaît.','بيضة واحدة، من فضلك.'],
 'fromage':['/fʁɔ.maʒ/','Le fromage français est célèbre.','الجبنة الفرنسية مشهورة.'],
 'beurre':['/bœʁ/','Je mets du beurre sur le pain.','بحط زبدة على العيش.'],
 'sucre':['/sykʁ/','Tu veux du sucre dans le café ?','عايز سكر في القهوة؟'],
 'sel':['/sɛl/','Il n\u2019y a pas de sel.','مفيش ملح.'],
 'soupe':['/sup/','La soupe du jour est à la tomate.','شوربة اليوم بالطماطم.'],
 'salade':['/sa.lad/','Une salade verte, merci.','سلطة خضرا، شكرًا.'],
 'pomme':['/pɔm/','Je mange une pomme chaque matin.','باكل تفاحة كل صبح.'],
 'banane':['/ba.nan/','La banane est jaune.','الموزة صفرا.'],
 'orange':['/ɔ.ʁɑ̃ʒ/','Je bois un jus d\u2019orange.','بشرب عصير برتقال.'],
 'tomate':['/tɔ.mat/','La tomate est rouge.','الطماطم حمرا.']};
 u.vocab.forEach(w=>{const v=V[w.base];if(v){w.ipa=v[0];w.ex=v[1];w.exAr=v[2]}});
 u.grammar={title:'Le présent des verbes en -er',titleAr:'المضارع: أفعال -er',
  when:'بتستخدمه لما تتكلم عن دلوقتي، أو عادة يومية، أو حقيقة ثابتة. أغلب أفعال الفرنساوي من النوع ده، فدي أهم قاعدة تبدأ بيها.',
  form:'شيل -er من آخر الفعل وحط النهاية حسب الفاعل: je -e · tu -es · il/elle -e · nous -ons · vous -ez · ils/elles -ent. النهايات دي أغلبها مش بيتنطق، فالنطق بيبقى واحد تقريبًا وده بيخدع العربي في الأول!',
  examples:[{t:'Je mange une salade.',ar:'أنا باكل سلطة.'},{t:'Nous mangeons du fromage.',ar:'احنا بناكل جبنة. (خد بالك: mangeons فيها e زيادة عشان الـ g تفضل ناعمة)'},{t:'Vous parlez français ?',ar:'انتوا بتتكلموا فرنساوي؟'}],
  mistakes:[{w:'Je mangeons du riz.',r:'Je mange du riz.',why:'مع je النهاية -e بس؛ -ons دي بتاعة nous.'},
   {w:'Ils mange du poisson.',r:'Ils mangent du poisson.',why:'مع ils/elles النهاية -ent مكتوبة حتى لو مش بتتنطق.'},
   {w:'Nous mangons.',r:'Nous mangeons.',why:'فعل manger بيحتفظ بـ e قبل -ons: mangeons، عشان صوت الـ g.'}],
  quiz:u.grammar.quiz};
 u.dialogue=[
  {fr:'Bonjour ! Bienvenue au café.',ar:'صباح الخير! أهلًا بيك في المقهى.'},
  {fr:'Bonjour. Je voudrais une soupe, s\u2019il vous plaît.',ar:'صباح الخير. عايز شوربة، من فضلك.'},
  {fr:'La soupe du jour est à la tomate. Et comme plat ?',ar:'شوربة اليوم بالطماطم. وطبق رئيسي إيه؟'},
  {fr:'Du poulet avec du riz, merci.',ar:'فراخ مع رز، شكرًا.'},
  {fr:'Vous voulez une salade aussi ?',ar:'عايز سلطة كمان؟'},
  {fr:'Oui, une petite salade. Et un jus d\u2019orange.',ar:'أيوه، سلطة صغيرة. وعصير برتقال.'},
  {fr:'Très bien. Bon appétit !',ar:'تمام جدًا. بالهنا والشفا!'},
  {fr:'Merci beaucoup !',ar:'شكرًا جدًا!'}];
 u.reading={fr:'Le matin, Karim prend son petit déjeuner au café près de la gare. Il mange un œuf, du fromage et une banane. Il boit un jus d\u2019orange sans sucre. Le serveur est gentil et le café est calme. Karim aime ce moment avant le travail.',
  ar:'الصبح، كريم بيفطر في المقهى اللي جنب المحطة. بياكل بيضة وجبنة وموزة. بيشرب عصير برتقال من غير سكر. الجرسون لطيف والمقهى هادي. كريم بيحب اللحظة دي قبل الشغل.'};
 u.writing={prompt:'اكتب 5 جمل بالفرنساوي عن فطارك: إيه بتاكل وتشرب، وفين، ومع مين. استخدم je مع فعل -er واحد على الأقل و5 كلمات من الدرس.',
  model:'Le matin, je mange un œuf et du fromage. Je bois un jus d\u2019orange. Je mange aussi une pomme. Je prends mon petit déjeuner à la maison avec ma famille. J\u2019aime le matin calme.'};
}catch(e){}}
function sampleExercises(u){const v=u.vocab,w=n=>v.find(x=>x.base===n);
 const ex=[];const mk=(q,options,answer,why,extra={})=>ex.push({q,options,answer,why,...extra});
 mk('ما معنى <span class="fr" lang="fr">la soupe</span>؟',['السلطة','الشوربة','الجبنة','الطماطم'],1,'la soupe = الشوربة، وهي مؤنث.');
 mk('إزاي تقول «الفراخ» بالفرنساوي؟',['le poisson','le poulet','le fromage','le beurre'],1,'le poulet = الفراخ، مذكر.');
 const lw=w('pomme');mk('اسمع واختر الكلمة اللي سمعتها:',['la banane','la pomme','l\u2019orange','la tomate'],1,'الكلمة هي la pomme = التفاحة.',{audio:lw.audio,audioText:'pomme'});
 mk('<span class="fr" lang="fr">Je ___ une salade. (manger)</span>',['manges','mangeons','mange'],2,'مع je النهاية -e: je mange.');
 mk('<span class="fr" lang="fr">Nous ___ du fromage. (manger)</span>',['mangons','mangeons','mangez'],1,'nous mangeons — الـ e بتفضل عشان صوت الـ g يبقى ناعم.');
 mk('<span class="fr" lang="fr">Ils ___ français. (parler)</span>',['parle','parlez','parlent'],2,'مع ils النهاية -ent: ils parlent (مش بتتنطق).');
 mk('كلمة <span class="fr" lang="fr">orange</span> مذكر ولا مؤنث؟',['مذكر','مؤنث'],1,'l\u2019orange مؤنث، والأداة بتتختصر لـ l\u2019 قبل حرف متحرك.');
 mk('في الحوار، الزبون طلب إيه في الأول؟',['سلطة وعصير','شوربة','فراخ مع رز','قهوة بسكر'],1,'أول حاجة قالها: Je voudrais une soupe.');
 mk('صح ولا غلط: <span class="fr" lang="fr">« Vous voulez une salade ? »</span> معناها «عايز سلطة؟» بصيغة الاحترام.',['صح','غلط'],0,'صح، vous هنا للاحترام مع شخص واحد.');
 mk('اختر الجملة الصح:',['Je mange du riz.','Je mangeons du riz.','Je manges du riz.'],0,'مع je: je mange.');
 ex.push({type:'input',q:'اكتب بالفرنساوي كلمة معناها «السكر» (من غير أداة):',accept:['sucre','le sucre'],why:'الإجابة: le sucre /sykʁ/.'});
 ex.push({type:'input',q:'كمّل: <span class="fr" lang="fr">Tu ___ français ? (parler)</span> — اكتب صيغة الفعل بس:',accept:['parles'],why:'مع tu النهاية -es: tu parles.'});
 return ex}
const _lessonExercises=lessonExercises;
function lessonExercises(lv,u){if(u.bespokeExercises)return u.bespokeExercises;return (lv==='A1'&&u.id===1)?sampleExercises(u):_lessonExercises(lv,u)}
function grammarExplainerHTML(){const verbs={parler:'parl',manger:'mang',regarder:'regard',écouter:'écout'};
 const ends=[['je','e'],['tu','es'],['il / elle','e'],['nous','ons'],['vous','ez'],['ils / elles','ent']];
 return `<section class="block card" id="grammarAnim"><h2 class="title">🎬 القاعدة متحركة: جرّب بنفسك</h2>
 <p class="muted">اختار فعل وشوف النهاية الدهبي بتتغير مع كل فاعل. الجذر ثابت، النهاية هي اللي بتتحرك.</p>
 <div class="verb-switch" role="group" aria-label="اختر فعل">${Object.keys(verbs).map((v,i)=>`<button data-verb="${v}" aria-pressed="${i===0}">${v}</button>`).join('')}</div>
 <div class="grammar-anim" lang="fr">${ends.map(([p,e])=>`<div class="row"><span class="pron">${p}</span><span><span class="stem">parl</span><span class="end">${e}</span></span></div>`).join('')}</div>
 <p class="muted">ملحوظة نطق: نهايات je/tu/il/ils بتتنطق زي بعض تقريبًا، و-ent ساكتة. وmanger مع nous بتبقى <span class="fr" lang="fr"><strong>mangeons</strong></span>.</p></section>`}
function injectGrammar(){if(location.hash!=='#/lesson/A1/1'||$('#grammarAnim'))return;
 const cards=$$('main section.card');const g=cards.find(c=>c.textContent.includes('القاعدة:'));
 if(g){g.insertAdjacentHTML('afterend',grammarExplainerHTML());
  const stems={parler:'parl',manger:'mang',regarder:'regard',écouter:'écout'};
  $$('#grammarAnim [data-verb]').forEach(b=>b.onclick=()=>{
   $$('#grammarAnim [data-verb]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   $$('#grammarAnim .stem').forEach((s,i)=>{s.textContent=stems[b.dataset.verb]+(b.dataset.verb==='manger'&&i===3?'e':'')});
   if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    gsap.from('#grammarAnim .end',{scale:1.35,duration:.35,stagger:.05,ease:'back.out(2)'})})}}
new MutationObserver(()=>injectGrammar()).observe(main,{childList:true});
function celebrate(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const c=document.createElement('canvas');c.id='confetti';document.body.appendChild(c);
 const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const cols=['#1d4ed8','#d97706','#be123c','#fbbf24','#ffffff'];
 const ps=Array.from({length:130},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.4,
  w:6+Math.random()*7,h:8+Math.random()*8,vy:2.2+Math.random()*3,vx:-1.6+Math.random()*3.2,
  r:Math.random()*Math.PI,vr:-.12+Math.random()*.24,col:cols[Math.floor(Math.random()*cols.length)]}));
 const t0=performance.now();
 (function frame(t){x.clearRect(0,0,c.width,c.height);
  ps.forEach(p=>{p.y+=p.vy;p.x+=p.vx;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);
   x.fillStyle=p.col;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
  if(t-t0<2600)requestAnimationFrame(frame);else c.remove()})(t0)}
function viewHome(){const done=Object.keys(state.done).length;
 const sky=`<svg class="hero-sky" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 300 L0 230 L120 230 L120 190 L240 190 L240 240 L360 240 L360 170 L470 170 L470 300 Z" fill="#ffffff14"/>
  <path d="M560 300 L600 90 L615 40 L630 90 L670 300 L640 300 L628 210 L602 210 L590 300 Z" fill="#fbbf2433"/>
  <path d="M615 40 L615 18" stroke="#fbbf24" stroke-width="4"/><circle cx="615" cy="14" r="6" fill="#fbbf24"/>
  <path d="M720 300 L720 200 L840 200 L840 160 L960 160 L960 235 L1080 235 L1080 205 L1200 205 L1200 300 Z" fill="#ffffff14"/>
</svg>`;
 main.innerHTML=`
 <section class="hero">${sky}
 <div class="hero-inner"><div class="big-fr hero-anim">Bonjour !</div>
 <h1 class="hero-anim">اتعلّم الفرنسية من الصفر لحد C2</h1>
 <p class="hero-anim">دروس ومفردات بصوت فرنسي وقواعد مشروحة بالعربي، مجانًا ومن غير حساب.</p>
 <div class="hero-cta hero-anim"><a class="btn gold" href="#/placement">اعرف مستواك في 3 دقائق</a>
 <a class="btn ghost" style="color:#fff;border-color:#ffffff66" href="#/lesson/A1/1">جرّب الدرس النموذجي</a>
 <a class="btn ghost" style="color:#fff;border-color:#ffffff66" href="#/levels">تصفح المستويات</a></div></div></section>
 <section class="block grid c4">
  <div class="card reveal"><div class="stat">${state.xp}</div>نقطة XP</div>
  <div class="card reveal"><div class="stat">${state.streak} 🔥</div>أيام متواصلة</div>
  <div class="card reveal"><div class="stat">${done}/72</div>وحدة خلصتها</div>
  <div class="card reveal"><div class="stat">${dueCards().length}</div>بطاقة مراجعة مستحقة</div>
 </section>
 <section class="block reveal"><h2 class="title">رحلتك من A1 إلى C2</h2><div class="journey">
 ${LEVELS.map((lv,i)=>`${i?'<span class="arrow">→</span>':''}<a class="step" style="--c:${D[lv].color}" href="#/level/${lv}">${lv}<br><small>${levelProgress(lv)}%</small></a>`).join('')}
 </div></section>
 <section class="block"><h2 class="title">إزاي MF بيعلّمك؟</h2><div class="story">
  <div class="story-step reveal"><div class="story-num">1</div><div class="card"><h3>افهم بالعربي، مارس بالفرنساوي</h3><p>كل قاعدة مشروحة ببساطة بالعربي، وبعدها حوار وتمارين فرنسية حقيقية بتصحيح فوري وشرح لكل غلطة.</p></div></div>
  <div class="story-step reveal"><div class="story-num">2</div><div class="card"><h3>اسمع واتكلم من أول يوم</h3><p>كل كلمة بصوت فرنسي مسجل ونطق بطيء، ومدرب نطق بتسجيل وتشغيل وتعرف على الكلام.</p><a class="btn small" href="#/pronunciation">اتدرب على النطق</a></div></div>
  <div class="story-step reveal"><div class="story-num">3</div><div class="card"><h3>راجع في الوقت الصح</h3><p>مراجعة ذكية بتكرر الكلمة قبل ما تنساها، مع XP وسلسلة أيام وشارات وامتحانات مستوى.</p><a class="btn small" href="#/review">راجع دلوقتي</a></div></div>
 </div></section>
 <section class="block"><h2 class="title">المستويات الستة</h2><div class="grid c3">
 ${LEVELS.map(lv=>`<a class="card level-card reveal" style="--c:${D[lv].color}" href="#/level/${lv}"><div class="level-badge">${lv}</div><h3>${D[lv].nameAr}</h3><p class="fr muted" lang="fr">${esc(D[lv].nameFr)}</p><div class="progress" role="progressbar" aria-label="تقدم مستوى ${lv}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}"><i style="width:${levelProgress(lv)}%"></i></div><p class="muted">${levelProgress(lv)}% · 12 وحدة</p></a>`).join('')}
 </div></section>`;
 animateIn()}
function animateIn(){const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){$$('.reveal').forEach(e=>{e.style.opacity=1;e.style.transform='none'});return}
 if(window.gsap){gsap.from('.hero-anim',{opacity:0,y:26,duration:.8,stagger:.1,ease:'power3.out'});
}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  if(window.gsap)gsap.to(e.target,{opacity:1,y:0,duration:.65,ease:'power3.out'});
  else{e.target.style.opacity=1;e.target.style.transform='none'}
  io.unobserve(e.target)}}),{threshold:.12});
 $$('.reveal').forEach(e=>io.observe(e))}
/* Lenis smooth scroll (optional, graceful offline fallback) */
try{if(window.Lenis&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const lenis=new Lenis({duration:1.05,smoothWheel:true});
 const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}}catch(e){}
injectGrammar();

/* update check: if server build is newer, reload once (guarded) */
(function(){try{
 fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{
  if(v&&v.build>MF_BUILD&&sessionStorage.getItem('mf.reloadedFor')!==String(v.build)){
   sessionStorage.setItem('mf.reloadedFor',String(v.build));
   const go=()=>location.reload();
   if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)
    navigator.serviceWorker.getRegistration().then(reg=>reg?reg.update():null).then(go).catch(go);
   else go();}
 }).catch(()=>{});
}catch(e){}})();

/* ===== Stage 9: premium website homepage (real photography, proven landing patterns) ===== */
function viewHome(){const done=Object.keys(state.done).length;const due=dueCards().length;
 const feats=[
  ['cafe','في المقهى والشارع','مواقف حقيقية من أول درس: تطلب، تسأل، وتتعامل بثقة في الحياة اليومية الفرنسية.','#/lesson/A1/1','ابدأ الدرس النموذجي'],
  ['study','قواعد مشروحة بالعربي','كل قاعدة بأمثلة وأخطاء شائعة عند العرب، وتمارين بتصحيح فوري وشرح لكل إجابة.','#/grammar','تصفح القواعد'],
  ['library','مكتبة مفردات بصوت حقيقي','1080 كلمة بنوعها ونطقها ومثالها، وحوارات كاملة بصوتين مختلفين وسرعة بطيئة.','#/vocab','افتح القاموس'],
  ['croissant','ثقافة فرنسية حية','أكل وعادات ومدن وتعبيرات يومية، عشان اللغة تبقى حياة مش كلمات محفوظة.','#/levels','اكتشف المستويات']];
 main.innerHTML=`
 <section class="phero">
  <img class="phero-img" src="assets/photos/hero-paris.webp" srcset="assets/photos/hero-paris-sm.webp 800w, assets/photos/hero-paris.webp 1600w" sizes="100vw" alt="برج إيفل ونهر السين في باريس وقت الغروب" fetchpriority="high">
  <div class="phero-shade"></div>
  <div class="phero-in">
   <p class="eyebrow">Français pour arabophones · A1 — C2</p>
   <h1>الفرنسية، من أول كلمة<br>لحد الإتقان الكامل</h1>
   <p class="phero-sub">منهج كامل على إطار CEFR الأوروبي، مشروح بالعربي، بصوت فرنسي حقيقي وتمارين وامتحانات — مجانًا بالكامل ومن غير حساب.</p>
   <div class="hero-cta"><a class="btn gold big" href="#/placement">اعرف مستواك في 3 دقائق</a>
   <a class="btn glass big" href="#/lesson/A1/1">جرّب أول درس</a></div>
   <p class="phero-note">${done?`أهلًا بيك من جديد — خلصت ${done} من 72 وحدة${due?`، وعندك ${due} بطاقة مراجعة مستحقة`:""}.`:'72 وحدة · 1080 كلمة بصوتها · 1014 تمرين · امتحانات DELF / DALF'}</p>
  </div>
 </section>
 <section class="proof" aria-label="أرقام الموقع">
  <div><strong>72</strong><span>وحدة دراسية</span></div>
  <div><strong>1080</strong><span>كلمة بصوت فرنسي</span></div>
  <div><strong>576</strong><span>سطر حوار مسجل</span></div>
  <div><strong>6</strong><span>مستويات A1 — C2</span></div>
  <div><strong>100%</strong><span>مجاني، من غير حساب</span></div>
 </section>
 <section class="block"><p class="eyebrow dark">ليه MF؟</p>
  <h2 class="title big-title">موقع معمول عشان تتعلم بجد،<br>مش عشان تتفرج</h2>
  <div class="feat-grid">${feats.map(f=>`
   <article class="feat reveal"><img src="assets/photos/${f[0]}-sm.webp" alt="" loading="lazy">
    <div class="feat-in"><h3>${f[1]}</h3><p>${f[2]}</p><a class="text-link" href="${f[3]}">${f[4]} ←</a></div></article>`).join('')}
  </div></section>
 <section class="split reveal">
  <img src="assets/photos/bridge.webp" srcset="assets/photos/bridge-sm.webp 800w, assets/photos/bridge.webp 1600w" sizes="(max-width:820px) 100vw, 50vw" alt="جسر ألكسندر الثالث في باريس ليلًا" loading="lazy">
  <div class="split-in"><p class="eyebrow dark">المنهج</p>
   <h2 class="title">رحلة واضحة من A1 إلى C2</h2>
   <p>كل مستوى 12 وحدة مرتبة على أهداف CEFR: تفهم بالعربي، وتمارس بالفرنساوي، وتتراجع في الوقت الصح قبل ما تنسى.</p>
   <ol class="path">${LEVELS.map(lv=>`<li><a href="#/level/${lv}"><b lang="fr">${lv}</b><span>${D[lv].nameAr}</span><em>${levelProgress(lv)}%</em></a></li>`).join('')}</ol>
   <a class="btn" href="#/levels">تصفح كل المستويات</a></div>
 </section>
 <section class="block"><p class="eyebrow dark">أدواتك اليومية</p>
  <h2 class="title big-title">كل اللي تحتاجه في مكان واحد</h2>
  <div class="tools">
   ${[['#/pronunciation','مدرب النطق','سجّل صوتك وقارنه بالنطق الصحيح، مع تعرف على الكلام.'],
      ['#/review','المراجعة الذكية','بطاقات بتتكرر قبل ما تنسى، على نظام التكرار المتباعد.'],
      ['#/conjugation','مدرب التصريف','كل الأزمنة والصيغ بتدريب سريع واختبارات.'],
      ['#/search','بحث وقاموس','دور على أي كلمة بالعربي أو الفرنساوي واسمعها فورًا.'],
      ['#/games','ألعاب مفردات','ذاكرة وتحدي سرعة بالكلمات اللي درستها.'],
      ['#/plan','خطة دراسة','خطة على قد وقتك، وتقدمك محفوظ على جهازك.']]
     .map(t=>`<a class="tool reveal" href="${t[0]}"><h3>${t[1]}</h3><p>${t[2]}</p><span class="text-link">افتح ←</span></a>`).join('')}
  </div></section>
 <section class="split rev reveal">
  <img src="assets/photos/eiffel.webp" srcset="assets/photos/eiffel-sm.webp 800w, assets/photos/eiffel.webp 1600w" sizes="(max-width:820px) 100vw, 50vw" alt="برج إيفل في يوم مشمس" loading="lazy">
  <div class="split-in"><p class="eyebrow dark">امتحانات رسمية النمط</p>
   <h2 class="title">جاهز لـ DELF وDALF؟</h2>
   <p>اختبار تحديد مستوى، واختبار بعد كل وحدة، وامتحان نهاية مستوى على نمط الامتحانات الفرنسية الرسمية: فهم سمعي وقراءة وقواعد وإنتاج كتابي وشفهي بنماذج إجابة.</p>
   <div class="hero-cta"><a class="btn gold" href="#/placement">ابدأ اختبار المستوى</a>
   <a class="btn ghost" href="#/dashboard">شوف تقدمك</a></div></div>
 </section>
 <section class="block faq"><p class="eyebrow dark">أسئلة شائعة</p>
  <h2 class="title big-title">قبل ما تبدأ</h2>
  ${[['الموقع مجاني فعلًا؟','أيوه، بالكامل. مفيش اشتراك ولا حساب ولا إعلانات، وتقدمك بيتحفظ على جهازك انت.'],
     ['أبدأ منين لو أنا صفر؟','من اختبار المستوى أو من أول درس في A1 «في المقهى»، وهتلاقي كل حاجة مشروحة بالعربي خطوة خطوة.'],
     ['المحتوى معتمد على إيه؟','على إطار CEFR الأوروبي لتعليم اللغات، بأهداف واضحة لكل مستوى من A1 لحد C2، وامتحانات على نمط DELF/DALF.'],
     ['بيشتغل من غير نت؟','بعد أول زيارة، الدروس والصوت اللي فتحتها بتفضل شغالة من غير إنترنت.']]
    .map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}
 </section>
 <section class="cta-band reveal">
  <h2>أول جملة فرنسية ليك<br>تبدأ من هنا</h2>
  <p>ثلاث دقائق بس تعرف مستواك، وبعدها الطريق واضح لحد C2.</p>
  <a class="btn gold big" href="#/placement">اعرف مستواك دلوقتي</a>
 </section>`;
 animateIn()}
