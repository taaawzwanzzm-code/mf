'use strict';
const MF_BUILD=303;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Arabic text with French verb endings (-er/-ir/-re): isolate LTR so
   the ending does not flip to "er-" in RTL rendering. */
const escAr=s=>esc(s).replace(/-(er|ir|re|iss)-?(?![A-Za-z])/g,(m,g)=>'<bdi dir="ltr" lang="fr">-'+g+(m.endsWith('-')?'-':'')+'</bdi>');
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const D=window.MF_DATA||{};
applySampleLesson();
if(window.applyStage2)applyStage2();
if(window.applyStage3)applyStage3();
if(window.applyStage4)applyStage4();
const allUnits=()=>LEVELS.flatMap(lv=>(D[lv]?.units||[]).map(u=>({lv,u})));
const LEVEL_SPEC={A1:{cumHours:'100',cumWords:1000,topics:'التحية والتعارف والأسرة والأرقام والوقت والأكل والسكن والشراء والاتجاهات',grammar:'المذكر والمؤنث والجمع · أدوات التعريف والتنكير والتجزئة · être وavoir وأفعال ‎-er‎ والأفعال الشائعة · صفات الملكية والإشارة · النفي ne…pas · الأسئلة · حروف المكان · المستقبل القريب · الأمر البسيط · بداية الماضي المركب · النطق: الأبجدية والحركات الأنفية والحروف الصامتة والربط liaison · c\u2019est / il est / il y a · الضمائر المؤكدة moi/toi · البلاد والمواصلات à/en/au/aux · أفعال ‎-ir‎ و‎-re‎'},
A2:{cumHours:'250',cumWords:2000,topics:'الروتين والسفر والصحة والشغل والدراسة والهوايات والطقس والذكريات',grammar:'passé composé مع avoir وêtre · imparfait · passé récent · الأفعال الضميرية · ضمائر COD وCOI وy وen · المقارنة والتفضيل · futur simple · الصيغة الشرطية للتهذيب · si + présent · الضمائر الموصولة qui وque وoù · النفي jamais/plus/rien/personne/que · مدة الزمن depuis/pendant/il y a · tout/chaque/plusieurs · en train de وvenir de وil faut'},
B1:{cumHours:'400',cumWords:3000,topics:'التجارب والمشاريع والإعلام والبيئة والمجتمع وإبداء الرأي وحل مشكلة في السفر',grammar:'الفرق بين passé composé وimparfait · plus-que-parfait · conditionnel présent · subjonctif présent الأساسي · si + imparfait · dont · الضمائر الموصولة المركبة lequel/auquel/duquel (تقديم مبكر في B1 وبيتثبّت في وحدة 11، ومناهج تانية بتأجّله لـB2) · futur antérieur (تقديم في B1 وبيتثبّت في B2 قدام conditionnel passé) · الضمائر المزدوجة · gérondif · المبني للمجهول · الكلام المنقول في المضارع · روابط السبب والنتيجة والهدف · ضمائر الملكية والإشارة le mien/celui-ci · indicatif ولا subjonctif بعد que · avant de/après avoir · التوكيد c\u2019est… qui/que'},
B2:{cumHours:'600',cumWords:5000,topics:'المناظرة والمقالات والاقتصاد والتكنولوجيا والثقافة والرسائل الرسمية وعرض رأي بحجج',grammar:'subjonctif présent وpassé · conditionnel passé · si + plus-que-parfait · الكلام المنقول في الماضي وتوافق الأزمنة · تثبيت futur antérieur (اتقدّم في B1) قدام conditionnel passé · infinitif passé · التحويل للمصادر nominalisation · روابط المعارضة والتنازل · التوكيد ce qui / ce que · السببية faire + infinitif · الأفعال وحروف جرها · au cas où وsi seulement · التراكيب غير الشخصية il s\u2019agit de'},
C1:{cumHours:'800',cumWords:8000,topics:'نصوص أكاديمية ومهنية طويلة ومحاضرات وتلخيص وتركيب synthèse ومقال حجاجي ومستويات الأسلوب',grammar:'كل ما سبق بدقة · التعرف على passé simple · ne explétif · التعرّف على subjonctif littéraire (imparfait وplus-que-parfait) لفهم الأدب، من غير مطالبة بإنتاجه في الكلام اليومي · اتفاق اسم المفعول في الحالات الصعبة · تنويع تركيب الجملة · الروابط المتقدمة quoique وnéanmoins وor وdès lors · الجملة الحالية participiale · avoir beau وà force de وfaute de · التحفظ il se peut que/soi-disant · القلب بعد peut-être/à peine/ainsi'},
C2:{cumHours:'1000–1200',cumWords:10000,topics:'الأدب والصحافة المتخصصة والتعبيرات الاصطلاحية والسخرية والتلميح واللهجات الفرنكوفونية وإعادة الصياغة والإقناع بدقة عالية',grammar:'التمكن الكامل · passé antérieur والأزمنة الأدبية · الاختيار الأسلوبي بين صيغ subjonctif الأربع وإتقان الصيغ الأدبية (اتعرّفت عليها في C1) · الفروق الأسلوبية الدقيقة · الأزمنة النادرة passé surcomposé · لغة القانون attendu que/nonobstant · الصور البلاغية litote/hyperbole/chiasme · الأفعال الناقصة ci-gît/ouï dire'}};
const LEVEL_HOURS=Object.fromEntries(LEVELS.map(lv=>[lv,`حوالي <bdi dir="ltr">${LEVEL_SPEC[lv].cumHours}</bdi> ساعة تراكمية من الصفر (تقدير شائع) · هدف الكلمات التراكمي <bdi dir="ltr">${LEVEL_SPEC[lv].cumWords.toLocaleString('en-US')}</bdi> كلمة · كلمات الموقع لحد المستوى ده <bdi dir="ltr">${[1050,2132,3119,5076,8695,10878][LEVELS.indexOf(lv)]}</bdi> كلمة فريدة بصوتها، والباقي بيتبني من المكتبة والقراءة والممارسة`]));
const deepUnit=(lv,id)=>((window.MF_DEEP||{})[lv]||{})[id]||null;
/* Stage 94: gender backfill for l'/les nouns (article hides gender) +
   head-noun gender for phrases; verified vs site le/la cross-refs and
   standard dictionary gender. Keyed by base form. */
const GENDER_FIX={};[['مذكر',"œuf,ordinateur,étudiant,œil,ovale,escalier,aspirateur,ascenseur,estomac,infirmier,employé,entretien,horaire,ingénieur,avion,expéditeur,immeuble,entretien d’embauche,avenir,état des lieux,accusé,asile,algorithme,absurde,échantillon,écart,ambassadeur,animateur,inconscient,empire,empereur,examen minutieux,oxymore,implicite,amalgame,esprit critique,azur,abîme,orateur,être,huissier,audimat,emballement médiatique,intérim,héritage culturel"],['مؤنث',"orange,école,écharpe,armoire,avenue,adresse,entreprise,eau minérale,imprimante,enveloppe,expérience professionnelle,enquête,opinion publique,amitié,agence immobilière,éthique,intrigue,urne,image professionnelle,antithèse,orthographe,expression idiomatique,ellipse,anaphore,hyperbole,onde,angoisse,astrophysique,édition spéciale"],['جمع مذكر',"yeux,médias,déchets,meubles,revenus,congés payés,faits divers,frais d’inscription,bagages,travaux de rénovation,horaires d’ouverture,impôts,droits civiques,droits de l’homme,gros titres,préjugés,résultats officiels,travailleurs indépendants,horaires flexibles,pourparlers,réseaux sociaux,médias de masse"],['جمع مؤنث',"bottes,vacances,compétences,heures supplémentaires,énergies renouvelables,boissons sucrées,données personnelles,traditions locales,charges comprises,charges,démarches administratives,élections,données,fausses nouvelles,plateformes sociales,valeurs,racines culturelles,nouvelles technologies,données massives,élections municipales,compétences recherchées,compétences numériques,compétences relationnelles,archives,racines"]]
 .forEach(([g,list])=>list.split(',').forEach(b=>GENDER_FIX[b]=g));
const genderOf=w=>(w.gender==='—'||w.gender==='جمع'||!w.gender)?(GENDER_FIX[w.base]||w.gender):w.gender;
const fixGender=w=>{w.gender=genderOf(w);return w};
/* Common-gender (épicène) entries store one article (le journaliste);
   cards must teach both: le/la, un/une. l' forms stay (badge says
   مذكر/مؤنث). Data marks 140 entries مذكر/مؤنث after the gender sweep. */
const frOf=w=>w.gender==='مذكر/مؤنث'?w.fr.replace(/^(le|la) /,'le/la ').replace(/^(un|une) /,'un/une '):w.fr;
/* Multiword entries often carry head-word-only IPA: mark it with … */
const ipaOf=w=>{const ipa=w.ipa||'';return(ipa&&w.base&&w.base.includes(' ')&&!ipa.includes(' '))?ipa.replace(/\/$/,'…/'):ipa};
const deepWords=(lv,id)=>{const d=deepUnit(lv,id);return d?(d.vocab||[]).map(w=>fixGender({fr:w[0],base:w[1],ar:w[2],gender:w[3],ipa:w[4],ex:w[5],exAr:w[6],audio:w[7]||'',exAudio:w[8]||''})):[]};
const vocabCardHTML=w=>`<article class="vocab-card"><div class="vocab-head"><span class="vocab-word fr" lang="fr">${esc(frOf(w))}</span><span class="gender ${(w.gender||'').includes('مؤنث')?'f':'m'}">${esc(genderOf(w))}</span><span class="vocab-ipa fr" lang="fr">${esc(ipaOf(w))}</span></div><p class="vocab-ar">${esc(w.ar)}</p><p class="vocab-ex fr" lang="fr">${esc(w.ex)}</p><p class="vocab-exar muted">${esc(w.exAr)}</p><div class="vocab-audio"><span class="va-label">الكلمة</span>${speakBtn(w.base,w.audio)}<span class="va-label">الجملة</span>${speakBtn(w.ex,w.exAudio)}</div></article>`;
/* Round-21: allWords rebuilt ~11.4k word objects on EVERY vocab
   question / dictionary keystroke (2.5–5.3ms each on desktop, far
   worse on a low-end phone). Cache it (+ per-level lists + phrases);
   any core/lazy data load invalidates, so content is never stale. */
let _allWords=null,_lvWords={},_allPhrases=null;
const _wordsStale=()=>{_allWords=null;_lvWords={};_allPhrases=null};
const allWords=()=>_allWords||(_allWords=allUnits().flatMap(({lv,u})=>[...(u.vocab||[]).map(w=>({...w,lv,unit:u.id,topic:u.titleAr})),...deepWords(lv,u.id).map(w=>({...w,lv,unit:u.id,topic:u.titleAr}))]));
const levelWords=lv=>_lvWords[lv]||(_lvWords[lv]=allWords().filter(w=>w.lv===lv));
const store={get(k,d){try{const v=localStorage.getItem('mf.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('mf.'+k,JSON.stringify(v));return true}catch(e){return false}}};
/* Settings setters must not claim a choice persisted when storage
   refused it (quota/private mode) — it would revert on reload. */
const AUTH_DOWN='انت مسجل دخول، بس الحساب ما وصلش دلوقتي (نت قطع أو محجوب). ';
const signedFlag=()=>{try{return localStorage.getItem('mf.signedIn')==='1'}catch(e){return false}};
/* Stage 259: a returning signed-in user whose Firebase session is
   still restoring is WAITING, not signed out — profile/messages
   used to flash "not signed in / account did not arrive" for a few
   seconds, then the account appeared. Show an opening state for
   up to 10s; only after that (or a cleared flag) show the down /
   login state. Polling continues to 30s so a late session still
   lands on its own. */
let _authWaitUntil=0,_authWaitHash='',_authWaitToken=0;
const authWaiting=()=>signedFlag()&&Date.now()<_authWaitUntil;
const beginAuthWait=hash=>{if(!signedFlag())return false;const now=Date.now();
 if(_authWaitHash!==hash||now>_authWaitUntil+30000){_authWaitHash=hash;_authWaitUntil=now+10000}
 return authWaiting()};
const persistSet=(k,v)=>{if(!store.set(k,v))setTimeout(()=>toast('الاختيار مش هيتحفظ بعد قفل الصفحة'),50)};
/* Round-9 games cap: 60 XP/day across ALL games (= two perfect games;
   a lesson pays 50, so games supplement study, never replace/farm it).
   Ledger lives in state so it syncs and resets/imports with progress. */
const GAME_XP_DAILY_CAP=60;
const PRON_XP_DAILY_CAP=30; /* round-14: same sentence repeated must not farm XP */
/* Round-15 SRS caps: review XP capped like games/pronunciation (40 =
   20 well-known cards; a lesson pays 50), and at most 20 brand-new
   cards are introduced per day — finishing several units used to dump
   hundreds of new cards due today. Started/overdue reviews are never
   held back, and reviewing itself stays unlimited past the XP cap. */
const SRS_XP_DAILY_CAP=40,SRS_NEW_DAILY_CAP=20;
/* Round-18: repeatable micro-XP (conjugation/grammar/library/lesson
   sub-exercises/practice/foundation/curricula) capped like games —
   the conjugation answer sits in the table above its quiz, so +5
   every ~2s farmed badges; a lesson pays 50, cap is 60/day. */
const PRACTICE_XP_DAILY_CAP=60;
const DEFSTATE={xp:0,done:{},tests:{},gates:{},certificates:{},srs:{},streak:0,lastDay:'',gameXpDay:'',gameXpToday:0,pronXpDay:'',pronXpToday:0,srsXpDay:'',srsXpToday:0,srsNewDay:'',srsNewToday:0,practiceXpDay:'',practiceXpToday:0,badges:[],plan:null,placement:'',placementAt:0,startSub:'',writing:{},lessonDone:{},resetAt:0};
function cleanState(v){const o=(v&&typeof v==='object'&&!Array.isArray(v))?v:{};
 const obj=x=>(x&&typeof x==='object'&&!Array.isArray(x))?x:{};
 const num=(x,lo,hi)=>Number.isFinite(+x)?Math.min(hi,Math.max(lo,+x)):lo;
 const dateOk=x=>{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const[y,m,d]=x.split('-').map(Number),dt=new Date(Date.UTC(y,m-1,d));return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d};
 const scores={};Object.entries(obj(o.done)).forEach(([k,val])=>{const v=num(val===true?100:val,0,100);if(/^(A1|A2|B1|B2|C1|C2)-(1[0-2]|[1-9])$/.test(k)&&v>=70)scores[k]=v});
 const tests={};Object.entries(obj(o.tests)).forEach(([k,val])=>{if(/^(exam-(A1|A2|B1|B2|C1|C2)|sec-(A1|A2|B1|B2|C1|C2)-(vocab|grammar|listening|reading|mixed|conjugation)|sub-(A1|A2|B1|B2|C1|C2)-[123]|(A1|A2|B1|B2|C1|C2)-(1[0-2]|[1-9])|placement)$/.test(k))tests[k]=num(val,0,100)});
 const gates={};LEVELS.forEach(l=>{if(typeof obj(o.gates)[l]==='boolean')gates[l]=o.gates[l]});
 const certificates={};LEVELS.forEach(l=>{const c=obj(obj(o.certificates)[l]);
  if(Number.isFinite(+c.pct)&&+c.pct>=50)certificates[l]={pct:Math.round(num(c.pct,0,100)),
   date:dateOk(c.date)&&c.date<=today()?c.date:today(),
   name:typeof c.name==='string'?c.name.replace(/[\u0000-\u001f\u007f]/g,' ').slice(0,60):'',
   /* when the printed name was last edited (sync merge picks the
      newer name; nameAt>0 with name:'' = deliberately cleared).
      Clamp to ~now: a far-future stamp (skewed clock/import) won
      every merge and resurrected the old name over fresh edits. */
   nameAt:Math.round(num(c.nameAt,0,Date.now()+300000))}});
 const srs={};let srsN=0;Object.entries(obj(o.srs)).forEach(([k,c])=>{c=obj(c);
  if(srsN<12000&&typeof c.fr==='string'&&c.fr&&typeof c.ar==='string'){srsN++;srs[String(k).slice(0,120)]={fr:c.fr.slice(0,200),ar:c.ar.slice(0,200),
   ipa:typeof c.ipa==='string'?c.ipa.slice(0,60):'',audio:typeof c.audio==='string'&&/^(sprite:)?audio\/(?!.*\.\.)[\w./-]+\.mp3(#[\d.]+-[\d.]+)?$/.test(c.audio)?c.audio:'',
   due:dateOk(c.due)?c.due:today(),step:Math.round(num(c.step,0,6)),
   lapses:Math.round(num(c.lapses,0,999)),reps:Math.round(num(c.reps,0,9999)),
   /* n = day first graded (YYYYMMDD); lets the new-card allowance
      be re-derived from the card union after a sync merge, where
      the ledger alone max-merges and undercounts two devices that
      each introduced different new cards the same day */
   ...(Number.isInteger(c.n)&&/^\d{8}$/.test(c.n)&&dateOk(String(c.n).replace(/(\d{4})(\d{2})(\d{2})/,'$1-$2-$3'))?{n:c.n}:{})}}});
 const badges=['first','ten','half','all','xp500','xp2000','streak7'];
 /* day+amount are a pair; a future day (clock skew/import) clamps to
    today — otherwise lastDay in the future froze the streak forever
    and a future XP-cap day reset the cap on the other device */
 const tdy=today(),pair=(d,v,cap)=>dateOk(d)?[d>tdy?tdy:d,Math.round(num(v,0,cap))]:['',0];
 const gp=pair(o.gameXpDay,o.gameXpToday,GAME_XP_DAILY_CAP),
  pp=pair(o.pronXpDay,o.pronXpToday,PRON_XP_DAILY_CAP),
  sp=pair(o.srsXpDay,o.srsXpToday,SRS_XP_DAILY_CAP),
  xp3=pair(o.practiceXpDay,o.practiceXpToday,PRACTICE_XP_DAILY_CAP);
 let np=pair(o.srsNewDay,o.srsNewToday,SRS_NEW_DAILY_CAP);
 const seenToday=Object.values(srs).filter(c=>c.n===+tdy.replace(/-/g,'')).length;
 if(seenToday)np=[tdy,Math.min(SRS_NEW_DAILY_CAP,
  Math.max(np[0]===tdy?np[1]:0,seenToday))];
 return{xp:Math.round(num(o.xp,0,1000000)),done:scores,tests,gates,certificates,srs,
 streak:Math.max(dateOk(o.lastDay)?1:0,Math.round(num(o.streak,0,3650))),
 lastDay:dateOk(o.lastDay)?(o.lastDay>tdy?tdy:o.lastDay):'',
 gameXpDay:gp[0],gameXpToday:gp[1],pronXpDay:pp[0],pronXpToday:pp[1],
 srsXpDay:sp[0],srsXpToday:sp[1],srsNewDay:np[0],srsNewToday:np[1],
 practiceXpDay:xp3[0],practiceXpToday:xp3[1],
 badges:Array.isArray(o.badges)?[...new Set(o.badges.filter(x=>badges.includes(x)))]:[],
 plan:(obj(o.plan).days||LEVELS.includes(obj(o.plan).level))?(()=>{const pl=obj(o.plan),
   lv=LEVELS.includes(pl.level)?pl.level:'',tg=LEVELS.includes(pl.target)?pl.target:lv;
   return{days:Math.round(num(pl.days,0,3650)),
   /* perWeek is fractional (e.g. 0.4 units/week) — never round it up */
   perWeek:Math.round(num(pl.perWeek,0,72)*10000)/10000,
   /* a future start (skewed clock/import) froze pace at day 0 and
      pushed the anchored finish years out — clamp to today */
   start:dateOk(pl.start)?(pl.start>tdy?tdy:pl.start):'',level:lv,
   /* target can never sit below the current level */
   target:lv&&LEVELS.indexOf(tg)<LEVELS.indexOf(lv)?lv:tg,
   minutes:Math.round(num(pl.minutes,0,600)),daysPerWeek:Math.round(num(pl.daysPerWeek,0,7)),
   startSub:/^(A1|A2|B1|B2|C1|C2)\.[123]$/.test(pl.startSub||'')?pl.startSub:'',
   targetSub:/^(A1|A2|B1|B2|C1|C2)\.[123]$/.test(pl.targetSub||'')?pl.targetSub:'',
   /* units already done when the plan was created; null on legacy
      plans saved before this field existed (pace falls back) */
   baselineDone:typeof pl.baselineDone==='number'&&Number.isFinite(pl.baselineDone)
    ?Math.round(num(pl.baselineDone,0,72)):null,
   finish:dateOk(pl.finish)?pl.finish:'',
   /* when this plan was created/edited (sync merge recency) */
   /* clamp like certificate nameAt: a far-future stamp won every
      sync merge and resurrected this plan over fresh edits */
   updated:Math.round(num(pl.updated,0,Date.now()+300000))}})():null,
 placement:typeof o.placement==='string'&&LEVELS.includes(o.placement)?o.placement:'',
 placementAt:Math.round(num(o.placementAt,0,Date.now()+300000)),
 startSub:typeof o.startSub==='string'&&/^(A1|A2|B1|B2|C1|C2)\.[123]$/.test(o.startSub)?o.startSub:'',
 writing:Object.fromEntries(Object.entries(obj(o.writing))
  .filter(([k,v])=>/^[\w-]{1,40}$/.test(k)&&v&&typeof v==='object').slice(0,600)
  .map(([k,v])=>[k,{text:typeof v.text==='string'?v.text.slice(0,8000):'',
   checks:Array.isArray(v.checks)?v.checks.slice(0,12).map(Boolean):[],
   updated:typeof v.updated==='string'?v.updated.slice(0,30):'',xpDone:!!v.xpDone}])),
 lessonDone:Object.fromEntries(Object.entries(obj(o.lessonDone))
  .filter(([k,v])=>/^(A1|A2|B1|B2|C1|C2)-(1[0-2]|[1-9])$/.test(k)&&Array.isArray(v)).slice(0,72)
  .map(([k,v])=>[k,[...new Set(v.filter(x=>typeof x==='string'&&/^step-[a-z0-9-]{1,30}$/.test(x)))].slice(0,24)])),
 resetAt:Math.round(num(o.resetAt,0,4102444800000))}}
let state=cleanState(store.get('state',DEFSTATE));
/* Round-24: a quota/private-mode save failure was silent — XP/plan
   toasts said success and a reload lost everything. Warn once per
   session (export still works from memory); a later good save re-arms. */
let _saveWarned=false;
const save=()=>{if(store.set('state',state))_saveWarned=false;
 else if(!_saveWarned){_saveWarned=true;
  const warn=()=>{try{toast('مساحة المتصفح مليانة أو الحفظ مقفول — تقدمك مش بيتحفظ على الجهاز ده. صدّره من لوحة تقدمك أو فضّي مساحة')}catch(e){}};
  warn();setTimeout(()=>{if(_saveWarned)warn()},3200)}
/* Stage 95: upload progress (debounced in auth.js) while signed in. */
 try{window.MF_AUTH&&MF_AUTH.queueSync&&MF_AUTH.queueSync()}catch(e){}};
function fmtDay(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function today(){return fmtDay(new Date())}
function addDaysLocal(n){const d=new Date();d.setDate(d.getDate()+n);return fmtDay(d)}
/* A streak is only alive if last activity was today or yesterday;
   older (or undated) values are history, not a current streak. */
function currentStreak(){return(state.lastDay>=today()||state.lastDay===addDaysLocal(-1))?state.streak:0}
function touchStreak(){const t=today();if(state.lastDay<t){state.streak=state.lastDay===addDaysLocal(-1)?state.streak+1:1;state.lastDay=t;checkBadges();save()}}
function addXP(n,why){if(n>0){state.xp+=n;touchStreak();checkBadges();save();toast(`+${n} XP ${why||''}`)}}
const usedToday=(d,v,cap)=>state[d]>=today()?Math.min(cap,Math.max(0,state[v]||0)):0;
const gameXpUsedToday=()=>usedToday('gameXpDay','gameXpToday',GAME_XP_DAILY_CAP);
const gameXpStatusText=()=>{const used=gameXpUsedToday(),
 p=`XP الألعاب النهاردة: ${used}/${GAME_XP_DAILY_CAP} — `;
 return used>=GAME_XP_DAILY_CAP
  ?p+'وصلت للحد اليومي، العب براحتك وXP الألعاب يرجع بكرة.'
  :p+`فاضل ${GAME_XP_DAILY_CAP-used} XP من الألعاب النهاردة.`};
/* Partial award at the cap boundary; capped play still counts as a
   study day for the streak, and score/best handling stays with caller. */
function addGameXP(n,why,winMsg){n=Math.max(0,Math.round(n||0));
 const used=gameXpUsedToday(),award=Math.min(n,GAME_XP_DAILY_CAP-used);
 if(state.gameXpDay<today())state.gameXpDay=today();state.gameXpToday=used+award;save();
 if(award>0){addXP(award,why);
  if(award<n)toast(`+${award} XP ${why||''} — ${winMsg?winMsg+' ':''}وصلت لحد ألعاب النهاردة (${GAME_XP_DAILY_CAP} XP)، والباقي يرجع بكرة`);
  else if(winMsg)toast(winMsg)}
 else{touchStreak();save();
  if(n>0)toast(`${winMsg?winMsg+' ':''}وصلت لحد XP الألعاب النهاردة (${GAME_XP_DAILY_CAP}) — العب براحتك، وXP الألعاب يرجع بكرة`)}
 const el=$('#gameXpStatus');if(el)el.textContent=gameXpStatusText();
 return award}
/* Round-14: pronunciation XP capped per day (30 = three clear
   attempts); practice/scoring itself stays unlimited. */
/* One capped-XP ledger for pron/SRS/practice (round-18): partial
   award at the boundary, capped work still counts as a study day.
   Ledger day compares >= and never moves backwards: toggling the
   device clock +1d/-1d in-session used to reset every daily cap
   (and the SRS new-card allowance) for unlimited farming, while a
   reload clamped the future day to today and kept the amount. */
function addCappedXP(dayF,todayF,cap,label,verb,n,why){
 n=Math.max(0,Math.round(n||0));if(!n)return 0;
 const used=usedToday(dayF,todayF,cap),award=Math.min(n,cap-used),
  m='وصلت لحد XP '+label+' النهاردة ('+cap+')';
 if(state[dayF]<today())state[dayF]=today();state[todayF]=used+award;save();
 if(award>0)addXP(award,why+(award<n?' — '+m:''));
 else{touchStreak();save();
  toast(m+' — كمّل '+verb+'، وXP '+label+' يرجع بكرة')}
 return award}
const addPronXP=(n,why)=>addCappedXP('pronXpDay','pronXpToday',PRON_XP_DAILY_CAP,'النطق','تدريب',n,why);
const addPracticeXP=(n,why)=>addCappedXP('practiceXpDay','practiceXpToday',PRACTICE_XP_DAILY_CAP,'التدريب','مذاكرة',n,why);
const srsXpUsedToday=()=>usedToday('srsXpDay','srsXpToday',SRS_XP_DAILY_CAP);
const srsNewUsedToday=()=>usedToday('srsNewDay','srsNewToday',SRS_NEW_DAILY_CAP);
const addSrsXP=(n,why)=>addCappedXP('srsXpDay','srsXpToday',SRS_XP_DAILY_CAP,'المراجعة','مراجعة',n,why);
/* Stage 93: best score is kept; XP full on first pass, small on repeats. */
const bestTest=(k,pct)=>{const prev=state.tests[k];if(prev==null||pct>prev)state.tests[k]=pct;return prev};
/* round-20: repeat-pass XP joins the practice cap (was farmable uncapped) */
const xpAward=(prev,full,thr,why)=>(prev==null||prev<thr)?addXP(full,why):addPracticeXP(Math.max(1,Math.round(full/10)),why);
/* streak7 reads the recorded streak length, not currentStreak():
   a 7+ streak that ended before this check (import/sync/restore)
   is still earned, like the done/XP badges beside it. */
function checkBadges(){const done=Object.keys(state.done).length;const b=[['first',done>=1],['ten',done>=10],['half',done>=36],['all',done>=72],['xp500',state.xp>=500],['xp2000',state.xp>=2000],['streak7',state.streak>=7]];
 state.badges=[...new Set([...state.badges,...b.filter(x=>x[1]).map(x=>x[0])])];}
let toastT;function toast(m){const t=$('#toast');
 /* build252: toasts live outside <main>, so Fusha mode never reached
    them — convert here once the lexicon is loaded (fushaConvert and
    explainMode are declared below; both exist by first call). */
 try{if(explainMode==='fusha'&&_fushaSorted&&siteLang!=='en')m=fushaConvert(String(m))}catch(e){}
 t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),Math.min(8000,Math.max(2600,String(m).length*55)))} /* a11y: long toasts stay readable */
/* ===== Stage 33: explanation dialect option — Egyptian (default) / Fusha =====
   The site's explanations are written in Egyptian Arabic. Choosing Fusha
   converts Arabic explanation/UI text at render time with a curated
   Egyptian→Fusha lexicon (phrases first, then distinctive words, then
   common verb prefixes). French text, user writing and inputs are never
   touched. Coverage is systematic but not a full re-authoring: a few
   dialectal turns of phrase may remain. */
let explainMode=store.get('explain','eg')==='fusha'?'fusha':'eg';
/* Round 30: the lexicon itself lives in data/extra.js (window.MF_FUSHA),
   lazy-loaded only when Fusha is selected — Egyptian default and the
   first-load bundle no longer carry it. Regexes precompiled once +
   conversion cache (stage 92); optional و/ف clitic prefix and
   Arabic-letters-only boundary (round 29). */
let _fushaSorted=null,_fushaLoading=null;
const _fushaCache=new Map();
function ensureFusha(){
 if(_fushaSorted)return Promise.resolve(true);
 if(window.MF_FUSHA){_fushaSorted=[...window.MF_FUSHA].sort((x,y)=>y[0].length-x[0].length)
  .map(([eg,fu])=>[eg,fu,new RegExp('(?<![\u0621-\u065F\u066E-\u06D3])([وف])?'+eg.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\u0621-\u065F\u066E-\u06D3])','g')]);
  return Promise.resolve(true)}
 if(_fushaLoading)return _fushaLoading;
 _fushaLoading=loadLazy('extra').then(ok=>{if(ok&&window.MF_FUSHA)return ensureFusha();
  _fushaLoading=null;return false});
 return _fushaLoading}
/* Build-244 audit: the word lexicon alone broke grammar — بس (only)
   became لكن, مش + verb became ليس + verb, اللي after feminine/plural
   nouns became الذي, ساعات (hours) became أحيانًا, تاني (again)
   became آخر, أنا عايز became أنا تريد. Context rules run before
   (dialect patterns) and after (repairing lexicon output) it.
   Build-252 audit: الليلة became التيلة and التاني became المرة أخرى
   (missing word boundaries), بينما/بينهم/بنفسه/بيجامة lost their ب,
   ما…ش negation and first-person هـ future (هرجع/هروح) survived,
   مش + future became ليس ست…, ولازم never converted (no clitic on
   the map), and ست (six) became امرأة. Lexicon completed in
   data/extra.js; rules below cover the pattern classes. */
const _FB='(?<![\\u0621-\\u065F\\u066E-\\u06D3])',_FA='(?![\\u0621-\\u065F\\u066E-\\u06D3])',_AW='[\\u0621-\\u064A]';
const FUSHA_MAP={'أنا عايز':'أريد',
'اللي قدامك':'من أمامك','اللي قبلها':'التي قبلها','وبعدين':'وبعد ذلك','إحنا':'نحن',
'ما تنزلش':'لا تنزل','أنا محتاج':'أحتاج','محتاجة':'تحتاج','لازم':'يجب',
'بتاعك':'لك','بتاعي':'لي',
'المستحقة الأول':'المستحقة أولًا',
'أنا بتكلم':'أتحدث','أنا بتفرج':'أشاهد','أنا بتعلم':'أتعلم','ماشي على':'ماضٍ على',
};
const FUSHA_MAP_RE=new RegExp(_FB+'([وف])?('+Object.keys(FUSHA_MAP).sort((a,b)=>b.length-a.length)
 .map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')'+_FA,'g');
const _FR=a=>a.map(([p,r])=>[new RegExp(p,'g'),r]);
const FUSHA_PRE=_FR([
 ['(^|[.؟!،؛—]\\s*)بس\\s+(?!(?:في|من|على)\\s)','$1لكن '],
 [_FB+'بس'+_FA,'فقط'],
 ['(تلات|ثلاث|أربع|خمس|ست|سبع|تماني|تسع|عشر)\\s+ساعات','$1 \uE000'],
 ['ساعات(?=\\s+(?:كل|ال|تراكمية|قليلة|طويلة|إضافية|نوم|عمل|تدريب|دراسة|شغل)|[):.،؛])','\uE000'],
 ['(فاعل|شخص|يوم|موضوع|سؤال|درس|امتحان|زمن|كتاب|مستوى|شيء) تاني'+_FA,'$1 آخر'],
 ['(اللغة|أتكلم|يتكلم|تتكلم|نتكلم|يتحدث|تتحدث|أتحدث) العربية','$1 \uE001'],
 ['العربية (لغة|والفرنسية|الفصحى)','\uE001 $1'],
 [_FB+'تاني(?=\\s*[.؛،؟!]|$)','مرة أخرى'],
 ['(القواعد) اللي'+_FA,'$1 التي'],
 ['('+_AW+'*(?:ة|ات)) اللي'+_FA,'$1 التي'],
 ['اللي ب(?!يها|يه|يهم|يك|تاع)(ي'+_AW+'{2,})','الذي $1'],
 ['اللي ب(?!تاع)(ت'+_AW+'{2,})','التي $1'],
 ['اللي ب(ن'+_AW+'{2,})(?<!ها)'+_FA,'الذين $1'],
 /* ما…ش present negation: ما بيجيش/ما بتتفقش/ما ينفعش (lexicon
    phrase, excluded here)/ما تقلقش — stem must not end in ا
    (ما تنساش is the imperative لا تنسَ, a lexicon phrase) */
 [_FB+'([وف])?ما ب([يتن](?:'+_AW+'|[\\u064B-\\u065F])+[^اش])ش'+_FA,'$1لا $2'],
 [_FB+'([وف])?ما (?!ينفعش|تمتش)([يتن](?:'+_AW+'|[\\u064B-\\u065F])+[^اش])ش'+_FA,'$1لا $2'],
 [_FB+'([وف])?ب(?!يت(?:ي|ه|ها|نا|كم|هم)'+_FA+'|يتك'+_FA+'|يت'+_FA+'|يها|يهم|تاع|نا[تء]|يئة|يان|ينا|ينما|يننا|يني|ينك|ينه|يوت|يتزا|يجامة|نفس|نية|ترتيب|تاريخ)([يتن]'+_AW+'{2,})','$1$2'],
]);
const FUSHA_POST=_FR([
 ['ليس ب([يتن][\\u064B-\\u065F]?'+_AW+'{2,})','لا $1'],['ليس ([يتن](?!صحيح)[\\u064B-\\u065F]?'+_AW+'{2,})','لا $1'],
 ['ليس ه([يتن]'+_AW+'{2,})','لن $1'],
 ['ليس س([يتنأآ][\\u064B-\\u065F]?'+_AW+'{2,})','لن $1'],
 ['ليس ('+_AW+'+ين)'+_FA,'ليسوا $1'],
 ['ليسوا ورقتين','ليستا ورقتين'],['ليسوا فعلين','ليسا فعلين'],
 ['ليس ('+_AW+'*(?:ة|ات))'+_FA,'ليست $1'],
 ['ليس (مهم|معروف)'+_FA,'ليس $1ًا'],['ليس وعود'+_FA,'ليست وعودًا'],
['من لدي(ك|ها|ه|نا|كم|هم)','من عند$1'],['هذا ليست','هذا ليس'],
 [_FB+'([وف])?ه(?!نالك)([يتن]'+_AW+'{3,})','$1س$2'],
 /* dialect verb roots left behind a converted future/negation prefix */
 ['(س|لن |لا )([يتن])روح'+_FA,'$1$2ذهب'],
 ['(س|لن |لا )([يتن])شتغل','$1$2عمل'],
 ['(س|لن |لا )([يتن])بقى','$1$2كون'],
 ['(س|لن |لا )([يتن])خلص','$1$2نتهي'],
 ['(س|لن |لا )([يتن])يجي','$1$2أتي'],
 ['(س|لن |لا )([يتن])قعد','$1$2جلس'],
 ['لكي س([يتنأ]'+_AW+'{2,})','لكي $1'],
 ['(أريد) (أ(?:ذهب|تعلم|عمل|كتب|قرأ|سمع|حب|عرف|فهم|حفظ|راجع|ذاكر|لعب|نجح|دخل|خرج|نزل|قعد|قوم|نام|لبس|فطر|شرب|جيب|وري|بعت|ستلم|تصل|كلم|حجز|طلب|فتح|قفل|شتري|بيع|زور|قابل|ساعد|جرب|حاول|فكر|ختار|غير|جهز|حضر|طبخ|رتب|ركب|جري|مشي|سافر|رجع|بدأ|كمل|خلص|قدر|ستطيع|جي|خد|دي|خلي|حط|سيب|ستنى|فتكر|لاقي|بص|تفرج|عدي|صحى))','$1 أن $2'],
 ['(تريد|أريد|يريد|نريد|تحتاج|أحتاج|يحتاج|تستطيع|أستطيع|يستطيع|نستطيع|يمكن|يجب|ينبغي|يصح) ([تن]'+_AW+'+)','$1 أن $2'],
 ['(تريد|أريد|يريد|نريد) أن (تفاح|تذكرة|تدريب|تمرين|نتيجة|نسخة|نقطة|نوع|تخصص|توظيف)','$1 $2'],
 ['(هو [^،؛.]{0,30}?)وتريد (ي'+_AW+'{2,})','$1ويريد $2'],
 ['الشيء التي','الشيء الذي'],['شيء ممكنة','شيء ممكن'],['شيء خيالية','شيء خيالي'],
 ['شيء مهمة','شيء مهم'],['شيء كبيرة','شيء كبير'],['شيء صغيرة','شيء صغير'],
 ['شيء جديدة','شيء جديد'],['شيء صعبة','شيء صعب'],['شيء سهلة','شيء سهل'],
 ['إلى أحد ما','إلى حد ما'],['على أحد قولهم','على حد قولهم'],
 ['أحد (البطاقات|الدفع|الأدنى|الأقصى)','حد $1'],
 ['(ناس|أشخاص|طلاب) كثيرًا','$1 كثيرون'],['كثيرًا من','كثير من'],
 ['الذي فوق','الذي أعلاه'],['التي فوق','التي أعلاه'],
 ['الذي تحت','الذي أدناه'],['التي تحت','التي أدناه'],
]);
function fushaConvert(s){
 if(!_fushaSorted||!/[\u0600-\u06FF]/.test(s))return s;
 const hit=_fushaCache.get(s);if(hit!==undefined)return hit;
 let out=s.replace(FUSHA_MAP_RE,(m,pre,key)=>(pre||'')+FUSHA_MAP[key]);
 for(const [re,rep] of FUSHA_PRE)out=out.replace(re,rep);
 for(const [eg,fu,re] of _fushaSorted){
  if(out.includes(eg))out=out.replace(re,(m,pre)=>(pre||'')+fu);
 }
 for(const [re,rep] of FUSHA_POST)out=out.replace(re,rep);
 out=out.replace(/\uE000/g,'ساعات').replace(/\uE001/g,'العربية');
 if(_fushaCache.size>3000)_fushaCache.clear();
 _fushaCache.set(s,out);return out}
function applyExplainMode(root){
 if(siteLang==='en'||explainMode!=='fusha'||!root)return;
 if(!_fushaSorted){ensureFusha().then(ok=>{if(ok)applyExplainMode(root);else if(!_fushaFailToast){_fushaFailToast=true;toast('الفصحى ما اتحمّلتش — بالعامية لحد رجوع النت')}});return}
 /* build252: chrome outside <main> (login modal, header, footer,
    back bar) and placeholder/title/aria-label attributes kept their
    Egyptian text in Fusha mode on every route — convert them too.
    Conversion is idempotent, so re-walking the small chrome is safe. */
 const roots=[root];
 if(root.id==='main')for(const id of['topbar','siteFooter','loginModal','backBar']){
  const el=document.getElementById(id);if(el)roots.push(el)}
 for(const r of roots){
  const walker=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,{acceptNode(n){
   const p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;
   if(p.closest('script,style,textarea,input,code,[lang="fr"],.fr,[data-no-fusha]'))return NodeFilter.FILTER_REJECT;
   return /[\u0600-\u06FF]/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{const c=fushaConvert(n.nodeValue);if(c!==n.nodeValue)n.nodeValue=c});
  r.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{
   if(el.closest('[lang="fr"],.fr,[data-no-fusha]'))return;
   for(const a of['placeholder','title','aria-label']){
    const v=el.getAttribute(a);
    if(v&&/[\u0600-\u06FF]/.test(v)){const c=fushaConvert(v);if(c!==v)el.setAttribute(a,c)}}})}}
function syncExplainToggle(){$$('[data-explain]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.explain===explainMode)))}
function setExplainMode(mode){explainMode=mode==='fusha'?'fusha':'eg';persistSet('explain',explainMode);
 syncExplainToggle();toast(explainMode==='fusha'?'الشرح بالفصحى':'الشرح بالعامية المصرية');router()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-explain]');if(b)setExplainMode(b.dataset.explain)});
/* Stage 149: site language — Arabic or English for the WHOLE site.
   Choosing English turns the interface, lesson explanations, vocab
   meanings, grammar notes, library translations, exams and curricula
   into English (data/en.js, lazy-loaded only in English mode, cached
   by the service worker afterwards); choosing Arabic restores the
   original Arabic everywhere. French text, user writing, chat
   messages and profile names/bios are never translated. */
let siteLang=store.get('sitelang','ar')==='en'?'en':'ar';
const UI_EN={'»؟':'” mean?','لا':'No','في':'in','من':'from','كل':'every','مع':'with','عن':'about','لو':'if','مش':'not','صف':'grade','نص':'text','صح':'correct','خد':'Take','حط':'Put'};
/* Round-22: UI_EN overrides moved into data/en.js (Object.assign at
   its end) — enTranslateText only runs once that dictionary has
   loaded, so keeping 298 entries here cost ~9KB of app.min for no
   behaviour. Only <3-char keys stay: the fragment matcher includes
   dictionary keys of length>=3 only, so short keys must live here. */

let _enDict=null,_enLoading=null,_enKeys=null;
let _enMain=false,_enPart2=false,_en2Loading=null,_en2FailedAt=0;
const _enCache=new Map();
function enDict(){return _enDict||window.MF_EN||null}
/* Round-34: dictionary split — data/en.js is at its size cap, so new
   English entries live in data/en2.js (MF_LAZY en2), loaded in
   parallel and merged into window.MF_EN. English counts as ready
   only once the main file lands (en2 alone is a few hundred
   entries); en2 failure is graceful — English works from en.js
   alone and en2 retries on a later route/reload. Neither file is
   fetched in Arabic mode. */
function mergeEnPart2(){
 if(window.MF_EN2&&window.MF_EN){Object.assign(window.MF_EN,window.MF_EN2);
  _enKeys=null;_enCache.clear()}}
function ensureEnPart2(){
 if(_enPart2||_en2Loading)return;
 _en2Loading=loadLazy('en2').then(ok=>{_en2Loading=null;
  if(ok){_enPart2=true;mergeEnPart2();
   if(siteLang==='en'&&_enMain)applySiteLang()}
  else _en2FailedAt=Date.now();
  return ok})}
function ensureEnDict(){
 ensureEnPart2();
 if(_enMain){_enDict=enDict();return Promise.resolve(true)}
 if(_enLoading)return _enLoading;
 _enLoading=new Promise(res=>{
  const sc=document.createElement('script');
  sc.src='data/en.js?v='+MF_BUILD;sc.async=true;
  let done=false;const fin=ok=>{if(done)return;done=true;res(ok)};
  sc.onload=()=>{const late=done;_enMain=true;mergeEnPart2();
   _enDict=window.MF_EN||{};
   _enKeys=null;_enCache.clear();_enLoading=null;fin(true);
   /* Slow network: the 15s timeout already told the user, but the
      download kept going — apply English as soon as it lands. */
   if(late&&siteLang==='en')applySiteLang()};
  sc.onerror=()=>{_enLoading=null;fin(false)};
  setTimeout(()=>fin(_enMain),15000); /* round-18: hung load = retryable */
  document.head.appendChild(sc)});
 return _enLoading}
/* Build-244 audit: fragment composition is accepted only when it
   leaves NO Arabic letters (partial mangling like "test Strong. on
   منطق" / "correctّح كتابتي" stayed Arabic instead); short clauses
   between numbers/French and ·-list segments translate as units;
   diacritics count as part of a word for fragment boundaries, so
   صح no longer matches inside صحّح. Long sentences still need a
   complete dictionary entry — never word-by-word. */
const AR_LETTER=/[\u0621-\u065F\u066E-\u06D3]/;
let _fragLong=0,_fragCount=0;
function enFragment(t,dict){
 _fragLong=_fragCount=0;
 if(!_enKeys)_enKeys=[...Object.keys(UI_EN),...Object.keys(dict).filter(k=>k.length>=3)]
  .sort((a,b)=>b.length-a.length);
 for(const k of _enKeys){
  if(!t.includes(k))continue;
  const re=new RegExp('(?<![\\u0621-\\u065F\\u066E-\\u06D3])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\u0621-\\u065F\\u066E-\\u06D3])','g');
  const nt=t.replace(re,UI_EN[k]||dict[k]);
  if(nt!==t){_fragLong=Math.max(_fragLong,k.length);_fragCount++;t=nt;
   if(!AR_LETTER.test(t))break}}
 return t}
const arWords=s=>s.split(/\s+/).filter(w=>AR_LETTER.test(w)).length;
function enTranslateText(raw,depth){
 const dict=enDict();if(!dict)return raw;
 const hit=_enCache.get(raw);if(hit!==undefined)return hit;
 const lead=(raw.match(/^\s*/)||[''])[0],trail=(raw.match(/\s*$/)||[''])[0];
 /* Bidi isolates (e.g. around 2026/2027) are presentation only:
    strip for dictionary matching; Arabic mode keeps the original. */
 let key=raw.trim().replace(/[\u2066-\u2069\u200e\u200f]/g,'');let out=null;
 if(UI_EN[key])out=UI_EN[key];
 else if(dict[key])out=dict[key];
 else if(!depth&&arWords(key)<=7){
  const t=enFragment(key,dict);
  if(t!==key&&!AR_LETTER.test(t))out=t;
  else{const r=enTranslateText(key,1);if(r!==key)out=r}}
 else if(!depth&&key.includes('·')){
  const parts=key.split(/(\s*·\s*)/).map((sg,i)=>i%2?sg:enTranslateText(sg,1));
  if(parts.length>2&&parts.every(p=>!AR_LETTER.test(p)))out=parts.join('').replace(/\s{2,}/g,' ').trim()
  if(out===null){const r=enTranslateText(key,1);if(r!==key)out=r}}
 else{
  /* Template sentences: translate Arabic chunks between numbers /
     French words; a short chunk may compose from fragments only
     when that leaves it fully English. Spacing is repaired where
     a translated chunk meets a number/French word (at400 → at 400). */
  const chunks=key.split(/([0-9][0-9,\.]*|[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’\-]*(?:[ \/]+[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’\-]*)*)/);
  if(chunks.length>1){
    let ct='',cChanged=false;
    chunks.forEach((c,i)=>{
      if(!AR_LETTER.test(c)){ct+=c;return}
      const ck=c.trim();
      let cv=UI_EN[ck]||dict[ck];
      if(!cv&&arWords(ck)<=6){const fv=enFragment(ck,dict);
       if(fv!==ck&&!AR_LETTER.test(fv))cv=fv}
      if(cv){
        if(/[A-Za-z0-9]$/.test(ct)&&/^[A-Za-z]/.test(cv)&&!c.startsWith(' '))ct+=' ';
        ct+=(c.startsWith(' ')?' ':'')+cv;
        if(c.endsWith(' ')||(/[A-Za-z]$/.test(cv)&&/^[0-9A-Za-zÀ-ÿ]/.test(chunks[i+1]||'')))ct+=' ';
        cChanged=true}
      else ct+=c});
    if(cChanged&&!AR_LETTER.test(ct))out=ct.replace(/\s{2,}/g,' ').trim();
    else if(cChanged)key=ct}
  if(out===null){
   /* Complete-only fragment pass: short labels, or a longer node
      built from a few long known phrases/titles (grammar titles,
      curricula term summaries) — not word-by-word sentences. */
   const t=enFragment(key,dict),fl=_fragLong,fc=_fragCount;
   if(t!==key&&!AR_LETTER.test(t)&&(arWords(key)<=7||(fl>=14&&fc<=8&&arWords(key)<=20)))out=t}
 }
 if(out!==null&&AR_LETTER.test(out)){
   const second=UI_EN[out.trim()]||dict[out.trim()];
   if(second)out=second}
 /* Arabic punctuation and RTL forward arrows normalise once no
    Arabic remains: progression/next-unit ← reads backwards in LTR. */
 if(out!==null&&!AR_LETTER.test(out))
  out=out.replace(/[،؛؟]/g,c=>({'،':',','؛':';','؟':'?'}[c]))
   .replace(/([.!?])[,:]/g,'$1').replace(/,([.!?])/g,'$1')
   .replace(/(?<!\.)\.\.(?!\.)/g,'.').replace(/\s+([.,])/g,'$1')
   .replace(/([A-C] ?[12]) ←/g,'$1 →');
 const res=out===null?raw:lead+out+trail;
 if(_enCache.size>6000)_enCache.clear();
 _enCache.set(raw,res);return res}
const EN_SKIP='script,style,noscript,textarea,input,code,.tt-name,.user-ava,[lang="fr"],.fr,[data-no-translate],.msg-bubble,.msg-intro,.tt-bio,.settings-dev-name,.msg-item-main strong,.msg-head-main strong,.grad-name,.grad-bio,.grad-tip-box,.phero h1'; /* stage296: user-written names/bios stay as written */
function translateRootEn(root){
 if(!root||siteLang!=='en'||!_enMain)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
  const p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;
  if(p.closest(EN_SKIP))return NodeFilter.FILTER_REJECT;
  return /[\u0600-\u06FF]/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{if(n.__ar===undefined)n.__ar=n.nodeValue;
  const c=enTranslateText(n.__ar);if(c!==n.nodeValue)n.nodeValue=c});
 /* Stage301: EN_SKIP contains textarea,input to protect typed text,
    but that also skipped their placeholder/aria-label attributes, so
    every Arabic placeholder stayed Arabic in English mode. Skip only
    user-content ancestors here, not the field itself. */
 root.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el=>{
  const skipEl=el.closest(EN_SKIP);
  if(skipEl&&skipEl!==el)return;
  if(skipEl===el&&el.tagName!=='INPUT'&&el.tagName!=='TEXTAREA')return;
  ['aria-label','title','placeholder','alt'].forEach(at=>{
   const v=el.getAttribute(at);if(!v||!/[\u0600-\u06FF]/.test(v))return;
   const k='__ar_'+at;if(el[k]===undefined)el[k]=v;
   el.setAttribute(at,enTranslateText(el[k]).trim())})})}
function restoreRootAr(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{if(n.__ar!==undefined&&n.nodeValue!==n.__ar)n.nodeValue=n.__ar});
 root.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el=>{
  ['aria-label','title','placeholder','alt'].forEach(at=>{
   const k='__ar_'+at;if(el[k]!==undefined)el.setAttribute(at,el[k])})})}
let _enObs=null,_enQueued=false;
function watchEnglish(){
 if(siteLang!=='en'){if(_enObs){_enObs.disconnect();_enObs=null}return}
 if(_enObs||!_enMain)return;
 _enObs=new MutationObserver(()=>{if(_enQueued)return;_enQueued=true;
  requestAnimationFrame(()=>{_enQueued=false;if(!_enObs)return;
   _enObs.disconnect();translateRootEn(document.body);
   _enObs.observe(document.body,{childList:true,subtree:true})})});
 _enObs.observe(document.body,{childList:true,subtree:true})}
let _enFailToast=false;
function applySiteLang(){
 /* Round-21: LTR/English only once the dictionary is actually here —
    a failed load used to leave Arabic text in a mirrored LTR layout
    with no message. Failure keeps Arabic RTL and says so once;
    the next route retries the load. */
 const en=siteLang==='en'&&_enMain;
 document.documentElement.lang=en?'en':'ar';
 document.documentElement.dir=en?'ltr':'rtl';
 document.body.classList.toggle('lang-en',en);
 const mb=$('#settingsBtn');
 if(mb)mb.setAttribute('aria-label',en?'Settings':'الإعدادات');
 /* syncTop after restore/translate: both rewrite the theme
    button's aria-label (stale Arabic / dictionary garble) */
 if(siteLang!=='en'){restoreRootAr(document.body);watchEnglish();syncTop();return}
 if(en){translateRootEn(document.body);watchEnglish();syncTop();
  if(!_enPart2&&!_en2Loading&&Date.now()-_en2FailedAt>30000)ensureEnPart2();
  if(document.title){const t=enTranslateText(document.title);
   document.title=t.replace(/^[a-z]/,c=>c.toUpperCase())}}
 else ensureEnDict().then(ok=>{if(siteLang!=='en')return;
  if(ok)applySiteLang();
  else if(!_enFailToast){_enFailToast=true;
   toast('English could not load — check connection / تعذّر تحميل الإنجليزية')}})}
function setSiteLang(lang){siteLang=lang==='en'?'en':'ar';persistSet('sitelang',siteLang);_enFailToast=false;
 applySiteLang();toast(siteLang==='en'?'Site language: English — the whole site and explanations are now in English':'لغة الموقع: العربية — الموقع كله والشرح بالعربي');
 router();applySiteLang()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sitelang]');if(b)setSiteLang(b.dataset.sitelang)});

let _fushaObs=null,_fushaQueued=false,_fushaFailToast=false;
function watchFusha(){if(_fushaObs||siteLang==='en'||explainMode!=='fusha')return;
 /* Debounced + disconnected while applying, so our own text edits
    can never retrigger a full-page reconversion loop. */
 _fushaObs=new MutationObserver(()=>{if(_fushaQueued)return;_fushaQueued=true;
  requestAnimationFrame(()=>{_fushaQueued=false;if(!_fushaObs)return;
   _fushaObs.disconnect();applyExplainMode(main);
   _fushaObs.observe(main,{childList:true,subtree:true})})});
 _fushaObs.observe(main,{childList:true,subtree:true})}


/* ===== Stage 13: professional SVG icon system (named UI patterns, no emoji) ===== */
const ICON_PATHS={
play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
stop:'<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/>',
gauge:'<path d="M12 15l4-6"/><path d="M4 15a8 8 0 1 1 16 0"/><circle cx="12" cy="15" r="1.6"/>',
volume:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
volx:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l6 6M22 9l-6 6"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
blocks:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/>',
game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="11.5" r=".8" fill="currentColor"/><circle cx="18.5" cy="14" r=".8" fill="currentColor"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".9" fill="currentColor"/>',
shield:'<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6z"/>',
file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
check:'<path d="M4 12.5l5 5L20 6.5"/>',
x:'<path d="M5 5l14 14M19 5L5 19"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/>',
flame:'<path d="M12 22c4 0 7-2.9 7-7 0-3-2-5.5-3.5-7C14 6.5 13 5 13 2c-3 2-5 5-5 8-1-.5-1.7-1.3-2-2.5C4.7 9.3 5 11 5 15c0 4.1 3 7 7 7z"/>',
star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>',
headphones:'<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
pen:'<path d="M17 3l4 4L8 20l-5 1 1-5z"/><path d="M15 5l4 4"/>',
message:'<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/>',
grad:'<path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>',
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4"/><circle cx="12" cy="17.2" r=".9" fill="currentColor"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
download:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/>',
share:'<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="5.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.2 10.8 7-4M8.2 13.2l7 4"/>',
zap:'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
heart:'<path d="M12 21C7 16.5 3 13.3 3 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 3.3c0 4-4 7.2-9 11.7z"/>',
type:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
sprout:'<path d="M12 22v-8"/><path d="M12 14C12 10 9 7 4.5 7c0 4.5 3 7 7.5 7z"/><path d="M12 11c0-4 3-7 7.5-7 0 4.5-3 7-7.5 7z"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 14.8c1.7.8 2.5 2.5 2.5 5.2"/>',
feather:'<path d="M20 4c-6 0-12 4-13.5 11L5 20l1.5-1.5C13 17 20 11 20 4z"/><path d="M5 20C8 14 12 10 17 7"/>',
crown:'<path d="M2.5 18h19"/><path d="M3.5 18L2 8l5.5 4L12 5l4.5 7L22 8l-1.5 10z"/>',
languages:'<path d="M4 5.5h8.5M8.2 3.8v1.7c0 3.8-2 7-4.2 8.8"/><path d="M5.8 8.6c1 2.8 3 5 5.7 6.2"/><path d="m13.2 20.5 4-9.5 4 9.5M14.7 17h4.9"/>',
sparkle:'<path d="M12 3.5 13.8 9l5.7 2-5.7 2L12 18.5 10.2 13 4.5 11l5.7-2z"/>',
backpack:'<path d="M9 6V5a3 3 0 0 1 6 0v1"/><path d="M6 21a2 2 0 0 1-2-2V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v10a2 2 0 0 1-2 2z"/><path d="M8 21v-5a4 4 0 0 1 8 0v5"/><path d="M4 13H2.5M21.5 13H20"/>',
notebook:'<path d="M7 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7"/><path d="M7 3v18"/><path d="M4 7h3M4 12h3M4 17h3"/><path d="M11 8h6M11 12h6"/>',
school:'<path d="M12 2v3"/><path d="M12 5h4l-1.5 1.5L16 8h-4"/><path d="M3 21h18"/><path d="M5 21V11l7-3 7 3v10"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/><path d="M7.5 12h.01M16.5 12h.01"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
send:'<path d="m3 11 18-8-8 18-2.5-7.5z"/><path d="m10.5 13.5 10.5-10.5"/>',
ban:'<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>',
flag:'<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
gear:'<path d="M12.00 2.40L13.87 2.58L14.95 4.89L16.28 5.60L18.79 5.21L19.98 6.67L19.11 9.05L19.55 10.50L21.60 12.00L21.42 13.87L19.11 14.95L18.40 16.28L18.79 18.79L17.33 19.98L14.95 19.11L13.50 19.55L12.00 21.60L10.13 21.42L9.05 19.11L7.72 18.40L5.21 18.79L4.02 17.33L4.89 14.95L4.45 13.50L2.40 12.00L2.58 10.13L4.89 9.05L5.60 7.72L5.21 5.21L6.67 4.02L9.05 4.89L10.50 4.45Z"/><circle cx="12" cy="12" r="3.1"/>',
dome:'<path d="M12 3v2"/><path d="M12 5c3.5 2 5.5 4.5 5.5 8H6.5C6.5 9.5 8.5 7 12 5z"/><path d="M4 21h16"/><path d="M6 21v-8M18 21v-8"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>' };
const icon=(n,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[n]||''}</svg>`;
const NAV_ICONS={'#/home':'home','#/levels':'layers','#/placement':'target','#/vocab':'book','#/review':'refresh','#/grammar':'blocks','#/conjugation':'repeat','#/pronunciation':'mic','#/exams':'grad','#/sounds':'headphones','#/games':'game','#/plan':'calendar','#/dashboard':'chart','#/search':'search','#/culture':'globe','#/library':'book','#/curricula':'school','#/graduates':'grad','#/messages':'message','#/about':'info','#/privacy':'shield','#/credits':'file'};
function decorateNav(){document.querySelectorAll('.nav a').forEach(a=>{const n=NAV_ICONS[a.getAttribute('href')];if(n&&!a.querySelector('.icon'))a.insertAdjacentHTML('afterbegin',icon(n,'nav-icon'))});
 const mb=$('#settingsBtn');if(mb&&!mb.querySelector('.icon'))mb.innerHTML=icon('gear')}

/* audio */
let muted=store.get('muted',false)===true;
/* Stage 22: heavy data (deep vocab, culture, reading-comp, extra phrases,
   audio map ≈1.9MB) loads after first paint / on demand, not upfront.
   The service worker still precaches it in the background for offline. */
const MF_LAZY={en2:'data/en2.js',audio:'data/audio-map.js',extra:'data/extra.js',culture:'data/culture.js',rc:'data/reading-comp.js',
 libA:'data/library-a.js',libX:'data/library-extra.js',slang:'data/slang.js',libB:'data/library-b.js',libC:'data/library-c.js',lib31a:'data/library31-a.js',lib31b:'data/library31-b.js',lib51:'data/library51.js',lib73:'data/library73.js',practice:'data/practice31.js',foundA:'data/found35-a.js',foundB:'data/found35-b.js',foundC:'data/found35-c.js',deepA1:'data/deep-a1.js',deepA2:'data/deep-a2.js',deepB1:'data/deep-b1.js',deepB2:'data/deep-b2.js',deepC1:'data/deep-c1.js',deepC2:'data/deep-c2.js',freedict:'data/free-dict.js',gram75:'data/gram75.js',exam78:'data/exam78.js',tasks84:'data/tasks84.js',hours110:'data/hours110.js',lib110:'data/library110.js',curricula:'data/curricula114.js',conv209:'data/conv209.js',bigdict:'data/bigdict/index.js'};
const _lazyDone={},_lazyLoaded={};
/* Stage 53 load safeguards: every dynamic script gets a 20s timeout and
   one retry; failure resolves false (never hangs, never loops) and the
   caller decides. A failed file is NOT marked done, so a later visit
   to the route can try again. */
function loadScriptOnce(src){return new Promise(res=>{const sc=document.createElement('script');
 sc.src=src;let done=false;const fin=ok=>{if(done)return;done=true;clearTimeout(t);
  if(!ok)sc.remove();res(ok)};
 const t=setTimeout(()=>fin(false),20000);
 sc.onload=()=>fin(true);sc.onerror=()=>fin(false);document.head.appendChild(sc)})}
async function loadScriptRetry(src){if(await loadScriptOnce(src))return true;
 await new Promise(r=>setTimeout(r,800));return loadScriptOnce(src)}
function loadLazy(name){if(!MF_LAZY[name])return Promise.resolve(false);if(_lazyDone[name])return _lazyDone[name];
 _lazyDone[name]=loadScriptRetry(MF_LAZY[name]+'?v='+MF_BUILD).then(ok=>{if(ok){_lazyLoaded[name]=true;_wordsStale()}else delete _lazyDone[name];return ok});
 return _lazyDone[name]}
const lazyReady=name=>!!_lazyLoaded[name];
/* Stage 36: full level data (base + hand-written parts) loads on demand;
   data/meta.js stubs keep home/levels/dashboard instant. */
const MF_CORE_FILES={A1:['data/a1.js','data/parts/s2-a1a.js','data/parts/s2-a1b.js','data/stage2-loader.js'],
 A2:['data/a2.js','data/parts/s2-a2a.js','data/parts/s2-a2b.js','data/stage2-loader.js'],
 B1:['data/b1.js','data/parts/s3-b1a.js','data/parts/s3-b1b.js','data/stage3-loader.js'],
 B2:['data/b2.js','data/parts/s3-b2a.js','data/parts/s3-b2b.js','data/stage3-loader.js'],
 C1:['data/c1.js','data/parts/s4-c1a.js','data/parts/s4-c1b.js','data/stage4-loader.js'],
 C2:['data/c2.js','data/parts/s4-c2a.js','data/parts/s4-c2b.js','data/stage4-loader.js']};
const _coreDone={},_coreLoading={};
const coreReady=lv=>!!_coreDone[lv];
function loadScriptFile(src){return loadScriptRetry(src+'?v='+MF_BUILD)}
function loadCore(lv){if(_coreDone[lv])return Promise.resolve(true);
 if(_coreLoading[lv])return _coreLoading[lv];
 _coreLoading[lv]=(async()=>{for(const f of MF_CORE_FILES[lv]||[]){
   if(!await loadScriptFile(f)){delete _coreLoading[lv];return false}}
  applySampleLesson();
  if(window.applyStage2)applyStage2();if(window.applyStage3)applyStage3();if(window.applyStage4)applyStage4();
  (D[lv]?.units||[]).forEach(u=>(u.vocab||[]).forEach(fixGender));
  _wordsStale();_coreDone[lv]=true;return true})();
 return _coreLoading[lv]}
const loadAllCore=()=>Promise.all(LEVELS.map(loadCore));
/* Stage 53: idle preload is capped to ~155KB of small, widely-used files
   and skipped entirely on Save-Data or slow connections. The 1.6MB audio
   map, library and deep files load only when a route actually needs them. */
function idlePreload(){const c=navigator.connection;
 if(c&&(c.saveData||/slow-2g|2g/.test(c.effectiveType||'')))return;
 const small=['culture','slang','foundA','foundB','foundC'] /* round30: extra on demand (Fusha lexicon) */;let i=0;
 const step=()=>{if(i>=small.length)return;loadLazy(small[i++]).then(()=>setTimeout(step,400))};
 if('requestIdleCallback' in window)setTimeout(()=>requestIdleCallback(step,{timeout:8000}),20000)}
/* Last-resort only: every spoken French text on the site has a pre-recorded
   licensed Piper file; browser speech is used solely if a file fails to load. */
function speakTTS(text,slow){try{const u=new SpeechSynthesisUtterance(text);
 u.lang='fr-FR';u.rate=slow?.65:.92;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function mkAudio(file){const a=new Audio(file);a.preload='auto';try{a.playsInline=true;a.setAttribute('playsinline','')}catch(e){}return a}
document.addEventListener('pointerdown',()=>{try{if(beep.ctx&&beep.ctx.state==='suspended')beep.ctx.resume()}catch(e){}},{passive:true});
function beep(ok=true){if(muted)return;try{const ctx=beep.ctx||(beep.ctx=new(window.AudioContext||window.webkitAudioContext)());if(ctx.state==='suspended')ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=ok?880:220;g.gain.setValueAtTime(.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2)}catch(e){}}
let curAudio=null,curCtl=null,curSlow=false,curSeq=null,_audioPendingCtl=null,_audioPendingToken=0;
const normAudioKey=t=>String(t??'').toLowerCase().replace(/[\u2019\u2018`]/g,"'")
 .replace(/[«»"\u201c\u201d]/g,'').replace(/\s+/g,' ').replace(/\s+([.,!?;:])/g,'$1')
 .trim().replace(/[.!?…]+$/,'').trim();
let _audioNorm=null;
/* Report fix: 576 base-dialogue clips packed into 6 level sprites
   (audio/sprite/dialogue-*.mp3, 0.35s gap after each line) to free
   Cloudflare file slots; originals backed up outside the site.
   Durations below are the exact clip lengths in unit/line order. */
const DIALOGUE_DUR={A1:[2.064,4.807,1.332,2.194,1.620,3.187,3.605,3.239,2.392,2.764,1.742,1.916,3.228,3.925,2.706,2.973,1.638,3.182,1.464,2.265,1.824,2.427,1.963,2.834,2.450,2.868,1.173,2.950,2.648,4.238,2.567,2.671,2.021,2.892,1.765,2.230,1.905,3.089,3.112,2.961,2.311,1.475,1.255,3.124,2.091,2.195,1.464,2.532,2.694,2.985,3.240,2.091,3.089,3.519,2.868,4.238,3.077,2.868,2.404,3.716,2.009,3.321,2.625,4.738,1.696,3.646,2.195,3.228,2.404,3.112,2.427,3.402,2.973,2.892,2.961,2.834,3.704,3.820,2.706,4.494,3.368,3.135,2.648,1.847,2.392,3.112,3.170,3.937,2.880,2.102,1.324,3.008,1.510,3.112,1.591,4.064],A2:[3.112,3.170,3.101,3.855,3.368,3.379,2.892,5.272,3.043,1.835,3.252,2.648,2.613,4.053,2.392,3.356,2.601,4.935,2.241,2.810,2.056,4.134,1.835,4.517,3.368,4.285,4.389,3.356,1.824,3.344,2.543,3.948,3.948,3.646,4.389,4.424,2.056,4.796,1.615,4.157,2.218,4.192,2.114,3.008,2.207,4.877,3.519,4.308,3.066,5.330,2.752,5.817,1.928,7.930,1.498,4.749,3.553,5.841,2.439,7.303,5.655,7.060,2.195,5.550,3.240,4.622,3.530,4.958,3.693,5.597,3.275,5.121,3.774,5.098,2.137,6.398,3.124,4.540,3.437,5.109,2.810,4.238,5.539,5.678,3.484,5.585,3.565,5.295,3.333,4.970,4.587,4.262,3.751,5.376,4.401,5.132],B1:[2.973,4.807,3.588,2.567,3.356,5.957,3.832,3.240,1.893,3.379,2.706,3.530,3.623,3.681,3.611,4.366,3.495,3.495,2.601,4.041,2.625,3.507,2.590,4.424,3.670,3.553,3.495,4.157,2.114,3.739,4.935,4.865,2.857,3.414,2.764,3.553,2.195,3.507,3.263,3.983,2.950,2.102,2.752,4.807,1.765,3.728,4.076,5.829,3.124,2.845,3.542,4.029,3.391,4.552,3.913,5.086,2.276,2.741,2.845,4.494,3.019,7.245,2.985,3.995,2.694,3.971,4.006,4.505,3.588,4.262,3.971,6.235,2.787,3.820,1.777,4.819,2.961,4.842,3.310,4.540,2.985,4.494,2.125,3.124,3.194,5.527,2.160,3.368,3.182,4.308,4.180,2.787,3.019,4.401,3.693,3.530],B2:[2.567,4.494,4.250,4.563,4.087,4.807,3.333,5.632,3.495,3.252,3.820,4.029,3.704,4.424,3.368,3.646,2.903,5.074,2.950,3.484,5.121,3.786,4.796,4.610,2.358,4.540,1.916,3.948,3.356,4.099,3.530,4.413,3.054,3.728,3.379,4.772,3.913,4.157,3.495,4.413,2.358,4.656,2.474,4.529,4.262,4.436,3.658,5.759,3.728,5.829,4.285,4.587,4.923,3.588,5.167,4.633,4.122,4.482,3.658,3.240,3.844,3.031,3.693,4.645,4.784,5.399,3.449,4.842,3.902,4.436,4.378,5.214,3.008,4.714,5.434,4.645,3.855,5.005,3.832,4.842,4.610,4.656,3.646,5.399,4.122,7.745,4.912,5.260,4.656,4.552,3.971,5.864,4.343,4.622,4.877,4.726],C1:[2.764,4.691,3.101,3.762,3.310,3.960,3.170,4.947,4.494,5.701,3.344,3.983,2.880,2.509,4.622,4.099,3.623,3.774,2.892,4.668,3.135,4.192,2.021,4.320,3.019,4.552,2.706,4.343,3.588,4.587,3.135,3.310,3.600,4.320,4.389,4.865,4.134,3.635,2.961,3.925,4.180,4.447,3.948,4.482,3.971,3.402,3.693,4.134,3.356,5.748,4.424,4.738,4.923,4.854,4.912,3.159,3.437,5.469,4.738,4.563,4.563,4.900,5.179,4.238,4.424,6.328,4.053,6.409,5.539,4.970,4.018,4.900,2.950,5.214,3.275,6.305,4.262,5.040,2.973,4.854,3.855,4.366,5.005,4.540,3.461,4.738,4.343,5.005,2.892,5.574,3.507,4.656,3.147,6.398,4.575,5.783],C2:[4.575,5.179,3.925,4.656,4.146,4.865,4.146,3.635,5.632,6.317,3.925,5.086,2.729,3.879,3.391,3.205,4.529,5.225,3.542,3.728,3.135,4.343,3.693,4.192,4.064,4.796,3.263,4.111,3.077,6.804,3.426,3.333,4.540,4.413,4.064,4.204,3.542,3.774,3.646,5.028,3.194,4.285,3.890,4.180,3.275,4.413,3.855,5.759,3.855,4.680,3.832,4.389,4.424,5.167,3.611,4.296,3.077,4.726,3.693,3.310,3.519,3.797,4.053,5.225,4.099,4.436,3.519,4.703,4.401,4.401,3.820,5.074,3.797,3.971,3.402,4.180,3.728,4.505,4.401,6.305,4.819,3.786,4.563,3.960,3.879,5.225,3.159,5.063,2.996,3.855,3.670,3.983,3.693,4.238,4.320,4.877]};
function dialogueAudio(lv,unit,line){
 const ds=DIALOGUE_DUR[lv]||[],idx=(unit-1)*8+(line-1);let st=0;
 for(let i=0;i<idx;i++)st+=ds[i]+.35;
 return 'sprite:audio/sprite/dialogue-'+lv.toLowerCase()+'.mp3#'+st.toFixed(3)+'-'+(st+(ds[idx]||0)).toFixed(3)}
let _baseAudio=null,_baseAudioKey='';
function resolveAudio(text,audioFile){
 if(audioFile)return audioFile;
 const map=window.MF_AUDIO_MAP||{};
 if(map[text])return map[text];
 /* round-18: building the norm index before the map loads poisoned
    it empty for the whole session (normalized lookups fell to TTS) */
 if(!_audioNorm&&Object.keys(map).length){_audioNorm={};Object.keys(map).forEach(k=>{const n=normAudioKey(k);if(n&&!_audioNorm[n])_audioNorm[n]=map[k]})}
 const hit=_audioNorm?_audioNorm[normAudioKey(text)]:'';
 if(hit)return hit;
 /* Stage297 library audit: 130 library vocab buttons (une orange,
    le travail…) had no clip because the map keys the bare form.
    Strip a leading article and retry before TTS fallback. */
 const bare=String(text).replace(/^(le|la|les|un|une|des)\s+|^l['’]/i,'');
 if(bare!==text&&(map[bare]||(_audioNorm&&_audioNorm[normAudioKey(bare)])))
  return map[bare]||_audioNorm[normAudioKey(bare)];
 /* build244 audit: 6,502 site vocab base forms (chat, femme, école…)
    have a recorded clip on their vocab entry but no audio-map key, so
    dictionary/pronunciation taps on the bare form fell back to TTS.
    Index base->entry audio from whatever vocab data is loaded;
    rebuild when more data arrives (word count changes). */
 try{const words=allWords(),key=String(words.length);
  if(key!==_baseAudioKey){_baseAudioKey=key;_baseAudio={};
   words.forEach(w=>{const b=w.base||w.fr;
    if(b&&w.audio){const n=normAudioKey(b);
     if(n&&!_baseAudio[n])_baseAudio[n]=w.audio}})}
  return (_baseAudio&&_baseAudio[normAudioKey(text)])||''}catch(e){return''}}
/* Round-34 slow network: sentence audio first loads the audio map
   (665 KB gzip) — the tap used to show nothing for seconds. */
function setCtlLoading(ctl,on){if(!ctl)return;ctl.classList.toggle('loading',on);
 ctl.setAttribute('aria-busy',String(on));
 const lb=ctl.querySelector('.ac-play-label');if(lb)lb.textContent=on?'بيجهّز…':'اسمع'}
const playLabel=(pb,verb)=>{const lb=pb.getAttribute('aria-label')||'';
 pb.setAttribute('aria-label',verb+(lb.includes(': ')?': '+lb.split(': ').slice(1).join(': '):''))};
function clearCtl(){if(curCtl){curCtl.classList.remove('playing','paused','slow-on','loading');curCtl.removeAttribute('aria-busy');
 const pb=curCtl.querySelector('[data-act="play"]');
 if(pb){pb.innerHTML=icon('play')+'<span class="ac-play-label">اسمع</span>';playLabel(pb,'تشغيل الصوت')}curCtl=null}curSlow=false}
function stopAudio(){_audioPendingToken++;if(_audioPendingCtl){setCtlLoading(_audioPendingCtl,false);_audioPendingCtl=null}curSeq=null;if(curAudio){try{curAudio.pause();curAudio.currentTime=0}catch(e){}curAudio=null}
 clearCtl();try{speechSynthesis.cancel()}catch(e){}}
/* Stage 81: compound tenses play two recorded clips back to back
   (auxiliary form + participe passé), reusing existing recordings
   instead of one new file per compound form. */
function playFile(file,slow,onended,onerror){
 /* Stage 156: one sprite-aware player for every playback path. */
 const spr=/^sprite:(.+)#([\d.]+)-([\d.]+)$/.exec(file||'');
 const a=mkAudio(spr?spr[1]:file);curAudio=a;
 a.playbackRate=slow?.65:1;try{a.preservesPitch=true}catch(e){}
 let done=false;const fin=fn=>{if(done)return;done=true;fn&&fn()};
 a.onended=()=>fin(onended);a.onerror=()=>fin(onerror);
 if(!spr){a.play().catch(()=>fin(onerror));return a}
 const st=+spr[2],en=+spr[3];
 const iv=setInterval(()=>{if(curAudio!==a||done){clearInterval(iv);return}
  if(!a.paused&&a.currentTime>=en){clearInterval(iv);a.pause();fin(onended)}},50);
 let started=false;const go=()=>{if(started||done)return;started=true;a.play().catch(()=>fin(onerror))};
 const seek=()=>{try{a.currentTime=st}catch(e){}
  if(Math.abs(a.currentTime-st)<.3)go();else{a.addEventListener('seeked',go,{once:true});setTimeout(go,600)}};
 if(a.readyState>=1)seek();else a.addEventListener('loadedmetadata',seek,{once:true});
 return a}
function speakSeq(parts,slow=false,ctl=null,full=''){
 if(!window.MF_AUDIO_MAP){if(ctl&&_audioPendingCtl===ctl)return;_audioPendingCtl=ctl;setCtlLoading(ctl,true);
  const tok=++_audioPendingToken;
  loadLazy('audio').then(ok=>{if(tok!==_audioPendingToken)return;_audioPendingCtl=null;setCtlLoading(ctl,false);if(ok)speakSeq(parts,slow,ctl,full);else speakTTS(parts.join(' '),slow)});return}
 /* Conjugation audit: 144 compound forms (passé composé of the first
    24 verbs) have a full-form recording, but the trainer always split
    them into auxiliary+participe clips, losing the liaison/prosody
    (nous avons‿été). Prefer the exact full-form clip when it exists;
    exact key only, never a normalised near-match. */
 if(full&&window.MF_AUDIO_MAP[full]){speak(full,slow,'',ctl);return}
 if(ctl&&curCtl===ctl&&curSeq&&curAudio&&!curAudio.ended){
  if(slow===curSlow){if(curAudio.paused){curAudio.play().catch(()=>{});ctl.classList.add('playing');ctl.classList.remove('paused')}
   else{curAudio.pause();ctl.classList.remove('playing');ctl.classList.add('paused')}}
  else{curSlow=slow;curAudio.playbackRate=slow?.65:1;ctl.classList.toggle('slow-on',!!slow);
   if(curAudio.paused){curAudio.play().catch(()=>{});ctl.classList.add('playing');ctl.classList.remove('paused')}}
  return}
 stopAudio();const seq={parts,i:0};curSeq=seq;curCtl=ctl;curSlow=!!slow;
 if(ctl){ctl.classList.add('playing');ctl.classList.toggle('slow-on',!!slow);
  const pb=ctl.querySelector('[data-act="play"]');if(pb){pb.innerHTML=icon('pause')+'<span class="ac-play-label">وقف</span>';playLabel(pb,'إيقاف مؤقت')}}
 const step=()=>{if(curSeq!==seq)return;
  if(seq.i>=parts.length){curSeq=null;curAudio=null;clearCtl();return}
  const file=resolveAudio(parts[seq.i],'');
  if(!file){curSeq=null;curAudio=null;clearCtl();speakTTS(parts.join(' '),slow);return}
  playFile(file,curSlow,()=>{seq.i++;step()},
   ()=>{if(curSeq===seq){curSeq=null;curAudio=null;clearCtl();speakTTS(parts.join(' '),slow)}})};
 step()}
function speak(text,slow=false,audioFile='',ctl=null){
 const file=resolveAudio(text,audioFile);
 if(!file&&!audioFile&&!window.MF_AUDIO_MAP){if(ctl&&_audioPendingCtl===ctl)return;_audioPendingCtl=ctl;setCtlLoading(ctl,true);
  const tok=++_audioPendingToken;
  loadLazy('audio').then(ok=>{if(tok!==_audioPendingToken)return;_audioPendingCtl=null;setCtlLoading(ctl,false);if(ok)speak(text,slow,audioFile,ctl);else speakTTS(text,slow)});return}
 if(!file){stopAudio();speakTTS(text,slow);return}
 if(ctl&&curCtl===ctl&&curAudio&&!curAudio.ended){
  if(slow===curSlow){ /* same speed: toggle pause/resume */
   const pb2=ctl.querySelector('[data-act="play"]');
   if(curAudio.paused){curAudio.play().catch(()=>{});ctl.classList.add('playing');ctl.classList.remove('paused');
    pb2.innerHTML=icon('pause')+'<span class="ac-play-label">وقف</span>';playLabel(pb2,'إيقاف مؤقت')}
   else{curAudio.pause();ctl.classList.remove('playing');ctl.classList.add('paused');
    pb2.innerHTML=icon('play')+'<span class="ac-play-label">اسمع</span>';playLabel(pb2,'تشغيل الصوت')}}
  else{ /* switch speed in place, keep position */
   curSlow=slow;curAudio.playbackRate=slow?.65:1;ctl.classList.toggle('slow-on',!!slow);
   if(curAudio.paused){curAudio.play().catch(()=>{});ctl.classList.add('playing');ctl.classList.remove('paused');
    ctl.querySelector('[data-act="play"]').innerHTML=icon('pause')+'<span class="ac-play-label">وقف</span>'}}
  return}
 stopAudio();
 /* Stage 97: sprite audio "sprite:file#start-end" — many clips packed
    into few files to stay under Cloudflare Pages' 20,000-file cap. */
 const spr=/^sprite:(.+)#([\d.]+)-([\d.]+)$/.exec(file);
 const a=mkAudio(spr?spr[1]:file);curAudio=a;curCtl=ctl;curSlow=!!slow;
 let sprPlay=null;
 if(spr){const st=+spr[2],en=+spr[3];
  /* Stage 99 iOS/Android: seek BEFORE play (Safari ignores a seek issued
     after play() on a fresh element and starts the sprite from 0), then
     poll the end point — timeupdate alone is too coarse on iOS. */
  sprPlay=()=>{let done=false;const go=()=>{if(done||curAudio!==a)return;done=true;a.play().catch(fallback)};
   const seek=()=>{try{a.currentTime=st}catch(e){}
    if(Math.abs(a.currentTime-st)<.3)go();else{a.addEventListener('seeked',go,{once:true});setTimeout(go,600)}};
   if(a.readyState>=1)seek();else a.addEventListener('loadedmetadata',seek,{once:true})};
  const iv=setInterval(()=>{if(curAudio!==a){clearInterval(iv);return}
   if(!a.paused&&a.currentTime>=en){clearInterval(iv);a.pause();curAudio=null;clearCtl()}},50)}
 a.playbackRate=slow?.65:1;try{a.preservesPitch=true}catch(e){}
 if(ctl){ctl.classList.add('playing');ctl.classList.toggle('slow-on',!!slow);
  const pb=ctl.querySelector('[data-act="play"]');if(pb){pb.innerHTML=icon('pause')+'<span class="ac-play-label">وقف</span>';playLabel(pb,'إيقاف مؤقت')}}
 let fellBack=false;
 const fallback=()=>{if(fellBack||curAudio!==a)return;fellBack=true;curAudio=null;clearCtl();speakTTS(text,slow)};
 a.onended=()=>{if(curAudio===a){curAudio=null;clearCtl()}};
 a.onerror=fallback;
 if(sprPlay)sprPlay();else a.play().catch(fallback)}
/* labelText only where the French is already visible on screen —
   listening/dictation controls must never name the hidden answer. */
const audioCtl=(attrs,labelText='')=>`<span class="audio-ctl" role="group" aria-label="أدوات الصوت"><button type="button" class="ac-btn ac-play" data-act="play" ${attrs} aria-label="${labelText?'تشغيل الصوت: '+esc(labelText):'تشغيل الصوت'}" title="اسمع النطق">${icon('play')}<span class="ac-play-label">اسمع</span></button><button type="button" class="ac-btn ac-stop" data-act="stop" aria-label="إيقاف الصوت" title="إيقاف">${icon('stop')}</button><button type="button" class="ac-btn ac-slow" data-act="slow" ${attrs} aria-label="${labelText?'نطق بطيء: '+esc(labelText):'نطق بطيء'}" title="ببطء">${icon('gauge')}<span class="ac-slow-label">بطيء</span></button></span>`;
const speakBtnSeq=(parts,labelText='',full='')=>audioCtl(`data-seq="${esc(JSON.stringify(full?{p:parts,f:full}:parts))}"`,labelText);
const speakBtn=(text,audio='',labelText='')=>audioCtl(`data-speak="${esc(text)}" data-audio="${esc(audio)}"`,labelText);
document.addEventListener('click',e=>{
 const stop=e.target.closest('[data-act="stop"]');
 if(stop){stopAudio();return}
 const b=e.target.closest('[data-speak],[data-seq],[data-exaudio]');
 if(b&&b.dataset.exaudio){const r=_exReg.get(+b.dataset.exaudio)||{};speak(r.t,b.dataset.act==='slow',r.a,b.closest('.audio-ctl'))}
 else if(b&&b.dataset.seq){try{const s=JSON.parse(b.dataset.seq);
   speakSeq(Array.isArray(s)?s:s.p,b.dataset.act==='slow',b.closest('.audio-ctl'),Array.isArray(s)?'':(s.f||''))}catch(e){}}
 else if(b)speak(b.dataset.speak,b.dataset.act==='slow',b.dataset.audio,b.closest('.audio-ctl'))});
/* theme/sound/menu */
function syncTop(t){const dark=(t||(_themeFx?_themeFx.target:document.documentElement.dataset.theme))==='dark';
 const tb=$('#themeBtn');
 /* Stage 43: keep both sun+moon icons in DOM so CSS can morph between them */
 if(!tb.querySelector('.icon-sun'))tb.innerHTML='<svg class="icon icon-moon" aria-hidden="true"><use href="#i-moon"/></svg><svg class="icon icon-sun" aria-hidden="true"><use href="#i-sun"/></svg>';
 tb.setAttribute('aria-pressed',String(dark));
 /* English label set directly: the dictionary turned the Arabic
    one into "Activating the night situation." */
 tb.setAttribute('aria-label',siteLang==='en'&&_enMain?(dark?'Switch to light mode':'Switch to dark mode'):dark?'تفعيل الوضع النهاري':'تفعيل الوضع الليلي');
 decorateNav()}
/* Stage 45 theme flip: HEAVY visible motion graphic, GPU-smooth.
   A pre-rendered disc in the NEW theme colour (gold rim) grows from the
   toggle and covers the screen (transform only, one compositor layer),
   the theme swaps underneath at full cover, then the disc fades to reveal
   the new theme. A trailing gold ring adds the motion-graphic feel.
   No View Transition snapshot (Stage 43 measured ~83ms stall), no
   clip-path repaint, no layout. ~660ms total. Instant under
   reduced-motion; rapid clicks finalise cleanly. */
let _themeFx=null;
function setTheme(t,srcEl){const root=document.documentElement;
 const dark=t==='dark';
 persistSet('theme',t);
 {const tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute('content',dark?'#0a1122':'#f7f6f2')}
 const tb=srcEl||$('#themeBtn');
 syncTop(t);
 syncSettingsControls(t);
 if(_themeFx)_themeFx.finish();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate){
  root.dataset.theme=t;return}
 const r=tb.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 const d=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))*2)+8;
 /* 512px pre-rendered disc scaled up by transform: rasterising a
    full-screen gradient on a phone is the expensive part, scaling a
    small cached layer is free — and the rim reads as a soft glow. */
 const S=512,sc=d/S;
 const mk=cls=>{const el=document.createElement('div');el.className=cls;
  el.style.width=el.style.height=S+'px';
  el.style.left=(x-S/2)+'px';el.style.top=(y-S/2)+'px';
  document.body.appendChild(el);return el};
 const ring=mk('theme-ring'),disc=mk('theme-disc '+(dark?'to-dark':'to-light'));
 root.classList.add('theme-switching',dark?'theme-fx-dark':'theme-fx-light');
 const fx={target:t,done:false};
 const cleanup=()=>{ring.remove();disc.remove();
  root.classList.remove('theme-switching','theme-fx-dark','theme-fx-light');
  if(_themeFx===fx)_themeFx=null};
 fx.finish=()=>{if(fx.done)return;fx.done=true;root.dataset.theme=t;cleanup()};
 _themeFx=fx;
 ring.animate([{transform:'scale(.04)',opacity:.95},
   {transform:`scale(${sc*1.05})`,opacity:0}],
  {duration:640,delay:70,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
 const grow=disc.animate([{transform:'scale(.04)'},
   {transform:`scale(${sc*.58})`,offset:.55},{transform:`scale(${sc*1.02})`} ],
  {duration:460,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'});
 /* Swap mid-grow: the disc animation runs on the compositor, so the
    full-page theme repaint happens underneath the expanding disc and
    never stalls the visible motion or the reveal fade. */
 setTimeout(()=>{if(!fx.done)root.dataset.theme=t},240);
 grow.onfinish=()=>{if(fx.done)return;root.dataset.theme=t;
  const fade=disc.animate([{opacity:1},{opacity:0}],
   {duration:200,easing:'ease-out',fill:'forwards'});
  fade.onfinish=()=>{if(!fx.done){fx.done=true;cleanup()}}};
 setTimeout(()=>fx.finish(),900)}
$('#themeBtn').onclick=e=>{const cur=_themeFx?_themeFx.target:document.documentElement.dataset.theme;
 setTheme(cur==='dark'?'light':'dark',e.currentTarget)};
/* Settings row icons + segmented checks must follow state wherever it
   changed (settings page OR header theme button), never go stale.
   themeArg: dataset.theme swaps mid-animation, so callers pass target. */
function syncSettingsControls(themeArg){
 const theme=themeArg||(_themeFx?_themeFx.target:document.documentElement.dataset.theme);
 const segSync=(sel,val)=>$$(sel).forEach(o=>{const on=o.dataset.themeOpt===val||o.dataset.soundOpt===val;
  o.classList.toggle('on',on);o.setAttribute('aria-pressed',String(on));
  const c=o.querySelector('.settings-opt-check');if(c)c.innerHTML=on?icon('check'):''});
 segSync('[data-theme-opt]',theme);segSync('[data-sound-opt]',muted?'off':'on');
 /* Disclosure rows: the visible value follows the chosen option. */
 $$('.settings-row').forEach(row=>{const on=row.querySelector('.settings-opt.on'),
  lab=row.querySelector('.settings-current-label');
  if(on&&lab)lab.textContent=on.querySelector('span').textContent});
 const ti=$('[data-settings-icon="theme"]');if(ti)ti.innerHTML=icon(theme==='dark'?'moon':'sun');
 const si=$('[data-settings-icon="sound"]');if(si)si.innerHTML=icon(muted?'volx':'volume')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-opt]');if(!b)return;
 setTheme(b.dataset.themeOpt,b)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sound-opt]');if(!b)return;
 muted=b.dataset.soundOpt==='off';persistSet('muted',muted);syncSettingsControls();
 toast(muted?'أصوات التنبيه مقفولة':'أصوات التنبيه شغالة')});
/* Settings disclosure rows (ready iOS/Android pattern): tap the
   chosen value + small chevron to reveal the other choice; picking
   one collapses the row back to just the chosen value. */
document.addEventListener('click',e=>{
 const tg=e.target.closest('[data-settings-toggle]');
 if(tg){const opts=tg.nextElementSibling,open=opts&&!opts.hidden;
  $$('.settings-opts').forEach(o=>{o.hidden=true});
  $$('[data-settings-toggle]').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(opts&&!open){opts.hidden=false;tg.setAttribute('aria-expanded','true')}return}
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const open=$('.settings-opts:not([hidden])');if(!open)return;
 open.hidden=true;
 const row=open.closest('.settings-row'),tg3=row&&row.querySelector('[data-settings-toggle]');
 if(tg3){tg3.setAttribute('aria-expanded','false');tg3.focus()}});
document.addEventListener('click',e=>{
 const opt=e.target.closest('.settings-opts .settings-opt');
 if(opt){const row=opt.closest('.settings-row'),opts=opt.closest('.settings-opts');
  if(opts)opts.hidden=true;
  const tg2=row&&row.querySelector('[data-settings-toggle]');
  if(tg2){tg2.setAttribute('aria-expanded','false');tg2.focus();
   const al=tg2.getAttribute('aria-label');
   if(al)tg2.setAttribute('aria-label',al.split(':')[0]+': '+opt.querySelector('span').textContent)}
  const lab=row&&row.querySelector('.settings-current-label');
  if(lab)lab.textContent=opt.querySelector('span').textContent}});
/* Stage 151: side drawer deleted entirely — the gear opens the
   full settings page; no slide-in panel anywhere. */
syncTop();
let routeCleanups=[];
const onRouteCleanup=fn=>routeCleanups.push(fn);
function runRouteCleanups(){const fns=routeCleanups;routeCleanups=[];fns.forEach(f=>{try{f()}catch(e){}})}
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
/* Round-21: sample/optsFor used to shuffle-sort the WHOLE level pool
   (up to ~3.7k words) for every single question. Rejection sampling
   picks distinct indices/values directly — same uniform distribution
   (chi²-checked), no duplicate options, ~1000× faster on big pools. */
const sample=(a,n,ex)=>{const out=[],used=new Set();let g=0;
 while(out.length<n&&g++<n*30+60&&used.size<a.length){
  const i=Math.random()*a.length|0;
  if(!used.has(i)){used.add(i);if(a[i]!==ex)out.push(a[i])}}
 return out.length<n?[...out,...shuffle(a.filter(x=>x!==ex&&!out.includes(x)))].slice(0,n):out};
/* Stage 93: distractors deduped by displayed word; questions sampled
   without replacement (used-set) in exams/sections.
   Round 29: length cue — the correct option was the unique longest
   far too often, so from a random candidate set we prefer distractors
   whose length is close to the answer's (jitter keeps it from always
   picking the very closest / making the answer the shortest). */
/* Exam audit: generated distractors could contain / be contained in
   the answer (الطفل beside الطفل الرضيع, الجوز beside الجوز (عين الجمل),
   سماد beside سماد نيتروجيني) — a second defensible answer. Reject
   such candidates (normalised, word-boundary containment). */
const optNormAmb=s=>String(s).toLowerCase().normalize('NFD')
 .replace(/[\u0300-\u036f\u064B-\u0652]/g,'').replace(/[؟،؛]/g,' ')
 .replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
 .replace(/[^\u0600-\u06FFa-z0-9 ]/g,' ').split(/\s+/).filter(Boolean)
 .map(w=>w.startsWith('ال')&&w.length>3?w.slice(2):w).join(' ');
const optAmbiguous=(a,b)=>{const x=optNormAmb(a),y=optNormAmb(b);
 return!!x&&!!y&&(x===y||(' '+x+' ').includes(' '+y+' ')||(' '+y+' ').includes(' '+x+' '))};
const optsFor=(correct,pool,n=3)=>{const out=[correct];
 /* seen is keyed by normalised text: exact-only dedupe dealt twin
    distractors (العكاز beside عكاز) as two options in games/exams */
 if(pool.length){const seen=new Set([optNormAmb(correct)]),cand=[];
  const tries=pool.length<=24?pool.length:72;
  for(let i=0;i<tries&&cand.length<24;i++){const v=pool.length<=24?pool[i]:pool[Math.random()*pool.length|0],
    nv=optNormAmb(v);
   if(seen.has(nv)||optAmbiguous(correct,v))continue;seen.add(nv);cand.push(v)}
  const cl=String(correct).length;
  /* Curricula/unit-test audit: containment was only checked against
     the answer, so two distractors could contain each other
     (الطفل beside الطفل الرضيع, الضهر beside بعد الضهر). Greedy-pick
     in length-closeness order, skipping any candidate ambiguous
     with an already-chosen option; the pool fallback below keeps
     the same check, and only the last-resort fill may break it
     (a full option set beats a missing option). */
  cand.map(v=>[Math.abs(String(v).length-cl)+Math.random()*(8+cl*2),v])
   .sort((a,b)=>a[0]-b[0])
   .forEach(x=>{if(out.length<=n&&out.every(y=>!optAmbiguous(y,x[1])))out.push(x[1])});
  if(out.length<=n)for(const v of pool){if(out.length>n)break;
   if(!seen.has(optNormAmb(v))&&out.every(y=>!optAmbiguous(y,v))){seen.add(optNormAmb(v));out.push(v)}}
  if(out.length<=n)for(const v of pool){if(out.length>n)break;
   if(!seen.has(optNormAmb(v))){seen.add(optNormAmb(v));out.push(v)}}}
 return shuffle(out)};
const pickUnused=(pool,used,key)=>{const fresh=pool.filter(x=>!used.has(key(x)));const w=sample(fresh.length?fresh:pool,1)[0];if(w)used.add(key(w));return w};
/* exercise engine */
const SKILLS={vocab:['مفردات','book'],grammar:['قواعد','blocks'],listening:['استماع','headphones'],reading:['قراءة وفهم','read' in ICON_PATHS?'read':'book'],writing:['كتابة','pen'],speaking:['تحدث','mic'],mixed:['متنوعة','blocks']};
/* Stage 95: option order + listening transcript/audio live in JS-side
   registries, never in DOM attributes (data-j/data-doc/data-speak). */
const _exReg=new Map();let _exSeq=0;
const _reg=v=>{const id=++_exSeq;_exReg.set(id,v);
 /* Round-17: cap the registry — a long session re-rendering lessons/
    games accumulated entries forever. 2000 is far above any single
    view's exercises, so evicting the oldest can never break the DOM
    on screen. */
 if(_exReg.size>2000)_exReg.delete(_exReg.keys().next().value);
 return id};
/* Fairness: longest-answer cue in authored reading/library questions.
   In the reading-comp bank the correct option was the unique longest
   in 53-100% of questions per level (library: 42-92%), so "pick the
   longest" beat reading the text. Runtime normalization, display
   only (scoring is by option index, correctness untouched): when the
   correct option is the unique longest by a clear margin, pad the
   longest distractor(s) with neutral "according to the text" tails
   to about the same length; sometimes pad the correct one a little
   too, so padding itself is not a tell. Short/form options (grammar
   forms, صح/غلط evidence pairs) never reach the thresholds. */
const BAL_TAILS_AR=[' حسب النص',' في النص','، حسب ما النص بيقوله','، زي ما القراءة وضّحت','، وده مذكور في النص','، على حسب ما اتقال','، وده باين من التفاصيل','، زي ما الكاتب شرح','، وده اللي اتأكد بالتفصيل','، زي ما وضّحت الفقرات اللي فاتت','، وده واضح من الشرح','، زي ما اتشرح قبل كده'];
const BAL_TAILS_FR=[' dans le texte',' selon le texte',", d'après le passage",', comme le dit le texte',', dans ce passage',", d'après ce qui est écrit",', comme indiqué dans le document',', selon ce qui est expliqué ici',", d'après l'auteur",", comme on l'a vu"];
/* Exam audit: non-reading items (bespoke sentence choice, placement
   formulation) were padded with "selon le texte" tails although no
   text is shown — nonsense, and a tell. Neutral tails for those. */
const BAL_TAILS_AR_N=[' فعلًا',' بجد',' في الحقيقة',' ببساطة',' من غير شك',' على طول',' زي ما هو واضح',' من غير لف ودوران'];
const BAL_TAILS_FR_N=[' vraiment',' bien sûr',' en fait',' tout simplement',' sans aucun doute',' à vrai dire',' de toute évidence',' en toute logique'];
function padOpt(text,target,seed,neutral){let s=String(text).trim();
 if(s.length>=target)return s;
 const tails=/[\u0600-\u06FF]/.test(s)?(neutral?BAL_TAILS_AR_N:BAL_TAILS_AR)
  :(neutral?BAL_TAILS_FR_N:BAL_TAILS_FR);
 let end='';const m=s.match(/(\s*)([.!?…])$/);
 if(m){end=(m[1]?' ':'')+m[2];s=s.slice(0,s.length-m[0].length).trim()}
 const used=new Set();let guard=0;
 while(s.length<target&&guard++<8){
  const need=target-s.length;let best=null,bestScore=1e9;
  tails.forEach((t,k)=>{if(used.has(k))return;
   const MARK=/texte|passage|document|auteur|النص|القراءة|الكاتب|الفقرات/;
   if(MARK.test(t)&&MARK.test(s))return; /* no stacked 'dans le document dans le texte' */
   const score=Math.abs(t.length-need)+(t.length>need?6:0)+((k+seed)%3);
   if(score<bestScore){bestScore=score;best=k}});
  if(best===null)break;used.add(best);s+=tails[best]}
 return s+end}
function balanceOpts(options,answer,neutral){
 if(!options||options.length<3||answer==null||!options[answer])return options;
 const lens=options.map(o=>String(o).length),cl=lens[answer];
 if(cl<20)return options;
 const out=options.slice();
 const cand=options.map((o,i)=>i).filter(i=>i!==answer)
  .sort((a,b)=>lens[b]-lens[a]);
 /* Exam audit: padded options were correct only ~17% of the time
    (correct padded 35% vs ~1.65 distractors), so "has a tail" itself
    predicted wrong. Pad the correct one half the time, but no longer
    past the distractors: level-exam simulation (1000/level) showed
    the old targets left the correct option uniquely longest in
    32-50% of reading questions (longest-picker 30-42% overall vs
    ~28% guessing); distractors now reach cl..cl+6 and the correct
    one at most cl+4, so neither cue pays.
    Balance audit (build 267): margin<6 almost never fired on the
    author-balanced listening options (correct longest by 3-5 chars),
    so a longest-picker scored 37% on placement listening and 43%
    on level-exam listening. All-surface simulation (unit/section/
    level/placement/curricula/library/games) chose margin>=3 with
    cl>=20 and the gentler cl..cl+6 target: listening picker drops
    to 25-29%, short options stay untouched, and stacked/absurd
    padding falls on every surface vs the old constants. */
 /* Stage297 audit: padding exactly 2 distractors to cl..cl+6 made the
    correct option 3rd-longest ~60% of reading items. Randomise how
    many distractors pad (1-3) and targets below/above cl. */
 /* Stage298 audit: padding 1-3 distractors to cl-4..cl+10 left the
    correct option 2nd-longest in 39-54% of reading/library items
    (simulation on 1,044 authored sets) — a new cue replacing the old.
    Choose the correct option's length rank uniformly at random and
    pad distractors above it, or pad the correct option above the
    distractors it must pass, so every rank is ~equally likely
    (simulated 26.5/26.2/24.7/22.6 vs 15.2/46.9/24.1/13.8 before). */
 const rank=1+lens.filter((l,i)=>i!==answer&&l>cl).length;
 const target=1+Math.floor(Math.random()*options.length);
 if(target>rank){
  const pool=shuffle(cand.filter(i=>lens[i]<=cl));
  pool.slice(0,target-rank).forEach((idx,k)=>{
   out[idx]=padOpt(out[idx],cl+2+Math.floor(Math.random()*7),k*3+1,neutral)});}
 else if(target<rank){
  const dl=lens.filter((l,i)=>i!==answer).sort((a,b)=>b-a);
  const lo=dl[target-1]+1,hi=target>=2?dl[target-2]:lo+8;
  if(hi>lo)out[answer]=padOpt(out[answer],Math.min(lo+Math.floor(Math.random()*Math.max(1,hi-lo)),hi-1),2,neutral);}
 return out}
function exerciseHTML(ex,i){const order=ex.options?shuffle(ex.options.map((o,j)=>j)):null;
 /* Lesson-exercise audit: balance every MC set, not only reading —
    main dialogue/reading/difference items had the correct option
    unique-longest by >=6 chars in 13.7% (B2 21.8%); balanceOpts
    itself guards short form options (cl<20 / margin<3 untouched).
    Curricula-exam audit: rank-balanced expression/dialogue items
    opt out (noBalance) — their length rank is already uniformised
    at generation, and padding short Arabic translations with
    neutral tails (فعلًا/بجد) is both unnatural and re-skews the
    rank the generator just balanced. */
 const disp=ex.options?(ex.noBalance?ex.options
  :balanceOpts(ex.options,ex.answer,ex.skill!=='reading')):null;
 return `<div class="exercise" data-ex="${i}"${order?` data-optid="${_reg(order)}"`:''}>${ex.skill&&SKILLS[ex.skill]?`<p class="skill-tag">${icon(SKILLS[ex.skill][1])} ${SKILLS[ex.skill][0]}${ex.lv?' · '+ex.lv:''}</p>`:''}
 ${ex.passage?`<div class="passage fr" lang="fr">${esc(ex.passage)}</div>`:''}
 ${ex.doc?`<div class="passage doc-player" style="text-align:start" data-docid="${_reg({lines:ex.doc,audio:ex.docAudio||[],plays:ex.docPlays||2})}"><p><strong>${icon('headphones')} ${ex.docKind==='long'?'وثيقة استماع طويلة':ex.docKind==='short'?'وثيقة استماع قصيرة':'وثيقة استماع كاملة'}${ex.docTitle?' — '+esc(ex.docTitle):''} (${ex.doc.length} جمل)</strong><br><span class="muted">زي DELF/DALF الحقيقي: هتسمع الوثيقة <strong>${(ex.docPlays||2)===1?'مرة واحدة بس':'مرتين بس'}</strong>، وبعدين تجاوب الأسئلة اللي تحتها. اقرا الأسئلة الأول قبل ما تشغّل.</span></p><p><button type="button" class="btn small gold doc-play">${icon('play')} اسمع الوثيقة (${(ex.docPlays||2)===1?'المرة الوحيدة':'المرة الأولى'})</button> <span class="muted doc-status" aria-live="polite"></span></p></div>`:''}
 ${ex.docRef?`<p class="muted">${icon('headphones')} نفس وثيقة الاستماع اللي فوق${ex.docPlays===1?' (اتسمعت مرة واحدة بس)':''} — جاوب من اللي سمعته.</p>`:''}
 <p><strong>${i+1}.</strong> ${ex.q}</p>${(ex.audio||ex.audioText)?`<p>${audioCtl(`data-exaudio="${_reg({t:ex.audioText||'',a:ex.audio||''})}"`)}</p>`:''}
 ${ex.type==='input'?`<input class="ex-input" aria-label="إجابتك" placeholder="اكتب إجابتك بالفرنساوي"><p><button type="button" class="btn small ex-check">تحقق</button></p>`
 :order.map(j=>`<button type="button" class="opt" dir="auto"${/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(disp[j])&&!/[\u0600-\u06FF]/.test(disp[j])?' lang="fr"':''}>${esc(disp[j])}</button>`).join('')}
 <div class="feedback" aria-live="polite"></div></div>`}
function wireExercises(root,exercises,onDone,opts={}){let answered=0,correct=0,done=false;
 /* Stage 78: listening document player — full multi-sentence document from
    recorded lines. Once/twice rule (DELF/DALF): long documents are
    heard twice, short B2/C1 documents once only; A1/A2/B1/C2 authored
    documents and generated dialogue documents twice, as in the real
    papers. A play is counted when it STARTS, so stopping
    cannot farm replays. Authored docs carry sprite refs (docAudio);
    generated docs resolve through the audio map. */
 root.querySelectorAll('.doc-player').forEach(box=>{
  const reg=_exReg.get(+box.dataset.docid)||{};
  const lines=Array.isArray(reg)?reg:(reg.lines||[]),docAudio=reg.audio||[],maxPlays=reg.plays||2;
  let plays=0,playing=false,token=0;
  const btn=box.querySelector('.doc-play'),st=box.querySelector('.doc-status');
  const settle=msg=>{playing=false;
   if(plays>=maxPlays){btn.disabled=true;
    btn.innerHTML=icon('check')+(maxPlays===1?' خلصت مرة الاستماع الوحيدة':' خلصت مرتين الاستماع');
    st.textContent=msg||(maxPlays===1?'زي الامتحان الحقيقي: الوثيقة القصيرة بتتسمع مرة واحدة بس. جاوب من اللي سمعته.':'زي الامتحان الحقيقي: مفيش مرة تالتة. جاوب من اللي سمعته.')}
   else{btn.innerHTML=icon('play')+' اسمع الوثيقة (المرة التانية والأخيرة)';
    st.textContent=msg||'خلصت المرة الأولى. راجع الأسئلة، وبعدين اسمع مرة تانية أخيرة.'}};
  btn.onclick=async()=>{
   if(playing){token++;stopAudio();settle('وقفت الوثيقة، والمرة دي اتحسبت عليك زي الامتحان الحقيقي.');return}
   if(plays>=maxPlays||!lines.length)return;
   /* round-18: claim the play before the await — a double-tap while
      the map loaded counted BOTH listens for one hearing */
   plays++;playing=true;const my=++token;let i=0;
   if(!docAudio.length&&!window.MF_AUDIO_MAP)await loadLazy('audio');
   if(my!==token)return;
   btn.innerHTML=icon('stop')+' وقّف الوثيقة';
   st.textContent=`بيتشغل دلوقتي: المرة ${plays} من ${maxPlays} — ركّز في التفاصيل والترتيب ومين قال إيه.`;
   const next=()=>{if(my!==token)return;
    if(i>=lines.length){settle();return}
    const file=docAudio[i]||resolveAudio(lines[i]);
    if(!file){i++;next();return}
    playFile(file,false,()=>{i++;setTimeout(next,350)},()=>{i++;next()})};
   next()}});
 const results=new Array(exercises.length).fill(null);
 const maybeDone=()=>{if(!done&&answered===exercises.length){done=true;onDone&&onDone(correct,exercises.length,results)}};
 const finishAll=()=>{if(done)return; /* exam audit: a second submit
   rewrote "ما اتجاوبش عليها" feedback to "مش صح" — submit is final */
  correct=0;root.querySelectorAll('.exercise').forEach(el=>{const ex=exercises[+el.dataset.ex];
   const was=results[+el.dataset.ex];
   if(was===null){results[+el.dataset.ex]=false;answered++}
   if(results[+el.dataset.ex])correct++;
   el.querySelectorAll('.opt,.ex-check,.ex-input').forEach(x=>x.disabled=true);
   const ord=_exReg.get(+el.dataset.optid)||[];
   el.querySelectorAll('.opt').forEach((x,bi)=>{const sel=x.classList.contains('selected');x.classList.remove('selected');
    if(ord[bi]===ex.answer)x.classList.add('right');
    else if(was===false&&sel)x.classList.add('wrong')});
   const fb=el.querySelector('.feedback');
   fb.className='feedback '+(results[+el.dataset.ex]?'ok':'no');
   fb.textContent=(was===null?'ما اتجاوبش عليها. ':results[+el.dataset.ex]?'صح! ':'مش صح. ')+(ex.why||'')});
  opts.onProgress&&opts.onProgress(answered,exercises.length);maybeDone()};
 root.querySelectorAll('.exercise').forEach(el=>{const ex=exercises[+el.dataset.ex];let locked=false;
  const finish=ok=>{if(locked)return;locked=true;answered++;if(ok)correct++;
   /* keyboard: disabling the focused option dropped focus to <body>,
      so Tab restarted from the page top after every question */
   const kbFocus=document.activeElement&&el.contains(document.activeElement)
    &&document.activeElement.matches(':focus-visible');
   results[+el.dataset.ex]=!!ok;beep(ok);el.querySelectorAll('.opt,.ex-check,.ex-input').forEach(x=>x.disabled=true);
   el.querySelector('.feedback').className='feedback '+(ok?'ok':'no');
   el.querySelector('.feedback').textContent=(ok?'صح! ':'مش صح. ')+ex.why;
   opts.onProgress&&opts.onProgress(answered,exercises.length);
   maybeDone();
   if(kbFocus){const boxes=[...root.querySelectorAll('.exercise')];
    const next=boxes.slice(boxes.indexOf(el)+1)
     .map(b=>b.querySelector('.opt:not(:disabled),.ex-input:not(:disabled)')).find(Boolean)
     ||boxes.map(b=>b.querySelector('.opt:not(:disabled),.ex-input:not(:disabled)')).find(Boolean);
    if(next)next.focus();else{const fb=el.querySelector('.feedback');
     fb.tabIndex=-1;fb.focus()}}};
  el.querySelectorAll('.opt').forEach((btn,bi)=>{if(opts.exam)btn.setAttribute('aria-pressed','false');
   btn.addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    const bs=[...el.querySelectorAll('.opt:not(:disabled)')],i=bs.indexOf(btn);if(i<0)return;
    e.preventDefault();bs[(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus()});
   btn.onclick=()=>{const j=(_exReg.get(+el.dataset.optid)||[])[bi];
   if(opts.exam){/* exam validity: no right/wrong feedback until submit; answer changeable */
    const first=results[+el.dataset.ex]===null;
    el.querySelectorAll('.opt').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});
    btn.classList.add('selected');btn.setAttribute('aria-pressed','true');results[+el.dataset.ex]=(j===ex.answer);
    if(first)answered++;opts.onProgress&&opts.onProgress(answered,exercises.length);return}
   btn.classList.add(j===ex.answer?'right':'wrong');
   const ord=_exReg.get(+el.dataset.optid)||[];el.querySelectorAll('.opt').forEach((x,bi)=>{if(ord[bi]===ex.answer)x.classList.add('right')});finish(j===ex.answer)}});
  const fold=v=>v.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[-']/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').replace(/^[.!?؟،,;:]+|[.!?؟،,;:]+$/g,'').trim();
  /* Games audit: an accidental empty check locked the question
     as wrong (dictation/exam input) — empty is not an answer. */
  const chk=el.querySelector('.ex-check');if(chk){chk.onclick=()=>{const inp=el.querySelector('.ex-input');
    if(!inp.value.trim()){inp.focus();return}
    finish(ex.accept.map(fold).includes(fold(inp.value)))};
   el.querySelector('.ex-input').addEventListener('keydown',e=>{if(e.key==='Enter')chk.click()})}});
 return{finishAll,results,answered:()=>answered}}
function generatedLessonExercises(lv,u){const v=u.vocab,ex=[];
 const mk=(q,options,answer,why,extra={})=>ex.push({q,options,answer,why,...extra});
 [0,3,6].forEach(i=>{const w=v[i],opts=optsFor(w.ar,v.map(x=>x.ar));
  mk(`ما معنى <span class="fr" lang="fr">${esc(w.fr)}</span>؟`,opts,opts.indexOf(w.ar),`«${w.fr}» معناها «${w.ar}».`)});
 [1,4].forEach(i=>{const w=v[i],opts=optsFor(w.fr,v.map(x=>x.fr));
  mk(`إزاي تقول «${esc(w.ar)}» بالفرنساوي؟`,opts,opts.indexOf(w.fr),`الإجابة: ${w.fr} ${w.ipa}.`)});
 const lw=v[2],lopts=optsFor(lw.fr,v.map(x=>x.fr));
 mk('اسمع واختر الكلمة اللي سمعتها:',lopts,lopts.indexOf(lw.fr),`الكلمة هي ${lw.fr} ومعناها ${lw.ar}.`,{audio:lw.audio,audioText:lw.base});
 (u.grammar.quiz||[]).slice(0,2).forEach(q=>mk(`<span class="fr" lang="fr">${esc(q.q)}</span>`,q.o,q.a,q.why));
 const gw=v.find(w=>w.gender==='مذكر'||w.gender==='مؤنث');
 if(gw)mk(`كلمة <span class="fr" lang="fr">${esc(gw.base)}</span> مذكر ولا مؤنث؟`,['مذكر','مؤنث'],gw.gender==='مؤنث'?1:0,`الصواب: ${gw.fr} (${gw.gender}).`);
 ex.push({type:'input',q:`اكتب بالفرنساوي كلمة معناها «${esc(v[5].ar)}» (من غير أداة التعريف):`,accept:[v[5].base,v[5].fr],why:`الإجابة: ${v[5].fr}.`});
 const dw=v[7],dopts=optsFor(dw.ar,v.map(x=>x.ar));
 mk(`في الحوار والقراءة، كلمة <span class="fr" lang="fr">${esc(dw.base)}</span> معناها إيه؟`,dopts,dopts.indexOf(dw.ar),`معناها «${dw.ar}».`);
 const tf=v[9],tfWrong=v.find(x=>x!==tf&&x.ar!==tf.ar);
 mk(`صح ولا غلط: كلمة <span class="fr" lang="fr">«${esc(tf.fr)}»</span> معناها «${esc(tfWrong.ar)}».`,['صح','غلط'],1,`غلط — «${tf.fr}» معناها «${tf.ar}»، و«${tfWrong.ar}» دي معنى «${tfWrong.fr}».`);
 return ex.slice(0,12)}
/* views */
const main=$('#main');
/* Next unit follows the learner's entry point: a placement result
   (or a study plan's declared current level, for manual plans with
   no placement) means lower levels are assumed mastered, so
   finishing B1-1 must continue to B1-2, not bounce back to A1-1. Levels below the
   placement are only offered once everything at/above it is done
   (so "all done" is never claimed while units remain). An explicit
   range (study plan) is searched first, then the same fallback. */
const SUB_CODES=LEVELS.flatMap(lv=>[1,2,3].map(n=>lv+'.'+n));
const parseSub=code=>{const m=/^(A1|A2|B1|B2|C1|C2)\.([123])$/.exec(code||'');
 return m?{lv:m[1],n:+m[2],code:m[0],from:(+m[2]-1)*4+1,to:+m[2]*4,
  idx:LEVELS.indexOf(m[1])*3+ +m[2]-1}:null};
/* Free start choice: the student may begin at ANY sub-level
   (A1.1..C2.3), never forced to A1.1. Choosing one only sets the
   entry point; every unit stays open and nothing is locked. */
function chooseStartSub(code){const st=parseSub(code);if(!st)return;
 state.startSub=st.code;state.placement=st.lv;state.placementAt=Date.now();save();
 toast(siteLang==='en'?'Your start point is now '+st.code+' — unit '+st.from+' of '+st.lv
  :'نقطة بدايتك بقت '+st.code+' — وحدة '+st.from+' في مستوى '+st.lv)}
function nextUnit(range){const findIn=lvs=>{for(const lv of lvs){const u=(D[lv]?.units||[]).find(u=>!state.done[lv+'-'+u.id]);if(u)return{lv,u}}return null};
 if(range&&range.length)return findIn(range)||nextUnit();
 const st=parseSub(state.startSub||(state.plan&&state.plan.startSub));
 if(st){const li=LEVELS.indexOf(st.lv);
  const first=(D[st.lv]?.units||[]).find(u=>u.id>=st.from&&!state.done[st.lv+'-'+u.id]);
  if(first)return{lv:st.lv,u:first};
  return findIn(LEVELS.slice(li+1))
   ||findIn(LEVELS.slice(0,li))
   ||(()=>{const u=(D[st.lv]?.units||[]).find(u=>!state.done[st.lv+'-'+u.id]);
     return u?{lv:st.lv,u}:null})()}
 const start=Math.max(0,LEVELS.indexOf(state.placement),LEVELS.indexOf(state.plan?.level));
 return findIn(LEVELS.slice(start))||findIn(LEVELS.slice(0,start))}
function addUnitToSrs(lv,u){let added=0,n=Object.keys(state.srs).length;
 /* identical fr+ar already carded from another unit (237 such
    repeats across the 72 units) must not become a second card:
    it double-reviewed forever and ate new-card allowance.
    Games/SRS audit: exact-text dedupe still carded 96 twins whose
    fr differed only by apostrophe/article (l'aéroport/l’aéroport,
    la/une dissertation) or ar only by ال/ة — same word, same
    meaning, double review. Key on normalised fr (no article) +
    normalised ar; a different meaning wording still cards. */
 const nk=(fr,ar)=>String(fr).toLowerCase().replace(/[’‘]/g,"'")
  .replace(/^(le |la |les |l'|un |une |des )/,'')+'|'+optNormAmb(ar);
 const have=new Set(Object.values(state.srs).map(c=>nk(c.fr,c.ar)));
 [...u.vocab,...deepWords(lv,u.id)].forEach(w=>{const k=lv+'-'+u.id+'-'+w.fr,fa=nk(w.fr,w.ar);
 if(!state.srs[k]&&!have.has(fa)&&n<12000){state.srs[k]={fr:w.fr,ar:w.ar,ipa:w.ipa,audio:w.audio,due:today(),step:0};have.add(fa);added++;n++}});
 /* lesson/test pages render before the deep file lands; passing the
    exercises in that window used to add only the core words and the
    deep words silently never entered SRS. Complete the add when the
    deep file arrives (unless progress was reset/imported meanwhile). */
 if(!lazyReady('deep'+lv)){const r=state.resetAt||0;
  loadLazy('deep'+lv).then(ok=>{if(ok&&(state.resetAt||0)===r&&addUnitToSrs(lv,u))save()})}
 return added}
function levelProgress(lv){const us=D[lv]?.units||[];if(!us.length)return 0;const d=us.filter(u=>state.done[lv+'-'+u.id]).length;return Math.round(d/us.length*100)}
/* Level design: premium course-card pattern (Coursera-style card grid +
   namethatui badge / segmented progress bar / accordion), adult not childish.
   One meaningful icon per level; vocab = 12 units × (15 core + 60 deep) = 900,
   verified against data/*.js + data/deep-*.js (deep files load lazily, so the
   count is fixed here instead of flickering 180 → 900 after preload). */
const LEVEL_META={
 A1:{icon:'sprout',dur:'حوالي <bdi dir="ltr">100</bdi> ساعة تراكمية · هدف <bdi dir="ltr">1,000</bdi> كلمة',desc:'عرّف بنفسك، اطلب في المقهى، واتعامل في مواقف يومية بسيطة بثقة.'},
 A2:{icon:'compass',dur:'<bdi dir="ltr">250</bdi> ساعة تراكمية · هدف <bdi dir="ltr">2,000</bdi> كلمة',desc:'سافر واحجز واحكِ عن يومك وخططك بجمل واضحة ومترابطة.'},
 B1:{icon:'users',dur:'<bdi dir="ltr">400</bdi> ساعة تراكمية · هدف <bdi dir="ltr">3,000</bdi> كلمة',desc:'اشتغل وعبّر عن رأيك واحكِ تجاربك من غير ما تقف كتير.'},
 B2:{icon:'feather',dur:'<bdi dir="ltr">600</bdi> ساعة تراكمية · هدف <bdi dir="ltr">5,000</bdi> كلمة',desc:'ناقش وحلّل واكتب مقالات منظمة بطلاقة قريبة من أهل اللغة.'},
 C1:{icon:'grad',dur:'<bdi dir="ltr">800</bdi> ساعة تراكمية · هدف <bdi dir="ltr">8,000</bdi> كلمة',desc:'عبّر بدقة أكاديمية ومهنية، وافهم النصوص الصعبة بعمق.'},
 C2:{icon:'crown',dur:'<bdi dir="ltr">1000–1200</bdi> ساعة تراكمية · هدف <bdi dir="ltr">10,000+</bdi> كلمة',desc:'إتقان أسلوبي كامل: دقة وبلاغة وفهم لكل ظلال المعنى.'}};
const LEVEL_VOCAB={A1:1050,A2:1166,B1:1083,B2:2090,C1:3731,C2:2288};
/* Stage 299: sub-levels — each CEFR level's 12 units grouped 4+4+4
   (A1.1 units 1-4, A1.2 units 5-8, A1.3 units 9-12, likewise every
   level). MF organisation inside the level, stated as such in the
   UI; the CEFR itself runs A1-C2. Each sub-level has its own exam
   (#/exams/<lv>/sub<n>, questions only from its 4 units). */
const subCode=(lv,id)=>lv+'.'+Math.ceil(id/4);
const subGroups=lv=>[0,1,2].map(i=>({n:i+1,code:lv+'.'+(i+1),from:i*4+1,to:i*4+4,units:D[lv].units.slice(i*4,i*4+4)}));
const subDone=(lv,g)=>g.units.filter(u=>state.done[lv+'-'+u.id]).length;
const subState=(lv,g,first,en)=>{const d=subDone(lv,g),cur=first&&subCode(lv,first.id)===g.code;
 return d===4?(en?'Completed':'مكتملة'):cur?(en?'You are here':'أنت هنا')
  :d?(en?d+' of 4 done':'خلصت '+d+' من 4'):(en?'Not started':'لم تبدأ بعد')};
function subHeadHTML(lv,g,color,first){const en=siteLang==='en',d=subDone(lv,g),
  cur=first&&subCode(lv,first.id)===g.code,sc=state.tests['sub-'+lv+'-'+g.n];
 return `<li class="sub-head${d===4?' is-done':cur?' is-current':''}" style="--c:${color}">
  <span class="sub-code" lang="fr">${g.code}</span>
  <span class="sub-head-main"><strong>${en?'Sub-level':'المرحلة الفرعية'} <bdi dir="ltr">${g.code}</bdi></strong>
  <small>${en?'Units':'الوحدات'} ${g.from}–${g.to} · ${d}/4 ${en?'done':'مكتملة'}${sc!=null?' · '+(en?'best exam ':'أحسن نتيجة امتحان ')+sc+'%':''}</small></span>
  <span class="sub-state">${d===4?icon('check')+' ':cur?icon('play')+' ':''}${subState(lv,g,first,en)}</span></li>`}
function subExamStepHTML(lv,g,color){const en=siteLang==='en',sc=state.tests['sub-'+lv+'-'+g.n];
 return `<li class="unit-step is-exam is-subexam" style="--c:${color}"><span class="unit-num" aria-hidden="true">${icon('grad')}</span>
  <div class="unit-body"><h3>${en?'Sub-level exam':'امتحان المرحلة الفرعية'} <bdi dir="ltr">${g.code}</bdi></h3>
  <p class="muted">${en?'A strong 60-question exam from units '+g.from+'–'+g.to+' only: listening, reading, vocabulary, grammar and mixed questions. Pass = 70% and no section under 20%.':'امتحان قوي 60 سؤال من الوحدات '+g.from+'–'+g.to+' بس: استماع وقراءة ومفردات وقواعد وأسئلة متنوعة. النجاح من 70% ومن غير قسم تحت 20%.'}</p>
  ${sc!=null?`<p class="unit-status">${en?'Best score':'أحسن نتيجة'}: ${sc}%</p>`:''}</div>
  <a class="btn small gold" href="#/exams/${lv}/sub${g.n}">${en?'Start exam':'ابدأ الامتحان'}</a></li>`}

function segProgressHTML(lv){const done=D[lv].units.filter(u=>state.done[lv+'-'+u.id]).length;
 return `<div class="lc-progress"><div class="seg-progress" role="progressbar" aria-label="تقدم مستوى ${lv}: ${done} من 12 وحدة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}">${D[lv].units.map(u=>`<i class="${state.done[lv+'-'+u.id]?'on':''}"></i>`).join('')}</div><span class="lc-pct">${levelProgress(lv)}%</span></div>`}
function levelCardHTML(lv,opts={}){const L=D[lv],m=LEVEL_META[lv],pc=levelProgress(lv),en=siteLang==='en';
 const st0=parseSub(state.startSub);
 const first=L.units.find(u=>!state.done[lv+'-'+u.id]&&(!st0||st0.lv!==lv||u.id>=st0.from))
  ||L.units.find(u=>!state.done[lv+'-'+u.id]);
 return `<article class="level-card" style="--c:${L.color}">
  <div class="lc-head"><span class="lc-icon" aria-hidden="true">${icon(m.icon)}</span>
   <div class="lc-titles"><h3><span class="lc-code" lang="fr">${lv}</span> ${L.nameAr}</h3>
   <p class="lc-fr fr" lang="fr">${esc(L.nameFr)}</p></div></div>
  <p class="lc-desc">${m.desc}</p>
  <ul class="lc-meta">
   <li>${icon('clock')}<span>${m.dur}</span></li>
   <li>${icon('layers')}<span>3 ${en?'sub-levels':'مراحل فرعية'} <bdi dir="ltr">${lv}.1–${lv}.3</bdi> · 12 ${en?'units in order':'وحدة بالترتيب'}</span></li>
   <li>${icon('book')}<span>${LEVEL_VOCAB[lv]} مدخل كلمة بصوتها في المستوى · الهدف التراكمي ${LEVEL_SPEC[lv].cumWords.toLocaleString('en-US')} كلمة</span></li>
  </ul>
  ${segProgressHTML(lv)}
  ${opts.units?`<details class="lc-units"><summary>${icon('layers')} وحدات المستوى بالترتيب</summary>
   <div class="lc-subs">${subGroups(lv).map(g=>`<div class="lc-sub"><p class="lc-sub-head"><span class="sub-code" lang="fr">${g.code}</span><span>${en?'Units':'الوحدات'} ${g.from}–${g.to}</span><span class="lc-sub-prog">${subDone(lv,g)}/4</span></p><ol class="level-units" start="${g.from}">${g.units.map(u=>`<li class="${state.done[lv+'-'+u.id]?'is-done':''}"><a href="#/lesson/${lv}/${u.id}">${esc(u.titleAr)}</a>${state.done[lv+'-'+u.id]?icon('check','done-check'):''}</li>`).join('')}</ol><p class="lc-sub-exam"><a href="#/exams/${lv}/sub${g.n}">${icon('grad')} ${en?'Sub-level exam':'امتحان المرحلة الفرعية'} <bdi dir="ltr">${g.code}</bdi>${state.tests['sub-'+lv+'-'+g.n]!=null?' · '+state.tests['sub-'+lv+'-'+g.n]+'%':''}</a></p></div>`).join('')}</div></details>`:''}
  <div class="lc-actions">
   <a class="btn gold" href="#/level/${lv}">${en?'Enter '+lv+' and choose your sub-level':'ادخل '+lv+' واختر مرحلتك الفرعية'}</a>
  </div>
 </article>`}
function viewLevels(){const nxt=nextUnit();
 main.innerHTML=`<h2 class="title">${icon('layers','section-icon')} المستويات من A1 إلى C2</h2>
 <div class="card roadmap-card"><h3>خريطة الطريق — ابدأ من هنا وامشِ بالترتيب</h3>
 <ol class="roadmap">
  <li><b>١</b><div><strong>حدّد نقطة بدايتك بحرية:</strong> مش لازم تبدأ من A1.1. اختر أي مرحلة فرعية من A1.1 لحد C2.3 وابدأ منها على طول، أو اعمل <a href="#/placement">اختبار المستوى</a> لو مش عارف مستواك. كل مرحلة فرعية 4 وحدات، والتلات مراحل مع بعض = المستوى الكامل 12 وحدة، من غير ما يتنقص من المحتوى حاجة.
  <div class="filter-pills" role="group" aria-label="اختر مرحلة البداية">${SUB_CODES.map(c=>`<button type="button" class="btn small ${state.startSub===c?'gold':'ghost'}" data-start-sub="${c}" aria-pressed="${state.startSub===c}">${c}</button>`).join('')}</div>
  ${state.startSub?`<p class="muted">نقطة بدايتك الحالية: <strong>${state.startSub}</strong> — تقدر تغيّرها في أي وقت، وكل الوحدات مفتوحة.</p>`:''}</div></li>
  <li><b>٢</b><div><strong>امشِ وحدة وحدة بالترتيب</strong> جوه كل مستوى (1 ← 12)، ومتقفزش لوحدة بعدها قبل ما تخلّص اللي قبلها — كل وحدة مبنية على اللي قبلها.</div></li>
  <li><b>٣</b><div><strong>بعد كل درس:</strong> حلّ التمارين واختبار الوحدة، وكلمات الوحدة هتدخل <a href="#/review">المراجعة الذكية</a> لوحدها عشان متنساهاش.</div></li>
  <li><b>٤</b><div><strong>في نهاية كل مستوى</strong> اعمل امتحان المستوى (على نمط DELF/DALF)، ولو جبت 70% على الأقل ومن غير قسم تحت 20% اطلع للمستوى اللي بعده: A1 ← A2 ← B1 ← B2 ← C1 ← C2.</div></li>
 </ol>
 ${nxt?`<p><a class="btn gold" href="#/lesson/${nxt.lv}/${nxt.u.id}">${Object.keys(state.done).length?'كمّل من حيث وقفت':'ابدأ أول درس'}: ${subCode(nxt.lv,nxt.u.id)} · وحدة ${nxt.u.id} — ${esc(nxt.u.titleAr)}</a></p>`
      :`<p><strong>خلّصت كل الوحدات!</strong> راجع من <a href="#/review">المراجعة الذكية</a> أو أعد امتحانات المستويات.</p>`}
 </div>
 <div class="level-grid">
 ${LEVELS.map(lv=>levelCardHTML(lv,{units:true})).join('')}</div>`;
 main.querySelectorAll('[data-start-sub]').forEach(b=>b.onclick=()=>{
  chooseStartSub(b.dataset.startSub);viewLevels()})}
function viewLevel(lv){const L=D[lv];if(!L)return view404();
 const st0=parseSub(state.startSub);
 const first=L.units.find(u=>!state.done[lv+'-'+u.id]&&(!st0||st0.lv!==lv||u.id>=st0.from))
  ||L.units.find(u=>!state.done[lv+'-'+u.id]);
 const m=LEVEL_META[lv],pc=levelProgress(lv),doneN=L.units.filter(u=>state.done[lv+'-'+u.id]).length,en=siteLang==='en';
 main.innerHTML=`<section class="level-hero" style="--c:${L.color}">
  <div class="lh-head"><span class="lc-icon lh-icon" aria-hidden="true">${icon(m.icon)}</span>
   <div class="lc-titles"><h2 class="lh-title"><span class="lc-code" lang="fr">${lv}</span> ${L.nameAr}</h2>
   <p class="lc-fr fr" lang="fr">${esc(L.nameFr)}</p></div></div>
  <p class="lh-desc">${m.desc}</p>
  <ul class="lc-meta lh-meta">
   <li>${icon('clock')}<span>${LEVEL_HOURS[lv]}</span></li>
   <li>${icon('layers')}<span>3 ${en?'sub-levels':'مراحل فرعية'} <bdi dir="ltr">${lv}.1–${lv}.3</bdi> · 12 ${en?'units in order':'وحدة بالترتيب'}</span></li>
   <li>${icon('book')}<span>${LEVEL_VOCAB[lv]} مدخل كلمة بصوتها</span></li>
   <li>${icon('grad')}<span>امتحان نهاية المستوى على نمط ${lv[0]==='C'?'DALF':'DELF'}</span></li>
  </ul>
  ${segProgressHTML(lv)}
  <p class="lh-progress-note">تقدمك ${pc}% — خلّصت ${doneN} من 12 وحدة</p>
  <div class="lc-actions">
   <button type="button" class="btn gold" data-choose-sub>${en?'Choose your sub-level':'اختر مرحلتك الفرعية'}</button>
   <a class="btn glass" href="#/levels">${en?'All levels':'كل المستويات'}</a>
  </div>
 </section>
 <div class="card roadmap-card" id="subChoose"><h3>${en?'Choose your sub-level':'اختر مرحلتك الفرعية'}</h3>
 <div class="sub-strip" role="list" aria-label="${en?'Sub-levels of this level':'المراحل الفرعية للمستوى'}">
 ${subGroups(lv).map(g=>{const d=subDone(lv,g),cur=first&&subCode(lv,first.id)===g.code;
  return `<div class="sub-card${d===4?' is-done':cur?' is-current':''}" role="listitem" style="--c:${L.color}">
  <span class="sub-code" lang="fr">${g.code}</span>
  <span class="sub-range">${en?'Units':'الوحدات'} ${g.from}–${g.to}</span>
  <span class="sub-bar" role="progressbar" aria-label="${g.code}: ${d}/4" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${d}"><i style="width:${d*25}%"></i></span>
  <span class="sub-state">${subState(lv,g,first,en)}</span>
  <a class="sub-exam-link" href="#/exams/${lv}/sub${g.n}">${icon('grad')} ${en?'Exam':'امتحان'} <bdi dir="ltr">${g.code}</bdi>${state.tests['sub-'+lv+'-'+g.n]!=null?' · '+state.tests['sub-'+lv+'-'+g.n]+'%':''}</a>
  <button type="button" class="btn small ${state.startSub===g.code?'gold':'ghost'}" data-start-sub="${g.code}">${state.startSub===g.code?(en?'Your start point':'نقطة بدايتك'):(en?'Start from here':'ابدأ من هنا')}</button></div>`}).join('')}
 </div>
 <p class="muted sub-note">${en?'MF organises each CEFR level into three sub-levels of four units ('+lv+'.1, '+lv+'.2, '+lv+'.3), each ending with its own exam, so progress is easier to follow. The CEFR itself runs from A1 to C2.':'تقسيم <bdi dir="ltr">'+lv+'.1 · '+lv+'.2 · '+lv+'.3</bdi> تنظيم من MF داخل المستوى عشان تتابع تقدمك خطوة خطوة، وكل مرحلة فرعية 4 وحدات وفي آخرها امتحانها. إطار CEFR الأوروبي نفسه مستوياته من A1 إلى C2.'}</p>
 </div>
 <div class="card roadmap-card"><h3>طريقك في المستوى ده</h3>
 <p>امشِ على الوحدات <strong>بالترتيب من 1 لحد 12</strong>، ومتدخلش وحدة جديدة قبل ما تخلّص تمارين واختبار اللي قبلها — كل وحدة بتستخدم كلمات وقواعد اللي قبلها.
 ${first?`نقطة بدايتك دلوقتي: <strong>وحدة ${first.id} — ${esc(first.titleAr)}</strong>.`:'خلّصت وحدات المستوى كله، اعمل امتحان المستوى تحت.'}</p>

 <p class="muted">مدة المستوى الواقعية (تقديرات مدارس اللغة الفرنسية؛ إطار CECRL بيوصف «أقدر أعمل إيه» ومش بيحدد ساعات): <strong>${LEVEL_HOURS[lv]}</strong> — امشِ وحدة وحدة ومتستعجلش، المستوى الحقيقي بيتبني بالتكرار والمراجعة.</p>
 <p><strong>وصف CEFR ${lv} — فهم / إنتاج / تفاعل / وساطة:</strong> ${{A1:'أفهم عبارات مألوفة ببطء، أقدّم نفسي وأسأل وأجاوب ببساطة، وأنقل معلومة بسيطة لغيري',A2:'أفهم جملًا عن العيلة والشغل والشراء، أتعامل في مهام يومية بسيطة، وألخّص معلومة قصيرة',B1:'أفهم النقط الأساسية في كلام واضح مألوف، أسافر وأكتب نصًا مترابطًا وأقول رأيي بسبب، وأنقل فكرة نص لزميل',B2:'أفهم نصوصًا معقدة وأتفاعل بطلاقة مع ناطقين، أدافع عن وجهة نظري بحجج، وأقارن مواقف من مصادر',C1:'أفهم نصوصًا طويلة صعبة ومعاني ضمنية، أعبّر بمرونة أكاديميًا ومهنيًا، وأركّب synthèse من مصادر',C2:'أفهم تقريبًا كل ما أسمعه وأقرأه، أعبّر بدقة عن فروق المعنى الدقيقة، وأعيد صياغة حجج معقدة بأمانة'}[lv]}.</p>
 <p><strong>موضوعات المستوى:</strong> ${LEVEL_SPEC[lv].topics}.</p>
 <p><strong>قواعد المستوى:</strong> ${LEVEL_SPEC[lv].grammar}.</p>
 <p class="muted">كل وحدة فيها: هدف «أقدر أعمل كذا»، مفردات، قاعدة، نطق، استماع، قراءة، محادثة، كتابة، تمارين بتصحيح، تحدي إنتاج (3 مهام: كتابة موجهة وتحويل جملة وتحدث)، وخطوة وساطة تنقل فيها معنى النص لغيرك، ومراجعة بالتكرار المتباعد. وفي نهاية المستوى امتحان على نمط ${lv[0]==='C'?'DALF':'DELF'} للمهارات الأربع — <strong>بوابة الانتقال في MF: 70% على الأقل</strong> قبل ما نرشّح لك المستوى اللي بعده.</p>
 ${(()=>{const i=LEVELS.indexOf(lv);if(!i)return'';const prev=LEVELS[i-1],sc=state.tests['exam-'+prev],gate=state.gates&&state.gates[prev];
   return sc==null?`<p class="feedback">تنبيه ترتيب: لسه ما عملتش امتحان ${prev}. الأفضل تخلّصه وتجيب 70% على الأقل من غير مهارة تحت 20% قبل ما تبدأ ${lv} بجد — بس تقدر تتصفح الوحدات عادي.</p>`
   :gate===true||(gate==null&&sc>=70)?`<p class="feedback ok">عدّيت بوابة ${prev} (70% على الأقل ومن غير مهارة تحت 20%) — أحسن نتيجة ${sc}%. كمّل في ${lv} بثقة.</p>`
   :`<p class="feedback no">لسه ما عدّيتش بوابة ${prev}: أحسن نتيجة ${sc}%، والبوابة محتاجة 70% على الأقل ومن غير أي مهارة تحت 20%. راجع ${prev} وأعد الامتحان قبل ما تكمل في ${lv}، عشان ما تبنيش على أساس ناقص.</p>`})()}
 </div>
 <ol class="unit-path">
 ${L.units.map(u=>{const done=state.done[lv+'-'+u.id];const isNext=first&&u.id===first.id;
  const g=subGroups(lv)[Math.ceil(u.id/4)-1];
  const head=(u.id-1)%4===0?subHeadHTML(lv,g,L.color,first):'';
  const tail=u.id%4===0?subExamStepHTML(lv,g,L.color):'';
  return head+`<li class="unit-step${done?' is-done':''}${isNext?' is-next':''}" style="--c:${L.color}">
   <span class="unit-num" aria-hidden="true">${done?icon('check'):u.id}</span>
   <div class="unit-body"><h3><a href="#/lesson/${lv}/${u.id}">وحدة ${u.id}: ${esc(u.titleAr)}</a></h3>
   <p class="muted">القاعدة: ${escAr(u.grammar.titleAr)} · حوالي ${{A1:88,A2:97,B1:90,B2:174,C1:311,C2:191}[lv]} مدخل كلمة بصوتها وبجملها · حوار وقراءة وكتابة وتمارين وتحدي إنتاج (3 مهام)</p>
   <p class="unit-status"><span class="status-pill ${done?'is-done':isNext?'is-next':''}">${done?icon('check')+` مكتملة — نتيجتك ${done}%`:isNext?icon('play')+' ابدأ من هنا':'بعد ما تخلّص اللي قبلها'}</span></p></div>
   <a class="btn small ${isNext?'gold':'ghost'}" href="#/lesson/${lv}/${u.id}">${done?'راجع الدرس':isNext?'ابدأ الدرس':'افتح الدرس'}</a>
  </li>`+tail}).join('')}
 <li class="unit-step is-exam" style="--c:${L.color}"><span class="unit-num" aria-hidden="true">${icon('grad')}</span>
  <div class="unit-body"><h3>امتحان نهاية مستوى ${lv}</h3>
  <p class="muted">على نمط ${lv[0]==='C'?'DALF':'DELF'} — اعمله بعد ما تخلّص الوحدة 12.</p>
  ${state.tests['exam-'+lv]!=null?`<p class="unit-status">أحسن نتيجة: ${state.tests['exam-'+lv]}%${state.gates&&state.gates[lv]?' · عدّيت البوابة':''}</p>`:''}</div>
  <a class="btn small gold" href="#/exam/${lv}">ابدأ الامتحان</a></li>
 </ol>
 ${(state.certificates||{})[lv]?`<section class="card">${certificateHTML(lv,state.certificates[lv].pct)}</section>`:''}
 <section class="block"><h3 class="title">${icon('target','section-icon')} تدريب ومكتبة مستوى ${lv}</h3>
 <div class="tools bento-grid">
  <a class="tool" href="#/foundation/${lv}"><span class="tool-icon">${icon('blocks')}</span><h3>${lv==='A1'?'البداية الصح + إكمال قواعد':'إكمال قواعد ومحادثة'} ${lv}</h3><p>${lv==='A1'?'الحروف والأرقام والتحية والتعارف والأسرة، وقواعد A1 الناقصة و5 قواعد إكمال إضافية ومحادثة أول لقاء — ابدأ من هنا قبل الوحدة 1.':'القواعد اللي كانت ناقصة في المستوى ده و5 قواعد إكمال إضافية بشرح وأمثلة بصوتها واختبارات، ومحادثة موقف كاملة بصوتين.'}</p><span class="text-link">افتح الإكمال ←</span></a>
  <a class="tool" href="#/practice/${lv}"><span class="tool-icon">${icon('target')}</span><h3>تدريب مكثف ${lv}</h3><p>60 تدريب قواعد ومفردات و9 مهام كتابة بنماذج و9 مهام تحدث بعبارات بصوتها المولّد.</p><span class="text-link">ابدأ التدريب ←</span></a>
  <a class="tool" href="#/exams/${lv}"><span class="tool-icon">${icon('grad')}</span><h3>امتحانات أقسام ${lv}</h3><p>امتحان مستقل للمفردات والقواعد والاستماع والقراءة والتصريف والنطق، وشامل مصغر — أسئلة متغيرة بالسحب العشوائي ونتيجة محفوظة لكل قسم.</p><span class="text-link">افتح الامتحانات ←</span></a>
  <a class="tool" href="#/library/${lv}"><span class="tool-icon">${icon('book')}</span><h3>رف مكتبة ${lv}</h3><p>قصص ومحادثات ونصوص قراءة على مستواك، مترجمة وبصوت مولّد وأسئلة فهم.</p><span class="text-link">ادخل الرف ←</span></a>
 </div></section>
 <section class="block"><h3 class="title">${icon('globe','section-icon')} تعبيرات وثقافة — مستوى ${lv}</h3>
 <p class="muted">32 تعبيرًا اصطلاحيًا و16 تعبير عامية وسجلات كلام و8 ملاحظات ثقافية عن فرنسا والعالم الناطق بالفرنساوي، كلها بصوتها المولّد وعلى قد مستواك.</p>
 <p><a class="btn" href="#/culture/${lv}">افتح تعبيرات وثقافة ${lv}</a></p></section>`;
 const cs=main.querySelector('[data-choose-sub]');
 if(cs)cs.onclick=()=>{const t=document.getElementById('subChoose');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})};
 main.querySelectorAll('[data-start-sub]').forEach(b=>b.onclick=()=>{
  chooseStartSub(b.dataset.startSub);viewLevel(lv)});
 wireCertificate(main)}
function extraSectionHTML(lv,u){
 const raw=(window.MF_EXTRA||{})[lv+'-'+u.id];
 if(!raw)return'';
 const phrases=Array.isArray(raw)?raw:(raw.phrases||raw.items||[]);
 const tip=Array.isArray(raw)?'':(raw.tip||raw.tipAr||raw.note||'');
 const rows=(Array.isArray(phrases)?phrases:[]).map(ph=>{
  /* data/extra.js phrases are [fr,ar] pairs (all 72 units) — the
     object-only read below dropped every phrase, leaving only the
     tip in step-extra. */
  const fr=typeof ph==='string'?ph:Array.isArray(ph)?(ph[0]||''):(ph.fr||ph.text||ph.phrase||'');
  const ar=typeof ph==='string'?'':Array.isArray(ph)?(ph[1]||''):(ph.ar||ph.meaning||ph.translation||'');
  if(!fr)return'';
  return `<li class="extra-phrase"><div><span class="fr" lang="fr"><strong>${esc(fr)}</strong></span>
   ${ar?`<br><span class="muted">${esc(ar)}</span>`:''}</div>${speakBtn(fr,ph&&typeof ph==='object'&&!Array.isArray(ph)?(ph.audio||''):'')}</li>`}).join('');
 if(!rows&&!tip)return'';
 return `${rows?`<p class="muted">عبارات جاهزة من موضوع الوحدة — اسمعها وكررها بصوت عالي لحد ما تبقى طبيعية على لسانك.</p>
 <ul class="extra-list">${rows}</ul>`:''}
 ${tip?`<div class="tip-box"><strong>نصيحة:</strong> ${esc(typeof tip==='string'?tip:(tip.ar||tip.text||''))}</div>`:''}`}

/* ===== Stage 19: writing practice saved locally + self-check checklist ===== */
const WRITING_CHECKS=['استخدمت 5 كلمات على الأقل من الوحدة','راجعت الاتفاق (مذكر/مؤنث وجمع)','راجعت تصريف الأفعال مع كل فاعل','استخدمت روابط بين الجمل (et, mais, parce que…)','كل جملة بتبدأ بحرف كبير وبتنتهي بنقطة','قرأت اللي كتبته بصوت عالي وصلحت اللي وقفت عنده'];
function wireWritingBox(key,taSel,countSel,savedSel,checksSel,items,opts){
 const ta=$(taSel);if(!ta)return;
 const saved=state.writing[key]||{text:'',checks:[]};
 if(ta.value!==saved.text&&saved.text)ta.value=saved.text;
 const count=()=>{const t=ta.value.trim(),n=t?t.split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length:0;
  const el=$(countSel);if(el)el.textContent=n+' كلمة';return n};
 /* Audit: XP was only checked on checkbox toggle, so ticking every
    box before reaching the word minimum (opts.min, lesson 5) and
    then writing past it never paid until a box was re-toggled.
    xpCheck now also runs on text input; xpDone prevents double-pay,
    and the length guard stops a stale shorter checks array (older
    checklist) paying before every current box is ticked. */
 const xpCheck=()=>{const cur=state.writing[key],n=count();
  if(cur?.checks?.length>=items.length&&cur.checks.every(Boolean)
   &&!cur.xpDone&&n>=(opts?.min||5))
   {cur.xpDone=true;save();addXP(10,'لإكمال تقييم الكتابة الذاتي')}};
 const persist=()=>{state.writing[key]={text:ta.value.slice(0,8000),
   checks:(state.writing[key]?.checks||saved.checks||[]),
   /* round-18: dropping xpDone here let blur+recheck refarm the +10 */
   xpDone:!!(state.writing[key]?.xpDone||saved.xpDone),
   updated:new Date().toISOString()};save();
  const el=$(savedSel);if(el)el.textContent='محفوظ على جهازك ✓'};
 if(opts&&opts.correct&&!ta.dataset.corrWired){ta.dataset.corrWired='1';
  const wrap=document.createElement('div');wrap.className='write-correct';
  wrap.innerHTML='<p><button type="button" class="btn small gold">صحّح كتابتي</button> <span class="muted" style="font-size:.72rem;opacity:.65">عبر <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a></span></p><div class="write-correct-out" role="status"></div>';
  ta.insertAdjacentElement('afterend',wrap);
  wrap.querySelector('button').onclick=async()=>{
   const btn=wrap.querySelector('button');
   btn.disabled=true;btn.textContent='بيصحح…';
   if(!window.MF209)await loadLazy('conv209');
   const out=wrap.querySelector('.write-correct-out');
   if(!window.MF209){btn.disabled=false;btn.textContent='صحّح كتابتي';out.innerHTML='<div class="tip-box">المصحح ما اتحمّلش — اتأكد من النت وجرب تاني.</div>';return}
   const srcAtStart=ta.value; /* stage296: never overwrite edits made during/after analysis */
   const r=MF209.analyzeWritingOnline?await MF209.analyzeWritingOnline(srcAtStart):MF209.analyzeWriting(srcAtStart);
   btn.disabled=false;btn.textContent='صحّح كتابتي';
   out.innerHTML=`<div class="tip-box"><strong>تقدير تدريبي: ${r.score}/100</strong> · ${r.stats.words} كلمة · ${r.stats.sentences} جملة · ${r.stats.connectors} رابط
   ${r.notice?'<p>⚠️ '+esc(r.notice)+'</p>':''}
   ${r.issues.length?'<ul>'+r.issues.map(i=>`<li>${i.type==='fix'?'✏️':i.type==='warn'?'⚠️':'💡'} ${esc(i.msg)}</li>`).join('')+'</ul>':'<p>مافيش أخطاء واضحة من اللي بنراجعها — راجع المعنى والاتفاق بنفسك برضه.</p>'}
   ${r.fixed!==ta.value?'<p><button type="button" class="btn small" data-apply-fix>طبّق التصحيحات الآمنة</button></p><p class="fr" lang="fr">'+esc(r.fixed)+'</p>':''}</div>`;
   const ap=out.querySelector('[data-apply-fix]');
   if(ap)ap.onclick=()=>{if(ta.value!==srcAtStart){toast('غيّرت النص — صحّح تاني عشان تعديلك ما يضيعش');return}ta.value=r.fixed;ta.dispatchEvent(new Event('input',{bubbles:true}));toast('اتطبقت التصحيحات الآمنة — راجعها قبل ما تكمل')}}}
 let debounce;ta.addEventListener('input',()=>{xpCheck();
  const el=$(savedSel);if(el)el.textContent='بيتحفظ…';
  clearTimeout(debounce);debounce=setTimeout(persist,500)});
 ta.addEventListener('blur',persist);
 count();
 const box=$(checksSel);
 if(box){const checks=(state.writing[key]?.checks||saved.checks||[]);
  box.innerHTML=`<p><strong>قائمة التقييم الذاتي</strong> <span class="muted" id="${checksSel.slice(1)}Score"></span></p>`+
   items.map((label,i)=>`<label class="check-item"><input type="checkbox" data-check="${i}" ${checks[i]?'checked':''}> ${esc(label)}</label>`).join('');
  const score=()=>{const done=box.querySelectorAll('input:checked').length;
   const el=document.getElementById(checksSel.slice(1)+'Score');
   if(el)el.textContent=`— عملت ${done} من ${items.length}`};
  box.querySelectorAll('input[type="checkbox"]').forEach(cb=>cb.onchange=()=>{
   const cur=state.writing[key]||{};
   cur.checks=items.map((_,i)=>!!box.querySelector(`input[data-check="${i}"]`).checked);
   cur.text=ta.value.slice(0,8000);cur.updated=new Date().toISOString();
   state.writing[key]=cur;save();score();xpCheck()});
  score()}}
/* Stage 209 bridge to lazy data/conv209.js (writing correction +
   conversation training) — keeps app.min within budget. */
window.MF209H={esc,icon,speakBtn,speakBtnSeq,toast,addXP,shuffle,$,getMain:()=>main};
function viewConversation(id){
 if(window.MF209)return MF209.viewConversation(id);
 main.innerHTML=SKEL('بنجهّز تدريب المحادثة…');
 loadLazy('conv209').then(ok=>{if(!location.hash.startsWith('#/conversation'))return;
  if(ok&&window.MF209){MF209.viewConversation(id);const h=main.querySelector('h2.title');if(h&&!main.querySelector('h1')){const n=document.createElement('h1');n.className=h.className;n.innerHTML=h.innerHTML;h.replaceWith(n);main.querySelectorAll('.tool h3').forEach(c=>{const m=document.createElement('h2');m.innerHTML=c.innerHTML;c.replaceWith(m)})}}else main.innerHTML=LOAD_FAIL})}
/* Stage 84: production challenge (216 tasks) logic lives in lazy
   data/tasks84.js (MF84F), like exam78, to keep app.min in budget. */
window.MF84={esc,icon,speakBtn,save,addXP,toast,$$,getState:()=>state};
const tasks84HTML=(lv,u,deep)=>window.MF84F?MF84F.html(lv,u,deep):'';
const canDoHTML=(lv,u)=>window.MF84F&&MF84F.canDo?MF84F.canDo(lv,u):'';
const mediationHTML=(lv,u)=>window.MF84F&&MF84F.mediation?MF84F.mediation(lv,u):'';
const wireTasks84=(lv,u)=>{if(window.MF84F){MF84F.wire(lv,u);if(MF84F.wireMediation)MF84F.wireMediation(lv,u)}};
function viewLesson(lv,id,stepId){const L=D[lv],u=L?.units.find(x=>x.id===+id);
 /* canonical unit id only: 01 / 1.0 / 1e1 used to open a unit under a
    non-canonical hash (breadcrumbs/title showed the raw segment) */
 if(!u||String(id)!==String(u.id))return view404();
 const deep0=deepUnit(lv,u.id);const hasDeep=!!(deep0&&deep0.dialogue&&deep0.dialogue.length&&deep0.reading);const isSample=lv==='A1'&&u.id===1;
 /* Base dialogue/reading are template content, hidden when the deep
    dialogue/reading exist (stage 161) — but before the deep file
    lands hasDeep is false, so both rows showed, then vanished on
    the lazy re-render (and opening one kicked the learner to 404
    when its step disappeared). Show them only once deep is known
    absent (loaded, or its load failed), or for the sample lesson. */
 const showBase=isSample||(!hasDeep&&(lazyReady('deep'+lv)||(window._mfDeepFailed||{})[lv]));
 const ex=lessonExercises(lv,u);
 const extraHTML=extraSectionHTML(lv,u);
 const g=u.grammar;
 const formParts=String(g.form||'').split(/\s+·\s+/).filter(Boolean);
 const steps=[];
 steps.push(['هدف الدرس','target','step-goal',
  `${canDoHTML(lv,u)}<p>${escAr(u.objective)}</p>${u.explain?`<p class="muted">${esc(u.explain)}</p>`:''}
   <p class="muted">اختار قسم وادخله، وخلّصه وبعدين روح للي بعده.</p>`]);
 steps.push(['المفردات الأساسية (15 كلمة)','book','step-vocab',
  `<p class="muted">اسمع كل كلمة وكررها، وخد بالك من نوعها (مذكر/مؤنث) والمثال اللي جت فيه.</p>
   <div class="vocab-list">
   ${u.vocab.map(w=>`<article class="vocab-card"><div class="vocab-head"><span class="vocab-word fr" lang="fr">${esc(frOf(w))}</span><span class="gender ${(w.gender||'').includes('مؤنث')?'f':'m'}">${esc(genderOf(w))}</span><span class="vocab-ipa fr" lang="fr" title="النطق الصوتي${w.base&&w.base.includes(' ')&&!(w.ipa||'').includes(' ')?' للكلمة الأولى بس':''}">${esc(ipaOf(w))}</span></div>
   <p class="vocab-ar">${esc(w.ar)}</p><p class="vocab-ex fr" lang="fr">${esc(w.ex)}</p><p class="vocab-exar muted">${esc(w.exAr)}</p>
   <div class="vocab-audio"><span class="va-label">الكلمة</span>${speakBtn(w.base,w.audio)}<span class="va-label">الجملة</span>${speakBtn(w.ex)}</div></article>`).join('')}
   </div><p><button class="btn small" id="addSrs">${icon('plus')} ضيف كلمات الوحدة للمراجعة الذكية</button></p>`]);
 steps.push([`القاعدة: ${escAr(g.titleAr)}`,'blocks','step-grammar',
  `<p class="grammar-fr fr" lang="fr">${esc(g.title)}</p>
   <div class="grammar-part"><h3>١ · إمتى تستخدمها؟</h3><p>${escAr(g.when)}</p></div>
   <div class="grammar-part"><h3>٢ · التركيب</h3>
   ${formParts.length>1?`<ul class="grammar-form">${formParts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`
                        :`<p class="grammar-form">${esc(g.form)}</p>`}</div>
   <div class="grammar-part"><h3>٣ · أمثلة</h3>
   ${g.examples.map(e=>`<p class="grammar-ex"><span class="fr" lang="fr">${esc(e.t)}</span> ${speakBtn(e.t)}<br><span class="muted">${esc(e.ar)}</span></p>`).join('')}</div>
   ${(g.mistakes||[]).length?`<div class="grammar-part"><h3>٤ · أخطاء شائعة عند العرب</h3>
   ${g.mistakes.map(m=>`<p class="mistake">${icon('alert')} <span class="fr" lang="fr"><s>${esc(m.w)}</s> → <strong>${esc(m.r)}</strong></span><br><span class="muted">${esc(m.why)}</span></p>`).join('')}</div>`:''}`]);
 if(showBase)steps.push(['الحوار والاستماع والتحدث','message','step-dialogue',
  `<p class="muted">اسمع الحوار كله الأول من غير ما تقرأ، وبعدين اسمع كل سطر لوحده وكرره.</p>
   <p class="dialogue-controls"><button class="btn small" id="listenAll">${icon('play')} شغّل الحوار كله</button>
   <button class="btn small ghost" id="listenSlow">${icon('gauge')} ببطء</button>
   <button class="btn small ghost" id="listenStop">${icon('stop')} إيقاف</button></p>
   <div class="dialogue">
   ${u.dialogue.map((d,i)=>`<div class="bubble ${i%2?'alt':''}"><span class="fr" lang="fr">${esc(d.fr)}</span> ${speakBtn(d.fr,dialogueAudio(lv,u.id,i+1))}<br><span class="muted">${esc(d.ar)}</span></div>`).join('')}
   </div>
   <div class="speak-box"><h3>${icon('mic','section-icon')} تحدث</h3>
   <p>قول الجملة دي بصوت عالي وسجّل نفسك وقارنها بالأصل:</p>
   <p class="fr" lang="fr"><strong>${esc(u.dialogue[1].fr)}</strong></p>
   <a class="btn small" href="#/pronunciation/${lv}">افتح مدرب النطق</a></div>`]);
 steps.push(['تدريب النطق على الدرس','mic','step-pron',lessonPronHTML(lv,u)]);
 if(showBase)steps.push(['القراءة','read' in ICON_PATHS?'read':'book','step-reading',
  `<p class="fr reading-text" lang="fr">${esc(u.reading.fr)}</p>${speakBtn(u.reading.fr)}
   <details><summary>الترجمة بالعربي</summary><p>${esc(u.reading.ar)}</p></details>`]);
 steps.push(['الكتابة','pen','step-writing',
  `<p>${esc(u.writing.prompt)}</p>
   <textarea id="writeBox" rows="5" maxlength="8000" aria-label="اكتب إجابتك" placeholder="Écris ici…"></textarea>
   <p class="muted"><span id="wordCount">0 كلمة</span> · <span id="writeSaved">بيتحفظ لوحده على جهازك وانت بتكتب، ويرجعلك لما تفتح الدرس تاني</span></p>
   <div class="check-list" id="writeChecks"></div>
   <details><summary>نموذج إجابة للمقارنة</summary><p class="fr" lang="fr">${esc(u.writing.model)}</p></details>`]);
 steps.push([`التمارين (${ex.length})`,'file','step-exercises',
  `<p class="muted">جاوب على كل التمارين، ولو جبت 70% أو أكتر الوحدة هتتسجل مكتملة وكلماتها هتدخل المراجعة الذكية لوحدها.</p>
   <div id="exBox">${ex.map(exerciseHTML).join('')}</div><div id="lessonResult"></div>`]);
 const deep=deep0;
 if(deep){
  const dw=deepWords(lv,u.id);
  steps.push([`مفردات موسّعة (${dw.length} كلمة)`,'book','step-deep-vocab',
   `<p class="muted">دي كلمات الوحدة الكاملة — ادرسها على كذا يوم، مش في قعدة واحدة، وارجع لها في المراجعة الذكية.</p><div class="vocab-list" id="deepVocabList">
   ${dw.slice(0,80).map(vocabCardHTML).join('')}</div>${dw.length>80?`<p style="text-align:center"><button type="button" class="btn ghost" id="deepVocabMore">اعرض كلمات أكتر (${dw.length-80} باقية)</button></p>`:''}`]);
  window.__mfDeepDw=dw;
  if(deep.dialogue&&deep.dialogue.length)steps.push(['حوار موقف كامل','message','step-deep-dialogue',
   `<p class="muted">موقف حقيقي كامل — اسمع كل سطر وكرره، وبعدين مثّل الحوار بصوت عالي لوحدك.</p><div class="dialogue">
   ${deep.dialogue.map((d,i)=>`<div class="bubble ${i%2?'alt':''}"><span class="fr" lang="fr">${esc(d[1])}</span> ${speakBtn(d[1])}<br><span class="muted">${esc(d[2])}</span></div>`).join('')}</div>`]);
  if(deep.dialogue&&deep.dialogue.length>=6)steps.push(['تدريب استماع','volume','step-listening',
   `<p class="muted">اسمع الجملة من غير ما تقرأها، واختار معناها الصح. ده تدريب ودنك على الفرنساوي الحقيقي — عيد الصوت وبطّئه لو احتجت.</p><div id="listenBox"></div><div id="listenResult"></div>`]);
  if(deep.reading)steps.push(['قراءة موسّعة','book','step-deep-reading',
   `<p class="fr reading-text" lang="fr">${esc(deep.reading.t)}</p>${speakBtn(deep.reading.t)}
    <details><summary>الترجمة بالعربي</summary><p>${esc(deep.reading.ar)}</p></details>`]);
  const rc=((window.MF_RC||{})[lv]||{})[u.id];
  if(rc&&rc.length)steps.push(['أسئلة فهم القراءة','target','step-reading-comp',
   `<p class="muted">جاوب من النص اللي قريته فوق من غير ما تبص على الترجمة الأول. كل إجابة معاها شرح من النص.</p><div id="rcBox"></div><div id="rcResult"></div>`]);
  if(deep.dialogue&&deep.dialogue.length>=6)steps.push(['إملاء: اسمع واكتب','pen','step-dictation',
   `<p class="muted">اسمع الجملة بصوتها المولّد واكتبها بالفرنساوي زي ما سمعتها بالظبط. عيد الصوت وبطّئه براحتك، وبعدين دوس تحقق.</p><div id="dictBox"></div><div id="dictResult"></div>`]);
  if(deep.phrases&&deep.phrases.length)steps.push(['عبارات الموقف','star','step-deep-phrases',
   `<ul class="extra-list">${deep.phrases.map(ph=>`<li class="extra-phrase"><div><span class="fr" lang="fr"><strong>${esc(ph[0])}</strong></span><br><span class="muted">${esc(ph[1])}</span></div>${speakBtn(ph[0])}</li>`).join('')}</ul>`]);
  if(deep.exercises&&deep.exercises.length)steps.push([`تمارين إضافية (${deep.exercises.length})`,'file','step-deep-ex',
   `<p class="muted">تمارين تانية على محتوى الوحدة الموسّع — حلها بعد ما تذاكر الكلمات والحوار.</p><div id="deepExBox"></div><div id="deepExResult"></div>`]);
 }
 const t84=tasks84HTML(lv,u,deepUnit(lv,u.id));
 if(t84)steps.push(['تحدي الإنتاج (3 مهام)','target','step-tasks84',t84]);
 const med=mediationHTML(lv,u);
 if(med)steps.push(['الوساطة: انقل المعنى لغيرك','users','step-mediation',med]);
 if(extraHTML)steps.push(['عبارات إضافية ونصيحة','sparkle' in ICON_PATHS?'sparkle':'star','step-extra',extraHTML]);
 const prevLesson=u.id>1?{lv,id:u.id-1}:(LEVELS.indexOf(lv)>0?{lv:LEVELS[LEVELS.indexOf(lv)-1],id:12}:null);
 const mastery=state.done[lv+'-'+u.id];
 /* Checkmarks also derive from work already recorded elsewhere:
    passing the exercises (state.done), finishing the production
    challenge and completing the writing self-check used to leave
    their sections unchecked if the learner left via a result link
    instead of the finish button. */
 const getDoneSteps=()=>{const s=new Set((state.lessonDone||{})[lv+'-'+u.id]||[]);
  if(state.done[lv+'-'+u.id])s.add('step-exercises');
  if((state.writing[lv+'-'+u.id+'-t84-done']||{}).text==='done')s.add('step-tasks84');
  if((state.writing[lv+'-'+u.id]||{}).xpDone)s.add('step-writing');
  return s};
 const doneSteps=getDoneSteps();
 const doneCount=steps.filter(st=>doneSteps.has(st[2])).length;
 main.innerHTML=`<a href="#/level/${lv}">← خطة مستوى ${lv} بالترتيب</a>
 <h2 class="title">وحدة ${u.id}: ${esc(u.titleAr)} <span class="pill" lang="fr">${subCode(lv,u.id)}</span> <span class="pill" id="masteryPill">${mastery?`إتقانك ${mastery}%`:'لسه ما خلّصتش الوحدة'}</span></h2>
 <div class="lesson-menu" id="lessonMenu">
  <div class="lesson-progress"><span id="lessonProgText" tabindex="-1">خلصت: ${doneCount} / ${steps.length} قسم</span>
   <div class="lp-bar" aria-hidden="true"><i id="lessonProgBar" style="width:${steps.length?Math.round(doneCount/steps.length*100):0}%"></i></div></div>
  <p class="muted lesson-menu-hint">اختار قسم وادخله، وخلّصه وبعدين روح للي بعده</p>
  <ol class="lesson-list" aria-label="أقسام الدرس">
  ${steps.map((st,i)=>`<li><button type="button" class="lesson-row${doneSteps.has(st[2])?' is-done':''}" data-open-step="${i}">
    <span class="lr-num" aria-hidden="true">${doneSteps.has(st[2])?icon('check'):i+1}</span>
    <span class="lr-icon" aria-hidden="true">${icon(st[1])}</span>
    <span class="lr-title">${st[0]}</span>
    <span class="lr-state">${doneSteps.has(st[2])?'خلصته':'ادخل القسم'}</span>
    <span class="lr-chev" aria-hidden="true">‹</span></button></li>`).join('')}
  </ol>
  <p class="lesson-nav">${prevLesson?`<a class="btn ghost" href="#/lesson/${prevLesson.lv}/${prevLesson.id}">→ الدرس اللي قبله</a>`:''}<a class="btn ghost" href="#/test/${lv}/${u.id}">اختبار الوحدة</a>
  ${u.id%4===0?`<a class="btn gold" href="#/exams/${lv}/sub${u.id/4}">امتحان ${subCode(lv,u.id)}</a>`:''}
  ${u.id<12?`<a class="btn" href="#/lesson/${lv}/${u.id+1}">الوحدة اللي بعدها (${u.id+1}) ←</a>`:`<a class="btn gold" href="#/exam/${lv}">امتحان المستوى</a>`}</p>
 </div>
 ${steps.map((st,i)=>`<section class="block lesson-step" id="${st[2]}" hidden>
   <div class="step-head"><span class="step-num" aria-hidden="true">${i+1}</span>
   <h2 class="title" tabindex="-1">${icon(st[1],'section-icon')} ${st[0]}</h2></div>
   ${st[3]}
   <div class="lesson-step-nav">
    <button type="button" class="btn ghost" data-lesson-menu>${icon('layers')} قائمة الدرس</button>
    <button type="button" class="btn gold" data-finish-step="${i}">${i<steps.length-1?'خلصت، اللي بعده ←':'خلصت الدرس، ارجع للقائمة'}</button>
   </div></section>`).join('')}`;
 /* Stage 158: lesson = menu list; one section open at a time.
    Enter a section, finish it, move to the next — no long page. */
 const menuEl=$('#lessonMenu');
 const sectionEls=steps.map(st=>document.getElementById(st[2]));
 const refreshMenu=()=>{
  const done=getDoneSteps();
  const n=steps.filter(st=>done.has(st[2])).length;
  const t=$('#lessonProgText');if(t)t.textContent=`خلصت: ${n} / ${steps.length} قسم`;
  const bar=$('#lessonProgBar');if(bar)bar.style.width=(steps.length?Math.round(n/steps.length*100):0)+'%';
  $$('.lesson-row').forEach((row,i)=>{const isDone=done.has(steps[i][2]);
   row.classList.toggle('is-done',isDone);
   const num=row.querySelector('.lr-num');if(num)num.innerHTML=isDone?icon('check'):String(i+1);
   const stEl=row.querySelector('.lr-state');if(stEl)stEl.textContent=isDone?'خلصته':'ادخل القسم'})};
 /* Round-33: browser back/forward through lesson sections. Each
    opened section pushes a history state on the same hash (router
    listens to hashchange only, so no re-render); popstate restores
    the section/menu. A shared #/lesson/LV/N/step-xxx link opens
    that section directly. */
 const lessonHash='#/lesson/'+lv+'/'+u.id;
 let curStep=null;
 const showStep=(i,push=true,focusIt=false)=>{
  /* a stale/forged mfStep past the section list hid the menu AND
     every section — blank lesson. Out of range means menu. */
  if(i!==null&&(!Number.isInteger(i)||i<0||i>=steps.length))i=null;
  curStep=i;
  window._lessonStepBack=i!==null?()=>{
   if(history.state&&history.state.mfDeep){
    /* deep-link entry: rewrite this entry as the menu, so the URL
       matches the screen and browser-back from a section opened
       next returns here, not to the deep-linked section */
    history.replaceState({mfStep:null},'',lessonHash);
    refreshMenu();showStep(null)}
   else history.back()}:null;
  menuEl.hidden=i!==null;
  sectionEls.forEach((el,k)=>{if(el)el.hidden=k!==i});
  if(push)history.pushState({mfStep:i},'',i===null?lessonHash:lessonHash+'/'+steps[i][2]);
  window.scrollTo({top:0,behavior:'auto'});
  /* Round-34 keyboard: Enter on a row hid the focused button and
     dropped focus to <body> — land on the section heading instead
     (keyboard activation only, detail===0; mouse/touch untouched). */
  if(focusIt){const t=i===null?$('#lessonProgText')
    :(sectionEls[i]&&sectionEls[i].querySelector('h2'));
   if(t)t.focus({preventScroll:true})}
  /* Lazy sections landed while the learner was working inside a
     section: the re-render was deferred (router) so answers were
     not wiped — apply it now that they are back at the menu. */
  if(i===null&&window._mfLessonPending===lessonHash){
   window._mfLessonPending='';
   queueMicrotask(()=>{if(location.hash===lessonHash){router();
    if(focusIt){const t=$('#lessonProgText');if(t)t.focus({preventScroll:true})}}})}};
 const onPop=()=>{
  /* exact segment match: '#/lesson/A1/1' is a prefix of A1/10–12 */
  if(location.hash!==lessonHash&&!location.hash.startsWith(lessonHash+'/'))return;
  const st=history.state;
  refreshMenu();showStep(st&&typeof st.mfStep==='number'?st.mfStep:null,false)};
 addEventListener('popstate',onPop);
 onRouteCleanup(()=>{removeEventListener('popstate',onPop);window._lessonStepBack=null});
 $$('.lesson-row').forEach(row=>row.onclick=e=>showStep(+row.dataset.openStep,true,e.detail===0));
 $$('[data-lesson-menu]').forEach(b=>b.onclick=e=>{refreshMenu();showStep(null,true,e.detail===0)});
 $$('[data-finish-step]').forEach(b=>b.onclick=e=>{
  const i=+b.dataset.finishStep;
  state.lessonDone=state.lessonDone||{};
  const key=lv+'-'+u.id;
  const arr=state.lessonDone[key]||(state.lessonDone[key]=[]);
  if(!arr.includes(steps[i][2]))arr.push(steps[i][2]);
  save();refreshMenu();
  if(i<steps.length-1)showStep(i+1,true,e.detail===0);
  else{showStep(null,true,e.detail===0);
   /* jumping straight to the last section used to claim the whole
      lesson was done at e.g. 1/17 */
   if(steps.every(st=>getDoneSteps().has(st[2])))toast('خلصت أقسام الدرس كلها، أحسنت!')}});
 if(stepId){const si=steps.findIndex(st=>st[2]===stepId);
  if(si>=0){
   /* Re-renders (lazy data / sync) land here too: an entry the
      learner reached from the menu already carries mfStep — keep
      it, or in-app back stops using history and the URL/screen
      diverge. Only a true deep-link entry gets mfDeep. */
   if(!(history.state&&history.state.mfStep===si))
    history.replaceState({mfStep:si,mfDeep:1},'',location.hash);
   showStep(si,false)}
  /* deep/extra sections appear only after lazy data lands and the
     router re-renders — 404 only once everything has loaded */
  else if(['deep'+lv,'extra','tasks84','rc'].every(lazyReady))return view404()}
 $('#addSrs').onclick=()=>{const added=addUnitToSrs(lv,u);save();
  toast(added?('اتضافت '+added+' بطاقة للمراجعة'):'كلمات الوحدة دي موجودة أصلًا في المراجعة')};
 const dvm=$('#deepVocabMore');
 if(dvm){let shown=80;const dwAll=window.__mfDeepDw||[];
  dvm.onclick=()=>{const list=$('#deepVocabList');if(!list)return;
   list.insertAdjacentHTML('beforeend',dwAll.slice(shown,shown+80).map(vocabCardHTML).join(''));
   shown+=80;const left=dwAll.length-shown;
   if(left<=0)dvm.remove();else dvm.textContent=`اعرض كلمات أكتر (${left} باقية)`}}
 let playToken=0;
 const stopDialogue=()=>{playToken++;stopAudio()};
 onRouteCleanup(stopDialogue);
 const playAll=slow=>{stopAudio();const token=++playToken;let i=0;
  const next=()=>{if(token!==playToken||i>=u.dialogue.length)return;
   const line=u.dialogue[i],file=dialogueAudio(lv,u.id,i+1);i++;
   curCtl=null;curSlow=!!slow;
   let advanced=false;
   const advance=()=>{if(advanced||token!==playToken)return;advanced=true;
    curAudio=null;setTimeout(next,350)};
   const ttsFallback=()=>{if(advanced||token!==playToken)return;advanced=true;
    curAudio=null;speakTTS(line.fr,slow);setTimeout(next,slow?4200:3000)};
   playFile(file,slow,advance,ttsFallback)};
  next()};
 const la=$('#listenAll');if(la)la.onclick=()=>playAll(false);const lsl=$('#listenSlow');if(lsl)lsl.onclick=()=>playAll(true);
 const ls=$('#listenStop');if(ls)ls.onclick=stopDialogue;
 wireLessonPron(lv,u);
 wireWritingBox(lv+'-'+u.id,'#writeBox','#wordCount','#writeSaved','#writeChecks',WRITING_CHECKS,{correct:true});
 wireTasks84(lv,u);
 let lessonXpDone=false;
 const wireLessonEx=()=>wireExercises($('#exBox'),lessonExercises(lv,u),(c,t)=>{const pct=Math.round(c/t*100);
  let added=0;
  if(pct>=70)added=addUnitToSrs(lv,u);
  $('#lessonResult').innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${icon(pct>=70?'trophy':'heart')}</div>
  <h3>نتيجتك ${c}/${t} (${pct}%)</h3><p>${pct>=70?'أحسنت! الوحدة اتسجلت كمكتملة.'+(added?` واتضافت ${added} بطاقة للمراجعة الذكية.`:' وكلماتها موجودة في المراجعة الذكية.'):'راجع الكلمات وحاول تاني، انت قربت.'}</p>
  <p><button type="button" class="btn ghost" id="retryEx">عيد التمارين</button>
  ${pct>=70?`<a class="btn gold" href="${u.id<12?`#/lesson/${lv}/${u.id+1}`:`#/exam/${lv}`}">${u.id<12?'كمّل للوحدة اللي بعدها':'اعمل امتحان المستوى'}</a>`:''}</p></div>`;
  const rb=$('#retryEx');if(rb)rb.onclick=()=>{$('#exBox').innerHTML=lessonExercises(lv,u).map(exerciseHTML).join('');
   $('#lessonResult').innerHTML='';wireLessonEx();
   $('#step-exercises')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})};
  if(pct>=70){celebrate();const wasDone=!!state.done[lv+'-'+u.id];
   if(!wasDone||pct>state.done[lv+'-'+u.id])state.done[lv+'-'+u.id]=pct;
   const pill=$('#masteryPill');if(pill)pill.textContent=`إتقانك ${state.done[lv+'-'+u.id]}%`;
   refreshMenu();
   if(!lessonXpDone){lessonXpDone=true;if(wasDone)addPracticeXP(5,'للمراجعة');else addXP(50,'لإكمال الوحدة')}}save()});
 wireLessonEx();
 const deepL=deepUnit(lv,u.id);
 if(deepL&&deepL.dialogue&&deepL.dialogue.length>=6&&$('#listenBox')){
  const lines=deepL.dialogue;
  const picks=[0,2,4,6,8].filter(i=>i<lines.length);
  const lex=picks.map(i=>{const line=lines[i];
   const opts=optsFor(line[2],lines.map(d=>d[2]));
   return{q:'اسمع الجملة واختار معناها الصح:',options:opts,answer:opts.indexOf(line[2]),
    why:`الجملة كانت: «${line[1]}» ومعناها: ${line[2]}`,audioText:line[1]}});
  $('#listenBox').innerHTML=lex.map(exerciseHTML).join('');
  wireExercises($('#listenBox'),lex,(c,t)=>{const r=$('#listenResult');if(r)r.innerHTML=`<div class="card" style="text-align:center"><h3>نتيجة الاستماع: ${c}/${t}</h3></div>`;if(c)addPracticeXP(10,'لتدريب الاستماع')})}
 const deep2=deepUnit(lv,u.id);
 if(deep2&&deep2.exercises&&deep2.exercises.length&&$('#deepExBox')){
  const dex=deep2.exercises.map(e=>({q:`<span class="fr" lang="fr">${esc(e[0])}</span>`,options:e[1],answer:e[2],why:e[3]}));
  $('#deepExBox').innerHTML=dex.map(exerciseHTML).join('');
  wireExercises($('#deepExBox'),dex,(c,t)=>{const r=$('#deepExResult');if(r)r.innerHTML=`<div class="card" style="text-align:center"><h3>نتيجة التمارين الإضافية: ${c}/${t}</h3></div>`;if(c)addPracticeXP(10,'للتمارين الإضافية')})}
 const rcQ=((window.MF_RC||{})[lv]||{})[u.id];
 if(rcQ&&rcQ.length&&$('#rcBox')){
  const rex=rcQ.map(q=>({q:esc(q[0]),options:q[1],answer:q[2],why:q[3],skill:'reading',lv}));
  $('#rcBox').innerHTML=rex.map(exerciseHTML).join('');
  wireExercises($('#rcBox'),rex,(c,t)=>{const r=$('#rcResult');if(r)r.innerHTML=`<div class="card" style="text-align:center"><h3>نتيجة فهم القراءة: ${c}/${t}</h3></div>`;if(c)addPracticeXP(10,'لأسئلة فهم القراءة')})}
 if(deepL&&deepL.dialogue&&deepL.dialogue.length>=6&&$('#dictBox')){
  const lines=deepL.dialogue;
  const picks=[1,3,5,7].filter(i=>i<lines.length);
  /* Dictation audit: œ/æ typed as oe/ae (sœur, œuvre, vitæ in the
     picks) scored as wrong words; "ne...rien" fused into one token;
     a heard "bé deux" never matched the written B2. Fold all three. */
  const foldD=v=>String(v).trim().toLowerCase().replace(/[\u2019\u2018]/g,"'")
   .replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/\.{2,}|…/g,' ')
   .replace(/[«»".,!?;:]/g,'').replace(/['\-]/g,' ').replace(/\s+/g,' ')
   .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
   .replace(/\b([a-c])([12])\b/g,(m,l,d)=>({a:'a',b:'be',c:'ce'}[l]+' '+(d==='1'?'un':'deux')));
  let dictDone=0,dictScore=0;
  $('#dictBox').innerHTML=picks.map((li,k)=>{const line=lines[li];
   return `<div class="exercise dict-item" data-dict="${k}">
    <p><strong>${k+1}.</strong> اسمع واكتب الجملة:</p>
    <p>${audioCtl(`data-exaudio="${_reg({t:line[1],a:''})}"`)}</p>
    <input class="ex-input dict-input" dir="ltr" lang="fr" aria-label="اكتب الجملة اللي سمعتها" placeholder="Écris la phrase…" autocomplete="off">
    <p><button type="button" class="btn small dict-check">تحقق</button></p>
    <div class="feedback" aria-live="polite"></div></div>`}).join('');
  $$('#dictBox .dict-item').forEach((el,k)=>{
   const target=lines[picks[k]][1];let locked=false;
   const check=()=>{if(locked)return;
    const got=el.querySelector('.dict-input').value;
    if(!got.trim()){el.querySelector('.dict-input').focus();return} /* empty ≠ wrong */
    locked=true;
    const a=foldD(got).split(' ').filter(Boolean).flatMap(pronDigitWords),
     b=foldD(target).split(' ').filter(Boolean).flatMap(pronDigitWords);
    /* Round-21: LCS alignment, not positional — one extra/missing
       word used to shift every later word and zero the rest. Extra
       words still cost: % is over the longer of the two. */
    const dp=Array.from({length:b.length+1},()=>Array(a.length+1).fill(0));
    for(let i=b.length-1;i>=0;i--)for(let j=a.length-1;j>=0;j--)
     dp[i][j]=a[j]===b[i]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
    const hit=dp[0][0];
    const pct=b.length?Math.round(hit/Math.max(a.length,b.length)*100):0;
    dictDone++;dictScore+=pct;
    el.querySelectorAll('.dict-input,.dict-check').forEach(x=>x.disabled=true);
    const fb=el.querySelector('.feedback');fb.className='feedback '+(pct>=80?'ok':'no');
    fb.innerHTML=(pct===100?'ممتاز، كتبتها صح بالكامل! ':pct>=80?'قريب جدًا! ':'لسه محتاجة تدريب. ')
     +`كتبت ${hit} من ${b.length} كلمة صح. الجملة: <span class="fr" lang="fr"><strong>${esc(target)}</strong></span> — ${esc(lines[picks[k]][2])}`;
    beep(pct>=80);
    if(dictDone===picks.length){const avg=Math.round(dictScore/picks.length);
     const r=$('#dictResult');if(r)r.innerHTML=`<div class="card" style="text-align:center"><h3>نتيجة الإملاء: ${avg}%</h3><p class="muted">${avg>=80?'ودنك بقت قوية، كمّل كده.':'عيد سماع الحوار وكرر الإملاء بكرة، هتتحسن بسرعة.'}</p></div>`;
     if(avg>=50)addPracticeXP(10,'لتدريب الإملاء')}};
   el.querySelector('.dict-check').onclick=check;
   el.querySelector('.dict-input').addEventListener('keydown',e=>{if(e.key==='Enter')check()})})}}
function quizFromWords(words,n){const uniq=[...new Map(words.map(w=>[w.fr,w])).values()];
 return sample(uniq,n).map(w=>{
 /* Stage301: exclude same-base twins (une/la concession) whose meaning
    is a second defensible answer, and rank-balance option lengths
    (shortest-picker scored 32% on C2 vocab vs 25% guessing). */
 const poolQ=uniq.filter(x=>x.fr!==w.fr&&(x.base||x.fr)!==(w.base||w.fr)).map(x=>x.ar);
 const opts=currOpts(w.ar,poolQ.length>300?sample(poolQ,300):poolQ,true);
 return{q:`ما معنى <span class="fr" lang="fr">${esc(w.fr)}</span>؟`,options:opts,answer:opts.indexOf(w.ar),why:`«${w.fr}» معناها «${w.ar}».`,lv:w.lv,noBalance:true}})}
function runQuiz(title,exercises,onDone){main.innerHTML=`<h2 class="title">${title}</h2><div id="qBox">${exercises.map(exerciseHTML).join('')}</div><div id="qResult"></div>`;
 wireExercises($('#qBox'),exercises,(c,t)=>{const pct=Math.round(c/t*100);
  $('#qResult').innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${icon(pct>=60?'trophy':'heart')}</div><h3>${c}/${t} (${pct}%)</h3><div id="qExtra"></div></div>`;
  onDone&&onDone(c,t,pct,$('#qExtra'))})}

/* ===== Stage 19: multi-skill question builders (recorded audio only) ===== */
function vocabExercise(lv,used){const words=levelWords(lv);
 const w=used?pickUnused(words,used,x=>x.fr):sample(words,1)[0];
 /* twin entry (same fr or same base, e.g. une/la concession) has a
    second defensible meaning; rank-balance lengths (see quizFromWords) */
 const poolV=words.filter(x=>x.fr!==w.fr&&(x.base||x.fr)!==(w.base||w.fr)).map(x=>x.ar);
 const opts=currOpts(w.ar,poolV.length>300?sample(poolV,300):poolV,true); /* sampled pool: rank balance needs length variety, not all ~2k meanings */
 return{q:`ما معنى <span class="fr" lang="fr">${esc(w.fr)}</span>؟`,options:opts,answer:opts.indexOf(w.ar),
  why:`«${w.fr}» معناها «${w.ar}».`,lv,skill:'vocab',unit,noBalance:true}}
function grammarExercise(lv,used){const pool=D[lv].units.flatMap(u=>u.grammar.quiz||[]);
 const q=used?pickUnused(pool,used,x=>x.q):sample(pool,1)[0];
 if(!q)return vocabExercise(lv);
 return{q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,options:q.o,answer:q.a,why:q.why,lv,skill:'grammar'}}
function listeningExercise(lv,used){const units=D[lv].units.filter(u=>{const d=deepUnit(lv,u.id);return d&&d.dialogue&&d.dialogue.length>=6});
 const all=units.flatMap(u=>deepUnit(lv,u.id).dialogue);
 const line=used?pickUnused(all,used,x=>x[1]):sample(all,1)[0];
 if(!line)return vocabExercise(lv);
 const opts=optsFor(line[2],all.map(d=>d[2]));
 return{q:'اسمع الجملة من غير ما تقراها، واختار معناها الصح:',options:opts,answer:opts.indexOf(line[2]),
  why:`الجملة كانت: «${line[1]}» ومعناها: ${line[2]}`,lv,skill:'listening',audioText:line[1]}}
function readingExercise(lv,used){const u=used?pickUnused(D[lv].units,used,x=>x.id):sample(D[lv].units,1)[0];
 const deep=deepUnit(lv,u.id);
 const passage=(deep&&deep.reading&&deep.reading.t)||u.reading.fr;
 const opts=optsFor(u.titleAr,D[lv].units.map(x=>x.titleAr));
 return{q:'اقرأ النص واختار: النص ده بيتكلم أساسًا عن إيه؟',passage,options:opts,answer:opts.indexOf(u.titleAr),
  why:`النص من وحدة «${u.titleAr}» وموضوعه الأساسي هو ده.`,lv,skill:'reading'}}
/* Stage 78 logic (document builders, production prompts/timer) lives in
   data/exam78.js, lazy-loaded only on exam routes so first paint stays
   light. Fallbacks keep exams working if that file ever fails to load. */
const DOC_LINES={A1:4,A2:5,B1:6,B2:6,C1:8,C2:8};
window.MF78={D,LEVELS,deepUnit,sample,shuffle,optsFor,esc,icon,DOC_LINES,
 listeningExercise,readingExercise,onRouteCleanup,beep,toast};
const listeningDocExercises=(lv,docs)=>window.MF78F
 ?MF78F.listeningDocExercises(lv,docs)
 :Array.from({length:docs*3},()=>listeningExercise(lv));
const readingDocExercises=(lv,docs,perDoc)=>window.MF78F
 ?MF78F.readingDocExercises(lv,docs,perDoc)
 :Array.from({length:docs*perDoc},()=>readingExercise(lv));
const examBank=lv=>(window.MF_EXAM78||{})[lv]||null;
const writingPromptHTML=(lv,pr)=>window.MF78F?MF78F.writingPromptHTML(lv,pr):'';
const oralHTML=(lv,pr)=>window.MF78F?MF78F.oralHTML(lv,pr):'';
const wireWordTarget=(a,b,lo,hi)=>{if(window.MF78F)MF78F.wireWordTarget(a,b,lo,hi)};
const wireOral=(root,prep,speak)=>{if(window.MF78F)MF78F.wireOral(root,prep,speak)};
function skillScores(exercises,results){const out={};
 exercises.forEach((ex,i)=>{const k=ex.skill||'vocab';out[k]=out[k]||{c:0,t:0};out[k].t++;if(results&&results[i])out[k].c++});
 return out}
function skillBarsHTML(scores){return `<div class="skill-bars">${Object.entries(scores).map(([k,v])=>{
 const pct=v.t?Math.round(v.c/v.t*100):0;
 return `<div class="skill-row"><span class="skill-name">${icon(SKILLS[k]?SKILLS[k][1]:'book')} ${SKILLS[k]?SKILLS[k][0]:k}</span>
 <span class="progress" role="progressbar" aria-label="${SKILLS[k]?SKILLS[k][0]:k}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></span>
 <strong>${v.c}/${v.t} · ${pct}%</strong><span class="muted">(${Math.round(pct/4)}/25)</span></div>`}).join('')}</div>`}


const placementExercises=()=>window.MF78F?MF78F.placementExercises():[];
/* Fairness: a level is mastered at >=6/9 with no core skill (reading/
   listening/grammar, the skills with 2+ questions) completely
   collapsed. The old >=7/9 + at-least-half-of-every-skill gate let a
   single question lose a whole level — e.g. 8/9 still failed if the
   one writing-formulation item was missed (0/1 is under half). */
const placementMastered=L=>L.c>=6&&Object.values(L.skills).every(v=>v.t<2||v.c>=1);
function viewPlacement(){
 const ex=placementExercises();
 main.innerHTML=`<div class="card"><h2 class="title">${icon('target','section-icon')} اختبار تحديد المستوى</h2>
 <p>اختبار قوي على منطق <strong>CEFR وDELF/DALF</strong>: <strong>${ex.length} سؤال</strong> — 9 أسئلة من كل مستوى من A1 لحد C2: نص قراءة بأسئلة تفاصيل واستنتاج، قواعد وصياغة في سياق ومفردات من B2، ووثيقة استماع بصوت مولّد: في A1 لحد B1 وC2 تسمعها <strong>مرتين بس</strong>، وفي B2 وC1 وثيقة قصيرة تسمعها <strong>مرة واحدة بس</strong> — زي قاعدة الوثائق القصيرة في الامتحان الحقيقي.</p>
 <p>مفيش تصحيح أثناء الحل، وتقدر تغيّر إجابتك قبل التسليم. الوقت <strong>50 دقيقة</strong>. المستوى يتحسب متقن لو جبت <strong>6 من 9 على الأقل</strong> ومفيش مهارة أساسية (قراءة أو استماع أو قواعد) واقعة منك خالص — سؤال واحد مش هيضيّع عليك مستوى كامل، وفي نفس الوقت مفيش مستوى هيتخطى بالحظ. وإعادة الاختبار بتقلبك لنموذج مختلف.</p>
 <div class="skill-chips">${['listening','reading','grammar','vocab'].map(k=>`<span class="pill">${icon(SKILLS[k][1])} ${SKILLS[k][0]}</span>`).join('')}</div>
 <p class="muted">الاختبار بيقيس الفهم واستخدام اللغة بدقة. الكتابة والتحدث الحر محتاجين تصحيح بشري، فالنتيجة نقطة بداية صادقة.</p>
 <p><button class="btn gold" id="startP">ابدأ الاختبار</button></p></div>`;
 $('#startP').onclick=()=>{
  main.innerHTML=`<h2 class="title">${icon('target','section-icon')} اختبار تحديد المستوى</h2>
  <div class="exam-bar"><span id="pProgress">جاوبت 0 من ${ex.length}</span>
  <span class="progress" role="progressbar" aria-label="تقدم الاختبار" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="pBar" style="width:0%"></i></span>
  <strong id="pTimer" aria-label="الوقت المتبقي">50:00</strong></div>
  <div id="qBox">${ex.map(exerciseHTML).join('')}</div>
  <p><button class="btn gold big" id="submitP">سلّم الاختبار وشوف نتيجتك</button></p><div id="qResult"></div>`;
  /* Deadline-based: a decrementing counter pauses under background
     tab throttling (1 tick/min), silently stretching 50 min. */
  let submitted=false;const end=Date.now()+3e6;
  const wired=wireExercises($('#qBox'),ex,(c,t,results)=>{
   submitted=true;clearInterval(timer);
   const pct=Math.round(c/t*100);
   const perLevel={},perSkill=skillScores(ex,results);
   LEVELS.forEach(l=>perLevel[l]={c:0,t:0,skills:{}});
   ex.forEach((e,i)=>{const L=perLevel[e.lv];L.t++;if(results[i])L.c++;
    const k=e.skill||'vocab';L.skills[k]=L.skills[k]||{c:0,t:0};L.skills[k].t++;if(results[i])L.skills[k].c++});
   const masteredLv=l=>placementMastered(perLevel[l]);
   const mastered=LEVELS.filter(masteredLv);
   const allMastered=mastered.length===LEVELS.length;
   const rec=LEVELS.find(l=>!masteredLv(l))||'C2';
   const first=state.tests.placement==null;
   /* New calibrated standard replaces any old easy-test result. */
   state.tests.placement=pct;state.placement=rec;state.placementAt=Date.now();save();
   $('#submitP').disabled=true;
   $('#qResult').innerHTML=`<div class="card"><div class="celebrate" style="text-align:center">${icon(pct>=60?'trophy':'heart')}</div>
   <h3 style="text-align:center">نتيجتك ${c}/${t} (${pct}%)</h3>
   <h4>نتيجتك في كل مهارة</h4>${skillBarsHTML(perSkill)}
   <h2 class="h3like">نتيجتك في كل مستوى</h2>
   <div class="skill-bars">${LEVELS.map(l=>{const v=perLevel[l],pc=Math.round(v.c/v.t*100);
     return `<div class="skill-row"><span class="skill-name"><strong>${l}</strong></span>
     <span class="progress" role="progressbar" aria-label="مستوى ${l}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><i style="width:${pc}%"></i></span>
     <strong>${v.c}/${v.t}</strong><span class="muted">${masteredLv(l)?'متقنه':'لسه محتاج شغل'}</span></div>`}).join('')}</div>
   <p>المستوى المقترح ليك: <strong style="font-size:1.6rem">${rec}</strong>
   ${allMastered?'— جبت 6 من 9 على الأقل في كل المستويات لحد C2 ومن غير مهارة أساسية واقعة خالص، فابدأ من C2 وراجع اللي وقع منك.'
    :mastered.length?`— أول مستوى ما أتقنتوش بمعيار 6 من 9 من غير مهارة أساسية واقعة هو ${rec}، فهو نقطة بدايتك الحقيقية. ${mastered.some(l=>LEVELS.indexOf(l)>LEVELS.indexOf(rec))?'خد بالك: نتيجتك مش متسلسلة، فيه مستويات أعلى أحسن من مستويات أقل، فابدأ من الأقل اللي وقع منك وما تتخطاهوش.':'المستويات اللي قبله أتقنتها بمعيار الاختبار.'}`
    :'— ابدأ من الأساس وامشِ بالترتيب، وده طبيعي وصادق أحسن من مستوى عالي بالحظ.'}</p>
   <p class="muted">المقترح تبدأ من ${rec}.1 (وحدة 1 في ${rec}) وتمشي بالترتيب، بس الاختيار حر: تقدر تبدأ من أي مرحلة فرعية من A1.1 لحد C2.3 لو حاسس إن جزء من المستوى عندك أصلًا. نتيجتك اتسجلت في لوحتك، والإجابات الصح باينة فوق كل سؤال للمراجعة.</p>
   <p><a class="btn gold" href="#/level/${rec}">افتح خطة ${rec} بالترتيب</a>
   <a class="btn ghost" href="#/plan/${rec}.1">اعمل خطة دراسة على قد وقتك</a>
   <a class="btn ghost" href="#/levels">اختر مرحلة البداية بنفسك</a></p></div>`;
   $('#qResult').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
   if(first)addXP(20,'لاختبار المستوى');else addPracticeXP(5,'لاختبار المستوى')},
  {exam:true,onProgress:(a,t)=>{const el=$('#pProgress');if(el)el.textContent=`جاوبت ${a} من ${t}`;
    const bar=$('#pBar');if(bar){bar.style.width=Math.round(a/t*100)+'%';
     bar.parentElement.setAttribute('aria-valuenow',String(Math.round(a/t*100)))}}});
  const timer=setInterval(()=>{if(submitted){clearInterval(timer);return}
   const left=Math.max(0,Math.ceil((end-Date.now())/1e3)),el=$('#pTimer'); /* stage296: no -1:-1 flash, no early submit */
   if(el)el.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
   if(left<=0){clearInterval(timer);toast('خلص الوقت — اتسلّم الاختبار تلقائيًا');wired.finishAll()}},1000);
  onRouteCleanup(()=>clearInterval(timer));
  $('#submitP').onclick=()=>{
   const a=wired.answered();
   if(a<ex.length&&!confirm(siteLang==='en'?`You still have ${ex.length-a} unanswered question(s). Submit anyway? Unanswered questions count as wrong.`:`لسه ما جاوبتش على ${ex.length-a} سؤال. تسلّم كده؟ اللي ما اتجاوبش هيتحسب غلط.`))return;
   wired.finishAll()}}}

function viewTest(lv,id){id=+id;const u=D[lv]?.units.find(x=>x.id===id);if(!u)return view404();
 const gram=sample(u.grammar.quiz||[],2).map(q=>({q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,options:q.o,answer:q.a,why:q.why,lv,skill:'grammar'}));
 const genderW=sample(u.vocab.filter(w=>w.gender==='مذكر'||w.gender==='مؤنث'),3);
 const gender=genderW.map(w=>{
   const bare=w.fr.replace(/^(le |la |les |un |une |l['’])/,''); /* stage296: un/une leaked the gender answer */
   return{q:`<span class="fr" lang="fr"><strong>${esc(bare)}</strong></span> (${esc(w.ar)}) — مذكر ولا مؤنث؟`,
    options:['مذكر (le)','مؤنث (la)'],answer:w.gender==='مذكر'?0:1,
    why:`الصواب: «${w.fr}» — ${w.gender}.`,lv,skill:'vocab'}});
 /* Exam audit: units with no gendered nouns (A1 numbers/verbs/
    adjectives) silently shrank to 12 questions vs 15 elsewhere, so
    the 70% gate weighed each question differently. Top vocab up. */
 const ex=[...quizFromWords(u.vocab.filter(w=>!genderW.includes(w)).map(w=>({...w,lv})),
   Math.max(10,15-gram.length-gender.length)),...gram,...gender];
 runQuiz(`اختبار وحدة ${id} — ${esc(u.titleAr)} (${lv})`,ex,(c,t,pct,extra)=>{
  const prevUnit=bestTest(lv+'-'+id,pct);let added=0;
  if(pct>=70){if(!state.done[lv+'-'+id]||pct>state.done[lv+'-'+id])state.done[lv+'-'+id]=pct;added=addUnitToSrs(lv,u)}
  save();if(pct>=70)xpAward(prevUnit,30,70,'لاختبار الوحدة');
  extra.innerHTML=`<p>${pct>=70?'ناجح! الوحدة اتسجلت مكتملة'+(added?` واتضافت ${added} بطاقة للمراجعة.`:'')+' كمّل للوحدة اللي بعدها بالترتيب.':'أقل من 70% — راجع الدرس وحاول تاني.'}</p>
  <a class="btn" href="#/lesson/${lv}/${id}">ارجع للدرس</a>
  ${pct>=70&&+id<12?`<a class="btn gold" href="#/lesson/${lv}/${+id+1}">الوحدة اللي بعدها</a>`:''}`})}


/* ===== Stage 34: DELF/DALF exam security lock (educational-platform style) =====
   While an exam attempt is running: leaving the route, hiding the tab/app,
   exiting chosen fullscreen, or a second window-blur invalidates the attempt
   (not recorded) and it must restart from the beginning. Route-leave/back
   first asks: stay, or exit-and-invalidate. Copy/context-menu/external
   links are blocked. Submitting (or timer expiry) releases the lock. */
let examLock=null,examRestoring=false;
function examOverlay(html){closeExamOverlay();
 const ov=document.createElement('div');ov.id='examGuard';ov.className='exam-guard';
 ov.setAttribute('role','alertdialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','تنبيه الامتحان');
 ov.innerHTML=`<div class="exam-guard-card">${html}</div>`;document.body.appendChild(ov);
 ov._prevFocus=document.activeElement;
 /* Round-34 keyboard: aria-modal promised a trap that did not exist
    — Tab walked out to the exam behind, Escape did nothing. Trap
    Tab inside; Escape takes the safe first button (stay/continue);
    closing returns focus to where the user was. */
 ov.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();const b=ov.querySelector('button');if(b)b.click()}
  else if(e.key==='Tab'){const btns=[...ov.querySelectorAll('button')].filter(x=>!x.disabled);
   if(!btns.length)return;const first=btns[0],last=btns[btns.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
   else if(!ov.contains(document.activeElement)){e.preventDefault();first.focus()}}});
 const b=ov.querySelector('button');if(b)b.focus({preventScroll:true});return ov}
function closeExamOverlay(){const ov=$('#examGuard');if(!ov)return;
 const pf=ov._prevFocus;ov.remove();
 if(pf&&document.contains(pf)&&!pf.closest('[hidden]'))pf.focus({preventScroll:true})}
function releaseExamLock(){if(!examLock)return;const L=examLock;examLock=null;clearTimeout(L.hiddenTimer);clearTimeout(L.blurTimer);
 Object.entries(L.handlers).forEach(([ev,fn])=>{
  const t=['visibilitychange','contextmenu','copy','click'].includes(ev)?document:window;
  t.removeEventListener(ev,fn,true);t.removeEventListener(ev,fn)});
 document.body.classList.remove('exam-locked');closeExamOverlay();
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
function invalidateExam(reason,navigateTo){if(!examLock)return;const lv=examLock.lv;
 const onInv=examLock.onInvalidate;releaseExamLock();stopAudio();
 if(onInv)try{onInv()}catch(e){}
 const why={'tab':'خرجت من صفحة الامتحان أو بدّلت التبويب/التطبيق',
  'blur':'نافذة الامتحان فقدت التركيز مرتين',
  'route':'خرجت من الامتحان قبل ما تسلّمه',
  'fullscreen':'خرجت من وضع ملء الشاشة أثناء الامتحان',
  'pagehide':'قفلت أو حدّثت صفحة الامتحان'}[reason]||'خرجت من الامتحان';
 toast('اتلغت محاولة الامتحان — مش هتتحسب، وتبدأ من الأول');
 if(navigateTo){location.hash=navigateTo;return}
 main.innerHTML=`<div class="card exam-invalidated" style="text-align:center">
  <div class="celebrate">${icon('shield')}</div>
  <h2>اتلغت محاولة الامتحان</h2>
  <p>${why}، فالمحاولة دي <strong>مش هتتحسب</strong> ومفيش نتيجة اتسجلت منها.
  زي منصات الامتحانات التعليمية: الخروج أثناء الامتحان يلغي المحاولة،
  ولو عايز تكمل تبدأ الامتحان <strong>من الأول</strong>.</p>
  <p><button class="btn gold" id="examRestart">ابدأ امتحان ${lv} من الأول</button>
  <a class="btn ghost" href="#/level/${lv}">ارجع لخطة ${lv}</a></p></div>`;
 const r=$('#examRestart');if(r){r.onclick=()=>viewExam(lv);r.focus({preventScroll:true})}
 window.scrollTo({top:0})}
function showExamLeaveConfirm(intended){if(!examLock||$('#examGuard'))return;
 const ov=examOverlay(`<h2>${icon('shield','section-icon')} انت جوه امتحان شغال</h2>
  <p>الخروج دلوقتي <strong>هيلغي المحاولة ومش هتتحسب</strong>، ولو رجعت هتبدأ من الأول.
  متأكد إنك عايز تخرج؟</p>
  <p><button class="btn gold" id="examStay">لا، كمّل الامتحان</button>
  <button class="btn ghost" id="examLeave">أيوه، اخرج والغي المحاولة</button></p>`);
 ov.querySelector('#examStay').onclick=()=>closeExamOverlay();
 ov.querySelector('#examLeave').onclick=()=>{closeExamOverlay();invalidateExam('route',intended)}}
function examStrike(){if(!examLock)return;examLock.strikes++;
 if(examLock.strikes>=2){invalidateExam('blur');return}
 const ov=examOverlay(`<h2>${icon('alert','section-icon')} تحذير أمان الامتحان</h2>
  <p>نافذة الامتحان فقدت التركيز. ده <strong>تحذير أول وأخير</strong>:
  لو حصل تاني، أو بدّلت التبويب/التطبيق، المحاولة هتتلغي ومش هتتحسب وهتبدأ من الأول.</p>
  <p><button class="btn gold" id="examContinue">فهمت، كمّل الامتحان</button></p>`);
 ov.querySelector('#examContinue').onclick=()=>{closeExamOverlay();
  if(examLock)examLock.graceUntil=Date.now()+1200}}
function startExamLock(lv,onInvalidate,fsWanted){releaseExamLock();
 const L={lv,hash:'#/exam/'+lv,strikes:0,graceUntil:Date.now()+2000,
  fsWanted:!!fsWanted,onInvalidate,handlers:{}};
 examLock=L;document.body.classList.add('exam-locked');
 L.handlers.visibilitychange=()=>{if(examLock!==L)return;
  if(document.hidden){L.hiddenAt=Date.now();L.hiddenTimer=setTimeout(()=>{if(examLock===L&&document.hidden)invalidateExam('tab')},30000)}
  else if(L.hiddenAt){clearTimeout(L.hiddenTimer);const away=Date.now()-L.hiddenAt;L.hiddenAt=0;
   if(away>20000)examStrike()}};
 L.handlers.pagehide=e=>{if(examLock===L&&!e.persisted)invalidateExam('pagehide')};
 L.handlers.blur=()=>{if(examLock!==L||Date.now()<=L.graceUntil||document.hidden)return;clearTimeout(L.blurTimer);L.blurTimer=setTimeout(()=>{if(examLock===L&&!document.hasFocus()&&!document.hidden)examStrike()},4000)};
 L.handlers.beforeunload=e=>{if(examLock===L){e.preventDefault();e.returnValue=''}};
 L.handlers.fullscreenchange=()=>{if(examLock===L&&L.fsWanted&&!document.fullscreenElement
   &&Date.now()>L.graceUntil)invalidateExam('fullscreen')};
 L.handlers.contextmenu=e=>{if(examLock===L){e.preventDefault();toast('القائمة دي مقفولة أثناء الامتحان')}};
 L.handlers.copy=e=>{if(examLock===L){e.preventDefault();toast('النسخ مقفول أثناء الامتحان')}};
 L.handlers.click=e=>{if(examLock!==L)return;const a=e.target.closest&&e.target.closest('a[href]');
  if(a&&/^https?:\/\//.test(a.href)&&new URL(a.href).origin!==location.origin){
   e.preventDefault();e.stopPropagation();toast('روابط بره الموقع مقفولة أثناء الامتحان')}};
 document.addEventListener('visibilitychange',L.handlers.visibilitychange);
 ['pagehide','blur','beforeunload','fullscreenchange'].forEach(ev=>window.addEventListener(ev,L.handlers[ev]));
 ['contextmenu','copy'].forEach(ev=>document.addEventListener(ev,L.handlers[ev],true));
 document.addEventListener('click',L.handlers.click,true);
 if(fsWanted&&document.documentElement.requestFullscreen){
  document.documentElement.requestFullscreen().then(()=>{L.graceUntil=Date.now()+2000})
   .catch(()=>{L.fsWanted=false})}
 return L}

/* Stage 136: level completion certificate. Rendered on a canvas
   on-device: downloadable PNG + Web Share where supported. */
function certificateName(){
 const A=window.MF_AUTH,u=A&&A.user&&A.user();
 /* the public profile name is the one the user chose to show;
    the Auth displayName can be stale from another device */
 const pd=A&&A.profileData&&A.profileData();
 return (pd&&pd.name)||(u&&u.displayName)||(()=>{try{return localStorage.getItem('mf.displayName')||''}catch(e){return ''}})()}
function certificateHTML(lv,pct){
 const cert=(state.certificates||{})[lv]||{};
 return `<div class="cert-box" data-cert="${lv}">
  <h3>${icon('trophy','section-icon')} شهادة إتمام مستوى ${lv}</h3>
  <p class="muted">شهادة إتمام من MF بنتيجتك في امتحان المستوى.</p>
  <label class="cert-name-label" for="certName-${lv}">الاسم اللي يظهر على الشهادة</label>
  <input id="certName-${lv}" class="cert-name" type="text" maxlength="60" autocomplete="name"
   value="${esc(cert.nameAt?cert.name:(cert.name||certificateName()))}" placeholder="اكتب اسمك">
  <p class="cert-actions">
   <button type="button" class="btn gold" data-cert-download="${lv}" data-pct="${pct}">${icon('download')} نزّل الشهادة</button>
   <button type="button" class="btn ghost" data-cert-share="${lv}" data-pct="${pct}">${icon('share')} شاركها</button>
  </p></div>`}
function drawCertificate(lv,pct,name){
 pct=Math.round(Math.min(100,Math.max(0,+pct||0)));
 name=String(name||'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,60);
 return new Promise((resolve,reject)=>{
  const W=1600,H=1131,cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const x=cv.getContext('2d');if(!x){reject(new Error('canvas'));return}
  const navy='#0b2a5b',gold='#c99700',gold2='#e3b505',ink='#16233a',muted='#5b6b82';
  x.fillStyle='#fdfbf5';x.fillRect(0,0,W,H);
  x.strokeStyle=navy;x.lineWidth=10;x.strokeRect(36,36,W-72,H-72);
  x.strokeStyle=gold;x.lineWidth=3;x.strokeRect(58,58,W-116,H-116);
  x.fillStyle=navy;x.fillRect(36,36,W-72,14);x.fillStyle=gold2;x.fillRect(36,H-50,W-72,14);
  const center=(txt,y,font,color)=>{x.font=font;x.fillStyle=color;x.textAlign='center';
   x.textBaseline='middle';x.fillText(txt,W/2,y)};
  const fit=(txt,maxW,weight,size,family)=>{let s=size;
   x.font=`${weight} ${s}px ${family}`;
   while(x.measureText(txt).width>maxW&&s>12){s-=2;x.font=`${weight} ${s}px ${family}`}return x.font};
  const finish=logo=>{
   if(logo){const lh=170,lw=lh*logo.width/logo.height;x.drawImage(logo,(W-lw)/2,78,lw,lh)}
   const serif='"Playfair Display", "Cormorant Garamond", Georgia, serif';
   center('CERTIFICAT D\u2019ACCOMPLISSEMENT',372,fit('CERTIFICAT D\u2019ACCOMPLISSEMENT',1280,'700',76,serif),navy);
   x.fillStyle=gold;x.fillRect(W/2-190,424,380,4);
   center('La plateforme MF certifie que',486,'italic 600 44px '+serif,ink);
   const nm=name||'Apprenant MF';
   /* Arabic names need RTL bidi order on the (LTR) certificate */
   x.direction=/[\u0600-\u06ff]/.test(nm)?'rtl':'ltr';
   center(nm,570,fit(nm,1240,'700',82,serif),ink);
   x.direction='ltr';
   center(`a achevé avec succès le niveau ${lv} de français`,650,
    fit(`a achevé avec succès le niveau ${lv} de français`,1300,'600',48,serif),ink);
   center('et a réussi l\u2019examen de fin de niveau',706,'italic 600 42px '+serif,muted);
   center(`Résultat : ${pct} %`,782,'700 54px '+serif,gold);
   const certD=(state.certificates&&state.certificates[lv]&&state.certificates[lv].date)?new Date(state.certificates[lv].date+'T12:00:00'):new Date();
   const date=certD.toLocaleDateString('fr-FR',{year:'numeric',month:'long',day:'numeric'});
   center(`Délivré le ${date}`,852,'600 38px '+serif,muted);
   center('MF FRANÇAIS',1012,'700 36px '+serif,navy);
   cv.toBlob(b=>b?resolve(b):reject(new Error('blob')),'image/png')};
  /* perf audit: Playfair is certificate-only, so its stylesheet is
     injected here instead of blocking first paint for every visitor
     (removed from the entry Google Fonts URL in index.html). */
  const fontCss=new Promise(res=>{if(document.querySelector('link[data-mf-cert-font]'))return res();
   const l=document.createElement('link');l.rel='stylesheet';l.dataset.mfCertFont='1';
   l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap';
   l.onload=l.onerror=()=>res();setTimeout(res,3000);document.head.appendChild(l)});
  const ready=fontCss.then(()=>(document.fonts&&document.fonts.load)?Promise.all([
   document.fonts.load('700 76px "Playfair Display"'),
   document.fonts.load('italic 600 44px "Playfair Display"'),
   document.fonts.load('600 48px "Playfair Display"')]).catch(()=>{}):Promise.resolve());
  const img=new Image();let im,done;
  const fin=o=>{done||(done=true,finish(o))};
  /* a hung logo/font request must not leave the button disabled
     forever — after 4s draw with whatever arrived (serif fallback) */
  img.onload=()=>{im=img;ready.then(()=>fin(img))};
  img.onerror=()=>ready.then(()=>fin());
  setTimeout(()=>fin(im),4000);
  img.src='assets/logo-mf-book.png?v='+MF_BUILD})}
function wireCertificate(root){
 if(!root)return;
 const get=btn=>{const lv=btn.dataset.certDownload||btn.dataset.certShare;
  const input=root.querySelector('#certName-'+lv);
  return{lv,pct:+btn.dataset.pct||0,name:input?input.value.trim():''}};
 const saveName=(lv,name)=>{state.certificates=state.certificates||{};
  const c=state.certificates[lv];if(c&&c.name!==name){c.name=name;c.nameAt=Date.now();save()}};
 /* a name edit must persist even if the user leaves without
    downloading/sharing (before, only those two clicks saved it) */
 root.querySelectorAll('.cert-box').forEach(box=>{
  const input=box.querySelector('.cert-name');if(!input)return;
  let t=null;input.addEventListener('input',()=>{clearTimeout(t);
   t=setTimeout(()=>saveName(box.dataset.cert,input.value.trim()),600)});
  input.addEventListener('change',()=>saveName(box.dataset.cert,input.value.trim()))});
 const downloadBlob=(lv,blob)=>{const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=`MF-certificate-${lv}.png`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
 root.querySelectorAll('[data-cert-download]').forEach(btn=>btn.onclick=()=>{
  const{lv,pct,name}=get(btn);saveName(lv,name);
  btn.disabled=true;const old=btn.innerHTML;btn.textContent='بنجهّز الشهادة…';
  drawCertificate(lv,pct,name).then(blob=>{downloadBlob(lv,blob);toast('الشهادة نزلت')})
  .catch(()=>toast('الشهادة ما اتعملتش، جرب تاني'))
  .finally(()=>{btn.disabled=false;btn.innerHTML=old})});
 root.querySelectorAll('[data-cert-share]').forEach(btn=>btn.onclick=()=>{
  const{lv,pct,name}=get(btn);saveName(lv,name);
  btn.disabled=true;const old=btn.innerHTML;btn.textContent='بنجهّز الشهادة…';
  let blob=null;
  const text=`J'ai achevé le niveau ${lv} de français sur MF avec un résultat de ${pct} %.`;
  drawCertificate(lv,pct,name).then(async b=>{blob=b;
   const file=new File([blob],`MF-certificate-${lv}.png`,{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[file]}))
    await navigator.share({files:[file],title:`Certificat d'accomplissement ${lv} — MF`,text});
   /* no file-share here: a text-only share looked like the
      certificate itself was shared — download the image instead */
   else{downloadBlob(lv,blob);
    if(navigator.clipboard&&navigator.clipboard.writeText)
     await navigator.clipboard.writeText(text).catch(()=>{});
    toast('نزّلنا الشهادة كصورة — شاركها من جهازك')}})
  .catch(e=>{if(e&&e.name==='AbortError')return;
   /* share can also fail after the async canvas render outlives
      the tap's activation window (Safari) — fall back to download */
   if(blob){downloadBlob(lv,blob);
    try{navigator.clipboard.writeText(text).catch(()=>{})}catch(_){}
    toast('نزّلنا الشهادة كصورة — شاركها من جهازك')}
   else toast('المشاركة ما تمتش، نزّل الشهادة وشاركها بنفسك')})
  .finally(()=>{btn.disabled=false;btn.innerHTML=old})})}
function viewExam(lv){if(!D[lv])return view404();
 /* DELF/DALF-style sections with per-skill scoring + countdown timer */
 const ex=[],usedV=new Set(),usedG=new Set();
 for(let i=0;i<6;i++)ex.push(vocabExercise(lv,usedV));
 for(let i=0;i<6;i++)ex.push(grammarExercise(lv,usedG));
 ex.push(...listeningDocExercises(lv,2));
 ex.push(...readingDocExercises(lv,2,3));
 /* Fairness: bespoke lesson exercises that ask about that lesson's
    dialogue/reading («في الحوار…», «حسب القراءة…») must not enter the
    level exam without their text — the exam shows neither, so they
    tested memory of one lesson, not the level (12-24 such items per
    level pool). Exclude context-dependent items from the exam pool;
    the listening/reading document questions above already carry
    their document/passage inside the exam. */
 const CONTEXT_Q=/في الحوار|حسب الحوار|الحوار بيقول|في القراءة|حسب القراءة|في النص|حسب النص|من النص|النص بيقول|في الدرس|حسب الدرس|في الوحدة|حسب الوحدة/;
 const bespoke=[];D[lv].units.forEach(u=>{(u.bespokeExercises||[]).forEach(e=>{if(e.options)bespoke.push(e)})});
 /* Exam audit: dedupe by prompt alone collapsed every generic
    «أي جملة صح؟» item (up to 34) into the last unit's one, shrinking
    the pool 96-120 -> 84-117 and biasing it. Dedupe by prompt+options,
    then sample preferring distinct prompt texts in one exam. */
 const bespokePool=[...new Map(bespoke.filter(e=>!e.audio&&!e.audioText&&!CONTEXT_Q.test(String(e.q).replace(/<[^>]+>/g,'')))
  .map(e=>[e.q+'|'+e.options.join('|'),e])).values()];
 /* seed with the prompts already in the exam (tags stripped):
    bespoke items repeat grammar-quiz and vocab prompts verbatim
    (one B1 item, plus «ما معنى…؟» items), so an exam could ask
    the same question twice (~2-8 per 1000 simulated exams) */
 const bespokePick=[],seenPrompt=new Set(ex.map(e=>e.q.replace(/<[^>]+>/g,'')));
 for(const e of shuffle(bespokePool.slice())){
  if(bespokePick.length>=4)break;
  const pq=e.q.replace(/<[^>]+>/g,'');
  if(seenPrompt.has(pq))continue;
  seenPrompt.add(pq);bespokePick.push(e)}
 for(const e of bespokePool){if(bespokePick.length>=4)break;
  if(!bespokePick.includes(e))bespokePick.push(e)}
 bespokePick.forEach(e=>ex.push({...e,lv,skill:'mixed',balanceOpts:true}));
 while(ex.length<28)ex.push(grammarExercise(lv,usedG)); /* pool guard, keeps 28 */
 const prod=sample(D[lv].units,1)[0];
 const minutes={A1:25,A2:30,B1:35,B2:45,C1:50,C2:50}[lv];
 const examName=lv[0]==='C'?'DALF':'DELF';
 /* Build252 document-length audit, extended to A1/A2/B1/C2: state MF
    document lengths against the real DELF/DALF ones per level, and the
    once/twice rule in this exam (B2/C1 long twice + short once;
    A1/A2/B1/C2 every document twice, as in the real papers). */
 const docNote={
  A1:'استماع على <strong>وثيقتين مؤلفتين</strong> (63–114 كلمة، حوالي 23–42 ثانية للوثيقة) كل واحدة تتسمع <strong>مرتين بس</strong>، و3 أسئلة عليها — في الحقيقي 3 أو 4 وثائق قصيرة جدًا (حوالي 45–50 كلمة) تتسمع مرتين، فوثيقة MF أطول من الوثيقة الواحدة الحقيقية بس عدد الوثائق أقل. وقراءة على <strong>نصين</strong> (156–165 كلمة) — في الحقيقي 4 أو 5 وثائق قصيرة من الحياة اليومية، فنص MF أطول من الوثيقة الواحدة وعدد النصوص أقل.',
  A2:'استماع على <strong>وثيقتين مؤلفتين</strong> (79–141 كلمة، حوالي 25–49 ثانية للوثيقة) كل واحدة تتسمع <strong>مرتين بس</strong>، و3 أسئلة عليها — في الحقيقي 3 أو 4 وثائق قصيرة تتسمع مرتين، منها رسالة صوتية 70–80 كلمة، فوثائق MF قريبة من طول الحقيقي بس عددها أقل. وقراءة على <strong>نصين</strong> (168–173 كلمة) — في الحقيقي 3 أو 4 وثائق قصيرة من الحياة اليومية، فنص MF أطول من الوثيقة الواحدة وعدد النصوص أقل.',
  B1:'استماع على <strong>وثيقة طويلة</strong> (231–265 كلمة، حوالي دقيقة وتلت لدقيقة ونص) و<strong>وثيقة أقصر</strong> (129–130 كلمة)، والاتنين يتسمعوا <strong>مرتين بس</strong> و3 أسئلة على كل واحدة — في الحقيقي 3 وثائق من دقيقة لدقيقتين للواحدة وكلها تتسمع مرتين، وMF بتاخد وثيقتين من التلاتة. وقراءة على <strong>نصين</strong> (283–322 كلمة) — في الحقيقي نصين 300–350 كلمة ووثائق قصيرة للمقارنة، فطول نص MF قريب من الحقيقي.',
  B2:'استماع على <strong>وثيقة طويلة</strong> (369–422 كلمة، حوالي دقيقتين وربع لدقيقتين ونص) تتسمع <strong>مرتين بس</strong>، و<strong>وثيقة قصيرة</strong> (125–128 كلمة، حوالي 45 ثانية) تتسمع <strong>مرة واحدة بس</strong>، و3 أسئلة على كل واحدة — زي قاعدة الحقيقي: وثيقتين طوال مرتين و3 وثائق قصيرة مرة واحدة، وMF بتاخد واحدة من كل نوع. وقراءة على <strong>نصين طوال</strong> (416–426 كلمة) — في الحقيقي نصين 425–450 كلمة وتمرين توصيل آراء بأصحابها.',
  C1:'استماع على <strong>وثيقة طويلة</strong> (560–651 كلمة، حوالي 3.4–3.8 دقيقة) تتسمع <strong>مرتين بس</strong>، و<strong>وثيقة قصيرة</strong> (121–135 كلمة، حوالي 45 ثانية) تتسمع <strong>مرة واحدة بس</strong>، و3 أسئلة على كل واحدة — في الحقيقي الوثيقة الطويلة حوالي 6–8 دقائق مرتين وبعدها وثائق قصيرة مرة واحدة، فطويلة MF أقصر من الحقيقية. وقراءة على <strong>نصين</strong> (483–564 كلمة، مجموعهم قريب من 1000 كلمة) — في الحقيقي نص واحد حوالي 1000 كلمة، وMF مقسماه على نصين.',
  C2:'استماع على <strong>وثيقة طويلة</strong> (518–621 كلمة، حوالي 3.3–3.8 دقيقة) و<strong>وثيقة أقصر</strong> (228–229 كلمة)، والاتنين يتسمعوا <strong>مرتين بس</strong> و3 أسئلة على كل واحدة — في الحقيقي الاستماع تسجيل حوالي 15 دقيقة يتسمع مرتين في الورقة الشفهية، فمحاكاة MF أقصر بكتير وده تدريب على الفهم مش على طول التسجيل الحقيقي. وقراءة على <strong>نصين</strong> (434–573 كلمة، مجموعهم حوالي 1007 كلمة) — في الحقيقي ملف حوالي 2000 كلمة بتكتب منه، فقراءة MF حوالي نص الحقيقي.'}[lv];
 main.innerHTML=`<div class="card"><h2 class="title">${icon('grad','section-icon')} امتحان نهاية مستوى ${lv}</h2>
 <p>محاكاة على نمط ${examName}: <strong>${ex.length} سؤال محسوب</strong> في مفردات وقواعد واستماع وقراءة وأسئلة متنوعة،
 و${docNote} أسئلة الاستماع والقراءة فهم وتفاصيل ومواقف، —
 وبعدها إنتاج كتابي وشفهي على صيغة ${examName} بتقييم ذاتي ومش داخلين في النسبة. بصراحة: دي محاكاة تدريبية أقصر من الامتحان الحقيقي — وثائقها أقصر، وقسما المفردات والقواعد تدريب MF مش ورقتين رسميتين، والكتابة والشفهي من غير مصحّح. الوقت: <strong>${minutes} دقيقة</strong>، ولما يخلص الامتحان هيتسلم لوحده.
 مافيش تصحيح فوري أثناء الامتحان — هتعرف الصح والغلط بعد التسليم بس، وتقدر تغيّر إجابتك قبل ما تسلّم. النجاح في المحاكاة من 50% في المجموع، وبشرط ما تنزلش عن 20% في أي قسم من أقسام المهارات الأربعة (مفردات وقواعد واستماع وقراءة)، والأسئلة المتنوعة داخلة في المجموع، على نفس مبدأ الامتحان الحقيقي (50/100 وحد أدنى لكل قسم). <strong>وبوابة الانتقال في MF أعلى: 70% على الأقل</strong> عشان نرشّح لك المستوى اللي بعده.</p>
 <div class="skill-chips">${['vocab','grammar','listening','reading','writing','speaking'].map(k=>`<span class="pill">${icon(SKILLS[k][1])} ${SKILLS[k][0]}</span>`).join('')}</div>
 <div class="exam-security">${icon('shield','section-icon')}<div><strong>قواعد محاولة الامتحان — اقرا قبل ما تبدأ:</strong>
 <ul><li>أول ما الامتحان يبدأ، ما تخرجش منه وما تبدّلش التبويب أو التطبيق وما تقفلش الصفحة.</li>
 <li>الخروج أو تبديل التبويب <strong>يلغي المحاولة ومش هتتحسب</strong>، ولو رجعت هتبدأ من الأول — زي منصات الامتحانات التعليمية.</li>
 <li>زرار الرجوع وأي رابط لصفحة تانية هيطلب تأكيد، والتأكيد معناه إلغاء المحاولة.</li>
 <li>فقدان تركيز النافذة مرة = تحذير، والتانية = إلغاء. النسخ والقائمة الجانبية وروابط بره الموقع مقفولة أثناء الامتحان.</li>
 <li>بصراحة: دي محاكاة تدريبية على جهازك، والقفل ده بيقلل التشتت وبيخلي المحاولة شبه الحقيقية، لكنه مش مراقبة رسمية ومش بيمنع كل طرق الغش — النتيجة قيمتها إنك تقيس نفسك بصدق.</li></ul>
 <label class="exam-fs"><input type="checkbox" id="examFs"> ادخل وضع ملء الشاشة أثناء الامتحان (اختياري — والخروج منه يلغي المحاولة)</label></div></div>
 <p><button class="btn gold" id="startExam">ابدأ الامتحان (${minutes} دقيقة)</button>
 <a class="btn ghost" href="#/level/${lv}">ارجع لخطة ${lv}</a></p></div>`;
 $('#startExam').onclick=()=>{const fsWanted=!!($('#examFs')&&$('#examFs').checked);
  main.innerHTML=`<h2 class="title">${icon('grad','section-icon')} امتحان ${lv} — محاكاة ${examName}</h2>
  <div class="exam-bar" role="timer" aria-label="الوقت المتبقي">
   <span class="exam-clock">${icon('compass')} <strong id="examClock">${minutes}:00</strong></span>
   <span class="exam-lock-badge">${icon('shield')} وضع الامتحان شغال — الخروج يلغي المحاولة</span>
   <span id="examProgress">جاوبت 0 من ${ex.length}</span>
   <span class="progress" role="progressbar" aria-label="تقدم الامتحان" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="examBar" style="width:0%"></i></span>
   <button class="btn small ghost" id="examSubmit">سلّم دلوقتي</button></div>
  <div id="qBox">${ex.map(exerciseHTML).join('')}</div><div id="qResult"></div>`;
  let submitted=false;const deadline=Date.now()+minutes*60000;let warned=false;
  startExamLock(lv,()=>{submitted=true;clearInterval(timer)},fsWanted);
  const fmt=sec=>`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;
  const ctl=wireExercises($('#qBox'),ex,(c,t,results)=>{
    submitted=true;clearInterval(timer);releaseExamLock();
    const pct=Math.round(c/t*100),scores=skillScores(ex,results);
    const weak=Object.entries(scores).filter(([k,v])=>k!=='mixed'&&v.t&&v.c/v.t<.2);
    const pass=pct>=50&&!weak.length;const gate=pct>=70&&!weak.length;const nextLv=LEVELS[LEVELS.indexOf(lv)+1];
    const prevExam=bestTest('exam-'+lv,pct);
    /* a high earlier score can still be a FAIL (weak section), so
       first-pass XP keys on having passed before (= certificate),
       not on the best score clearing the pass threshold */
    const hadCert=!!(state.certificates&&state.certificates[lv]);
    state.gates=state.gates||{};state.gates[lv]=!!(state.gates[lv]||gate);
    if(pass){state.certificates=state.certificates||{};
     const oldCert=state.certificates[lv];
     /* strictly better only: an equal-pct retake used to re-date
        the certificate to the retake day */
     if(!oldCert||pct>oldCert.pct)state.certificates[lv]={pct,date:today(),
      name:oldCert?(oldCert.nameAt?oldCert.name:(oldCert.name||certificateName())):certificateName(),
      nameAt:(oldCert&&oldCert.nameAt)||0}}
    save();
    if(pass)xpAward(hadCert?prevExam:null,100,50,'لامتحان المستوى');
    const bank=examBank(lv);
    const wp=bank?sample(bank.writing,1)[0]:null;
    const writeKey='exam-'+lv+'-'+(wp?Math.abs([...JSON.stringify(wp)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7))%100000:0),wr=state.writing[writeKey]||{text:'',checks:[]};
    const op=bank?sample(bank.oral,1)[0]:null;
    $('#qResult').innerHTML=`<div class="card"><div class="celebrate" style="text-align:center">${icon(pass?'trophy':'heart')}</div>
    <h3 style="text-align:center">${pass?'ناجح في محاكاة MF!':'لسه ما نجحتش في المحاكاة'} — ${c}/${t} (${pct}%)</h3>
    <h4>نتيجتك في كل قسم محسوب (مقارنة تقريبية بـ25 زي ${examName}؛ الكتابة والشفهي تقييم ذاتي بره النسبة)</h4>${skillBarsHTML(scores)}
    ${weak.length?`<p class="feedback no">قسم محسوب نزل عن 20%: ${weak.map(([k])=>SKILLS[k][0]).join('، ')} — في الامتحان الحقيقي ده معناه رسوب حتى لو المجموع عالي. ركّز عليها وارجع.</p>`:''}
    ${pct<50?`<p class="muted">المجموع أقل من 50% — راجع وحدات ${lv} بالترتيب وحاول تاني.</p>`:''}
    ${gate?`<p class="feedback ok">عدّيت بوابة الانتقال (70% على الأقل)${nextLv?` — جاهز تطلع لمستوى ${nextLv}`:' — ده أعلى مستوى، كمّل قراءة وممارسة'}.</p>`
      :pass?`<p class="feedback">نجحت في المحاكاة، بس لسه ما عدّيتش بوابة الانتقال 70% — راجع أضعف مهاراتك وأعد الامتحان قبل ما تطلع للمستوى اللي بعده.</p>`:''}
    ${pass?certificateHTML(lv,Math.max(pct,(state.certificates[lv]||{}).pct||0)):''}
    <div style="text-align:start"><h3>${icon('pen','section-icon')} إنتاج كتابي (زي ${examName})</h3>
    ${wp?writingPromptHTML(lv,wp):`<p>${esc(prod.writing?.prompt||'')}</p>`}
    <p class="muted">التقييم هنا ذاتي بقائمة المراجعة، مش تصحيح مصحّح رسمي.</p>
    <textarea id="examWrite" rows="8" maxlength="8000" aria-label="إنتاجك الكتابي" placeholder="Écris ici…">${esc(wr.text)}</textarea>
    <p class="muted"><span id="examWordCount">0 كلمة</span> · <span id="examWordTarget"></span> · <span id="examSaved">${wr.text?'محفوظ على جهازك':'بيتحفظ لوحده على جهازك وانت بتكتب'}</span></p>
    <div class="check-list" id="examChecks"></div>
    ${wp?'':`<details><summary>نموذج إجابة للمراجعة الذاتية</summary><p class="fr" lang="fr">${esc(prod.writing?.model||'')}</p></details>`}
    <h3>${icon('mic','section-icon')} إنتاج شفهي بمؤقت تحضير (زي ${examName})</h3>
    ${op?oralHTML(lv,op):`<p>اتكلم دقيقتين عن موضوع الوحدة «${esc(prod.titleAr)}» من غير ما تقرا، وسجّل نفسك من صفحة النطق وقارن.</p>`}
    <p><a class="btn small" href="#/pronunciation/${lv}">افتح مدرب النطق وسجّل نفسك</a></p></div>
    <p><a class="btn" href="#/level/${lv}">خطة مستوى ${lv}</a>
    ${gate&&nextLv?`<a class="btn gold" href="#/level/${nextLv}">اطلع للمستوى اللي بعده (${nextLv})</a>`:''}</p></div>`;
    wireWritingBox(writeKey,'#examWrite','#examWordCount','#examSaved','#examChecks',
     ['جاوبت على المطلوب في السؤال كله','وصلت للحد الأدنى لعدد الكلمات المطلوب','راجعت الاتفاق والتصريف','استخدمت روابط بين الجمل','كل جملة بتبدأ بحرف كبير وبتنتهي بنقطة'],{min:wp?.words[0]});
    if(wp)wireWordTarget('#examWrite','#examWordTarget',wp.words[0],wp.words[1]);
    if(op)wireOral($('#qResult'),op.prep,op.speak);
    wireCertificate($('#qResult'));
    $('#qResult').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})},
   {exam:true,onProgress:(a,t)=>{const el=$('#examProgress');if(el)el.textContent=`جاوبت ${a} من ${t}`;
     const bar=$('#examBar');if(bar){bar.style.width=Math.round(a/t*100)+'%';
      bar.parentElement.setAttribute('aria-valuenow',String(Math.round(a/t*100)))}}});
  const timer=setInterval(()=>{const remain=Math.ceil((deadline-Date.now())/1000);
    const clock=$('#examClock');if(!clock){clearInterval(timer);return}
    clock.textContent=fmt(Math.max(0,remain));
    if(remain<=60&&remain>0&&!warned){warned=true;toast('فاضل دقيقة واحدة على نهاية الامتحان')}
    if(remain<=0){clearInterval(timer);if(!submitted){toast('خلص الوقت — اتسلم الامتحان');ctl.finishAll()}}},250);
  onRouteCleanup(()=>clearInterval(timer));
  $('#examSubmit').onclick=()=>{if(examLock)examLock.graceUntil=Date.now()+3000;
   if(confirm(siteLang==='en'?'Submit the exam now? Unanswered questions will count as wrong.':'تسلم الامتحان دلوقتي؟ الأسئلة اللي ما اتجاوبتش هتتحسب غلط.'))ctl.finishAll();
   else if(examLock)examLock.graceUntil=Date.now()+1200}}}


/* ===== Stage 57: section exams in every section, every level =====
   امتحان مستقل لكل قسم: مفردات/قواعد/استماع/قراءة/تصريف/شامل مصغر،
   ونتيجة محفوظة لكل قسم. Audit: listening/reading authored docs
   (12/10 questions) repeat every attempt, so UI copy must not claim
   new/different questions for section exams. */
const SECTION_EXAMS={
 vocab:{name:'امتحان المفردات',icon:'book',n:20,desc:'20 سؤال من كلمات المستوى كلها، بأسئلة متغيرة بالسحب العشوائي.'},
 grammar:{name:'امتحان القواعد',icon:'blocks',n:20,desc:'20 سؤال من قواعد وحدات المستوى الاثنتاشر.'},
 listening:{name:'امتحان الاستماع',icon:'headphones',n:15,desc:'5 وثائق استماع، و3 أسئلة على كل وثيقة.'},
 reading:{name:'امتحان القراءة والفهم',icon:'book',n:15,desc:'3 نصوص بأسئلة فهم وصح/غلط مع التبرير.'},
 conjugation:{name:'امتحان التصريف',icon:'repeat',n:20,desc:'20 سؤال تصريف أفعال في الأزمنة المناسبة لمستواك.'},
 mixed:{name:'امتحان شامل مصغر',icon:'grad',n:30,desc:'30 سؤال من المهارات الأربع بوثائق استماع ونصوص قراءة كاملة، تدريب قبل امتحان نهاية المستوى.'}};
/* Build252 section-exam document lengths/rules by level (see docNote
   in viewExam), extended to every level: authored long/short docs
   (B2/C1 short once only; A1/A2/B1/C2 all twice) + one generated
   short dialogue doc as the fifth listening document. */
function sectionDesc(lv,kind){
 if(kind==='listening'){
  if(lv==='B2')return '5 وثائق: وثيقتين طوال (369–422 كلمة) تتسمع كل واحدة مرتين بس، ووثيقتين قصيرتين (125–128 كلمة) مرة واحدة بس، ووثيقة حوار قصيرة مرتين، و3 أسئلة على كل وثيقة — زي قاعدة DELF B2: الطويل مرتين والقصير مرة واحدة.';
  if(lv==='C1')return '5 وثائق: وثيقتين طوال (560–651 كلمة، أقصر من وثيقة DALF الطويلة 6–8 دقائق) تتسمع كل واحدة مرتين بس، ووثيقتين قصيرتين (121–135 كلمة) مرة واحدة بس، ووثيقة حوار قصيرة مرتين، و3 أسئلة على كل وثيقة.';
  if(lv==='A1')return '5 وثائق: 4 وثائق مؤلفة (63–114 كلمة) ووثيقة حوار قصيرة، كل واحدة تتسمع مرتين بس زي DELF A1، و3 أسئلة على كل وثيقة — في الحقيقي الوثيقة الواحدة حوالي 45–50 كلمة وعدد الوثائق 3 أو 4.';
  if(lv==='A2')return '5 وثائق: 4 وثائق مؤلفة (79–141 كلمة) ووثيقة حوار قصيرة، كل واحدة تتسمع مرتين بس زي DELF A2، و3 أسئلة على كل وثيقة.';
  if(lv==='B1')return '5 وثائق: وثيقتين طوال (231–265 كلمة) ووثيقتين أقصر (129–130 كلمة) ووثيقة حوار قصيرة، كل واحدة تتسمع مرتين بس زي DELF B1، و3 أسئلة على كل وثيقة.';
  return '5 وثائق: وثيقتين طوال (518–621 كلمة) ووثيقتين أقصر (228–229 كلمة) ووثيقة حوار قصيرة، كل واحدة تتسمع مرتين بس، و3 أسئلة على كل وثيقة — في الحقيقي تسجيل حوالي 15 دقيقة مرتين، فده تدريب أقصر بكتير.'}
 if(kind==='reading'){
  if(lv==='B2')return 'نصين طوال (416–426 كلمة، قريب من نصي DELF B2 اللي 425–450 كلمة) ونص تالت أقصر، بأسئلة فهم وصح/غلط مع التبرير.';
  if(lv==='C1')return 'نصين (483–564 كلمة، مجموعهم قريب من نص DALF الواحد اللي حوالي 1000 كلمة) ونص تالت أقصر، بأسئلة فهم وصح/غلط مع التبرير.';
  if(lv==='A1')return 'نصين مؤلفين (156–165 كلمة) ونص تالت أقصر، بأسئلة فهم وصح/غلط مع التبرير — في الحقيقي 4 أو 5 وثائق قصيرة من الحياة اليومية.';
  if(lv==='A2')return 'نصين مؤلفين (168–173 كلمة) ونص تالت أقصر، بأسئلة فهم وصح/غلط مع التبرير — في الحقيقي وثائق قصيرة من الحياة اليومية وعددها أكبر.';
  if(lv==='B1')return 'نصين مؤلفين (283–322 كلمة، قريب من نصي DELF B1 اللي 300–350 كلمة) ونص تالت أقصر، بأسئلة فهم وصح/غلط مع التبرير.';
  return 'نصين مؤلفين (434–573 كلمة، مجموعهم حوالي 1007 كلمة) ونص تالت أقصر، بأسئلة فهم وصح/غلط مع التبرير — في الحقيقي ملف حوالي 2000 كلمة، فده حوالي نصه.'}
 return SECTION_EXAMS[kind].desc}
function dedupeEx(list,n){const seen=new Set(),out=[];
 for(const ex of list){const k=(ex.q+'|'+(ex.audioText||'')+'|'+(ex.passage||'').slice(0,80)).replace(/<[^>]+>/g,'');
  if(seen.has(k))continue;seen.add(k);out.push(ex);if(out.length>=n)break}
 return out}
function conjugationExercise(lv){const verbs=Object.keys(VERBS);
 /* Conjugation audit: tenses were drawn uniformly, so half of an A1
    exam was imperative and ~2 of 20 B2 questions were the rare
    subjonctif passé, while présent got the same weight as both.
    Weighted by level instead (core tenses first, rare ones present
    but light). pouvoir (no imperative) redraws only the tense —
    redrawing verb+tense halved its A1 frequency. */
 const tenseWeights={
  A1:[['present',4],['imperatif',1]],
  A2:[['present',3],['passe',3],['imparfait',2],['futur',2],['imperatif',1]],
  B1:[['present',2],['passe',2],['imparfait',2],['futur',1],['conditionnel',2],['subjonctif',2],['plusque',1],['futurant',1],['imperatif',1]],
  B2:[['present',1],['passe',1],['imparfait',1],['futur',1],['conditionnel',2],['subjonctif',2],['plusque',1],['futurant',1],['condpasse',1],['subjpasse',1],['imperatif',1]],
  C1:[['present',1],['passe',1],['imparfait',1],['futur',1],['conditionnel',2],['subjonctif',2],['plusque',1],['futurant',1],['condpasse',2],['subjpasse',2],['imperatif',1]],
  C2:[['present',1],['passe',1],['imparfait',1],['futur',1],['conditionnel',2],['subjonctif',2],['plusque',1],['futurant',1],['condpasse',2],['subjpasse',2],['imperatif',1]]}[lv]||[['present',1]];
 const pickTense=noImp=>{const pool=tenseWeights.filter(([t])=>!noImp||t!=='imperatif');
  let r=Math.random()*pool.reduce((s,[,w])=>s+w,0);
  for(const[t,w]of pool){if((r-=w)<0)return t}return pool[0][0]};
 const v=sample(verbs,1)[0],tense=pickTense(v==='pouvoir');
 const forms=VERBS[v][tense];
 const i=Math.floor(Math.random()*forms.length);
 const opts=conjOptions(v,tense,i,lv);
 const person=tense==='imperatif'?['tu','nous','vous'][i]:PERSONS[i];
 return{q:`صرف <span class="fr" lang="fr">${v}</span> (${VERB_BASE[v].ar}) في ${TENSES[tense][0]} مع <span class="fr" lang="fr">${person}</span>:`,
  options:opts,answer:opts.indexOf(forms[i]),why:`الصواب: ${forms[i]}.`,lv,skill:'grammar'}}
function sectionExamQuestions(lv,kind){
 const used=new Set();
 const gen=(fn,count)=>dedupeEx(Array.from({length:count*3},()=>fn(used)),count);
 if(kind==='vocab')return gen(u=>vocabExercise(lv,u),20);
 if(kind==='grammar')return gen(u=>grammarExercise(lv,u),20);
 if(kind==='listening')return listeningDocExercises(lv,5);
 if(kind==='reading')return readingDocExercises(lv,3,5);
 if(kind==='conjugation')return gen(()=>conjugationExercise(lv),20);
 /* mixed stays sectioned like DELF so each document keeps its questions */
 return [...shuffle([...gen(u=>vocabExercise(lv,u),8),...gen(u=>grammarExercise(lv,u),8)]),
  ...listeningDocExercises(lv,2),...readingDocExercises(lv,2,4)]}
/* p = current writing/oral prompt, excluded on «موضوع تاني» redraw
   (3 prompts/level, so an unexcluded redraw repeated it 33%) */

/* Stage 302: sub-level exam rebuilt as a strong 60-question
   DELF/DALF-style paper (user order: 20 was too light to move up a
   sub-level). Sections in exam order, questions ONLY from the
   sub-level's 4 units, 12 per section:
   - listening: the 4 unit dialogues as documents, heard twice
     only (doc player), 3 questions per document;
   - reading: the 4 deep readings with their authored comprehension
     questions (data/reading-comp.js, 3 per unit);
   - vocabulary: 12 words (3 per unit), mixed directions;
   - grammar: 12 grammar-quiz items (3 per unit);
   - mixed: 12 bespoke/deep-exercise items (3 per unit),
     context-dependent items excluded exactly as in the level exam.
   Exam mode (no feedback until submit), timed, pass = 70% overall
   AND no section under 20% (same gate principle as the level
   exam), best score saved as tests['sub-<lv>-<n>']. */
const SUB_EXAM_MINUTES={A1:60,A2:65,B1:70,B2:80,C1:90,C2:90};
function subExamQuestions(lv,n){
 const g=subGroups(lv)[n-1],ids=new Set(g.units.map(u=>u.id)),ex=[],seen=new Set();
 const add=e=>{if(!e||!Array.isArray(e.options)||e.options.length<2
   ||e.answer<0||e.answer>=e.options.length||!e.why)return false;
  if(new Set(e.options.map(o=>String(o).trim())).size!==e.options.length)return false;
  const k=(e.skill||'')+'|'+String(e.q).replace(/<[^>]+>/g,'')+'|'+e.options.join('|');
  if(seen.has(k))return false;seen.add(k);ex.push(e);return true};
 const CONTEXT_Q=/في الحوار|حسب الحوار|الحوار بيقول|في القراءة|حسب القراءة|في النص|حسب النص|من النص|النص بيقول|في الدرس|حسب الدرس|في الوحدة|حسب الوحدة/;
 /* 1) Listening — 4 dialogue documents x 3 questions, twice only */
 g.units.forEach(u=>{const deep=deepUnit(lv,u.id);
  const lines=(deep&&deep.dialogue)||[];
  if(lines.length<4)return;
  sample(lines,3).forEach((line,i)=>{
   const others=lines.filter(d=>d[1]!==line[1]);
   let e;
   if(i===1){const opts=optsFor(line[1],others.map(d=>d[1]));
    e={q:'حسب وثيقة الاستماع، إيه الجملة اللي اتقالت فعلًا؟',options:opts,
     answer:opts.indexOf(line[1]),
     why:`الجملة اللي اتقالت: «${line[1]}» ومعناها: ${line[2]}`,lv,skill:'listening',unit:u.id}}
   else{const opts=optsFor(line[2],others.map(d=>d[2]));
    e={q:i===0?'اسمع الوثيقة واختار المعنى الصح للجملة اللي سمعتها:'
      :'حسب وثيقة الاستماع، إيه المعنى الصح للي اتقال؟',options:opts,
     answer:opts.indexOf(line[2]),
     why:`الجملة كانت: «${line[1]}» ومعناها: ${line[2]}`,lv,skill:'listening',unit:u.id}}
   if(i===0){e.doc=lines.map(d=>d[1]);e.docPlays=2;e.docKind='short';
    e.docTitle='حوار وحدة '+u.id+' — '+u.titleAr}
   else e.docRef=true;
   add(e)})});
 /* 2) Reading — 4 deep readings x 3 authored comprehension questions */
 g.units.forEach(u=>{const deep=deepUnit(lv,u.id);
  const passage=(deep&&deep.reading&&deep.reading.t)||u.reading.fr;
  const rc=((window.MF_RC||{})[lv]||{})[u.id]||[];
  rc.slice(0,3).forEach((r,i)=>add({
   q:(i?'<span class="muted">نفس النص اللي فوق.</span><br>':'')
     +esc(r[0]),options:r[1],answer:r[2],why:r[3],lv,skill:'reading',unit:u.id,
   ...(i===0?{passage}:{})}))});
 /* 3) Vocabulary — 12 words, 3 per unit, mixed directions */
 const words=levelWords(lv).filter(w=>ids.has(w.unit));
 const usedW=new Set();let vIdx=0;
 const vocabQ=(w,unit)=>{const type=vIdx++%3;
  if(type===1){const pool=words.filter(x=>x.fr!==w.fr&&x.ar!==w.ar).map(x=>x.fr);
   const opts=currOpts(w.fr,pool.length>300?sample(pool,300):pool,true);
   return{q:`إزاي تقول «${esc(w.ar)}» بالفرنساوي؟`,options:opts,
    answer:opts.indexOf(w.fr),why:`الإجابة: ${w.fr} — معناها «${w.ar}».`,
    lv,skill:'vocab',unit,noBalance:true}}
  const pool=words.filter(x=>x.fr!==w.fr&&(x.base||x.fr)!==(w.base||w.fr)).map(x=>x.ar);
  const opts=currOpts(w.ar,pool.length>300?sample(pool,300):pool,true);
  return{q:type===2&&w.ex
    ?`في جملة <span class="fr" lang="fr">«${esc(w.ex)}»</span> كلمة <span class="fr" lang="fr">${esc(w.fr)}</span> معناها إيه؟`
    :`ما معنى <span class="fr" lang="fr">${esc(w.fr)}</span>؟`,
   options:opts,answer:opts.indexOf(w.ar),
   why:`«${w.fr}» معناها «${w.ar}».`,lv,skill:'vocab',unit,noBalance:true}};
 g.units.forEach(u=>{const uw=words.filter(w=>w.unit===u.id);
  /* coverage: at least one of the unit's 15 core words in every
     paper, not only deep-vocab bulk */
  const coreFr=new Set((u.vocab||[]).map(w=>w.fr));
  const core=uw.filter(w=>coreFr.has(w.fr));
  if(core.length)add(vocabQ(pickUnused(core,usedW,x=>x.fr),u.id));
  for(let i=ex.filter(e=>e.skill==='vocab'&&e.unit===u.id).length;i<3&&uw.length;i++)
   add(vocabQ(pickUnused(uw,usedW,x=>x.fr),u.id))});
 /* 4) Grammar — 12 quiz items, 3 per unit */
 g.units.forEach(u=>{const pool=shuffle((u.grammar.quiz||[]).slice());
  pool.slice(0,3).forEach(q=>add({q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,
   options:q.o,answer:q.a,why:q.why,lv,skill:'grammar',unit:u.id}))});
 /* 5) Mixed — 12 bespoke/deep items, 3 per unit, no unseen context */
 const allPhrases=g.units.flatMap(u=>((deepUnit(lv,u.id)||{}).phrases)||[]);
 const mixedPool=u=>{const deep=deepUnit(lv,u.id);
  return shuffle([...(u.bespokeExercises||[])
    .filter(e=>e.options&&!e.audio&&!e.audioText
     &&!CONTEXT_Q.test(String(e.q).replace(/<[^>]+>/g,'')))
    .map(e=>({...e,lv,skill:'mixed',unit:u.id})),
   ...((deep&&deep.exercises)||[])
    .map(e=>({q:e[0],options:e[1],answer:e[2],why:e[3],lv,skill:'mixed',unit:u.id})),
   /* unit phrases (10 per unit) join the pool so the paper also
      covers the spoken expressions of every unit */
   ...((deep&&deep.phrases)||[]).map((ph,i)=>{
    if(i%2){const opts=optsFor(ph[0],allPhrases.filter(x=>x[0]!==ph[0]&&x[1]!==ph[1]).map(x=>x[0]));
     return{q:`إزاي تقول «${esc(ph[1])}» بالفرنساوي؟`,options:opts,
      answer:opts.indexOf(ph[0]),why:`الإجابة: ${ph[0]} — معناها «${ph[1]}».`,
      lv,skill:'mixed',unit:u.id}}
    const opts=optsFor(ph[1],allPhrases.filter(x=>x[0]!==ph[0]).map(x=>x[1]));
    return{q:`إيه معنى <span class="fr" lang="fr">«${esc(ph[0])}»</span>؟`,options:opts,
     answer:opts.indexOf(ph[1]),why:`«${ph[0]}» معناها «${ph[1]}».`,
     lv,skill:'mixed',unit:u.id}})])};
 const mixedLeft=[];
 g.units.forEach(u=>{let got=0;
  for(const e of mixedPool(u)){if(got>=3){mixedLeft.push(e);continue}
   if(add(e))got++}});
 /* Backfill guard: pools above hold far more than 60, but never
    ship a short paper if a data file ever fails to load. */
 let guard=0;
 while(ex.length<60&&guard++<200){
  const e=mixedLeft.shift();
  if(e){add(e);continue}
  const w=pickUnused(words,usedW,x=>x.fr);if(!w)break;add(vocabQ(w,w.unit))}
 return ex.slice(0,60)}
function viewSubExam(lv,n,pills){
 const en=siteLang==='en',g=subGroups(lv)[n-1],ex=subExamQuestions(lv,n);
 const best=state.tests['sub-'+lv+'-'+n],minutes=SUB_EXAM_MINUTES[lv]||60;
 const examName=lv[0]==='C'?'DALF':'DELF';
 main.innerHTML=`<h2 class="title">${icon('grad','section-icon')} ${en?'Sub-level exam':'امتحان المرحلة الفرعية'} <bdi dir="ltr">${g.code}</bdi></h2>
 <p class="muted">${en?'A strong 60-question exam in '+examName+' style, from units '+g.from+'–'+g.to+' of '+lv+' only: 12 listening (4 dialogue documents, heard twice only), 12 reading (4 texts with comprehension questions), 12 vocabulary, 12 grammar and 12 mixed questions. Time: '+minutes+' minutes, then it submits itself. Pass = 70% overall and no section under 20%. No feedback while you answer — you can change answers, and explanations appear after you submit.':'امتحان قوي 60 سؤال على نمط '+examName+'، من وحدات '+g.from+'–'+g.to+' في مستوى '+lv+' بس: 12 استماع (4 وثائق حوار تتسمع مرتين بس)، و12 قراءة وفهم (4 نصوص بأسئلة فهم)، و12 مفردات، و12 قواعد، و12 أسئلة متنوعة. الوقت '+minutes+' دقيقة وبعدها بيتسلم لوحده. النجاح من 70% في المجموع ومن غير أي قسم ينزل عن 20%. مفيش تصحيح أثناء الحل — تقدر تغيّر إجابتك، والشرح بيظهر بعد التسليم.'}${best!=null?' '+(en?'Best score so far: ':'أحسن نتيجة لحد دلوقتي: ')+best+'%.':''}</p>${pills}
 <div class="exam-bar"><span class="exam-clock">${icon('compass')} <strong id="subClock">${minutes}:00</strong></span>
 <span id="subProgress">${en?'Answered':'جاوبت'} 0 ${en?'of':'من'} ${ex.length}</span>
 <span class="progress" role="progressbar" aria-label="${en?'Exam progress':'تقدم الامتحان'}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="subBar" style="width:0%"></i></span>
 <button type="button" class="btn small gold" id="subSubmit">${en?'Submit':'سلّم الامتحان'}</button></div>
 <div id="subBox">${ex.map(exerciseHTML).join('')}</div><div id="subResult"></div>`;
 let submitted=false;const deadline=Date.now()+minutes*60000;let warned=false;
 const ctl=wireExercises($('#subBox'),ex,(c,t,results)=>{
  submitted=true;clearInterval(timer);
  const pct=Math.round(c/t*100),prev=bestTest('sub-'+lv+'-'+n,pct);save();
  const scores=skillScores(ex,results);
  const weak=Object.entries(scores).filter(([,v])=>v.t&&v.c/v.t<.2);
  const pass=pct>=70&&!weak.length;
  if(pass)xpAward(prev,60,70,en?'for the '+g.code+' sub-level exam':'لامتحان المرحلة الفرعية '+g.code);
  const next=n<3?`<a class="btn gold" href="#/lesson/${lv}/${g.to+1}">${en?'Continue to '+lv+'.'+(n+1):'كمّل لمرحلة '+lv+'.'+(n+1)}</a>`
   :`<a class="btn gold" href="#/exam/${lv}">${en?'Level exam '+lv:'امتحان نهاية مستوى '+lv}</a>`;
  $('#subResult').innerHTML=`<div class="card" style="text-align:center">
   <div class="celebrate">${icon(pass?'trophy':'heart')}</div>
   <h3>${en?'Sub-level exam':'امتحان المرحلة الفرعية'} <bdi dir="ltr">${g.code}</bdi>: ${c}/${t} (${pct}%)</h3>
   <h4>${en?'Your score in each section':'نتيجتك في كل قسم'}</h4>${skillBarsHTML(scores)}
   ${weak.length?`<p class="feedback no">${en?'A section fell under 20%: ':'قسم نزل عن 20%: '}${weak.map(([k])=>SKILLS[k]?SKILLS[k][0]:k).join(en?', ':'، ')} — ${en?'in the real exam that means failing even with a high total. Focus on it and retake.':'في الامتحان الحقيقي ده معناه رسوب حتى لو المجموع عالي. ركّز عليه واعمل الامتحان تاني.'}</p>`:''}
   <p class="muted">${pass?(pct>=90?(en?'Excellent — this sub-level is solid.':'ممتاز، المرحلة الفرعية دي بقت قوية عندك.'):(en?'Passed! Review the explanations under the questions you missed, then carry on.':'ناجح! راجع الشرح تحت الأسئلة اللي غلطت فيها وكمل.')):(en?'Not passed yet — review units '+g.from+'–'+g.to+' and take the exam again.':'لسه ما نجحتش — راجع وحدات '+g.from+'–'+g.to+' واعمل الامتحان تاني.')}</p>
   <p><button type="button" class="btn gold" id="subNewExam">${en?'Another exam':'امتحان تاني'}</button>
   ${pass?next:''}
   <a class="btn ghost" href="#/level/${lv}">${en?'Level plan':'خطة المستوى'}</a>
   <a class="btn ghost" href="#/exams/${lv}">${en?'All '+lv+' exams':'كل امتحانات '+lv}</a></p></div>`;
  const nb=$('#subNewExam');if(nb)nb.onclick=()=>viewSubExam(lv,n,pills);
  const sb=$('#subSubmit');if(sb)sb.disabled=true;
  $('#subResult').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})},
  {exam:true,onProgress:(a,t)=>{const el=$('#subProgress');if(el)el.textContent=(en?'Answered ':'جاوبت ')+a+(en?' of ':' من ')+t;
   const bar=$('#subBar');if(bar){bar.style.width=Math.round(a/t*100)+'%';
    bar.parentElement.setAttribute('aria-valuenow',String(Math.round(a/t*100)))}}});
 const fmt=sec=>`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;
 const timer=setInterval(()=>{const remain=Math.ceil((deadline-Date.now())/1000);
  const clock=$('#subClock');if(!clock){clearInterval(timer);return}
  clock.textContent=fmt(Math.max(0,remain));
  if(remain<=60&&remain>0&&!warned){warned=true;toast(en?'One minute left':'فاضل دقيقة واحدة على نهاية الامتحان')}
  if(remain<=0){clearInterval(timer);if(!submitted){toast(en?'Time is up — exam submitted':'خلص الوقت — اتسلم الامتحان');ctl.finishAll()}}},250);
 onRouteCleanup(()=>clearInterval(timer));
 $('#subSubmit').onclick=()=>{const a=ctl.answered();
  if(a<ex.length&&!confirm(en?'You still have '+(ex.length-a)+' unanswered question(s). Submit anyway? Unanswered questions count as wrong.':'لسه ما جاوبتش على '+(ex.length-a)+' سؤال. تسلّم كده؟ اللي ما اتجاوبش هيتحسب غلط.'))return;
  ctl.finishAll()}}
function viewExams(lv,kind,p){
 lv=LEVELS.includes(lv)?lv:(state.placement||'A1');
 const pills=`<nav class="filter-pills lib-pills" aria-label="اختر المستوى">${LEVELS.map(l=>`<a class="btn small ${l===lv?'gold':'ghost'}" href="#/exams/${l}" ${l===lv?'aria-current="page"':''}>${icon(LEVEL_META[l].icon)} ${l}</a>`).join('')}</nav>`;
 if(/^sub[123]$/.test(kind||'')){viewSubExam(lv,+kind[3],pills);return}
 if(!kind||(!SECTION_EXAMS[kind]&&kind!=='writing'&&kind!=='speaking')){
  main.innerHTML=`<h2 class="title">${icon('grad','section-icon')} امتحانات الأقسام — مستوى ${lv}</h2>
  <p class="muted">امتحان مستقل لكل قسم في مستوى ${lv}، ونتيجتك بتتحفظ هنا وفي لوحة تقدمك. اعمل امتحان القسم اللي عايز تقوّيه، وبعدين الامتحان الشامل المصغر، وفي الآخر امتحان نهاية المستوى.</p>${pills}
  <div class="tools bento-grid">${Object.entries(SECTION_EXAMS).map(([k,m])=>{
   const sc=state.tests[`sec-${lv}-${k}`];
   return `<a class="tool" href="#/exams/${lv}/${k}"><span class="tool-icon">${icon(m.icon)}</span>
   <h3>${m.name} ${lv}</h3><p>${sectionDesc(lv,k)}</p>
   ${sc!=null?`<span class="pill">${icon('check')} أحسن نتيجة: ${sc}%</span>`:''}
   <span class="text-link">ابدأ الامتحان ←</span></a>`}).join('')}
   <a class="tool" href="#/pronunciation/${lv}"><span class="tool-icon">${icon('mic')}</span>
   <h3>امتحان النطق ${lv}</h3><p>اتكلم بالفرنساوي وخد نتيجتك بالنسبة المئوية وكلمة كلمة، من ${lv==='A1'?118:120} جملة موقف في المستوى.</p>
   <span class="text-link">صحّح نطقي ←</span></a>
   <a class="tool" href="#/exams/${lv}/writing"><span class="tool-icon">${icon('pen')}</span>
   <h3>امتحان الكتابة ${lv}</h3><p>موضوع كتابة بعدد كلمات ${lv[0]==='C'?'DALF':'DELF'} الرسمي، مع عدّاد كلمات وقائمة تقييم ذاتي.</p>
   <span class="text-link">ابدأ الكتابة ←</span></a>
   <a class="tool" href="#/exams/${lv}/speaking"><span class="tool-icon">${icon('mic')}</span>
   <h3>امتحان الشفهي ${lv}</h3><p>موضوع شفهي بمؤقت تحضير وكلام زي الامتحان الرسمي، وعبارات تفتح بيها كلامك.</p>
   <span class="text-link">ابدأ التحضير ←</span></a>
   <a class="tool" href="#/practice/${lv}"><span class="tool-icon">${icon('target')}</span>
   <h3>تدريب كتابة وتحدث ${lv}</h3><p>مهام إضافية بنماذج وقوائم مراجعة ذاتية على نمط DELF/DALF.</p>
   <span class="text-link">افتح المهام ←</span></a>
   ${subGroups(lv).map(g=>`<a class="tool" href="#/exams/${lv}/sub${g.n}"><span class="tool-icon">${icon('layers')}</span>
   <h3>امتحان المرحلة الفرعية <bdi dir="ltr">${g.code}</bdi></h3><p>امتحان قوي 60 سؤال من الوحدات ${g.from}–${g.to} بس: استماع وقراءة ومفردات وقواعد وأسئلة متنوعة، والنجاح من 70% ومن غير قسم تحت 20%.</p>
   ${state.tests['sub-'+lv+'-'+g.n]!=null?`<span class="pill">${icon('check')} أحسن نتيجة: ${state.tests['sub-'+lv+'-'+g.n]}%</span>`:''}
   <span class="text-link">ابدأ الامتحان ←</span></a>`).join('')}
   <a class="tool" href="#/exam/${lv}"><span class="tool-icon">${icon('shield')}</span>
   <h3>امتحان نهاية مستوى ${lv}</h3><p>المحاكاة الكاملة بقواعد محاولة الامتحان وبوابة انتقال 70%.</p>
   ${state.tests['exam-'+lv]!=null?`<span class="pill">${icon('check')} أحسن نتيجة: ${state.tests['exam-'+lv]}%</span>`:''}
   <span class="text-link">ابدأ المحاكاة ←</span></a>
  </div>`;
  return}
 if(kind==='writing'||kind==='speaking'){
  const bank=examBank(lv);
  if(!bank){main.innerHTML=`<h2 class="title">${icon('grad','section-icon')} امتحانات الأقسام — ${lv}</h2>${pills}<p class="muted" data-load-wait>مواضيع الإنتاج بتتحمل…</p>`;return}
  const examName=lv[0]==='C'?'DALF':'DELF';
  if(kind==='writing'){
   const wp=sample(bank.writing,1,p)[0],key='secw-'+lv+'-'+(Math.abs([...JSON.stringify(wp)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7))%100000);
   const wr=state.writing[key]||{text:'',checks:[]};
   main.innerHTML=`<h2 class="title">${icon('pen','section-icon')} امتحان الكتابة — ${lv}</h2>
   <p class="muted">موضوع على نمط ${examName} ${lv} بعدد الكلمات الرسمي. اكتب من غير ما تبص على نموذج، وبعدين قيّم نفسك بالقائمة — مفيش درجة وهمية، التقييم ذاتي زي ما بيحصل في التدريب.</p>${pills}
   <div class="card">${writingPromptHTML(lv,wp)}
   <textarea id="secWrite" rows="10" maxlength="8000" aria-label="إنتاجك الكتابي" placeholder="Écris ici…">${esc(wr.text)}</textarea>
   <p class="muted"><span id="secWordCount">0 كلمة</span> · <span id="secWordTarget"></span> · <span id="secSaved">${wr.text?'محفوظ على جهازك':'بيتحفظ لوحده على جهازك وانت بتكتب'}</span></p>
   <div class="check-list" id="secChecks"></div>
   <p><button type="button" class="btn gold" id="secNewTopic">موضوع كتابة تاني</button>
   <a class="btn ghost" href="#/exams/${lv}">كل امتحانات ${lv}</a></p></div>`;
   wireWritingBox(key,'#secWrite','#secWordCount','#secSaved','#secChecks',
    ['جاوبت على المطلوب في السؤال كله','وصلت للحد الأدنى لعدد الكلمات المطلوب','راجعت الاتفاق والتصريف','استخدمت روابط بين الجمل','كل جملة بتبدأ بحرف كبير وبتنتهي بنقطة','قرأت اللي كتبته بصوت عالي وصلحت اللي وقفت عنده'],{min:wp.words[0]});
   wireWordTarget('#secWrite','#secWordTarget',wp.words[0],wp.words[1]);
   $('#secNewTopic').onclick=()=>viewExams(lv,'writing',wp);
   return}
  const op=sample(bank.oral,1,p)[0];
  main.innerHTML=`<h2 class="title">${icon('mic','section-icon')} امتحان الشفهي — ${lv}</h2>
  <p class="muted">موضوع على نمط ${examName} ${lv}: حضّر في الوقت الرسمي (أو تحضير سريع للتدريب)، وبعدين اتكلم بصوت عالي لحد ما المؤقت يخلص.</p>${pills}
  <div class="card">${oralHTML(lv,op)}
  <p><button type="button" class="btn gold" id="secNewOral">موضوع شفهي تاني</button>
  <a class="btn ghost" href="#/pronunciation/${lv}">سجّل نفسك في مدرب النطق</a>
  <a class="btn ghost" href="#/exams/${lv}">كل امتحانات ${lv}</a></p></div>`;
  wireOral(main,op.prep,op.speak);
  $('#secNewOral').onclick=()=>viewExams(lv,'speaking',op);
  return}
 const meta=SECTION_EXAMS[kind],ex=sectionExamQuestions(lv,kind);
 main.innerHTML=`<h2 class="title">${icon(meta.icon,'section-icon')} ${meta.name} — ${lv}</h2>
 <p class="muted">${sectionDesc(lv,kind)} النجاح من 70%، والنتيجة بتتحفظ في لوحتك. مفيش تصحيح أثناء الحل — تقدر تغيّر إجابتك، والشرح بيظهر بعد التسليم.</p>${pills}
 <div class="exam-bar"><span id="secProgress">جاوبت 0 من ${ex.length}</span>
 <span class="progress" role="progressbar" aria-label="تقدم الامتحان" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="secBar" style="width:0%"></i></span>
 <button type="button" class="btn small gold" id="secSubmit">${siteLang==='en'?'Submit':'سلّم الامتحان'}</button></div>
 <div id="secBox">${ex.map(exerciseHTML).join('')}</div><div id="secResult"></div>`;
 /* Exam audit: section exams gave instant right/wrong + explanation,
    so a listening/reading document's first explanation quoted the
    transcript/text its sibling questions ask about. Exam mode now,
    like level/placement: changeable answers, feedback after submit. */
 const secCtl=wireExercises($('#secBox'),ex,(c,t,results)=>{
  const pct=Math.round(c/t*100);
  const prevSec=bestTest(`sec-${lv}-${kind}`,pct);save();
  if(pct>=70)xpAward(prevSec,30,70,'لامتحان '+meta.name);
  $('#secResult').innerHTML=`<div class="card" style="text-align:center">
   <div class="celebrate">${icon(pct>=70?'trophy':'heart')}</div>
   <h3>${meta.name} ${lv}: ${c}/${t} (${pct}%)</h3>
   <h4>نتيجتك في كل مهارة</h4>${skillBarsHTML(skillScores(ex,results))}
   <p class="muted">${pct>=90?'ممتاز، القسم ده بقى قوي عندك.':pct>=70?'ناجح! راجع الشرح تحت الأسئلة اللي غلطت فيها وكمل.':'أقل من 70% — راجع دروس القسم ده واعمل الامتحان تاني.'}</p>
   <p><button type="button" class="btn gold" id="secNewExam">امتحان تاني</button>
   <a class="btn ghost" href="#/exams/${lv}">كل امتحانات ${lv}</a>
   <a class="btn ghost" href="#/level/${lv}">خطة المستوى</a></p></div>`;
  const nb=$('#secNewExam');if(nb)nb.onclick=()=>viewExams(lv,kind);
  const sb=$('#secSubmit');if(sb)sb.disabled=true;
  $('#secResult').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})},
  {exam:true,onProgress:(a,t)=>{const el=$('#secProgress');if(el)el.textContent=`جاوبت ${a} من ${t}`;
   const bar=$('#secBar');if(bar){bar.style.width=Math.round(a/t*100)+'%';
    bar.parentElement.setAttribute('aria-valuenow',String(Math.round(a/t*100)))}}});
 $('#secSubmit').onclick=()=>{const a=secCtl.answered();
  if(a<ex.length&&!confirm(siteLang==='en'?`You still have ${ex.length-a} unanswered question(s). Submit anyway? Unanswered questions count as wrong.`:`لسه ما جاوبتش على ${ex.length-a} سؤال. تسلّم كده؟ اللي ما اتجاوبش هيتحسب غلط.`))return;
  secCtl.finishAll()}}

/* ===== Dictionary/search: ALL vocab + phrases + idioms/slang/culture =====
   Covers every word (core + deep = 11408), unit phrases (deep + extra),
   192 culture idioms, 96 slang/register items and 48 culture notes
   (Stage 80). Accent-insensitive French, normalized Arabic. */
const foldFr=v=>String(v??'').toLowerCase().replace(/[’‘`]/g,"'")
 .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/æ/g,'ae');
const foldAr=v=>String(v??'').replace(/[\u064B-\u065F\u0640]/g,'')
 .replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
/* build256 search audit: Arabic-Indic digits (٨٠) fold to western,
   runs of spaces collapse so token matching sees clean words. */
const foldQ=q=>foldAr(foldFr(q)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
 .replace(/\s+/g,' ').trim();
let _dictIndex=null,_dictKey='';
function dictDataReady(){return LEVELS.every(lv=>(window.MF_DEEP||{})[lv])&&!!window.MF_EXTRA&&!!window.MF_CULTURE&&!!window.MF_SLANG}
function ensureDictData(){return Promise.all([loadAllCore(),...LEVELS.map(lv=>loadLazy('deep'+lv)),loadLazy('extra'),loadLazy('culture'),loadLazy('slang'),loadLazy('libA'),loadLazy('libB'),loadLazy('libC'),loadLazy('libX'),loadLazy('lib31a'),loadLazy('lib31b'),loadLazy('lib51'),loadLazy('lib73'),loadLazy('lib110')]).then(r=>{try{mergeLibraryExtra()}catch(e){}return r})}
function allPhrases(){if(_allPhrases)return _allPhrases;const out=[];
 allUnits().forEach(({lv,u})=>{const d=deepUnit(lv,u.id);
  (d?.phrases||[]).forEach(p=>out.push({fr:p[0],ar:p[1],lv,unit:u.id,kind:'عبارة'}));
  ((window.MF_EXTRA||{})[lv+'-'+u.id]?.phrases||[]).forEach(p=>out.push({fr:p[0],ar:p[1],lv,unit:u.id,kind:'عبارة'}))});
 LEVELS.forEach(lv=>{const C=(window.MF_CULTURE||{})[lv]||{};
  (C.idioms||[]).forEach(p=>out.push({fr:p[0],ar:p[1],ex:p[2],exAr:p[3],lv,unit:0,kind:'تعبير اصطلاحي'}));
  (C.notes||[]).forEach(p=>out.push({fr:p[1],ar:p[0],ex:'',exAr:p[2],lv,unit:0,kind:'ثقافة فرانكفونية'}));
  ((window.MF_SLANG||{})[lv]||[]).forEach(x=>out.push({fr:x.fr,ar:x.ar,ex:x.ex,exAr:x.exAr,reg:x.reg,lv,unit:0,kind:'عامية وسجلات'}))});
 return _allPhrases=out}
/* build256 search audit: the curriculum word list has NO entry for
   the most basic French function words and greetings (merci,
   bonjour, très, oui, non, mais, quand, comment, je/tu/il, le/la,
   avec, pour…), so searching them returned example-sentence junk
   (bonjour→dire, très→trésorier, quand→le dos) or nothing, and
   homographs taught the wrong sense first (mais=maïs ذرة,
   être=l'être الكائن C2, est=l'est الشرق, bien=le bien الخير,
   salut/pardon C1 senses). Small curated core entries injected
   into the search index only (allWords/SRS/games untouched, not
   counted in the dictionary word total), exact-match boosted.
   build272 search audit: 25 more basics whose search returned
   example-sentence garbage (âge/vie/monde/gens/chose/problème/
   arabe/ensemble/partie/début/futur/passé/peut-être/façon/sorte/
   cas/type/groupe/milieu/prochain/passer/sentir/devenir/sembler/
   paraître); optional 4th field = gender for the noun rows.
   Audio: audio:'' like every core row — resolveAudio finds the
   recorded clip by text when one exists (arabe/ensemble/partie/
   futur/peut-être/prochain/devenir), TTS fallback otherwise.
   [fr, ar, ipa, gender?] */
const CORE_WORDS=`merci|شكرًا|/mɛʁ.si/
bonjour|صباح الخير / أهلًا|/bɔ̃.ʒuʁ/
bonsoir|مساء الخير|/bɔ̃.swaʁ/
bonne nuit|تصبح على خير|/bɔn nɥi/
au revoir|إلى اللقاء / مع السلامة|/o ʁə.vwaʁ/
s'il vous plaît|من فضلك (بصيغة الاحترام)|/sil vu plɛ/
excusez-moi|عفوًا / لو سمحت|/ɛk.sky.ze mwa/
salut|أهلًا / سلام|/sa.ly/
pardon|عفوًا / آسف|/paʁ.dɔ̃/
bienvenue|أهلًا وسهلًا|/bjɛ̃.və.ny/
félicitations|مبروك|/fe.li.si.ta.sjɔ̃/
bon appétit|بالهنا والشفا|/bɔ̃ a.pe.ti/
bonne chance|بالتوفيق / حظ سعيد|/bɔn ʃɑ̃s/
à bientôt|أشوفك قريب|/a bjɛ̃.to/
à demain|أشوفك بكرة|/a də.mɛ̃/
oui|أيوه / نعم|/wi/
non|لأ / لا|/nɔ̃/
très|جدًا / أوي|/tʁɛ/
mais|لكن / بس|/mɛ/
quand|إمتى / عندما|/kɑ̃/
comment|إزاي / كيف|/kɔ.mɑ̃/
pourquoi|ليه / لماذا|/puʁ.kwa/
qui|مين / مَن|/ki/
que|إنّ / اللي|/kə/
où|فين / أين|/u/
là|هناك|/la/
quoi|إيه / ماذا|/kwa/
le|الـ (للمذكر)|/lə/
la|الـ (للمؤنث)|/la/
les|الـ (للجمع)|/le/
un|واحد / أداة تنكير (للمذكر)|/œ̃/
une|واحدة / أداة تنكير (للمؤنث)|/yn/
de|من|/də/
du|من الـ (de + le)|/dy/
des|من الـ (للجمع)|/de/
en|في|/ɑ̃/
à|إلى / في|/a/
a|عنده / يملك (من فعل avoir)|/a/
et|و|/e/
ou|أو|/u/
est|يكون / هو (من فعل être)|/ɛ/
être|يكون|/ɛtʁ/
cours|درس / حصة|/kuʁ/
tout|كل / كله|/tu/
toute|كل (للمؤنث)|/tut/
tous|كلهم / جميعًا|/tus/
toutes|كلهن (للمؤنث الجمع)|/tut/
bien|كويس / جيدًا|/bjɛ̃/
mal|وحش / بشكل سيئ|/mal/
mieux|أحسن / أفضل|/mjø/
droit|يمين / مستقيم|/dʁwa/
je|أنا|/ʒə/
tu|إنت / إنتِ|/ty/
il|هو|/il/
elle|هي|/ɛl/
nous|احنا|/nu/
vous|إنتوا / حضرتك|/vu/
ils|هم (للمذكر)|/il/
elles|هن (للمؤنث)|/ɛl/
on|احنا / الناس (ضمير عام)|/ɔ̃/
me|ني / لي (ضمير مفعول)|/mə/
te|ك / لك (ضمير مفعول)|/tə/
se|نفسه (ضمير انعكاسي)|/sə/
lui|له / لها|/lɥi/
leur|لهم (ضمير)|/lœʁ/
eux|هم (بعد حرف جر)|/ø/
moi|أنا (للتأكيد أو بعد حرف جر)|/mwa/
toi|إنت (للتأكيد)|/twa/
soi|نفسه|/swa/
y|هناك / إليه|/i/
en|منه / منها (ضمير)|/ɑ̃/
ce|ده / هذا (للمذكر)|/sə/
cette|دي / هذه (للمؤنث)|/sɛt/
ces|دول / هؤلاء|/se/
ça|ده / هذا الشيء|/sa/
quel|أي / ما (للمذكر)|/kɛl/
quelle|أي (للمؤنث)|/kɛl/
lequel|أي واحد|/lə.kɛl/
dont|اللي... منه / الذي عنه|/dɔ̃/
celui|ده (اللي...)|/sə.lɥi/
celle|دي (اللي...)|/sɛl/
ceux|دول (اللي...)|/sø/
mon|بتاعي (للمذكر)|/mɔ̃/
ma|بتاعتي (للمؤنث)|/ma/
mes|بتوعي (للجمع)|/me/
ton|بتاعك (للمذكر)|/tɔ̃/
ta|بتاعتك (للمؤنث)|/ta/
tes|بتوعك (للجمع)|/te/
son|بتاعه / بتاعها (للمذكر)|/sɔ̃/
sa|بتاعته / بتاعتها (للمؤنث)|/sa/
ses|بتوعه / بتوعها (للجمع)|/se/
notre|بتاعنا|/nɔtʁ/
nos|بتوعنا (للجمع)|/no/
votre|بتاعكم / بتاع حضرتك|/vɔtʁ/
vos|بتوعكم (للجمع)|/vo/
leur|بتاعهم|/lœʁ/
leurs|بتوعهم (للجمع)|/lœʁ/
mien|بتاعي (ضمير ملكية)|/mjɛ̃/
tien|بتاعك (ضمير ملكية)|/tjɛ̃/
sien|بتاعه (ضمير ملكية)|/sjɛ̃/
nôtre|بتاعنا (ضمير ملكية)|/notʁ/
vôtre|بتاعكم (ضمير ملكية)|/votʁ/
avec|مع|/a.vɛk/
sans|من غير / بدون|/sɑ̃/
pour|عشان / لـ|/puʁ/
dans|في / داخل|/dɑ̃/
sur|على|/syʁ/
chez|عند / في بيت|/ʃe/
vers|ناحية / حوالي (للوقت)|/vɛʁ/
sous|تحت|/su/
depuis|من (وقت) / منذ|/də.pɥi/
jusqu'à|لحد / حتى|/ʒys.ka/
près|قريب|/pʁɛ/
loin|بعيد|/lwɛ̃/
par|بـ / عن طريق|/paʁ/
contre|ضد|/kɔ̃tʁ/
malgré|رغم|/mal.ɡʁe/
selon|حسب / وفقًا لـ|/sə.lɔ̃/
parmi|بين / وسط|/paʁ.mi/
derrière|ورا / خلف|/dɛʁ.jɛʁ/
devant|قدام / أمام|/də.vɑ̃/
beaucoup|كتير|/bo.ku/
peu|شوية / قليل|/pø/
trop|زيادة / أوي|/tʁo/
assez|كفاية|/a.se/
aussi|كمان / أيضًا|/o.si/
alors|يبقى / إذن|/a.lɔʁ/
parce que|عشان / لأن|/paʁs kə/
si|لو / إذا|/si/
comme|زي / كما|/kɔm/
même|نفس / حتى|/mɛm/
autre|تاني / آخر|/otʁ/
chaque|كل (واحد)|/ʃak/
quelque|بعض|/kɛl.kə/
rien|ولا حاجة / لا شيء|/ʁjɛ̃/
personne|محدش (في النفي)|/pɛʁ.sɔn/
quelqu'un|حد / شخص ما|/kɛl.kœ̃/
quelque chose|حاجة / شيء ما|/kɛl.kə ʃoz/
d'accord|ماشي / موافق|/da.kɔʁ/
c'est|ده هو / إنها|/sɛ/
j'ai|عندي|/ʒe/
vite|بسرعة|/vit/
lentement|ببطء|/lɑ̃t.mɑ̃/
autant|قد / نفس القدر|/o.tɑ̃/
ne|ما (في النفي ne…pas)|/nə/
pas|مش (في النفي ne…pas)|/pa/
nul|ولا واحد|/nyl/
aucun|ولا واحد / لا أي|/o.kœ̃/
tel|زي / مثل|/tɛl/
plusieurs|كذا / عدة|/ply.zjœʁ/
quelques|شوية / بعض|/kɛl.kə/
âge|عمر / السن|/ɑʒ/|مذكر
vie|الحياة|/vi/|مؤنث
monde|العالم / الدنيا|/mɔ̃d/|مذكر
gens|الناس|/ʒɑ̃/|جمع
chose|حاجة / شيء|/ʃoz/|مؤنث
problème|مشكلة|/pʁɔ.blɛm/|مذكر
arabe|عربي / اللغة العربية|/a.ʁab/|مذكر/مؤنث
ensemble|مع بعض / سوا|/ɑ̃.sɑ̃bl/
partie|جزء / حتة|/paʁ.ti/|مؤنث
début|بداية / الأول|/de.by/|مذكر
futur|المستقبل|/fy.tyʁ/|مذكر
passé|الماضي|/pa.se/|مذكر
peut-être|يمكن / ربما|/pø.tɛtʁ/
façon|طريقة / شكل|/fa.sɔ̃/|مؤنث
sorte|نوع|/sɔʁt/|مؤنث
cas|حالة|/ka/|مذكر
type|نوع / صنف|/tip/|مذكر
groupe|مجموعة|/ɡʁup/|مذكر
milieu|وسط|/mi.ljø/|مذكر
prochain|الجاي / القادم|/pʁɔ.ʃɛ̃/
passer|يعدّي / يمر|/pa.se/
sentir|يحس / يشم|/sɑ̃.tiʁ/
devenir|يبقى / يصبح|/də.və.niʁ/
sembler|يبان / يبدو|/sɑ̃.ble/
paraître|يظهر / يبدو|/pa.ʁɛtʁ/`.split('\n').map(l=>l.split('|'));
/* build256: Fusha/Egyptian Arabic synonyms keyed by folded base —
   ماء/خبز/يد/منزل/الآن found nothing or junk because meanings are
   Egyptian-only (المية/العيش/الإيد/البيت/دلوقتي). */
const AR_SYN={voiture:'سياره',train:'قطار',eau:'ماء',pain:'خبز',main:'يد',
 maison:'منزل',maintenant:'الان',travail:'عمل',ami:'صديق',enfant:'طفل',
 femme:'امراه ست',homme:'رجل',matin:'صباح',soir:'مساء',ville:'مدينه',
 ecole:'مدرسه',cafe:'قهوه',argent:'فلوس نقود',prix:'سعر ثمن',
 grand:'كبير',petit:'صغير',beau:'جميل حلو',bon:'جيد',mauvais:'سيئ وحش',
 nouveau:'جديد',vieux:'قديم عجوز',jeune:'شاب صغير',chaud:'سخن حار',
 froid:'بارد ساقع',facile:'سهل',difficile:'صعب',rapide:'سريع',lent:'بطيء',
 heureux:'سعيد مبسوط',triste:'حزين زعلان',fatigue:'تعبان مرهق',malade:'عيان مريض',
 manger:'اكل',boire:'شرب',dormir:'نام نوم',parler:'كلام تكلم',ecouter:'سمع استمع',
 regarder:'شاف نظر',lire:'قرا قراءه',ecrire:'كتب كتابه',aller:'راح ذهب',
 venir:'جه جاء',partir:'مشي غادر',arriver:'وصل',acheter:'اشتري شراء',
 vendre:'باع بيع',aimer:'حب',vouloir:'عايز اراد',pouvoir:'قدر استطاع',
 savoir:'عرف',connaitre:'عرف',travailler:'اشتغل عمل',etudier:'ذاكر درس',
 apprendre:'اتعلم تعلم',comprendre:'فهم',demander:'سال طلب',repondre:'رد جاوب',
 ouvrir:'فتح',fermer:'قفل اغلق',commencer:'بدا بدايه',finir:'خلص انتهي',
 jouer:'لعب',courir:'جري ركض',marcher:'مشي',voyager:'سافر سفر',
 /* build272: طقس ranked rite above météo, ست/فوق found no femme/sur */
 meteo:'طقس',sur:'فوق'};
/* build256: core English synonyms keyed by folded base, always on —
   English queries in Arabic mode (cat/eat/book/dog) matched French
   prefixes/substrings (catalyse, théâtre, surbooking, dogmatique)
   and never triggered the en.js load because results were non-empty.
   Full English search still loads en.js on weak/no hits. */
const EN_SYN={chat:'cat',chien:'dog',manger:'eat',maison:'house/home',
 ecole:'school',eau:'water',livre:'book',voiture:'car',temps:'time/weather',
 main:'hand',pain:'bread',cafe:'coffee',merci:'thanks/thank you',
 bonjour:'hello/good morning',bonsoir:'good evening','au revoir':'goodbye',
 oui:'yes',non:'no',jour:'day',nuit:'night',amour:'love',ami:'friend',
 ville:'city/town',travail:'work/job',enfant:'child/kid',femme:'woman/wife',
 homme:'man/husband',matin:'morning',soir:'evening',je:'i',tu:'you',
 il:'he',elle:'she',nous:'we',vous:'you',ils:'they',elles:'they',
 avec:'with',sans:'without',pour:'for',dans:'in/inside',sur:'on',
 chez:'at',quand:'when',comment:'how',pourquoi:'why',qui:'who',ou:'where/or',
 quoi:'what',beaucoup:'much/a lot/many',peu:'little/few',trop:'too much',
 assez:'enough',aussi:'also/too',alors:'so/then','parce que':'because',
 si:'if',comme:'as/like',meme:'same/even',autre:'other',chaque:'each/every',
 rien:'nothing',personne:'nobody/no one',"quelqu'un":'someone/somebody',
 'quelque chose':'something',"d'accord":'okay/agreed',vite:'fast/quickly',
 lentement:'slowly',mieux:'better',pres:'near/close',loin:'far',
 depuis:'since',sous:'under',derriere:'behind',devant:'in front',
 contre:'against',malgre:'despite',selon:'according to',parmi:'among',
 par:'by/through',vers:'towards/around',tres:'very',mais:'but',
 etre:'be',avoir:'have',aller:'go',faire:'do/make',pouvoir:'can',
 vouloir:'want',devoir:'must',savoir:'know',venir:'come',partir:'leave',
 arriver:'arrive',acheter:'buy',vendre:'sell',aimer:'love/like',
 parler:'speak/talk',ecouter:'listen',regarder:'look/watch',lire:'read',
 ecrire:'write',dormir:'sleep',boire:'drink',jouer:'play',courir:'run',
 marcher:'walk',voyager:'travel',travailler:'work',etudier:'study',
 apprendre:'learn',comprendre:'understand',demander:'ask',repondre:'answer',
 ouvrir:'open',fermer:'close',commencer:'start/begin',finir:'finish/end',
 grand:'big/large',petit:'small/little',beau:'beautiful/handsome',
 bon:'good',mauvais:'bad',nouveau:'new',vieux:'old',jeune:'young',
 chaud:'hot/warm',froid:'cold',facile:'easy',difficile:'difficult/hard',
 rapide:'fast/quick',lent:'slow',heureux:'happy',triste:'sad',
 fatigue:'tired',malade:'sick/ill',argent:'money/silver',prix:'price',
 
 
 
 
 
 
 
 
 famille:'family',pere:'father',mere:'mother',frere:'brother',
 soeur:'sister',fils:'son',fille:'daughter/girl',
 
 
 medecin:'doctor',
 hopital:'hospital',marche:'market',magasin:'shop/store',
 rue:'street',gare:'station',aeroport:'airport',
 hotel:'hotel',restaurant:'restaurant',
 chambre:'room/bedroom',cuisine:'kitchen',
 jardin:'garden',porte:'door',fenetre:'window',table:'table',
 chaise:'chair',lit:'bed',cle:'key',sac:'bag',
 telephone:'phone/telephone',
 ordinateur:'computer',train:'train',avion:'plane/airplane',
 velo:'bike/bicycle',bus:'bus',pays:'country',
 langue:'language/tongue',francais:'french',arabe:'arabic',anglais:'english',
 /* build272: arabic was zero results (no arabe row to key on);
    life/world/age likewise once vie/monde/âge are core rows */
 vie:'life',monde:'world',age:'age'};
/* build256: digit queries (80 / ٨٠ / 100) find the number word. */
const NUM_SYN={zero:'0',un:'1',deux:'2',trois:'3',quatre:'4',cinq:'5',
 six:'6',sept:'7',huit:'8',neuf:'9',dix:'10',onze:'11',douze:'12',
 treize:'13',quatorze:'14',quinze:'15',seize:'16','dix-sept':'17',
 'dix-huit':'18','dix-neuf':'19',vingt:'20',trente:'30',quarante:'40',
 cinquante:'50',soixante:'60','soixante-dix':'70','quatre-vingts':'80',
 'quatre-vingt':'80','quatre-vingt-dix':'90',cent:'100',mille:'1000',
 million:'1000000',milliard:'1000000000'};
/* build256: conjugated core-verb forms find their infinitive
   (suis/est→être, vais→aller, mangeons→manger was junk/empty). */
const FORM_LEMMA={suis:'etre',es:'etre',est:'etre',sommes:'etre',etes:'etre',sont:'etre',
 ai:'avoir',as:'avoir',a:'avoir',avons:'avoir',avez:'avoir',ont:'avoir',
 vais:'aller',vas:'aller',va:'aller',allons:'aller',allez:'aller',vont:'aller',
 fais:'faire',fait:'faire',
 peux:'pouvoir',peut:'pouvoir',
 veux:'vouloir',
 veut:'vouloir',
 viens:'venir',vient:'venir',
 dois:'devoir',doit:'devoir',
 sais:'savoir',sait:'savoir',
 prends:'prendre',
 prend:'prendre',
 mets:'mettre',met:'mettre',
 dis:'dire',dit:'dire',
 vois:'voir',voit:'voir',
 lis:'lire',lit:'lire',
 ecris:'ecrire',ecrit:'ecrire',
 pars:'partir',part:'partir',
 dors:'dormir',
 dort:'dormir',
 ouvre:'ouvrir',ouvres:'ouvrir',
 connais:'connaitre',connait:'connaitre',
 
 belle:'beau',beaux:'beau',nouvelle:'nouveau',nouveaux:'nouveau',
 vieille:'vieux',folle:'fou',molle:'mou',blanche:'blanc',seche:'sec',
 fraiche:'frais',longue:'long',publique:'public',douce:'doux',
 fausse:'faux',rousse:'roux',favorite:'favori',yeux:'oeil',
 chevaux:'cheval',travaux:'travail',
 voudrais:'vouloir',voudrait:'vouloir',
 pourrais:'pouvoir',pourrait:'pouvoir',serais:'etre',
 serait:'etre',aurais:'avoir',aurait:'avoir',irais:'aller',
 irait:'aller',ferais:'faire',ferait:'faire',viendrais:'venir',
 devrais:'devoir',saurais:'savoir',serai:'etre',seras:'etre',sera:'etre',
 aurai:'avoir',auras:'avoir',
 aura:'avoir',irai:'aller',
 iras:'aller',ira:'aller',
 ferai:'faire',feras:'faire',fera:'faire',
 voudrai:'vouloir',pourrai:'pouvoir',viendrai:'venir',
 devrai:'devoir',saurai:'savoir',etais:'etre',etait:'etre',
 avais:'avoir',avait:'avoir',allais:'aller',allait:'aller',
 faisais:'faire',pouvais:'pouvoir',voulais:'vouloir',venais:'venir',
 devais:'devoir',savais:'savoir',ete:'etre',eu:'avoir',alle:'aller',
 pu:'pouvoir',voulu:'vouloir',venu:'venir',su:'savoir',pris:'prendre',
 mis:'mettre',vu:'voir',lu:'lire',parti:'partir',dormi:'dormir',
 ouvert:'ouvrir',connu:'connaitre'};
function dictIndex(){const words=allWords(),phrases=allPhrases(),en=enDict();
 const key=words.length+'/'+phrases.length+(en?'/en':'');
 if(_dictIndex&&_dictKey===key)return _dictIndex;
 const prep=(o,kind)=>{const baseF=foldFr(o.base||o.fr);
  return {...o,kind:kind||o.kind,
  _fr:foldFr(o.fr),_base:baseF,
  /* build244 audit: compact form (no space/apostrophe/hyphen) so
     aujourdhui / quatre vingt / rendez vous / sil vous plait match */
  _frC:foldFr(o.fr).replace(/[^a-z0-9]/g,''),_baseC:baseF.replace(/[^a-z0-9]/g,''),
  /* build272: syn keys are folded, so sûr stole sur's فوق and
     ranked above it on فوق — the one homograph collision here */
  _ar:foldAr(o.ar),_arSyn:(o.base==='sûr'?'':AR_SYN[baseF]||''),
  _exAr:foldAr(o.exAr||''),_ex:foldFr(o.ex||''),
  _num:NUM_SYN[baseF]||'',
  _toks:new Set((foldFr(o.fr)+' '+baseF+' '+foldAr(o.ar))
   .split(/[^a-z0-9\u0600-\u06FF]+/).filter(Boolean)
   .flatMap(t=>[t,t.length>=4&&t.startsWith('ال')?t.slice(2):t])),
  /* round29/30: English meanings searchable; slash synonyms and
     to/a/the prefixes match as whole segments (house, to eat, a cat).
     build256: curated core English always on (EN_SYN); en.js
     segments merge in when that dictionary is loaded. */
  _enSeg:[...(EN_SYN[baseF]?EN_SYN[baseF].split('/'):[]),
   ...(en?foldFr(en[o.ar]||'').replace(/\.$/,'').split('/')
     .map(x=>x.trim().replace(/^(to|a|an|the) /,'')).filter(Boolean):[])]}};
 const core=CORE_WORDS.map(([fr,ar,ipa,gender])=>prep(
  {fr,base:fr,ar,ipa,gender:gender||'',lv:'A1',unit:0,topic:'أساسيات',ex:'',exAr:'',audio:'',_core:true},'كلمة'));
 const wordRows=[...words.map(w=>prep(w,'كلمة')),...core];
 const phraseRows=phrases.map(p=>prep(p));
 /* did-you-mean candidates: unique folded base -> display form,
    core/short forms first; Arabic meaning tokens likewise */
 const sugFr=new Map(),sugAr=new Map();
 [...core,...wordRows].forEach(w=>{if(!sugFr.has(w._base))sugFr.set(w._base,w.fr)});
 wordRows.forEach(w=>foldAr(w.ar).split(/[^\u0600-\u06FF]+/).forEach(t=>{
  if(t.length>=3&&!sugAr.has(t))sugAr.set(t,t)}));
 _dictIndex={words:wordRows,phrases:phraseRows,
  bases:new Set([...wordRows,...phraseRows].map(o=>o._base)),
  sugFr:[...sugFr.entries()],sugAr:[...sugAr.entries()],
  curriculumWords:words.length};
 _dictKey=key;return _dictIndex}
function dictSearch(q,lv){const fq0=foldQ(q).replace(/^[«"“”'(\[]+|[»"“”')\].!?؟،,;:…]+$/g,'').trim();
 const{words,phrases,bases}=dictIndex();
 /* build256: punctuation-only query ('!!') used to fall through to
    the empty-query browse and return the whole dictionary as
    "results" in both dictionary and site search. */
 if(String(q??'').trim()&&!fq0)return{words:[],phrases:[],top:0};
 /* build244/252: strip French/Arabic/English articles (le café,
    l'école, السيارة, the house); build256: repeatedly (le le café)
    and للـ (للمدرسة), never الله/الآن/الذي/التي. */
 let fq=fq0;
 for(let i=0;i<3;i++){const s=fq.replace(/^((les|une|des|le|la|un|du|de la) |(de l|l)')/,'');
  if(s===fq||s.length<2)break;fq=s}
 const STOP=new Set(['le','la','les','de','des','du','un','une','et','a',
  'au','aux','en','dans','sur','pour','avec','est','je','tu','il','elle',
  'nous','vous','ils','the','to','an','of','in','on','at','is','are','i',
  'you','he','she','we','they','my','your','his','her',
  'في','من','الي','علي','ان','ما','لا','هو','هي','ال']);
 const rawTokens=fq.split(/[\s-]+/).filter(t=>t.length>=2&&!STOP.has(t));
 /* build256: one content token + stopwords (je vais, to eat,
    the house, a cat) searches that token, not example junk. */
 if(fq.includes(' ')&&rawTokens.length===1)fq=rawTokens[0];
 const fqAr=fq.startsWith('ال')&&fq.length>=4&&!['الله','الان','الذي','التي'].includes(fq)?fq.slice(2)
  :fq.startsWith('لل')&&fq.length>=5&&fq!=='لله'?fq.slice(2):fq;
 const fqEn=fq.replace(/^(the|to|a|an) /,'');
 const fqC=fq.replace(/[^a-z0-9]/g,'');
 /* build272 accent tie-break: folded exact ties put là above la
    and où above ou even for the unaccented query (level/length
    order). The raw typed form, accents kept, wins the tie. */
 const rawQ=String(q??'').toLowerCase().replace(/[’‘`]/g,"'")
  .replace(/^[«"“”'(\[]+|[»"“”')\].!?؟،,;:…]+$/g,'').replace(/\s+/g,' ').trim();
 const short=fq.length<=2;
 /* build256: plural/feminine/conjugated variants (cafés, maisons,
    chats, grande, bonne, première, mangeons, parlons) resolve to
    the dictionary base form, verified against the index so junk
    stems never boost.
    build272: feminine PLURALS never resolved (grandes/bonnes/
    petites/chaudes/froides/premières returned example junk) —
    the suffix rules only saw the -s form. Run them on the
    singular too. A direct plural strip (portes->porte) scores
    98, above the verb reading (porter, 97), so the noun wins. */
 const vars=new Set(),varsS=new Set();
 if(/^[a-z][a-z'-]*$/.test(fq)){
  if(FORM_LEMMA[fq])vars.add(FORM_LEMMA[fq]);
  /* belles/nouvelles/vieilles: irregular feminine lemma, plural */
  if(fq.endsWith('s')&&FORM_LEMMA[fq.slice(0,-1)])
   vars.add(FORM_LEMMA[fq.slice(0,-1)]);
  vars.add(fq+'s'); /* quatre-vingt -> quatre-vingts */
  if(fq.length>=4&&/[sx]$/.test(fq))varsS.add(fq.slice(0,-1));
  const forms=fq.endsWith('s')&&fq.length>=4?[fq,fq.slice(0,-1)]:[fq];
  for(const f of forms){
   if(f.endsWith('aux'))vars.add(f.slice(0,-3)+'al');
   if(f.endsWith('eaux'))vars.add(f.slice(0,-1));
   if(f.endsWith('euse'))vars.add(f.slice(0,-4)+'eux');
   if(f.endsWith('ive'))vars.add(f.slice(0,-3)+'if');
   if(f.endsWith('ere'))vars.add(f.slice(0,-3)+'er');
   if(f.endsWith('enne'))vars.add(f.slice(0,-4)+'en');
   if(f.endsWith('onne'))vars.add(f.slice(0,-4)+'on');
   if(f.length>=5&&f.endsWith('e'))vars.add(f.slice(0,-1));
   for(const[re,rep]of[[/ons$/,'er'],[/ons$/,'r'],[/ons$/,'re'],
     [/ez$/,'er'],[/ez$/,'r'],[/ez$/,'re'],[/ent$/,'er'],[/ent$/,'r'],
     [/ent$/,'re'],[/es$/,'er'],[/es$/,'r'],[/e$/,'er'],[/e$/,'r'],
     [/issons$/,'ir'],[/issez$/,'ir'],[/issent$/,'ir'],[/is$/,'ir'],
     [/it$/,'ir'],[/is$/,'re'],[/it$/,'re']])
    if(re.test(f))vars.add(f.replace(re,rep));}
  for(const v of[...vars])if(v===fq||!bases.has(v))vars.delete(v);
  for(const v of[...varsS])if(v===fq||!bases.has(v))varsS.delete(v);
 }
 const tokens=fq.split(/[\s-]+/).filter(t=>t.length>=2&&!STOP.has(t))
  .map(t=>t.length>=4&&t.startsWith('ال')?t.slice(2):t);
 /* build256: article-only query (de la / à la) — no content token,
    compact-prefix junk (délabré) is not a result. */
 if(fq.includes(' ')&&!tokens.length)return{words:[],phrases:[],top:0};
 const score=o=>{if(!fq)return 1;
  if(o._base===fq||o._fr===fq)return (o._core?101:100)
   +(((o.base||o.fr).toLowerCase().replace(/[’‘]/g,"'")===rawQ
     ||o.fr.toLowerCase().replace(/[’‘]/g,"'")===rawQ)?2:0);
  if(fqC&&(o._baseC===fqC||o._frC===fqC))return 99;
  if(varsS.has(o._base))return 98;
  if(vars.has(o._base))return 97;
  if(o._ar===fq)return 96; /* exact Arabic beats article-stripped */
  if(o._num&&o._num===fq)return 96;
  if(o._ar===fqAr||o._ar==='ال'+fq
   ||(o._arSyn&&o._arSyn.split(' ').some(x=>x===fq||x===fqAr)))return 95;
  if(o._enSeg.some(x=>x===fq||x===fqEn))return 94;
  /* build256: prefix on the base form, not the article-carrying
     display form — 'le' matched every le-noun (8,189 results). */
  if(fq.length>=2&&o._base.startsWith(fq))return 80;
  if(fqC.length>=4&&(o._baseC.startsWith(fqC)||o._frC.startsWith(fqC)))return 79;
  if(o._ar.startsWith(fq+' ')||o._ar.includes(' '+fq+' ')||o._ar.endsWith(' '+fq))return 78;
  if(fqAr!==fq&&(o._ar.startsWith(fqAr+' ')||o._ar.includes(' '+fqAr+' ')||o._ar.endsWith(' '+fqAr)))return 78;
  if(o._enSeg.some(x=>x.startsWith(fq+' ')||x.startsWith(fqEn+' ')))return 76;
  /* build256: substring/example tiers need 3+ chars — يد matched
     جديد/وحيد (1,233), الآن matched الانتباه, le/de flooded. */
  if(fq.length>=3&&(o._fr.includes(' '+fq+' ')||o._fr.endsWith(' '+fq)))return 74;
  if(fqAr.length>=3&&!(fqAr===fq&&fq.startsWith('ال'))&&(o._ar.includes(fq)||(fqAr!==fq&&o._ar.includes(fqAr))))return 66;
  if(fq.length>=3&&o._enSeg.some(x=>x.includes(' '+fq+' ')||x.endsWith(' '+fq)))return 65;
  if(fq.length>=3&&(o._fr.includes(fq)||o._base.includes(fq)))return 60;
  if(fq.length>=3&&o._exAr.includes(fq))return 40;
  if(fq.length>=3&&o._ex.includes(fq))return 30;
  return 0};
 /* build256: multiword queries match by content tokens — all
    tokens in the entry rank high (bonjour monsieur, je voudrais
    un café, البيت الكبير were empty/junk); partial-token fallback
    only when nothing matched the whole query. */
 const tokenHit=(o,all)=>{
  const m=tokens.filter(t=>o._toks.has(t)
   ||(t.length>=4&&[...o._toks].some(x=>x.startsWith(t)))).length;
  return all?(m===tokens.length?88:0):(m?44+4*m:0)};
 const run=(list,isPhrase,wTop,wFunc)=>{const rows=list.filter(o=>(!lv||o.lv===lv))
   .map(o=>[score(o),o]);
  if(tokens.length>=2){rows.forEach(r=>{r[0]=Math.max(r[0],tokenHit(r[1],true))});
   if(!rows.some(r=>r[0]>=88))rows.forEach(r=>{r[0]=Math.max(r[0],tokenHit(r[1],false))})}
  /* build256: with a strong hit present, example-sentence-only
     rows (bon/amer under café, dire under bonjour) are noise.
     build272 floods: des 173 / par 121 / على 339 results — a
     3-letter core exact (des/par/est/que/sur/âge/vie/cas) or an
     Arabic preposition (على/في/من/مع/إلى/عن/عند, folded) now
     raises the floor to 90, dropping prefix/example tiers;
     Arabic keeps the other core prepositions whose gloss carries
     the word as a token (من -> de/du/des/sans/depuis, في ->
     en/à/dans/chez). Longer/content queries keep floor 70, so
     café/maison/travail compounds and Arabic بيت/أكل stay. */
  const maxS=rows.reduce((m,r)=>Math.max(m,r[0]),0);
  const coreHit=rows.some(r=>r[1]._core&&r[0]>=101);
  /* core prepositions kept under each Arabic preposition (78 tier);
     explicit list — qui (مين / مَن) is not من, bonne nuit is not على */
  const arKeep={علي:[],في:['a','dans','chez'],
   من:['du','des','sans','depuis'],مع:['ensemble'],
   الي:['a','au revoir'],عن:['par'],عند:['chez']}[fq];
  const arFunc=!!arKeep&&rows.some(r=>r[1]._core&&r[0]>=78);
  const floor=(fq.length<=3&&coreHit)||arFunc||(isPhrase&&wFunc)?90:maxS>=78?70:0;
  const seen=new Set();
  /* build256: short function-word queries (le/la/est/que) flooded
     the phrases section with example sentences containing them;
     idioms/slang/culture phrases stay. build272: على/في/من/مع
     (word top 96) flooded it the same way (على 107 phrases). */
  const dropSent=isPhrase&&fq.length<=3&&(wTop||0)>=96;
  const out=rows.filter(x=>x[0]>0
   &&(x[0]>=floor||(arFunc&&x[1]._core&&x[0]>=78
     &&arKeep.includes(x[1]._base)))
   &&!(dropSent&&x[1].kind==='عبارة'&&x[0]<88))
   .sort((a,b)=>b[0]-a[0]
    ||(!fq?(LEVELS.indexOf(a[1].lv)-LEVELS.indexOf(b[1].lv)
        ||(a[1].unit||99)-(b[1].unit||99)
        ||a[1].fr.localeCompare(b[1].fr,'fr'))
       :(LEVELS.indexOf(a[1].lv)-LEVELS.indexOf(b[1].lv)
        ||a[1].fr.length-b[1].fr.length)))
   .map(x=>x[1])
   .filter(o=>{if(!fq)return true;
    const k=foldFr(o.fr)+'|'+foldAr(o.ar); /* l'allergie dup (’ vs ') */
    if(seen.has(k))return false;seen.add(k);return true});
  out._top=rows.reduce((m,r)=>Math.max(m,r[0]),0);
  out._func=(fq.length<=3&&coreHit)||arFunc;return out};
 const w=run(words),p=fq?run(phrases,true,w._top,w._func):[];
 return{words:w,phrases:p,top:Math.max(w._top||0,p._top||0)}}
/* build256: did-you-mean for typo queries (bonjor→bonjour,
   mercy→merci, maizn→maison, قهوت→قهوة) — bounded edit distance
   over index base forms / Arabic meaning tokens, empty states only. */
function dictSuggest(q){const fq=foldQ(q).replace(/^[«"“”'(\[]+|[»"“”')\].!?؟،,;:…]+$/g,'').trim();
 if(fq.length<4||fq.includes(' '))return[];
 const idx=dictIndex(),ar=/[؀-ۿ]/.test(fq);
 const list=ar?idx.sugAr:idx.sugFr;
 const maxD=fq.length>=5?2:1,out=[];
 const lev=(a,b)=>{if(Math.abs(a.length-b.length)>maxD)return maxD+1;
  let prev=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){const cur=[i];let best=i;
   for(let j=1;j<=b.length;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,
     prev[j-1]+(a[i-1]===b[j-1]?0:1));best=Math.min(best,cur[j])}
   if(best>maxD)return maxD+1;prev=cur}
  return prev[b.length]};
 for(const[k,disp]of list){if(k===fq)continue;
  const d=lev(fq,k);if(d<=maxD)out.push([d,Math.abs(k.length-fq.length),disp])}
 return out.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,3).map(x=>x[2])}


/* Stage 219: big dictionary — 2,111,644 French forms/entries
   (Wiktionnaire + kaikki/Wiktionary + Lexique, CC BY-SA 4.0),
   sharded by prefix inside letter bundles; only the matching
   shard slice is fetched (HTTP Range), never the whole bundle. */
const _bigShardCache=new Map();
async function bigDictRange(file,off,len){
 const ck=file+':'+off+':'+len;
 let text=_bigShardCache.get(ck);
 if(text)return text;
 const r=await fetch(`data/bigdict/${file}.txt?v=${MF_BUILD}`,
  {headers:{Range:`bytes=${off}-${off+len-1}`}});
 if(!r.ok&&r.status!==206)throw new Error('bigdict');
 let buf=await r.arrayBuffer();
 if(r.status===200)buf=buf.slice(off,off+len);
 text=new TextDecoder().decode(buf);
 if(len<=1200000){if(_bigShardCache.size>8)_bigShardCache.clear();
  _bigShardCache.set(ck,text)}
 return text;
}
function bigDictShard(prefix){
 const[file,off,len]=window.MF_BIGDICT_INDEX[prefix];
 return bigDictRange(file,off,len);
}
/* build252 audit (sample 1,999 entries across all 368 shards + full
   corpus counts): raw POS codes (flex-verb/N/NP/LocN…) meant nothing
   to an Arabic learner — show Arabic labels, keep the code in title. */
const BIG_POS_AR={};
'noun,N=اسم;verb,V=فعل;adj,Adj=صفة;adv,Adv=ظرف;prep,prép=حرف جر;prep_phrase=عبارة بحرف جر;pron=ضمير;pronom-pers=ضمير شخصي;pronom-int=ضمير استفهام;loc-pronom=عبارة ضميرية;det=أداة تحديد;conj=حرف ربط;loc-conj=عبارة ربط;intj,interj,loc-interj=تعجب;num=عدد;article=أداة تعريف;contraction=صيغة مختصرة;particle=أداة;phrase,loc-phr,loc=عبارة;LocN=عبارة اسمية;LocV=عبارة فعلية;LocAdj=عبارة وصفية;LocAdv=عبارة ظرفية;name,NP=اسم علم;proverb=مثل;prefix=بادئة;suffix=لاحقة;character=حرف;flex-verb=صيغة فعل;flex-nom=صيغة اسم;flex-adj=صيغة صفة'
 .split(';').forEach(x=>{const[k,v]=x.split('=');k.split(',').forEach(k2=>BIG_POS_AR[k2]=v)});
/* build252: glosses are capped at 70 chars in the data (30.6% of all
   entries, 28.5% cut mid-word with no ellipsis), 6,171 contain raw
   HTML/entities (<ref></ref>, &rsquo;) that esc() showed literally,
   and 10,481 are just '.'. Clean for display; never regenerate data. */
function bigGlossClean(g){
 if(!g)return '';
 let s=g.replace(/<ref[^>]*>.*?<\/ref>/gi,'').replace(/<[^>]+>/g,'')
  .replace(/&[lr]squo;|&#0?39;|&apos;/gi,"'")
  .replace(/&quot;/gi,'"').replace(/&nbsp;/gi,' ')
  .replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&amp;/gi,'&')
  .replace(/^\(\s*['’]\s*\)\s*,\s*/,'').replace(/\s+/g,' ').trim();
 if(!/[A-Za-zÀ-ÿ0-9؀-ۿ]/.test(s)||/^Audio \(/.test(s))return '';
 if((g.length>=70||/[:,;]$/.test(s))&&!/[.!?…»)\]]$/.test(s))
  s=s.replace(/[:,;]$/,'')+'…';
 return s;
}
/* build252 ranking: length-only order buried common words under
   obscure short forms and let misspellings/variants (ecole, tres,
   coeur, etre) beat the standard form on unaccented queries — the
   exact queries this page promises to support. Quality signals:
   IPA + core POS + being a lemma rank up; proper names/communes,
   abbreviations, form-of glosses and spelling variants rank down.
   Function words (pron/det/prep/conj…) get the biggest core bonus
   so le/la/des/ce beat lé/là/dés/cé on plain queries. */
function bigQuality(r,rawQ){
 let s=0;
 if(r.ipa)s+=3;
 if(r.pos)s+=2;
 const func=/^(pron|det|prep|prép|conj|article|particle|contraction)/.test(r.pos);
 if(func&&r.exact)s+=5; /* exact le/la/des/ce beat lé/là/dés/cé */
 else if(func||/^(noun|N|verb|V|adj|Adj|adv|Adv|intj|num)$/.test(r.pos))s+=3;
 if(r.pos==='name'||r.pos==='NP')s-= /^[A-ZÀ-Þ]/.test(rawQ)?0:4;
 if(/^flex-/.test(r.pos))s-=2;
 if(/^Loc/.test(r.pos))s-=1;
 if(!r.pos&&!r.ipa)s-=3;
 if(r.lemma&&!func)s-=2; /* inflection/variant: gloss+IPA are lemma's */
 if(!r.glossClean)s-=4;
 if(/^(plur|fémin|mascul|participe|première|deuxième|troisième|variante|forme|orthographe|feminine|masculine|inflection of|past participle|present participle)/i.test(r.gloss))s-=2;
 if(/spelling|non-?standard|orthographe|graphie souvent|alternative form/i.test(r.gloss))s-=5;
 if(/commune|Nom de famille|Habitant/i.test(r.gloss))s-=3;
 if(/^[A-ZÀ-Þ]{2,}$/.test(r.form))s-=4; /* CHAT, DES, EST… */
 else if(/^[A-ZÀ-Þ]/.test(r.form)&&!/^[A-ZÀ-Þ]/.test(rawQ))s-=2;
 else if(/^[A-ZÀ-Þ]/.test(r.form)&&/^[A-ZÀ-Þ]/.test(rawQ))s+=2; /* Paris */
 if(r.form.includes(' '))s-=3; /* phrases after single words (prefix) */
 return s;
}
/* build252: the merged data dropped the PRIMARY sense of several
   core homographs (plus=only past participle of pleuvoir, mais=May,
   fils=threads, cours=to run, son=sound, le=he /il/, à/a=letter,
   mon=I /ʒə/, mes=/man/, vers=worm, pendant/partie/est/y/pas…).
   The curriculum dictionary above covers these in Arabic, but the
   big-dictionary card must not teach the wrong sense/IPA. Small
   curated overrides in app code (data itself is not regenerated);
   Lines: key|+pos|gloss|ipa (+ primary, - added sense;
   form:pos when the form differs from the folded key).
   build262 sample audit (493 core + 269 random-shard forms +
   173 verb forms): vous=tu 'you singular', elles='she',
   tes→tan, notre/votre=pronoun glosses, sa/ses IPA of son,
   des/dès (dès gloss empty), va='version anglaise', lis/lu,
   ayant→absenter, sens/somme/devant/mieux/partir ('to share'),
   porte/marché=verb forms, midi=Midi region, seconde, con
   (vulgar gloss first), devoir/argent/prix primary senses and
   tour/manche/mode/poste/grève/baie/vase/été missing senses
   were the egregious cases; one row per form in the data
   (2,111,644 unique forms) drops every other sense. */
const BIG_OVERRIDES=`plus|+adv|more; no longer|/plys/
mais|+conj|but|/mɛ/
fils|+noun|son|/fis/
cours|+noun|lesson; course|/kuʁ/
son|+det|his/her/its (m. sg.)|/sɔ̃/
le|+article|the (m. sg.)|/lə/
a|+à:prep|to; at; in|/a/
a|+verb|has (from avoir)|/a/
mon|+det|my (m. sg.)|/mɔ̃/
mes|+det|my (plural)|/me/
vers|+prep|towards; around|/vɛʁ/
pendant|+prep|during; for|/pɑ̃.dɑ̃/
partie|+noun|part; game|/paʁ.ti/
est|+verb|is (from être)|/ɛ/
est|-noun|east|/ɛst/
y|+pron|there; to it/them|/i/
pas|+adv|not (ne…pas)|/pa/
avant|-prep|before|/a.vɑ̃/
en|-pron|of it/them|/ɑ̃/
vol|-noun|theft; robbery|/vɔl/
livre|-noun|pound|/livʁ/
droit|-adj|right; straight|/dʁwa/
bien|-adv|well|/bjɛ̃/
meme|+même:adj|same|/mɛm/
tout|-pron|everything; all|/tu/
que|-pron|that; which; what|/kə/
ou|-où:pron|where (relative)|/u/
quand|-conj|when|/kɑ̃/
les|+article|the (plural)|/le/
nous|+pron|we; us|/nu/
ils|+pron|they (m./mixed)|/il/
ton|+det|your (m. sg.)|/tɔ̃/
ton|-noun|tone; pitch|/tɔ̃/
leur|+det|their|/lœʁ/
leur|-pron|to them|/lœʁ/
vous|+pron|you (pl./formal)|/vu/
elles|+pron|they (f.)|/ɛl/
tes|+det|your (plural)|/te/
notre|+det|our|/nɔtʁ/
votre|+det|your (pl./formal)|/vɔtʁ/
sa|+det|his/her/its (f. sg.)|/sa/
ses|+det|his/her/its (plural)|/se/
des|+article|some; of the (plural)|/de/
des|+dès:prep|from; since|/dɛ/
va|+verb|goes (from aller)|/va/
lis|+verb|read (lire)|/li/
lu|+verb|read (past part. of lire)|/ly/
ayant|+verb|having|/ɛ.jɑ̃/
sens|+noun|meaning; direction|/sɑ̃s/
somme|+noun|sum; amount|/sɔm/
devant|+prep|in front of|/də.vɑ̃/
mieux|+adv|better|/mjø/
partir|+verb|to leave|/paʁ.tiʁ/
porte|+noun|door; gate|/pɔʁt/
marche|+marché:noun|market|/maʁ.ʃe/
midi|+noun|noon; midday|/mi.di/
seconde|+noun|second (time)|/sə.ɡɔ̃d/
question|+noun|question|/kɛs.tjɔ̃/
con|+adj|stupid (vulgar)|/kɔ̃/
devoir|+verb|must|/də.vwaʁ/
argent|+noun|money; silver|/aʁ.ʒɑ̃/
prix|+noun|price; prize|/pʁi/
tour|-noun|turn; tour|/tuʁ/
manche|-noun|handle (le manche)|/mɑ̃ʃ/
mode|-noun|way; method|/mɔd/
poste|-noun|job; post|/pɔst/
greve|+grève:noun|strike|/ɡʁɛv/
baie|+noun|bay; berry|/bɛ/
vase|+noun|vase (le vase)|/vaz/
ete|-été:verb|been (être)|/e.te/`;
async function bigDictSearch(q){
 /* build244 audit: strip a leading article (le café, la voiture,
    l'école) — big-dict forms are bare, so those queries found 0.
    build252: also strip surrounding/trailing punctuation and quotes
    (oui! / «chat» found 0 or lost exact rank) and collapse spaces. */
 let rawQ=String(q).trim().replace(/[’‘]/g,"'")
  .replace(/^[«"“”'(\[]+|[»"“”')\].!?؟،,;:…]+$/g,'')
  .replace(/\s+/g,' ').trim();
 const stripped=rawQ.replace(/^((les|une|des|le|la|un|du|de la)\s+|(de l|l)')/i,'');
 if(stripped.length>=2)rawQ=stripped;
 const fq=foldFr(rawQ).trim();
 if(!fq||/[؀-ۿ]/.test(q))return null;
 if(!window.MF_BIGDICT_INDEX){if(!await loadLazy('bigdict'))return null}
 const idx=window.MF_BIGDICT_INDEX||{};
 const key=fq.replace(/[^a-z]/g,'_');
 const fqC=fq.replace(/[^a-z0-9]/g,'');
 const exactOnly=fq.length<2; /* à / a / y: exact shard only, no flood */
 let prefixes=[],partial=false,spanTexts=null;
 if(exactOnly){
  if(idx[key+'_'])prefixes=[key+'_'];
  else if(idx[key])prefixes=[key];
  else return{rows:[],total:0};
 }else{
  for(let n=Math.min(6,key.length);n>=1;n--){const cand=key.slice(0,n);
   if(idx[cand]){prefixes=[cand];break}}
 }
 if(!prefixes.length){
  const children=Object.keys(idx).filter(p=>p.startsWith(key));
  /* lecole/lheure: no primary shard at all, but l'école/l'heure live
     in the l_ shard — fall through to the clitic merge below. */
  if(!children.length&&!(idx[fq[0]+'_']&&/^[a-z]{3,}$/.test(fq)))
   return{rows:[],total:0};
  if(children.length<=10)prefixes=children;
  else{
   /* build252: orphan prefixes (cha/par/con/tra/pre/sous/entre…)
      have no parent shard; the old key+'_' fallback returned only
      exact-ish forms (cha→6 rows, no chat; tra→1 row; sous→"type
      more"). Child shards are contiguous spans inside the bundles,
      so fetch each file's span in ONE Range request when the total
      is phone-reasonable; otherwise keep the exact shard (des). */
   const byFile={};
   children.forEach(p=>{const[f,o,l]=idx[p];
    if(!byFile[f])byFile[f]=[o,o+l];
    else{byFile[f][0]=Math.min(byFile[f][0],o);
     byFile[f][1]=Math.max(byFile[f][1],o+l)}});
   const spans=Object.entries(byFile)
    .map(([f,[a,b]])=>[f,a,b-a]);
   const spanBytes=spans.reduce((a,x)=>a+x[2],0);
   if(key.length>=3&&spanBytes<=2200000&&spans.length<=6)
    spanTexts=spans;
   else if(idx[key+'_']){prefixes=[key+'_'];partial=key.length>=3}
   else return{rows:[],total:0,short:true};
  }
 }
 let texts;
 try{texts=spanTexts
  ?await Promise.all(spanTexts.map(([f,o,l])=>bigDictRange(f,o,l)))
  :await Promise.all(prefixes.map(bigDictShard))}
 catch(e){return null}
 const rows=[];let total=0;
 const collect=(textsIn,compactExactOnly=false)=>{
  for(const text of textsIn)for(const line of text.split('\n')){
   if(!line)continue;
   const tab=line.indexOf('\t');
   const form=tab<0?line:line.slice(0,tab);
   const ff=foldFr(form);
   /* compact match: quatre vingt / rendez vous find hyphenated forms */
   const ffC=ff.replace(/[^a-z0-9]/g,'');
   const exact=ff===fq||(fqC.length>=3&&ffC===fqC);
   if(compactExactOnly?ffC===fqC
      :exact||(!exactOnly&&(ff.startsWith(fq)||
      (fqC.length>=4&&ffC.startsWith(fqC))))){
    total++;
    /* build252: NO 400-row alphabetical cap before sorting — it hid
       comme/comment (com), bonjour (bon), main/maison (mai),
       merci/mère (mer), cette/celui (ce), quel/question (que)
       behind the first 400 alphabetical matches. The shard text is
       already fetched; collecting all matches is cheap. */
    if(rows.length<60000){
     const parts=line.split('\t');
     const r={form,lemma:parts[1]||'',pos:parts[2]||'',
      gloss:parts[3]||'',ipa:parts[4]||'',exact,
      rawExact:form.replace(/[’‘]/g,"'").toLowerCase()===rawQ.toLowerCase()};
     r.glossClean=bigGlossClean(r.gloss);
     r.quality=bigQuality(r,rawQ);
     rows.push(r);
    }
   }
  }};
 collect(texts);
 /* build252: joined clitics typed without apostrophe (sil, cest,
    jai, daccord, lecole, lheure) live in the letter+'_' shard, not
    the letter-pair shard the query routes to — fetch that small
    shard too and merge compact matches. */
 const clitic=/^(sil|sen|cest|nest|nen|jai|jen|daccord|dabord|dailleurs|deau|den|dy|men|ten|tes)/.test(fq);
 if(!exactOnly&&clitic&&idx[fq[0]+'_']&&!prefixes.includes(fq[0]+'_')){
  try{collect([await bigDictShard(fq[0]+'_')])}catch(e){}
 }
 /* Joined l+noun (lecole/lheure/lami/lenfant): no l'école form
    exists — forms are bare — so search the remainder (école/heure)
    when the joined query itself has no exact match. lune/livre have
    exact matches and never reach here. */
 if(!exactOnly&&fq[0]==='l'&&fq.length>=4&&fq[1]!=='l'
    &&!rows.some(r=>r.exact)){
  const sub=await bigDictSearch(fq.slice(1));
  if(sub&&sub.rows.length){rows.push(...sub.rows);total+=sub.total}
 }
 for(const l of BIG_OVERRIDES.split('\n')){
  if(!l.startsWith(fq+'|'))continue;
  const[pp,gloss,ipa]=l.slice(fq.length+1).split('|');
  const[form,pos]=pp.slice(1).includes(':')
   ?pp.slice(1).split(':'):[fq,pp.slice(1)];
  const r={form,lemma:'',pos,gloss,ipa,exact:true,
   rawExact:form.toLowerCase()===rawQ.toLowerCase()};
  r.glossClean=bigGlossClean(gloss);
  r.quality=bigQuality(r,rawQ)+(pp[0]==='+'?3:0);
  rows.push(r);total++;
 }
 /* Dedupe: apostrophe-type duplicates (aujourd'hui/aujourd’hui,
    s'il vous plaît variants, cafèt'/cafèt’) keep the best row;
    identical-form sense rows and exact duplicate lines collapse. */
 const seen=new Map(),deduped=[];
 for(const r of rows){
  const uni=r.form.replace(/[’‘]/g,"'");
  const prev=seen.get(uni);
  if(prev&&prev.form!==r.form){
   if(r.quality>prev.quality){deduped[deduped.indexOf(prev)]=r;seen.set(uni,r)}
   continue;
  }
  const dk=uni+'|'+r.pos+'|'+r.gloss;
  if(seen.has(dk))continue;
  seen.set(dk,r);if(!prev)seen.set(uni,r);
  deduped.push(r);
 }
 /* Accented query: raw-accent exact first (très>dès-style intent:
    dès, livré, où, là). Plain query: quality first so the standard
    form beats variants (école>ecole, très>tres, cœur>coeur). */
 const accented=rawQ.toLowerCase()!==fq;
 /* build256: fragment queries (cha/tra) put language-code exact
    rows (cha = Code du chamorro) above chat/tram. */
 const exactRank=r=>r.exact&&!/^Code (du|de la|de l')/.test(r.gloss)?1:0;
 deduped.sort((a,b)=>(exactRank(b)-exactRank(a))||
  (accented?(b.rawExact-a.rawExact):0)||
  b.quality-a.quality||(b.rawExact-a.rawExact)||
  a.form.length-b.form.length||a.form.localeCompare(b.form,'fr'));
 /* build256: multiword with no match (bonjour monsieur) falls
    back to its first word instead of a bare empty state. */
 if(!deduped.length&&/[\s-]/.test(fq)){const t=fq.split(/[\s-]+/)[0];
  if(t.length>=3&&t!==fq){const sub=await bigDictSearch(t);
   if(sub&&sub.rows.length)return{...sub,fallback:t}}}
 return{rows:deduped.slice(0,30),total,partial};
}
function viewVocab(initialQ){main.innerHTML=`<h2 class="title">${icon('book','section-icon')} المفردات والقاموس</h2>
 <p class="muted">دوّر بالفرنساوي أو العربي في كلمات المنهج بالعربي والصوت، وبالفرنساوي في قاموس كبير فيه 2,111,644 صيغة ومدخل فرنساوي بشرح فرنسي/إنجليزي. البحث بيشتغل من غير همزات فرنساوي كمان (اكتب cafe تلاقي café).</p>
 <div class="grid c2"><input id="dictQ" type="search" maxlength="80" placeholder="ابحث: café أو قهوة" aria-label="بحث في القاموس" value="${esc(initialQ||'')}">
 <select id="dictLv" aria-label="المستوى"><option value="">كل المستويات</option>${LEVELS.map(l=>`<option>${l}</option>`).join('')}</select></div>
 <p class="muted" id="dictCount" aria-live="polite">بيحمّل القاموس الكامل…</p><div class="vocab-list" id="dictBody"></div>
 <div id="dictPhrases"></div><div id="dictBig"></div>
 <p style="text-align:center;margin-top:1rem"><button class="btn ghost" id="dictMore" hidden>عرض المزيد</button></p>`;
 let shown=60,current={words:[],phrases:[]};
 const wordCard=w=>`<article class="vocab-card"><div class="vocab-head"><span class="vocab-word fr" lang="fr">${esc(frOf(w))}</span><span class="gender ${(w.gender||'').includes('مؤنث')?'f':'m'}">${esc(genderOf(w))}</span><span class="vocab-ipa fr" lang="fr" title="النطق الصوتي${w.base&&w.base.includes(' ')&&!(w.ipa||'').includes(' ')?' للكلمة الأولى بس':''}">${esc(ipaOf(w))}</span><span class="pill">${w.lv}</span></div><p class="vocab-ar">${esc(w.ar)}</p>${w.ex?`<p class="vocab-ex fr" lang="fr">${esc(w.ex)}</p><p class="vocab-exar muted">${esc(w.exAr||'')}</p>`:``}${w.unit?`<p class="muted"><a href="#/lesson/${w.lv}/${w.unit}">${w.lv} · وحدة ${w.unit}: ${esc(w.topic||'')}</a></p>`:`<p class="muted">${w.lv} · أساسيات</p>`}<div class="vocab-audio"><span class="va-label">الكلمة</span>${speakBtn(w.base,w.audio)}${w.ex?`<span class="va-label">الجملة</span>${speakBtn(w.ex,w.exAudio)}`:``}</div></article>`;
 const phraseCard=p=>`<article class="vocab-card"><div class="vocab-head"><span class="pill">${esc(p.kind)}</span>${p.reg?`<span class="pill gold">${esc(p.reg)}</span>`:''}<span class="pill">${p.lv}</span></div><p class="vocab-ex fr" lang="fr">${esc(p.fr)}</p><p class="vocab-ar">${esc(p.ar)}</p>${p.ex?`<p class="vocab-ex fr" lang="fr">${esc(p.ex)}</p>`:``}${p.exAr?`<p class="vocab-exar muted">${esc(p.exAr)}</p>`:``}${p.unit?`<p class="muted"><a href="#/lesson/${p.lv}/${p.unit}">${p.lv} · وحدة ${p.unit}</a></p>`:`<p class="muted"><a href="#/culture/${p.lv}">تعبيرات وثقافة ${p.lv}</a></p>`}<div class="vocab-audio"><span class="va-label">اسمعها</span>${speakBtn(p.fr)}${p.ex?`<span class="va-label">المثال</span>${speakBtn(p.ex)}`:``}</div></article>`;
 const paint=()=>{const rows=current.words.slice(0,shown);
  const idx=dictIndex();
  $('#dictCount').textContent=siteLang==='en'
   ?`Dict: ${idx.curriculumWords} words + ${idx.phrases.length} phrases — results: ${current.words.length} words${current.phrases.length?` and ${current.phrases.length} phrases`:''}, showing ${rows.length}`
   :`القاموس الكامل: ${idx.curriculumWords} كلمة + ${idx.phrases.length} عبارة وتعبير — النتائج: ${current.words.length} كلمة${current.phrases.length?` و${current.phrases.length} عبارة/تعبير`:''}، بيعرض ${rows.length} كلمة منها`;
  const qNow=$('#dictQ').value.trim(),lvNow=$('#dictLv').value;
  let emptyHTML='';
  if(!rows.length&&qNow){const sug=dictSuggest(qNow);
   const elsewhere=lvNow?dictSearch(qNow,'').words.length:0;
   emptyHTML=`<section class="empty-state"><span class="empty-icon">${icon('search')}</span>
   <h3>مفيش كلمات عن «${esc(qNow)}»${lvNow?' في مستوى '+lvNow:''}</h3>
   ${sug.length?`<p class="muted">قصدك:</p><div class="search-examples">${sug.map(x=>`<button type="button" class="chip" data-suggest="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}
   ${elsewhere?`<p class="muted">فيه ${elsewhere} نتيجة في مستويات تانية.</p><p><button type="button" class="btn ghost" id="dictClearLv">ابحث في كل المستويات</button></p>`
    :'<p class="muted">جرّب كلمة أقصر، أو من غير همزات، أو بالعربي بدل الفرنساوي (والعكس) — والقاموس الكبير تحت بيدوّر في ملايين الصيغ.</p>'}
   </section>`}
  $('#dictBody').innerHTML=rows.map(wordCard).join('')||emptyHTML
   ||'<p class="muted">لا نتائج في الكلمات — جرّب كلمة تانية أو من غير همزات.</p>';
  $$('#dictBody [data-suggest]').forEach(b=>b.onclick=()=>{
   $('#dictQ').value=b.dataset.suggest;render();$('#dictQ').focus()});
  const cl=$('#dictClearLv');if(cl)cl.onclick=()=>{$('#dictLv').value='';render()};
  $('#dictPhrases').innerHTML=current.phrases.length
   ?`<h3 class="title">عبارات وتعبيرات وعامية وثقافة (${current.phrases.length})${current.phrases.length>30?' <span class="muted">(عرض أول 30 — اكتب أكتر عشان تضيّق النتائج)</span>':''}</h3><div class="vocab-list">${current.phrases.slice(0,30).map(phraseCard).join('')}</div>`:'';
  const more=$('#dictMore');more.hidden=current.words.length<=shown;
  if(!more.hidden)more.textContent=`عرض المزيد (${current.words.length-shown} باقية)`};
 let bigToken=0;
 /* build252: when lemma differs, the stored IPA/gloss belong to the
    lemma (79.9% of IPA rows: cours→courir /ku.ʁiʁ/, est→être /ɛtʁ/,
    illimiteront→illimiter) — IPA moves to the lemma line so it is
    never read as this form's pronunciation. POS shows Arabic. */
 const bigCard=r=>{const lemmaIpa=r.lemma&&foldFr(r.lemma)!==foldFr(r.form);
  return `<article class="vocab-card"><div class="vocab-head"><span class="vocab-word fr" lang="fr">${esc(r.form)}</span>${r.pos?`<span class="pill" title="${esc(r.pos)}">${esc(BIG_POS_AR[r.pos]||r.pos)}</span>`:''}${r.ipa&&!lemmaIpa?`<span class="vocab-ipa fr" lang="fr">${esc(r.ipa)}</span>`:''}</div>${r.lemma?`<p class="muted">الصيغة الأساسية: <span class="fr" lang="fr">${esc(r.lemma)}</span>${lemmaIpa&&r.ipa?` <span class="vocab-ipa fr" lang="fr" title="نطق الصيغة الأساسية">${esc(r.ipa)}</span>`:''}</p>`:''}${r.glossClean?`<p class="vocab-exar" dir="auto">${esc(r.glossClean)}</p>`:''}<div class="vocab-audio"><span class="va-label">الكلمة</span>${speakBtn(r.form)}</div></article>`};
 const renderBig=q=>{const token=++bigToken;const box=$('#dictBig');if(!box)return;
  if(!q.trim()||/[؀-ۿ]/.test(q)){box.innerHTML='';return}
  box.innerHTML='<p class="muted">بيدوّر في القاموس الكبير…</p>';
  bigDictSearch(q).then(res=>{if(token!==bigToken||!$('#dictBig'))return;
   if(!res){box.innerHTML='<p class="muted">القاموس الكبير ما اتحمّلش — اتأكد من النت وجرّب تاني.</p>';return}
   box.innerHTML=res.short?'<p class="muted">اكتب حروف أكتر من الكلمة عشان القاموس الكبير يدور بدقة.</p>':res.rows.length
    ?`<h3 class="title">القاموس الكبير (${res.total} نتيجة)</h3>${res.fallback?`<p class="muted">مفيش نتيجة للعبارة كلها — دي نتائج «${esc(res.fallback)}».</p>`:''}${res.partial?'<p class="muted">دي نتائج الكلمة نفسها واللي بيبدأ بيها على طول — اكتب حروف أكتر عشان نتائج أوسع.</p>':''}<div class="vocab-list">${res.rows.map(bigCard).join('')}</div>`
    :'<p class="muted">مش موجودة في القاموس الكبير — اتأكد من الإملاء.</p>'}).catch(()=>{if(token===bigToken&&$('#dictBig'))box.innerHTML='<p class="muted">القاموس الكبير ما اتحمّلش — جرّب تاني.</p>'})};
 let dictLoaded=dictDataReady(),enTried=false;
 const render=()=>{shown=60;const q=$('#dictQ').value;
  /* build256: typing before the dictionary data lands showed a
     false empty state; keep the loading note until it arrives. */
  if(!dictLoaded){$('#dictCount').textContent='بيحمّل القاموس الكامل…';renderBig(q);return}
  current=dictSearch(q,$('#dictLv').value);paint();renderBig(q);
  /* build256: weak/no Latin hit may be English (airport) — load
     the English meanings once and re-run (cat/coffee already hit
     curated English synonyms, so they never pay this download). */
  if(q.trim()&&/[a-z]/i.test(q)&&!/[؀-ۿ]/.test(q)&&!enDict()
   &&!enTried&&(current.top||0)<80){enTried=true;
   ensureEnDict().then(ok=>{if(ok&&$('#dictQ')&&$('#dictQ').value===q)render()})}};
 $('#dictMore').onclick=()=>{shown+=60;paint()};
 let deb;$('#dictQ').oninput=()=>{clearTimeout(deb);deb=setTimeout(render,120)};
 $('#dictLv').onchange=render;
 if(dictDataReady())render();
 else ensureDictData().then(()=>{dictLoaded=true;if($('#dictQ'))render()})}
/* ===== build256 search audit: grammar + library ranking =====
   Grammar search was a raw substring over title+titleAr+when in
   level order: شرح mentions outranked the rule itself (المضارع
   listed futur proche/passé composé), الضمائر missed ضمائر
   المفعول (article), المجهول/passif found nothing, reversed
   multiword found nothing, and 0 results was a blank page.
   Library search (site search only) was title substring: mer hit
   fermer/premier, قط hit قطار, حب hit حبس, قهوة/قصة/شغل/عيلة
   found nothing, short words flooded, no ranking, and the library
   page itself had no search at all. */
const searchToks=s=>foldQ(s).split(/[^a-z0-9\u0600-\u06FF]+/).filter(Boolean)
 .map(t=>t.length>=4&&t.startsWith('ال')?t.slice(2)
  :t.length>=5&&t.startsWith('للم')?'م'+t.slice(3):t);
const GRAM_SYN={passif:['passive'],actif:['active'],past:['passe'],
 future:['futur'],pronouns:['pronoms'],pronoun:['pronom'],
 article:['articles'],conditional:['conditionnel'],
 comparative:['comparatif'],superlative:['superlatif'],
 questions:['question'],verbs:['verbes'],verb:['verbes','verbe'],
 tense:['temps'],tenses:['temps'],adjective:['adjectif'],
 adjectives:['adjectifs'],adverb:['adverbe'],noun:['nom'],nouns:['noms'],
 preposition:['prepositions'],prepositions:['prepositions'],
 conjunction:['conjonction','connecteurs'],relative:['relatifs'],
 imperative:['imperatif'],subjunctive:['subjonctif'],
 infinitive:['infinitif'],participle:['participe'],gerund:['gerondif'],
 possessive:['possessifs'],demonstrative:['demonstratifs'],
 interrogative:['interrogatif'],negation:['negation','negations'],
 reflexive:['pronominaux'],reported:['rapporte'],speech:['discours']};
function gramScore(title,titleAr,when,form,q){
 const fq=foldQ(q);if(!fq)return 1;
 const qt=searchToks(q).filter(t=>t.length>=2
  &&!['tense','tenses','voice','grammar','rule','rules','lesson',
   'lessons','قواعد','قاعده'].includes(t));
 if(!qt.length)return 0;
 const alts=t=>[t,...(GRAM_SYN[t]||[])];
 const titleT=new Set(searchToks(title)),arT=new Set(searchToks(titleAr));
 const whenT=new Set(searchToks((when||'')+' '+(form||'')));
 const inSet=(set,t)=>alts(t).some(a=>set.has(a)
  ||(a.length>=3&&[...set].some(x=>x.startsWith(a))));
 let s=0;
 /* build256: phrase tier is a contiguous token sequence, not a
    substring (mer in fermer, ami in famille were title hits). */
 const seqIn=arr=>arr.some((_,i)=>qt.every((t,j)=>
  alts(t).includes(arr[i+j])));
 if(fq.length>=3&&/[a-z]/.test(fq)&&seqIn(searchToks(title)))s=100;
 else if(fq.length>=3&&/[\u0600-\u06FF]/.test(fq)
  &&seqIn(searchToks(titleAr)))s=96;
 else if(qt.every(t=>inSet(titleT,t)))s=88;
 else if(qt.every(t=>inSet(arT,t)))s=84;
 else if(qt.every(t=>inSet(titleT,t)||inSet(arT,t)))s=80;
 else if(qt.every(t=>inSet(whenT,t)||inSet(titleT,t)||inSet(arT,t)))s=60;
 else{const m=qt.filter(t=>inSet(titleT,t)||inSet(arT,t)).length;
  if(m&&m>=Math.ceil(qt.length/2))s=40+5*m;
  else if(fq.length>=3&&(foldFr(title).includes(fq)
   ||foldAr(titleAr).includes(fq)
   ||foldQ(when||'').includes(fq)))s=45}
 if(s&&/^Révision/.test(title))s-=10; /* main rule before its révision */
 return s}
const LIB_SYN={'قهوه':['مقهي','cafe'],'قصه':['قصص'],'شغل':['عمل','travail'],
 'عيله':['عايله','اسره','famille'],'صديق':['اصدقاء','ami','amies'],
 'بحر':['mer'],'سفر':['رحله','voyage'],'مدرسه':['ecole'],'بيت':['maison'],
 'مدينه':['ville'],'حب':['amour'],'ليل':['nuit','ليله'],'يوم':['jour'],
 'عايله':['famille'],'اسره':['famille','عايله'],'عمل':['travail'],
 'رحله':['voyage'],'قط':['chat'],'كلب':['chien'],'ماء':['eau','ميه'],
 'خبز':['pain'],'كتاب':['livre'],'سياره':['voiture'],'قطار':['train'],
 'طقس':['meteo','temps'],'صحه':['sante'],'طبيب':['medecin'],
 'سوق':['marche'],'حديقه':['jardin'],'مفتاح':['cle'],'باب':['porte'],
 'شمس':['soleil'],'قمر':['lune'],'نجم':['etoile'],'مطر':['pluie'],
 'ثلج':['neige'],'ريح':['vent'],'نار':['feu'],'ذهب':['or'],
 'قلب':['coeur'],
 
 
 
 
 
 
 'وقت':['temps'],'مال':['argent'],'فلوس':['argent'],
 'اكل':['manger','nourriture'],'شرب':['boire'],'نوم':['dormir','sommeil'],
 'لعب':['jouer','jeu'],'موسيقي':['musique'],
 'فيلم':['film'],'رساله':['lettre'],
 'هديه':['cadeau'],'طفل':['enfant'],
 'امراه':['femme'],'رجل':['homme'],'صباح':['matin'],'مساء':['soir'],
 'شتاء':['hiver'],'صيف':['ete'],'ربيع':['printemps'],'خريف':['automne'],
 'يد':['main'],'عين':['oeil','yeux'],
 
 'عظم':['os']};
let _libIndex=null,_libIndexKey='';
function libIndex(){mergeLibraryExtra();
 const LIB=window.MF_LIBRARY||{};
 const total=LEVELS.reduce((n,lv)=>n+Object.values(LIB[lv]||{})
  .reduce((m,a)=>m+a.length,0),0);
 if(_libIndex&&_libIndexKey===total)return _libIndex;
 const out=[];
 for(const lv of LEVELS)for(const kind of['stories','conversations','readings'])
  ((LIB[lv]||{})[kind]||[]).forEach((it,i)=>{
   const body=it.lines?it.lines.map(l=>l[1]+' '+l[2]).join(' ')
    :(it.paras||[]).map(p=>p[0]+' '+p[1]).join(' ');
   out.push({lv,kind,i,it,t:it.t,ta:it.ta,href:`#/library/${lv}/${kind}/${i}`,
    titleT:new Set(searchToks(it.t+' '+it.ta)),
    titleTokArr:searchToks(it.t+' '+it.ta),
    vocabT:new Set(searchToks((it.vocab||[]).map(v=>v[0]+' '+v[1]).join(' '))),
    body:foldQ(body)})});
 _libIndex=out;_libIndexKey=total;return out}
const SEARCH_STOP=new Set(['le','la','les','de','des','du','un','une',
 'et','a','au','aux','en','the','to','an','of','في','من','الي','علي']);
function libSearch(q){
 const fq=foldQ(q);if(!fq||SEARCH_STOP.has(fq))return[];
 const qt=searchToks(q).filter(t=>t.length>=2);
 if(!qt.length)return[];
 const alts=t=>[t,...(LIB_SYN[t]||[])];
 const inSet=(set,t)=>alts(t).some(a=>set.has(a)
  ||(a.length>=3&&[...set].some(x=>x.startsWith(a))));
 const kindOrd={stories:0,conversations:1,readings:2};
 return libIndex().map(e=>{let s=0;
   if(fq.length>=3&&e.titleTokArr.some((_,i)=>qt.every((t,j)=>
     alts(t).includes(e.titleTokArr[i+j]))))s=100;
   else if(qt.every(t=>inSet(e.titleT,t)))s=90;
   else if(qt.every(t=>alts(t).some(a=>a.length>=3))
     &&qt.every(t=>inSet(e.vocabT,t)))s=70;
   else if(qt.every(t=>alts(t).some(a=>a.length>=3
     &&(e.body.includes(' '+a+' ')||e.body.includes(' '+a+'.')
     ||e.body.includes(' '+a+',')||e.body.startsWith(a+' ')))))s=50;
   else{const m=qt.filter(t=>inSet(e.titleT,t)).length;
    if(m&&m>=Math.ceil(qt.length/2)&&qt.length>1)s=40+5*m}
   return{...e,score:s}})
  .filter(e=>e.score>0)
  .sort((a,b)=>b.score-a.score
   ||LEVELS.indexOf(a.lv)-LEVELS.indexOf(b.lv)
   ||kindOrd[a.kind]-kindOrd[b.kind]||a.i-b.i)
  /* build256: with a title hit present, body-only mentions
     (café in 37 texts) are noise below the cap. */
  .filter((e,_,arr)=>!arr.length||arr[0].score<90||e.score>=70)}
function viewGrammar(){
 /* Stage 75: grammar reference now includes unit rules + Stage 35
    foundation packs + Stage 75 gap pack, all searchable per level. */
 const extraRules=lv=>[
  ...(((window.MF_FOUND35||{})[lv]||{}).grammar||[]).map(g=>({g:{title:g.t,titleAr:g.ta,when:g.ex,form:'',
    examples:(g.examples||[]).map(x=>({t:x[0],ar:x[1]})),mistakes:[],quiz:g.quiz?[g.quiz]:[]},lv,unit:0})),
  ...(((window.MF_GRAM75||{})[lv])||[]).map(g=>({g:{title:g.t,titleAr:g.ta,when:g.when,form:g.form,
    examples:(g.ex||[]).map(x=>({t:x[0],ar:x[1]})),
    mistakes:(g.mis||[]).map(m=>({w:m[0],r:m[1],why:m[2]})),quiz:g.quiz||[]},lv,unit:0}))];
 const unitRules=lv=>D[lv].units.map(u=>({g:u.grammar,lv,unit:u.id}));
 const totalRules=LEVELS.reduce((n,lv)=>n+unitRules(lv).length+extraRules(lv).length,0);
 const rules={};let ri=0;
 main.innerHTML=`<h2 class="title">${icon('blocks','section-icon')} مرجع القواعد</h2>
 <p class="muted">${totalRules} قاعدة مرتبة بالمستوى: قواعد الوحدات بترتيب ظهورها، وبعدها قواعد الإكمال اللي بتسد فجوات منهج CECRL في كل مستوى. أغلب القواعد بشرح وتركيب وأمثلة بصوتها وأخطاء شائعة عند العرب واختبار سريع. اختر مستواك أو ابحث، وافتح القاعدة اللي عايز تراجعها — ولو لسه بتتعلمها أول مرة، ادرسها جوه درسها أو صفحة إكمال مستواك بالترتيب.</p>
 <input id="gramQ" type="search" maxlength="80" placeholder="ابحث في القواعد بالفرنساوي أو العربي… (مثال: subjonctif أو الماضي)" aria-label="بحث في القواعد">
 <p class="muted" id="gramCount" aria-live="polite"></p>
 <div class="filter-pills pills-all" role="group" aria-label="تصفية حسب المستوى">
  <button type="button" data-glv="" aria-pressed="true">كل المستويات</button>
  ${LEVELS.map(lv=>`<button type="button" data-glv="${lv}" aria-pressed="false">${lv}</button>`).join('')}
 </div>
 <div id="gramEmpty"></div>
 ${LEVELS.map(lv=>`<section class="block grammar-level" data-level="${lv}"><h3>${lv} — ${D[lv].nameAr} (${unitRules(lv).length+extraRules(lv).length} قاعدة)</h3>
 ${[...unitRules(lv),...extraRules(lv)].map(({g,unit})=>{const id=ri++;rules[id]={g,lv,unit};return `
 <details class="grammar-acc" data-rule="${id}" data-search="${esc(foldQ(g.title+' '+g.titleAr+' '+g.when))}"><summary><span class="fr" lang="fr">${esc(g.title)}</span> — ${escAr(g.titleAr)}
  <span class="pill">${lv} · ${unit?'وحدة '+unit:'إكمال'}</span></summary><div class="grammar-body"></div>
 </details>`}).join('')}
 </section>`).join('')}`;
 /* Stage 22: rule bodies render on first open only (was ~900KB DOM upfront) */
 $$('.grammar-acc').forEach(acc=>acc.addEventListener('toggle',()=>{
  if(!acc.open||acc.dataset.filled)return;acc.dataset.filled='1';
  const{g,lv,unit}=rules[acc.dataset.rule];
  acc.querySelector('.grammar-body').innerHTML=`
  <div class="grammar-part"><h3>إمتى تستخدمها؟</h3><p>${escAr(g.when)}</p></div>
  ${g.form?`<div class="grammar-part"><h3>التركيب</h3><p class="grammar-form">${esc(g.form)}</p></div>`:''}
  <div class="grammar-part"><h3>أمثلة</h3>
  ${g.examples.map(e=>`<p class="grammar-ex"><span class="fr" lang="fr">${esc(e.t)}</span> ${speakBtn(e.t)}<br><span class="muted">${esc(e.ar)}</span></p>`).join('')}</div>
  ${(g.mistakes||[]).length?`<div class="grammar-part"><h3>أخطاء شائعة عند العرب</h3>
  ${g.mistakes.map(m=>`<p class="mistake">${icon('alert')} <span class="fr" lang="fr"><s>${esc(m.w)}</s> → <strong>${esc(m.r)}</strong></span> ${speakBtn(m.r)}<br><span class="muted">${esc(m.why)}</span></p>`).join('')}</div>`:''}
  ${(g.quiz||[]).length?`<div class="grammar-part"><h3>اختبر القاعدة</h3><div class="gram-quiz"></div></div>`:''}
  <p><a class="text-link" href="${unit?`#/lesson/${lv}/${unit}`:`#/foundation/${lv}`}">${unit?`ادرسها في وحدة ${unit}`:`ادرسها في إكمال مستوى ${lv}`} ←</a></p>`;
  const box=acc.querySelector('.gram-quiz');
  if(box){const ex=(g.quiz||[]).map(q=>({q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,options:q.o,answer:q.a,why:q.why}));
   if(ex.length){box.innerHTML=ex.map(exerciseHTML).join('');wireExercises(box,ex,c=>{if(c)addPracticeXP(3,'لمراجعة قاعدة')})}}
 }));
 let gLv='';
 /* build256: ranked grammar search (gramScore) — title matches
    first inside each level, original order restored when cleared;
    honest empty state with suggestions instead of a blank page. */
 $$('.grammar-acc').forEach((acc,i)=>acc.dataset.ord=i);
 const applyGramFilter=()=>{const qRaw=$('#gramQ').value.trim();
  const q=foldQ(qRaw);let shown=0,shownAll=0;
  /* build256: with a title-tier hit present, when-text-only
     mentions (الماضي in 40 explanations) drop out. */
  let gramMax=0;
  if(q)$$('.grammar-acc').forEach(acc=>{const{g}=rules[acc.dataset.rule];
   acc._score=gramScore(g.title,g.titleAr,g.when,g.form,qRaw);
   gramMax=Math.max(gramMax,acc._score)});
  const gramFloor=gramMax>=84?61:0;
  $$('.grammar-level').forEach(sec=>{let secShown=0;
   const accs=[...sec.querySelectorAll('.grammar-acc')];
   accs.forEach(acc=>{const{g}=rules[acc.dataset.rule];
    if(!q)acc._score=1;
    if(acc._score>0&&acc._score>=gramFloor)shownAll++;
    const ok=(!gLv||sec.dataset.level===gLv)&&acc._score>0&&acc._score>=gramFloor;
    acc.hidden=!ok;if(ok){shown++;secShown++}});
   accs.sort((a,b)=>q?(b._score-a._score||a.dataset.ord-b.dataset.ord)
     :a.dataset.ord-b.dataset.ord)
    .forEach(acc=>sec.appendChild(acc));
   sec.hidden=secShown===0});
  $('#gramCount').textContent=q||gLv
   ?(shown?`${shown} قاعدة مطابقة${qRaw?' لـ«'+qRaw+'»':''}`:'مفيش قواعد مطابقة')
   :`${totalRules} قاعدة في المستويات الستة`;
  const empty=$('#gramEmpty');
  if(empty)empty.innerHTML=(q||gLv)&&!shown?`<section class="empty-state">
   <span class="empty-icon">${icon('search')}</span>
   <h3>مفيش قواعد عن «${esc(qRaw)}»${gLv?' في مستوى '+gLv:''}</h3>
   ${gLv&&shownAll?`<p class="muted">فيه ${shownAll} قاعدة مطابقة في مستويات تانية.</p>
    <p><button type="button" class="btn ghost" id="gramClearLv">ابحث في كل المستويات</button></p>`
    :`<p class="muted">جرّب اسم القاعدة بالفرنساوي أو العربي، أو كلمة أقصر.</p>
    <div class="search-examples"><span class="muted">جرّب:</span>${['subjonctif','الماضي','النفي','الضمائر','المستقبل'].map(x=>`<button type="button" class="chip" data-gq="${x}">${x}</button>`).join('')}</div>`}
   </section>`:'';
  $$('#gramEmpty [data-gq]').forEach(b=>b.onclick=()=>{
   $('#gramQ').value=b.dataset.gq;applyGramFilter();$('#gramQ').focus()});
  const gc=$('#gramClearLv');if(gc)gc.onclick=()=>{gLv='';
   $$('[data-glv]').forEach(x=>x.setAttribute('aria-pressed',
    String(!x.dataset.glv)));applyGramFilter()}};
 $$('[data-glv]').forEach(btn=>btn.onclick=()=>{gLv=btn.dataset.glv;
  $$('[data-glv]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));applyGramFilter()});
 $('#gramQ').oninput=applyGramFilter;applyGramFilter()}
/* Conjugation data: present/passé composé/futur stored; imparfait,
   conditionnel and subjonctif derived by the standard French rules
   (imparfait stem from nous-form, conditionnel = futur stem + imparfait
   endings, subjonctif stem from ils-form) with irregular stems listed. */
const VERB_BASE={
être:{ar:'يكون',present:['je suis','tu es','il est','nous sommes','vous êtes','ils sont'],
 passe:['j’ai été','tu as été','il a été','nous avons été','vous avez été','ils ont été'],
 futur:['je serai','tu seras','il sera','nous serons','vous serez','ils seront'],imp:'ét',subj:['soi','soy'],subjForms:['que je sois','que tu sois','qu’il soit','que nous soyons','que vous soyez','qu’ils soient']},
avoir:{ar:'يملك / عنده',present:['j’ai','tu as','il a','nous avons','vous avez','ils ont'],
 passe:['j’ai eu','tu as eu','il a eu','nous avons eu','vous avez eu','ils ont eu'],
 futur:['j’aurai','tu auras','il aura','nous aurons','vous aurez','ils auront'],imp:'av',subj:['ai','ay'],subjForms:['que j’aie','que tu aies','qu’il ait','que nous ayons','que vous ayez','qu’ils aient']},
aller:{ar:'يذهب',present:['je vais','tu vas','il va','nous allons','vous allez','ils vont'],
 passe:['je suis allé','tu es allé','il est allé','nous sommes allés','vous êtes allés','ils sont allés'],
 futur:['j’irai','tu iras','il ira','nous irons','vous irez','ils iront'],imp:'all',subj:['aill','all']},
faire:{ar:'يفعل / يعمل',present:['je fais','tu fais','il fait','nous faisons','vous faites','ils font'],
 passe:['j’ai fait','tu as fait','il a fait','nous avons fait','vous avez fait','ils ont fait'],
 futur:['je ferai','tu feras','il fera','nous ferons','vous ferez','ils feront'],imp:'fais',subj:['fass','fass']},
parler:{ar:'يتكلم',present:['je parle','tu parles','il parle','nous parlons','vous parlez','ils parlent'],
 passe:['j’ai parlé','tu as parlé','il a parlé','nous avons parlé','vous avez parlé','ils ont parlé'],
 futur:['je parlerai','tu parleras','il parlera','nous parlerons','vous parlerez','ils parleront'],imp:'parl',subj:['parl','parl']},
finir:{ar:'ينهي',present:['je finis','tu finis','il finit','nous finissons','vous finissez','ils finissent'],
 passe:['j’ai fini','tu as fini','il a fini','nous avons fini','vous avez fini','ils ont fini'],
 futur:['je finirai','tu finiras','il finira','nous finirons','vous finirez','ils finiront'],imp:'finiss',subj:['finiss','finiss']},
vendre:{ar:'يبيع',present:['je vends','tu vends','il vend','nous vendons','vous vendez','ils vendent'],
 passe:['j’ai vendu','tu as vendu','il a vendu','nous avons vendu','vous avez vendu','ils ont vendu'],
 futur:['je vendrai','tu vendras','il vendra','nous vendrons','vous vendrez','ils vendront'],imp:'vend',subj:['vend','vend']},
pouvoir:{ar:'يستطيع',present:['je peux','tu peux','il peut','nous pouvons','vous pouvez','ils peuvent'],
 passe:['j’ai pu','tu as pu','il a pu','nous avons pu','vous avez pu','ils ont pu'],
 futur:['je pourrai','tu pourras','il pourra','nous pourrons','vous pourrez','ils pourront'],imp:'pouv',subj:['puiss','puiss']},
vouloir:{ar:'يريد',present:['je veux','tu veux','il veut','nous voulons','vous voulez','ils veulent'],
 passe:['j’ai voulu','tu as voulu','il a voulu','nous avons voulu','vous avez voulu','ils ont voulu'],
 futur:['je voudrai','tu voudras','il voudra','nous voudrons','vous voudrez','ils voudront'],imp:'voul',subj:['veuill','voul']},
venir:{ar:'يأتي',present:['je viens','tu viens','il vient','nous venons','vous venez','ils viennent'],
 passe:['je suis venu','tu es venu','il est venu','nous sommes venus','vous êtes venus','ils sont venus'],
 futur:['je viendrai','tu viendras','il viendra','nous viendrons','vous viendrez','ils viendront'],imp:'ven',subj:['vienn','ven']},
devoir:{ar:'يجب عليه',present:['je dois','tu dois','il doit','nous devons','vous devez','ils doivent'],
 passe:['j’ai dû','tu as dû','il a dû','nous avons dû','vous avez dû','ils ont dû'],
 futur:['je devrai','tu devras','il devra','nous devrons','vous devrez','ils devront'],imp:'dev',subj:['doiv','dev']},
savoir:{ar:'يعرف (معلومة)',present:['je sais','tu sais','il sait','nous savons','vous savez','ils savent'],
 passe:['j’ai su','tu as su','il a su','nous avons su','vous avez su','ils ont su'],
 futur:['je saurai','tu sauras','il saura','nous saurons','vous saurez','ils sauront'],imp:'sav',subj:['sach','sach']},
prendre:{ar:'يأخذ',present:['je prends','tu prends','il prend','nous prenons','vous prenez','ils prennent'],
 passe:['j’ai pris','tu as pris','il a pris','nous avons pris','vous avez pris','ils ont pris'],
 futur:['je prendrai','tu prendras','il prendra','nous prendrons','vous prendrez','ils prendront'],imp:'pren',subj:['prenn','pren']},
mettre:{ar:'يضع / يلبس',present:['je mets','tu mets','il met','nous mettons','vous mettez','ils mettent'],
 passe:['j’ai mis','tu as mis','il a mis','nous avons mis','vous avez mis','ils ont mis'],
 futur:['je mettrai','tu mettras','il mettra','nous mettrons','vous mettrez','ils mettront'],imp:'mett',subj:['mett','mett']},
dire:{ar:'يقول',present:['je dis','tu dis','il dit','nous disons','vous dites','ils disent'],
 passe:['j’ai dit','tu as dit','il a dit','nous avons dit','vous avez dit','ils ont dit'],
 futur:['je dirai','tu diras','il dira','nous dirons','vous direz','ils diront'],imp:'dis',subj:['dis','dis']},
voir:{ar:'يرى',present:['je vois','tu vois','il voit','nous voyons','vous voyez','ils voient'],
 passe:['j’ai vu','tu as vu','il a vu','nous avons vu','vous avez vu','ils ont vu'],
 futur:['je verrai','tu verras','il verra','nous verrons','vous verrez','ils verront'],imp:'voy',subj:['voi','voy']},
connaître:{ar:'يعرف (شخص/مكان)',present:['je connais','tu connais','il connaît','nous connaissons','vous connaissez','ils connaissent'],
 passe:['j’ai connu','tu as connu','il a connu','nous avons connu','vous avez connu','ils ont connu'],
 futur:['je connaîtrai','tu connaîtras','il connaîtra','nous connaîtrons','vous connaîtrez','ils connaîtront'],imp:'connaiss',subj:['connaiss','connaiss']},
écrire:{ar:'يكتب',present:['j’écris','tu écris','il écrit','nous écrivons','vous écrivez','ils écrivent'],
 passe:['j’ai écrit','tu as écrit','il a écrit','nous avons écrit','vous avez écrit','ils ont écrit'],
 futur:['j’écrirai','tu écriras','il écrira','nous écrirons','vous écrirez','ils écriront'],imp:'écriv',subj:['écriv','écriv']},
lire:{ar:'يقرأ',present:['je lis','tu lis','il lit','nous lisons','vous lisez','ils lisent'],
 passe:['j’ai lu','tu as lu','il a lu','nous avons lu','vous avez lu','ils ont lu'],
 futur:['je lirai','tu liras','il lira','nous lirons','vous lirez','ils liront'],imp:'lis',subj:['lis','lis']},
ouvrir:{ar:'يفتح',present:['j’ouvre','tu ouvres','il ouvre','nous ouvrons','vous ouvrez','ils ouvrent'],
 passe:['j’ai ouvert','tu as ouvert','il a ouvert','nous avons ouvert','vous avez ouvert','ils ont ouvert'],
 futur:['j’ouvrirai','tu ouvriras','il ouvrira','nous ouvrirons','vous ouvrirez','ils ouvriront'],imp:'ouvr',subj:['ouvr','ouvr']},
partir:{ar:'يغادر',present:['je pars','tu pars','il part','nous partons','vous partez','ils partent'],
 passe:['je suis parti','tu es parti','il est parti','nous sommes partis','vous êtes partis','ils sont partis'],
 futur:['je partirai','tu partiras','il partira','nous partirons','vous partirez','ils partiront'],imp:'part',subj:['part','part']},
dormir:{ar:'ينام',present:['je dors','tu dors','il dort','nous dormons','vous dormez','ils dorment'],
 passe:['j’ai dormi','tu as dormi','il a dormi','nous avons dormi','vous avez dormi','ils ont dormi'],
 futur:['je dormirai','tu dormiras','il dormira','nous dormirons','vous dormirez','ils dormiront'],imp:'dorm',subj:['dorm','dorm']},
attendre:{ar:'ينتظر',present:['j’attends','tu attends','il attend','nous attendons','vous attendez','ils attendent'],
 passe:['j’ai attendu','tu as attendu','il a attendu','nous avons attendu','vous avez attendu','ils ont attendu'],
 futur:['j’attendrai','tu attendras','il attendra','nous attendrons','vous attendrez','ils attendront'],imp:'attend',subj:['attend','attend']},
choisir:{ar:'يختار',present:['je choisis','tu choisis','il choisit','nous choisissons','vous choisissez','ils choisissent'],
 passe:['j’ai choisi','tu as choisi','il a choisi','nous avons choisi','vous avez choisi','ils ont choisi'],
 futur:['je choisirai','tu choisiras','il choisira','nous choisirons','vous choisirez','ils choisiront'],imp:'choisiss',subj:['choisiss','choisiss']},
/* Stage 81: six more essential verbs (30 total). */
appeler:{ar:'ينادي / يتصل بـ',present:['j’appelle','tu appelles','il appelle','nous appelons','vous appelez','ils appellent'],
 passe:['j’ai appelé','tu as appelé','il a appelé','nous avons appelé','vous avez appelé','ils ont appelé'],
 futur:['j’appellerai','tu appelleras','il appellera','nous appellerons','vous appellerez','ils appelleront'],imp:'appel',subj:['appell','appel']},
acheter:{ar:'يشتري',present:['j’achète','tu achètes','il achète','nous achetons','vous achetez','ils achètent'],
 passe:['j’ai acheté','tu as acheté','il a acheté','nous avons acheté','vous avez acheté','ils ont acheté'],
 futur:['j’achèterai','tu achèteras','il achètera','nous achèterons','vous achèterez','ils achèteront'],imp:'achet',subj:['achèt','achet']},
boire:{ar:'يشرب',present:['je bois','tu bois','il boit','nous buvons','vous buvez','ils boivent'],
 passe:['j’ai bu','tu as bu','il a bu','nous avons bu','vous avez bu','ils ont bu'],
 futur:['je boirai','tu boiras','il boira','nous boirons','vous boirez','ils boiront'],imp:'buv',subj:['boiv','buv']},
tenir:{ar:'يمسك / يتمسك بـ',present:['je tiens','tu tiens','il tient','nous tenons','vous tenez','ils tiennent'],
 passe:['j’ai tenu','tu as tenu','il a tenu','nous avons tenu','vous avez tenu','ils ont tenu'],
 futur:['je tiendrai','tu tiendras','il tiendra','nous tiendrons','vous tiendrez','ils tiendront'],imp:'ten',subj:['tienn','ten']},
suivre:{ar:'يتبع / يتابع',present:['je suis','tu suis','il suit','nous suivons','vous suivez','ils suivent'],
 passe:['j’ai suivi','tu as suivi','il a suivi','nous avons suivi','vous avez suivi','ils ont suivi'],
 futur:['je suivrai','tu suivras','il suivra','nous suivrons','vous suivrez','ils suivront'],imp:'suiv',subj:['suiv','suiv']},
vivre:{ar:'يعيش',present:['je vis','tu vis','il vit','nous vivons','vous vivez','ils vivent'],
 passe:['j’ai vécu','tu as vécu','il a vécu','nous avons vécu','vous avez vécu','ils ont vécu'],
 futur:['je vivrai','tu vivras','il vivra','nous vivrons','vous vivrez','ils vivront'],imp:'viv',subj:['viv','viv']}};
/* Stage 81 irregular highlights: what makes each verb special, in Arabic. */
const VERB_NOTES={
être:'شاذ بالكامل: suis/es/est/sommes/êtes/sont، والماضي الناقص j’étais، والمنصوب que je sois، والأمر sois !',
avoir:'شاذ: j’ai/as/a/avons/avez/ont، والمستقبل j’aurai، والمنصوب que j’aie، والأمر aie !',
aller:'ثلاثة جذور: je vais / nous allons / j’irai، وبياخد être في الماضي (je suis allé)، والأمر va ! مش vas.',
faire:'nous faisons وvous faites وils font شاذة، والمستقبل je ferai، والمنصوب que je fasse.',
parler:'منتظم من مجموعة -er: النموذج اللي تقيس عليه باقي أفعال -er.',
finir:'منتظم من مجموعة -ir بـ -iss-: nous finissons، واسم المفعول fini.',
vendre:'منتظم من مجموعة -re: je vends / il vend من غير نهاية، واسم المفعول vendu.',
pouvoir:'je peux / nous pouvons / ils peuvent، والمستقبل je pourrai، والمنصوب que je puisse — ومالوش صيغة أمر مستخدمة.',
vouloir:'je veux / nous voulons / ils veulent، والمنصوب que je veuille، والأمر الرسمي veuillez (veuillez patienter).',
venir:'je viens / nous venons / ils viennent، والمستقبل je viendrai، وبياخد être (je suis venu).',
devoir:'je dois / nous devons / ils doivent، واسم المفعول dû بعلامة ^ عشان يفرق عن du.',
savoir:'je sais، والمستقبل je saurai، والمنصوب que je sache، والأمر sache !',
prendre:'je prends / nous prenons / ils prennent (n بتتضاعف)، واسم المفعول pris.',
mettre:'je mets / il met بـ t واحدة من غير s، وnous mettons بـ t مضاعفة، واسم المفعول mis.',
dire:'vous dites شاذة (مش disez)، واسم المفعول dit.',
voir:'je vois / nous voyons / ils voient، والمستقبل je verrai بـ r مضاعفة.',
connaître:'je connais / nous connaissons، وعلامة ^ في il connaît، واسم المفعول connu.',
écrire:'j’écris / nous écrivons (v بتظهر في الجمع)، واسم المفعول écrit.',
lire:'je lis / nous lisons، واسم المفعول lu القصير.',
ouvrir:'بيتصرف زي -er في المضارع (j’ouvre)، واسم المفعول ouvert، والأمر ouvre ! من غير s.',
partir:'je pars / nous partons، وبياخد être (je suis parti).',
dormir:'je dors / nous dormons: حرف m بيختفي في المفرد.',
attendre:'منتظم من مجموعة -re زي vendre، واسم المفعول attendu.',
choisir:'منتظم من مجموعة -ir بـ -iss- زي finir، واسم المفعول choisi.',
appeler:'الـ l بتتضاعف: j’appelle / nous appelons، والمستقبل j’appellerai.',
acheter:'الـ e بتقلب è: j’achète / nous achetons، والمستقبل j’achèterai.',
boire:'ثلاث صيغ للجذر: je bois / nous buvons / ils boivent، واسم المفعول bu.',
tenir:'je tiens / nous tenons / ils tiennent، والمستقبل je tiendrai — زي venir.',
suivre:'je suis هنا معناها «أنا أتابع» مش «أنا أكون»! واسم المفعول suivi.',
vivre:'je vis / nous vivons، واسم المفعول vécu.'};
const PRON6=['je','tu','il','nous','vous','ils'];
const withPron=(stem,end,i)=>{const w=stem+end;
 return i===0&&/^[aeiouyàâéèêëîïôöùûü]/i.test(w)?'j’'+w:PRON6[i]+' '+w};
const IMP_END=['ais','ais','ait','ions','iez','aient'];
const SUBJ_END=['e','es','e','ions','iez','ent'];
const VERBS={};
const IMP_OVER={être:['sois','soyons','soyez'],avoir:['aie','ayons','ayez'],
 savoir:['sache','sachons','sachez'],vouloir:['veuille','veuillons','veuillez'],
 aller:['va','allons','allez'],pouvoir:null};
const simpleTables=d=>{
 const futStem=d.futur[0].replace(/^(je |j’)/,'').replace(/ai$/,'');
 return{present:d.present,futur:d.futur,
  imparfait:IMP_END.map((e,i)=>withPron(d.imp,e,i)),
  conditionnel:IMP_END.map((e,i)=>withPron(futStem,e,i)),
  subjonctif:d.subjForms||SUBJ_END.map((e,i)=>{
   const stem=i===3||i===4?d.subj[1]:d.subj[0];const w=stem+e;
   return i===0&&/^[aeiouyàâéèêëîïôöùûü]/i.test(w)?'que j’'+w:
    (i===2?'qu’il ':i===5?'qu’ils ':'que '+PRON6[i]+' ')+w})}};
const AUX_TABLES={avoir:simpleTables(VERB_BASE.avoir),être:simpleTables(VERB_BASE.être)};
Object.entries(VERB_BASE).forEach(([v,d])=>{
 const{imparfait,conditionnel,subjonctif}=simpleTables(d);
 /* Stage 81: auxiliary + participe passé, parsed from passé composé.
    Compound tenses are built from the auxiliary's own tables, and their
    audio reuses two recorded clips (auxiliary form + participe). */
 const aux=d.passe[0].startsWith('je suis')?'être':'avoir';
 const pp=d.passe[0].replace(/^(j’ai|je suis) /,'');
 const ppPl=d.passe[3].split(' ').pop();
 const ppAt=i=>(i>=3?ppPl:pp);
 const compound=auxForms=>auxForms.map((a,i)=>a+' '+ppAt(i));
 const auxOf=t=>AUX_TABLES[aux][t];
 /* For être/avoir themselves the auxiliary is avoir (j’ai été / j’ai eu). */
 const parts={};
 const withParts=(key,auxForms)=>{parts[key]=auxForms.map((a,i)=>[a,ppAt(i)]);
  return compound(auxForms)};
 let imperatif=null;
 if(v in IMP_OVER)imperatif=IMP_OVER[v];
 else{let tu=d.present[1].replace(/^tu /,'');
  if(/es$/.test(tu)&&(v.endsWith('er')||v==='ouvrir'))tu=tu.replace(/s$/,'');
  imperatif=[tu,d.present[3].replace(/^nous /,''),d.present[4].replace(/^vous /,'')]}
 VERBS[v]={ar:d.ar,aux,pp,parts,present:d.present,passe:withParts('passe',auxOf('present')),
  imparfait,futur:d.futur,conditionnel,subjonctif,imperatif,
  plusque:withParts('plusque',auxOf('imparfait')),
  futurant:withParts('futurant',auxOf('futur')),
  condpasse:withParts('condpasse',auxOf('conditionnel')),
  subjpasse:withParts('subjpasse',auxOf('subjonctif'))}});
const TENSES={present:['المضارع','Présent','A1','للحاضر والعادة اليومية والحقائق العامة.'],
 imperatif:['صيغة الأمر','Impératif','A1','للطلب والأمر والنصيحة من غير ضمير: Parle ! / Parlons ! / Parlez ! — أفعال -er بتشيل الـ s في المفرد (parle مش parles)، وaller أمرها va وouvrir أمرها ouvre.'],
 passe:['الماضي المركب','Passé composé','A2','لحدث خلص في الماضي: avoir أو être في المضارع + اسم المفعول (participe passé). أفعال الحركة زي aller وvenir وpartir بتاخد être واسم المفعول بيتفق مع الفاعل (allé / allée / allés).'],
 imparfait:['الماضي الناقص','Imparfait','A2','للوصف والعادات في الماضي: جذر nous في المضارع + نهايات -ais, -ais, -ait, -ions, -iez, -aient. الاستثناء الوحيد être: j’étais.'],
 futur:['المستقبل البسيط','Futur simple','A2','للي هيحصل بعدين: جذر المستقبل + نهايات -ai, -as, -a, -ons, -ez, -ont.'],
 conditionnel:['الصيغة الشرطية الحاضرة','Conditionnel présent','B1','للطلب المؤدب والافتراض: جذر المستقبل + نهايات الماضي الناقص. Je voudrais = عايز من فضلك.'],
 subjonctif:['صيغة المنصوب','Subjonctif présent','B1','بعد il faut que و je veux que والتعبير عن ضرورة أو رغبة أو شك: جذر ils في المضارع + نهايات -e, -es, -e, -ions, -iez, -ent، ما عدا أفعال شاذة زي être (sois) وavoir (aie) وfaire (fasse) وpouvoir (puisse) وsavoir (sache).'],
 plusque:['الماضي التام','Plus-que-parfait','B1','لحدث حصل قبل حدث تاني في الماضي: avoir/être في الماضي الناقص + اسم المفعول. J’avais déjà mangé quand il est arrivé.'],
 futurant:['المستقبل التام','Futur antérieur','B1','لحدث هيكون خلص قبل لحظة في المستقبل: avoir/être في المستقبل + اسم المفعول. Quand tu arriveras, j’aurai fini. (تقديم في B1 وبيتثبّت في B2.)'],
 condpasse:['الصيغة الشرطية الماضية','Conditionnel passé','B2','للندم والافتراض في الماضي: avoir/être في الصيغة الشرطية + اسم المفعول. J’aurais voulu venir = كنت عايز آجي (وما حصلش).'],
 subjpasse:['المنصوب الماضي','Subjonctif passé','B2','بعد il faut que لما الحدث خلص قبل الكلام: avoir/être في المنصوب + اسم المفعول، وبيظهر أكتر في الكتابة الرسمية. Je suis content que tu sois venu.']};
const PERSONS=['je','tu','il/elle','nous','vous','ils/elles'];
/* Conjugation audit: distractors used to be the same tense/person of
   OTHER verbs, so in 59% of exam questions the correct option was the
   only form of the asked verb at all — the exam could be passed by
   recognising the verb root without knowing any ending. Distractors
   are now other forms of the SAME verb (same person in other tenses +
   same tense with other persons), which tests tense/person endings.
   Imperative keeps other-verb forms: same-verb alternatives are only
   the 2 other persons, and pronoun-bearing forms would be a tell.
   Subjonctif pools stay inside the two que-tenses for the same reason.
   Pool always yields 4 options (verified exhaustively per level,
   incl. A1 présent whose pool is just the 5 other persons). */
/* Audit: distractor tenses came from all 8 regardless of level, so
   A1 présent (short) sat beside compound/future forms and a
   shortest-answer picker won ~38-40%. The tense list below is in
   level order (present A1; passe/imparfait/futur A2; conditionnel/
   plusque/futurant B1; condpasse B2), so slice it to the exam level
   (trainer passes no lv: the tense's own level applies). */
function conjOptions(v,tense,i,lv){
 const d=VERBS[v],forms=d[tense],correct=forms[i],
  others=forms.filter((_,j)=>j!==i);
 let pool;
 if(tense==='imperatif')
  pool=others.concat(sample(Object.keys(VERBS)
   .filter(x=>x!==v&&VERBS[x].imperatif),6).map(x=>VERBS[x].imperatif[i]));
 else if(tense.startsWith('subj'))
  pool=others.concat(d[tense==='subjonctif'?'subjpasse':'subjonctif'][i]);
 else
  pool='present passe imparfait futur conditionnel plusque futurant condpasse'.split(' ')
   .slice(0,{A1:1,A2:4,B1:7}[lv||TENSES[tense][2]]||8)
   .filter(t=>t!==tense).map(t=>d[t][i]).concat(others);
 /* Audit: optsFor's wide length jitter picked near-uniformly from
    this pool, so in B1+ présent questions the correct form (the
    shortest tense, beside longer compound distractors) was the
    shortest option often enough that a shortest-picker won 41-44%
    (20k/level simulation), and a longest-picker won ~48% on
    conditionnel passé. Pick the 3 distractors closest in length
    instead (jitter <1 only breaks ties), with a half-char target
    shift for the two extreme tenses (présent distractors skew
    longer, cond. passé skew shorter): every tense's shortest- and
    longest-picker then sits at or below the 25% guessing rate.
    Pool construction above is unchanged, so level-appropriateness
    (stage 271) is preserved; optAmbiguous also drops the correct
    form itself and containment pairs (j'ai beside j'ai eu). */
 pool=[...new Set(pool)].filter(x=>!optAmbiguous(correct,x));
 const off={present:.5,condpasse:-.5}[tense]||0;
 return shuffle([correct,...pool
  .map(x=>[Math.abs(x.length-correct.length+off)+Math.random(),x])
  .sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1])])}
function viewConjugation(){const verbs=Object.keys(VERBS);let tense='present';
 main.innerHTML=`<h2 class="title">${icon('type','section-icon')} مدرب التصريف</h2><div class="card">
 <p class="muted">${verbs.length} فعلًا أساسيًا في 11 زمنًا وصيغة: المضارع والأمر والماضي المركب والماضي الناقص والمستقبل والصيغة الشرطية والمنصوب، وزودنا الماضي التام والمستقبل التام والصيغة الشرطية الماضية والمنصوب الماضي — وكل صيغة بصوت فرنسي مولّد. اختر الفعل والزمن، اسمع وكرر، وبعدين اختبر نفسك تحت.</p>
 <label>الفعل <select id="verbSel" aria-label="اختر الفعل">${verbs.map(v=>`<option value="${v}">${v} — ${VERB_BASE[v].ar}</option>`).join('')}</select></label>
 <p id="verbNote" style="margin:.6rem 0 0"></p>
 <div class="verb-switch" role="group" aria-label="اختر الزمن">
 ${Object.entries(TENSES).map(([k,t])=>`<button type="button" data-tense="${k}" aria-pressed="${k==='present'}">${t[0]} · ${t[1]} <span class="pill">${t[2]}</span></button>`).join('')}
 </div>
 <p class="muted" id="tenseNote"></p>
 <div class="table-wrap" id="conjTable"></div>
 <p><button class="btn small ghost" id="conjAll" aria-pressed="false">${icon('volume')} اسمع الصيغ ورا بعض</button></p></div>
 <div class="card" style="margin-top:1rem"><h3>اختبر نفسك</h3><div id="conjQuiz"></div></div>`;
 /* Conjugation audit: play-all used a fixed 1.9s timer per form —
    compound forms run to 1.93s of clips alone, and on a slow network
    the audio-map/clip fetch ate the slot, so forms were cut or
    skipped; re-clicking started parallel chains, changing verb/tense
    kept the old forms playing, and there was no stop. Now chained on
    actual clip end (like dialogue playAll), toggle to stop, cancelled
    by verb/tense change or leaving the route, current row marked. */
 let playTok=0,playing=false,quizTok=0,lastQuizI=-1;
 const allBtn=$('#conjAll');
 const markRow=i=>$$('#conjTable tbody tr').forEach((tr,j)=>
  tr.classList.toggle('conj-playing',j===i));
 const setAllBtn=()=>{allBtn.innerHTML=playing
   ?icon('stop')+' وقف التشغيل':icon('volume')+' اسمع الصيغ ورا بعض';
  allBtn.setAttribute('aria-pressed',String(playing))};
 const stopChain=()=>{playTok++;if(playing){playing=false;stopAudio();setAllBtn();markRow(-1)}};
 onRouteCleanup(()=>{playTok++;playing=false});
 const playAll=async(forms,parts)=>{
  if(playing){stopChain();return}
  const tok=++playTok;playing=true;setAllBtn();
  if(!window.MF_AUDIO_MAP)await loadLazy('audio');
  if(tok!==playTok||location.hash!=='#/conjugation')return;
  const step=i=>{
   if(tok!==playTok)return;
   if(i>=forms.length){playing=false;setAllBtn();markRow(-1);return}
   markRow(i);
   const f=forms[i];
   /* full-form clip when recorded, else auxiliary+participe clips */
   const files=window.MF_AUDIO_MAP&&window.MF_AUDIO_MAP[f]
    ?[window.MF_AUDIO_MAP[f]]
    :(parts?parts[i]:[f]).map(p=>resolveAudio(p,''));
   if(files.some(x=>!x)){speakTTS(f,false);
    setTimeout(()=>step(i+1),2400);return}
   let k=0;
   const nextFile=()=>{if(tok!==playTok)return;
    if(k>=files.length){setTimeout(()=>step(i+1),400);return}
    playFile(files[k++],false,
     ()=>setTimeout(nextFile,120),
     ()=>{if(tok===playTok){speakTTS(f,false);
       setTimeout(()=>step(i+1),2400)}})};
   nextFile()};
  step(0)};
 const renderQuiz=(v,forms,persons)=>{
  const tok=++quizTok;
  let i=Math.floor(Math.random()*forms.length);
  for(let g=0;g<8&&forms.length>1&&i===lastQuizI;g++)
   i=Math.floor(Math.random()*forms.length);
  lastQuizI=i;
  const opts=conjOptions(v,tense,i);
  const ex=[{q:`صرف <span class="fr" lang="fr">${v}</span> (${VERB_BASE[v].ar}) في ${TENSES[tense][0]} مع <span class="fr" lang="fr">${persons[i]}</span>:`,options:opts,answer:opts.indexOf(forms[i]),why:`الصواب: ${forms[i]}.`}];
  const box=$('#conjQuiz');
  const hadFocus=box.contains(document.activeElement);
  box.innerHTML=ex.map(exerciseHTML).join('');
  if(hadFocus){const el=box.querySelector('.exercise');
   if(el){el.tabIndex=-1;el.focus({preventScroll:true})}}
  wireExercises(box,ex,c=>{
   if(c){addPracticeXP(5,'للتصريف');
    setTimeout(()=>{if(tok===quizTok&&$('#verbSel')
      &&location.hash==='#/conjugation')renderQuiz(v,forms,persons)},1800)}
   else{/* audit: a wrong answer was replaced after 1.6s, before the
      correction could be read — wait for the learner instead */
    const fb=box.querySelector('.feedback');
    if(fb){const nb=document.createElement('button');
     nb.type='button';nb.className='btn small ghost';
     nb.textContent='سؤال جديد';nb.style.marginInlineStart='.6rem';
     nb.onclick=()=>{if(tok===quizTok)renderQuiz(v,forms,persons)};
     fb.appendChild(nb);nb.focus({preventScroll:true})}}}) };
 const render=()=>{stopChain();quizTok++;lastQuizI=-1;
  const v=$('#verbSel').value,forms=VERBS[v][tense];
  $('#tenseNote').textContent=TENSES[tense][3];
  /* être-auxiliary verbs: table shows masculine forms, so state the
     feminine/plural agreement the il/elle and ils/elles rows imply */
  const agree=VERBS[v].aux==='être'
   ?` <span class="pill">اسم المفعول بيتفق مع الفاعل: <span class="fr" lang="fr">${esc(VERBS[v].pp)} / ${esc(VERBS[v].pp)}e / ${esc(VERBS[v].pp)}s / ${esc(VERBS[v].pp)}es</span></span>`:'';
  $('#verbNote').innerHTML=`<span class="pill">${icon('alert')} انتبه</span> ${esc(VERB_NOTES[v]||'')}
   <span class="pill">المساعد: <span class="fr" lang="fr">${VERBS[v].aux}</span> + <span class="fr" lang="fr">${esc(VERBS[v].pp)}</span></span>${agree}`;
  if(!forms){$('#conjTable').innerHTML=`<p class="muted">فعل <span class="fr" lang="fr">${v}</span> مالوش صيغة أمر مستخدمة في الفرنساوي — بنستخدم مكانه تركيب تاني زي <span class="fr" lang="fr">il faut</span> أو الصيغة الشرطية المؤدبة <span class="fr" lang="fr">pourriez-vous…</span></p>`;
   $('#conjQuiz').innerHTML='<p class="muted">اختار زمن تاني عشان تختبر نفسك في الفعل ده.</p>';
   allBtn.disabled=true;allBtn.onclick=null;return}
  allBtn.disabled=false;
  const persons=tense==='imperatif'?['tu','nous','vous']:PERSONS;
  const parts=VERBS[v].parts[tense];
  $('#conjTable').innerHTML=`<table class="conj-table"><thead><tr><th>الضمير</th><th>${TENSES[tense][0]}</th><th>اسمع</th></tr></thead><tbody>
  ${forms.map((f,i)=>`<tr><td class="fr" lang="fr">${persons[i]}</td><td class="fr" lang="fr"><strong>${esc(f)}</strong></td><td>${parts?speakBtnSeq(parts[i],f,f):speakBtn(f,'',f)}</td></tr>`).join('')}</tbody></table>`;
  allBtn.onclick=()=>playAll(forms,parts);
  renderQuiz(v,forms,persons)};
 $$('[data-tense]').forEach(btn=>btn.onclick=()=>{tense=btn.dataset.tense;
  $$('[data-tense]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));render()});
 $('#verbSel').onchange=render;render()}
const PRON_SENTENCES=[['Bonjour, je m’appelle Marie.','صباح الخير، اسمي ماري.'],
 ['Je voudrais un café, s’il vous plaît.','عايز قهوة، من فضلك.'],
 ['Où sont les toilettes ?','فين الحمّامات؟'],
 ['Le chat dort sur le canapé.','القط نايم على الكنبة.'],
 ['Nous allons à la plage demain.','هنروح الشاطئ بكره.'],
 ['Je ne comprends pas, pouvez-vous répéter ?','مش فاهم، ممكن تعيد؟'],
 ['La liaison est importante en français.','الربط مهم في الفرنساوي.'],
 ['Il fait beau aujourd’hui.','الجو حلو النهارده.']];

/* Pronunciation guided set: the deep dialogue lines (10/unit, 118-120
   per level, all with recorded audio in the audio map) + the foundation
   set. build254 audit: the view only loaded core data, so a direct
   entry silently fell back to the longer base dialogues (96/level,
   A2 median 11 words vs deep 7) and the set then CHANGED under the
   learner once any other route loaded the deep file. The view now
   loads deep before showing guided sentences; base dialogue (sprite
   audio) is only the fallback when the deep file itself fails, and
   that choice sticks for the session (_pronDeepFailed) so the set
   can never swap mid-session. */
const _pronDeepFailed={};
function pronSentences(lv){
 if(lv==='base')return PRON_SENTENCES.map(([fr,ar])=>({fr,ar,audio:'',unit:''}));
 const seen=new Set();
 return (D[lv]?.units||[]).flatMap(u=>{const deep=_pronDeepFailed[lv]?null:deepUnit(lv,u.id);
  if(deep&&deep.dialogue&&deep.dialogue.length&&!(lv==='A1'&&u.id===1))
   return deep.dialogue.map(d=>({fr:d[1],ar:d[2],unit:`وحدة ${u.id} — ${u.titleAr}`,audio:''}));
  return (u.dialogue||[]).map((d,i)=>({fr:d.fr,ar:d.ar,
  unit:`وحدة ${u.id} — ${u.titleAr}`,
  audio:dialogueAudio(lv,u.id,i+1)}))})
  .filter(s=>s.fr&&!seen.has(s.fr)&&seen.add(s.fr))}
/* Stage 56: honest pronunciation scoring. The % is how much of the target
   sentence the browser's French speech recognizer understood, aligned
   word-by-word (exact=1, near-miss partial credit by edit distance,
   missing=0, extra words penalized). It is NOT a phonetic-lab grade and
   the UI says so; unsupported browsers get record-and-compare instead. */
const pronNorm=x=>String(x||'').toLowerCase().replace(/[’‘]/g,"'")
 .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/æ/g,'ae')
 .replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
/* Round-14: recognizers often return digits ("2 enfants", "8 heures")
   for a spoken number word — expand them so they score as the word. */
const PRON_NUM={0:'zero',1:'un',2:'deux',3:'trois',4:'quatre',5:'cinq',6:'six',
 7:'sept',8:'huit',9:'neuf',10:'dix',11:'onze',12:'douze',13:'treize',
 14:'quatorze',15:'quinze',16:'seize',17:'dix sept',18:'dix huit',19:'dix neuf',
 20:'vingt',30:'trente',40:'quarante',50:'cinquante',60:'soixante',
 80:'quatre vingts',100:'cent',1000:'mille'}; /* 70/90 built by the branch below */
function pronDigitWords(w){
 /* build254 audit: recognizers write "1er", "2e", "9h30", "8h" for
    spoken premier / deuxième / neuf heures trente — these scored
    25-58% on otherwise perfect sentences */
 const hm=/^(\d{1,2})h(\d{1,2})?$/.exec(w);
 if(hm)return[...pronDigitWords(hm[1]),'heures',
  ...(hm[2]&&+hm[2]?pronDigitWords(String(+hm[2])):[])];
 if(/^0\d/.test(w))return[...w].flatMap(pronDigitWords); /* phone: 06 = zéro six */
 const om=/^(\d+)(er|re|e|eme)$/.exec(w);
 /* ordinal = cardinal with last word turned -ième (21e, 23e, 100e
    scored 54-75% when only 1er-20e were known) */
 if(om){if(+om[1]===1)return['premier'];
  const c=pronDigitWords(om[1]),l=c.pop();
  return[...c,{vingts:'vingtieme',neuf:'neuvieme'}[l]
   ||l.replace(/e$/,'')+'ieme']}
 if(!/^\d+$/.test(w))return[w];
 const n=+w;if(PRON_NUM[n])return PRON_NUM[n].split(' ');
 if(n>20&&n<100){const t=Math.floor(n/10)*10,u=n%10;
  if(n>=70&&n<80)return['soixante',...(n===71?['et','onze']:PRON_NUM[10+u].split(' '))];
  if(n>=90)return['quatre','vingt',...PRON_NUM[10+u].split(' ')];
  if(n>80)return['quatre','vingt',PRON_NUM[u]];
  return[...PRON_NUM[t].split(' '),...(u===1?['et','un']:[PRON_NUM[u]])]}
 if(n>100&&n<1000){const h=Math.floor(n/100),r=n%100;
  return[...(h>1?[PRON_NUM[h]]:[]),'cent',...(r?pronDigitWords(String(r)):[])]}
 if(n>=1000&&n<1000000){const th=Math.floor(n/1000),r=n%1000; /* years, dix mille */
  return[...(th>1?pronDigitWords(String(th)):[]),'mille',...(r?pronDigitWords(String(r)):[])]}
 if(n>999999){const m=n/1e6|0,r=n%1e6; /* un million, deux millions */
  return[...pronDigitWords(''+m),'million'+(m>1?'s':''),
   ...(r?pronDigitWords(''+r):[])]}
 return[w]}
/* build244 audit: recognizer contractions of whole phrases
   (est-ce que -> "esque", il y a -> "ilya", je suis -> "jsuis")
   scored 50-89% despite being understood perfectly */
const PRON_CONTRACT={esque:['est','ce','que'],ilya:['il','y','a'],
 jsuis:['je','suis'],quess:['qu','est','ce'],chais:['je','sais'],
 silvousplait:['s','il','vous','plait'],jmappelle:['je','m','appelle'],
 keske:['qu','est','ce','que'],kes:['qu','est','ce']};
const pronWords=x=>pronNorm(String(x||'').replace(/aujourd['’]hui/gi,'aujourdhui')
  /* Stage297: recognizer writes 7h30/12h30 for sept heures et demie /
     midi et demi — canonicalise spoken clock phrases to match. */
  .replace(/\b(midi|minuit)( et demi)?\b/gi,(m,h,d)=>(h=='midi'?'douze':'zéro')+' heures'+(d?' trente':''))
  .replace(/(\b\w+ heures) et (demie?|quart)\b/gi,(m,h,q)=>h+' '+(q[0]=='d'?'trente':'quinze'))
  .replace(/\b1 (?=jan|fév|mar|avr|mai|juin|juil|aoû|sep|oct|nov|déc)/gi,'premier ')
  .replace(/(\d+),(\d+)\s*(?:€|euros?\b)/gi,'$1 euros $2') /* 2,50 € = deux euros cinquante */
  .replace(/(\d)[.,](\d)/g,'$1 virgule $2') /* 38,5 = trente-huit virgule cinq */
  .replace(/%/g,' pour cent ').replace(/€/g,' euros '))
 .replace(/([a-z])(\d)/g,'$1 $2') /* B2 = b deux */
 .split(' ').filter(Boolean)
 .flatMap(w=>w.split("'").filter(Boolean))
 .flatMap(w=>PRON_CONTRACT[w]||[w]).flatMap(pronDigitWords);
/* Target tokens with their original spelling kept for display and
   sound feedback: pronWords strips accents, so the result used to
   show "ecole fermee" and teach the /ə/ of "ecole" instead of the
   /e/ of "école" (build254 audit). Each normalized token carries
   the original piece it came from (l' / école, est- / ce). */
function pronTokens(x){const out=[];
 const parts=String(x||'').match(/\d+(?:[.,]\d+)?|[%€]|[A-Za-zÀ-ÿœŒæÆ0-9]+(?:['’-][A-Za-zÀ-ÿœŒæÆ0-9]+)*/g)||[];
 for(const p of parts){
  const subs=p.split(/(?<=['’-])/).filter(Boolean);
  for(const sub of subs)pronWords(sub).forEach((w,i)=>out.push({w,o:i?'':sub}))}
 return out}
/* Stage 59 accuracy: homophones the recognizer legitimately swaps, elision
   contractions (je suis heard as "jsuis"), and liaison merges (les amis
   heard as one token "lezami") must not be punished as wrong words. */
const PRON_HOMO={ils:'il',elles:'elle',une:'un',as:'a',es:'est',ai:'est',et:'est',sont:'son',
 ce:'se',ces:'ses',cest:'ses',mes:'mais',met:'mais',
 ont:'on',peut:'peu',
 las:'la',leurs:'leur',quant:'quand',
 quelle:'quel',quels:'quel',quelles:'quel',cette:'cet',sept:'cet',
 cent:'sans',cents:'sans',sang:'sans',vert:'vers',verre:'vers',
 /* build244: vingt/vingts, cent/cents identical spoken (digit
    expansion yields vingts/cent, targets may write the other) */
 vingts:'vin',vingt:'vin',
 /* build254 audit (200-case simulation): common homophone swaps the
    recognizer makes that still cost a full word */
 veut:'veux',peux:'peu',sait:'sais',
 connait:'connais',dent:'dans',
 tant:'temps',pres:'pret',
 voie:'voix',voit:'voix',foie:'fois',
 mois:'moi',toit:'toi',
 maire:'mere',paire:'pere',pair:'pere',
 court:'cours',lis:'lit',dis:'dit',
 fete:'fait',
 /* fresh held-out audit: faim/fin, an/en, lait/les, nom/non,
    eau/aux/haut, maux/mot scored 69-83% on identical sounds */
 faim:'fin',an:'en',lait:'les',laid:'les',nom:'non',
 eau:'au',aux:'au',haut:'au',maux:'mot',pin:'pain',
 /* elided pronoun/article heard un-elided or vice versa
    (t'as for tu as, je aime for j'aime) */
 j:'je',t:'tu',m:'me',s:'se',
 l:'le',d:'de',n:'ne',qu:'que',c:'se'};
const pronCanon=w=>PRON_HOMO[w]||w;
function pronLev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;
 let prev=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const cur=[i];
  for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
  prev=cur}return prev[n]}
function pronSim(w,sw){if(w===sw||pronCanon(w)===pronCanon(sw))return 1;
 /* silent final letters: petit/petite-style endings heard without them */
 const strip=x=>x.replace(/(e|es|s|t|d|x|ent)+$/,'');
 if(strip(w)===strip(sw)&&strip(w).length>2){
  /* Stage297: petit/petite differ by a pronounced /t/ — not free */
  const pc=x=>/[tdsx]$/.test(x)&&!/ent$/.test(x);return pc(w)!==pc(sw)?.82:.92}
 /* build254 audit: verb endings that sound alike — -er/-ez/-é
    (parler/parlez/parlé, accent already stripped to parle),
    imparfait -ais/-ait/-aient, futur/conditionnel -ai/-ais.
    The recognizer picks the spelling by grammar, not by sound,
    so a pronunciation score must not charge full price. */
 const stem=x=>x.replace(/(aient|ais|ait|er|ez)$/,'');
 if(stem(w)===stem(sw)&&stem(w).length>2
  &&/(aient|ais|ait|er|ez)$/.test(w)&&/(aient|ais|ait|er|ez)$/.test(sw))return .96;
 if((w+'r'===sw||sw+'r'===w)&&/e$/.test(w.length<sw.length?w:sw))return .92;
 return Math.max(0,1-pronLev(w,sw)/Math.max(w.length,sw.length))}

/* Stage 70: sound-level feedback. French grapheme->sound units so a
   near-miss word shows WHICH sound was off (nasal, u vs ou, silent
   final...), not just red/green. Honest limit stated in UI: units are
   inferred from what the recognizer heard, not a spectrogram. */
const PRON_SOUND_TIPS={'/ɑ̃/':'صوت أنفي an/en — من المناخير، والـn مش بتتنطق لوحدها',
 '/ɔ̃/':'صوت أنفي on — شفايف مدوّرة والصوت من المناخير',
 '/ɛ̃/':'صوت أنفي in/ain — خفيف ومن المناخير',
 '/œ̃/':'صوت أنفي un — من المناخير بشفايف مدوّرة',
 '/y/':'حرف u الضيق — ضم شفايفك زي «و» وقول «إي»',
 '/u/':'صوت ou — «و» واضحة بشفايف مدوّرة',
 '/wɛ̃/':'صوت oin — «وا» أنفية',
 
 
 '/e/':'صوت é — «إيه» قصيرة ومقفولة','/ɛ/':'صوت è — «إيه» مفتوحة',
 '/ø/':'صوت eu — بين «أو» و«إيه» بشفايف مدوّرة',
 '/∅/':'حرف أخير صامت — ما بيتنطقش','/ij/':'صوت ill بيتنطق «ي»',
 '/aj/':'صوت ail بيتنطق «اي»','/ɛj/':'صوت eil بيتنطق «إي»',
 '/a/':'صوت a — بُق مفتوح ولسان تحت، «آ» قصيرة',
 '/i/':'صوت i — «إي» قصيرة، شفايف مبتسمة ولسان قدام',
 '/o/':'صوت o — شفايف مدوّرة صغيرة، «أو» قصيرة',
 '/ə/':'صوت e الخفيف — همسة قصيرة بين الحروف',
 '/b/':'حرف b — شفايف بتقفل وتفتح بصوت، زي «ب»',
 '/p/':'حرف p — شفايف بتقفل وتفتح بهوا، من غير صوت (غير b)',
 '/d/':'حرف d — طرف اللسان ورا السنان اللي فوق، زي «د» خفيفة',
 '/t/':'حرف t — طرف اللسان ورا السنان بهوا، من غير صوت',
 '/k/':'حرف c/qu — آخر اللسان بيلمس سقف الحلق، زي «ك»',
 '/g/':'حرف g — زي «ك» بس بصوت من الحلق',
 '/f/':'حرف f — سنانك اللي فوق على شفتك اللي تحت، زي «ف»',
 '/v/':'حرف v — زي «ف» بس بصوت واهتزاز في الشفة',
 '/s/':'حرف s — هوا بيعدي بين السنان، زي «س»',
 '/z/':'حرف z — زي «س» بس بصوت، زي «ز»',
 '/ʃ/':'صوت ch — شفايف لقدام شوية، زي «ش»',
 '/ʒ/':'صوت j — زي «ش» بس بصوت، «ج» الشامية',
 '/m/':'حرف m — شفايف مقفولة والصوت من المناخير، زي «م»',
 '/n/':'حرف n — طرف اللسان ورا السنان والصوت من المناخير، زي «ن»',
 '/l/':'حرف l — طرف اللسان ورا السنان اللي فوق، زي «ل» واضحة',
 '/ɲ/':'صوت gn — وسط اللسان بيلمس سقف الحلق، «ني»',
 '/ʁ/':'حرف r الفرنساوي — من آخر الحلق، غرغرة خفيفة، مش «ر» عربي',
 '/w/':'صوت w — شفايف مدوّرة وبتفتح بسرعة، زي «و»',
 '/j/':'صوت y/ill — «ي» سريعة، لسان قدام',
 '/jɛ̃/':'صوت ien أنفي — «يا» خفيفة من المناخير',
 '/sjɔ̃/':'صوت tion — «سيون» أنفية',
 '/zjɔ̃/':'صوت sion — «زيون» أنفية',
 '/œ/':'صوت œ — بين «أو» و«إيه» بشفايف مدوّرة',
 '/ɥ/':'صوت u قبل حرف متحرك — «وي» سريعة بشفايف مدوّرة',
 '/ɥi/':'صوت ui — «وي» بشفايف مدوّرة',
 '/gz/':'صوت ex — بيتنطق «جز»','/ks/':'حرف x — بيتنطق «كس»',
 '/œj/':'صوت euil — «أوي» بشفايف مدوّرة','/waj/':'صوت oy — بيتنطق «واي»',
 '/ɔ/':'صوت o مفتوح — «أو» قصيرة ومفتوحة',
 '/wa/':'صوت oi — بيبدأ «و» وينتهي «ا»: «وا»'};
/* build244 audit: irregular words the grapheme rules got wrong
   (monsieur, femme, oignon, œil, août, six, vingt, temps…) —
   feedback was teaching the wrong sound for these */
const PRON_SOUND_EXC={
 monsieur:[['m','/m/'],['on','/ə/'],['s','/s/'],['i','/j/'],['eu','/ø/'],['r','/ʁ/']],
 messieurs:[['m','/m/'],['e','/e/'],['ss','/s/'],['i','/j/'],['eu','/ø/'],['r','/ʁ/'],['s','/∅/']],
 femme:[['f','/f/'],['e','/a/'],['mm','/m/'],['e','/∅/']],
 femmes:[['f','/f/'],['e','/a/'],['mm','/m/'],['e','/∅/'],['s','/∅/']],
 oignon:[['oi','/ɔ/'],['gn','/ɲ/'],['on','/ɔ̃/']],
 oignons:[['oi','/ɔ/'],['gn','/ɲ/'],['on','/ɔ̃/'],['s','/∅/']],
 'œil':[['œ','/œ/'],['il','/j/']],yeux:[['y','/j/'],['eu','/ø/'],['x','/∅/']],
 'août':[['août','/u/']],aout:[['aout','/u/']],
 six:[['s','/s/'],['i','/i/'],['x','/s/']],dix:[['d','/d/'],['i','/i/'],['x','/s/']],
 fils:[['f','/f/'],['i','/i/'],['l','/∅/'],['s','/s/']],
 est:[['e','/ɛ/'],['st','/∅/']],
 sept:[['s','/s/'],['e','/ɛ/'],['p','/∅/'],['t','/t/']],
 huit:[['h','/∅/'],['ui','/ɥi/'],['t','/t/']],
 vingt:[['v','/v/'],['in','/ɛ̃/'],['gt','/∅/']],
 vingts:[['v','/v/'],['in','/ɛ̃/'],['gts','/∅/']],
 temps:[['t','/t/'],['em','/ɑ̃/'],['ps','/∅/']],
 longtemps:[['l','/l/'],['on','/ɔ̃/'],['g','/∅/'],['t','/t/'],['em','/ɑ̃/'],['ps','/∅/']],
 printemps:[['p','/p/'],['r','/ʁ/'],['in','/ɛ̃/'],['t','/t/'],['em','/ɑ̃/'],['ps','/∅/']],
 corps:[['c','/k/'],['o','/ɔ/'],['r','/ʁ/'],['ps','/∅/']],
 compter:[['c','/k/'],['om','/ɔ̃/'],['p','/∅/'],['t','/t/'],['er','/e/']],
 sculpteur:[['s','/s/'],['c','/k/'],['u','/y/'],['l','/l/'],['p','/∅/'],['t','/t/'],['eu','/ø/'],['r','/ʁ/']],
 'baptême':[['b','/b/'],['a','/a/'],['p','/∅/'],['t','/t/'],['ê','/ɛ/'],['m','/m/'],['e','/∅/']],
 automne:[['au','/o/'],['t','/t/'],['o','/ɔ/'],['mn','/n/'],['e','/∅/']],
 chaos:[['ch','/k/'],['a','/a/'],['o','/o/'],['s','/s/']],
 second:[['s','/s/'],['e','/ə/'],['c','/g/'],['on','/ɔ̃/'],['d','/∅/']],
 seconde:[['s','/s/'],['e','/ə/'],['c','/g/'],['on','/ɔ̃/'],['d','/d/'],['e','/∅/']],
 examen:[['e','/ɛ/'],['x','/gz/'],['a','/a/'],['m','/m/'],['en','/ɛ̃/']],
 'où':[['où','/u/']],
 'sœur':[['s','/s/'],['œu','/œ/'],['r','/ʁ/']],'cœur':[['c','/k/'],['œu','/œ/'],['r','/ʁ/']],
 'œuvre':[['œu','/œ/'],['v','/v/'],['r','/ʁ/'],['e','/∅/']],
 'manœuvre':[['m','/m/'],['a','/a/'],['n','/n/'],['œu','/œ/'],['v','/v/'],['r','/ʁ/'],['e','/∅/']],
 'deuxième':[['d','/d/'],['eu','/ø/'],['x','/z/'],['i','/j/'],['è','/ɛ/'],['m','/m/'],['e','/∅/']],
 'sixième':[['s','/s/'],['i','/i/'],['x','/z/'],['i','/j/'],['è','/ɛ/'],['m','/m/'],['e','/∅/']],
 'dixième':[['d','/d/'],['i','/i/'],['x','/z/'],['i','/j/'],['è','/ɛ/'],['m','/m/'],['e','/∅/']],
 sud:[['s','/s/'],['u','/y/'],['d','/d/']],
 net:[['n','/n/'],['e','/ɛ/'],['t','/t/']],brut:[['b','/b/'],['r','/ʁ/'],['u','/y/'],['t','/t/']],
 chez:[['ch','/ʃ/'],['e','/e/'],['z','/∅/']],nez:[['n','/n/'],['e','/e/'],['z','/∅/']],
 assez:[['a','/a/'],['ss','/s/'],['e','/e/'],['z','/∅/']],
 pied:[['p','/p/'],['i','/j/'],['e','/e/'],['d','/∅/']],
 hier:[['h','/∅/'],['i','/j/'],['e','/ɛ/'],['r','/ʁ/']],
 fier:[['f','/f/'],['i','/j/'],['e','/ɛ/'],['r','/ʁ/']],
 orchestre:[['o','/ɔ/'],['r','/ʁ/'],['ch','/k/'],['e','/ɛ/'],['s','/s/'],['t','/t/'],['r','/ʁ/'],['e','/∅/']],
 chorale:[['ch','/k/'],['o','/ɔ/'],['r','/ʁ/'],['a','/a/'],['l','/l/'],['e','/∅/']],
 'écho':[['é','/e/'],['ch','/k/'],['o','/o/']],
 psychologie:[['p','/p/'],['s','/s/'],['y','/i/'],['ch','/k/'],['o','/ɔ/'],['l','/l/'],['o','/ɔ/'],['g','/ʒ/'],['i','/i/'],['e','/∅/']],
 'œuf':[['œu','/œ/'],['f','/f/']],'bœuf':[['b','/b/'],['œu','/œ/'],['f','/f/']],
 'œufs':[['œu','/ø/'],['fs','/∅/']],'bœufs':[['b','/b/'],['œu','/ø/'],['fs','/∅/']],
 gentil:[['g','/ʒ/'],['en','/ɑ̃/'],['t','/t/'],['i','/i/'],['l','/∅/']],
 outil:[['ou','/u/'],['t','/t/'],['i','/i/'],['l','/∅/']],
 fusil:[['f','/f/'],['u','/y/'],['s','/z/'],['i','/i/'],['l','/∅/']],
 persil:[['p','/p/'],['e','/ɛ/'],['r','/ʁ/'],['s','/s/'],['i','/i/'],['l','/∅/']],
 clef:[['c','/k/'],['l','/l/'],['e','/e/'],['f','/∅/']],
 nerf:[['n','/n/'],['e','/ɛ/'],['r','/ʁ/'],['f','/∅/']],
 cerf:[['c','/s/'],['e','/ɛ/'],['r','/ʁ/'],['f','/∅/']],
 tabac:[['t','/t/'],['a','/a/'],['b','/b/'],['a','/a/'],['c','/∅/']],
 estomac:[['e','/ɛ/'],['s','/s/'],['t','/t/'],['o','/o/'],['m','/m/'],['a','/a/'],['c','/∅/']],
 porc:[['p','/p/'],['o','/ɔ/'],['r','/ʁ/'],['c','/∅/']]};
function pronSoundUnits(word){
 const orig=String(word||'').toLowerCase().replace(/[’‘]/g,"'")
  .replace(/[^a-zàâäéèêëîïôöùûüçœ']/g,'');
 if(PRON_SOUND_EXC[orig])return PRON_SOUND_EXC[orig].map(([g,s])=>({g,s}));
 const w=orig.replace(/œ/g,'oeu');
 const units=[];let i=0;
 const rest=()=>w.slice(i);
 const take=(n,sound)=>{units.push({g:w.slice(i,i+n),s:sound});i+=n};
 while(i<w.length){
  const r=rest(),last=i===w.length-1;
  /* verb 3pl -ent is silent (parlent, mangent, écoutent, travaillent,
     étaient, soient) — chips taught it as nasal /ɑ̃/; pronounced
     -ent (argent, présent, souvent, content, excellent...) and
     noun/adverb -ment (vraiment, appartement) keep the nasal.
     Ambiguous spellings (président, différent) keep the noun sound. */
  if(r==='ent'&&w.length>4
   &&!/^(?:souv|comm|mom|arg|prés(?:id)?|abs|cont|acc(?:id)?|tal|prud|urg|réc|viol|excell|innoc|différ|intellig|évid|perman|ag|incid|fréqu|appar|précéd|compét|néglig|indulg|conséqu|transpar|occid|cim|pim|alim|serm|adolesc|déc|pati|cli|quoti|ori|ingrédi|inconvéni)ent$/.test(w)
   &&!(/ment$/.test(w)&&w.length>7
    &&!/(?:prim|clam|tam|somm)ent$/.test(w))){take(3,'/∅/');continue}
  if(r==='ds'){take(2,'/∅/');continue} /* comprends, prends, poids */
  if(r==='er'&&units.length>1&&!/^(super|hiver)$/.test(w)){take(2,'/e/');continue}
  if(r.startsWith('eau')){take(3,'/o/');continue}
  if(r.startsWith('oeu')){take(3,'/ø/');continue}
  if(/^(ain|ein|aim|eim)(?![aeiouyàâéèêîôùû])/.test(r)){take(3,'/ɛ̃/');continue}
  if(r.startsWith('oin')){take(3,'/wɛ̃/');continue}
  if(r.startsWith('ill')&&!/^(vill|mill|tranquill|oscill|distill)/.test(w)){take(3,'/ij/');continue} /* ville/village/milliard/tranquille = /il/, not /ij/ */
  /* build254 audit: -ail/-eil final l is part of the glide, not a
     second /l/ (travail, soleil); -aille/-eille likewise
     (travaille, oreille); -euil/-ueil = /œj/ (fauteuil, accueil);
     ay/oy/uy before a vowel = /ɛj waj ɥij/ (payer, voyage, ennuyer);
     oû = /u/ (goût, coût), not o + /y/ */
  /* -aille/-eille keep the e only word-finally: travaillent/
     travailler/conseiller need it for silent -ent / -er /e/ */
  if(r.startsWith('aille')){take(r[5]&&r[5]!=='s'?4:5,'/aj/');continue}
  if(r.startsWith('eille')){take(r[5]&&r[5]!=='s'?4:5,'/ɛj/');continue}
  if(r==='ail'||r==='ails'){take(3,'/aj/');continue} /* aile = ai+l /ɛl/, not /aj/ */
  if(r==='eil'||r==='eils'){take(3,'/ɛj/');continue}
  if(r.startsWith('euil')||r.startsWith('ueil')){take(4,'/œj/');continue}
  if(/^ay[aeiouyàâéèêîôùû]/.test(r)){take(2,'/ɛj/');continue}
  if(/^oy[aeiouyàâéèêîôùû]/.test(r)){take(2,'/waj/');continue}
  if(/^uy[aeiouyàâéèêîôùû]/.test(r)){take(2,'/ɥi/');continue}
  if(r.startsWith('oû')){take(2,'/u/');continue}
  if(/^ch[rln]/.test(r)){take(2,'/k/');continue} /* orchestre, technique, chrétien */
  /* build244: -tion/-ssion = /sjɔ̃/, -sion = /zjɔ̃/ (nation, mission,
     vision) but -stion = /stjɔ̃/ (question, gestion, not «سيون»);
     -ien = /jɛ̃/ only in chien/bien/vient/tient/-cien words —
     patient/client are /jɑ̃/, étudient/rient have silent -ent */
  if(r.startsWith('tion')){if(w[i-1]==='s'){take(1,'/t/');continue}
   take(4,'/sjɔ̃/');continue}
  if(r.startsWith('ssion')){take(5,'/sjɔ̃/');continue}
  if(r.startsWith('sion')){take(4,'/zjɔ̃/');continue}
  if(/^ien[st]?$/.test(r)
   &&/(?:chien|bien|ancien|lien|mien|tien|sien|cien|vient|tient)s?$/.test(w)
   &&!/^(patient|quotient)/.test(w)){take(3,'/jɛ̃/');continue}
  const two=r.slice(0,2),after=r[2]||'';
  /* doubled consonant = one sound (bonne, terre, pomme, poisson);
     cc stays /ks/ via the single-letter rules (accès) */
  if(two[0]===two[1]&&'bcdfglmnprstz'.includes(two[0])
   &&(two!=='cc'||!/[eiéèy]/.test(after))){
   take(2,{b:'/b/',c:'/k/',d:'/d/',f:'/f/',g:'/g/',l:'/l/',m:'/m/',n:'/n/',
    p:'/p/',r:'/ʁ/',s:'/s/',t:'/t/',z:'/z/'}[two[0]]);continue}
  /* doubled n/m (bonne, femme, année) is oral, never nasal */
  const oralNext=/[aeiouyàâéèêîôùû]/.test(after)||after===two[1];
  const nasal=/^(an|en|am|em)$/.test(two)&&!oralNext?'/ɑ̃/'
   :/^(on|om)$/.test(two)&&!oralNext?'/ɔ̃/'
   :/^(in|im|yn|ym)$/.test(two)&&!oralNext?'/ɛ̃/'
   :/^(un|um)$/.test(two)&&!oralNext?'/œ̃/':null;
  if(nasal){take(2,nasal);continue}
  const digraph={ou:'/u/',oi:'/wa/',au:'/o/',eu:'/ø/',gn:'/ɲ/',ch:'/ʃ/',
   ph:'/f/',qu:'/k/',ai:'/ɛ/',ei:'/ɛ/',oe:'/ø/'}[two];
  if(digraph){take(2,digraph);continue}
  if(two==='gu'&&/[eiéèy]/.test(after)){take(2,'/g/');continue}
  const c=w[i];
  if(last&&((c==='s'&&['bus','fils','mars','sens','ours','tous','os'].includes(w))||w==='cap')){take(1,c==='s'?'/s/':'/p/');continue}
  if(last&&'estdxpz'.includes(c)&&units.length){take(1,'/∅/');continue}
  /* build244: final c silent after nasal spelling (blanc, tronc;
     donc is the pronounced exception), ex+vowel = /ɛgz/
     (exercice, exemple), ui = /ɥ/ (nuit, cuisine), i/y before a
     vowel = /j/ glide (pied, lion, voyage, payer) */
  if(last&&c==='c'&&/(anc|enc|onc)$/.test(w)&&w!=='donc'){take(1,'/∅/');continue}
  if(c==='e'&&r[1]==='x'&&/[aeiouyàâéèêîôùû]/.test(r[2]||'')){take(1,'/ɛ/');continue}
  if(c==='x'&&i>0&&w[i-1]==='e'&&/[aeiouyàâéèêîôùû]/.test(r[1]||'')){take(1,'/gz/');continue}
  if(c==='s'&&i>0&&'aeiouyàâéèêîôùû'.includes(w[i-1])
   &&/[aeiouyàâéèêîôùû]/.test(r[1]||'')){take(1,'/z/');continue} /* maison, cuisine */
  if(c==='u'&&r[1]==='i'&&i>0){take(1,'/ɥ/');continue}
  if((c==='i'||c==='y')&&/[aeiouàâéèêîôùû]/.test(r[1]||'')&&i>0
   &&!'aeiouyàâéèêîôùû'.includes(w[i-1])){take(1,'/j/');continue}
  if(c==='e'&&i===1&&/^(les|des|mes|tes|ses|ces)$/.test(w)){take(1,'/e/');continue}
  if(c==='c'&&/[eiéèy]/.test(r[1]||'')){take(1,'/s/');continue}
  if(c==='g'&&/[eiéèy]/.test(r[1]||'')){take(1,'/ʒ/');continue}
  /* build254 audit: non-final x = /ks/ (texte, luxe, excellent) and
     q without u = /k/ (cinq, coq) — both fell through to a bare
     /x/ /q/ unit with no tip */
  /* e in a closed syllable = /ɛ/ (merci, service, cette, question,
     terre/verre/guerre before rr), not weak /ə/ of le/de/petit */
  if(c==='e'&&(/^[bcdfglmnprstvzç]([bcdfghlmnpstvzç]|$)/.test(r.slice(1))
   ||r[1]+r[2]==='rr')){take(1,'/ɛ/');continue}
  if(c==='x'){take(1,'/ks/');continue}
  if(c==='q'){take(1,'/k/');continue}
  const single={a:'/a/',à:'/a/',â:'/a/',e:'/ə/',é:'/e/',è:'/ɛ/',ê:'/ɛ/',ë:'/ɛ/',
   i:'/i/',î:'/i/',ï:'/i/',o:'/o/',ô:'/o/',u:'/y/',ù:'/y/',û:'/y/',y:'/i/',
   j:'/ʒ/',r:'/ʁ/',ç:'/s/',c:'/k/',g:'/g/',h:'/∅/',"'":'/∅/'}[c];
  if(single){take(1,single);continue}
  take(1,'/'+c+'/')}
 return units.filter(u=>u.g!=="'")}
const pronSoundEq=(a,b)=>a===b||('/e/ /ɛ/ /ə/'.includes(a)&&'/e/ /ɛ/ /ə/ /∅/'.includes(b));
function pronSoundHTML(target,said){
 const T=pronSoundUnits(target),S=pronSoundUnits(said||'');
 if(!T.length)return'';
 /* Alignment on sounds: exact which target sounds were heard, and
    what each wrong sound was heard as instead. */
 const m=T.length,n=S.length;
 const dp=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)
  dp[i][j]=pronSoundEq(T[i].s,S[j].s)?dp[i+1][j+1]+2
   :Math.max(dp[i+1][j],dp[i][j+1],dp[i+1][j+1]-1);
 const ok=Array(m).fill(false),heard=Array(m).fill('');
 let i=0,j=0;
 while(i<m&&j<n){
  if(pronSoundEq(T[i].s,S[j].s)){ok[i]=true;i++;j++}
  else if(dp[i+1][j+1]>=dp[i+1][j]&&dp[i+1][j+1]>=dp[i][j+1]){
   heard[i]=S[j].g+' '+S[j].s;i++;j++}
  else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 const bad=T.map((u,k)=>({u,k})).filter(({u,k})=>!ok[k]&&u.s!=='/∅/');
 const lines=bad.map(({u,k})=>
  `<small class="pron-sound-tip is-wrong">غلطت في نطق <b class="fr" lang="fr">${esc(u.g)}</b> ${esc(u.s)}${heard[k]?` — اتسمعت <b class="fr" lang="fr">${esc(heard[k])}</b>`:' — ما اتسمعتش خالص'}. المخرج الصح: ${esc(PRON_SOUND_TIPS[u.s]||'اسمع الكلمة ببطء وكرر الصوت ده لوحده')}</small>`).join('');
 const good=T.filter((u,k)=>ok[k]&&u.s!=='/∅/').length;
 return `<span class="pron-sound-row"><span class="fr" lang="fr">${esc(target)}</span>
  <span class="pron-sounds-line" dir="ltr">${T.map((u,k)=>
   `<span class="pron-sound ${ok[k]?'is-ok':'is-miss'}" title="${ok[k]?'اتنطق صح':'غلط هنا — الصح '+esc(u.s)}">${esc(u.g)}<small>${esc(u.s)}</small></span>`).join('')}</span>
  <small class="pron-sound-count">${good} من ${T.filter(u=>u.s!=='/∅/').length} أصوات صح</small>
  ${lines||'<small class="pron-sound-tip is-right">كل أصوات الكلمة اتنطقت صح</small>'}</span>`}
function pronScore(target,said){
 const TT=pronTokens(target),T=TT.map(x=>x.w),
  S=pronWords(said).slice(0,Math.max(80,T.length*3));
 /* Round-21: memoize word-pair similarity (DP revisits pairs; a long
    transcript froze low-end phones) and cap the transcript scored. */
 const _sim=new Map(),simOf=(x,y)=>{const k=x+'|'+y;let v=_sim.get(k);
  if(v===undefined){v=pronSim(x,y);_sim.set(k,v)}return v};
 if(!T.length)return{pct:0,words:[],missed:[],extra:S};
 /* sequence alignment (DP): match / skip-target / extra-spoken, plus
    merge (two target words heard as one liaison token) and split
    (one target word heard as two) operations. */
 const m=T.length,n=S.length,NEG=-1e9;
 /* stage296: dropped ne/il soft credit only when most of the rest was
    actually spoken — one word alone scored 43-57% and earned XP */
 const _ct=T.filter(t=>t!=='ne'&&t!=='n');
 const softOK=_ct.length>0&&_ct.filter(t=>S.some(s=>simOf(t,s)>=.55)).length/_ct.length>.5;
 const dp=Array.from({length:m+1},()=>Array(n+1).fill(NEG));
 const bk=Array.from({length:m+1},()=>Array(n+1).fill(null));
 dp[0][0]=0;
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){const cur=dp[i][j];if(cur===NEG)continue;
  const go=(ni,nj,val,op)=>{if(val>dp[ni][nj]){dp[ni][nj]=val;bk[ni][nj]={i,j,op}}};
  if(i<m&&j<n){const sim=simOf(T[i],S[j]);
   go(i+1,j+1,cur+(sim>=.55?sim:sim-.6),{t:'match',sim})}
  /* build254 audit: spoken French drops ne (je sais pas) and il
     before faut / y a — native-like, so a missing one costs a
     fraction of a word, not the whole word. But an empty/Arabic
     transcript (S empty) must score 0, not 14-23% of soft credit. */
  if(i<m){const soft=(softOK&&(T[i]==='ne'||T[i]==='n'
    ||(T[i]==='il'&&['faut','fallait','faudra','y'].includes(T[i+1]))))?0.7:0;
   go(i+1,j,cur+soft,{t:'miss',credit:soft})}
  if(j<n)go(i,j+1,cur-.25,{t:'extra'});
  /* merge/split only when the heard token is not exactly one side —
     otherwise a dropped short word (à, ne) masquerades as a merge
     with its neighbour and the omission scores ~90% (round-14) */
  if(i+1<m&&j<n&&pronCanon(S[j])!==pronCanon(T[i])&&pronCanon(S[j])!==pronCanon(T[i+1])){
   const merged=T[i]+T[i+1],base=T[i].replace(/[stx]$/,''),lia=base+'z'+T[i+1],liaT=base+'t'+T[i+1];
   /* build244: liaison token also drops the 2nd word's silent final
      (les amis -> lezami, vous avez -> vouzave, nous avons -> nouzavon);
      without these variants a perfect liaison scored only ~88-92% */
   const tail=T[i+1].replace(/(e|es|s|t|d|x|z|ent)$/,'');
   const sim=Math.max(simOf(merged,S[j]),simOf(lia,S[j]),simOf(liaT,S[j]),
    simOf(base+'z'+tail,S[j]),simOf(base+'t'+tail,S[j]),
    simOf(T[i]+tail,S[j]));
   if(sim>=.8)go(i+2,j+1,cur+2*sim,{t:'merge',sim})}
  /* build254 audit: three target words heard as one token
     (je m'appelle -> jmappelle, n'est-ce -> nestce) scored 67-70% */
  if(i+2<m&&j<n&&pronCanon(S[j])!==pronCanon(T[i])
   &&pronCanon(S[j])!==pronCanon(T[i+1])&&pronCanon(S[j])!==pronCanon(T[i+2])){
   const tail3=T[i+2].replace(/(e|es|s|t|d|x|z|ent)$/,'');
   const sim=Math.max(simOf(T[i]+T[i+1]+T[i+2],S[j]),
    simOf(T[i]+T[i+1]+tail3,S[j]));
   if(sim>=.8)go(i+3,j+1,cur+3*sim,{t:'merge3',sim})}
  if(i<m&&j+1<n&&pronCanon(S[j])!==pronCanon(T[i])&&pronCanon(S[j+1])!==pronCanon(T[i])){
   const sim=simOf(T[i],S[j]+S[j+1]);
   if(sim>=.8)go(i+1,j+2,cur+sim,{t:'split',sim})}}
 const words=TT.map(x=>({w:x.w,o:x.o,said:'',credit:0})),extra=[],
  cr=s=>s>=.98?1:Math.round(s*100)/100;
 let i=m,j=n;
 while(i>0||j>0){const b=bk[i][j];if(!b)break;const op=b.op;
  if(op.t==='match'){words[b.i].said=S[b.j];
    if(op.sim>=.55)words[b.i].credit=cr(op.sim)}
  else if(op.t==='miss'){if(op.credit)words[b.i].credit=op.credit}
  else if(op.t==='extra')extra.unshift(S[b.j]);
  else if(op.t==='merge'){words[b.i].said=S[b.j];words[b.i+1].said=S[b.j];
   words[b.i].credit=words[b.i+1].credit=cr(op.sim)}
  else if(op.t==='merge3'){for(let k=0;k<3;k++){words[b.i+k].said=S[b.j];
   words[b.i+k].credit=cr(op.sim)}}
  else if(op.t==='split'){words[b.i].said=S[b.j]+' '+S[b.j+1];
   words[b.i].credit=cr(op.sim)}
  i=b.i;j=b.j}
 const credit=words.reduce((a,x)=>a+x.credit,0);
 /* extra words cost, but never erase correctly spoken words entirely */
 const raw=Math.max(credit/2,credit-extra.length*.25);
 const pct=Math.max(0,Math.min(100,Math.round(raw/T.length*100)));
 return{pct,words,missed:words.filter(x=>x.credit<.98),extra}}
function pronStats(){const o=store.get('pron',{}),v=(o&&typeof o==='object'&&!Array.isArray(o))?o:{};
 const num=(x,hi)=>Number.isFinite(+x)?Math.min(hi,Math.max(0,Math.round(+x))):0;
 return{attempts:num(v.attempts,1000000),best:num(v.best,100),
  sum:num(v.sum,100000000),last:num(v.last,100)}}
function pronSaveScore(pct){const st=pronStats();st.attempts++;st.sum+=pct;
 st.last=pct;st.best=Math.max(st.best,pct);store.set('pron',st);return st}

/* Stage 69: shared pronunciation result + recognition, lesson training
   inside every lesson, and free-speech mode checked against the site
   dictionary. Free % is honest: share of spoken words the recognizer
   understood as real French words found in the site dictionary
   (near-miss = partial credit with the closest dictionary word);
   a word missing from the dictionary is labelled as such, never
   claimed "wrong French". */
/* Stage 251: keep the last pronunciation result in memory so any
   background re-render (account sync landing ~2.5s after the XP
   save, lazy data, profile load) restores it instead of wiping the
   page back to "nothing happened" seconds after scoring. */
const _lastPronResult={free:'',guidedKey:'',guided:'',lessonKey:'',lesson:''};
const pronRingHTML=(pct,label)=>`<div class="pron-ring" role="img" aria-label="${label} ${pct} في المية">
   <svg viewBox="0 0 84 84" aria-hidden="true"><circle class="pron-ring-bg" cx="42" cy="42" r="34"/>
   <circle class="pron-ring-fg ${pct>=75?'is-good':pct>=50?'is-mid':'is-low'}" cx="42" cy="42" r="34"
    stroke-dasharray="213.6" stroke-dashoffset="${(213.6*(1-pct/100)).toFixed(1)}"/></svg>
   <strong>${pct}%</strong></div>`;
function pronResultHTML(sc,said,conf){
 const{pct,words,missed,extra}=sc;
 const confNote=conf&&conf<0.5?' (سمعتك بصعوبة، قرّب من الميكروفون عشان النتيجة تبقى أدق)':'';
 const grade=pct>=90?'نطق ممتاز، واضح جدًا!':pct>=75?'نطق كويس قوي، قربت من الإتقان':pct>=55?'مفهوم، بس في كلمات محتاجة تدريب':pct>=35?'لسه صعب يتفهم — اسمع ببطء وكرر كلمة كلمة':'اسمع الجملة ببطء الأول وكررها حتة حتة';
 return `<div class="pron-result">
  ${pronRingHTML(pct,'نتيجة نطقك')}
  <div class="pron-detail"><h3>${grade}</h3>
   <p class="muted">سمعتك بتقول:${confNote}  <span class="fr" lang="fr">${esc(said)}</span></p>
   <p class="pron-words" lang="fr">${words.map((x,i)=>`${i&&!/[’'\-]$/.test(words[i-1].o||'')?' ':''}<span class="pron-word ${x.credit>=0.98?'is-ok':x.credit>0?'is-near':'is-miss'}" title="${x.credit>=0.98?'اتقالت صح':x.said?'اتسمعت: '+esc(x.said):'ما اتسمعتش'}">${esc(x.o||x.w)}</span>`).join('')}</p>
   <p class="muted"><span class="pron-dot is-ok"></span> صح · <span class="pron-dot is-near"></span> قريبة · <span class="pron-dot is-miss"></span> ما اتفهمتش${extra&&extra.length?` · كلمات زيادة: <span class="fr" lang="fr">${esc(extra.join(' '))}</span>`:''}</p>
   ${(()=>{const rows=missed?[...new Map(missed.map(x=>[x.w.toLowerCase(),x])).values()].slice(0,4).map(x=>pronSoundHTML((x.o||x.w).replace(/[’'\-]+$/,''),pronSim(pronNorm(x.w),pronNorm(x.said||''))>=.35?x.said:'')).filter(h=>h.includes('is-wrong')):[];return rows.length?`<div class="pron-sound-box"><p class="muted">الأصوات اللي محتاجة ضبط (أخضر اتسمع صح، أحمر ما اتسمعش):</p>${rows.join('')}</div>`:''})()}
   ${missed&&missed.length?`<p class="pron-focus"><span>ركّز على:</span> ${[...new Map(missed.map(x=>[x.w.toLowerCase(),x])).values()].map(x=>{const disp=(x.o||x.w).replace(/[’'\-]+$/,'');return `<span class="pron-focus-chip"><span class="fr" lang="fr">${esc(disp)}</span><button type="button" class="ac-btn pron-focus-play" data-act="play" data-speak="${esc(disp)}" aria-label="اسمع ${esc(disp)}" title="اسمع الكلمة">${icon('play')}</button></span>`}).join('')}</p>`
    :'<p>كل الكلمات اتفهمت — جرّب اللي بعدها.</p>'}
  </div></div>`}
/* Recognize once; pick the alternative scoring best for the target
   (or, with no target, the highest-confidence alternative). */
function pronRecognize(btn,out,target,onDone,scorer){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){out.innerHTML='<p class="feedback no">تصحيح النطق التلقائي مش متاح في متصفحك (بيشتغل أحسن في Chrome). جرّب Chrome عشان التصحيح يشتغل.</p>';return null}
 const r=new SR();r.lang='fr-FR';r.interimResults=true;r.continuous=false;r.maxAlternatives=5;
 const label=btn.innerHTML;btn.disabled=true;
 btn.innerHTML=icon('mic')+' بيسمعك… اتكلم دلوقتي';
 out.innerHTML='<div class="pron-listen" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div><p class="muted">بيسمعك… اتكلم بالفرنساوي</p>';
 let done=false,lastInterim='',lastInterimAt=0,timer=null;
 const finish=()=>{if(done)return false;done=true;clearTimeout(timer);
  btn.disabled=false;btn.innerHTML=label;return true};
 /* silent cancel: switching sentence/mode/route must not let a stale
    result score (or an abort error paint) over the new screen */
 r._mfCancel=()=>{if(done)return;done=true;clearTimeout(timer);
  btn.disabled=false;btn.innerHTML=label;try{r.abort()}catch(e){}};
 const deliver=(said,conf)=>{if(!finish())return;
  const sc=target?pronScore(target,said):null;
  onDone({said,sc,conf})};
 /* a hung recognizer (network) must not leave the button dead */
 timer=setTimeout(()=>{try{r.abort()}catch(e){}
  if(finish())out.innerHTML='<p class="feedback no">التعرف على الكلام أخد وقت طويل. قرّب من الميكروفون وحاول تاني.</p>'},20000);
 r.onresult=e=>{let interim='';const finals=[];
  for(const res of e.results){if(res.isFinal)finals.push(res);else interim+=res[0].transcript}
  if(interim&&!finals.length){lastInterim=interim;const now=Date.now();
   if(now-lastInterimAt>150){lastInterimAt=now;
    out.innerHTML=`<p class="muted">بيسمعك: <span class="fr" lang="fr">${esc(interim)}</span>…</p>`}return}
  if(!finals.length||done)return;
  /* Alternatives are per segment: concatenate the same alternative
     index across ALL final segments (round-14 — picking the best
     single segment discarded the rest of a multi-segment result),
     and rank by score first, confidence only as a tiebreak. */
  let best=null;const altCount=Math.max(...finals.map(res=>res.length));
  for(let i=0;i<altCount;i++){
   const said=finals.map(res=>res[Math.min(i,res.length-1)].transcript).join(' ').trim();
   if(!said)continue;
   const conf=finals.reduce((a,res)=>a+(res[Math.min(i,res.length-1)].confidence||0),0)/finals.length;
   const sc=target?pronScore(target,said):null;
   const rank=target?sc.pct+Math.min(conf,1):(scorer?scorer(said)+Math.min(conf,1)*5:Math.min(conf,1)*100); /* stage296: confidence is a tiebreak, not 40 points */
   if(!best||rank>best.rank)best={said,sc,conf,rank}}
  if(best)deliver(best.said,best.conf)};
 r.onerror=e=>{if(!finish())return;
  out.innerHTML='<p class="feedback no">'+(e.error==='not-allowed'||e.error==='service-not-allowed'?'المتصفح منع الميكروفون — اسمح بيه من إعدادات الموقع وحاول تاني.':e.error==='no-speech'?'ما سمعناش صوت. قرّب من الميكروفون واتكلم بصوت عالي وحاول تاني.':e.error==='network'?'التعرف على الكلام محتاج نت — حاول تاني.':'محصلش تعرف على الكلام، حاول تاني في مكان هادي وقرّب من الميكروفون.')+'</p>'};
 r.onend=()=>{if(done)return;
  /* ended with only an interim transcript: score what was heard
     instead of leaving the listening UI up with no result */
  if(lastInterim.trim())deliver(lastInterim.trim(),0);
  else if(finish())out.innerHTML='<p class="feedback no">ما سمعناش كلام واضح. حاول تاني وقرّب من الميكروفون.</p>'};
 try{r.start()}catch(e){if(finish())out.innerHTML='<p class="feedback no">التعرف على الكلام مش جاهز — حاول تاني.</p>'}
 return r}
/* Lesson items: dialogue lines first, then grammar examples, then
   lesson words in their example sentences — the lesson's own content. */
function lessonPronItems(lv,u){
 const items=[];const deepP=deepUnit(lv,u.id);
 if(deepP&&deepP.dialogue&&deepP.dialogue.length&&!(lv==='A1'&&u.id===1))
  deepP.dialogue.slice(0,6).forEach(d=>items.push({fr:d[1],ar:d[2],kind:'من حوار الدرس',audio:''}));
 else (u.dialogue||[]).forEach((d,i)=>items.push({fr:d.fr,ar:d.ar,kind:'من حوار الدرس',
  audio:dialogueAudio(lv,u.id,i+1)}));
 (u.grammar?.examples||[]).forEach(e=>items.push({fr:e.t,ar:e.ar,kind:'من أمثلة القاعدة',audio:''}));
 (u.vocab||[]).slice(0,6).forEach(w=>items.push({fr:w.ex,ar:w.exAr,kind:'كلمة الدرس: '+w.fr,audio:''}));
 const seen=new Set();
 return items.filter(x=>x.fr&&!seen.has(x.fr)&&seen.add(x.fr))}
/* Tricky sounds actually present in this lesson's words.
   build254 audit: defs were in nasal-first order and sliced to 5, so
   every one of the 72 lessons showed the same an/en+on+in+u+ou chips
   and gn/ill/ch/silent-final NEVER appeared; the ou example was
   "oui" (/wi/, not /u/) in 11 lessons, and dialogue examples lost
   their accents (pronWords). Now: rarest/hardest first, examples
   keep accents, regexes exclude the false friends (oui, oin,
   bien/chien, ville/mille, oignon, orchestre/technique, bus/tous). */
/* liaison chip must not teach a liaison that does not exist:
   h aspiré (les héros/haricots, en haut, un hasard) and the
   vowel-initial blockers huit/onze/oui/yaourt/yoga take none */
const PRON_LIA=/\b(les|des|nous|vous|ils|elles|mes|tes|ses|ces|deux|trois|mon|ton|son|un|en|on|grand|petit|très|trop|quand|comment|vingt|cent|plus)\s+(?!(?:h(?:aut|éros|asard|onte|ache|aricot|aine|ibou|érisson|olland|ongr|andicap|angar|âte|uit)|onz|oui|yaourt|yoga))([aeiouyàâéèêîôùûh][A-Za-zÀ-ÿœŒ'’-]*)/i;
function lessonSounds(lv,u){
 const deep=deepUnit(lv,u.id);
 const lines=[...(u.dialogue||[]).map(d=>d.fr),
  ...((deep&&deep.dialogue)||[]).map(d=>d[1])];
 const words=[...(u.vocab||[]).map(w=>w.base||w.fr),
  ...lines.flatMap(fr=>fr.split(/[^A-Za-zÀ-ÿœŒ'’-]+/).filter(Boolean))];
 const has=(re,skip)=>words
  .filter(w=>!w.includes(' ')&&!(skip&&skip.test(pronNorm(w))))
  .sort((a,b)=>Math.abs(a.length-7)-Math.abs(b.length-7))
  .find(w=>re.test(pronNorm(w)));
 /* skips exclude words where the spelling is NOT that sound:
    diagnostic gn=/ɡn/, village/milliard ill=/il/, chrétien/
    technologie/choléra ch=/k/, innocent/année/bonne doubled
    n/m oral, parlent -ent silent, humble/un/brun u nasal,
    sept/huit/net/brut final t/d pronounced */
 const defs=[
  ['صوت gn',/gn/,'بيتنطق «ني»',/diagnostic/],
  ['صوت ill',/ill/,'بيتنطق «ي»',/^(vill|mill|tranquill|oscill|distill)/],
  ['صوت oi',/oi/,'بيتنطق «وا»',/^oignons?$|oin/],
  ['صوت ch',/ch/,'بيتنطق «ش»',/orchestr|techn|chaos|psych|chr|chol|choeur/],
  ['صوت أنفي in/ain',/(?<!o)(in|ain|ein)(?![aeiouy])/,'صوت أنفي خفيف',/inn|imm/],
  ['حرف u الضيق',/(?<![aeiouy])u(?![aeiouy])/,'غير ou — ضيّق شفايفك وقول «ي»',/^qu|u[nm](?![aeiouy])/],
  ['صوت أنفي an/en',/(?<!i)(an|en)(?![aeiouy])/,'آخره من المناخير ومش بيتنطق n لوحده',/^monsieur$|ann|enn|amm|emm|ent$/],
  ['صوت أنفي on',/on(?![aeiouy])/,'زي an بس الشفايف مدوّرة',/^monsieur$|onn|omm/],
  ['صوت ou',/ou(?![aeiouy])/,'«و» واضحة'],
  ['حرف أخير صامت',/(t|d|s|x|p)$/,'آخر حرف غالبًا مش بيتنطق',/^(bus|tous|fils|sens|mars|ours|os|sud|cap|sept|huit|net|brut)$/]];
 const found={};
 defs.forEach(([name,re,tip,skip])=>{const w=has(re,skip);
  if(w)found[name]={name,tip,
   ex:w.replace(/[’'-]+$/,'').replace(/^./,c=>c.toLowerCase())}});
 const lia=lines.map(fr=>PRON_LIA.exec(fr)).find(Boolean);
 if(lia)found['ربط liaison']={name:'ربط liaison',
  tip:'آخر حرف صامت بيتنطق مع الكلمة اللي بعدها',
  ex:lia[1].toLowerCase()+' '+lia[2].toLowerCase()};
 /* one chip per family (gn/ill/ch · oi/ou · a nasal · u ·
    liaison/silent), rotating inside each family by unit so the
    five chips are not the same five in every lesson */
 const rot=a=>a.map((_,i)=>a[(i+u.id)%a.length]);
 const pick=names=>names.map(n=>found[n]).find(Boolean);
 const out=[pick(rot(['صوت gn','صوت ill','صوت ch'])),
  pick(rot(['صوت oi','صوت ou'])),
  pick(rot(['صوت أنفي in/ain','صوت أنفي an/en','صوت أنفي on'])),
  found['حرف u الضيق'],
  pick(rot(['ربط liaison','حرف أخير صامت']))].filter(Boolean);
 for(const d of defs){if(out.length>=5)break;
  if(found[d[0]]&&!out.includes(found[d[0]]))out.push(found[d[0]])}
 return out.slice(0,5)}
/* Difficult sounds in one guided sentence, for the focus chips. */
function pronFocusSounds(fr){
 const want=['/ɲ/','/ij/','/aj/','/ɛj/','/wɛ̃/','/œ̃/','/ɛ̃/','/ɑ̃/','/ɔ̃/','/y/','/ʒ/','/ʃ/',
  '/wa/','/ɥi/','/ɥ/','/ø/','/œ/','/sjɔ̃/','/ʁ/','/e/','/ɛ/'];
 const found=new Map();
 for(const w of String(fr||'').split(/[^A-Za-zÀ-ÿœŒ'’-]+/).filter(Boolean))
  for(const u of pronSoundUnits(w))
   if(want.includes(u.s)&&!found.has(u.s))found.set(u.s,w.replace(/[’'-]+$/,''));
 const out=want.filter(s=>found.has(s)).slice(0,3)
  .map(s=>({name:s,tip:PRON_SOUND_TIPS[s]||'',ex:found.get(s)}));
 const lia=PRON_LIA.exec(fr||'');
 if(lia)out.unshift({name:'ربط liaison',tip:'آخر حرف صامت بيتنطق مع الكلمة اللي بعدها',
  ex:lia[1].toLowerCase()+' '+lia[2].toLowerCase()});
 return out.slice(0,3)}
function lessonPronHTML(lv,u){
 const items=lessonPronItems(lv,u),sounds=lessonSounds(lv,u);
 if(!items.length)return'<p class="muted">تدريب النطق في مدرب النطق.</p>';
 return `<p class="muted">درّب نطقك على كلام الدرس نفسه: اسمع، كرر بصوت عالي، وخد نسبتك كلمة كلمة.</p>
 ${sounds.length?`<p class="pron-sounds">${sounds.map(x=>`<span class="pron-sound-chip" title="${esc(x.tip)}">${esc(x.name)} · <span class="fr" lang="fr">${esc(x.ex)}</span></span>`).join('')}</p>`:''}
 <div class="pron-card pron-lesson">
  <div class="pron-sentence"><p class="muted" id="lpMeta"></p>
  <p class="fr serif" lang="fr" id="lpText"></p>
  <p class="muted" id="lpAr"></p>
  <p class="pron-audio"><span id="lpCtl"></span></p></div>
  <p class="pron-nav"><button type="button" class="btn ghost" id="lpPrev">→ اللي قبلها</button>
  <span id="lpCount" aria-live="polite"></span>
  <button type="button" class="btn ghost" id="lpNext">اللي بعدها ←</button></p>
  <p class="pron-main-action"><button type="button" class="btn gold pron-mic" id="lpBtn">${icon('mic')} صحّح نطقي</button></p>
  <div id="lpOut" aria-live="polite"></div></div>`}
function wireLessonPron(lv,u){
 const btn=$('#lpBtn');if(!btn)return;
 const items=lessonPronItems(lv,u);
 /* a lazy/sync re-render reset to item 1, hiding the saved result
    for the item the learner was on (stage 251 kept the result) */
 const _lk=_lastPronResult.lessonKey.split('/');
 let idx=(_lk[0]===lv&&+_lk[1]===u.id&&+_lk[2]<items.length
  &&items[+_lk[2]]&&_lastPronResult.lessonKey===lv+'/'+u.id+'/'+_lk[2]+'/'+items[+_lk[2]].fr)?+_lk[2]:0,sr=null;
 onRouteCleanup(()=>{try{if(sr&&sr._mfCancel)sr._mfCancel()}catch(e){}});
 const show=()=>{const cur=items[idx];
  $('#lpText').textContent=cur.fr;$('#lpAr').textContent=cur.ar||'';
  $('#lpMeta').textContent=cur.kind;
  $('#lpCount').textContent=`${idx+1} من ${items.length}`;
  $('#lpCtl').innerHTML=speakBtn(cur.fr,cur.audio,cur.fr);
  $('#lpOut').innerHTML=_lastPronResult.lessonKey===lv+'/'+u.id+'/'+idx+'/'+cur.fr?_lastPronResult.lesson:''};
 show();
 $('#lpNext').onclick=()=>{if(sr&&sr._mfCancel)sr._mfCancel();_lastPronResult.lesson='';_lastPronResult.lessonKey='';idx=(idx+1)%items.length;stopAudio();show()};
 $('#lpPrev').onclick=()=>{if(sr&&sr._mfCancel)sr._mfCancel();_lastPronResult.lesson='';_lastPronResult.lessonKey='';idx=(idx-1+items.length)%items.length;stopAudio();show()};
 btn.onclick=()=>{if(sr&&sr._mfCancel)sr._mfCancel();_lastPronResult.lesson='';_lastPronResult.lessonKey='';sr=pronRecognize(btn,$('#lpOut'),items[idx].fr,best=>{
  pronSaveScore(best.sc.pct);
  _lastPronResult.lessonKey=lv+'/'+u.id+'/'+idx+'/'+items[idx].fr;
  _lastPronResult.lesson=pronResultHTML(best.sc,best.said,best.conf);
  $('#lpOut').innerHTML=_lastPronResult.lesson;
  if(best.sc.pct>=75)addPronXP(10,'لنطق واضح '+best.sc.pct+'%');
  else if(best.sc.pct>=50)addPronXP(5,'لتدريب نطق الدرس')})}}
/* ===== Free pronunciation: any French, checked vs site dictionary ===== */
const PRON_COMMON='je tu il elle on nous vous ils elles me te se lui leur le la les un une des du de au aux et ou mais donc car que qui quoi dont où quand comment pourquoi est sont suis es sommes êtes ai as a avons avez ont être avoir fait faire dit dire va vais aller veux vouloir peux pouvoir sais savoir viens venir merci bonjour salut oui non pas plus très bien mal beaucoup peu toujours jamais aujourd hui demain hier maintenant ici là avec sans pour dans sur sous chez entre avant après pendant depuis bon bonne grand grande petit petite nouveau nouvelle même autre tout toute tous toutes ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos jour matin soir nuit merci beaucoup s il vous plaît excusez moi pardon d accord bien sûr peut être parce que alors ensuite enfin déjà encore aussi comme quand même vraiment seulement presque trop assez chaque quelque chose quelqu un personne rien';
let _freeDict=null,_freeDictPromise=null;
const _freeCache=new Map();
function freeDictAdd(map,tok,fr,ar){const k=pronNorm(tok).replace(/'/g,'');
 /* single-letter French words/elisions (à, y, l', d'…) are real
    tokens after pronWords splitting — dropping them capped every
    free-mode sentence containing one below 100% (round-14) */
 if(k.length<2&&!'ayldjmnstc'.includes(k))return;
 const cur=map.get(k);
 if(cur){if(fr&&/[àâäéèêëîïôöùûüçœ]/.test(fr)&&!/[àâäéèêëîïôöùûüçœ]/.test(cur.fr))cur.fr=fr;
  if(ar&&!cur.ar&&k.length>2)cur.ar=ar;return}
 map.set(k,{fr:fr||tok,ar:ar||''})}
/* Stage 70 lag fix: free mode used to load the whole library and build
   the dictionary in one blocking pass. Now: only core+deep+extra+
   culture data, built in idle slices so the page never freezes, and
   near-miss lookup uses first-letter+length buckets with a token cache. */
/* Stage 109: the built dictionary is cached on the device (Cache
   Storage, exempt from SW version cleanup) so free mode opens
   instantly on every later entry — first build only, then a silent
   idle refresh once per site build keeps new vocab flowing in. */
const FREE_DICT_CACHE='mf-freedict';
async function freeDictFromCache(){
 try{if(!window.caches)return null;
  const c=await caches.open(FREE_DICT_CACHE);
  const hit=await c.match('free-dict-built.json');
  if(!hit)return null;
  const data=await hit.json();
  if(!data||!data.keys)return null;
  const map=new Map(),byKey={};
  data.keys.split(' ').forEach(k=>{if(!k)return;
   const ex=(data.extra||{})[k];
   map.set(k,ex?{fr:ex[0]||k,ar:ex[1]||''}:{fr:k,ar:''});
   const bk=k[0]+':'+k.length;(byKey[bk]=byKey[bk]||[]).push(k)});
  return{dict:{map,byKey,size:map.size},build:data.build||0};
 }catch(e){return null}}
async function freeDictSave(dict){
 try{if(!window.caches)return;
  const keys=[],extra={};
  dict.map.forEach((v,k)=>{keys.push(k);
   if(v.fr!==k||v.ar)extra[k]=[v.fr,v.ar]});
  const c=await caches.open(FREE_DICT_CACHE);
  await c.put('free-dict-built.json',new Response(
   JSON.stringify({build:MF_BUILD,keys:keys.join(' '),extra}),
   {headers:{'Content-Type':'application/json'}}));
 }catch(e){}}
async function freeDictBuild(onProgress){
  await Promise.all([loadAllCore(),...LEVELS.map(lv=>loadLazy('deep'+lv)),
   loadLazy('extra'),loadLazy('culture'),loadLazy('freedict')]);
  /* round-18: a failed freedict load built+cached a tiny partial
     dictionary as if complete for this whole build — fail instead,
     so the UI offers a retry and nothing partial is cached */
  if(!window.MF_FREE_DICT)throw new Error('freedict-load');
  const jobs=[];
  PRON_COMMON.split(' ').forEach(w=>jobs.push([w,w,'']));
  try{const{words,phrases}=dictIndex();
   words.forEach(w=>{pronWords(w.base||w.fr).forEach(t=>jobs.push([t,t,w.ar]));
    pronWords(w.fr).forEach(t=>jobs.push([t,t,w.ar]));
    pronWords(w.ex||'').forEach(t=>jobs.push([t,t,'']))});
   phrases.forEach(p=>pronWords(p.fr).forEach(t=>jobs.push([t,t,''])));
   allUnits().forEach(({u})=>{(u.dialogue||[]).forEach(d=>
    pronWords(d.fr).forEach(t=>jobs.push([t,t,''])))});
  }catch(e){}
  if(window.MF_FREE_DICT)window.MF_FREE_DICT.split(' ')
   .forEach(w=>jobs.push([w,w,'']));
  const map=new Map();const CHUNK=4000;
  for(let i=0;i<jobs.length;i+=CHUNK){
   for(let k=i;k<Math.min(i+CHUNK,jobs.length);k++)
    freeDictAdd(map,jobs[k][0],jobs[k][1],jobs[k][2]);
   if(onProgress)onProgress(Math.min(100,Math.round((i+CHUNK)/jobs.length*100)));
   await new Promise(r=>setTimeout(r,0))}
  const byKey={};
  map.forEach((v,k)=>{const key=k[0]+':'+k.length;
   (byKey[key]=byKey[key]||[]).push(k)});
  return{map,byKey,size:map.size}}
function freeDictRefreshLater(){
 const c=navigator.connection;
 if(c&&c.saveData)return;
 try{if(localStorage.getItem('mf.freeDictBuild')===String(MF_BUILD))return;
  localStorage.setItem('mf.freeDictBuild',String(MF_BUILD))}catch(e){}
 const run=()=>{freeDictBuild().then(d=>{_freeDict=d;_freeCache.clear();
  freeDictSave(d)}).catch(()=>{})};
 if('requestIdleCallback' in window)
  setTimeout(()=>requestIdleCallback(run,{timeout:20000}),10000);
 else setTimeout(run,12000)}
function freeDictAsync(onProgress){
 if(_freeDict)return Promise.resolve(_freeDict);
 if(_freeDictPromise)return _freeDictPromise;
 _freeDictPromise=(async()=>{
  const cached=await freeDictFromCache();
  if(cached&&cached.dict.size>1000){_freeDict=cached.dict;
   if(cached.build!==MF_BUILD)freeDictRefreshLater();
   return _freeDict}
  _freeDict=await freeDictBuild(onProgress);
  freeDictSave(_freeDict);
  try{localStorage.setItem('mf.freeDictBuild',String(MF_BUILD))}catch(e){}
  return _freeDict})().catch(e=>{_freeDictPromise=null;throw e});
 return _freeDictPromise}
function freeDict(){return _freeDict||{map:new Map(),byKey:{},size:0}}
function pronLevCap(a,b,cap){
 if(Math.abs(a.length-b.length)>cap)return cap+1;
 let prev=Array.from({length:b.length+1},(_,j)=>j);
 for(let i=1;i<=a.length;i++){const cur=[i];let rowMin=i;
  for(let j=1;j<=b.length;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,
   prev[j-1]+(a[i-1]===b[j-1]?0:1));if(cur[j]<rowMin)rowMin=cur[j]}
  if(rowMin>cap)return cap+1;prev=cur}
 return prev[b.length]}
/* Stage 295 accuracy audit: near-miss ranking was spelling-only, so
   mersi suggested mers (not merci), chein -> chemin, franse -> fraise,
   rouj -> roue. Rank candidates mostly by SOUND sequence
   (pronSoundUnits), spelling as tiebreak; no arbitrary 900-bucket cut. */
const _freeSoundCache=new Map();
function freeSoundSeq(w){let s=_freeSoundCache.get(w);
 if(!s){s=pronSoundUnits(w).filter(u=>u.s!=='/∅/').map(u=>u.s);
  if(_freeSoundCache.size>6000)_freeSoundCache.clear();
  _freeSoundCache.set(w,s)}return s}
function freePhonSim(a,b){const A=freeSoundSeq(a),B=freeSoundSeq(b);
 if(!A.length||!B.length)return 0;
 let prev=Array.from({length:B.length+1},(_,j)=>j);
 for(let i=1;i<=A.length;i++){const cur=[i];
  for(let j=1;j<=B.length;j++){const x=A[i-1],y=B[j-1];
   /* glide+nazal (chein/chien) and wa~o/a (noar/noir) are near
      sounds, not full substitutions */
   const sub=pronSoundEq(x,y)?0:(x==='/j'+y.slice(1)||y==='/j'+x.slice(1))?.4
    :(x==='/wa/'&&(y==='/o/'||y==='/a/'))||(y==='/wa/'&&(x==='/o/'||x==='/a/'))?.5:1;
   cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+sub)}prev=cur}
 return Math.max(0,1-prev[B.length]/Math.max(A.length,B.length))}
function freeScore(said){
 const{map,byKey}=freeDict();
 const toks=pronWords(said).slice(0,200); /* pasted mega-text must not freeze near-miss lookup */
 const words=toks.map((t,ti)=>{
  if(t.length===1&&'ayldjmnstc'.includes(t))
   return{w:t,credit:1,fr:t==='a'?'à':t,ar:''}; /* also covers pre-fix cached dicts */
  if(t==='aujourdhui')return{w:t,credit:1,fr:"aujourd'hui",ar:'النهاردة'};
  /* je sui: sui is a dictionary word, but after je the intended word
     is suis — full credit here inflated a clear error to 87% */
  if(t==='sui'&&toks[ti-1]==='je')
   return{w:t,credit:.6,near:'suis',ar:''};
  if(_freeCache.has(t))return _freeCache.get(t);
  let res;
  const hit=map.get(t)||map.get(pronCanon(t));
  if(hit)res={w:t,credit:1,fr:hit.fr,ar:hit.ar};
  else{let bestKey='',bestSim=0;
   if(t.length>=3)for(let len=Math.max(2,t.length-2);len<=t.length+2;len++){
    const bucket=byKey[t[0]+':'+len]||[];
    for(const k of bucket){
     const cap=Math.ceil(Math.max(t.length,k.length)*.45);
     const d=pronLevCap(t,k,cap);if(d>cap)continue;
     const ortho=Math.max(0,1-d/Math.max(t.length,k.length));
     const sim=.75*freePhonSim(t,k)+.25*ortho;
     if(sim>bestSim){bestSim=sim;bestKey=k}}}
   res=bestKey&&bestSim>=.65?{w:t,credit:Math.round(bestSim*70)/100,
     near:map.get(bestKey).fr,ar:map.get(bestKey).ar}:{w:t,credit:0}}
  if(_freeCache.size>4000)_freeCache.clear();
  _freeCache.set(t,res);return res});
 const pct=toks.length?Math.max(0,Math.min(100,
  Math.round(words.reduce((a,x)=>a+x.credit,0)/toks.length*100))):0;
 return{pct,words}}
function freeResultHTML(sc,said,conf,typed){
 const{pct,words}=sc;
 const ok=words.filter(x=>x.credit>=.98),near=words.filter(x=>x.credit>0&&x.credit<.98),
  unknown=words.filter(x=>!x.credit);
 const grade=pct>=90?'مفهوم وواضح جدًا':pct>=75?'مفهوم كويس':pct>=55?'جزء كبير اتفهم':pct>=35?'اتكلم أبطأ وقرّب من الميكروفون':'جرّب جملة قصيرة بصوت عالي';
 const chip=x=>`<span class="pron-focus-chip"><span class="fr" lang="fr">${esc(x.near||x.fr||x.w)}</span>${x.ar?`<small>${esc(x.ar)}</small>`:''}<button type="button" class="ac-btn pron-focus-play" data-act="play" data-speak="${esc(x.near||x.fr||x.w)}" aria-label="اسمع ${esc(x.near||x.fr||x.w)}" title="اسمع النطق الصح">${icon('play')}</button></span>`;
 return `<div class="pron-result">
  ${pronRingHTML(pct,'نسبة الكلمات المفهومة')}
  <div class="pron-detail"><h3>${grade}</h3>
   <p class="muted">${typed?'كتبت':'سمعتك'}:${!typed&&conf&&conf<0.5?' (بصعوبة — قرّب من الميكروفون)':''}  <span class="fr" lang="fr">${esc(said)}</span></p>
   <p class="pron-words" lang="fr">${words.map(x=>`<span class="pron-word ${x.credit>=.98?'is-ok':x.credit>0?'is-near':'is-miss'}" title="${x.credit>=.98?'كلمة فرنساوي مفهومة':x.near?'قريبة من: '+esc(x.near):'مش موجودة في قاموس الموقع'}">${esc(x.w)}</span>`).join(' ')}</p>
   ${ok.length?`<p class="pron-focus"><span>قلت صح:</span> ${[...new Map(ok.map(x=>[x.w,x])).values()].slice(0,10).map(chip).join('')}</p>`:''}
   ${(()=>{const rows=[...new Map(near.map(x=>[x.w,x])).values()].slice(0,4).map(x=>pronSoundHTML(x.near,x.w)).filter(h=>h.includes('is-wrong'));return rows.length?`<div class="pron-sound-box"><p class="muted">اضبط الصوت الأحمر:</p>${rows.join('')}</div>`:''})()}
   ${near.length?`<p class="pron-focus"><span>قصدك غالبًا:</span> ${[...new Map(near.map(x=>[x.w,x])).values()].map(chip).join('')}</p>`:''}
   ${unknown.length?`<p class="muted">مش في القاموس: <span class="fr" lang="fr">${esc([...new Set(unknown.map(x=>x.w))].join('، '))}</span></p>`:''}
   <p class="muted pron-honest">النسبة على قد ما المتصفح فهم كلامك.</p>
  </div></div>`}

const PRON_SKEL='<section class="skeleton-page" role="status" aria-label="بنجهّز جمل النطق"><div class="skeleton skeleton-title"></div><div class="skeleton skeleton-card"></div><p class="muted">بنجهّز جمل النطق…</p></section>';
function viewPronunciation(modeArg){let sr=null;
 /* Stage 133: free mode lives in the hash (#/pronunciation/free) so a
    re-render/reload after scoring can never bounce back to guided. */
 let pronMode=modeArg==='free'?'free':'guided';
 /* #/pronunciation/<lv> (study-plan programme, lesson and exam
    links) opens that level's sentences; bare route keeps the
    placement default. Without it a C2 programme session landed
    on A1/placement sentences. */
 let level=LEVELS.includes(modeArg)?modeArg:(state.placement||'A1'),idx=0;
 /* build254 audit: guided sentences are the deep dialogues; loading
    only core made the set depend on which routes ran before */
 const pronReady=lv=>lv==='base'||(coreReady(lv)
  &&(lazyReady('deep'+lv)||_pronDeepFailed[lv]));
 const pronLoad=async lv=>{if(lv==='base')return true;
  const[coreOk,deepOk]=await Promise.all([loadCore(lv),
   _pronDeepFailed[lv]?Promise.resolve(false):loadLazy('deep'+lv)]);
  if(coreOk&&!deepOk)_pronDeepFailed[lv]=true;
  return coreOk};
 if(pronMode==='guided'&&!pronReady(level)){
  main.innerHTML=PRON_SKEL;
  const hash=location.hash;pronLoad(level).then(ok=>{if(location.hash===hash&&ok)router()});return}
 if(!coreReady(level)){main.innerHTML=PRON_SKEL;
  const hash=location.hash;loadCore(level).then(ok=>{if(location.hash===hash&&ok)router()});return}
 onRouteCleanup(()=>{try{if(sr&&sr._mfCancel)sr._mfCancel()}catch(e){}});
 main.innerHTML=`<h2 class="title">${icon('mic','section-icon')} تدريب النطق</h2>
 <div class="pron-tabs" role="tablist" aria-label="وضع تدريب النطق">
  <button type="button" role="tab" id="pronTabGuided" data-pron-mode="guided" aria-controls="pronGuided" aria-selected="${pronMode==='guided'}" tabindex="${pronMode==='guided'?0:-1}">تدريب بجمل</button>
  <button type="button" role="tab" id="pronTabFree" data-pron-mode="free" aria-controls="pronFree" aria-selected="${pronMode==='free'}" tabindex="${pronMode==='free'?0:-1}">نطق حر</button>
 </div>
 <div class="card pron-card pron-free-card" id="pronFree" role="tabpanel" aria-labelledby="pronTabFree" ${pronMode==='free'?'':'hidden'}>
  <div class="pron-free-hero"><span class="pron-free-ico" aria-hidden="true">${icon('mic')}</span>
   <h3>اتكلم بحرية</h3>
   <p>أي كلمة أو جملة فرنساوي من عندك، وهنقولك إيه اللي اتفهم.</p></div>
  <p class="pron-main-action"><button type="button" class="btn gold pron-mic" id="freeBtn">${icon('mic')} اتكلم دلوقتي</button></p>
  <div class="pron-free-load" id="freeLoad" hidden role="status">
   <span class="pron-free-bar"><i id="freeBar"></i></span>
   <small>بنجهّز القاموس لأول مرة بس…</small></div>
  <div class="pron-text-fallback">
   <label for="freeText">${(window.SpeechRecognition||window.webkitSpeechRecognition)
    ?'أو اكتب جملة':'الميكروفون مش متاح هنا — اكتب جملة'}</label>
   <div class="pron-free-row">
    <input id="freeText" class="ex-input" dir="ltr" lang="fr" maxlength="300" aria-label="اكتب جملة فرنساوي" placeholder="Écris une phrase…">
    <button type="button" class="btn small" id="freeTextBtn">افحص</button></div>
  </div>
  <div id="freeOut" aria-live="polite"></div>
 </div>
 <div class="card pron-card" id="pronGuided" role="tabpanel" aria-labelledby="pronTabGuided" ${pronMode==='free'?'hidden':''}>
 <div class="filter-pills pron-levels" role="group" aria-label="اختر المستوى">
  ${LEVELS.map(l=>`<button type="button" data-pron-lv="${l}" aria-pressed="${l===level}">${l}</button>`).join('')}
  <button type="button" data-pron-lv="base" aria-pressed="false">أساسيات</button>
 </div>
 <div class="pron-sentence"><p class="muted" id="pronMeta"></p>
 <p class="fr serif" lang="fr" id="pronText"></p>
 <p class="muted" id="pronAr"></p>
 <p class="pron-sounds" id="pronSounds"></p>
 <p class="pron-audio"><span id="pronCtl"></span></p></div>
 <p class="pron-nav"><button type="button" class="btn ghost" id="pronPrev">→ اللي قبلها</button>
 <span id="pronCount" aria-live="polite"></span>
 <button type="button" class="btn ghost" id="pronNext">اللي بعدها ←</button></p>
 <p class="pron-main-action"><button type="button" class="btn gold pron-mic" id="srBtn">${icon('mic')} صحّح نطقي</button></p>
 <div id="srOut" aria-live="polite"></div></div>`;
 const current=()=>pronSentences(level)[idx];
 const cancelSr=()=>{try{if(sr&&sr._mfCancel)sr._mfCancel()}catch(e){}sr=null};
 const show=()=>{const list=pronSentences(level);if(!list.length)return;
  idx=Math.min(idx,list.length-1);const cur=current();
  $('#pronText').textContent=cur.fr;
  $('#pronAr').textContent=cur.ar||'';
  $('#pronMeta').textContent=level==='base'?'جمل الأساسيات':`${level} · ${cur.unit}`;
  $('#pronCount').textContent=`${idx+1} من ${list.length}`;
  $('#pronCtl').innerHTML=speakBtn(cur.fr,cur.audio,cur.fr);
  const snd=$('#pronSounds');
  if(snd)snd.innerHTML=pronFocusSounds(cur.fr).map(x=>`<span class="pron-sound-chip" title="${esc(x.tip)}">${esc(x.name)} · <span class="fr" lang="fr">${esc(x.ex)}</span></span>`).join('');
  const out=$('#srOut');if(out)out.innerHTML=_lastPronResult.guidedKey===level+'/'+idx+'/'+cur.fr?_lastPronResult.guided:''};
 show();
 if(_lastPronResult.free)$('#freeOut').innerHTML=_lastPronResult.free;
 $$('[data-pron-lv]').forEach(btn=>btn.onclick=async()=>{cancelSr();_lastPronResult.guided='';_lastPronResult.guidedKey='';level=btn.dataset.pronLv;idx=0;
  $$('[data-pron-lv]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));stopAudio();
  history.replaceState(null,'',level==='base'?'#/pronunciation':'#/pronunciation/'+level);
  if(!pronReady(level)){toast('بنجهّز جمل '+level+'…');
   if(!await pronLoad(level)){toast('جمل المستوى ده ما اتحمّلتش — جرّب تاني');return}}
  if(location.hash.startsWith('#/pronunciation'))show()});
 $('#pronNext').onclick=()=>{const n=pronSentences(level).length;if(!n)return;cancelSr();_lastPronResult.guided='';_lastPronResult.guidedKey='';idx=(idx+1)%n;stopAudio();show()};
 $('#pronPrev').onclick=()=>{const n=pronSentences(level).length;if(!n)return;cancelSr();_lastPronResult.guided='';_lastPronResult.guidedKey='';idx=(idx-1+n)%n;stopAudio();show()};
 $('#srBtn').onclick=()=>{const cur=current();if(!cur)return;cancelSr();_lastPronResult.guided='';_lastPronResult.guidedKey='';sr=pronRecognize($('#srBtn'),$('#srOut'),cur.fr,best=>{
  pronSaveScore(best.sc.pct);
  _lastPronResult.guidedKey=level+'/'+idx+'/'+cur.fr;
  _lastPronResult.guided=pronResultHTML(best.sc,best.said,best.conf);
  $('#srOut').innerHTML=_lastPronResult.guided;
  if(best.sc.pct>=75)addPronXP(10,'لنطق واضح '+best.sc.pct+'%');
  else if(best.sc.pct>=50)addPronXP(5,'لتدريب النطق')})};
 /* Stage 109: free mode — dictionary cached on device after the
    first build, so later entries open instantly with no loading. */
 let freeReady=!!_freeDict;
 const freeLoadUI=async()=>{
  if(freeReady)return;
  $('#freeBtn').disabled=true;
  const showT=setTimeout(()=>{const el=$('#freeLoad');if(el)el.hidden=false},350);
  try{await freeDictAsync(pct=>{const bar=$('#freeBar');
   if(bar)bar.style.width=pct+'%'})}catch(e){clearTimeout(showT);
   const el2=$('#freeLoad');if(el2)el2.hidden=true;
   const b2=$('#freeBtn');if(b2)b2.disabled=false;
   toast('القاموس ما اتحمّلش — جرّب تاني');return}
  clearTimeout(showT);
  const el=$('#freeLoad');if(el)el.hidden=true;
  freeReady=true;
  const b=$('#freeBtn');if(b)b.disabled=false};
 const setPronMode=async(mode)=>{
  cancelSr();
  pronMode=mode==='free'?'free':'guided';const free=pronMode==='free';
  $$('[data-pron-mode]').forEach(x=>{x.setAttribute('aria-selected',String(x.dataset.pronMode===pronMode));
   x.tabIndex=x.dataset.pronMode===pronMode?0:-1});
  $('#pronFree').hidden=!free;$('#pronGuided').hidden=free;stopAudio();
  const h=free?'#/pronunciation/free':(level==='base'?'#/pronunciation':'#/pronunciation/'+level);
  if(location.hash!==h)history.replaceState(null,'',h);
  if(free)await freeLoadUI();
  else if(!pronReady(level)){toast('بنجهّز جمل '+level+'…');
   if(await pronLoad(level)&&location.hash.startsWith('#/pronunciation'))show()}};
 $$('[data-pron-mode]').forEach(tab=>{tab.onclick=()=>setPronMode(tab.dataset.pronMode);
  tab.onkeydown=e=>{const tabs=$$('[data-pron-mode]'),i=tabs.indexOf(tab);
   const rtl=document.documentElement.dir!=='ltr';
   let j=null;
   if(e.key==='ArrowRight')j=i+(rtl?-1:1);
   else if(e.key==='ArrowLeft')j=i+(rtl?1:-1);
   else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;
   if(j===null)return;e.preventDefault();
   const nxt=tabs[(j+tabs.length)%tabs.length];nxt.focus();setPronMode(nxt.dataset.pronMode)}});
 if(pronMode==='free')freeLoadUI();
 $('#freeText').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#freeTextBtn').click()}});
 $('#freeTextBtn').onclick=async()=>{const text=$('#freeText').value.trim();
  if(!text||!pronWords(text).length){toast('اكتب جملة فرنساوي الأول');return}
  if(!freeReady){$('#freeTextBtn').disabled=true;await freeLoadUI();
   $('#freeTextBtn').disabled=false;
   if(!freeReady)return} /* round-18: no fake 0% from an empty dict */
  const sc=freeScore(text);
  _lastPronResult.free='<p class="feedback">فحص كلمات مكتوبة، مش تقييم نطق.</p>'
   +freeResultHTML(sc,text,1,true);
  $('#freeOut').innerHTML=_lastPronResult.free};
 $('#freeBtn').onclick=()=>{if(!freeReady){freeLoadUI().then(()=>{if(freeReady)toast('القاموس جاهز — دوس «اتكلم دلوقتي»')});return}cancelSr();_lastPronResult.free='';sr=pronRecognize($('#freeBtn'),$('#freeOut'),null,best=>{
  const sc=freeScore(best.said);
  pronSaveScore(sc.pct);
  _lastPronResult.free=freeResultHTML(sc,best.said,best.conf);
  $('#freeOut').innerHTML=_lastPronResult.free;
  if(sc.pct>=75)addPronXP(10,'لنطق حر واضح '+sc.pct+'%');
  else if(sc.pct>=50)addPronXP(5,'لتدريب النطق الحر')},said=>freeScore(said).pct)}}

/* Stage 30: phonetics / liaison / spelling mini-course (prompt gap) */
const SOUNDS=[
 ['الأصوات الصعبة على العرب','u /y/ غير ou /u/، وé غير è، والأصوات الأنفية an/en/on/in.',[
  ['Tu as vu la rue ?','شفت الشارع؟ (u ضيقة)'],['Tout est sous la table.','كل حاجة تحت الترابيزة. (ou)'],
  ['Le café est fermé.','الكافيه مقفول. (é)'],['Mon père est très fier.','أبويا فخور جدًا. (è)'],
  ['Enfant, vent, temps','طفل، هوا، وقت — صوت أنفي an/en'],['Bon, nom, pont','كويس، اسم، كوبري — صوت أنفي on'],
  ['Vin, pain, matin','نبيذ، عيش، صباح — صوت أنفي in'],['Je veux du pain et du vin.','عايز عيش ونبيذ.']]],
 ['الربط Liaison','آخر حرف صامت بيتنطق لما الكلمة اللي بعدها تبدأ بصوت متحرك، في حالات معروفة: les/nous/vous + كلمة، والصفة قبل الاسم.',[
  ['Les amis arrivent.','الأصحاب جايين. (les‿amis)'],['Nous avons un examen.','عندنا امتحان. (nous‿avons)'],
  ['Vous êtes en retard.','إنتو متأخرين. (vous‿êtes)'],['Un petit enfant joue.','طفل صغير بيلعب. (petit‿enfant)'],
  ['Ils ont deux enfants.','عندهم طفلين. (deux‿enfants)'],['Mon ami habite ici.','صاحبي ساكن هنا. (mon‿ami)']]],
 ['الحروف الصامتة والإملاء','آخر حرف غالبًا صامت، وتركيبات ثابتة: eau صوت o مفتوح، ou صوت u مضموم، oi=«وا»، gn=«ني»، ill غالبًا «ي»، ch=«ش»، qu=«ك».',[
  ['Le petit chat est trop gros.','القط الصغير تخين قوي.'],['Beaucoup de gens parlent français.','ناس كتير بتتكلم فرنساوي.'],
  ['La fille travaille à la montagne.','البنت بتشتغل في الجبل.'],['Pourquoi tu pars ce soir ?','ليه مسافر الليلة؟'],
  ['Qui cherche trouve.','اللي يدور يلاقي.'],['Chaque chose a son temps.','كل حاجة ليها وقتها.']]],
 ['النبر والإيقاع','النبر في الفرنساوي على آخر مقطع منطوق من المجموعة، والجملة بتتقال كمجموعات معنى مش كلمة كلمة.',[
  ['Je vais à la maison demain matin.','هروح البيت بكره الصبح.'],['Elle parle français très bien.','هي بتتكلم فرنساوي كويس جدًا.'],
  ['Nous étudions ensemble tous les jours.','بندرس مع بعض كل يوم.'],['C\'est une très bonne idée.','دي فكرة كويسة جدًا.']]]];
function viewSounds(){main.innerHTML=`<h2 class="title">${icon('headphones','section-icon')} الأصوات والربط والإملاء</h2>
 <p class="muted">الأساس الصوتي اللي بيخلي نطقك مفهوم وسمعك يلقط الكلام بسرعته الطبيعية. اسمع كل مثال بصوته المولّد، وببطء، وكرر بصوت عالي.</p>
 ${SOUNDS.map(sec=>`<section class="block"><h3 class="title">${icon('volume','section-icon')} ${sec[0]}</h3>
 <p class="muted">${sec[1]}</p><ul class="extra-list">${sec[2].map(x=>`<li class="extra-phrase"><div>
 <span class="fr" lang="fr"><strong>${esc(x[0])}</strong></span><br><span class="muted">${esc(x[1])}</span></div>
 ${speakBtn(x[0],'',x[0])}</li>`).join('')}</ul></section>`).join('')}
 <p><a class="btn gold" href="#/pronunciation">درّب نطقك دلوقتي</a> <a class="btn ghost" href="#/lesson/A1/1">ارجع لأول درس</a></p>`}
/* Stage 63: clean profile (ready pattern: avatar, name+badge,
   stats row, edit sheet) + photo edit + verification requests.
   Public view (#/u/uid) shows name + photo + badge ONLY; email is
   owner-private and never written to the public document. */
const DEV_CROWN=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 8.5 7.2 12 12 5l4.8 7L21 8.5 19.4 18H4.6L3 8.5Zm1.8 11h14.4v2H4.8v-2Z"/></svg>`;
function devPillHTML(){return `<span class="dev-pill" title="مطوّر MF" aria-label="مطوّر MF">${DEV_CROWN}<span>المطوّر</span></span>`}
/* Admin moderation queues: show the full record the decision needs
   (dates, uids, links), not just a name. Missing/invalid dates show
   as — instead of pretending the request arrived now. */
const adminDate=v=>{const t=typeof v==='number'?v
  :(v&&typeof v.toDate==='function'?v.toDate().getTime():Date.parse(v));
 return Number.isFinite(t)&&t>0?new Date(t).toLocaleString('ar-EG'):'—'};
const adminProfileLink=(uid,label)=>uid
 ?`<a href="#/u/${esc(uid)}">${esc(label||uid)}</a>`:'—';
const adminMetaStyle='flex:1;min-width:min(16rem,100%);overflow-wrap:anywhere';
function profileAvatarHTML(photo,name,cls){
 /* only our own data: photos or Google-hosted ones render — a
    public doc must not turn viewers into tracking-pixel loads */
 const ok=typeof photo==='string'&&(/^(data:image\/(jpeg|png|webp|gif);base64,)/.test(photo)
  ||/^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//.test(photo));
 return ok?`<img class="${cls}" src="${esc(photo)}" alt="" referrerpolicy="no-referrer">`
  :`<span class="${cls} profile-ava-empty" aria-hidden="true">${esc([...(name||'؟').trim()][0]||'؟')}</span>`}
/* Round-14: wait for a returning session without re-routing in a
   loop (boot() can resolve before onAuthStateChanged fires, and the
   old race+router() spun viewProfile/viewMessages until it did). */
function waitForAuth(A,hashPrefix){
 if(!A||!signedFlag())return;
 const token=++_authWaitToken;
 let tries=0,downShown=!authWaiting();
 const iv=setInterval(()=>{
  if(token!==_authWaitToken||!location.hash.startsWith(hashPrefix)){clearInterval(iv);return}
  if(A.user()||!signedFlag()){clearInterval(iv);router();return}
  if(++tries>120){clearInterval(iv);return}
  if(!downShown&&!authWaiting()){downShown=true;router()}},250);
 A.ready().catch(()=>{})}
function viewProfile(){
 const A=window.MF_AUTH,u=A&&A.user();
 if(!u){
  const waiting=beginAuthWait('#/profile');
  main.innerHTML=`<h2 class="title">${icon('users','section-icon')} الملف الشخصي</h2>
  <div class="card profile-card profile-empty">
   <span class="profile-ava profile-ava-empty" aria-hidden="true">${icon('users')}</span>
   <p role="status">${waiting?(siteLang==='en'?'Opening your account…':'بنفتح حسابك… ثواني ويظهر.'):signedFlag()?AUTH_DOWN+'حاول عند رجوع النت.':'سجّل دخولك بحساب Google عشان تعدّل ملفك الشخصي وتقدمك يتحفظ ويكمل معاك على أي جهاز.'}</p>
   ${waiting?'':'<p><button type="button" class="btn gold" id="profileLogin">تسجيل الدخول</button></p>'}
  </div>`;
  const b=$('#profileLogin');if(b)b.onclick=()=>A&&A.open();
  waitForAuth(A,'#/profile');return}
 const dev=A.isDev(u),verified=A.isVerified(u),done=Object.keys(state.done).length;
 const photo=A.photo();
 const pd=A.profileData&&A.profileData();
 /* public name/bio are authoritative once loaded — the Auth
    displayName and the mf.bio cache can both be stale from another
    device, and a deliberately cleared bio ('') must not fall back
    to the stale cache and resurrect on the next save */
 const profileName=(pd&&pd.name)||u.displayName||'';
 const bio=pd?(pd.bio||''):(()=>{try{return localStorage.getItem('mf.bio')||''}catch(e){return ''}})();
 const vstat=A.verifyStatus();
 main.innerHTML=`<div class="tt-profile">
  <div class="tt-head">
   <label class="tt-ava-wrap" title="غيّر صورتك">
    ${profileAvatarHTML(photo,profileName,'tt-ava')}
    <span class="tt-ava-edit" aria-hidden="true">${icon('pen')}</span>
    <input type="file" id="profilePhoto" accept="image/*" aria-label="غيّر صورتك" style="position:absolute;inset:0;opacity:0;cursor:pointer">
   </label>
   <h1 class="tt-name">${esc(profileName||'طالب MF')}${verified?' <span class="verified-badge" role="img" aria-label="حساب موثّق"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#1d9bf0" d="M12 1.7l2.5 2 3.1-.5 1 3 3 1-.5 3.1 2 2.5-2 2.5.5 3.1-3 1-1 3-3.1-.5-2.5 2-2.5-2-3.1.5-1-3-3-1 .5-3.1-2-2.5 2-2.5-.5-3.1 3-1 1-3 3.1.5z"/><path fill="#fff" d="m10.6 15.6-3-3 1.4-1.4 1.6 1.6 4.4-4.4 1.4 1.4z"/></svg></span>':''}</h1>
   ${dev?`<p class="dev-pill-row">${devPillHTML()}</p>`:''}
   ${bio?`<div class="profile-bio-card"><p class="tt-bio">${esc(bio)}</p></div>`:''}
   <div class="tt-stats" aria-label="ملخص تقدمك">
    <div><strong>${done}</strong><small>وحدة</small></div>
    <div><strong>${state.xp}</strong><small>نقطة</small></div>
    <div><strong>${currentStreak()}</strong><small>يوم متتالي</small></div>
   </div>
  </div>
  ${profileCertificatesHTML()}
  <section class="card tt-edit"><h3 class="title">${icon('message','section-icon')} محادثاتي مع خريجو MF</h3>
   <p class="muted">طلبات المحادثة والفيديو والمحادثات الموافق عليها كلها هنا. مافيش رسالة أو مكالمة بتبدأ إلا بموافقة الخريج.</p>
   <p><a class="btn gold" href="#/messages">افتح محادثاتي</a></p></section>
  ${graduateOptInHTML(verified)}
  <section class="card tt-edit">
   <h3 class="title">تعديل الملف الشخصي</h3>
   <form class="profile-form" id="profileForm">
    <label for="profileName">الاسم اللي يظهر للناس</label>
    <div class="profile-edit-row">
     <input id="profileName" type="text" maxlength="60" autocomplete="name" value="${esc(profileName)}">
    </div>
    <div class="bio-editor">
     <div class="bio-editor-head"><label for="profileBio">نبذة عنك (بايو)</label><span class="bio-count" id="bioCount" aria-live="polite">${bio.length}/300</span></div>
     <textarea id="profileBio" rows="3" maxlength="300" placeholder="اكتب حاجة عن نفسك تظهر في ملفك…">${esc(bio)}</textarea>
    </div>
    <p class="profile-save-row"><button type="submit" class="btn gold" id="profileSave">حفظ الملف الشخصي</button></p>
   </form>
   ${verified?'':`<div class="tt-verify">
     ${vstat==='pending'?'<p class="tt-verify-status">طلب التوثيق بتاعك قيد المراجعة.</p>'
      :vstat==='approved'?'<p class="tt-verify-status">طلب التوثيق اتوافق عليه.</p><button type="button" class="btn gold" id="requestVerify">إكمال التوثيق</button>'
      :'<button type="button" class="btn gold" id="requestVerify">طلب توثيق</button>'}
    </div>`}
   ${dev?'<div id="adminReports"><h3 class="title">بلاغات المحادثات</h3><p class="muted">بنحمّل البلاغات…</p></div><div id="adminVerify"><h3 class="title">طلبات التوثيق</h3><p class="muted">بنحمّل الطلبات…</p></div><div id="adminGrads"><h3 class="title">طلبات خريجو MF</h3><p class="muted">بنحمّل الطلبات…</p></div>':''}
   <p class="profile-actions"><button type="button" class="btn ghost profile-signout" id="profileSignOut">تسجيل الخروج</button></p>
  </section>
  ${dev?`<section class="card tt-edit dev-links-card" aria-label="روابط المطوّر">${devSocialsHTML()}</section>`:''}
  ${dev?'':`<section class="card tt-edit danger-zone">
   <h3 class="title">حذف الحساب</h3>
   <p class="muted">حذف حسابك نهائي ومش بيتراجع: هيتمسح ملفك العام وتقدمك المتزامن وظهورك في «خريجو MF» وطلب التوثيق، وتقدمك المحفوظ على الجهاز ده. الرسائل اللي بعتها قبل كده هتفضل ظاهرة عند الطرف التاني — دي نسخته ومش بتتمسح بحذف حسابك. لو عايز تحتفظ بتقدمك، صدّره الأول من <a href="#/dashboard">لوحة التقدم</a>.</p>
   <p class="profile-actions"><button type="button" class="btn ghost danger" id="deleteAccount">حذف حسابي نهائيًا</button></p>
  </section>`}
 </div>`;
 const form=$('#profileForm');
 const bioBox=$('#profileBio'),bioCount=$('#bioCount');
 if(bioBox&&bioCount)bioBox.addEventListener('input',()=>{bioCount.textContent=bioBox.value.length+'/300'});
 if(form)form.onsubmit=e=>{e.preventDefault();
  const input=$('#profileName'),btn=$('#profileSave'),name=input.value.trim();
  if(!name){toast('اكتب اسمك الأول');input.focus();return}
  btn.disabled=true;btn.textContent='بيحفظ…';
  const bioInput=$('#profileBio');
  (A.updateProfileFields?A.updateProfileFields(name,pd&&bioInput?bioInput.value:undefined):A.updateName(name))
   .then(r=>{toast(r==='queued'?'اتحفظ على الجهاز وهيتزامن لما النت يرجع':'ملفك الشخصي اتحفظ');if(location.hash==='#/profile')router()})
   .catch(()=>{btn.disabled=false;btn.textContent='حفظ الملف الشخصي';toast('الملف ما اتحفظش، جرب تاني')})};
 const photoInput=$('#profilePhoto');
 if(photoInput)photoInput.onchange=()=>{
  const file=photoInput.files&&photoInput.files[0];if(!file)return;
  if(file.size>15*1024*1024){toast('الصورة كبيرة أوي — اختار صورة أصغر من 15 ميجا');return}
  toast('بنجهّز صورتك…');
  const draw=src=>{const size=192,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
   const ctx=canvas.getContext('2d'),side=Math.min(src.width,src.height);
   ctx.drawImage(src,(src.width-side)/2,(src.height-side)/2,side,side,0,0,size,size);
   A.updatePhoto(canvas.toDataURL('image/jpeg',.8))
    .then(()=>{if(location.hash==='#/profile')router()})
    .catch(()=>toast('الصورة ما اتحفظتش، جرب صورة تانية'))};
  if(window.createImageBitmap)createImageBitmap(file,{resizeWidth:512,resizeQuality:'medium'})
   .then(draw).catch(()=>toast('الصورة دي ما اتفتحتش، جرب غيرها'));
  else{const img=new Image(),url=URL.createObjectURL(file);
   img.onload=()=>{URL.revokeObjectURL(url);draw(img)};
   img.onerror=()=>{URL.revokeObjectURL(url);toast('الصورة دي ما اتفتحتش، جرب غيرها')};
   img.src=url}};
 const rv=$('#requestVerify');
 if(rv)rv.onclick=()=>{const old=rv.textContent;rv.disabled=true;rv.textContent='بيتبعت…';
  A.requestVerification().then(()=>{if(location.hash==='#/profile')router()})
   .catch(()=>{rv.disabled=false;rv.textContent=old;toast('الطلب ما اتبعتش، جرب تاني')})};
 /* re-check on every profile visit while unverified: an approval
    that landed mid-session used to stay "قيد المراجعة" until a
    full reload. Re-render only when something actually changed. */
 if(!verified&&A.refreshVerify)
  A.refreshVerify().then(st=>{if(location.hash==='#/profile'
    &&(st!==vstat||A.isVerified(u)))router()}).catch(()=>{});
 if(dev&&A.listVerifyRequests){
  A.listVerifyRequests().then(list=>{
   const box=$('#adminVerify');if(!box)return;
   box.innerHTML='<h3 class="title">طلبات التوثيق</h3>'+(list.length?list.map(r=>
    `<div class="tt-request">${profileAvatarHTML(r.photo,r.name,'tt-request-ava')}
     <span style="${adminMetaStyle}"><strong>${esc(r.name||'طالب MF')}</strong><br>
      <small>تاريخ الطلب: ${adminDate(r.createdAt)}<br>
      UID: <bdi dir="ltr">${adminProfileLink(r.uid)}</bdi></small></span>
     <span class="tt-request-actions">
      <button type="button" class="btn gold tt-approve" data-uid="${esc(r.uid)}">وافق ووثّق</button>
      <button type="button" class="btn ghost tt-reject" data-uid="${esc(r.uid)}" data-name="${esc(r.name||'طالب MF')}">إلغاء الطلب</button>
     </span></div>`).join('')
    :'<p class="muted">مافيش طلبات توثيق مستنية.</p>');
   box.querySelectorAll('.tt-approve').forEach(btn=>btn.onclick=()=>{
    btn.disabled=true;btn.textContent='بيوثّق…';
    A.approveVerification(btn.dataset.uid).then(()=>router())
     .catch(()=>{btn.disabled=false;btn.textContent='وافق ووثّق';toast('التوثيق ما تمش، جرب تاني')})});
   box.querySelectorAll('.tt-reject').forEach(btn=>btn.onclick=()=>{
    if(!confirm(siteLang==='en'?'Cancel the verification request from “'+btn.dataset.name+'”? It will be removed from the list and they can send a new request later.':'تلغي طلب توثيق «'+btn.dataset.name+'»؟ هيتشال من القائمة ويقدر يبعت طلب جديد بعدين.'))return;
    btn.disabled=true;btn.textContent='بيتلغي…';
    A.rejectVerification(btn.dataset.uid).then(()=>router())
     .catch(()=>{btn.disabled=false;btn.textContent='إلغاء الطلب';toast('الطلب ما اتلغاش، جرب تاني')})});
  }).catch(()=>{const box=$('#adminVerify');
   if(box)box.innerHTML='<h3 class="title">طلبات التوثيق</h3><p class="muted">الطلبات ما اتحمّلتش. اتأكد إن قواعد Firestore الجديدة منشورة.</p>'})}
 if(dev&&A.listGraduateRequests){
  A.listGraduateRequests().then(list=>{
   const box=$('#adminGrads');if(!box)return;
   const contactHTML=c=>{c=String(c||'').trim();if(!c)return 'من غير رابط تواصل';
    /* only the https hosts publishGraduate accepts become links */
    return /^https:\/\/(wa\.me|api\.whatsapp\.com|www\.instagram\.com|instagram\.com|t\.me|www\.tiktok\.com)\//.test(c)
     ?`<a href="${esc(c)}" target="_blank" rel="noopener"><bdi dir="ltr">${esc(c)}</bdi></a>`
     :`<bdi dir="ltr">${esc(c)}</bdi>`};
   box.innerHTML='<h3 class="title">طلبات خريجو MF</h3>'+(list.length?list.map(r=>
    `<div class="tt-request">${profileAvatarHTML(r.photo,r.name,'tt-request-ava')}
     <span style="${adminMetaStyle}"><strong>${esc(r.name)}</strong><br>
      <small>${esc(r.level)} · ${r.pct}٪ · UID: <bdi dir="ltr">${adminProfileLink(r.uid)}</bdi>${r.updatedAt?' · '+adminDate(r.updatedAt):''}<br>
      النبذة: ${esc(r.bio||'من غير نبذة')}<br>
      التواصل: ${contactHTML(r.contact)}<br>
      يقبل محادثة: ${r.acceptChat===false?'لا':'أيوه'} · يقبل فيديو: ${r.acceptVideo===false?'لا':'أيوه'}${r.tip?'<br>نصيحة للطلاب: '+esc(r.tip):''}<br>
      <strong>تنبيه:</strong> المستوى والنسبة جايين من جهاز المستخدم ومش متوثقين من الخادم — راجع ملفه بنفسك قبل الموافقة.</small>
      <label class="grad-consent"><input type="checkbox" class="tt-reviewed" data-uid="${esc(r.uid)}"> راجعت ملفه بنفسي واتأكدت قبل الموافقة</label></span>
     <span class="tt-request-actions">
      <button type="button" class="btn gold tt-approve" data-uid="${esc(r.uid)}" disabled title="علّم على مراجعة الملف الأول">وافق كمرشد</button>
      <button type="button" class="btn ghost tt-reject" data-uid="${esc(r.uid)}" data-name="${esc(r.name)}">إلغاء الطلب</button>
     </span></div>`).join('')
    :'<p class="muted">مافيش طلبات خريجين مستنية.</p>');
   box.querySelectorAll('.tt-reviewed').forEach(cb=>cb.onchange=()=>{
    const btn=box.querySelector('.tt-approve[data-uid="'+cb.dataset.uid+'"]');
    if(btn)btn.disabled=!cb.checked});
   box.querySelectorAll('.tt-approve').forEach(btn=>btn.onclick=()=>{
    const cb=box.querySelector('.tt-reviewed[data-uid="'+btn.dataset.uid+'"]');
    if(!cb||!cb.checked){toast('راجع ملف الخريج بنفسك وعلّم على المراجعة الأول');return}
    btn.disabled=true;btn.textContent='بيتوافق…';
    A.approveGraduate(btn.dataset.uid).then(()=>router())
     .catch(()=>{btn.disabled=false;btn.textContent='وافق كمرشد';toast('الموافقة ما تمتش، جرب تاني')})});
   box.querySelectorAll('.tt-reject').forEach(btn=>btn.onclick=()=>{
    if(!confirm(siteLang==='en'?'Cancel the graduate request from “'+btn.dataset.name+'”?':'تلغي طلب خريج «'+btn.dataset.name+'»؟'))return;
    btn.disabled=true;btn.textContent='بيتلغي…';
    A.rejectGraduate(btn.dataset.uid).then(()=>router())
     .catch(()=>{btn.disabled=false;btn.textContent='إلغاء الطلب';toast('الطلب ما اتلغاش، جرب تاني')})});
  }).catch(()=>{const box=$('#adminGrads');
   if(box)box.innerHTML='<h3 class="title">طلبات خريجو MF</h3><p class="muted">الطلبات ما اتحمّلتش. اتأكد إن قواعد Firestore الجديدة منشورة.</p>'})}
 if(dev&&A.listReports){
  A.listReports().then(list=>{
   const box=$('#adminReports');if(!box)return;
   const reasons={spam:'سبام',harassment:'مضايقة',inappropriate:'محتوى غير لائق',scam:'احتيال',other:'سبب آخر'};
   box.innerHTML='<h3 class="title">بلاغات المحادثات</h3>'+(list.length?list.map(r=>
    `<div class="tt-request"><span style="${adminMetaStyle}"><strong>${esc(reasons[r.reason]||r.reason)}</strong><br>
      <small>${esc(r.details||'من غير تفاصيل')} · ${adminDate(r.createdAt)}<br>
      المُبلِّغ: <bdi dir="ltr">${adminProfileLink(r.reporterUid)}</bdi><br>
      المُبلَّغ عنه: <bdi dir="ltr">${adminProfileLink(r.reportedUid)}</bdi><br>
      رقم الطلب (requestId): <bdi dir="ltr">${r.requestId?`<a href="#/messages/${esc(r.requestId)}">${esc(r.requestId)}</a>`:'—'}</bdi> · افتحه عشان تراجع المحادثة قبل ما تقفل البلاغ</small></span>
     <span class="tt-request-actions"><button type="button" class="btn gold tt-resolve" data-id="${esc(r.id)}">تمت المراجعة</button></span></div>`).join('')
    :'<p class="muted">مافيش بلاغات مستنية.</p>');
   box.querySelectorAll('.tt-resolve').forEach(btn=>btn.onclick=()=>{
    btn.disabled=true;A.resolveReport(btn.dataset.id).then(()=>router())
     .catch(()=>{btn.disabled=false;toast('البلاغ ما اتقفلش، جرب تاني')})});
  }).catch(()=>{const box=$('#adminReports');
   if(box)box.innerHTML='<h3 class="title">بلاغات المحادثات</h3><p class="muted">البلاغات ما اتحمّلتش. اتأكد إن قواعد Firestore الجديدة منشورة.</p>'})}
 const so=$('#profileSignOut');
 if(so)so.onclick=()=>{A.signOut();setTimeout(()=>{if(location.hash==='#/profile')router()},600)};
 const del=$('#deleteAccount');
 if(del)del.onclick=()=>{
  if(!A.deleteAccount){toast('حذف الحساب بيتم تجهيزه دلوقتي، جرب كمان شوية');return}
  const enDel=siteLang==='en';
  if(!confirm(enDel?'Delete your account permanently? Your progress and profile will be erased and cannot be restored.':'متأكد إنك عايز تحذف حسابك نهائيًا؟ تقدمك وملفك هيتمسحوا ومش هيترجعوا.'))return;
  if(prompt(enDel?'Type DELETE to confirm:':'اكتب كلمة «حذف» للتأكيد النهائي:')!==(enDel?'DELETE':'حذف')){toast('اتلغى حذف الحساب');return}
  del.disabled=true;del.textContent='بنحذف حسابك… هيطلب منك تأكيد حساب Google';
  A.deleteAccount().then(()=>{location.hash='#/home';router()})
   .catch(e=>{del.disabled=false;del.textContent='حذف حسابي نهائيًا';
    toast(e&&e.partial
     ?'اتمسح جزء من بياناتك ولسه الحساب موجود — دوس «حذف حسابي نهائيًا» تاني عشان تكمّل الحذف'
     :e&&(e.code==='auth/popup-closed-by-user'||e.code==='auth/cancelled-popup-request')
     ?'اتلغى حذف الحساب'
     :e&&e.code==='permission-denied'
     ?'الحذف ما تمش — قواعد الحذف لسه ما اتنشرتش على الخادم، وحسابك زي ما هو'
     :e&&e.code==='offline'
     ?'الحذف محتاج نت — اتصل وحاول تاني'
     :e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment')
     ?'المتصفح منع نافذة Google — اسمح بالنوافذ المنبثقة وحاول تاني'
     :e&&e.code==='auth/network-request-failed'
     ?'النت قطع أثناء الحذف. جرب تاني'
     :e&&(e.code==='auth/user-mismatch'||e.code==='auth/requires-recent-login'||e.message==='user-mismatch')
     ?(siteLang==='en'?'Choose the same Google account to confirm deletion':'اختار نفس حساب Google عشان تأكد الحذف')
     :'الحذف ما تمش، وحسابك زي ما هو. جرب تاني')})};
 wireCertificate(main);wireGraduateOptIn(A,pd?bio:undefined);
}
function devSocialsHTML(){return `<div class="dev-socials" role="group" aria-label="روابط المطوّر">
  <a class="social-btn wa dev-social-btn" href="https://wa.me/201094328190" target="_blank" rel="noopener" aria-label="واتساب محمود عصام" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3a.5.5 0 0 0 0-.5L9.5 8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a11.6 11.6 0 0 0 4.5 4c1.7.8 2.4.9 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z"/></svg></a>
  <a class="social-btn ig dev-social-btn" href="https://www.instagram.com/mahmoud_esaam4" target="_blank" rel="noopener" aria-label="إنستجرام محمود عصام" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/></svg></a>
  <a class="social-btn tt dev-social-btn" href="https://www.tiktok.com/@mahmoud.esaam80" target="_blank" rel="noopener" aria-label="تيك توك محمود عصام" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.6 3c.4 2.2 1.8 3.7 4.1 3.9v3c-1.6 0-3-.5-4.1-1.4v6.6c0 3.9-2.6 6.4-6.2 6.4A6.1 6.1 0 0 1 4.2 15c0-3.6 2.9-6.3 6.6-6.1v3.2c-1.9-.4-3.4.8-3.4 2.8 0 1.7 1.3 3 3 3 1.9 0 3-1.3 3-3.7V3h3.2z"/></svg></a>
 </div>`}

/* Stage 138: certificates live in the profile; B2+ graduates may
   opt in (explicit consent) to the public «خريجو MF» section so
   newer students can ask them. Contact is only a link they choose
   to publish — the account email is never shown. */
function highestCert(minIdx=0){
 const certs=state.certificates||{};
 for(let i=LEVELS.length-1;i>=minIdx;i--)if(certs[LEVELS[i]])return{lv:LEVELS[i],...certs[LEVELS[i]]};
 return null}
function profileCertificatesHTML(){
 const certs=LEVELS.filter(lv=>(state.certificates||{})[lv]);
 if(!certs.length)return `<section class="card tt-edit"><h3 class="title">${icon('trophy','section-icon')} شهاداتك</h3>
  <p class="muted">لسه مافيش شهادة. انجح في امتحان نهاية أي مستوى (50% على الأقل ومن غير قسم تحت 20%) وشهادتك هتتحفظ هنا في ملفك تقدر تنزّلها أو تشاركها أي وقت.</p>
  <p><a class="btn ghost" href="#/levels">روح للمستويات</a></p></section>`;
 return `<section class="card tt-edit"><h3 class="title">${icon('trophy','section-icon')} شهاداتك (${certs.length})</h3>
  ${certs.map(lv=>certificateHTML(lv,state.certificates[lv].pct)).join('')}</section>`}
function graduateOptInHTML(verified){
 const top=highestCert(3); /* B2 index 3 */
 if(!top)return `<section class="card tt-edit"><h3 class="title">${icon('grad','section-icon')} خريجو MF</h3>
  <p class="muted">لما توصل لمستوى B2 أو أعلى وتنجح في امتحانه، هتقدر تظهر في قسم «خريجو MF» عشان الطلاب الجداد يسألوك ويستفيدوا من خبرتك.</p>
  <p><a class="btn ghost" href="#/graduates">شوف خريجو MF</a></p></section>`;
 return `<section class="card tt-edit" id="gradOptIn"><h3 class="title">${icon('grad','section-icon')} خريجو MF</h3>
  <p>أنت واصل لمستوى <strong dir="ltr">${top.lv}</strong> بنتيجة ${top.pct}٪. تقدر تطلب الظهور في قسم «خريجو MF» كمرشد للطلاب الجداد.</p>
  ${verified?'<p class="muted">حسابك موثّق. طلبك هيتراجع من الإدارة، وبعد الموافقة هتظهر بشارة «مرشد MF» ونصيحتك هتتثبت في كارتك.</p>':'<p class="muted"><strong>لازم حسابك يكون موثّق الأول</strong> عشان تطلب الظهور كخريج. اطلب التوثيق من تحت، وبعد ما يتوافق عليك ارجع هنا.</p>'}
  <p class="muted">اللي هيظهر بس: اسمك وصورتك ومستواك ونتيجتك ونبذتك، ورابط تواصل تختاره أنت لو حبيت. إيميل حسابك مش هيظهر أبدًا، وتقدر تشيل نفسك في أي وقت.</p>
  <label class="grad-contact-label" for="gradContact">رابط تواصل اختياري (واتساب أو إنستجرام أو تيليجرام أو تيك توك)</label>
  <input id="gradContact" class="cert-name grad-contact" type="url" dir="ltr" maxlength="200" placeholder="https://wa.me/2010..." autocomplete="url" ${verified?'':'disabled'}>
  <label class="grad-contact-label" for="gradTip">نصيحة مثبتة للطلاب الجداد (اختياري)</label>
  <textarea id="gradTip" class="grad-tip" rows="2" maxlength="300" placeholder="أهم نصيحة من تجربتك في تعلم الفرنساوي…" ${verified?'':'disabled'}></textarea>
  <label class="grad-consent"><input type="checkbox" id="gradAcceptChat" checked> أقبل طلبات محادثة جوه MF بعد موافقتي على كل طلب</label>
  <label class="grad-consent"><input type="checkbox" id="gradAcceptVideo" checked> أقبل طلبات مكالمة فيديو جوه MF بعد موافقتي على كل طلب</label>
  <label class="grad-consent"><input type="checkbox" id="gradConsent" ${verified?'':'disabled'}> موافق أظهر في قسم «خريجو MF» بالبيانات دي، وأقدر ألغي ظهوري أي وقت</label>
  <p class="cert-actions"><button type="button" class="btn gold" id="gradPublish" ${verified?'':'disabled'}>ابعت طلب الظهور للإدارة</button>
  <button type="button" class="btn ghost" id="gradUnpublish" hidden>شيلني من خريجو MF</button>
  <a class="btn ghost" href="#/graduates">شوف القسم</a></p>
  <p class="muted" id="gradStatus" role="status"></p></section>`}
function wireGraduateOptIn(A,bio){
 const box=$('#gradOptIn');if(!box||!A||!A.publishGraduate)return;
 const top=highestCert(3);if(!top)return;
 const pub=$('#gradPublish'),unpub=$('#gradUnpublish'),status=$('#gradStatus'),contact=$('#gradContact'),consent=$('#gradConsent'),tip=$('#gradTip'),acceptChat=$('#gradAcceptChat'),acceptVideo=$('#gradAcceptVideo');
 const showListed=g=>{if(!g)return;
  /* a slow myGraduate() must not overwrite what the user just typed */
  if(!contact.value)contact.value=g.contact||'';
  if(tip&&!tip.value)tip.value=g.tip||'';
  if(acceptChat&&!acceptChat.dataset.dirty)acceptChat.checked=g.acceptChat!==false;
  if(acceptVideo&&!acceptVideo.dataset.dirty)acceptVideo.checked=g.acceptVideo!==false;
  consent.checked=true;unpub.hidden=false;
  pub.textContent='حدّث طلبي';
  status.textContent=g.status==='approved'?'أنت ظاهر دلوقتي في «خريجو MF» كمرشد بمستوى '+g.level+'. أي تعديل هيحتاج موافقة الإدارة من جديد.'
   :'طلبك قيد مراجعة الإدارة. هتظهر في «خريجو MF» بعد الموافقة.'};
 [acceptChat,acceptVideo].forEach(x=>{if(x)x.addEventListener('change',()=>x.dataset.dirty='1')});
 if(A.myGraduate)A.myGraduate().then(showListed).catch(()=>{});
 pub.onclick=()=>{
  if(!consent.checked){toast('علّم على الموافقة الأول');consent.focus();return}
  /* round-27: accepting chat/video or publishing an external
     contact link is contact too — same 18+ declaration */
  if((!acceptChat||acceptChat.checked||!acceptVideo||acceptVideo.checked
      ||contact.value.trim())&&!ensureAgeConsent()){
   toast('قبول المحادثة أو الفيديو أو نشر رابط تواصل لمن عمره 18 سنة أو أكثر فقط');return}
  pub.disabled=true;const old=pub.textContent;pub.textContent='بيتنشر…';
  A.publishGraduate({level:top.lv,pct:top.pct,bio:bio,contact:contact.value.trim(),tip:tip?tip.value.trim():'',acceptChat:!acceptChat||acceptChat.checked,acceptVideo:!acceptVideo||acceptVideo.checked})
   .then(g=>{showListed(g)})
   .catch(e=>toast(e&&e.message==='not-verified'?'لازم حسابك يكون موثّق الأول':e&&e.message==='contact'?'رابط التواصل لازم يكون واتساب أو إنستجرام أو تيليجرام أو تيك توك ويبدأ بـ https':'ما اتنشرش، اتأكد إن قواعد Firestore الجديدة منشورة وجرب تاني'))
   .finally(()=>{pub.disabled=false;if(pub.textContent==='بيتنشر…')pub.textContent=old})};
 unpub.onclick=()=>{
  if(!confirm(siteLang==='en'?'Remove yourself from the MF Graduates section? Your details will be removed from the section immediately.':'تشيل نفسك من قسم «خريجو MF»؟ بياناتك هتتشال من القسم فورًا.'))return;
  unpub.disabled=true;
  A.unpublishGraduate().then(()=>{unpub.hidden=true;consent.checked=false;pub.textContent='ابعت طلب الظهور للإدارة';
   status.textContent='اتشلت من «خريجو MF». تقدر ترجع تظهر أي وقت بموافقتك.'})
   .catch(()=>toast('ما اتشالش، جرب تاني')).finally(()=>{unpub.disabled=false})};
}
/* Stage 140: graduate contact is request-first. Ready messaging
   pattern (inbox list + conversation pane + bubbles + composer),
   adapted to MF identity. Chat/video unlock only after the graduate
   approves; block/report live in every conversation. */
function contactOther(c,uid){
 const grad=c.graduateUid!==uid;
 return{name:grad?c.graduateName:c.requesterName,
  photo:grad?c.graduatePhoto:c.requesterPhoto,
  uid:grad?c.graduateUid:c.requesterUid,role:grad?'مرشد MF':'طالب MF'}}
function contactStatusAr(c,uid){
 if(c.status==='pending')return c.graduateUid===uid?'طلب جديد مستني موافقتك':'مستني موافقة الخريج';
 return{approved:c.type==='video'?'مكالمة فيديو موافق عليها':'محادثة مفتوحة',
  rejected:'الطلب اترفض',cancelled:'الطلب اتلغى',blocked:'محادثة محظورة',ended:'المحادثة انتهت'}[c.status]||c.status}
/* Round-15 unread: a conversation is unread when the other side's
   last message is newer than my read stamp; an incoming pending
   request counts too. Legacy contacts without stamps are read. */
function contactUnread(c,uid){
 if(c.status==='pending'&&c.graduateUid===uid)return true;
 /* Round-17: cap a (poisoned/legacy) future lastMessageAt — with a
    far-future stamp the read marker (now) could never catch up and
    the conversation stayed unread forever. Rules now bound it too. */
 return c.status==='approved'&&!!c.lastMessageBy&&c.lastMessageBy!==uid
  &&Math.min(c.lastMessageAt||0,Date.now()+300000)>((c.readBy||{})[uid]||0)}
/* Report fix (age safeguard): chat/video contact needs an explicit
   18+ only declaration (new key ageConsent18, so anyone who agreed
   under the old parental-consent wording is asked again). */
function ageConsentOK(){return store.get('ageConsent18',false)===true}
function ensureAgeConsent(){
 if(ageConsentOK())return true;
 const ok=confirm(siteLang==='en'?'Chat and video contact is only for people aged 18 or over.\n\nBy pressing OK you declare that you are 18 or over. If you are under 18, press Cancel and keep learning in the lessons.':'التواصل بالمحادثة أو الفيديو متاح فقط لمن عمره 18 سنة أو أكثر.\n\nبالضغط على «موافق» أنت بتقر إن عمرك 18 سنة أو أكثر. لو عمرك أقل من 18، اضغط «إلغاء» وكمّل تعلمك في الدروس عادي.');
 if(ok)store.set('ageConsent18',true);
 return ok}
function viewGraduates(){
 main.innerHTML=`<h2 class="title">${icon('grad','section-icon')} خريجو MF</h2>
 <p class="muted">مرشدون موثّقون بمستوى B2 أو أعلى على MF، راجعت الإدارة طلباتهم ووافقت على ظهورهم هنا. التواصل لمن عمره 18 سنة أو أكثر: ابعت طلب محادثة أو مكالمة فيديو، والخريج يوافق أو يرفض قبل ما أي تواصل يبدأ.</p>
 <p class="cert-actions"><a class="btn gold" href="#/messages">${icon('message')} محادثاتي وطلباتي</a></p>
 <section class="card contact-request" id="contactRequest" hidden aria-live="polite"></section>
 <div id="gradList" role="status"><p class="muted">بنحمّل الخريجين…</p></div>`;
 const A=window.MF_AUTH,box=()=>$('#gradList');
 const empty=(msg,failed)=>{const b=box();if(b&&location.hash==='#/graduates'){
  b.innerHTML=`<section class="empty-state"><span class="empty-icon">${icon('grad')}</span><h2 class="title">${failed?'الخريجين ما اتحمّلوش':'لسه مافيش خريجين ظاهرين'}</h2><p class="muted">${msg}</p><p>${failed?'<button type="button" class="btn gold" id="gradRetry">حاول تاني</button> ':''}<a class="btn ${failed?'ghost':'gold'}" href="#/levels">ابدأ مستواك</a></p></section>`;
  const rb=$('#gradRetry');if(rb)rb.onclick=()=>router()}};
 if(!A||!A.listGraduates){empty('القسم بيتم تجهيزه دلوقتي.');return}
 Promise.race([A.listGraduates(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),10000))])
  .then(list=>{
   if(location.hash!=='#/graduates')return;
   if(!list.length){empty('أول خريج موثّق يوصل B2 أو أعلى وتوافق الإدارة على ظهوره، هيبقى هنا. يمكن تكون أنت!');return}
   const me=A.user&&A.user();
   box().innerHTML=`<div class="grad-grid">${list.map(g=>`<article class="card grad-card">
     ${profileAvatarHTML(g.photo,g.name,'grad-ava')}
     <h3 class="grad-name">${esc(g.name)}</h3>
     <p class="grad-level"><span dir="ltr">${esc(g.level)}</span> · ${g.pct}٪</p>
     <p><span class="mentor-pill">${icon('grad')} مرشد MF</span></p>
     ${g.tip?`<blockquote class="grad-tip-box"><strong>نصيحة مثبتة:</strong> ${esc(g.tip)}</blockquote>`:''}
     ${g.bio?`<p class="muted grad-bio">${esc(g.bio)}</p>`:''}
     ${g.contact&&/^https:\/\/(wa\.me|api\.whatsapp\.com|www\.instagram\.com|instagram\.com|t\.me|www\.tiktok\.com)\//.test(g.contact)?`<p><a class="btn ghost grad-contact-link" href="${esc(g.contact)}" target="_blank" rel="noopener noreferrer">رابط تواصل الخريج</a></p>`:''}
     <p class="cert-actions"><a class="btn ghost" href="#/u/${esc(g.uid)}">ملفه</a>
     ${me&&me.uid===g.uid?'<span class="pill">ده أنت</span>':`
     <button type="button" class="btn gold grad-ask" data-type="chat" data-uid="${esc(g.uid)}" ${g.acceptChat===false?'disabled title="الخريج مش بيقبل محادثات دلوقتي"':''}>${icon('message')} اطلب محادثة</button>
     <button type="button" class="btn ghost grad-ask" data-type="video" data-uid="${esc(g.uid)}" ${g.acceptVideo===false?'disabled title="الخريج مش بيقبل مكالمات فيديو دلوقتي"':''}>${icon('video')} اطلب فيديو</button>`}</p>
    </article>`).join('')}</div>`;
   /* round-27: the external contact link must not bypass the 18+
      declaration that in-site chat/video require */
   box().querySelectorAll('.grad-contact-link').forEach(a=>a.onclick=e=>{
    if(!ensureAgeConsent()){e.preventDefault();
     toast('التواصل مع الخريجين لمن عمره 18 سنة أو أكثر فقط')}});
   box().querySelectorAll('.grad-ask').forEach(btn=>btn.onclick=()=>{
    const g=list.find(x=>x.uid===btn.dataset.uid);if(!g)return;
    const u=A.user&&A.user();
    if(!u){toast('سجّل دخولك الأول عشان تبعت طلب');A.open&&A.open();return}
    const panel=$('#contactRequest'),type=btn.dataset.type;
    panel.hidden=false;
    panel.innerHTML=`<h3 class="title">${icon(type==='video'?'video':'message','section-icon')} طلب ${type==='video'?'مكالمة فيديو':'محادثة'} مع ${esc(g.name)}</h3>
     <p class="muted">الطلب هيوصل للخريج، ومافيش ${type==='video'?'مكالمة':'رسائل'} هتبدأ إلا لو وافق. اكتب تعريف قصير وسؤالك.</p>
     <label class="grad-contact-label" for="contactIntro">رسالة التعريف</label>
     <textarea id="contactIntro" class="grad-tip" rows="3" maxlength="500" placeholder="أهلًا، أنا بتعلم فرنساوي وعايز أسألك عن…"></textarea>
     <label class="grad-consent"><input type="checkbox" id="contactAgeConsent" ${ageConsentOK()?'checked':''}> عمري 18 سنة أو أكثر</label>
     <p class="cert-actions"><button type="button" class="btn gold" id="contactSend">${icon('send')} ابعت الطلب</button>
     <button type="button" class="btn ghost" id="contactCancel">إلغاء</button></p>`;
    panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
    $('#contactCancel').onclick=()=>{panel.hidden=true;panel.innerHTML=''};
    $('#contactSend').onclick=async()=>{
     if(!$('#contactAgeConsent').checked){toast('المحادثة والفيديو لمن عمره 18 سنة أو أكثر فقط');$('#contactAgeConsent').focus();return}
     store.set('ageConsent18',true);
     const send=$('#contactSend');send.disabled=true;send.textContent='بيتبعت…';
     try{
      const existing=await new Promise((resolve,reject)=>{
       let done=false;const un=A.watchContacts(cs=>{if(done)return;done=true;un&&un();resolve(cs)},
        e=>{if(!done){done=true;un&&un();reject(e)}});
       setTimeout(()=>{if(!done){done=true;un&&un();reject(new Error('timeout'))}},5000)});
      const dup=existing.find(c=>c.graduateUid===g.uid&&c.type===type&&['pending','approved'].includes(c.status));
      if(dup){toast('عندك طلب أو محادثة مفتوحة مع الخريج ده');location.hash='#/messages/'+dup.id;return}
      const req=await A.requestContact(g,type,$('#contactIntro').value);
      location.hash='#/messages/'+req.id;
     }catch(e){send.disabled=false;send.textContent='ابعت الطلب';
      toast('الطلب ما اتبعتش. اتأكد إن قواعد Firestore الجديدة منشورة وجرب تاني')}};
   });
  })
  .catch(()=>empty('شكل الاتصال قطع. تقدمك ودروسك شغالين عادي، وحاول تاني لما النت يرجع.',true));
}

function viewMessages(selectedId){
 const A=window.MF_AUTH,u=A&&A.user();
 if(!u){
  const waiting=beginAuthWait('#/messages');
  main.innerHTML=`<h2 class="title">${icon('message','section-icon')} محادثاتي</h2>
  <div class="card profile-card profile-empty">
   <span class="profile-ava profile-ava-empty" aria-hidden="true">${icon('message')}</span>
   <p role="status">${waiting?(siteLang==='en'?'Opening your account…':'بنفتح حسابك… ثواني ويظهر.'):signedFlag()?AUTH_DOWN+'حاول لما الاتصال يرجع.':'سجّل دخولك عشان تشوف طلبات المحادثة والفيديو مع خريجو MF وترد عليها.'}</p>
   ${waiting?'':'<p><button type="button" class="btn gold" id="messagesLogin">تسجيل الدخول</button></p>'}</div>`;
  const b=$('#messagesLogin');if(b)b.onclick=()=>A&&A.open();
  waitForAuth(A,'#/messages');return}
 main.innerHTML=`<h2 class="title">${icon('message','section-icon')} محادثاتي</h2>
 <p class="muted">طلبات خريجو MF والمحادثات الموافق عليها. أي محادثة أو مكالمة بتبدأ بموافقة الخريج، وتقدر تحظر أو تبلّغ في أي وقت.</p>
 <div class="msg-shell${selectedId?' has-detail':''}">
  <aside class="msg-list card" aria-label="قائمة المحادثات">
   <div class="msg-list-head"><strong id="msgListHead">الطلبات والمحادثات</strong><a class="btn small ghost" href="#/graduates">خريجو MF</a></div>
   <div id="msgList" role="status"><p class="muted">بنحمّل…</p></div>
  </aside>
  <section class="msg-detail card" id="msgDetail" aria-label="المحادثة">
   <div class="msg-empty">${icon('message')}<p>${selectedId?'بنفتح المحادثة…':'اختار طلب أو محادثة من القائمة.'}</p></div>
  </section>
 </div>`;
 let contacts=[],selected=null,detailSig='',msgUnsub=null,signalUnsub=null,detailFor='',stageObs=null;
 let adminContact=null,adminFetchFor=''; /* round-27 report review */
 let pc=null,localStream=null,sessionId='',incoming=null,pendingIce=[],callState='idle',callGen=0;const endedSessions=new Set();
 /* Round-24 call fixes: answering never left 'calling', so the 45s
    ring timer killed CONNECTED outgoing calls; joining had no
    timeout; ICE arriving before its offer (clock skew/glare) was
    dropped; a second offer during a call rang forever. callGen
    invalidates stale async start/join attempts (glare, navigate). */
 const listEl=()=>$('#msgList'),detailEl=()=>$('#msgDetail');
 const fmtTime=t=>Number.isFinite(+t)&&+t>0?new Date(+t).toLocaleString(siteLang==='en'?'en-GB':'ar-EG',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'';
 function cleanupCall(sendEnd,targetId){
  callGen++;
  const tid=targetId||(selected&&selected.id);
  if(sendEnd&&tid&&sessionId&&A.sendSignal)
   A.sendSignal(tid,sessionId,'end',{}).catch(()=>{});
  if(localStream)localStream.getTracks().forEach(t=>t.stop());
  if(pc)pc.close();
  pc=null;localStream=null;sessionId='';incoming=null;pendingIce=[];callState='idle';
  const stage=$('#callStage');if(stage)stage.hidden=true;
  const inc=$('#incomingCall');if(inc)inc.hidden=true;
  const join=$('#callJoin');if(join){join.disabled=false;join.textContent='رد على المكالمة'}
  const start=$('#callStart');if(start){start.disabled=false;start.innerHTML=icon('video')+' ابدأ مكالمة فيديو'}
 }
 async function drainIce(sid){
  const mine=pendingIce.filter(x=>x.sid===sid);
  pendingIce=pendingIce.filter(x=>x.sid!==sid);
  for(const x of mine)await pc.addIceCandidate(new RTCIceCandidate(x.c)).catch(()=>{})}
 onRouteCleanup(()=>{cleanupCall(true);if(msgUnsub)msgUnsub();if(signalUnsub)signalUnsub()});
 function renderList(){
  const el=listEl();if(!el)return;
  if(!contacts.length){el.innerHTML=`<div class="msg-empty">${icon('users')}<p>لسه مافيش طلبات. شوف خريجو MF وابعت طلب محادثة أو فيديو.</p><a class="btn gold" href="#/graduates">شوف الخريجين</a></div>`;return}
  /* Round-15 order: requests waiting on me first, then unread, then
     the rest by last activity (watchContacts already sorts by it). */
  const rank=c=>(c.status==='pending'&&c.graduateUid===u.uid)?0
   :contactUnread(c,u.uid)?1:2;
  const ordered=[...contacts].sort((a,b)=>rank(a)-rank(b));
  const unreadN=contacts.filter(c=>contactUnread(c,u.uid)).length;
  const head=$('#msgListHead');
  if(head)head.textContent='الطلبات والمحادثات'+(unreadN?` (${unreadN} غير مقروءة)`:'');
  el.innerHTML=ordered.map(c=>{const o=contactOther(c,u.uid);
   const unread=contactUnread(c,u.uid);
   const preview=c.status==='approved'&&c.lastMessageText
    ?`<small class="msg-preview">${c.lastMessageBy===u.uid?'أنت: ':''}${esc(c.lastMessageText)}</small>`:'';
   return `<a class="msg-item${selected&&selected.id===c.id?' active':''}${unread?' unread':''}" href="#/messages/${esc(c.id)}" ${unread?'aria-label="'+esc(o.name)+' — غير مقروءة"':''}>
    ${profileAvatarHTML(o.photo,o.name,'msg-ava')}
    <span class="msg-item-main"><strong>${esc(o.name)}</strong>
    <small>${icon(c.type==='video'?'video':'message')} ${esc(contactStatusAr(c,u.uid))}${c.lastMessageAt?' · '+esc(fmtTime(c.lastMessageAt)):''}</small>${preview}</span>
    ${unread?'<span class="msg-dot" aria-hidden="true"></span>':''}
   </a>`}).join('');
 }
 async function setupPeer(gen){
  pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
  localStream.getTracks().forEach(t=>pc.addTrack(t,localStream));
  pc.ontrack=e=>{if(gen!==callGen)return;callState='connected';
   const v=$('#remoteVideo');if(v&&e.streams[0])v.srcObject=e.streams[0];
   const st=$('#callStatus');if(st)st.textContent='المكالمة شغالة'};
  pc.onicecandidate=e=>{if(e.candidate&&selected&&sessionId&&gen===callGen)
   A.sendSignal(selected.id,sessionId,'ice',e.candidate.toJSON()).catch(()=>{})};
  pc.onconnectionstatechange=()=>{
   const st=$('#callStatus');if(!st||!pc||gen!==callGen)return;
   if(pc.connectionState==='connected'){callState='connected';st.textContent='المكالمة شغالة'}
   else if(['failed','disconnected'].includes(pc.connectionState))
    st.textContent='الاتصال ضعف أو قطع — بعض شبكات الموبايل بتمنع مكالمات الفيديو المباشرة. جرّب واي فاي أو شبكة تانية، أو كمّلوا بالمحادثة الكتابية.'};
 }
 const mediaErr=e=>!e?'':e.name==='NotAllowedError'||e.name==='SecurityError'?'اسمح بالكاميرا والميكروفون وحاول تاني':e.name==='NotFoundError'||e.name==='OverconstrainedError'?'مفيش كاميرا أو ميكروفون على الجهاز ده':e.name==='NotReadableError'?'الكاميرا/الميكروفون مستخدم في تطبيق تاني — اقفله وحاول':'';
 async function getMedia(gen){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)
   throw new Error('المتصفح ده مش بيدعم مكالمات الفيديو');
  const stream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
  if(gen!==callGen||!location.hash.startsWith('#/messages')){
   stream.getTracks().forEach(t=>t.stop());throw new Error('left')}
  localStream=stream;
  const stage=$('#callStage');if(stage)stage.hidden=false;
  const lv=$('#localVideo');if(lv)lv.srcObject=localStream;
 }
 async function startCall(){
  if(!ensureAgeConsent()){toast('مكالمة الفيديو لمن عمره 18 سنة أو أكثر فقط');return}
  if(callState!=='idle')return;
  if(!selected||selected.status!=='approved'||selected.type!=='video')return;
  const btn=$('#callStart');if(btn){btn.disabled=true;btn.textContent='بنجهّز الكاميرا…'}
  const callFor=selected.id,gen=++callGen;
  try{
   sessionId='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
   callState='calling';await getMedia(gen);
   if(gen!==callGen||!selected||selected.id!==callFor)throw new Error('left');
   await setupPeer(gen);
   const offer=await pc.createOffer();await pc.setLocalDescription(offer);
   if(gen!==callGen)throw new Error('left');
   await A.sendSignal(selected.id,sessionId,'offer',offer);
   const st=$('#callStatus');if(st)st.textContent='بنرن على الطرف التاني… خليه يفتح المحادثة دي ويوافق على المكالمة.';
   const ringSession=sessionId;setTimeout(()=>{if(callState==='calling'&&sessionId===ringSession&&gen===callGen){
    cleanupCall(true);toast('مافيش رد على المكالمة')}},45000);
  }catch(e){if(gen!==callGen||(e&&e.message==='left'))return;
   cleanupCall(false);toast(mediaErr(e)||'المكالمة ما بدأتش — جرّب واي فاي أو شبكة تانية، أو المحادثة الكتابية')}
 }
 async function joinCall(){
  if(!ensureAgeConsent()){toast('مكالمة الفيديو لمن عمره 18 سنة أو أكثر فقط');return}
  if(callState!=='idle'&&callState!=='calling')return;
  if(!incoming||!selected)return;
  const btn=$('#callJoin');if(btn){btn.disabled=true;btn.textContent='بنوصل…'}
  const callFor=selected.id,gen=++callGen,offer=incoming;
  try{
   sessionId=offer.sessionId;callState='joining';
   await getMedia(gen);
   if(gen!==callGen||!selected||selected.id!==callFor)throw new Error('left');
   await setupPeer(gen);
   await pc.setRemoteDescription(new RTCSessionDescription(offer.payload));
   await drainIce(sessionId);
   const answer=await pc.createAnswer();await pc.setLocalDescription(answer);
   if(gen!==callGen)throw new Error('left');
   await A.sendSignal(selected.id,sessionId,'answer',answer);
   incoming=null;const b=$('#incomingCall');if(b)b.hidden=true;
   const st=$('#callStatus');if(st)st.textContent='بنوصل المكالمة…';
   const joinSession=sessionId;setTimeout(()=>{if(callState==='joining'&&sessionId===joinSession&&gen===callGen){
    cleanupCall(true);toast('المكالمة ما اتوصلتش — جرّب واي فاي أو شبكة تانية، أو المحادثة الكتابية')}},45000);
  }catch(e){if(gen!==callGen||(e&&e.message==='left'))return;
   const denied=mediaErr(e);cleanupCall(false);
    /* Permission denial happened before joining: restore the ringing
       offer so allowing camera/mic and tapping answer again works —
       cleanupCall used to discard it and the caller rang into void. */
    if(denied){incoming=offer;
     $('#incomingCall').hidden=false}
   toast(denied||'المكالمة ما اتوصلتش، جرب تاني')}
 }
 async function onSignal(sig){
  if(!selected||sig.createdAt<Date.now()-10*60*1000||sig.createdAt>Date.now()+5*60*1000)return; /* future-dated signal = phantom call on every visit */
  if(sig.kind==='offer'&&!endedSessions.has(sig.sessionId)&&sig.sessionId!==sessionId){
   if(callState==='calling'){
    if(u.uid<sig.senderUid){cleanupCall(false);incoming=sig;joinCall()}return}
   if(callState==='idle'){
    incoming=sig;const b=$('#incomingCall');if(b)b.hidden=false;
    const st=$('#callStatus');if(st)st.textContent='في مكالمة فيديو واردة.';return}
   /* busy in another call: decline at once instead of ringing out */
   endedSessions.add(sig.sessionId);
   A.sendSignal(selected.id,sig.sessionId,'end',{}).catch(()=>{});return}
  if(sig.kind==='answer'&&pc&&sig.sessionId===sessionId){
   await pc.setRemoteDescription(new RTCSessionDescription(sig.payload)).catch(()=>{});
   callState='connected'; /* peer accepted: ring timer must not kill it */
   await drainIce(sessionId);
  }else if(sig.kind==='ice'){
   if(endedSessions.has(sig.sessionId))return;
   if(pc&&pc.remoteDescription&&sig.sessionId===sessionId)
    await pc.addIceCandidate(new RTCIceCandidate(sig.payload)).catch(()=>{});
   else if(pendingIce.length<100)pendingIce.push({sid:sig.sessionId,c:sig.payload});
  }else if(sig.kind==='end'){
   endedSessions.add(sig.sessionId);
   pendingIce=pendingIce.filter(x=>x.sid!==sig.sessionId);
   if(incoming&&sig.sessionId===incoming.sessionId){incoming=null;const b=$('#incomingCall');if(b)b.hidden=true}
   if(sig.sessionId===sessionId){cleanupCall(false);toast('المكالمة انتهت')}
  }
 }
 function renderDetail(c){
  const el=detailEl();if(!el)return;
  /* round-18: a draft typed for one conversation must never appear
     (and be sendable) in another */
  const draft=c&&detailFor===c.id?($('#msgInput')||{}).value||'':'';detailFor=c?c.id:'';
  if(!c){el.innerHTML=`<div class="msg-empty">${icon('message')}<p>اختار طلب أو محادثة من القائمة.</p></div>`;return}
  const o=contactOther(c,u.uid),incomingReq=c.status==='pending'&&c.graduateUid===u.uid;
  /* round-27: admin opening a reported conversation they are not
     part of gets a read-only review — no composer/call/block/
     report-as-participant (rules deny those writes anyway, and
     the call box would open the camera before failing) */
  const readOnly=!(c.participants||[]).includes(u.uid);
  el.innerHTML=`
   <header class="msg-head">
    ${profileAvatarHTML(o.photo,o.name,'msg-ava')}
    <span class="msg-head-main"><strong>${readOnly?esc(c.requesterName||'طالب MF')+' ↔ '+esc(c.graduateName||'خريج MF'):esc(o.name)}</strong><small>${readOnly?'مراجعة إدارة · للقراءة فقط':esc(o.role)} · ${esc(contactStatusAr(c,u.uid))}</small></span>
    ${readOnly?'':`<span class="msg-head-actions">
     <button type="button" class="btn ghost msg-safety-btn msg-report-btn" id="msgReport">${icon('flag')} إبلاغ</button>
     <button type="button" class="btn ghost danger msg-safety-btn msg-block-btn" id="msgBlock">${icon('ban')} حظر</button>
    </span>`}
   </header>
   <form class="msg-report" id="reportForm" hidden>
    <label>سبب البلاغ <select id="reportReason">
     <option value="spam">سبام</option><option value="harassment">مضايقة</option>
     <option value="inappropriate">محتوى غير لائق</option><option value="scam">احتيال</option>
     <option value="other">سبب آخر</option></select></label>
    <textarea id="reportDetails" rows="2" maxlength="1000" aria-label="تفاصيل البلاغ (اختياري)" placeholder="تفاصيل تساعد الإدارة (اختياري)"></textarea>
    <p class="cert-actions"><button type="submit" class="btn gold">ابعت البلاغ للإدارة</button>
    <button type="button" class="btn ghost" id="reportCancel">إلغاء</button></p>
   </form>
   ${c.intro?`<div class="msg-intro"><strong>رسالة الطلب:</strong> ${esc(c.intro)}</div>`:''}
   ${incomingReq?`<div class="msg-decide">
     <p><strong>طلب ${c.type==='video'?'مكالمة فيديو':'محادثة'} جديد.</strong> لو وافقت هيتفتح التواصل جوه MF، ولو رفضت مش هيوصلك منه حاجة.</p>
     <p class="cert-actions"><button type="button" class="btn gold" id="contactApprove">أوافق</button>
     <button type="button" class="btn ghost" id="contactReject">أرفض الطلب</button></p></div>`:''}
   ${c.status==='pending'&&c.requesterUid===u.uid?`<div class="msg-decide"><p>طلبك مستني موافقة الخريج.</p>
     <p class="cert-actions"><button type="button" class="btn ghost" id="contactCancelReq">إلغاء الطلب</button></p></div>`:''}
   ${!readOnly&&c.status==='approved'&&c.type==='video'?`<section class="call-box">
     <div class="call-stage" id="callStage" hidden>
      <video id="remoteVideo" autoplay playsinline aria-label="فيديو الطرف التاني"></video>
      <video id="localVideo" autoplay muted playsinline aria-label="فيديوك"></video>
     </div>
     <p class="call-status" id="callStatus" role="status">مكالمة الفيديو موافق عليها. ابدأ لما تكون جاهز، والطرف التاني يوافق من نفس المحادثة. لو ما اتوصلتش على شبكة موبايل، جرّب واي فاي أو كمّلوا كتابة.</p>
     <div class="incoming-call" id="incomingCall" hidden>
      <strong>${icon('video')} مكالمة فيديو واردة</strong>
      <span><button type="button" class="btn gold" id="callJoin">رد على المكالمة</button>
      <button type="button" class="btn ghost" id="callDecline">مش دلوقتي</button></span>
     </div>
     <p class="cert-actions"><button type="button" class="btn gold" id="callStart">${icon('video')} ابدأ مكالمة فيديو</button>
     <button type="button" class="btn ghost" id="callMute" hidden>كتم الصوت</button>
     <button type="button" class="btn ghost" id="callCam" hidden>إيقاف الكاميرا</button>
     <button type="button" class="btn ghost danger" id="callEnd" hidden>إنهاء المكالمة</button></p>
    </section>`:''}
   <div class="msg-thread" id="msgThread" aria-live="polite">
    <p class="muted">${c.status!=='pending'||readOnly?'بنحمّل الرسائل…':'الرسائل هتتفتح بعد موافقة الخريج.'}</p>
   </div>
   ${!readOnly&&c.status==='approved'?`<form class="msg-composer" id="msgComposer">
     <textarea id="msgInput" rows="1" maxlength="1000" placeholder="اكتب رسالتك…" aria-label="رسالتك">${esc(draft)}</textarea>
     <button type="submit" class="btn gold" aria-label="ابعت">${icon('send')}</button>
    </form>`:''}`;
  const decide=(id,status)=>{const b=$(id);if(b)b.onclick=()=>{
   if(status==='approved'&&!ensureAgeConsent()){toast('الموافقة على التواصل لمن عمره 18 سنة أو أكثر فقط');return}
   b.disabled=true;A.decideContact(c.id,status).catch(()=>{b.disabled=false;
    toast('القرار ما اتحفظش. اتأكد إن قواعد Firestore الجديدة منشورة')})}};
  decide('#contactApprove','approved');decide('#contactReject','rejected');
  decide('#contactCancelReq','cancelled');
  const block=$('#msgBlock');
  if(block)block.onclick=()=>{
   if(!confirm(siteLang==='en'?'Block “'+o.name+'”? The chat will close and they will not be able to send you more requests.':'تحظر «'+o.name+'»؟ المحادثة هتتقفل ومش هيقدر يبعتلك طلبات تانية.'))return;
   cleanupCall(true);block.disabled=true;
   A.blockUser(o.uid,c.id).catch(()=>{block.disabled=false;toast('الحظر ما تمش، جرب تاني')})};
  const report=$('#msgReport'),form=$('#reportForm');
  if(report&&form)report.onclick=()=>{form.hidden=!form.hidden};
  const rc=$('#reportCancel');if(rc)rc.onclick=()=>{form.hidden=true};
  if(form)form.onsubmit=e=>{e.preventDefault();
   const sb=form.querySelector('[type=submit]');if(sb&&sb.disabled)return;
   if(sb)sb.disabled=true;
   A.reportUser(o.uid,c.id,$('#reportReason').value,$('#reportDetails').value)
    .then(()=>{form.hidden=true;form.reset()})
    .catch(()=>toast('البلاغ ما اتبعتش، جرب تاني'))
    .finally(()=>{if(sb)sb.disabled=false})};
  const composer=$('#msgComposer');
  if(composer){const input=$('#msgInput');
   if(input)input.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();composer.requestSubmit()}});
   composer.onsubmit=e=>{e.preventDefault();
    if(!ensureAgeConsent()){toast('إرسال الرسائل لمن عمره 18 سنة أو أكثر فقط');return}
    const text=input.value.trim();if(!text)return;
    input.value='';A.sendMessage(c.id,text).catch(()=>{
     if(!input.value)input.value=text; /* don't clobber a newer draft */
     toast('الرسالة ما اتبعتش، جرب تاني')})}}
  const start=$('#callStart');if(start)start.onclick=startCall;
  const join=$('#callJoin');if(join)join.onclick=joinCall;
  const decline=$('#callDecline');if(decline)decline.onclick=()=>{
   if(incoming&&selected&&A.sendSignal){endedSessions.add(incoming.sessionId);
    A.sendSignal(selected.id,incoming.sessionId,'end',{}).catch(()=>{})}
   incoming=null;$('#incomingCall').hidden=true;
   const st=$('#callStatus');if(st)st.textContent='رفضت المكالمة دي.'};
  const mute=$('#callMute'),cam=$('#callCam'),end=$('#callEnd');
  const showControls=()=>{[mute,cam,end].forEach(b=>{if(b)b.hidden=!localStream})};
  if(stageObs)clearInterval(stageObs); /* round-18: one observer, not one per render */
  stageObs=setInterval(()=>{showControls();if(!document.body.contains(el))clearInterval(stageObs)},800);
  onRouteCleanup(()=>clearInterval(stageObs));
  if(mute)mute.onclick=()=>{const t=localStream&&localStream.getAudioTracks()[0];
   if(t){t.enabled=!t.enabled;mute.textContent=t.enabled?'كتم الصوت':'تشغيل الصوت'}};
  if(cam)cam.onclick=()=>{const t=localStream&&localStream.getVideoTracks()[0];
   if(t){t.enabled=!t.enabled;cam.textContent=t.enabled?'إيقاف الكاميرا':'تشغيل الكاميرا'}};
  if(end)end.onclick=()=>cleanupCall(true);
  if(msgUnsub)msgUnsub();msgUnsub=null;
  if(signalUnsub)signalUnsub();signalUnsub=null;
  if(c.status!=='pending'||readOnly){
   msgUnsub=A.watchMessages(c.id,msgs=>{
    const thread=$('#msgThread');if(!thread||!selected||selected.id!==c.id)return;
    const nearBottom=thread.scrollHeight-thread.scrollTop-thread.clientHeight<140;
    thread.innerHTML=msgs.length?msgs.map(m=>
     `<div class="msg-bubble${m.senderUid===u.uid?' mine':''}"><p>${esc(m.text)}</p><small>${fmtTime(m.createdAt)}</small></div>`).join('')
     :`<p class="muted msg-none">${readOnly?'مافيش رسائل في المحادثة دي.':'لسه مافيش رسائل. ابدأ بسؤالك.'}</p>`;
    if(nearBottom||(msgs.length&&msgs[msgs.length-1].senderUid===u.uid))
     thread.scrollTop=thread.scrollHeight;
   },()=>{const thread=$('#msgThread');
    if(thread){thread.innerHTML='<p class="muted">الرسائل ما اتحمّلتش. اتأكد من النت وحاول تاني.</p><p><button type="button" class="btn gold" id="msgRetry">حاول تاني</button></p>';
     const rb=$('#msgRetry');if(rb)rb.onclick=()=>router()}});
   if(!readOnly&&c.type==='video')signalUnsub=A.watchSignals(c.id,onSignal,()=>{});
  }
 }
 const contactsUnsub=A.watchContacts(list=>{
  contacts=list;
  selected=selectedId?contacts.find(c=>c.id===selectedId)
    ||(adminContact&&adminContact.id===selectedId?adminContact:null)
   :contacts.find(c=>c.status==='pending'&&c.graduateUid===u.uid)||contacts[0]||null;
  /* round-27: admin report review — a reported conversation the
     admin is not part of never appears in watchContacts */
  if(selectedId&&!selected&&A.isDev(u)&&A.getContact&&adminFetchFor!==selectedId){
   adminFetchFor=selectedId;
   A.getContact(selectedId).then(c=>{
    if(location.hash!=='#/messages/'+selectedId)return;
    if(c){adminContact=c;selected=c;
     detailSig=c.id+'|'+c.status+'|'+c.type;renderDetail(c)}
    else{const el=detailEl();
     if(el)el.innerHTML=`<div class="msg-empty">${icon('message')}<p>المحادثة دي مش موجودة أو مش متاحة ليك.</p><a class="btn gold" href="#/messages">ارجع لمحادثاتي</a></div>`}
   }).catch(()=>{})}
  renderList();
  if(selected&&selected.status==='approved'&&contactUnread(selected,u.uid)
     &&(selected.participants||[]).includes(u.uid)
     &&A.markContactRead)A.markContactRead(selected.id);
  const sig=selected?selected.id+'|'+selected.status+'|'+selected.type
   :selectedId?'missing:'+selectedId:'none';
  if(sig!==detailSig){detailSig=sig;cleanupCall(true,detailFor||undefined);
   if(!selected&&selectedId){const el=detailEl();
    /* admin fetch above may still resolve into this pane */
    if(el&&!(A.isDev(u)&&A.getContact))el.innerHTML=`<div class="msg-empty">${icon('message')}<p>المحادثة دي مش موجودة أو مش متاحة ليك.</p><a class="btn gold" href="#/messages">ارجع لمحادثاتي</a></div>`}
   else renderDetail(selected)}
 },()=>{
  const el=listEl();if(el){el.innerHTML='<p class="muted">المحادثات ما اتحمّلتش. اتأكد من النت وحاول تاني.</p><p><button type="button" class="btn gold" id="msgListRetry">حاول تاني</button></p>';
   const rb=$('#msgListRetry');if(rb)rb.onclick=()=>router()}
 });
 onRouteCleanup(()=>contactsUnsub&&contactsUnsub());
}

/* Stage 151: full settings page (ready pattern: iOS/Material grouped
   settings list) — site settings ONLY, no main-menu items: site
   language, explanation language, theme, alert sounds; then the
   عن المطوّر section (whole card opens the developer profile),
   social logos and the English credit at the very bottom. */
function viewSettings(){
 const en=siteLang==='en',t=(ar,enT)=>en?enT:ar;
 /* dataset.theme swaps mid-animation: opening settings right after
    the header toggle showed the OLD theme as chosen (stale seg) */
 const dark=(_themeFx?_themeFx.target:document.documentElement.dataset.theme)==='dark';
 /* Ready pattern (iOS/Android grouped settings): the row shows only
    the chosen value with a small chevron; tapping it expands the
    other choice underneath. Nothing else is visible until then. */
 const seg=(attr,val,opts,label)=>{const cur=opts.find(o=>o[0]===val)||opts[0];
  return `<button type="button" class="settings-current" data-settings-toggle aria-expanded="false" aria-label="${label}: ${cur[1]}"><span class="settings-current-label">${cur[1]}</span><svg class="settings-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="settings-opts" role="group" hidden>${opts.map(o=>`<button type="button" ${attr}="${o[0]}" aria-pressed="${String(val===o[0])}" class="settings-opt${val===o[0]?' on':''}"><span>${o[1]}</span><span class="settings-opt-check" aria-hidden="true">${val===o[0]?icon('check'):''}</span></button>`).join('')}</div>`};
 main.innerHTML=`<section class="settings-page" ${en?'dir="ltr" lang="en"':''}>
  <h1 class="title settings-title"><span class="settings-title-icon">${icon('gear')}</span>${t('الإعدادات','Settings')}</h1>
  <div class="settings-group">
   <div class="settings-row" data-no-fusha><span class="settings-row-icon">${icon('globe')}</span>
    <div class="settings-row-text"><strong>${t('لغة الموقع','Site language')}</strong>
    <span>${t('الموقع والشرح كله','Site and explanations')}</span></div>
    ${seg('data-sitelang',siteLang,[['ar','العربية'],['en','English']],t('لغة الموقع','Site language'))}
   </div>
   <div class="settings-row"><span class="settings-row-icon">${icon('languages')}</span>
    <div class="settings-row-text"><strong>${t('لغة الشرح','Explanation language')}</strong>
    <span>${t('شرح الفرنساوي بالعربي','French explained in Arabic')}</span></div>
    ${seg('data-explain',explainMode,[['eg',t('عامية مصرية','Egyptian')],['fusha',t('فصحى','Fusha')]],t('لغة الشرح','Explanation language'))}
   </div>
   <div class="settings-row"><span class="settings-row-icon" data-settings-icon="theme">${icon(dark?'moon':'sun')}</span>
    <div class="settings-row-text"><strong>${t('المظهر','Appearance')}</strong>
    <span>${t('نهاري ولا ليلي','Light or dark')}</span></div>
    ${seg('data-theme-opt',dark?'dark':'light',[['light',t('نهاري','Light')],['dark',t('ليلي','Dark')]],t('المظهر','Appearance'))}
   </div>
   <div class="settings-row"><span class="settings-row-icon" data-settings-icon="sound">${icon(muted?'volx':'volume')}</span>
    <div class="settings-row-text"><strong>${t('أصوات التنبيه','Alert sounds')}</strong>
    <span>${t('صوت الصح والغلط','Right/wrong sounds')}</span></div>
    ${seg('data-sound-opt',muted?'off':'on',[['on',t('شغالة','On')],['off',t('مقفولة','Off')]],t('أصوات التنبيه','Alert sounds'))}
   </div>
  </div>
  <a class="settings-group settings-dev-row" id="settingsDev" href="#/developer" aria-label="${t('عن المطوّر — افتح ملف المطوّر','About the developer — open the developer profile')}">
   <span class="settings-row-text"><strong>${t('عن المطوّر','About the developer')}</strong></span>
   <span class="settings-dev-chev" aria-hidden="true">${en?'›':'‹'}</span>
  </a>
  <div class="settings-socials">${devSocialsHTML()}</div>
  <p class="settings-credit" lang="en" dir="ltr">Developed by <strong>Mahmoud Essam Salah</strong></p>
 </section>`;
 const renderDev=p=>{
  const box=$('#settingsDev');if(!box||location.hash!=='#/settings')return;
  const name=(p&&p.name)||'محمود عصام صلاح',photo=(p&&p.photo)||'',bio=(p&&p.bio)||'';
  box.innerHTML=`${profileAvatarHTML(photo,name,'settings-dev-ava')}
   <span class="settings-row-text"><strong>${t('عن المطوّر','About the developer')}</strong><span class="settings-dev-name">${esc(name)}</span></span>
   <span class="settings-dev-chev" aria-hidden="true">${en?'›':'‹'}</span>`};
 const loadDev=()=>{const A=window.MF_AUTH;
  if(!A||!A.developerProfile){renderDev(null);return}
  Promise.race([A.developerProfile(),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),8000))])
   .then(renderDev).catch(()=>renderDev(null))};
 if(window.MF_AUTH)loadDev();
 else{let tries=0;const iv=setInterval(()=>{if(location.hash!=='#/settings'){clearInterval(iv);return}
  if(window.MF_AUTH||++tries>30){clearInterval(iv);loadDev()}},100)}
}

function viewDeveloper(){
 const A=window.MF_AUTH;
 const socials=devSocialsHTML();
 const renderDev=p=>{
  if(location.hash!=='#/developer')return;
  const name=(p&&p.name)||'محمود عصام صلاح',photo=(p&&p.photo)||'',bio=(p&&p.bio)||'';
  main.innerHTML=`<div class="tt-profile"><div class="tt-head">
   <span class="tt-ava-wrap">${profileAvatarHTML(photo,name,'tt-ava')}<span class="dev-crown dev-crown-lg" role="img" aria-label="المطوّر">${DEV_CROWN}</span></span>
   <h1 class="tt-name">${esc(name)} <span class="verified-badge" role="img" aria-label="حساب موثّق"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#1d9bf0" d="M12 1.7l2.5 2 3.1-.5 1 3 3 1-.5 3.1 2 2.5-2 2.5.5 3.1-3 1-1 3-3.1-.5-2.5 2-2.5-2-3.1.5-1-3-3-1 .5-3.1-2-2.5 2-2.5-.5-3.1 3-1 1-3 3.1.5z"/><path fill="#fff" d="m10.6 15.6-3-3 1.4-1.4 1.6 1.6 4.4-4.4 1.4 1.4z"/></svg></span></h1>
   <p class="dev-pill-row">${devPillHTML()}</p>
   <div class="profile-bio-card profile-bio-card--dev"><p class="tt-bio">${esc(bio||(siteLang==='en'?'Developer of the MF French-learning website.':'مطوّر موقع MF لتعلم اللغة الفرنسية.'))}</p></div>
   ${socials}
  </div></div>`};
 main.innerHTML=`<div class="tt-profile"><div class="tt-head"><h2 class="title">عن المطوّر</h2><p class="muted" role="status">بنحمّل المعلومات…</p></div></div>`;
 if(!A||!A.developerProfile){renderDev(null);return}
 Promise.race([A.developerProfile(),
  new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),8000))])
  .then(renderDev).catch(()=>renderDev(null));
}
function viewPublicProfile(uid){
 main.innerHTML=`<div class="tt-profile">
  <div class="tt-head"><h2 class="title">ملف طالب</h2><p class="muted" role="status">بنحمّل الملف…</p></div></div>`;
 const A=window.MF_AUTH;
 const fail=()=>{if(location.hash==='#/u/'+uid)main.innerHTML='<div class="card"><h1 class="title">ملف طالب</h1><p>الملف ما اتحمّلش، جرب تاني.</p><p><a class="btn gold" href="#/home">ارجع للرئيسية</a></p></div>'};
 if(!A||!A.publicProfile){fail();return}
 /* Stage 83 QA: if Firebase is unreachable the promise can hang and
    leave "بنحمّل الملف…" forever — time out into the error state. */
 Promise.race([A.publicProfile(uid),
  new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),8000))]).then(p=>{
  if(location.hash!=='#/u/'+uid)return;
  if(!p){main.innerHTML='<div class="card"><h1 class="title">ملف طالب</h1><p>الملف ده مش موجود.</p><p><a class="btn gold" href="#/home">ارجع للرئيسية</a></p></div>';return}
  /* Public: name + photo + badge ONLY — no email, no progress. */
  main.innerHTML=`<div class="tt-profile">
   <div class="tt-head"><span class="tt-ava-wrap">${profileAvatarHTML(p.photo,p.name,'tt-ava')}${p.developer?`<span class="dev-crown dev-crown-lg" role="img" aria-label="المطوّر">${DEV_CROWN}</span>`:''}</span>
   <h1 class="tt-name">${esc(p.name)}${p.verified?' <span class="verified-badge" role="img" aria-label="حساب موثّق"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#1d9bf0" d="M12 1.7l2.5 2 3.1-.5 1 3 3 1-.5 3.1 2 2.5-2 2.5.5 3.1-3 1-1 3-3.1-.5-2.5 2-2.5-2-3.1.5-1-3-3-1 .5-3.1-2-2.5 2-2.5-.5-3.1 3-1 1-3 3.1.5z"/><path fill="#fff" d="m10.6 15.6-3-3 1.4-1.4 1.6 1.6 4.4-4.4 1.4 1.4z"/></svg></span>':''}</h1>
   ${p.developer?`<p class="dev-pill-row">${devPillHTML()}</p>`:''}
   <p class="dev-pill-row" id="mentorPill" hidden></p>
   ${p.bio?`<div class="profile-bio-card"><p class="tt-bio">${esc(p.bio)}</p></div>`:''}
   ${p.developer?devSocialsHTML():''}
   </div></div>`;
  if(A.isMentor)A.isMentor(uid).then(lv=>{const el=$('#mentorPill');
   if(el&&lv&&location.hash==='#/u/'+uid){el.hidden=false;
    el.innerHTML=`<span class="mentor-pill">${icon('grad')} مرشد MF · <span dir="ltr">${esc(lv)}</span></span>`}}).catch(()=>{});
 }).catch(fail);
}

function dueCards(){const t=today();return Object.entries(state.srs).filter(([,c])=>c&&c.due<=t)
 .map(([k,c])=>({...c,_k:k})).sort((a,b)=>(a.due>b.due)-(a.due<b.due)||
  /* same due date: started cards before brand-new ones, then leeches */
  (a.reps?0:1)-(b.reps?0:1)||(b.lapses||0)-(a.lapses||0))}
/* Round-14: a forgotten card returns later in the SAME session
   (after the other due cards), not only tomorrow. In-memory only;
   its stored due stays tomorrow so leaving mid-session is safe. */
let _srsRequeue=[],_srsRequeueDay='',_srsRequeueReset=-1,_srsGradesSinceRq=0;
function srsRequeue(){if(_srsRequeueDay!==today()||_srsRequeueReset!==(state.resetAt||0)){
  _srsRequeue=[];_srsRequeueDay=today();_srsRequeueReset=state.resetAt||0;_srsGradesSinceRq=0}
 _srsRequeue=_srsRequeue.filter(k=>state.srs[k]?.due>today());
 return _srsRequeue}
/* A leech is a card that is STILL struggling: lifetime lapses alone
   kept a step-6 card forgotten 3x months ago listed forever, and
   the reset button would have destroyed its progress. */
const leechCards=()=>Object.entries(state.srs)
 .filter(([,c])=>c.lapses>=3&&!(c.step>2))
 .map(([k,c])=>({...c,_k:k})).sort((a,b)=>b.lapses-a.lapses)
/* Round-15: today's actionable queue — started cards first (oldest
   due first), then brand-new cards up to today's remaining new-card
   allowance; the rest are held for tomorrow instead of flooding.
   Audit (90-day sim): after a 14-day absence the return queue was
   ~360 started cards AND 20 new ones on top. New cards now also
   yield to an overdue backlog: allowance shrinks 1-for-1 as overdue
   started cards pass 50, so the due count never jumps back up when
   the backlog clears mid-session. */
function srsTodayQueue(){const all=dueCards(),t=today();
 const started=all.filter(c=>c.reps),fresh=all.filter(c=>!c.reps);
 const backlog=started.filter(c=>c.due<t).length;
 const allowance=Math.max(0,Math.min(
  SRS_NEW_DAILY_CAP-srsNewUsedToday(),50-backlog));
 return{due:[...started,...fresh.slice(0,allowance)],
  heldNew:Math.max(0,fresh.length-allowance),backlog}}
/* One due count everywhere (home/dashboard/review): actionable
   queue + same-session requeue. Home/dashboard used to omit the
   requeue, so they said "0 due" while review still held cards. */
const srsDueCount=()=>srsTodayQueue().due.length+srsRequeue().length;
/* Projected forecast of presentations (not the due count): today =
   actionable due + requeue + held new cards that unlock as the
   overdue backlog clears during the session (up to the unused
   new-card allowance) + expected same-session requeues, like
   future days; future days = started cards scheduled that day +
   held/future new cards introduced at the 20/day cap + the returns
   of cards presented inside the window. Counting only stored due
   dates understated the next 30 days by 12-52% in simulation (a
   new card graded today returns in 3 days, then 14, ...). Returns
   use a mixed grade model per presented card: 8% forgotten
   (same-session requeue, then back at step 2 in 3d), 17% hard
   (step+1, cap 5), 75% good (step+2, cap 6). Games/SRS audit:
   omitting today's requeues/unlocking understated the 7-day
   forecast by ~12% under this model on backlog decks (31-day
   stayed within ~4%); weaker real grades understate more.
   Requeue cards (stored due tomorrow, presented today) are
   excluded from tomorrow and enter today at step 0. */
function srsForecast(days=7){const q=srsTodayQueue(),rq=new Set(srsRequeue()),
 D=[0,1,3,7,14,30,60],B=Array.from({length:days},()=>Array(7).fill(0));
 let pool=q.heldNew;
 q.due.forEach(c=>B[0][c.step||0]++);B[0][0]+=rq.size;
 const unlock=Math.min(pool,Math.max(0,SRS_NEW_DAILY_CAP
  -srsNewUsedToday()-q.due.filter(c=>!c.reps).length));
 B[0][0]+=unlock;pool-=unlock;
 for(let i=1;i<days;i++){const d=addDaysLocal(i);
  Object.entries(state.srs).forEach(([k,c])=>{if(c.due!==d)return;
   if(c.reps){if(!rq.has(k))B[i][c.step||0]++}else pool++});
  const n=Math.min(SRS_NEW_DAILY_CAP,pool);pool-=n;B[i][0]+=n}
 /* map visits days in order, so returns added to future buckets
    are counted when their day is reached */
 return B.map((b,i)=>{let t=0;b.forEach((n,s)=>{t+=n*1.08;
  const P=(f,ns)=>{const j=i+D[ns];if(j<days)B[j][ns]+=n*f};
  P(.08,2);P(.17,Math.min(s+1,5));P(.75,Math.min(s+2,6))});
  return{day:addDaysLocal(i),n:Math.round(t)}})}
function viewReview(){const q=srsTodayQueue(),heldNew=q.heldNew,due=q.due;
 const heldWhy=q.backlog>=50
  ?`محفوظة لحد ما تخلّص البطاقات المتأخرة (${q.backlog} متأخرة)`
  :`محفوظة لبكرة (حد البطاقات الجديدة ${SRS_NEW_DAILY_CAP} في اليوم)`;
 const total=Object.keys(state.srs).length;
 const f31=srsForecast(31),forecast=f31.slice(0,7);
 const leeches=leechCards(),leechShown=leeches.slice(0,8),
  adv=Object.values(state.srs).filter(c=>c.step>=4).length;
 /* overdue = started cards past their date; held new cards are
    deliberately not introduced yet, not "late". next30 follows the
    projected forecast (new cards at 20/day), not raw due dates. */
 const next30=f31.reduce((a,f)=>a+f.n,0),fMax=Math.max(1,...forecast.map(x=>x.n));
 const forecastHTML=total?`<section class="block"><h3>${icon('calendar','section-icon')} مراجعاتك الجاية</h3>
 <div class="forecast">${forecast.map((f,i)=>`<div class="forecast-day"><span>${i===0?'النهاردة':i===1?'بكرة':f.day.slice(5)}</span><span class="progress" role="progressbar" aria-label="${f.n} بطاقة" aria-valuemin="0" aria-valuemax="${fMax}" aria-valuenow="${f.n}"><i style="width:${Math.round(f.n/fMax*100)}%"></i></span><strong>${f.n}</strong></div>`).join('')}</div>
 <p class="muted">بطاقات في مراحل متقدمة (خطوة 4 أو أكتر من 6): ${adv} من ${total} (${Math.round(adv/total*100)}%)${q.backlog?` · وعندك <strong>${q.backlog} بطاقة متأخرة</strong> عن معادها`:''} · مجموع اللي هيتقدّملك لحد 30 يوم جايين: ${next30} بطاقة.</p>
 ${leeches.length?`<h3>${icon('alert','section-icon')} كلمات بتتنسي كتير (${leeches.length})</h3>
 <p class="muted">دي بطاقات نسيتها 3 مرات أو أكتر ولسه في خطوات بدائية — إعادة تعلّمها من الأول أنفع من تكرارها بنفس الطريقة. اكتب كل كلمة في جملة من عندك، وبعدين دوس الزر:</p>
 <ul class="score-list">${leechShown.map(c=>`<li><span><span class="fr" lang="fr"><strong>${esc(c.fr)}</strong></span> — ${esc(c.ar)}</span><strong>نسيتها ${c.lapses} مرات</strong></li>`).join('')}</ul>
 <p><button type="button" class="btn small gold" id="leechReset">أعد تعلّم ${leeches.length>8?'أول 8 كلمات دي':'الكلمات دي'} من الأول</button></p>`:''}</section>`:'';
 /* Reset only the shown batch (was: every leech at once — 100+ cards
    dumped due today, bypassing the new-card cap). reps+1 makes the
    reset win the sync merge, which picks the higher-reps copy; an
    un-bumped reset (earlier due, equal reps) was undone by sync. */
 const wireLeech=()=>{const b=$('#leechReset');if(b)b.onclick=()=>{leechShown.forEach(c=>{const x=state.srs[c._k];
  if(x){x.step=0;x.lapses=0;x.due=today();x.reps=Math.min(9999,(x.reps||0)+1)}});
  _srsRequeue=srsRequeue().filter(k=>!leechShown.some(c=>c._k===k));
  save();toast('رجعت الكلمات الصعبة لأول المراجعة');viewReview()}};
 if(!total){main.innerHTML=`<div class="card narrow-card"><h2 class="title">${icon('refresh','section-icon')} المراجعة الذكية</h2>
 <p>لسه مفيش بطاقات. افتح أي درس ودوس «ضيف كلمات الوحدة للمراجعة»، أو ضيف أول وحدة A1 دلوقتي:</p>
 <button type="button" class="btn gold" id="seedSrs">ضيف كلمات أول وحدة</button></div>`;
  $('#seedSrs').onclick=async e=>{e.target.disabled=true;e.target.textContent='بنجهّز الكلمات…';if(!await loadCore('A1')){toast('ما قدرناش نحمّل الكلمات — جرّب تاني');e.target.disabled=false;return}addUnitToSrs('A1',D.A1.units[0]);save();viewReview()};return}
 if(!due.length&&!srsRequeue().length){main.innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${icon('trophy')}</div>
 <h2>خلصت مراجعة النهاردة!</h2><p>عندك ${total} بطاقة في المجموع.${heldNew?` فاضل ${heldNew} بطاقة جديدة ${heldWhy} عشان ما تتراكمش عليك المراجعات.`:' ارجع بكرة.'}</p>
 <a class="btn" href="#/levels">كمّل دروس جديدة</a></div>${forecastHTML}`;wireLeech();return}
 const dirRaw=store.get('srsDir','fr');
 const dirPref=['fr','ar','mix'].includes(dirRaw)?dirRaw:'fr';
 const rq=srsRequeue();
 /* A forgotten card returns after ~10 other cards, not after the
    whole queue — with a big backlog "later this session" meant
    hundreds of cards later (or never, if the session was left). */
 const useRq=rq.length&&(!due.length||_srsGradesSinceRq>=10);
 const card=useRq?{...state.srs[rq[0]],_k:rq[0]}:due[0];
 const doneRaw=store.get('srsDone',0);
 const doneToday=store.get('srsDoneDay','')===today()&&Number.isFinite(+doneRaw)
  ?Math.min(100000,Math.max(0,Math.round(+doneRaw))):0;
 const dir=dirPref==='mix'?(doneToday%2?'ar':'fr'):dirPref;
 const sessionTotal=doneToday+due.length+rq.length;
 const front=dir==='fr'?`<div class="fr serif flash-fr" lang="fr">${esc(card.fr)}</div><p class="fr" lang="fr">${esc(card.ipa||'')}</p><p>افتكر المعنى الأول، وبعدين دوس عشان تقلب البطاقة</p>`
  :`<div class="flash-ar">${esc(card.ar)}</div><p>قول الكلمة بالفرنساوي بصوت عالي، وبعدين دوس عشان تقلب البطاقة</p>`;
 const back=dir==='fr'?`<div class="flash-ar">${esc(card.ar)}</div><p class="fr" lang="fr">${esc(card.fr)}</p>`
  :`<div class="fr serif flash-fr" lang="fr">${esc(card.fr)}</div><p class="fr" lang="fr">${esc(card.ipa||'')}</p>`;
 main.innerHTML=`<h2 class="title">${icon('refresh','section-icon')} المراجعة الذكية</h2>
 <div class="filter-pills" role="group" aria-label="اتجاه المراجعة">
  <button type="button" data-dir="fr" aria-pressed="${dirPref==='fr'}">فرنساوي ← عربي</button>
  <button type="button" data-dir="ar" aria-pressed="${dirPref==='ar'}">عربي ← فرنساوي</button>
  <button type="button" data-dir="mix" aria-pressed="${dirPref==='mix'}">مخلوط (يبدّل كل بطاقة)</button>
 </div>
 <p class="muted">بطاقة ${doneToday+1} من ${sessionTotal} النهاردة · ${due.length+rq.length} مستحقة دلوقتي${useRq?' (بطاقة نسيتها ورجعتلك في نفس الجلسة)':''} · XP المراجعة النهاردة ${srsXpUsedToday()}/${SRS_XP_DAILY_CAP}${heldNew?` · ${heldNew} بطاقة جديدة ${heldWhy}`:''}</p>
 <p><span class="progress" role="progressbar" aria-label="تقدم جلسة المراجعة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(doneToday/Math.max(1,sessionTotal)*100)}" style="display:block"><i style="width:${Math.round(doneToday/Math.max(1,sessionTotal)*100)}%"></i></span></p>
 <div class="flash" id="flash" role="button" tabindex="0" aria-expanded="false" aria-label="بطاقة مراجعة — دوس أو اضغط مسافة أو Enter عشان تقلبها"><div class="flash-inner">
 <div class="face" id="flashFront"><div>${front}</div></div>
 <div class="face back" id="flashBack" aria-hidden="true"><div>${back}</div></div>
 </div></div>
 <p style="text-align:center" id="srsSpeak" ${dir==='ar'?'hidden':''}>${speakBtn(card.fr.replace(/^(le |la |les |l['’])/,''),card.audio,card.fr)}</p>
 <p class="muted" id="gradeHint" style="text-align:center">اقلب البطاقة الأول عشان تقيّم نفسك بصدق. (لوحة مفاتيح: مسافة للقلب، 1 نسيتها، 2 بصعوبة، 3 كويس)</p>
 <p style="text-align:center"><button type="button" class="btn" data-grade="0" disabled>نسيتها</button>
 <button type="button" class="btn gold" data-grade="1" disabled>فاكرها بصعوبة</button>
 <button type="button" class="btn" data-grade="2" style="background:#047857" disabled>فاكرها كويس</button></p>
 ${forecastHTML}`;
 $$('[data-dir]').forEach(b=>b.onclick=()=>{store.set('srsDir',b.dataset.dir);viewReview()});wireLeech();
 let flipped=false;
 const flip=()=>{if(flipped)return;flipped=true;const fl=$('#flash');fl.classList.add('flipped');
  fl.setAttribute('aria-expanded','true');
  fl.setAttribute('aria-label','بطاقة مراجعة مقلوبة — قيّم نفسك تحت');
  const ff=$('#flashFront'),fb=$('#flashBack');
  if(ff)ff.setAttribute('aria-hidden','true');
  if(fb)fb.removeAttribute('aria-hidden');
  const sp=$('#srsSpeak');if(sp)sp.hidden=false;
  $$('[data-grade]').forEach(x=>x.disabled=false);
  const h=$('#gradeHint');if(h)h.textContent='قيّم نفسك: هترجعلك البطاقة حسب إجابتك.'};
 $('#flash').onclick=flip;
 let graded=false;
 const grade=(g,kb)=>{if(!flipped||graded)return;graded=true;
  const c=state.srs[card._k]||card;const days=[0,1,3,7,14,30,60];
  if(!c.reps){const nu=srsNewUsedToday();if(state.srsNewDay<today())state.srsNewDay=today();
   state.srsNewToday=nu+1;c.n=+today().replace(/-/g,'')}
  c.reps=Math.min(9999,(c.reps||0)+1);
  /* one lapse per card per day: failing the same-session requeue
     again used to add another lapse, so a brand-new card could
     become a "leech" inside its first session */
  if(g===0&&!useRq)c.lapses=Math.min(999,(c.lapses||0)+1);
  /* hard caps at step 5 (30d): hard at step 5/6 used to land on the
     same 60d as good, so "hard" stopped meaning anything at the top */
  c.step=g===0?0:g===1?Math.min(c.step+1,5):Math.min(c.step+2,days.length-1);
  c.due=g===0?addDaysLocal(1):addDaysLocal(days[c.step]);
  _srsRequeue=srsRequeue().filter(k=>k!==card._k);
  if(g===0)_srsRequeue.push(card._k); /* back later this session */
  _srsGradesSinceRq=g===0?0:_srsGradesSinceRq+1;
  touchStreak(); /* reviewing counts as a study day at ANY grade —
     forgotten/hard cards used to break the streak despite studying */
  save();
  store.set('srsDoneDay',today());store.set('srsDone',doneToday+1);
  if(g===2)addSrsXP(2,'للمراجعة');viewReview();
  if(kb){const nf=$('#flash');if(nf)nf.focus()}};
 $$('[data-grade]').forEach(b=>b.onclick=e=>{e.stopPropagation();grade(+b.dataset.grade,b.matches(':focus-visible'))});
 if(window._mfReviewKey)document.removeEventListener('keydown',window._mfReviewKey);
 const keyHandler=e=>{if(location.hash!=='#/review'){document.removeEventListener('keydown',keyHandler);return}
  const t=e.target;if(t&&t.closest&&(t.closest('button,input,textarea,select,a')||t.isContentEditable))return;
  if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}
  else if(flipped&&['1','2','3'].includes(e.key))grade(+e.key-1,true)};
 window._mfReviewKey=keyHandler;
 document.addEventListener('keydown',keyHandler);
 onRouteCleanup(()=>document.removeEventListener('keydown',keyHandler))}
function viewGames(){let level=state.placement||'A1';
 main.innerHTML=`<h2 class="title">${icon('game','section-icon')} الألعاب</h2>
 <p class="muted">خمس ألعاب مفردات بصوت فرنسي مولّد. اختر مستواك وابدأ أي لعبة.</p>
 <p class="muted" id="gameXpStatus" role="status">${gameXpStatusText()}</p>
 <div class="filter-pills" role="group" aria-label="مستوى الألعاب">
 ${LEVELS.map(l=>`<button type="button" data-game-lv="${l}" aria-pressed="${l===level}">${l}</button>`).join('')}
 </div>
 <div class="card"><h3>${icon('game','section-icon')} لعبة الذاكرة: طابق الكلمة بمعناها</h3>
 <p class="muted">النقاط: <strong id="memScore">0</strong>/6 · أخطاء: <strong id="memMiss">0</strong> (كل خطأ ينقّص XP الفوز)</p>
 <div id="memGrid"></div>
 <p><button class="btn small ghost" id="memRestart">لعبة جديدة</button></p></div>
 <div class="card" style="margin-top:1rem"><h3>${icon('headphones','section-icon')} لعبة السمع: سمعت إيه؟</h3>
 <p>اسمع الكلمة واختار معناها الصح من غير ما تشوفها مكتوبة.</p>
 <button class="btn gold" id="listenBtn">ابدأ لعبة السمع (10 جولات)</button><div id="listenBox"></div></div>
 <div class="card" style="margin-top:1rem"><h3>${icon('type','section-icon')} لعبة المذكر والمؤنث</h3>
 <p>الكلمة دي مذكر ولا مؤنث؟ 10 كلمات من مستواك، وكل إجابة بصوت الكلمة وشرحها.</p>
 <button class="btn gold" id="genderBtn">ابدأ لعبة المذكر والمؤنث</button><div id="genderBox"></div></div>
 <div class="card" style="margin-top:1rem"><h3>${icon('pen','section-icon')} لعبة الإملاء: اسمع واكتب</h3>
 <p>اسمع الكلمة واكتبها بالفرنساوي من غير ما تشوفها — 10 كلمات من مستواك، والهمزات (accents) مش شرط. <span class="muted" id="dictBest"></span></p>
 <button class="btn gold" id="dictBtn">ابدأ لعبة الإملاء</button><div id="dictBox"></div></div>
 <div class="card" style="margin-top:1rem"><h3>${icon('zap','section-icon')} تحدي السرعة</h3><p>10 أسئلة مفردات، جاوب بسرعة ودقة.</p>
 <button class="btn gold" id="speedBtn">ابدأ التحدي</button><div id="speedBox"></div></div>`;
 /* Games audit: dedupe twin entries beyond exact fr — curly vs
    straight apostrophe (l’immigration/l'immigration) and same
    base+meaning under le/une both dealt the same word twice.
    Same base with a DIFFERENT meaning wording (C1: la/une
    dissertation, le/un corpus — 24 such twins) is also one word:
    dealt twice it made two defensible answers in listening/speed
    (both meanings among the options) and an ambiguous memory
    pair, so the pool keeps one entry per base word. */
 const pool=()=>{const seen=new Set(),out=[];
  for(const w of levelWords(level)){
   const k1='f:'+String(w.fr).toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim(),
    k2='b:'+String(w.base||'').toLowerCase().replace(/[’‘]/g,"'").trim();
   if(seen.has(k1)||(k2.length>2&&seen.has(k2)))continue;seen.add(k1);seen.add(k2);out.push(w)}
  return out};
 let gamesLoading=false;
 const gameReady=n=>{if(!gamesLoading&&pool().length>=n)return true;
  toast('كلمات المستوى ده لسه بتتحمّل — استنى لحظة وجرّب تاني');return false};
 /* Hidden-answer audio goes through the JS registry (stage 95),
    never data-speak: dictation's exact spelling sat in the DOM. */
 const hiddenSpeak=w=>audioCtl(`data-exaudio="${_reg({t:w.base,a:w.audio||''})}"`);
 const startMemory=()=>{if(pool().length<6){$('#memGrid').innerHTML='<p class="muted">كلمات المستوى ده لسه بتتحمّل…</p>';return}
  const distinct=[...new Map(pool().map(w=>[w.ar,w])).values()];
  /* distinct meanings, and no pair whose meanings contain each
     other (الطفل/الطفل الرضيع dealt an ambiguous match) */
  let words=sample(distinct,6);
  for(let t=0;t<24&&words.some((x,i)=>words.some((y,j)=>j>i&&optAmbiguous(x.ar,y.ar)));t++)
   words=sample(distinct,6);
  const cards=shuffle(words.flatMap((w,wi)=>[{t:w.fr,k:wi},{t:w.ar,k:wi}])); /* pair by index: homonyms share fr */
  $('#memScore').textContent='0';$('#memMiss').textContent='0';
  /* aria-labels are set after render (attribute changes are not
     re-translated in English mode), so label in the site language */
  const memClosed=i=>siteLang==='en'?`Memory card ${i+1} of ${cards.length} — face down`:`بطاقة ذاكرة ${i+1} من ${cards.length} — مقفولة`;
  const memOpen=(i,t)=>siteLang==='en'?`Memory card ${i+1}: ${t}`:`بطاقة ذاكرة ${i+1}: ${t}`;
  /* pair key stays in the closure, not data-k in the DOM */
  $('#memGrid').innerHTML=cards.map((c,i)=>`<button type="button" class="opt mem-cell" data-i="${i}" aria-label="${esc(memClosed(i))}">؟</button>`).join('');
  let open=[],score=0,miss=0,lock=false;
  $$('#memGrid .opt').forEach((btn,i)=>btn.onclick=()=>{if(lock||btn.disabled||open.includes(btn))return;
   btn.textContent=cards[i].t;
   btn.setAttribute('aria-label',memOpen(i,cards[i].t));open.push(btn);
   if(open.length===2){const[a,b]=open;open=[];
    if(cards[+a.dataset.i].k===cards[+b.dataset.i].k){const kb=document.activeElement===b&&b.matches(':focus-visible');
     a.disabled=b.disabled=true;a.classList.add('right');b.classList.add('right');
     [a,b].forEach(x=>x.setAttribute('aria-label',x.getAttribute('aria-label')+(siteLang==='en'?' — matched':' — اتطابقت')));
     score++;$('#memScore').textContent=score;beep(true);
     if(kb){const nxt=$$('#memGrid .opt:not(:disabled)')[0];if(nxt)nxt.focus()}
     const w=words[cards[+a.dataset.i].k];if(w)speak(w.base,false,w.audio);
     /* Games audit: flat 30 XP was guaranteed by flipping every
        card (optimal recall, zero vocab: ~3.2 mismatches) — two
        brute-force games farmed the whole daily cap. XP now
        scales with mistakes; knowing the meanings pays full. */
     if(score===6)addGameXP(Math.max(10,30-4*miss),'للفوز في لعبة الذاكرة','كسبت لعبة الذاكرة!')}
    else{lock=true;miss++;$('#memMiss').textContent=miss;beep(false);setTimeout(()=>{[a,b].forEach(x=>{x.textContent='؟';
      x.setAttribute('aria-label',memClosed(+x.dataset.i))});lock=false},800)}}})};
 startMemory();
 $('#memRestart').onclick=()=>{if(gameReady(6))startMemory()};
 $$('[data-game-lv]').forEach(b=>b.onclick=async()=>{const lv=b.dataset.gameLv;level=lv;
  /* Games audit: clear at once and block starts while loading —
     the old game stayed playable against the new level (dictation
     best was written to the new level), and a failed load left
     "loading…" forever with no error. */
  gamesLoading=true;
  $$('[data-game-lv]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $('#memGrid').innerHTML='<p class="muted">كلمات المستوى ده بتتحمّل…</p>';
  $('#listenBox').innerHTML='';$('#genderBox').innerHTML='';$('#speedBox').innerHTML='';
  $('#dictBox').innerHTML='';showDictBest();
  const oks=await Promise.all([loadCore(lv),loadLazy('deep'+lv)]); /* chosen level core+deep */
  if(level!==lv||location.hash!=='#/games')return; /* round-18: rapid level taps raced */
  gamesLoading=false;
  if(!oks.every(Boolean)||pool().length<10){
   $('#memGrid').innerHTML='<p class="muted">كلمات المستوى ده ما اتحمّلتش — اتأكد من النت ودوس على المستوى تاني.</p>';
   toast('كلمات المستوى ده ما اتحمّلتش — اتأكد من النت وجرّب تاني');return}
  startMemory()});
 $('#listenBtn').onclick=()=>{if(!gameReady(10))return;const p=pool(),words=sample(p,10);
  const ipaK=w=>String(w.ipa||'').replace(/[\/\[\].ˈˌ ]/g,'');
  const ex=words.map(w=>{
   /* Games audit: a homophone's meaning is a second defensible
      answer to a heard word (C2: 2.4% of questions, mostly
      phrase entries whose IPA covers only the head word). */
   const sib=new Set(p.filter(x=>x!==w&&ipaK(x)&&ipaK(x)===ipaK(w)
     &&x.base.toLowerCase()!==w.base.toLowerCase()).map(x=>x.ar));
   const opts=optsFor(w.ar,p.map(x=>x.ar).filter(a=>!sib.has(a)));
   return{q:`اسمع الكلمة واختار معناها: ${hiddenSpeak(w)}`,
    options:opts,answer:opts.indexOf(w.ar),
    why:`الكلمة هي «${w.fr}» ومعناها: ${w.ar}.`}});
  $('#listenBox').innerHTML=ex.map(exerciseHTML).join('');
  wireExercises($('#listenBox'),ex,c=>addGameXP(c*3,'للعبة السمع'))};
 /* Games audit: single-word nouns only (B2 was 63% phrases whose
    agreeing adjective gives the gender away), and a balanced 5+5
    deal — pools skew up to 60% masculine (A2), so always answering
    مذكر paid ~18 XP/game with zero knowledge. Épicène person nouns
    (élève/artiste/juge/ministre…) and après-midi are marked
    مذكر/مؤنث in data, so the exact-gender filter below excludes
    them; only implicite (adjective/noun) still needs a skip.
    holorime's entry is the phrase «la rime holorime», whose bare
    form is two words and rime gives the gender away — require
    bare===base below. */
 const GENDER_SKIP=new Set(['implicite']);
 $('#genderBtn').onclick=()=>{if(gamesLoading){toast('كلمات المستوى ده لسه بتتحمّل — استنى لحظة وجرّب تاني');return}
  const gw=pool().filter(w=>(w.gender==='مذكر'||w.gender==='مؤنث')
   &&w.base&&!w.base.includes(' ')&&!GENDER_SKIP.has(w.base.toLowerCase())
   &&w.fr.replace(/^(le |la |les |l['’]|un |une |des )/i,'').toLowerCase()===w.base.toLowerCase());
  const masc=gw.filter(w=>w.gender==='مذكر'),fem=gw.filter(w=>w.gender==='مؤنث');
  if(masc.length<5||fem.length<5){toast('كلمات المستوى ده لسه بتتحمّل — استنى لحظة وجرّب تاني');return}
  const words=shuffle([...sample(masc,5),...sample(fem,5)]);
  const ex=words.map(w=>{const bare=w.fr.replace(/^(le |la |les |l['’]|un |une |des )/,'' );
   return{q:`<span class="fr" lang="fr"><strong>${esc(bare)}</strong></span> (${esc(w.ar)}) — مذكر ولا مؤنث؟ ${speakBtn(w.base,w.audio)}`,
    options:['مذكر (le)','مؤنث (la)'],answer:w.gender==='مذكر'?0:1,
    why:`الصواب: «${w.fr}» — ${w.gender}. احفظ الكلمة دايمًا مع أداتها.`}});
  $('#genderBox').innerHTML=ex.map(exerciseHTML).join('');
  /* binary choice: guessing alone expects half right, so it pays
     2 XP/correct (max 20), not the 3 of 4-option/dictation games */
  wireExercises($('#genderBox'),ex,c=>addGameXP(c*2,'للعبة المذكر والمؤنث'))};
 const showDictBest=()=>{const gb=store.get('gameBest',{}),raw=(gb&&typeof gb==='object'&&!Array.isArray(gb)?gb:{})['dict-'+level],
  /* a corrupted/imported best showed «1000/10» and could never be beaten */
  b=Number.isFinite(+raw)&&raw!=null?Math.min(10,Math.max(0,Math.round(+raw))):null;
  $('#dictBest').textContent=b!=null?`أحسن نتيجة ليك في ${level}: ${b}/10.`:'لسه ما لعبتش المستوى ده.'};
 showDictBest();
 /* Games audit: single words only — B2 dictation was 48% phrases
    (up to 20 chars, incl. «émission de co2») under a "write the
    word" prompt, vs 4% at A1: difficulty swung by level data,
    not by level. Every level keeps 760+ single words. */
 $('#dictBtn').onclick=()=>{if(gamesLoading){toast('كلمات المستوى ده لسه بتتحمّل — استنى لحظة وجرّب تاني');return}
  const dw=pool().filter(w=>w.base&&w.base.length<=20&&!w.base.includes(' '));
  if(dw.length<10){toast('كلمات المستوى ده لسه بتتحمّل — استنى لحظة وجرّب تاني');return}
  const dictLevel=level,words=sample(dw,10);
  const ex=words.map(w=>({type:'input',
   q:`اسمع واكتب الكلمة بالفرنساوي (معناها: ${esc(w.ar)}): ${hiddenSpeak(w)}`,
   accept:[w.base,w.fr],why:`الكلمة هي «${w.fr}» ${w.ipa||''} ومعناها: ${w.ar}.`}));
  $('#dictBox').innerHTML=ex.map(exerciseHTML).join('');
  wireExercises($('#dictBox'),ex,c=>{const gb=store.get('gameBest',{}),best=(gb&&typeof gb==='object'&&!Array.isArray(gb))?gb:{};
   if(c>(best['dict-'+dictLevel]??-1)){best['dict-'+dictLevel]=c;store.set('gameBest',best)}
   $('#dictBox').insertAdjacentHTML('beforeend',
    `<div class="card" style="text-align:center"><h3>نتيجة الإملاء: ${c}/10</h3><p class="muted">${c>=8?'ودنك وإملاؤك ممتازين في المستوى ده.':c>=5?'كويس — راجع الكلمات اللي غلطت فيها فوق واسمعها تاني.':'اسمع كل كلمة ببطء (زر «بطيء») واكتبها تاني، هتتحسن بسرعة.'}</p></div>`);
   showDictBest();addGameXP(c*3,'للعبة الإملاء')})};
 $('#speedBtn').onclick=()=>{if(!gameReady(10))return;const ex=quizFromWords(pool(),10);const t0=Date.now();
  $('#speedBox').innerHTML=ex.map(exerciseHTML).join('');
  wireExercises($('#speedBox'),ex,(c,t)=>{const sec=Math.max(0,Math.round((Date.now()-t0)/1000)); /* clock set back mid-game showed negative seconds */
   $('#speedBox').insertAdjacentHTML('beforeend',`<div class="card" style="text-align:center"><h3>${c}/${t} في ${sec} ثانية</h3></div>`);
   addGameXP(c*3,'لتحدي السرعة')})}}
function viewDashboard(){const done=Object.keys(state.done).length;
 const _badgesBefore=(state.badges||[]).join(',');checkBadges();
 if((state.badges||[]).join(',')!==_badgesBefore)save(); /* persist earned badges */
 const badgeNames={first:'أول وحدة',ten:'10 وحدات',half:'نص الطريق',all:'C2 كامل',xp500:'500 XP',xp2000:'2000 XP',streak7:'أسبوع متواصل'};
 const nxt=nextUnit(),due=srsDueCount();
 const scoreRows=[];
 if(state.tests.placement!=null)scoreRows.push(['اختبار تحديد المستوى'+(state.placement?` — المقترح ${state.placement}`:''),state.tests.placement,'#/placement']);
 LEVELS.forEach(lv=>{if(state.tests['exam-'+lv]!=null)scoreRows.push([`امتحان نهاية مستوى ${lv}`,state.tests['exam-'+lv],'#/exam/'+lv])});
 Object.entries(state.tests).filter(([k])=>k.startsWith('sub-')).sort()
  .forEach(([k,v])=>{const[,lv,n]=k.split('-');
   scoreRows.push([`امتحان المرحلة الفرعية ${lv}.${n}`,v,`#/exams/${lv}/sub${n}`])});
 Object.entries(state.tests).filter(([k])=>k.startsWith('sec-')).sort()
  .forEach(([k,v])=>{const[,lv,kind]=k.split('-');
   scoreRows.push([`${(SECTION_EXAMS[kind]||{}).name||'امتحان قسم'} — ${lv}`,v,`#/exams/${lv}/${kind}`])});
 const _pron=pronStats();
 if(_pron.attempts)scoreRows.push([`تصحيح النطق — أحسن نتيجة من ${_pron.attempts} محاولة`,_pron.best,'#/pronunciation']);
 Object.entries(state.tests).filter(([k])=>/^(A1|A2|B1|B2|C1|C2)-\d+$/.test(k))
  .sort((x,y)=>x[0].split('-')[0].localeCompare(y[0].split('-')[0])||+x[0].split('-')[1]-+y[0].split('-')[1])
  .forEach(([k,v])=>{const[lv,id]=k.split('-');scoreRows.push([`اختبار وحدة ${id} — ${lv}`,v,`#/lesson/${lv}/${id}`])});
 const doneRows=Object.entries(state.done)
  .sort((x,y)=>x[0].split('-')[0].localeCompare(y[0].split('-')[0])||+x[0].split('-')[1]-+y[0].split('-')[1])
  .map(([k,v])=>{const[lv,id]=k.split('-');
  const u=D[lv]?.units.find(x=>x.id===+id);
  return `<li><a href="#/lesson/${lv}/${id}">${lv} · وحدة ${id}${u?' — '+esc(u.titleAr):''}</a><strong>${v}%</strong></li>`}).join('');
 main.innerHTML=`<h2 class="title">${icon('chart','section-icon')} لوحة تقدمي</h2>
 <div class="card continue-card"><h3>كمّل تعلّمك</h3>
 ${nxt?`<p>الخطوة الجاية في طريقك: <strong>${subCode(nxt.lv,nxt.u.id)} · وحدة ${nxt.u.id} — ${esc(nxt.u.titleAr)}</strong>
  ${due?`وعندك <strong>${due} بطاقة مراجعة</strong> مستحقة النهاردة — اعملها الأول.`:'ومفيش مراجعة مستحقة النهاردة.'}</p>
  <p>${due?`<a class="btn gold" href="#/review">ابدأ المراجعة (${due})</a> `:''}
  <a class="btn ${due?'ghost':'gold'}" href="#/lesson/${nxt.lv}/${nxt.u.id}">${done?'كمّل الدرس':'ابدأ أول درس'}</a>
  <a class="btn ghost" href="#/levels">خريطة الطريق</a></p>`
 :`<p>خلّصت كل الوحدات من A1 لحد C2! ${due?`عندك ${due} بطاقة مراجعة مستحقة.`:'حافظ على مستواك بالمراجعة وامتحانات المستويات.'}</p>
  <p><a class="btn gold" href="#/review">المراجعة الذكية</a> <a class="btn ghost" href="#/levels">المستويات</a></p>`}
 </div>
 <div class="grid c4">
 <div class="card"><div class="stat">${state.xp}</div>XP</div>
 <div class="card"><div class="stat">${currentStreak()} ${icon('flame')}</div>أيام متواصلة</div>
 <div class="card"><div class="stat">${done}/72</div>وحدة مكتملة</div>
 <div class="card"><div class="stat">${Object.keys(state.srs).length}</div>بطاقة مراجعة</div></div>
 <section class="block"><h3>تقدم المستويات</h3><div class="level-progress">${LEVELS.map(lv=>`<div class="level-progress-row"><a href="#/level/${lv}">${lv}</a><span class="progress" role="progressbar" aria-label="تقدم مستوى ${lv}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${levelProgress(lv)}"><i style="width:${levelProgress(lv)}%"></i></span><strong>${levelProgress(lv)}%</strong></div>`).join('')}</div></section>
 <section class="block"><h3>${icon('file','section-icon')} نتائج اختباراتي</h3>
 ${scoreRows.length?`<ul class="score-list">${scoreRows.map(r=>`<li><a href="${r[2]}">${esc(r[0])}</a><strong>${r[1]}%</strong></li>`).join('')}</ul>`
  :'<p class="muted">لسه مفيش نتائج — اعمل <a href="#/placement">اختبار المستوى</a> أو اختبار أي وحدة وهتظهر نتيجتك هنا.</p>'}
 ${doneRows?`<h3>الوحدات المكتملة</h3><ul class="score-list">${doneRows}</ul>`:''}</section>
 <section class="block"><h3>${icon('pen','section-icon')} كتاباتي المحفوظة وخطة الدراسة</h3>
 <p>${Object.values(state.writing).filter(w=>w.text&&w.text.trim()).length} نص كتابة محفوظ على جهازك (في دروس الوحدات وامتحانات المستويات)، بيرجعلك لما تفتح نفس الدرس.
 ${state.plan&&state.plan.level?(()=>{const pl=buildPlan(state.plan.level,state.plan.target||state.plan.level,state.plan.minutes||60,state.plan.daysPerWeek||6,planAnchorFinish(state.plan),state.plan.startSub,state.plan.targetSub);
  const elapsed=state.plan.start?Math.max(0,Math.floor((Date.now()-new Date(state.plan.start+'T00:00:00'))/864e5)):null;
  /* pace counts from the baseline done at plan creation, so units
     finished before the plan existed do not mask falling behind;
     legacy plans without a baseline keep the old from-zero count */
  const hasBaseline=typeof state.plan.baselineDone==='number';
  const baseline=hasBaseline
   ?Math.min(state.plan.baselineDone,pl.doneUnits):0;
  /* legacy plans have no baseline: their count is every done unit
     in the plan's range, not units finished since it was made —
     say so instead of claiming they all came after the plan */
  const sinceLabel=hasBaseline?'من بداية الخطة':'في نطاق الخطة';
  const expected=elapsed!=null&&state.plan.perWeek
   ?Math.min(pl.units,baseline+Math.floor(elapsed/7*state.plan.perWeek)):null;
  const sincePlan=Math.max(0,pl.doneUnits-baseline);
  const pace=expected==null?'':pl.doneUnits>=expected
   ?` وانت ماشي على الخطة (خلّصت ${sincePlan} وحدة ${sinceLabel}، والمتوقع لحد دلوقتي ${Math.max(0,expected-baseline)}).`
   :` وانت متأخر شوية عن الخطة (خلّصت ${sincePlan} وحدة ${sinceLabel}، والمتوقع لحد دلوقتي ${Math.max(0,expected-baseline)}) — زوّد دقايقك أو عدّل الخطة.`;
  return `خطتك الحالية: من ${pl.startSub} لحد ${pl.targetSub} بـ${state.plan.minutes||60} دقيقة في اليوم، ${state.plan.daysPerWeek||6} أيام في الأسبوع، ${pl.remainingUnits?`فاضل ${pl.remainingUnits} وحدة والوصول المتوقع ${pl.finish}`:'وخلّصت كل وحداتها'}.${pace}`})()
 :'لسه ما عملتش خطة دراسة على قد وقتك.'}</p>
 <p><a class="btn small" href="#/plan">${state.plan&&state.plan.level?'عدّل خطتي':'اعمل خطة دراسة'}</a></p></section>
 ${(()=>{const testVals=Object.values(state.tests);
  /* every listed result counts in the average (placement and the
     pronunciation best included) — the count beside the average
     must match the rows above it */
  const avgVals=_pron.attempts?[...testVals,_pron.best]:testVals;
  const avg=avgVals.length?Math.round(avgVals.reduce((a,b)=>a+b,0)/avgVals.length):null;
  const weak=Object.entries(state.tests).filter(([k,v])=>/^(A1|A2|B1|B2|C1|C2)-\d+$/.test(k)&&v<70)
   .sort((a,b)=>a[1]-b[1]).slice(0,3);
  /* weakest result of ANY kind drives the recommendation: a 40%
     level/section exam beside passing unit tests used to read as
     "no weak results — carry on" */
  const weakAll=Object.entries(state.tests)
   .filter(([k,v])=>k!=='placement'&&v<70).sort((a,b)=>a[1]-b[1])[0];
  const weakRec=weakAll?(()=>{const[k,v]=weakAll;
   if(k.startsWith('exam-'))return{label:`امتحان نهاية مستوى ${k.slice(5)}`,href:'#/exam/'+k.slice(5),v};
   if(k.startsWith('sub-')){const[,lv,n]=k.split('-');
    return{label:`امتحان المرحلة الفرعية ${lv}.${n}`,href:`#/exams/${lv}/sub${n}`,v}}
   if(k.startsWith('sec-')){const[,lv,kind]=k.split('-');
    return{label:`${(SECTION_EXAMS[kind]||{}).name||'امتحان قسم'} — ${lv}`,href:`#/exams/${lv}/${kind}`,v}}
   const[lv,id]=k.split('-');return{label:`${lv} وحدة ${id}`,href:`#/lesson/${lv}/${id}`,v}})():null;
  const fc=srsForecast(7);const mastered=Object.values(state.srs).filter(c=>c.step>=4).length;
  /* per-unit share of the level's fixed word total (deep files lazy-load
     and are usually absent on the dashboard, which undercounted before);
     all 72 units done sums to exactly the advertised 11,408 */
  const wordsSeen=Math.round(Object.keys(state.done).reduce((n,k)=>n+(LEVEL_VOCAB[k.split('-')[0]]||900)/12,0));
  const leeches=leechCards().length,totalCards=Object.keys(state.srs).length;
  const rec=due?`عندك ${due} بطاقة مراجعة مستحقة — دي أهم خطوة النهاردة قبل أي درس جديد.`
   :leeches?`عندك ${leeches} كلمة بتتنسي كتير — افتح المراجعة الذكية وأعد تعلّمها في جمل من عندك.`
   :weakRec?`أضعف نتيجة عندك: <a href="${weakRec.href}">${esc(weakRec.label)}</a> (${weakRec.v}%) — راجعها وأعدها قبل ما تتقدم.`
   :nxt?`مفيش مراجعة مستحقة ولا نتائج ضعيفة — كمّل في ${nxt.lv} وحدة ${nxt.u.id}.`
   :'خلّصت المنهج كله — حافظ على مستواك بالمراجعة وامتحانات المستويات.';
  return `<section class="block"><h3>${icon('target','section-icon')} رؤى تقدمك</h3>
  <div class="grid c3">
  <div class="card"><div class="stat">≈${wordsSeen}</div>كلمة في وحدات مكتملة (تقدير)</div>
  <div class="card"><div class="stat">${avg!=null?avg+'%':'—'}</div>متوسط أحسن نتائجك (${avgVals.length} نتيجة)</div>
  <div class="card"><div class="stat">${totalCards?Math.round(mastered/totalCards*100)+'%':'—'}</div>من بطاقات المراجعة في مراحل متقدمة (${mastered} من ${totalCards})</div>
  </div>
  <p class="muted">بطاقات مراجعة مستحقة النهاردة والأيام الستة الجاية: ${fc.reduce((a,f)=>a+f.n,0)}${leeches?` · كلمات بتتنسي كتير: ${leeches}`:''}.</p>
  <p><strong>توصية النهاردة:</strong> ${rec}</p>
  ${weak.length?`<p>وحدات محتاجة إعادة: ${weak.map(([k,v])=>{const[lv,id]=k.split('-');
   return `<a href="#/lesson/${lv}/${id}">${lv} وحدة ${id}</a> (${v}%)`}).join(' · ')}</p>`:''}
  </section>`})()}
 <section class="block"><h3>${icon('trophy','section-icon')} الشارات</h3><p>${Object.entries(badgeNames).map(([k,v])=>`<span class="pill${state.badges.includes(k)?'':' locked'}">${v}</span>`).join(' ')}</p></section>
 <section class="block card"><h3>${icon('download','section-icon')} نسخة احتياطية من تقدمك</h3>
 <p class="muted">${signedFlag()
 ?'تقدمك محفوظ على جهازك وبيتزامن مع حسابك وانت مسجل دخول، فتقدر تكمل من أي جهاز. التصدير نسخة احتياطية إضافية.'
 :'من غير تسجيل دخول تقدمك محفوظ على جهازك بس. سجّل دخول بحساب Google عشان يتزامن ويكمل معاك على أي جهاز، أو صدّره عشان تنقله بنفسك.'}</p>
 <p><button class="btn small" id="exportBtn">${icon('download')} تصدير التقدم</button>
 <label class="btn small ghost" style="cursor:pointer">استيراد<input type="file" id="importFile" accept=".json,application/json"></label>
 <button class="btn small" id="resetBtn" style="background:var(--bad)">تصفير التقدم</button></p></section>
 <nav class="dash-small" aria-label="روابط الموقع"><a href="#/about">عن الموقع</a><a href="#/privacy">الخصوصية</a><a href="#/credits">المصادر والتراخيص</a></nav>`;
 /* Round-24: compact export — pretty-printing pushed a full-SRS
    export (2.56MB) past the import cap, so MF could not re-import
    its own backup. Settings ride along in the manual file only
    (they still never sync to the account): moving devices by
    export used to reset theme/language/explanation/sounds. */
 $('#exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify(
  {mfExport:1,state,pron:pronStats(),gameBest:store.get('gameBest',{}),srsDone:store.get('srsDone',0),srsDoneDay:store.get('srsDoneDay',''),
   settings:{theme:(_themeFx?_themeFx.target:document.documentElement.dataset.theme)==='dark'?'dark':'light',sitelang:siteLang,explain:explainMode,muted:!!muted}})],
  {type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mf-progress.json';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
 $('#importFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  if(f.size>8*1024*1024){toast('الملف كبير أوي — ملف تقدم MF أصغر من كده بكتير');return}
  f.text().then(t=>{let parsed;
   try{parsed=JSON.parse(t)}catch(err){toast('الملف مش صالح (مش JSON)');return}
   /* current exports wrap state+pron+gameBest; older raw-state
      exports still import (round-14) */
   const wrapped=parsed&&typeof parsed==='object'&&!Array.isArray(parsed)
    &&parsed.state&&typeof parsed.state==='object';
   /* Round-24: a newer export format must not import half-silently
      (unknown fields dropped) — say update first. */
   if(wrapped&&+parsed.mfExport>1){toast('الملف ده من نسخة أحدث من MF — حدّث الصفحة الأول وبعدين استورده');return}
   const rawState=wrapped?parsed.state:parsed;
   if(!rawState||typeof rawState!=='object'||Array.isArray(rawState)||
      !['xp','done','tests','srs','streak'].some(k=>k in rawState)){
    toast('ده مش ملف تقدم MF');return}
   const clean=cleanState(rawState);
   const impSettings=wrapped&&parsed.settings&&typeof parsed.settings==='object'&&!Array.isArray(parsed.settings)?parsed.settings:null;
   /* native confirm is outside the DOM, so English mode needs its
      own wording here (the summary never translated) */
   const en=siteLang==='en';
   const summary=en
    ?`Completed units: ${Object.keys(clean.done).length} · Review cards: ${Object.keys(clean.srs).length} · XP: ${clean.xp} · Streak: ${clean.streak} days · Certificates: ${Object.keys(clean.certificates).length}${impSettings?' · Site settings (language, appearance, sounds) will also be applied':''}`
    :`وحدات مكتملة: ${Object.keys(clean.done).length} · بطاقات مراجعة: ${Object.keys(clean.srs).length} · XP: ${clean.xp} · سلسلة: ${clean.streak} يوم · شهادات: ${Object.keys(clean.certificates).length}${impSettings?' · وهيتطبق معاه إعدادات الموقع (اللغة والمظهر والصوت)':''}`;
   if(!confirm((en?'Importing this progress will replace your current progress on this device.\n':'استيراد التقدم ده هيستبدل تقدمك الحالي على الجهاز ده.\n')+summary+(en?'\nAre you sure?':'\nمتأكد؟')))return;
   clean.resetAt=Date.now();state=clean;
   ['mf.pron','mf.gameBest','mf.srsDone','mf.srsDoneDay'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
   if(wrapped){if(parsed.pron&&typeof parsed.pron==='object'&&!Array.isArray(parsed.pron)){
     const pn=(x,hi)=>Number.isFinite(+x)?Math.min(hi,Math.max(0,Math.round(+x))):0;
     /* consistency: attempts 0 with best 100 / sum 1e8 imported an
        unearned best that surfaced after the first real attempt */
     const att=pn(parsed.pron.attempts,1e6);
     store.set('pron',att?{attempts:att,best:pn(parsed.pron.best,100),
      sum:Math.min(att*100,pn(parsed.pron.sum,1e8)),last:pn(parsed.pron.last,100)}
      :{attempts:0,best:0,sum:0,last:0})}
    if(parsed.gameBest&&typeof parsed.gameBest==='object'&&!Array.isArray(parsed.gameBest))
     store.set('gameBest',Object.fromEntries(Object.entries(parsed.gameBest)
      .filter(([k,v])=>/^[\w-]{1,30}$/.test(k)&&Number.isFinite(+v)).slice(0,100)
      /* dictation best is out of 10 — 1000 showed «1000/10» forever */
      .map(([k,v])=>[k,Math.min(10,Math.max(0,Math.round(+v)))])));
    const sdd=parsed.srsDoneDay;
    if(typeof sdd==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(sdd)&&sdd<=today()
     &&fmtDay(new Date(sdd+'T00:00:00'))===sdd){ /* real date, not 2026-02-31 */
     store.set('srsDoneDay',sdd);
     store.set('srsDone',Math.min(1e4,Math.max(0,Math.round(+parsed.srsDone)||0)))}
    if(impSettings){/* validated one by one; unknown values keep current */
     if(impSettings.theme==='dark'||impSettings.theme==='light'){
      document.documentElement.dataset.theme=impSettings.theme;
      const tc=document.querySelector('meta[name="theme-color"]');
      if(tc)tc.setAttribute('content',impSettings.theme==='dark'?'#0a1122':'#f7f6f2');
      persistSet('theme',impSettings.theme)}
     if(impSettings.sitelang==='en'||impSettings.sitelang==='ar'){
      siteLang=impSettings.sitelang;persistSet('sitelang',siteLang);_enFailToast=false}
     if(impSettings.explain==='fusha'||impSettings.explain==='eg'){
      explainMode=impSettings.explain;persistSet('explain',explainMode)}
     if(typeof impSettings.muted==='boolean'){
      muted=impSettings.muted;persistSet('muted',muted)}
     syncSettingsControls();syncExplainToggle()}}
   save();toast('تم استيراد التقدم');viewDashboard();
   applyExplainMode(main);applySiteLang()}).catch(()=>toast('مقدرناش نقرأ الملف'))};
 $('#resetBtn').onclick=()=>{if(confirm(siteLang==='en'?'Are you sure? All your progress will be erased.':'متأكد؟ هيتمسح كل تقدمك.')){state=cleanState({resetAt:Date.now()});['mf.pron','mf.gameBest','mf.srsDone','mf.srsDoneDay'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});save();viewDashboard()}}}

/* Study plan generated from current level + target + minutes/day (CEFR hours). */
const LEVEL_HOURS_NUM={A1:100,A2:150,B1:150,B2:200,C1:200,C2:300}; /* per-level hours; cumulative 100/250/400/600/800/1100 (CECRL spec) */
/* Round-15 finish anchor: a saved plan's finish date is fixed when
   the plan is created. Recomputing today+weeks on every render made
   the date slide forward daily for anyone who paused. With an anchor,
   the shown finish is the earlier of the anchored date and a fresh
   projection from remaining work — getting ahead pulls it earlier,
   pausing never pushes the promised date later (pace text reports
   falling behind instead). Once the anchored date has passed, the
   fresh projection takes over — an expected arrival in the past
   would be a lie. */
function planAnchorFinish(pl){if(!pl)return '';
 if(typeof pl.finish==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(pl.finish))return pl.finish;
 if(typeof pl.start==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(pl.start)&&pl.days>0){
  const d=new Date(pl.start+'T00:00:00');d.setDate(d.getDate()+pl.days);return fmtDay(d)}
 return ''}
function buildPlan(level,target,minutes,daysPerWeek,anchorFinish,startSub,targetSub){
 const li=Math.max(0,LEVELS.indexOf(level));
 /* target below the current level clamps up to it, everywhere */
 const ti=Math.max(li,LEVELS.indexOf(target));
 const levels=LEVELS.slice(li,ti+1);
 /* Plan per sub-level: start/target are sub-levels (A1.1..C2.3),
    each 4 units; the three sub-levels of a level together are the
    full 12-unit level, so no content is skipped by the split. */
 const st=parseSub(startSub)||{lv:levels[0],n:1,code:levels[0]+'.1',from:1,to:4,
  idx:LEVELS.indexOf(levels[0])*3};
 let tg=parseSub(targetSub)||{lv:levels[levels.length-1],n:3,
  code:levels[levels.length-1]+'.3',from:9,to:12,
  idx:LEVELS.indexOf(levels[levels.length-1])*3+2};
 if(tg.idx<st.idx)tg=st;
 const subBreakdown=[];
 for(let i=st.idx;i<=tg.idx;i++){const lv=LEVELS[Math.floor(i/3)],n=i%3+1;
  const from=(n-1)*4+1,to=n*4;
  const doneInSub=Array.from({length:4},(_,k)=>from+k)
   .filter(id=>state.done[lv+'-'+id]!=null).length;
  subBreakdown.push({lv,n,code:lv+'.'+n,from,to,doneUnits:doneInSub,
   remainingUnits:4-doneInSub,
   hours:Math.round(LEVEL_HOURS_NUM[lv]*(4-doneInSub)/12*10)/10})}
 const planLevels=[...new Set(subBreakdown.map(x=>x.lv))];
 const totalHours=subBreakdown.reduce((sum,x)=>sum+LEVEL_HOURS_NUM[x.lv]/3,0);
 const units=subBreakdown.length*4;
 /* Stage 82: plan from REMAINING work — units already done in the range
    shrink hours/weeks/finish instead of restarting the clock.
    Remaining hours are summed PER LEVEL: a C2 unit (~25h) is not an
    A1 unit (~8.3h), so scaling total hours by remaining/total units
    over- or under-counts depending on which levels are already done. */
 const levelBreakdown=planLevels.map(lv=>{
  const subs=subBreakdown.filter(x=>x.lv===lv);
  const doneInLevel=subs.reduce((n,x)=>n+x.doneUnits,0);
  const remainingInLevel=subs.reduce((n,x)=>n+x.remainingUnits,0);
  return{lv,doneUnits:doneInLevel,remainingUnits:remainingInLevel,
   hours:Math.round(LEVEL_HOURS_NUM[lv]*remainingInLevel/12*10)/10}});
 const doneUnits=levelBreakdown.reduce((n,x)=>n+x.doneUnits,0);
 const remainingUnits=Math.max(0,units-doneUnits);
 /* total from the exact per-level sum (breakdown hours are display-rounded) */
 const hours=remainingUnits?Math.max(1,Math.ceil(subBreakdown
  .reduce((sum,x)=>sum+LEVEL_HOURS_NUM[x.lv]*x.remainingUnits/12,0))):0;
 const perWeekHours=Math.max(.25,minutes*daysPerWeek/60);
 const weeks=remainingUnits?Math.max(1,Math.ceil(hours/perWeekHours)):0;
 const finish=new Date();finish.setDate(finish.getDate()+weeks*7);
 if(remainingUnits&&typeof anchorFinish==='string'
    &&/^\d{4}-\d{2}-\d{2}$/.test(anchorFinish)
    &&anchorFinish>=today()&&anchorFinish<fmtDay(finish)){
  const a=new Date(anchorFinish+'T00:00:00');finish.setTime(a.getTime())}
 /* daily split sums to exactly `minutes` (largest-remainder rounding) */
 const parts=[['درس جديد (مفردات + قاعدة + حوار)',.45],['مراجعة ذكية',.2],
  ['استماع ونطق',.2],['كتابة وتمارين',.15]];
 const raw=parts.map(([,f])=>minutes*f),base=raw.map(Math.floor);
 let left=minutes-base.reduce((a,b)=>a+b,0);
 raw.map((v,i)=>[v-base[i],i]).sort((a,b)=>b[0]-a[0])
  .forEach(([,i])=>{if(left>0){base[i]++;left--}});
 const split=parts.map(([label],i)=>[label,base[i]]);
 let planNext=null;
 for(const x of subBreakdown){const u=(D[x.lv]?.units||[])
   .find(u=>u.id>=x.from&&u.id<=x.to&&!state.done[x.lv+'-'+u.id]);
  if(u){planNext={lv:x.lv,u};break}}
 return{levels:planLevels,level:st.lv,target:tg.lv,startSub:st.code,
  targetSub:tg.code,subBreakdown,next:planNext,
  hours,totalHours,levelBreakdown,weeks,units,doneUnits,remainingUnits,
  finish:fmtDay(finish),
  /* fractional on purpose (0.4/week is a real pace); 3 decimals so a
     very slow plan does not collapse to 0 */
  unitsPerWeek:weeks?Math.round(remainingUnits/weeks*10000)/10000:0,split}}
function viewPlan(preset){
 const cur=state.plan||{};
 /* #/plan/<lv> (from the placement result) prefills that level even
    when an older saved plan starts elsewhere — the saved plan itself
    is only replaced when the form is submitted */
 const presetSub=parseSub(preset)?preset:(LEVELS.includes(preset)?preset+'.1':'');
 const startSubSel=presetSub||cur.startSub
  ||(cur.level?cur.level+'.1':state.startSub
  ||(state.placement?state.placement+'.1':'A1.1'));
 const startLevel=parseSub(startSubSel).lv;
 /* a saved/legacy target below the start sub-level clamps up to it */
 let targetSubSel=cur.targetSub||(cur.target?cur.target+'.3':'B2.3');
 if(parseSub(targetSubSel).idx<parseSub(startSubSel).idx)targetSubSel=startSubSel;
 const targetLevel=parseSub(targetSubSel).lv;
 /* a saved plan can carry minutes/days outside today's option
    lists (legacy/import/sync): keep its exact values as options,
    or the selects silently showed 15 min / 3 days while the plan
    below was computed from the stored values, and resubmitting
    rewrote the plan to the displayed ones */
 const curMinutes=cur.minutes||60,curDays=cur.daysPerWeek||6;
 const minuteOpts=[...new Set([15,30,45,60,90,120,curMinutes])].sort((a,b)=>a-b);
 const dayOpts=[...new Set([3,4,5,6,7,curDays])].sort((a,b)=>a-b);
 main.innerHTML=`<h2 class="title">${icon('calendar','section-icon')} خطة الدراسة</h2><div class="card narrow-card">
 <p>قولنا هتبدأ من أنهي مرحلة فرعية وعايز توصل لحد فين ووقتك اليومي، وهنعملك خطة واقعية لكل مرحلة فرعية على تقديرات الساعات الشائعة لمستويات CEFR — مش وعود فاضية. البداية حرة: مش لازم A1.1، اختر أي مرحلة من A1.1 لحد C2.3. وكل 3 مراحل فرعية (4 وحدات × 3) = المستوى الكامل 12 وحدة بمحتواه كله.</p>
 <form id="planForm" class="plan-form">
  <label>هتبدأ من مرحلة
   <select id="planLevel" aria-label="مرحلة البداية">${SUB_CODES.map(c=>{const x=parseSub(c);return `<option value="${c}" ${c===startSubSel?'selected':''}>${c} (وحدات ${x.from}–${x.to} في ${x.lv})</option>`}).join('')}</select></label>
  <label>عايز توصل لحد مرحلة
   <select id="planTarget" aria-label="المرحلة المستهدفة">${SUB_CODES.map(c=>{const x=parseSub(c);return `<option value="${c}" ${c===targetSubSel?'selected':''}>${c} (وحدات ${x.from}–${x.to} في ${x.lv})</option>`}).join('')}</select></label>
  <label>دقايق مذاكرة في اليوم
   <select id="planMinutes" aria-label="دقائق الدراسة يوميًا">${minuteOpts.map(m=>`<option value="${m}" ${m===curMinutes?'selected':''}>${m} دقيقة</option>`).join('')}</select></label>
  <label>أيام في الأسبوع
   <select id="planDays" aria-label="أيام الدراسة أسبوعيًا">${dayOpts.map(d=>`<option value="${d}" ${d===curDays?'selected':''}>${d} أيام</option>`).join('')}</select></label>
  <button class="btn gold" type="submit">اعمل خطتي</button>
 </form>
 <p class="muted">مش عارف مستواك؟ اعمل <a href="#/placement">اختبار تحديد المستوى</a> الأول وارجع.</p>
 <div id="planOut" style="margin-top:1rem"></div></div><div id="hours110"></div>`;
 const render=(startSub,targetSub,minutes,daysPerWeek,saveIt)=>{
  const level=parseSub(startSub).lv,target=parseSub(targetSub).lv;
  /* saved plan shown as-is keeps its anchored finish; submitting the
     form creates a new plan with a fresh finish from today */
  const anchor=!saveIt&&state.plan
   &&(state.plan.startSub||state.plan.level+'.1')===startSub
   &&(state.plan.targetSub||(state.plan.target||state.plan.level)+'.3')===targetSub
   &&(state.plan.minutes||60)===minutes
   &&(state.plan.daysPerWeek||6)===daysPerWeek
   ?planAnchorFinish(state.plan):'';
  const plan=buildPlan(level,target,minutes,daysPerWeek,anchor,startSub,targetSub);
  /* heading, form and saved plan all use the clamped target */
  const clamped=plan.targetSub!==targetSub;targetSub=plan.targetSub;
  const targetSel=$('#planTarget');if(targetSel&&targetSel.value!==targetSub)targetSel.value=targetSub;
  if(saveIt){const firstPlan=!(state.plan&&state.plan.level);
   state.plan={days:plan.weeks*7,
    /* fractional pace stored as-is — Math.ceil turned 0.4/week into 1 */
    perWeek:plan.unitsPerWeek,start:today(),
    level,target,startSub:plan.startSub,targetSub:plan.targetSub,
    minutes,daysPerWeek,finish:plan.finish,
    /* baseline: units done BEFORE this plan, so dashboard pace only
       counts progress made since the plan was created */
    baselineDone:plan.doneUnits,updated:Date.now()};
   state.startSub=plan.startSub;state.placement=level;state.placementAt=Date.now();
   save();if(firstPlan)addXP(5,'لعمل خطة دراسة')}
  const nxt=plan.next;
  $('#planOut').innerHTML=`<div class="plan-result">
   <h3>خطتك من ${plan.startSub} لحد ${plan.targetSub}</h3>
   ${clamped?`<p class="muted">الهدف اللي اخترته قبل مرحلة البداية، فعدّلناه لـ${plan.targetSub} — الهدف لازم يكون مرحلة البداية أو بعدها.</p>`:''}
   <div class="grid c3">
    <div class="card"><div class="stat">${plan.hours}</div>ساعة دراسة فاضلة تقريبًا (تقدير)</div>
    <div class="card"><div class="stat">${plan.weeks} أسبوع</div>بـ${minutes} دقيقة × ${daysPerWeek} أيام/أسبوع</div>
    <div class="card"><div class="stat">${plan.remainingUnits?plan.finish:'خلّصت'}</div>تاريخ الوصول المتوقع</div>
   </div>
   ${plan.remainingUnits?`<p><strong>${plan.remainingUnits} وحدة فاضلة</strong> من ${plan.units} في ${plan.subBreakdown.map(x=>x.code).join(' ← ')}${plan.doneUnits?` (خلّصت ${plan.doneUnits} منهم، والخطة محسوبة على اللي فاضل بس)`:''}، يعني حوالي
   <strong>${plan.unitsPerWeek>=.5?(Math.round(plan.unitsPerWeek*100)/100)+' وحدة في الأسبوع':'وحدة كل '+Math.round(1/Math.max(plan.unitsPerWeek,.001))+' أسابيع تقريبًا (الوحدة موسّعة وبتتذاكر على أيام)'}</strong>،
   وامتحان 60 سؤال في نهاية كل مرحلة فرعية، وامتحان مستوى في نهاية كل مستوى قبل ما تطلع للي بعده.</p>
   <ul class="score-list">${plan.subBreakdown.map(x=>`<li><span><strong>${x.code}</strong> (وحدات ${x.from}–${x.to} في ${x.lv}): ${x.remainingUnits} وحدة فاضلة${x.doneUnits?' (خلّصت '+x.doneUnits+' من 4)':''} · <a href="#/exams/${x.lv}/sub${x.n}">امتحان ${x.code}</a></span><strong>حوالي ${x.hours} ساعة</strong></li>`).join('')}</ul>`
   :'<p><strong>خلّصت كل وحدات الخطة دي!</strong> اختر هدف أعلى أو حافظ على مستواك بالمراجعة والامتحانات.</p>'}
   <h2 class="h3like">يومك الدراسي (${minutes} دقيقة) يتقسم كده</h2>
   <ul class="score-list">${plan.split.map(([label,m])=>`<li><span>${label}</span><strong>${m} دقيقة</strong></li>`).join('')}</ul>
   <h2 class="h3like">أسبوعك</h2>
   <ol class="roadmap">
    <li><b>١</b><div>أيام الدرس: وحدة جديدة بالترتيب من خطة مستواك، بخطواتها المرقمة من فوق لتحت.</div></li>
    <li><b>٢</b><div>كل يوم: المراجعة الذكية الأول قبل أي درس جديد، عشان الكلمات ما تتنسيش.</div></li>
    <li><b>٣</b><div>يوم في الأسبوع: استماع ونطق بس — حوارات الدروس بصوتها ومدرب النطق بمستواك.</div></li>
    <li><b>٤</b><div>آخر الأسبوع: اختبار الوحدة، ولو أقل من 70% أعد الدرس قبل ما تكمل.</div></li>
   </ol>
   ${nxt?`<p><a class="btn gold" href="#/lesson/${nxt.lv}/${nxt.u.id}">ابدأ من خطوتك الجاية: ${subCode(nxt.lv,nxt.u.id)} · ${nxt.lv} وحدة ${nxt.u.id}</a></p>`:''}
  </div>`;
  /* the guided-hours programme below follows the generated plan's
     level — it used to stay on the entry level after submitting a
     plan for another one */
  renderHours110(level)};
 $('#planForm').onsubmit=e=>{e.preventDefault();
  render($('#planLevel').value,$('#planTarget').value,+$('#planMinutes').value,+$('#planDays').value,true)};
 $('#planLevel').onchange=e=>renderHours110(parseSub(e.target.value).lv);
 /* a saved plan with no stored minutes (legacy) still shows, on
    the same 60/6 defaults the dashboard computes it with — it
    used to render nothing until resubmitted, which reset its
    start/baseline/finish */
 if(cur.level&&!presetSub)render(cur.startSub||cur.level+'.1',
  cur.targetSub||(cur.target||'B2')+'.3',curMinutes,curDays,false);
 else renderHours110(startLevel)}

/* Stage 110: guided-hours program — weekly routine + 12-week milestones
   per level, hours summed from timed sessions (data/hours110.js). */
function renderHours110(lv){lv=LEVELS.includes(lv)?lv:'A1';
 const box=$('#hours110');if(!box)return;
 box.dataset.hlv=lv;
 const H=window.MF_HOURS110;
 if(!H){box.innerHTML='<section class="block"><p class="muted" data-load-wait-soft>برنامج الساعات الموجهة بيتحمل…</p></section>';
  /* load it here too: the router's lazy re-render is skipped once
     the learner has touched the form, which left this placeholder
     up for the whole visit on a slow connection */
  loadLazy('hours110').then(ok=>{if(!box.isConnected||box.dataset.hlv!==lv)return;
   if(ok)renderHours110(lv);
   else box.innerHTML='<section class="block"><p class="muted">البرنامج ما اتحمّلش — اتأكد من النت وحدّث الصفحة.</p></section>'});
  return}
 const L=H.levels[lv]||H.levels.A1;
 const days=[...new Set(L.weeklyRoutine.map(r=>r.dayAr))];
 box.innerHTML=`<section class="block"><h2 class="title">${icon('clock','section-icon')} ${esc(H.titleAr)}</h2>
 <p class="muted">${esc(H.introAr)}</p>
 <p class="muted">البرنامج ده حمل ثابت: ${L.weeklyMinutes} دقيقة في الأسبوع على 6 أيام. لو وقتك مختلف، امشِ على دقايق خطتك فوق وخد من البرنامج ترتيب الجلسات بس — عدد الأسابيع هيتغيّر على قد وقتك.</p>
 <nav class="filter-pills" aria-label="اختر المستوى">${LEVELS.map(l=>`<button type="button" data-hlv="${l}" aria-pressed="${l===lv}">${l}</button>`).join('')}</nav>
 <div class="grid c3">
  <div class="card"><div class="stat">${L.totalGuidedHours}</div>ساعة تدريب موجهة للمستوى ${lv}</div>
  <div class="card"><div class="stat">${L.totalWeeks} أسبوع</div>بـ${L.weeklyMinutes} دقيقة في الأسبوع (${L.studyDaysPerWeek} أيام، والراحة ${esc(L.restDayAr)})</div>
  <div class="card"><div class="stat">${L.cumulativeGuidedHoursFromZero}</div>ساعة تراكمية من الصفر لحد نهاية ${lv}</div>
 </div>
 <p class="muted">${esc(L.hoursFormulaAr)}</p>
 <h2 class="h3like">روتين أسبوعك في ${lv} — جلسة جلسة</h2>
 ${days.map(d=>`<div class="card hours-day"><h3>${esc(d)} <span class="pill">${L.weeklyRoutine.filter(r=>r.dayAr===d).reduce((n,r)=>n+r.minutes,0)} دقيقة</span></h3>
  <ul class="score-list">${L.weeklyRoutine.filter(r=>r.dayAr===d).map(r=>`<li><span><strong>${esc(r.titleAr)}</strong> (${esc(r.skillAr)}) — <span>${esc(r.instructionAr)}</span> <a href="${esc(r.route)}">افتح ←</a></span><strong>${r.minutes} د</strong></li>`).join('')}</ul></div>`).join('')}
 <h2 class="h3like">مراحل أول 12 أسبوع في ${lv}</h2>
 <ol class="roadmap">${L.milestones12.map(m=>`<li><b>${m.week}</b><div><strong>${esc(m.focusAr)}</strong><br>${esc(m.goalAr)}<br><span class="muted">فحص الأسبوع: <span>${esc(m.checkAr)}</span></span> <a href="${esc(m.route)}">ابدأ ←</a></div></li>`).join('')}</ol>
 <p>${esc(L.continuationAr)}</p>
 <p><strong>الهدف النهائي — الأسبوع ${L.finalMilestone.week}:</strong> ${esc(L.finalMilestone.goalAr)}<br><span class="muted">فحصه: ${esc(L.finalMilestone.checkAr)}</span></p>
 <p class="muted">${esc(L.honestyAr)}</p>
 <p><a class="btn gold" href="${esc(L.finalMilestone.route)}">امتحان نهاية مستوى ${lv}</a></p></section>`;
 /* re-rendering replaced the clicked pill, dropping keyboard focus
    to the page top — put it back on the selected level */
 box.querySelectorAll('[data-hlv]').forEach(b=>b.onclick=()=>{renderHours110(b.dataset.hlv);
  const nb=box.querySelector(`[data-hlv="${b.dataset.hlv}"]`);
  if(nb)nb.focus({preventScroll:true})})}
const decQ=a=>{try{return decodeURIComponent(a||'')}catch(e){return a||''}};
function viewSearch(initialQ){main.innerHTML=`<div class="narrow-page"><h2 class="title">${icon('search','section-icon')} البحث</h2>
 <p class="muted">دوّر على أي كلمة أو عبارة بالفرنساوي أو العربي — البحث بيشمل كلمات وحدات المنهج وعباراتها وتعبيراتها الاصطلاحية والعامية وسجلات الكلام وملاحظاتها الثقافية ونصوص المكتبة والوحدات والقواعد، وبيشتغل من غير همزات.</p>
 <input id="siteQ" type="search" maxlength="80" placeholder="ابحث في الكلمات والعبارات والوحدات والقواعد…" aria-label="بحث في الموقع" value="${esc(initialQ||'')}">
 <div class="search-examples" aria-label="أمثلة بحث جاهزة"><span class="muted">جرّب:</span>${['café','قهوة','merci','مدرسة','bonjour'].map(q=>`<button type="button" class="chip" data-q="${q}">${q}</button>`).join('')}</div>
 <p id="searchStatus" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"></p><div id="searchOut" style="margin-top:1rem"></div></div>`;
 let enTried=false;
 const run=()=>{const q=$('#siteQ').value.trim();
  const status=m=>{const el=$('#searchStatus');if(el)el.textContent=m};
  if(!q){status('');$('#searchOut').innerHTML='';return}
  if(q.length<2&&!/[a-zà-ÿ\u0600-\u06FF0-9]/i.test(q)){status('');
   $('#searchOut').innerHTML='<p class="muted">اكتب حرف على الأقل عشان البحث يبدأ.</p>';return}
  const{words,phrases,top}=dictSearch(q,'');
  const libHits=libSearch(q);
  /* build256: units+grammar merged and ranked (grammar Arabic
     titles were not searched at all here: الماضي/النفي/سؤال
     missed unit rules; counts/caps disagreed with what rendered). */
  const ug=[];
  if(!SEARCH_STOP.has(foldQ(q))){
   allUnits().forEach(({lv,u})=>{
    const topicS=Math.max(
     gramScore(u.titleFr||'',u.titleAr,'','',q),
     gramScore(u.grammar.title,u.grammar.titleAr,u.grammar.when,u.grammar.form,q));
    if(topicS>0)ug.push({score:topicS,lv,html:`<p><a href="#/lesson/${lv}/${u.id}">${lv} · وحدة ${u.id}: ${esc(u.titleAr)}</a> — قاعدة <span class="fr" lang="fr">${esc(u.grammar.title)}</span> — ${escAr(u.grammar.titleAr)}</p>`})});
   for(const lv of LEVELS){
    (((window.MF_FOUND35||{})[lv]||{}).grammar||[]).forEach(g=>{
     const s=gramScore(g.t,g.ta,g.ex,'',q);
     if(s>0)ug.push({score:s,lv,html:`<p><a href="#/foundation/${lv}">${lv} · إكمال: ${escAr(g.ta)}</a> — قاعدة <span class="fr" lang="fr">${esc(g.t)}</span></p>`})});
    (((window.MF_GRAM75||{})[lv])||[]).forEach(g=>{
     const s=gramScore(g.t,g.ta,g.when,g.form,q);
     if(s>0)ug.push({score:s,lv,html:`<p><a href="#/foundation/${lv}">${lv} · إكمال: ${escAr(g.ta)}</a> — قاعدة <span class="fr" lang="fr">${esc(g.t)}</span></p>`})})}
   ug.sort((a,b)=>b.score-a.score||LEVELS.indexOf(a.lv)-LEVELS.indexOf(b.lv));
   if(ug.length&&ug[0].score>=84)
    for(let i=ug.length-1;i>=0;i--)if(ug[i].score<61)ug.splice(i,1)}
  /* build256: English query in AR mode — weak/no Latin hit loads
     English meanings once (cat/coffee hit curated synonyms). */
  if(/[a-z]/i.test(q)&&!/[؀-ۿ]/.test(q)&&!enDict()&&!enTried&&(top||0)<80){
   enTried=true;ensureEnDict().then(ok=>{
    if(ok&&$('#siteQ')&&$('#siteQ').value.trim()===q)run()})}
  if(!words.length&&!phrases.length&&!libHits.length&&!ug.length){
   /* build256: no false empty state while data is still loading */
   if(!dictDataReady()){status('بيحمّل بيانات البحث');
    $('#searchOut').innerHTML='<p class="muted">بيحمّل بيانات البحث…</p>';return}
   status('مفيش نتائج عن '+q);
   const sug=dictSuggest(q);
   $('#searchOut').innerHTML=`<section class="empty-state"><span class="empty-icon">${icon('search')}</span>
   <h3>مفيش نتائج عن «${esc(q)}»</h3>
   ${sug.length?`<p class="muted">قصدك:</p><div class="search-examples">${sug.map(x=>`<button type="button" class="chip" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}
   <p class="muted">جرّب كلمة أقصر، أو من غير همزات، أو بالعربي بدل الفرنساوي (والعكس).</p>
   <p><a class="btn gold" href="#/vocab/${encodeURIComponent(q)}">دوّر عنها في القاموس الكبير</a></p></section>`;
   $$('#searchOut [data-q]').forEach(b=>b.onclick=()=>{
    $('#siteQ').value=b.dataset.q;run();$('#siteQ').focus()});
   return}
  /* cap every section — hundreds of tab stops otherwise */
  status(`نتائج البحث عن ${q}: ${words.length} كلمة و${phrases.length} عبارة و${libHits.length} من المكتبة و${ug.length} وحدة وقاعدة`);
  const more=(n,shown)=>n>shown?` <span class="muted">(عرض أول ${shown} — اكتب أكتر عشان تضيّق النتائج)</span>`:'';
  const LIB_SHORT={stories:'قصة',conversations:'محادثة',readings:'قراءة'};
  $('#searchOut').innerHTML=`
  ${words.length?`<h3>كلمات (${words.length})${more(words.length,30)}</h3>${words.slice(0,30).map(w=>`<p class="search-hit"><span class="fr" lang="fr"><strong>${esc(frOf(w))}</strong></span> <span class="fr" lang="fr">${esc(w.ipa||'')}</span> — ${esc(w.ar)} <span class="pill">${w.lv}</span> ${w.unit?`<a href="#/lesson/${w.lv}/${w.unit}">وحدة ${w.unit}</a>`:'<span class="pill">أساسيات</span>'} ${speakBtn(w.base,w.audio,w.fr)}</p>`).join('')}`:''}
  ${phrases.length?`<h3>عبارات وتعبيرات وعامية وثقافة (${phrases.length})${more(phrases.length,20)}</h3>${phrases.slice(0,20).map(p=>`<p class="search-hit"><span class="pill">${esc(p.kind)}</span>${p.reg?` <span class="pill gold">${esc(p.reg)}</span>`:''} <span class="fr" lang="fr"><strong>${esc(p.fr)}</strong></span> — ${esc(p.ar)} <span class="pill">${p.lv}</span> ${speakBtn(p.fr,'',p.fr)}</p>`).join('')}`:''}
  ${libHits.length?`<h3>من المكتبة (${libHits.length})${more(libHits.length,20)}</h3>${libHits.slice(0,20).map(h=>`<p><span class="pill">${h.lv}</span> <span class="pill">${LIB_SHORT[h.kind]}</span> <a href="${h.href}"><span class="fr" lang="fr"><strong>${esc(h.t)}</strong></span> — ${esc(h.ta)}</a></p>`).join('')}`:''}
  ${ug.length?`<h3>وحدات وقواعد (${ug.length})${more(ug.length,20)}</h3>${ug.slice(0,20).map(x=>x.html).join('')}`:''}`};
 let deb;$('#siteQ').oninput=()=>{clearTimeout(deb);deb=setTimeout(run,120)};
 /* round29 keyboard: ArrowDown input->results, arrows move between result links */
 $('#siteQ').addEventListener('keydown',e=>{if(e.key!=='ArrowDown')return;
  const a=$('#searchOut a');if(a){e.preventDefault();a.focus()}});
 $('#searchOut').addEventListener('keydown',e=>{
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
  const as=$$('#searchOut a'),i=as.indexOf(document.activeElement);if(i<0)return;
  e.preventDefault();(as[i+(e.key==='ArrowDown'?1:-1)]||$('#siteQ')).focus()});
 $$('.search-examples [data-q]').forEach(b=>b.onclick=()=>{$('#siteQ').value=b.dataset.q;run();$('#siteQ').focus()});
 if(initialQ)run();
 Promise.all(['foundA','foundB','foundC','gram75'].map(loadLazy)).then(()=>{if($('#siteQ')&&$('#siteQ').value.trim())run()});
 if(!dictDataReady())ensureDictData().then(()=>{if($('#siteQ')&&$('#siteQ').value.trim())run()})}
function viewAbout(){main.innerHTML=`<div class="card narrow-card"><h2 class="title">عن MF</h2>
 <p>MF موقع مجاني بالكامل لتعليم الفرنسية للناطقين بالعربية، من الصفر (A1) إلى الإتقان (C2)، وفق الإطار الأوروبي المرجعي CEFR.</p>
 <p>72 وحدة، 10878 صيغة ومدخلًا فريدًا بصوت فرنسي مولّد آليًا واضح (مش تسجيلات بشرية)، قواعد مشروحة بالعربي، حوارات وقراءة وكتابة وتحدث، تمارين بتصحيح فوري، مراجعة ذكية، وامتحانات محاكاة على نمط DELF وDALF.</p>
 <h3 class="title">مستويات CEFR: هتقدر تعمل إيه؟</h3>
 <ul><li><strong>A1:</strong> تعرّف بنفسك وتسأل وتجاوب عن معلومات بسيطة لو اللي قدامك بيتكلم ببطء.</li>
 <li><strong>A2:</strong> تتعامل في مواقف يومية بسيطة: شراء، عيلة، شغل، وصف مكانك.</li>
 <li><strong>B1:</strong> تفهم النقط الأساسية في كلام واضح عن موضوعات مألوفة، وتسافر وتكتب نصًا مترابطًا وتقول رأيك بسبب.</li>
 <li><strong>B2:</strong> تتكلم مع ناطقين بطلاقة من غير مجهود كبير، وتفهم نصوص معقدة وتدافع عن وجهة نظرك.</li>
 <li><strong>C1:</strong> تفهم نصوصًا طويلة وصعبة ومعاني ضمنية، وتستخدم الفرنسية بمرونة في الدراسة والشغل.</li>
 <li><strong>C2:</strong> تفهم تقريبًا كل اللي بتسمعه وتقراه، وتلخص من مصادر مختلفة وتعبّر بدقة عن فروق المعنى الدقيقة.</li></ul>
 <p>مهارة الوساطة جزء من CEFR الحديث: تنقل معنى من مصدر لشخص تاني — تلخّص، تشرح، تقارن بين رأيين، وتركّب synthèse. كل وحدة فيها خطوة وساطة على قد مستواها بعد تحدي الإنتاج.</p>
 <p>بصراحة: MF يبني أساسك ويدربك لحد محتوى C2، بس المستويات العالية B2–C2 محتاجة كمان قراءة واستماع أصيلين وكتابة ومحادثة بتصحيح بشري بره الموقع، وامتحانات الموقع محاكاة تدريبية.</p>
 <p>مفيش اشتراكات ولا إعلانات، وتسجيل الدخول اختياري — من غيره تقدمك بيتحفظ على جهازك انت بس.</p>
 <p><a class="btn gold" href="#/placement">ابدأ باختبار المستوى</a></p></div>`}
function viewPrivacy(){main.innerHTML=`<div class="card narrow-card"><h2 class="title">الخصوصية</h2>
 <p>تقدر تستخدم MF بالكامل من غير حساب، ومفيش إعلانات. بنستخدم Google Analytics عشان نعرف عدد الزوار والصفحات الأكثر استخدامًا ونحسّن الموقع.</p>
 <ul><li>من غير تسجيل دخول: تقدمك (XP، الوحدات، بطاقات المراجعة) محفوظ في متصفحك بس عبر localStorage، ومش بيغادر جهازك.</li>
 <li>تسجيل الدخول بحساب Google اختياري: لو سجّلت، تقدمك بيتحفظ في حسابك الخاص عشان تكمل من أي جهاز ومش بيظهر لحد. اسمك وصورتك من Google (أو اختيارك) ونبذتك ظاهرة للزوار في ملفك العام، وإيميلك مش بيظهر أبدًا لأي حد.</li>
 <li>مصحح الكتابة: النص مش بيتبعت أثناء الكتابة. عند الضغط على «صحّح كتابتي» بس، النص بيتبعت إلى خدمة <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a> عشان ترجع ملاحظات التصحيح، ونصك محفوظ ضمن تقدمك (جهازك/حسابك). لو مفيش نت أو الخدمة رفضت، الفحص بيكمل بالقواعد المحلية وبيظهر تنبيه إن الفحص محدود.</li>
 <li>تدريب النطق بيستخدم خدمة التعرف على الكلام في متصفحك (في كروم الصوت بيتبعت لخوادم Google عشان يتحول لنص) — MF نفسه مش بيحفظ أي تسجيل صوتي. ولو ملف صوت فشل، صوت متصفحك بينطق النص.</li>
<li>لو استخدمت خريجو MF: اسمك وصورتك وبايو وطلبات المحادثة والرسائل والبلاغات بتتحفظ في حسابك على Firebase عشان التواصل يشتغل، ومكالمة الفيديو نفسها مباشرة بينك وبين الطرف التاني ومش بتتسجل، وIP جهازك بيظهر للطرف التاني، وإشارات بدء المكالمة بتعدي على Firebase وخدمة STUN من Google بتساعد المتصفحين يوصلوا لبعض. إدارة MF تقدر تراجع المحادثات والبلاغات عند الحاجة للحماية والإشراف.</li>
 <li>تقدر تصدّر تقدمك أو تمسحه في أي وقت من <a href="#/dashboard">لوحة التقدم</a>، وتقدر تحذف حسابك نهائيًا من ملفك الشخصي — بيتمسح ملفك العام وتقدمك المتزامن، والرسائل اللي بعتها بتفضل عند الطرف التاني.</li>
 <li>إحصائيات الزيارة: Google Analytics بيجمع بيانات زي الصفحات اللي زرتها، مصدر الزيارة، نوع الجهاز والمتصفح، ومدة الاستخدام، وبيستخدم ملفات تعريف ارتباط (Cookies). MF مش بيبعت اسمك أو إيميلك أو تقدمك التعليمي إلى Google Analytics. تقدر تمنع ملفات تعريف الارتباط من إعدادات متصفحك، وسياسة Google موجودة هنا: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">سياسة خصوصية Google</a>.</li>
 <li>الخطوط بتتحمل من Google Fonts عند توفر الإنترنت، والموقع يشتغل من غيرها.</li></ul></div>`}
function viewCredits(){main.innerHTML=`<div class="card narrow-card credits-card"><h2 class="title">المصادر والتراخيص</h2>
 <table class="credits-table"><thead><tr><th>العنصر</th><th>المصدر</th><th>الترخيص</th></tr></thead><tbody>
 <tr><td>المحتوى التعليمي (مفردات، قواعد، حوارات)</td><td>محتوى أصلي مكتوب لموقع MF</td><td>أصلي</td></tr>
 <tr><td>الصوت الفرنسي — الكلمات والجمل والقراءة والمتحدثة الأولى في الحوارات</td><td>Piper TTS — صوت fr_FR-siwis (مدوّنة SIWIS، جامعة إدنبرة)</td><td>CC BY 4.0 (بيانات الصوت)</td></tr>
 <tr><td>الصوت الفرنسي — المتحدث الثاني في الحوارات</td><td>Piper TTS — صوت fr_FR-gilles (CSS10 / LibriVox، قراءة Gilles G. Le Blanc)</td><td>CC0 (بيانات الصوت)</td></tr>
 <tr><td>محرك توليد الصوت</td><td>Piper (استُخدم محليًا لتوليد الملفات، ولا يُشحن مع الموقع)</td><td>MIT</td></tr>
 <tr><td>قاموس النطق الحر (70,000 صيغة فرنسية)</td><td>Lexique 3.83 — New, Pallier, Brysbaert &amp; Ferrand (lexique.org)، قائمة مشتقة من أكثر الصيغ تكرارًا</td><td>CC BY-SA 4.0</td></tr>
 <tr><td>القاموس الكبير (2,111,644 صيغة ومدخل فرنساوي)</td><td>ويكشنري الفرنسي Wiktionnaire ومساهموه، واستخراج kaikki.org/wiktextract من Wiktionary، وLexique 3.83 — قائمة مشتقة ومدمجة</td><td>CC BY-SA 4.0</td></tr>
 <tr><td>تصحيح الكتابة عند الضغط على الزرار</td><td>LanguageTool (languagetool.org) — خدمة خارجية مجانية</td><td>خدمة خارجية</td></tr>
 <tr><td>إحصائيات الزيارة</td><td>Google Analytics — خدمة خارجية مجانية</td><td>خدمة خارجية</td></tr>
 <tr><td>خط Playfair Display (الشهادة)</td><td>Google Fonts</td><td>SIL Open Font License</td></tr>
 <tr><td>خط Cairo</td><td>Google Fonts</td><td>SIL Open Font License</td></tr>
 <tr><td>خطا Fraunces وInter</td><td>Google Fonts</td><td>SIL Open Font License</td></tr>
 <tr><td>صور باريس والمكتبة والمذاكرة</td><td>Unsplash (images.unsplash.com) — صور حقيقية لمصورين مستقلين</td><td>Unsplash License (استخدام مجاني)</td></tr>
 <tr><td>الشعار والأيقونات</td><td>شعار أصلي للموقع، وأيقونات SVG مرسومة للموقع</td><td>أصلي</td></tr>
 </tbody></table><p class="muted">العناصر دي مستخدمة بتراخيصها المذكورة فوق. لا توجد واجهات برمجة مدفوعة؛ الخدمات الخارجية المجانية مذكورة فوق وفي صفحة الخصوصية.</p></div>`}
function viewCulture(lv){const cur=LEVELS.includes(lv)?lv:(state.placement||'A1');
 if(!window.MF_CULTURE){main.innerHTML=`<h2 class="title">${icon('globe','section-icon')} تعبيرات وثقافة فرانكفونية</h2><p class="muted" data-load-wait>التعبيرات بتتحمل…</p>`;return}
 const C=(window.MF_CULTURE||{})[cur]||{idioms:[],notes:[]};
 main.innerHTML=`<h2 class="title">${icon('globe','section-icon')} تعبيرات وثقافة فرانكفونية</h2>
 <p class="muted">192 تعبيرًا اصطلاحيًا و96 تعبير عامية وسجلات كلام و48 ملاحظة ثقافية عن فرنسا والعالم الناطق بالفرنساوي — 32 تعبيرًا و16 عامية و8 ملاحظات في كل مستوى، مرتبة على مستواك، وكل فرنساوي فيها بصوته المولّد.</p>
 <nav class="filter-pills" aria-label="اختر المستوى">${LEVELS.map(l=>`<a class="btn small ${l===cur?'gold':'ghost'}" href="#/culture/${l}" ${l===cur?'aria-current="page"':''}>${l}</a>`).join('')}</nav>
 <section class="block"><h3 class="title">${icon('message','section-icon')} تعبيرات مستوى ${cur} (${C.idioms.length})</h3>
 <ul class="extra-list">${C.idioms.map(id=>`<li class="extra-phrase"><div>
  <span class="fr" lang="fr"><strong>${esc(id[0])}</strong></span> — ${esc(id[1])}<br>
  <span class="fr muted" lang="fr">${esc(id[2])}</span><br><span class="muted">${esc(id[3])}</span></div>
  <span class="idiom-audio"><span class="va-label">التعبير</span>${speakBtn(id[0])}<span class="va-label">المثال</span>${speakBtn(id[2])}</span></li>`).join('')}</ul></section>
 <section class="block"><h3 class="title">${icon('globe','section-icon')} ثقافة وعالم فرانكفوني — ${cur} (${C.notes.length})</h3>
 <div class="grid c2">${C.notes.map(n=>`<article class="card culture-note"><h3>${esc(n[0])}</h3>
  <p class="fr" lang="fr"><strong>${esc(n[1])}</strong></p>${speakBtn(n[1])}
  <p>${esc(n[2])}</p></article>`).join('')}</div></section>
 <section class="block"><h3 class="title">${icon('message','section-icon')} عامية وسجلات الكلام — ${cur} (${((window.MF_SLANG||{})[cur]||[]).length})</h3>
 <p class="muted">ازاي الكلام بيتقال فعلًا بين الناس، وفرق الرسمي عن العامي، عشان تفهم وماتستخدمش العامي في مكان رسمي.</p>
 <ul class="extra-list">${((window.MF_SLANG||{})[cur]||[]).map(x=>`<li class="extra-phrase"><div>
  <span class="fr" lang="fr"><strong>${esc(x.fr)}</strong></span> <span class="pill gold">${esc(x.reg)}</span> — ${esc(x.ar)}<br>
  <span class="fr muted" lang="fr">${esc(x.ex)}</span><br><span class="muted">${esc(x.exAr)}</span></div>
  <span class="idiom-audio"><span class="va-label">التعبير</span>${speakBtn(x.fr)}<span class="va-label">المثال</span>${speakBtn(x.ex)}</span></li>`).join('')}</ul></section>
 <p><a class="btn ghost" href="#/level/${cur}">ارجع لخطة مستوى ${cur}</a></p>`}

/* ===== Stage 27/28: library — organized shelves: levels → categories → texts ===== */
const LIB_KINDS={stories:['قصص وروايات قصيرة','book','قصص أصلية متدرجة على مستواك، من حكايات قصيرة لرواية قصيرة كاملة.'],
 conversations:['محادثات','message','حوارات مواقف حقيقية بصوتين، سطر بسطر مع الترجمة.'],
 readings:['نصوص قراءة','file','نصوص عن الثقافة والحياة اليومية والعالم الفرنكوفوني.']};
const libWordsOf=it=>it.paras?it.paras.reduce((n,p)=>n+p[0].split(/\s+/).length,0)
 :(it.lines||[]).reduce((n,l)=>n+l[1].split(/\s+/).length,0);
const libCount=(lv,k)=>((window.MF_LIBRARY||{})[lv]||{})[k]?.length||0;
function libBookHTML(lv,kind,it,idx){
 const words=libWordsOf(it),mins=Math.max(1,Math.round(words/90));
 return `<a class="lib-book" href="#/library/${lv}/${kind}/${idx}">
  <span class="lib-cover cov-${kind}"><span class="lib-cover-icon">${icon(LIB_KINDS[kind][1])}</span>
   <span class="lib-cover-lv" lang="fr">${lv}</span>
   <span class="lib-cover-title fr" lang="fr">${esc(it.t)}</span></span>
  <span class="lib-book-in"><strong>${esc(it.ta)}</strong>
   <span class="lib-book-meta">${icon('clock')} حوالي ${mins} دقائق قراءة واستماع · ${words} كلمة</span>
   <span class="lib-book-meta">${icon('headphones')} صوت مولّد · ${icon('languages')} ترجمة عربية · ${icon('target')} أسئلة فهم</span>
   <span class="text-link">اقرأ واسمع ←</span></span></a>`}
function libShelfHTML(lv,kind,limit){
 const items=((window.MF_LIBRARY||{})[lv]||{})[kind]||[];
 const shown=limit?items.slice(0,limit):items;
 return `<section class="lib-shelf" aria-label="${LIB_KINDS[kind][0]} ${lv}">
  <div class="lib-shelf-head"><span class="lib-shelf-icon">${icon(LIB_KINDS[kind][1])}</span>
   <div><h3>${LIB_KINDS[kind][0]} <span class="pill" lang="fr">${lv}</span></h3>
   <p class="muted">${LIB_KINDS[kind][2]}</p></div>
   <span class="lib-shelf-count">${items.length} نص</span></div>
  <div class="lib-grid">${shown.map((it,i)=>libBookHTML(lv,kind,it,i)).join('')}</div>
  ${limit&&items.length>limit?`<p class="lib-more"><a class="btn ghost" href="#/library/${lv}/${kind}">عرض كل ${LIB_KINDS[kind][0]} ${lv} (${items.length})</a></p>`:''}
 </section>`}
function libCrumbs(parts){return `<nav class="crumbs" aria-label="مسار التنقل">${parts.map((p,i)=>
 i===parts.length-1?`<span aria-current="page">${p[0]}</span>`:`<a href="${p[1]}">${p[0]}</a><span aria-hidden="true">${siteLang==='en'?'›':'‹'}</span>`).join('')}</nav>`}
function mergeLibraryExtra(){window.MF_LIBRARY=window.MF_LIBRARY||{};
 for(const X of [window.MF_LIBRARY_EXTRA,window.MF_LIBRARY31,window.MF_LIBRARY51,window.MF_LIBRARY73,window.MF_LIBRARY110]){if(!X||X._merged)continue;
  for(const lv of Object.keys(X)){window.MF_LIBRARY[lv]=window.MF_LIBRARY[lv]||{};
   for(const k of Object.keys(X[lv])){window.MF_LIBRARY[lv][k]=[...(window.MF_LIBRARY[lv][k]||[]),...X[lv][k]]}}
  X._merged=true}}
const libWordsTotal=lv=>Object.values((window.MF_LIBRARY||{})[lv]||{}).flat().reduce((n,it)=>n+libWordsOf(it),0);
function viewLibrary(lv,kind,idx){mergeLibraryExtra();
 const LIB=window.MF_LIBRARY||{};
 /* Round-34 slow network: counts are 0 until the library files land
    — show an honest ellipsis instead of fake zeros (culture, r33). */
 const libLoaded=Object.keys(LIB).length>0;
 const cnt=n=>libLoaded?n:'…';
 /* Landing: looks like a library, organized by level shelves */
 if(!lv||!LEVELS.includes(lv)){
  const mine=state.placement||'A1';
  main.innerHTML=`
  <section class="lib-hero">
   <img src="assets/photos/library.webp" srcset="assets/photos/library-480.webp 480w, assets/photos/library-sm.webp 800w, assets/photos/library.webp 1600w" sizes="100vw" alt="مكتبة كبيرة مليانة كتب" width="1600" height="938" fetchpriority="high" decoding="async">
   <div class="lib-hero-shade"></div>
   <div class="lib-hero-in"><p class="lib-hero-eyebrow">${icon('book')} مكتبة MF</p>
    <h1>مكتبة فرنسية كاملة،<br>مرتبة على مستواك</h1>
    <p>قصص وروايات قصيرة ومحادثات ونصوص قراءة أصلية من A1 لحد C2 — كل نص بصوت فرنسي مولّد وترجمة عربية وأسئلة فهم.</p>
    <div class="hero-cta"><a class="btn gold big" href="#/library/${mine}">ادخل رف مستواك ${mine}</a>
    <a class="btn glass big" href="#/placement">مش عارف مستواك؟ اعرفه الأول</a></div>
   </div></section>
  <section class="block"><h2 class="title big-title">${icon('search','section-icon')} دوّر في المكتبة</h2>
   <input id="libQ" type="search" maxlength="80" placeholder="ابحث بعنوان النص أو موضوعه… (café أو قهوة أو voyage أو سفر)" aria-label="بحث في المكتبة">
   <p class="muted" id="libCount" aria-live="polite"></p><div id="libOut"></div></section>
  <section class="block"><h2 class="title big-title">${icon('layers','section-icon')} امشِ في المكتبة بالترتيب</h2>
   <ol class="roadmap lib-steps">
    <li><b>١</b><div><strong>اختر مستواك</strong> من الرفوف اللي تحت (A1 للمبتدئ خالص، واطلع بالترتيب).</div></li>
    <li><b>٢</b><div><strong>اختر القسم:</strong> قصص، أو محادثات، أو نصوص قراءة.</div></li>
    <li><b>٣</b><div><strong>اقرأ واسمع</strong> النص فقرة فقرة، وبص على الترجمة، وحل أسئلة الفهم في الآخر.</div></li>
   </ol></section>
  <section class="block"><h2 class="title big-title">${icon('book','section-icon')} رفوف المستويات</h2>
   <div class="lib-levels">${LEVELS.map(l=>{const m=LEVEL_META[l];
    return `<a class="lib-level" href="#/library/${l}">
     <span class="lib-level-icon">${icon(m.icon)}</span>
     <span class="lib-level-code" lang="fr">${l}</span>
     <strong>${D[l].nameAr}</strong>
     <span class="lib-level-counts">${icon('book')} ${cnt(libCount(l,'stories'))} قصص · ${icon('message')} ${cnt(libCount(l,'conversations'))} محادثات · ${icon('file')} ${cnt(libCount(l,'readings'))} قراءة</span>
     <span class="muted">${cnt(libWordsTotal(l).toLocaleString(siteLang==='en'?'en-US':'ar-EG'))} كلمة فرنسية بصوتها وترجمتها</span>
     <span class="text-link">ادخل رف ${l} ←</span></a>`}).join('')}
   </div></section>
  <section class="block"><h2 class="title big-title">${icon('sparkle','section-icon')} أقسام المكتبة</h2>
   <div class="tools bento-grid">${Object.keys(LIB_KINDS).map(k=>`
    <a class="tool reveal" href="#/library/${mine}/${k}"><span class="tool-icon">${icon(LIB_KINDS[k][1])}</span>
     <h3>${LIB_KINDS[k][0]}</h3><p>${LIB_KINDS[k][2]}</p>
     <span class="text-link">${cnt(LEVELS.reduce((n,l)=>n+libCount(l,k),0))} ${siteLang==='en'?'texts, all levels, from':'نص على الست مستويات — ابدأ من'} ${mine} ${siteLang==='en'?'→':'←'}</span></a>`).join('')}
   </div></section>`;
  /* build256: library page had no search at all — ranked title/
     vocab/body search (libSearch) with an honest empty state. */
  const libRun=()=>{const q=$('#libQ').value.trim();const out=$('#libOut');
   if(!q){out.innerHTML='';$('#libCount').textContent='';return}
   const hits=libSearch(q);
   $('#libCount').textContent=hits.length
    ?`${hits.length} نص مطابق${hits.length>24?' — عرض أول 24، اكتب أكتر عشان تضيّق النتائج':''}`
    :'مفيش نصوص مطابقة';
   out.innerHTML=hits.length
    ?`<div class="lib-grid">${hits.slice(0,24).map(h=>libBookHTML(h.lv,h.kind,h.it,h.i)).join('')}</div>`
    :`<section class="empty-state"><span class="empty-icon">${icon('search')}</span>
     <h3>مفيش نصوص عن «${esc(q)}»</h3>
     <p class="muted">جرّب كلمة من عنوان النص بالفرنساوي أو العربي، أو موضوع عام زي سفر أو بحر أو عيلة.</p>
     <div class="search-examples"><span class="muted">جرّب:</span>${['café','voyage','سفر','بحر','famille'].map(x=>`<button type="button" class="chip" data-lq="${x}">${x}</button>`).join('')}</div>
     </section>`;
   $$('#libOut [data-lq]').forEach(b=>b.onclick=()=>{
    $('#libQ').value=b.dataset.lq;libRun();$('#libQ').focus()})};
  let libDeb;$('#libQ').oninput=()=>{clearTimeout(libDeb);
   libDeb=setTimeout(libRun,120)};
  animateIn();return}
 const cur=lv,L=LIB[cur];
 const pills=`<nav class="filter-pills lib-pills" aria-label="اختر المستوى">${LEVELS.map(l=>`<a class="btn small ${l===cur?'gold':'ghost'}" href="#/library/${l}" ${l===cur?'aria-current="page"':''}>${icon(LEVEL_META[l].icon)} ${l}</a>`).join('')}</nav>`;
 if(!L){main.innerHTML=`<h2 class="title">${icon('book','section-icon')} مكتبة MF</h2>${pills}<p class="muted" data-load-wait>المكتبة بتتحمل…</p>`;return}
 /* Single text reader */
 if(kind&&LIB_KINDS[kind]&&idx!==undefined&&(L[kind]||[])[+idx]){
  const it=L[kind][+idx],n=+idx,total=L[kind].length;
  const body=it.lines?it.lines.map((l,i)=>`<div class="bubble ${i%2?'alt':''}"><strong class="fr" lang="fr">${esc(l[0])} :</strong> <span class="fr" lang="fr">${esc(l[1])}</span> ${speakBtn(l[1])}<br><span class="muted">${esc(l[2])}</span></div>`).join('')
   :it.paras.map(p=>`<div class="lib-para"><p class="fr reading-text" lang="fr">${esc(p[0])}</p>${speakBtn(p[0])}<p class="muted">${esc(p[1])}</p></div>`).join('');
  main.innerHTML=`${libCrumbs([['المكتبة','#/library'],['رف '+cur,'#/library/'+cur],[LIB_KINDS[kind][0],'#/library/'+cur+'/'+kind],[esc(it.ta)]])}
  <div class="lib-reader-head"><span class="lib-shelf-icon">${icon(LIB_KINDS[kind][1])}</span>
   <div><h2 class="title fr" lang="fr">${esc(it.t)}</h2>
   <p class="muted">${esc(it.ta)} · ${cur} · ${LIB_KINDS[kind][0]} · نص ${n+1} من ${total} — اقرأ الفرنساوي الأول، اسمعه، وبعدين بص على الترجمة.</p></div></div>
  <section class="block">${body}</section>
  <section class="block"><h3 class="title">${icon('star','section-icon')} كلمات مهمة من النص</h3>
  <ul class="extra-list">${(it.vocab||[]).map(v=>`<li class="extra-phrase"><div><span class="fr" lang="fr"><strong>${esc(v[0])}</strong></span> — ${esc(v[1])}</div>${speakBtn(v[0])}</li>`).join('')}</ul></section>
  <section class="block"><h3 class="title">${icon('target','section-icon')} أسئلة فهم</h3>
  ${(it.qs||[]).map((q,qi)=>{const disp=balanceOpts(q[1],q[2]);
   return `<div class="exercise lib-q" data-q="${qi}"><p><strong>${qi+1}.</strong> <span class="fr" lang="fr">${esc(q[0])}</span></p>
   <div class="opts">${shuffle(q[1].map((o,oi)=>oi)).map(oi=>`<button type="button" class="opt" dir="auto" data-oi="${oi}"><span class="fr" lang="fr">${esc(disp[oi])}</span></button>`).join('')}</div>
   <p class="fb" hidden aria-live="polite" tabindex="-1"></p></div>`}).join('')}</section>
  <nav class="lib-prevnext" aria-label="النص السابق والتالي">
   ${n>0?`<a class="btn ghost" href="#/library/${cur}/${kind}/${n-1}">→ النص اللي قبله</a>`:`<a class="btn ghost" href="#/library/${cur}/${kind}">كل ${LIB_KINDS[kind][0]} ${cur}</a>`}
   ${n<total-1?`<a class="btn gold" href="#/library/${cur}/${kind}/${n+1}">النص اللي بعده ←</a>`:`<a class="btn gold" href="#/library/${cur}">ارجع لرف ${cur}</a>`}
  </nav>`;
  main.querySelectorAll('.lib-q').forEach((el,qi)=>{const q=it.qs[qi];
   el.querySelectorAll('.opt').forEach(btn=>btn.onclick=()=>{const oi=+btn.dataset.oi,ok=oi===q[2];
    const kb=document.activeElement===btn&&btn.matches(':focus-visible');
    el.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(+b.dataset.oi===q[2])b.classList.add('correct');else if(+b.dataset.oi===oi)b.classList.add('wrong')});
    const fb=el.querySelector('.fb');fb.hidden=false;if(kb)fb.focus({preventScroll:true});
    fb.innerHTML=(ok?'أحسنت! ':'مش دي. ')+esc(q[3]||'');if(ok)addPracticeXP(5,'سؤال مكتبة')})});
  return}
 if(kind&&(!LIB_KINDS[kind]||(idx!==undefined&&!(L[kind]||[])[+idx]))
   &&['libA','libB','libC','libX','lib31a','lib31b','lib51','lib73','lib110'].every(lazyReady))return view404();
 /* Category page: one shelf, all texts */
 if(kind&&LIB_KINDS[kind]){
  main.innerHTML=`${libCrumbs([['المكتبة','#/library'],['رف '+cur,'#/library/'+cur],[LIB_KINDS[kind][0]]])}
  <h2 class="title">${icon(LIB_KINDS[kind][1],'section-icon')} ${LIB_KINDS[kind][0]} — ${cur}</h2>
  <p class="muted">${LIB_KINDS[kind][2]} امشِ عليهم بالترتيب من فوق لتحت.</p>${pills}
  ${libShelfHTML(cur,kind,0)}`;
  return}
 /* Level shelf page: three organized category shelves */
 const total=Object.keys(LIB_KINDS).reduce((n,k)=>n+(L[k]||[]).length,0);
 main.innerHTML=`${libCrumbs([['المكتبة','#/library'],['رف '+cur]])}
 <section class="lib-level-hero"><span class="lib-level-icon big">${icon(LEVEL_META[cur].icon)}</span>
  <div><h2 class="title">رف ${cur} — ${D[cur].nameAr}</h2>
  <p class="muted">${total} نص مرتبين في 3 أقسام: قصص، محادثات، ونصوص قراءة — ${libWordsTotal(cur).toLocaleString(siteLang==='en'?'en-US':'ar-EG')} كلمة فرنسية، كلها مترجمة وبصوت مولّد وأسئلة فهم. ابدأ بالقصص، وبعدين المحادثات، وبعدين القراءة.</p></div></section>
 ${pills}
 ${Object.keys(LIB_KINDS).map(k=>libShelfHTML(cur,k,3)).join('')}`}

/* Stage 31: per-level CEFR practice bank (grammar/vocab drills, writing, speaking) */
function viewPractice(lv){lv=LEVELS.includes(lv)?lv:(state.placement||'A1');
 const P=(window.MF_PRACTICE31||{})[lv];
 const pills=`<nav class="filter-pills lib-pills" aria-label="اختر المستوى">${LEVELS.map(l=>`<a class="btn small ${l===lv?'gold':'ghost'}" href="#/practice/${l}" ${l===lv?'aria-current="page"':''}>${icon(LEVEL_META[l].icon)} ${l}</a>`).join('')}</nav>`;
 if(!P){main.innerHTML=`<h2 class="title">${icon('target','section-icon')} تدريب المستوى ${lv}</h2>${pills}<p class="muted" data-load-wait>التدريبات بتتحمل…</p>`;return}
 const drills=[...(P.grammarDrills||[]).map(d=>({q:`<span class="fr" lang="fr">${esc(d.q)}</span>`,options:d.o,answer:d.a,why:d.why,skill:'grammar',lv})),
  ...(P.vocabDrills||[]).map(d=>({q:esc(d.q),options:d.o,answer:d.a,why:d.why,skill:'vocab',lv}))];
 main.innerHTML=`<h2 class="title">${icon('target','section-icon')} تدريب مكثف — مستوى ${lv}</h2>
 <p class="muted">تدريبات إضافية على قواعد ومفردات ${lv} وكتابة وتحدث، عشان ساعات المستوى تبقى مذاكرة حقيقية مش قراءة سريعة. حلّها بعد وحدات المستوى، وارجع لها في المراجعة.</p>${pills}
 <section class="block"><h3 class="title">${icon('blocks','section-icon')} تدريبات قواعد ومفردات (${drills.length})</h3>
 <div id="practiceBox">${drills.map(exerciseHTML).join('')}</div><div id="practiceResult"></div></section>
 <section class="block"><h3 class="title">${icon('pen','section-icon')} مهام كتابة (${(P.writingTasks||[]).length})</h3>
 ${(P.writingTasks||[]).map((t,i)=>`<article class="card practice-task"><h3>${icon('pen')} ${esc(t.titleAr)} <span class="pill">${esc(t.words||'')} كلمة</span></h3>
  <p class="fr" lang="fr">${esc(t.promptFr)}</p><p class="muted">${esc(t.promptAr)}</p>
  <ul>${(t.checklist||[]).map(c=>`<li>${icon('check')} ${esc(c)}</li>`).join('')}</ul>
  <details class="lc-units"><summary>${icon('book')} نموذج إجابة — بص عليه بعد ما تكتب</summary>
  <p class="fr reading-text" lang="fr">${esc(t.model)}</p>${t.noAudio?'<p class="muted">نموذج للقراءة والمقارنة بعد كتابتك.</p>':speakBtn(t.model)}</details></article>`).join('')}</section>
 <section class="block"><h3 class="title">${icon('mic','section-icon')} مهام تحدث (${(P.speakingTasks||[]).length})</h3>
 ${(P.speakingTasks||[]).map(t=>`<article class="card practice-task"><h3>${icon('mic')} ${esc(t.titleAr)}</h3>
  <p class="fr" lang="fr">${esc(t.promptFr)}</p><p class="muted">${esc(t.promptAr)}</p>
  <ul class="extra-list">${(t.phrases||[]).map(ph=>`<li class="extra-phrase"><span class="fr" lang="fr"><strong>${esc(ph)}</strong></span>${speakBtn(ph)}</li>`).join('')}</ul></article>`).join('')}</section>`;
 wireExercises($('#practiceBox'),drills,(c,t)=>{const r=$('#practiceResult');
  if(r)r.innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${icon(c/t>=.7?'trophy':'heart')}</div><h3>نتيجتك في تدريب ${lv}: ${c}/${t} (${Math.round(c/t*100)}%)</h3><p class="muted">${c/t>=.7?'ممتاز، كمل على المكتبة والامتحان.':'راجع الشرح تحت كل سؤال وارجع للوحدات، وبعدين عيد التدريب.'}</p></div>`;
  if(c/t>=.5)addPracticeXP(20,'لتدريب المستوى')})}


/* ===== Stage 35: per-level completion pack (missing grammar/conversation/audio) ===== */
function viewFoundation(lv){lv=LEVELS.includes(lv)?lv:(state.placement||'A1');
 const F=(window.MF_FOUND35||{})[lv];
 const pills=`<nav class="filter-pills lib-pills" aria-label="اختر المستوى">${LEVELS.map(l=>`<a class="btn small ${l===lv?'gold':'ghost'}" href="#/foundation/${l}" ${l===lv?'aria-current="page"':''}>${icon(LEVEL_META[l].icon)} ${l}</a>`).join('')}</nav>`;
 if(!F){main.innerHTML=`<h2 class="title">${icon('blocks','section-icon')} إكمال مستوى ${lv}</h2>${pills}<p class="muted" data-load-wait>المحتوى بيتحمل…</p>`;return}
 const quizzes=F.grammar.map(g=>({q:`<span class="fr" lang="fr">${esc(g.quiz.q)}</span>`,options:g.quiz.o,answer:g.quiz.a,why:g.quiz.why,skill:'grammar',lv}));
 /* Stage 75 gap pack (+CEFR audit rule): 5 more CEFR rules per level, full when/form/
    examples/mistakes + 3 quizzes each (data/gram75.js). */
 const G75=((window.MF_GRAM75||{})[lv])||[];
 const g75Quizzes=G75.map(g=>g.quiz.map(q=>({q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,options:q.o,answer:q.a,why:q.why,skill:'grammar',lv})));
 const g75HTML=(G75,g75Quizzes)=>G75.length?`<section class="block"><h3 class="title">${icon('blocks','section-icon')} قواعد إكمال إضافية (${G75.length})</h3>
 <p class="muted">خمس قواعد تانية كانت ناقصة في منهج ${lv}، كل واحدة بإمتى تستخدمها وتركيبها وأمثلة بصوتها وأخطاء شائعة عند العرب و3 أسئلة اختبار.</p>
 ${G75.map((g,i)=>`<article class="card practice-task"><h3>${icon('blocks')} ${escAr(g.ta)} — <span class="fr" lang="fr">${esc(g.t)}</span></h3>
  <div class="grammar-part"><h3>إمتى تستخدمها؟</h3><p>${escAr(g.when)}</p></div>
  <div class="grammar-part"><h3>التركيب</h3><p class="grammar-form">${esc(g.form)}</p></div>
  <div class="grammar-part"><h3>أمثلة</h3>
  ${g.ex.map(x=>`<p class="grammar-ex"><span class="fr" lang="fr">${esc(x[0])}</span> ${speakBtn(x[0],'',x[0])}<br><span class="muted">${esc(x[1])}</span></p>`).join('')}</div>
  <div class="grammar-part"><h3>أخطاء شائعة عند العرب</h3>
  ${g.mis.map(m=>`<p class="mistake">${icon('alert')} <span class="fr" lang="fr"><s>${esc(m[0])}</s> → <strong>${esc(m[1])}</strong></span> ${speakBtn(m[1],'',m[1])}<br><span class="muted">${esc(m[2])}</span></p>`).join('')}</div>
  <div class="grammar-part"><h3>اختبر القاعدة (${g.quiz.length} أسئلة)</h3>
  <div class="gram75-quiz" data-i="${i}">${g75Quizzes[i].map(exerciseHTML).join('')}</div>
  <div class="gram75-result" data-i="${i}"></div></div></article>`).join('')}
 </section>`:'';
 main.innerHTML=`<h2 class="title">${icon('blocks','section-icon')} ${lv==='A1'?'البداية الصح وإكمال':'إكمال قواعد ومحادثة'} مستوى ${lv}</h2>
 <p class="muted">${lv==='A1'?'ابدأ من هنا قبل الوحدة 1: الحروف والأرقام والتحية والتعارف، وبعدين قواعد A1 اللي كانت ناقصة، ومحادثة أول لقاء بصوتين.':'القواعد اللي كانت ناقصة في '+lv+' على منهج CECRL، بشرح بسيط وأمثلة بصوتها المولّد واختبار لكل قاعدة، ومحادثة موقف كاملة بصوتين.'}</p>${pills}
 <section class="block"><h3 class="title">${icon('languages','section-icon')} ${esc(F.introTitle||'أساسيات المستوى')}</h3>
 <ul class="extra-list">${F.intro.map(x=>`<li class="extra-phrase"><div><span class="fr" lang="fr"><strong>${esc(x[0])}</strong></span><br><span class="muted">${esc(x[1])}</span></div>${speakBtn(x[0],'',x[0])}</li>`).join('')}</ul></section>
 <section class="block"><h3 class="title">${icon('blocks','section-icon')} قواعد الإكمال (${F.grammar.length})</h3>
 ${F.grammar.map((g,i)=>`<article class="card practice-task"><h3>${icon('blocks')} ${escAr(g.ta)} — <span class="fr" lang="fr">${esc(g.t)}</span></h3>
  <p>${esc(g.ex)}</p>
  <ul class="extra-list">${g.examples.map(x=>`<li class="extra-phrase"><div><span class="fr" lang="fr"><strong>${esc(x[0])}</strong></span><br><span class="muted">${esc(x[1])}</span></div>${speakBtn(x[0],'',x[0])}</li>`).join('')}</ul>
  <div class="found-quiz" data-i="${i}">${exerciseHTML(quizzes[i],0)}</div></article>`).join('')}
 <div id="foundResult"></div></section>
 <div id="gram75Box">${g75HTML(G75,g75Quizzes)}</div>
 <section class="block"><h3 class="title">${icon('users','section-icon')} محادثة: ${esc(F.conversation.title)}</h3>
 <p class="muted">اسمع كل سطر وكرره بصوت عالي، وبعدين اقرأ المحادثة كلها من غير ما تبص على الترجمة.</p>
 <ul class="extra-list">${F.conversation.lines.map(x=>`<li class="extra-phrase"><div><span class="pill">${x[0]==='Lui'?'هو':'هي'}</span> <span class="fr" lang="fr"><strong>${esc(x[1])}</strong></span><br><span class="muted">${esc(x[2])}</span></div>${speakBtn(x[1],'',x[1])}</li>`).join('')}</ul></section>
 <p><a class="btn gold" href="#/level/${lv}">ارجع لخطة مستوى ${lv}</a> <a class="btn ghost" href="#/practice/${lv}">تدريب مكثف ${lv}</a></p>`;
 /* wire each quiz in its own card (exerciseHTML indices match quizzes) */
 let answered=0,correct=0;
 $$('.found-quiz').forEach(box=>{const i=+box.dataset.i;
  wireExercises(box,[quizzes[i]].map((q,j)=>q),c=>{answered++;correct+=c;
   if(answered===quizzes.length){const r=$('#foundResult');
    if(r)r.innerHTML=`<div class="card" style="text-align:center"><div class="celebrate">${icon(correct/quizzes.length>=.7?'trophy':'heart')}</div><h3>نتيجتك في قواعد إكمال ${lv}: ${correct}/${quizzes.length} (${Math.round(correct/quizzes.length*100)}%)</h3><p class="muted">${correct/quizzes.length>=.7?'ممتاز — القواعد دي بقت عندك، كمل وحدات المستوى.':'راجع الشرح والأمثلة تحت كل قاعدة وعيد الاختبار.'}</p></div>`;
    if(correct/quizzes.length>=.5)addPracticeXP(15,'لقواعد إكمال '+lv)}});
 });
 /* Stage 75 quizzes: each rule scored on its own 3 questions. */
 const wireG75=(box,g75Quizzes)=>{box.querySelectorAll('.gram75-quiz').forEach(qb=>{const i=+qb.dataset.i;
  wireExercises(qb,g75Quizzes[i],(c,t)=>{const r=box.querySelector(`.gram75-result[data-i="${i}"]`);
   if(r)r.innerHTML=`<div class="card" style="text-align:center"><h3>نتيجتك في القاعدة دي: ${c}/${t} (${Math.round(c/t*100)}%)</h3><p class="muted">${c/t>=.7?'ممتاز — القاعدة دي بقت عندك.':'راجع الشرح والأمثلة والأخطاء الشائعة فوق وعيد الأسئلة.'}</p></div>`;
   if(c/t>=.5)addPracticeXP(10,'لقاعدة إكمال إضافية '+lv)})})};
 const g75Box=$('#gram75Box');
 if(G75.length)wireG75(g75Box,g75Quizzes);
 else loadLazy('gram75').then(ok=>{ /* answering a quiz before gram75
   arrived used to suppress the router re-render, losing this whole
   section for the visit — fill it in place instead */
  const box=$('#gram75Box');
  if(!ok||!box||box.innerHTML.trim()||location.hash!=='#/foundation/'+lv)return;
  const G=((window.MF_GRAM75||{})[lv])||[];
  const qs=G.map(g=>g.quiz.map(q=>({q:`<span class="fr" lang="fr">${esc(q.q)}</span>`,options:q.o,answer:q.a,why:q.why,skill:'grammar',lv})));
  box.innerHTML=g75HTML(G,qs);
  box.querySelectorAll('h3').forEach(h=>{const n=document.createElement('h2');
   [...h.attributes].forEach(at=>n.setAttribute(at.name,at.value));n.classList.add('h3like');n.innerHTML=h.innerHTML;h.replaceWith(n)});
  wireG75(box,qs);
  applyExplainMode(box);applySiteLang()})}

/* ===== Stages 114-115: Egyptian school curricula, book-like structure,
   original MF wording (no textbook text copied) ===== */
/* Curricula fix (deep audit): ambiguous-option guard — a distractor
   that is the answer with/without «ال» (كراسة/الكراسة, سبورة/السبورة)
   or contains / is contained in the answer (درجة/درجة الحرارة) must
   never sit beside it. Normalise Arabic (diacritics, ة/ه, ى/ي, ال-)
   and drop such pool entries before optsFor picks distractors. */
const currNormOpt=s=>String(s).toLowerCase().replace(/[\u064B-\u0652]/g,'')
 /* Exam audit: ؟،؛ sit inside the Arabic block kept below, so
    «بالقطار؟» never matched inside «…بالقطار.» and slipped past the
    ambiguous-option guard beside its own answer. */
 .replace(/[؟،؛]/g,' ')
 .replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
 .replace(/[^\u0600-\u06FFa-z0-9 ]/g,' ').split(/\s+/).filter(Boolean)
 .map(w=>w.startsWith('ال')&&w.length>3?w.slice(2):w).join(' ');
const currAmbiguous=(a,b)=>{const x=currNormOpt(a),y=currNormOpt(b);
 return!!x&&!!y&&(x===y||x.includes(y)||y.includes(x))};
const currOpts=(correct,pool,rankBalance)=>{
 const filtered=pool.filter(v=>v&&!currAmbiguous(correct,v));
 /* over-sample candidates, then keep 4 options that are also not
    duplicate-ish with each other (تفاحة/التفاحة as two distractors) */
 const cand=rankBalance?[]:optsFor(correct,filtered,Math.min(12,filtered.length)),out=[correct];
 /* Curricula audit: grammar-example meaning was the unique longest
    option in ~50% of exam questions (its translation is a full
    sentence beside short dialogue/expression translations, and
    optsFor's length jitter is too wide to balance it). For those,
    choose how many distractors are longer than the answer uniformly
    (0-3) from the closest-length candidates on each side, so the
    answer's length rank is uniform instead of usually longest.
    Exam audit (build 275): expression/dialogue items now rank-
    balance too, but equal-length candidates counted as "shorter"
    made the answer tied-shortest far too often (dialogue
    shortest-picker 32% with rankBalance alone). Split equal-length
    candidates randomly between the sides and take each side's
    quota skipping ambiguous candidates within that side first,
    so a rejected candidate cannot silently shift the rank; a side
    that runs out of clean candidates fills from the other. */
 if(rankBalance){const cl=String(correct).length,
   byClose=a=>a.sort((x,y)=>(Math.abs(String(x).length-cl)+Math.random()*8)
     -(Math.abs(String(y).length-cl)+Math.random()*8)),
   longer=[],shorter=[];
  for(const v of filtered){const l=String(v).length;
   (l>cl||(l===cl&&Math.random()<.5)?longer:shorter).push(v)}
  byClose(longer);byClose(shorter);
  /* numeric rankBalance = wantLong span >4: dialogue's longer
     quota under-achieves (equal-length dilution + containment
     blocks, achieved longer-count 35/29/23/12), so requesting
     3-longer a little oftener lands the achieved rank uniform */
  const wantLong=Math.min(3,Math.floor(Math.random()
   *(rankBalance>4?rankBalance:4))),
   takeFrom=(list,n)=>{for(const v of list){if(n<=0)break;
     if(out.every(x=>!currAmbiguous(x,v))){out.push(v);n--}}return n},
   needL=takeFrom(longer,wantLong),needS=takeFrom(shorter,3-wantLong);
  if(needL)takeFrom(shorter,needL);
  if(needS)takeFrom(longer,needS);
  if(out.length<4)takeFrom(byClose(filtered.slice()),4-out.length)}
 else for(const v of[...cand,...filtered]){if(out.length>=4)break;
  if(out.every(x=>!currAmbiguous(x,v)))out.push(v)}
 for(let i=out.length-1;i>0;i--){const j=Math.random()*(i+1)|0;
  [out[i],out[j]]=[out[j],out[i]]}
 return out};
const currPromptKey=s=>String(s).toLowerCase().replace(/[.!?…]+$/,'').replace(/\.\.\.$/,'').trim();
function currQuiz(u,count){
 const V=u.vocab,qs=[],used=new Set();
 /* Stage301: distractor pool widened with expression meanings — a
    12-word unit pool often has no candidate longer than the answer
    (p4u1 answer 19 chars vs next 12), so rank balancing alone could
    not stop the longest-picker there. */
 const widePool=[...V.map(x=>x[1]),...(u.expr||[]).map(x=>x[1])];
 /* Stage301: unit drills now rank-balance like curricula exams —
    without it, longest/shortest-picker scored 35-44% in 8 of 50 units
    (10,000 simulated drills) vs 25% guessing. noBalance stops
    exerciseHTML padding from re-skewing the balanced rank. */
 const add=(fr,ar,pool,why)=>{if(used.has(currPromptKey(fr)))return false;
  used.add(currPromptKey(fr));const o=currOpts(ar,pool,true);
  qs.push({q:`ما معنى «${fr}»؟`,options:o,answer:o.indexOf(ar),why,noBalance:true});return true};
 for(let i=0;i<Math.min(6,V.length);i++){const v=V.length>10?V[i*2%V.length]:V[i%V.length];
  add(v[0],v[1],widePool,`«${v[0]}» معناها ${v[1]}.`)}
 /* expr/dialogue lines that repeat a vocab prompt (p4u1: comment ça
    va / je m'appelle / enchanté) are skipped, not asked twice */
 let ex=0;for(const v of u.expr||[]){if(ex>=2)break;
  if(add(v[0],v[1],widePool,`معناها: ${v[1]}`))ex++}
 let di=0;for(const d of u.dialogue){if(di>=2)break;
  if(used.has(currPromptKey(d[0])))continue;used.add(currPromptKey(d[0]));
  const o=currOpts(d[1],[...u.dialogue.filter(x=>currPromptKey(x[0])!==currPromptKey(d[0])).map(x=>x[1]),
   ...(currPromptKey(u.grammar[2])!==currPromptKey(d[0])?[u.grammar[3]]:[])],true);
  qs.push({q:`ترجم: «${d[0]}»`,options:o,answer:o.indexOf(d[1]),why:`الترجمة: ${d[1]}`,noBalance:true});di++}
 for(let i=0;qs.length<(count||10)&&i<V.length;i++){const v=V[i];
  add(v[0],v[1],widePool,`«${v[0]}» معناها ${v[1]}.`)}
 qs.forEach(q=>{q.options=[...new Set(q.options)].slice(0,4);
  for(const f of['لا أعرف','مش متأكد','أراجع الدرس'])if(q.options.length<4&&!q.options.includes(f))q.options.push(f)});return qs.slice(0,count||10)}
/* Curricula fix: text length scales by grade band (was ~50-word
   reading + 4 dialogue lines from 4th primary to 3rd secondary).
   Generation only, so every recorded clip still matches its text:
   primary = 3 dialogue lines + 3-sentence reading core (the rest
   stays one tap away, and the reading audio reads the whole text);
   middle = as authored; secondary = dialogue + 2 expression turns
   and reading + an extension paragraph (2 expressions + the grammar
   example, played as a sequence of their recorded clips). */
const currBand=gid=>gid[0]==='p'?0:gid[0]==='m'?1:2;
const currSent=s=>String(s).split(/(?<=[.!؟?])\s+/).filter(Boolean);
function currDialogue(u,gid){const b=currBand(gid);
 if(b===0)return u.dialogue.slice(0,3);
 if(b===1)return u.dialogue;
 const extra=(u.expr||[]).filter(e=>!e[0].includes('...')).slice(2,4);
 if(extra.length<2)extra.push([u.grammar[2],u.grammar[3]]);
 return[...u.dialogue,...extra]}
function currReading(u,gid){const b=currBand(gid),
 fr=currSent(u.reading[0]),ar=currSent(u.reading[1]);
 if(b===0)return{fr:fr.slice(0,3).join(' '),ar:ar.slice(0,3).join(' '),
  restFr:fr.slice(3).join(' '),restAr:ar.slice(3).join(' ')};
 if(b===2){const ext=(u.expr||[]).slice(0,2).filter(e=>!e[0].includes('...'));
  return{fr:u.reading[0],ar:u.reading[1],
   extFr:[...ext.map(e=>e[0]),u.grammar[2]].join(' '),
   extAr:[...ext.map(e=>e[1]),u.grammar[3]].join(' '),
   extParts:[...ext.map(e=>e[0]),u.grammar[2]]}}
 return{fr:u.reading[0],ar:u.reading[1]}}
/* Curricula fix: term/full grade exams measure more than vocab —
   exactly 20 questions (s2 full exam was 6 units × 3 = 18):
   8 vocab + 4 grammar (meaning of the grammar example / correct
   rule explanation, distractors from the grade's other units) +
   4 reading (sentence meaning in the passage, both directions) +
   4 expressions/dialogue, round-robin so every unit is covered. */
function currExamQuiz(units,allUnits,gid){
 const qs=[],used=new Set(),usedAns=new Set();
 const vocabItems=units.flatMap(u=>u.vocab),
  exprItems=units.flatMap(u=>u.expr||[]),
  dialItems=units.flatMap(u=>currDialogue(u,gid).slice(0,4)),
  /* Curricula audit: pools were bare Arabic strings, so another
     translation of the very sentence asked (p5u2 grammar example
     «J'ai mal à la tête» = عندي صداع beside its expression
     translation رأسي يؤلمني) could sit as a second correct answer.
     Keep the French source and drop same-prompt entries. */
  poolFor=(items,fr)=>items.filter(x=>currPromptKey(x[0])!==currPromptKey(fr)).map(x=>x[1]);
 /* Exam audit (build 275): the same correct-answer text could be
    dealt twice in one exam (p4 un livre=كتاب beside le livre=الكتاب,
    m1 Quel âge as-tu / Tu as quel âge both كم عمرك؟ — 172/1500 p4
    exams). push() now refuses a normalised answer already used in
    this exam and returns false; every section below retries with
    another item/type/direction, so composition stays 8+4+4+4.
    noBal marks rank-balanced expression/dialogue items whose
    options exerciseHTML must not pad (see there). */
 const push=(skill,q,correct,pool,why,passage,rankBalance,noBal)=>{
  const ak=currNormOpt(correct);
  if(usedAns.has(ak))return false;
  usedAns.add(ak);
  const o=currOpts(correct,pool,rankBalance);
  qs.push({skill,q,options:o,answer:o.indexOf(correct),why,
   ...(passage?{passage}:{}),...(noBal?{noBalance:true}:{})});
  return true};
 /* Exam audit: selection was fully deterministic — every retake of a
    term/full exam asked the identical 20 prompts (only option order
    changed), so answers could be memorised. Shuffle each unit queue
    and randomise round-robin starts; coverage/counts unchanged. */
 const queue=(pick)=>units.map(u=>shuffle(pick(u).slice()));
 const take=(queues,turn)=>{for(let t=0;t<units.length;t++){const ui=(turn+t)%units.length;
   while(queues[ui].length){const v=queues[ui].shift();
    if(!used.has(currPromptKey(v[0]))){used.add(currPromptKey(v[0]));return[v,ui+1]}}}
  return[null,turn]};
 const rndUnit=()=>Math.floor(Math.random()*units.length);
 const vq=queue(u=>u.vocab);
 let vturn=rndUnit();const addVocab=()=>{for(;;){const[v,nx]=take(vq,vturn);vturn=nx;
   if(!v)return false;
   if(push('vocab',`ما معنى «${v[0]}»؟`,v[1],poolFor(vocabItems,v[0]),`«${v[0]}» معناها ${v[1]}.`))return true}};
 for(let i=0;i<8;i++)addVocab();
 const gramStart=rndUnit(),gramType={},gramUsed=new Set();
 for(let i=0;i<4;i++){const ui0=(gramStart+i)%units.length,u0=units[ui0],
   /* a revisited unit (2-unit term) flips question type, never repeats */
   pref=u0.n in gramType?!gramType[u0.n]:(gramType[u0.n]=Math.random()<.5),
   tries=[[ui0,pref],[ui0,!pref]];
  for(let k=1;k<units.length;k++)
   tries.push([(ui0+k)%units.length,true],[(ui0+k)%units.length,false]);
  for(const[ui,meaning0]of tries){const u=units[ui],
    others=allUnits.filter(x=>x!==u);
   let meaning=meaning0;
   /* same sentence already asked as vocab: ask the rule instead,
      and mark it used so expr/dialogue cannot ask it again below */
   if(meaning&&used.has(currPromptKey(u.grammar[2])))meaning=false;
   const gk=ui+(meaning?'m':'r');
   if(gramUsed.has(gk))continue;
   gramUsed.add(gk);
   if(meaning){used.add(currPromptKey(u.grammar[2]));
    if(push('grammar',`ما معنى جملة القاعدة «${u.grammar[2]}»؟`,u.grammar[3],
     poolFor([...others.map(x=>[x.grammar[2],x.grammar[3]]),...dialItems,...exprItems],u.grammar[2]),
     `القاعدة «${u.grammar[0]}»: ${u.grammar[1]}`,null,true))break}
   else if(push('grammar',`إيه الشرح الصح لقاعدة «${u.grammar[0]}»؟`,u.grammar[1],
     others.map(x=>x.grammar[1]),`مثال: ${u.grammar[2]} — ${u.grammar[3]}`))break}}
 const readUsedIdx={},seenPassage=new Set(),readStart=rndUnit();
 for(let i=0;i<4;i++){let done=false;
  for(let att=0;att<units.length&&!done;att++){
   const u=units[(readStart+i+att)%units.length],r=currReading(u,gid),
    fr=currSent(r.fr),ar=currSent(r.ar),
    maxIdx=Math.min(fr.length,ar.length)-1,
    usedIdx=readUsedIdx[u.n]=readUsedIdx[u.n]||new Set(),
    candIdx=shuffle([...Array(maxIdx+1).keys()]
     .filter(j=>j>0&&!usedIdx.has(j)&&!used.has(currPromptKey(fr[j]))));
   if(!candIdx.length)candIdx.push(Math.min(1,maxIdx));
   for(const idx of candIdx){
    if(usedIdx.has(idx))continue;
    /* preferred direction first; on a duplicate answer flip
       direction, then sentence, then unit (passage/used marks
       only land on the question actually pushed) */
    for(const toAr of[i%2===0,i%2!==0]){
     const passage=seenPassage.has(u.n)?null:r.fr,
      pre=passage?'حسب النص':'حسب نفس النص اللي فوق',
      ok=toAr?push('reading',`${pre}، ما معنى «${fr[idx]}»؟`,ar[idx],
        [...ar.filter((_,j)=>j!==idx),
         ...units.filter(x=>x!==u).flatMap(x=>currSent(currReading(x,gid).ar))],
        `في النص: ${fr[idx]} — ${ar[idx]}`,passage)
       :push('reading',`${pre}، أي جملة فرنسية معناها «${ar[idx]}»؟`,fr[idx],
        [...fr.filter((_,j)=>j!==idx),
         ...units.filter(x=>x!==u).flatMap(x=>currSent(currReading(x,gid).fr))],
        `في النص: ${fr[idx]} — ${ar[idx]}`,passage);
     if(ok){seenPassage.add(u.n);usedIdx.add(idx);
      used.add(currPromptKey(fr[idx])); /* expr/dialogue below must not re-ask this sentence */
      done=true;break}}
    if(done)break}}}
 /* Exam audit (build 275): expression answers are sentence-length
    beside short vocab distractors (longest-picker 37.8%, p4 55%),
    dialogue answers are short beside long grammar examples
    (shortest-picker 29.1%). Rank-balance both, with length-aware
    pools: expressions draw only expression translations (longer
    candidates exist, same register); dialogue draws dialogue +
    expressions + vocab + grammar examples (shorter candidates
    exist; closest-length picking keeps vocab words out unless
    nothing sentence-like is near). noBal: no tail padding on top. */
 const eq=queue(u=>u.expr||[]),dq=queue(u=>currDialogue(u,gid).slice(0,4));
 let eturn=rndUnit(),dturn=rndUnit();
 for(let i=0;i<4;i++){if(i%2===0){let ok=false;
    while(!ok){const[v,nx]=take(eq,eturn);eturn=nx;if(!v)break;
     ok=push('vocab',`ما معنى «${v[0]}»؟`,v[1],poolFor(exprItems,v[0]),
      `معناها: ${v[1]}`,null,true,true)}}
  else{let ok=false;
    while(!ok){const[d,nx]=take(dq,dturn);dturn=nx;if(!d)break;
     ok=push('vocab',`ترجم: «${d[0]}»`,d[1],
      poolFor([...dialItems,...exprItems,...vocabItems,
       ...allUnits.map(x=>[x.grammar[2],x.grammar[3]])],d[0]),
      `الترجمة: ${d[1]}`,null,4.3,true)}}}
 while(qs.length<20&&addVocab()){}
 return qs.slice(0,20)}
/* Person nouns in curricula teach both genders: common-gender as
   «le/la médecin» / «un/une artiste», professions as a pair
   «le directeur / la directrice». The vocab speaker strips either
   form to the masculine, the one with a recorded clip. Exams ask
   meaning only, and currAmbiguous drops any masc/fem-only
   distractor beside the combined answer. */
const currTerm=(u,gid)=>u.term||(gid==='a1'?2:(u.n<=2?1:2));
const MF_CURR_NOTE=g=>window.MF_CURR_NOTES?.[g]||'';

const currTermName=t=>t===1?'الترم الأول':'الترم الثاني';

const CURR_TRACK_META={
 'ابتدائي لغات':['backpack','#2563eb','Primaire — langues',[['p4','الرابع الابتدائي لغات'],['p5','الخامس الابتدائي لغات'],['p6','السادس الابتدائي لغات']]],
 'إعدادي لغات':['notebook','#0891b2','Collège — langues',[['m1','الأول الإعدادي لغات'],['m2','الثاني الإعدادي لغات'],['m3','الثالث الإعدادي لغات']]],
 'ثانوي عام وبكالوريا':['school','#7c3aed','Lycée général',[['s1','الأول الثانوي عام وبكالوريا'],['s2','الثاني الثانوي عام وبكالوريا'],['s3','الثالث الثانوي عام']]],
 'ثانوي أزهري':['dome','#b45309','Lycée azhari',[['a1','الأول الثانوي أزهري'],['a2','الثاني الثانوي أزهري'],['a3','الثالث الثانوي أزهري']]]};
function currCard(c){return `<article class="level-card curr-card reveal" style="--c:${c[0]}">
 <div class="lc-head"><span class="lc-icon" aria-hidden="true">${icon(c[1])}</span>
  <div class="lc-titles"><h3><span class="lc-code">${esc(c[2])}</span> ${esc(c[3])}</h3>
  <p class="lc-fr${/[\u0600-\u06FF]/.test(c[4])?'':' fr" lang="fr'}">${esc(c[4])}</p></div></div>
 <p class="lc-desc">${c[5]}</p>
 <ul class="lc-meta">${c[6].map(m=>`<li>${icon(m[0])}<span>${m[1]}</span></li>`).join('')}</ul>
 <div class="lc-progress"><div class="seg-progress" role="img" aria-label="${esc(c[8])}">${'<i></i>'.repeat(c[7])}</div><span class="lc-pct">${c[11]||(c[7]===3?'3 صفوف':c[7]+' وحدات')}</span></div>
 ${c[9]||''}<div class="lc-actions">${c[10]}</div></article>`}
function currDetails(label,items){return `<details class="lc-units"><summary>${icon('layers')} ${esc(label)}</summary><ol class="level-units">${items}</ol></details>`}
function currTrackCardHTML(track){const m=CURR_TRACK_META[track];
 return currCard([m[1],m[0],'مناهج',track,m[2],
  `منهج ${esc(track)} من أول صف لآخر صف، وحدات مرتبة ترم ترم بشرح وصوت وتدريبات وامتحانات.`,
  [['layers','3 صفوف بالترتيب'],['calendar','مرتبة بالترمات المغطاة في كل صف'],['book','موضوعات منهجك بترتيب الترم · كلمات وقواعد وحوار بصوتها']],
  3,'ثلاثة صفوف بالترتيب',
  '',
  `<details class="curr-choose"><summary class="btn gold curr-enter">${icon(m[0])} ادخل واختار صفك</summary><div style="display:grid;gap:.5rem;margin-top:.6rem">${m[3].map((g,i)=>`<a class="btn ghost" style="justify-content:flex-start" href="#/curricula/${g[0]}"><b style="display:grid;place-items:center;width:26px;height:26px;border-radius:50%;color:#fff;background:linear-gradient(145deg,color-mix(in srgb,var(--c) 75%,#fff),var(--c))">${i+1}</b>${esc(g[1])}</a>`).join('')}</div></details>`])}
function currGradeCardHTML(g){const m=CURR_TRACK_META[g.track],vocab=g.units.reduce((sum,u)=>sum+u.vocab.length,0),
 t1=g.units.filter(u=>currTerm(u,g.id)===1),t2=g.units.filter(u=>currTerm(u,g.id)===2);
 return currCard([m[1],m[0],g.track,g.name,m[2],
  `${t1.length?'الترم الأول: '+t1.map(u=>esc(u.ar)).join('، ')+'. ':'الترم الأول: مفيش فرنساوي رسميًا — بيبدأ الترم الثاني. '}${t2.length?'الترم الثاني: '+t2.map(u=>esc(u.ar)).join('، ')+'.':'الترم الثاني: كتابه الرسمي لسه مش مغطى هنا.'}`,
  [['layers',g.units.length+' وحدات بترتيب الترم · '+(t1.length&&t2.length?'ترمين':t1.length?'ترم أول فقط':'ترم تاني فقط')],['book',vocab+' كلمة بصوتها في الصف'],['trophy',t1.length&&t2.length?'امتحان لكل ترم وامتحان صف كامل':t1.length?'امتحان الترم الأول وامتحان صف كامل':'امتحان الترم الثاني وامتحان صف كامل']],
  g.units.length,g.units.length+' وحدات بترتيب الترم',
  currDetails('وحدات الصف بترتيب الترم',g.units.map(u=>`<li><a href="#/curricula/${g.id}/${u.n}">الوحدة ${u.n}: ${esc(u.ar)} — ${currTermName(currTerm(u,g.id))}</a></li>`).join('')),
  `<a class="btn gold" href="#/curricula/${g.id}">افتح منهجك</a><a class="btn ghost" href="#/curricula/${g.id}/exam">امتحان الصف</a>`])}
function viewCurricula(gid,unit){
 const data=window.MF_CURRICULA||[];
 if(!data.length){main.innerHTML='<section class="skeleton-page"><div class="skeleton skeleton-title"></div><div class="skeleton-grid"><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div></div></section>';return}
 const grade=data.find(g=>g.id===gid);
 if(gid&&!grade)return view404();
 if(grade&&(unit==='exam'||unit==='exam1'||unit==='exam2')){
  const term=unit==='exam'?0:+unit.slice(4);
  const units=term?grade.units.filter(u=>currTerm(u,gid)===term):grade.units;
  if(!units.length)return view404();
  const qs=currExamQuiz(units,grade.units,gid);
  main.innerHTML=`<section class="block curr-lesson"><p class="lib-hero-eyebrow">${icon(CURR_TRACK_META[grade.track][0])} ${esc(grade.name)}</p>
   <h2 class="title big-title">${term?'امتحان '+currTermName(term):'امتحان الصف الكامل'}</h2><p class="muted">${qs.length} سؤال — كلمات وقواعد وقراءة وتعبيرات — من ${term?(units.length===2?'وحدتي '+currTermName(term):units.length+' وحدات '+currTermName(term)):'وحدات منهجك الـ'+units.length} (${units.map(u=>'الوحدة '+u.n+': '+esc(u.ar)).join('، ')}) بتصحيح فوري وشرح.</p>
   <div id="currQuiz">${qs.map((q,i)=>exerciseHTML(q,i)).join('')}</div>
   <p class="lib-prevnext"><a class="btn ghost" href="#/curricula/${gid}">رجوع للصف</a></p></section>`;
  const box=$('#currQuiz');wireExercises(box,qs,(c,t)=>{box.insertAdjacentHTML('beforeend',`<div class="card"><strong>نتيجتك في ${term?'امتحان '+currTermName(term):'امتحان الصف الكامل'} — ${esc(grade.name)}: ${c}/${t} (${Math.round(c/t*100)}%)</strong><p class="muted">${c/t>=.7?'ممتاز — منهجك ثابت، راجع أخطاءك بس.':'راجع الوحدات اللي غلطت فيها وعيد الامتحان.'}</p></div>`);if(c/t>=.5)addPracticeXP(25,'لامتحان منهج '+grade.name)});return}
 if(grade&&unit){const u=grade.units[+unit-1];if(!u)return view404();
  const quiz=currQuiz(u,10);
  main.innerHTML=`<section class="block curr-lesson">
   <p class="lib-hero-eyebrow">${icon(CURR_TRACK_META[grade.track][0])} ${esc(grade.name)} — ${currTermName(currTerm(u,gid))} · الوحدة ${u.n} من ${grade.units.length}</p>
   <h2 class="title big-title" dir="ltr">${esc(u.fr)}</h2><p class="muted">${esc(u.ar)} — بشرح أصلي من MF وصوت وامتحانات.</p>
   <div class="card curr-objectives"><h3>${icon('target','section-icon')} أهداف الوحدة</h3><ul>${(u.objectives||[]).map(o=>`<li>${esc(o)}</li>`).join('')}</ul></div>
   <h3>${icon('book','section-icon')} الدرس الأول: كلمات الوحدة (${u.vocab.length} كلمة)</h3>
   <div class="curr-vocab">${u.vocab.map(v=>`<div class="curr-word"><strong dir="ltr">${esc(v[0])}</strong><span>${esc(v[1])}</span>${speakBtn(v[0].replace(/\/(?:la|une) | \/ .+$/g,' ').trim())}</div>`).join('')}</div>
   <h3>${icon('message','section-icon')} تعبيرات مهمة</h3>
   <div class="card">${(u.expr||[]).map(v=>`<p dir="ltr"><strong>${esc(v[0])}</strong> ${speakBtn(v[0])}</p><p class="muted">${esc(v[1])}</p>`).join('')}</div>
   <h3>${icon('blocks','section-icon')} الدرس الثاني: القاعدة — ${esc(u.grammar[0])}</h3>
   <div class="card"><p>${esc(u.grammar[1])}</p><p dir="ltr"><strong>${esc(u.grammar[2])}</strong> ${speakBtn(u.grammar[2])}</p><p class="muted">${esc(u.grammar[3])}</p></div>
   <h3>${icon('headphones','section-icon')} الدرس الثالث: حوار الوحدة</h3>
   <div class="card">${currDialogue(u,gid).map(d=>`<p dir="ltr"><strong>${esc(d[0])}</strong> ${speakBtn(d[0])}</p><p class="muted">${esc(d[1])}</p>`).join('')}</div>
   <h3>${icon('book','section-icon')} نص قراءة واستماع</h3>
   ${(()=>{const r=currReading(u,gid);return `<div class="card"><p class="fr reading-text" dir="ltr" lang="fr">${esc(r.fr)}</p>${speakBtn(u.reading[0])}<p class="muted">${esc(r.ar)}</p>${r.restFr?`<details class="lc-units"><summary>${icon('book')} باقي النص — اختياري</summary><p class="fr reading-text" dir="ltr" lang="fr">${esc(r.restFr)}</p><p class="muted">${esc(r.restAr)}</p></details>`:''}${r.extFr?`<p><strong>فقرة إضافية</strong></p><p class="fr reading-text" dir="ltr" lang="fr">${esc(r.extFr)}</p>${speakBtnSeq(r.extParts)}<p class="muted">${esc(r.extAr)}</p>`:''}</div>`})()}
   <h3>${icon('target','section-icon')} تدريبات الوحدة (${quiz.length} أسئلة)</h3><div id="currQuiz">${quiz.map((q,i)=>exerciseHTML(q,i)).join('')}</div>
   <h3>${icon('pen','section-icon')} مهمة كتابة</h3>
   <div class="card"><p>${esc(u.writing||'')}</p><textarea class="ex-input curr-writing" id="currWrite" rows="4" maxlength="8000" aria-label="إجابتك بالفرنساوي" placeholder="اكتب إجابتك بالفرنساوي هنا، واستخدم كلمات الوحدة والقاعدة"></textarea><p class="muted">راجع كتابتك بنفسك: استخدمت كلمات الوحدة؟ طبّقت القاعدة؟ <span id="currWriteSaved">كتابتك بتتحفظ على جهازك وترجعلك لما تفتح الوحدة تاني</span></p></div>
   <p class="lib-prevnext">${+unit>1?`<a class="btn ghost" href="#/curricula/${gid}/${+unit-1}">→ الوحدة اللي قبلها</a>`:`<a class="btn ghost" href="#/curricula/${gid}">وحدات الصف</a>`}
   ${(()=>{const nx=grade.units[+unit],tm=currTerm(u,gid),lastOfTerm=!nx||currTerm(nx,gid)!==tm;
     return lastOfTerm?`<a class="btn gold" href="#/curricula/${gid}/exam${tm}">امتحان ${currTermName(tm)} ←</a>`+(nx?`<a class="btn ghost" href="#/curricula/${gid}/${+unit+1}">الترم الثاني ←</a>`:`<a class="btn ghost" href="#/curricula/${gid}/exam">امتحان الصف الكامل</a>`)
     :`<a class="btn gold" href="#/curricula/${gid}/${+unit+1}">الوحدة اللي بعدها ←</a>`})()}</p></section>`;
  const box=$('#currQuiz');if(box)wireExercises(box,quiz,(c,t)=>{box.insertAdjacentHTML('beforeend',`<div class="card"><strong>نتيجتك في تدريبات الوحدة: ${c}/${t} (${Math.round(c/t*100)}%)</strong></div>`);if(c/t>=.5)addPracticeXP(15,'لتدريبات منهج '+grade.name)});
  /* round-18: curricula writing was the only writing box that lost
     the student's text on navigation — save it like lesson writing */
  const cw=$('#currWrite'),cwKey='curr-'+gid+'-'+u.n;
  if(cw){const sv=state.writing[cwKey];if(sv&&sv.text)cw.value=sv.text;
   let deb;cw.addEventListener('input',()=>{clearTimeout(deb);
    deb=setTimeout(()=>{const cur=state.writing[cwKey]||{};
     cur.text=cw.value.slice(0,8000);cur.updated=new Date().toISOString();
     state.writing[cwKey]=cur;save();
     const el=$('#currWriteSaved');if(el)el.textContent='محفوظ على جهازك ✓'},500)})}
  return}
 if(grade){const m=CURR_TRACK_META[grade.track];
  main.innerHTML=`<section class="block">
   <p class="lib-hero-eyebrow">${icon(m[0])} مناهج مصر — ${esc(grade.track)}</p>
   <h2 class="title big-title">${esc(grade.name)}</h2>
   <p class="muted">${gid==='a1'?'رسميًا في البكالوريا الأزهرية \u20662026/2027\u2069: الفرنساوي (اللغة التانية) في الترم الثاني فقط وخارج المجموع، فكل وحداتك هنا في الترم الثاني، والترم الأول مفيهوش فرنساوي.':grade.units.every(u=>currTerm(u,gid)===1)?'وحدات MF هنا بتغطي كتاب الترم الأول الرسمي، وكتاب الترم الثاني لسه مش مغطى — التفاصيل في ملحوظة «رسميًا» تحت.':'وحدات MF متقسمة ترم أول وترم ثاني، ولكل ترم وحداته وامتحانه هنا — والتفاصيل الرسمية في ملحوظة «رسميًا» تحت.'}</p>${MF_CURR_NOTE(gid)?`<div class="card"><strong>رسميًا:</strong> ${esc(MF_CURR_NOTE(gid))}</div>`:''}
   ${[1,2].map(t=>{const tu=grade.units.filter(u=>currTerm(u,gid)===t);return `<h3 class="title">${icon('calendar','section-icon')} ${currTermName(t)}</h3><div class="level-grid curr-grid">${tu.map(u=>currCard([m[1],'book','وحدة '+u.n,u.ar,u.fr,
     'كلمات وقاعدة وحوار وقراءة وتدريبات وكتابة بترتيب الدرس المدرسي.',
     [['book',u.vocab.length+' كلمة بصوتها'],['blocks',esc(u.grammar[0])],['target','تدريبات بتصحيح فوري']],
     4,'أربعة دروس داخل الوحدة','',`<a class="btn gold" href="#/curricula/${gid}/${u.n}">ادخل الوحدة ${u.n}</a>`,'4 دروس'])).join('')}
   ${tu.length?currCard(['#b45309','trophy','امتحان',currTermName(t),tu.length===2?'20 سؤال من وحدتي الترم':'20 سؤال من '+tu.length+' وحدات الترم',
     'امتحان وحدات '+currTermName(t)+' — كلمات وقواعد وقراءة بتصحيح وشرح فوري.',
     [['target','20 سؤال'],['check','تصحيح وشرح فوري']],tu.length,tu.length===2?'وحدتا الترم':tu.length+' وحدات الترم','',
     `<a class="btn gold" href="#/curricula/${gid}/exam${t}">ابدأ الامتحان</a>`,tu.length===2?'وحدتان':tu.length+' وحدات']):t===1?'<div class="card"><strong>الترم الأول: مفيش فرنساوي رسميًا</strong><p class="muted">في البكالوريا الأزهرية \u20662026/2027\u2069 اللغة التانية بتتدرس في الترم الثاني فقط، فابدأ من وحدات الترم الثاني تحت.</p></div>':'<div class="card"><strong>الترم الثاني: كتابه الرسمي لسه مش مغطى هنا</strong><p class="muted">وحدات MF في الصف ده بتغطي كتاب الترم الأول الرسمي بس، فخلّصها وامتحنها، وكتاب الترم الثاني هيتضاف لما يبقى متاح.</p></div>'}</div>`}).join('')}
   <p class="lib-prevnext"><a class="btn gold" href="#/curricula/${gid}/exam">امتحان الصف الكامل ←</a></p></section>`;animateIn();return}
 const tracks=[...new Set(data.map(g=>g.track))];
 main.innerHTML=`<section class="lib-home reveal">
   <img src="assets/photos/study.webp" srcset="assets/photos/study-480.webp 480w, assets/photos/study-sm.webp 800w, assets/photos/study.webp 1600w" sizes="(max-width:820px) 100vw,(min-width:1240px) 597px,55vw" alt="طالب يذاكر" width="1600" height="1202" fetchpriority="high" decoding="async">
   <div class="lib-home-in"><p class="lib-hero-eyebrow">${icon('school')} قسم المناهج</p>
   <h2>موضوعات منهج الفرنساوي في مدرستك، مشروحة هنا</h2>
   <p>ابتدائي لغات متميزة وخاصة، وإعدادي لغات، وثانوي عام وبكالوريا وأزهري. موضوعات منهجك بترتيب الترم المغطى وامتحان لكل ترم مغطى، ووحدات MF شرح أصلي، وكل صف وضعه الرسمي &#x2066;2026/2027&#x2069;.</p></div></section>
  ${tracks.map(t=>`<section class="block cv"><h2 class="title">${icon(CURR_TRACK_META[t][0],'section-icon')} ${esc(t)}</h2>
   <div class="level-grid curr-grid">${data.filter(g=>g.track===t).map(currGradeCardHTML).join('')}</div></section>`).join('')}`;
 animateIn()}

function view404(){document.title='الصفحة مش موجودة — MF';main.innerHTML=`<section class="empty-state"><span class="empty-icon">${icon('compass')}</span>
 <h1 class="title">الصفحة دي مش موجودة</h1><p>يمكن الرابط اتغيّر أو الصفحة اتنقلت. ارجع للرئيسية أو كمّل من المستويات، وتقدمك محفوظ زي ما هو.</p>
 <div class="hero-cta"><a class="btn gold" href="#/home">ارجع للرئيسية</a><a class="btn ghost" href="#/levels">تصفح المستويات</a></div></section>`}
const navStack=[];
function backFallback(parts){const[page,a,b]=parts;
 if(page==='lesson'&&a)return'#/level/'+a;
 if(page==='test'&&a&&b)return'#/lesson/'+a+'/'+b;
 if(page==='library'&&a&&b)return'#/library/'+a;
 if(page==='library'&&a)return'#/library';
 if(page==='level'||page==='exam')return'#/levels';
 if(page==='foundation'&&a)return'#/level/'+a;
 if(page==='practice'&&a)return'#/level/'+a;
 if(page==='exams'&&a&&b)return'#/exams/'+a;
 if(page==='exams'&&a)return'#/level/'+a;
 if(page==='curricula'&&a&&b)return'#/curricula/'+a;
 if(page==='curricula'&&a)return'#/curricula';
 if(page==='messages'&&a)return'#/messages';
 return'#/home'}
function goBack(){if(window._lessonStepBack&&(location.hash||'').startsWith('#/lesson/')){const f=window._lessonStepBack;window._lessonStepBack=null;f();return}
 const cur=navStack[navStack.length-1];
 if(navStack.length>1){navStack.pop();location.hash=navStack[navStack.length-1];return}
 const parts=(cur||'#/home').replace(/^#\//,'').split('/');
 const fb=backFallback(parts);
 if(fb===cur||fb==='#/home'&&(parts[0]==='home'||!parts[0]))return;
 navStack.length=0; /* deep-link entry: replace, don't stack — no back loop */
 location.hash=fb}
const ROUTE_TITLES={home:'MF — تعلّم الفرنسية من الصفر إلى C2',levels:'المستويات A1–C2 — MF',
 level:'خطة المستوى — MF',lesson:'درس — MF',placement:'اختبار تحديد المستوى — MF',
 test:'اختبار الوحدة — MF',exam:'امتحان المستوى — MF',vocab:'المفردات والقاموس — MF',
 grammar:'مرجع القواعد — MF',conjugation:'مدرب التصريف — MF',pronunciation:'تدريب النطق — MF',sounds:'الأصوات والربط والإملاء — MF',
 review:'المراجعة الذكية — MF',games:'الألعاب — MF',dashboard:'لوحة تقدمي — MF',
 plan:'خطة الدراسة — MF',search:'البحث — MF',culture:'تعبيرات وثقافة — MF',library:'مكتبة MF — قصص ومحادثات وقراءة',practice:'تدريب المستوى — MF',foundation:'إكمال المستوى — MF',exams:'امتحانات الأقسام — MF',curricula:'مناهج الفرنساوي في مصر — MF',about:'عن MF',privacy:'الخصوصية — MF',credits:'المصادر والتراخيص — MF',profile:'الملف الشخصي — MF',graduates:'خريجو MF',messages:'محادثاتي — MF',u:'ملف طالب — MF',developer:'عن المطوّر — MF',settings:'الإعدادات — MF',conversation:'تدريب المحادثة — MF'};
function renderBreadcrumbs(parts){const el=$('#breadcrumbs');if(!el)return;const[page,a,b]=parts;
 const names={levels:'المستويات',level:'خطة المستوى',lesson:'الدرس',placement:'اختبار المستوى',test:'اختبار الوحدة',exam:'امتحان المستوى',vocab:'المفردات والقاموس',grammar:'القواعد',conjugation:'التصريف',pronunciation:'النطق',sounds:'الأصوات',review:'المراجعة',games:'الألعاب',dashboard:'لوحة تقدمي',plan:'خطة الدراسة',search:'البحث',culture:'تعبيرات وثقافة',library:'المكتبة',practice:'تدريب مكثف',foundation:'إكمال المستوى',exams:'امتحانات الأقسام',curricula:'المناهج',about:'عن الموقع',privacy:'الخصوصية',credits:'المصادر والتراخيص',profile:'الملف الشخصي',graduates:'خريجو MF',messages:'محادثاتي',u:'ملف طالب',developer:'عن المطوّر',settings:'الإعدادات'};
 const crumbs=[['الرئيسية','#/home']];
 if(page==='level'&&a)crumbs.push(['المستويات','#/levels'],['مستوى '+a,'']);
 else if((page==='lesson'||page==='test')&&a)crumbs.push(['المستويات','#/levels'],['مستوى '+a,'#/level/'+a],[(page==='lesson'?'وحدة ':'اختبار وحدة ')+(b||''),'']);
 else if(page==='exam'&&a)crumbs.push(['المستويات','#/levels'],['مستوى '+a,'#/level/'+a],['امتحان المستوى','']);
 else if(page==='library'&&a)crumbs.push(['المكتبة','#/library'],['رف '+a,'']);
 else if((page==='foundation'||page==='practice'||page==='exams')&&a)crumbs.push(['المستويات','#/levels'],['مستوى '+a,'#/level/'+a],[names[page],'']);
 else if(names[page])crumbs.push([names[page],'']);
 el.innerHTML=crumbs.map((c,i)=>i<crumbs.length-1&&c[1]?`<a href="${esc(c[1])}">${esc(c[0])}</a><span aria-hidden="true">${siteLang==='en'?'›':'‹'}</span>`:`<span aria-current="page">${esc(c[0])}</span>`).join('')}
/* Stage 95: after a sync merge, refresh in-memory state + re-render
   (never mid-exam: state refresh only, exam DOM untouched). */
addEventListener('mf:state-synced',()=>{state=cleanState(store.get('state',DEFSTATE));
 /* Stage 251: the sync that follows a pronunciation XP save lands
    ~2.5s after scoring; re-rendering here wiped the result (and a
    sync landing mid-recording cancelled it). Pronunciation keeps
    its screen; synced state is already refreshed in memory above. */
 if(!examLock&&!_userEngaged&&!location.hash.startsWith('#/pronunciation')
   &&typeof router==='function'){_preserveScroll=scrollY;router()}});
/* Round-27: public profile/verify status landed after the profile
   (or graduates "ده أنت") page rendered — refresh once, unless the
   user already started interacting with the page. */
/* Stage 259: sign-in/out lands immediately (auth.js applies the
   credential result without waiting for the observer) — refresh
   the account pages at once instead of leaving the empty state. */
addEventListener('mf:auth-changed',()=>{
 if((location.hash==='#/profile'||location.hash.startsWith('#/messages'))
   &&typeof router==='function'){_preserveScroll=scrollY;router()}});
addEventListener('mf:profile-loaded',()=>{
 if((location.hash==='#/profile'||location.hash==='#/graduates')
   &&!_userEngaged&&!_userTouched&&typeof router==='function'){
  _preserveScroll=scrollY;router()}});
let _userTouched=false,_userEngaged=false,_preserveScroll=null,_authWait={hash:'',n:0},_pendingBuild=0;
document.addEventListener('click',e=>{if(e.target.closest('.opt,.ex-check,[data-grade],.lesson-row,[data-finish-step],[data-lesson-menu],#startP,.pron-mic,#freeTextBtn,[data-pron-mode],[data-pron-lv],#pronNext,#pronPrev,#lpNext,#lpPrev,#deepVocabMore,#addSrs,#listenAll,#listenSlow,.dict-check,#t84Done,#retryEx'))_userEngaged=true});
document.addEventListener('input',e=>{if(e.target.closest('main input,main textarea'))_userEngaged=true});
document.addEventListener('pointerdown',()=>{_userTouched=true},{passive:true});
document.addEventListener('keydown',()=>{_userTouched=true});
const SKEL=m=>`<section class="skeleton-page" role="status" aria-label="بنجهّز المحتوى"><div class="skeleton skeleton-title"></div><div class="skeleton-grid"><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-card"></div></div><p class="muted">${m}</p></section>`;
const LOAD_FAIL=`<section class="empty-state"><span class="empty-icon">${icon('compass')}</span><h2>المحتوى ما اتحمّلش</h2><p class="muted">شكل الاتصال قطع لحظة. تقدمك محفوظ، جرّب تاني.</p><div class="hero-cta"><button type="button" class="btn gold" id="loadRetry">حاول تاني</button> <a class="btn ghost" href="#/home">ارجع للرئيسية</a></div></section>`;
function router(){
 if(_pendingBuild&&!examLock){const b=_pendingBuild;_pendingBuild=0;reloadForBuild(b);return}
 if(examRestoring){examRestoring=false;if(examLock&&location.hash===examLock.hash)return}
 if(examLock&&location.hash!==examLock.hash){const intended=location.hash;
  examRestoring=true;location.hash=examLock.hash;showExamLeaveConfirm(intended);return}
 if(location.hash==='#main'){main.focus();return}
 runRouteCleanups();stopAudio();
 const parts=(location.hash.replace(/^#\//,'')||'home').split('/');
 /* Lesson sections pushState their own hash without a hashchange,
    but lazy/sync re-renders call router() while a section is open —
    stacking the step hash made in-app back from the menu land on
    the section (or nowhere) instead of leaving the lesson. The
    stack tracks lessons at menu level; sections use history. */
 const curHash=parts[0]==='lesson'&&parts[1]&&parts[2]?'#/lesson/'+parts[1]+'/'+parts[2]
  :location.hash&&location.hash.startsWith('#/')?location.hash:'#/home';
 if(navStack[navStack.length-1]!==curHash){
  if(navStack.length>1&&navStack[navStack.length-2]===curHash)navStack.pop();
  else{navStack.push(curHash);if(navStack.length>60)navStack.splice(0,navStack.length-60)}}
 const backBar=$('#backBar');if(backBar)backBar.hidden=(parts[0]==='home'||!parts[0]);renderBreadcrumbs(parts);
 const isHome=(parts[0]==='home'||!parts[0]);
 const foot=$('#siteFooter');if(foot)foot.hidden=!isHome;
 /* Stage 151: header on the homepage ONLY — inner pages get the
    back button alone, no header/nav/profile/theme/gear. */
 const tb=$('#topbar');if(tb)tb.hidden=!isHome;
 document.documentElement.dataset.route=isHome?'home':'inner';
 document.body.classList.toggle('inner-page',!isHome);
 document.querySelectorAll('.nav a').forEach(a=>{const on=a.getAttribute('href')==='#/'+parts[0];if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const[page,a,b]=parts;window.scrollTo({top:_preserveScroll||0});_preserveScroll=null;
 if(['profile','messages','graduates','u','developer'].includes(page)&&!window.MF_AUTH){const hash=location.hash;
  /* Round-24: auth script unreachable (offline before it was ever
     cached) looped this skeleton forever — cap the wait and say so. */
  if(_authWait.hash===hash&&_authWait.n>50){
   main.innerHTML='<section class="empty-state"><h2>الحساب مش متاح دلوقتي</h2><p class="muted">شكل الاتصال قطع قبل ما جزء الحساب يتحمّل. تقدمك ودروسك شغالين عادي، وجرّب تاني لما النت يرجع.</p><div class="hero-cta"><button type="button" class="btn gold" id="authRetry">حاول تاني</button> <a class="btn ghost" href="#/home">ارجع للرئيسية</a></div></section>';
   const rb=$('#authRetry');if(rb)rb.onclick=()=>{_authWait={hash:'',n:0};location.reload()};
   applyExplainMode(main);return}
  if(_authWait.hash!==hash)_authWait={hash,n:0};
  main.innerHTML='<section class="skeleton-page" role="status" aria-label="بنجهّز حسابك"><div class="skeleton skeleton-title"></div><div class="skeleton skeleton-card"></div><p class="muted">بنجهّز حسابك… ثواني.</p></section>';
  const iv=setInterval(()=>{if(location.hash!==hash){clearInterval(iv);return}
   if(window.MF_AUTH||++_authWait.n>50){clearInterval(iv);router()}},100);return}
 const coreNeed=(page==='lesson'||page==='test'||page==='exam'||page==='exams')&&LEVELS.includes(a)?[a]
  :page==='review'?[]:page==='games'?[LEVELS.includes(state.placement)?state.placement:'A1']:['grammar','vocab','search','placement'].includes(page)?LEVELS:[];
 if(coreNeed.some(lv=>!coreReady(lv))){const hash=location.hash;
  main.innerHTML=SKEL('بنجهّز المحتوى… ثواني وهيظهر كامل.');
  Promise.all(coreNeed.map(loadCore)).then(oks=>{if(location.hash!==hash)return;
   if(oks.every(Boolean))router();
   else{main.innerHTML=LOAD_FAIL;
    const rb=$('#loadRetry');if(rb)rb.onclick=()=>router()}});
  applyExplainMode(main);return}
 const gateNeed=page==='placement'?[...LEVELS.map(l=>'deep'+l),'rc','exam78']:(page==='exam'||page==='exams')&&LEVELS.includes(a)?['deep'+a,'rc','exam78']:page==='grammar'?['foundA','foundB','foundC','gram75']:page==='games'?['deep'+(LEVELS.includes(state.placement)?state.placement:'A1')]:[];
 if(gateNeed.length&&gateNeed.some(n=>!lazyReady(n))){const hash=location.hash;
  main.innerHTML=SKEL('بنجهّز المحتوى كامل… ثواني.');
  Promise.all(gateNeed.map(loadLazy)).then(oks=>{if(location.hash!==hash)return;
   if(oks.every(Boolean))router();
   else{main.innerHTML=LOAD_FAIL;
    const rb=$('#loadRetry');if(rb)rb.onclick=()=>router()}});
  applyExplainMode(main);return}
 /* Round-33: an invalid level/kind/mode id used to silently fall
    back to A1/placement/landing — a shared typo looked like the
    wrong page with no explanation. Honest 404 with recovery. */
 const badId=(['culture','practice','foundation','exams','library'].includes(page)&&a&&!LEVELS.includes(a))
  ||(page==='plan'&&a&&!LEVELS.includes(a)&&!/^(A1|A2|B1|B2|C1|C2)\.[123]$/.test(a))
  ||(page==='exams'&&b&&!SECTION_EXAMS[b]&&b!=='writing'&&b!=='speaking'&&!/^sub[123]$/.test(b))
  ||(page==='pronunciation'&&a&&a!=='free'&&!LEVELS.includes(a))
  /* #/lesson/A1/1/step-vocab/junk silently opened the section */
  ||(page==='lesson'&&parts.slice(4).some(Boolean))
  ||(page==='u'&&!a);
 if(badId){document.title='الصفحة مش موجودة — MF';view404();
  applyExplainMode(main);applySiteLang();return}
 document.title=((page==='lesson'||page==='test'||page==='level'||page==='exam')&&a&&!LEVELS.includes(a))?'الصفحة مش موجودة — MF'
  :(page==='lesson'&&D[a])?`وحدة ${b} ${a} — MF`
  :(page==='level'||page==='exam')&&a?`${a} — MF`
  :(ROUTE_TITLES[page]||'MF — تعلّم الفرنسية من الصفر إلى C2');
 /* Stage 41: no page-enter forced reflow — instant route paint. */
 try{
  ({home:viewHome,levels:viewLevels,level:()=>viewLevel(a),lesson:()=>viewLesson(a,b,parts[3]),
    placement:viewPlacement,test:()=>viewTest(a,b),exam:()=>viewExam(a),vocab:()=>viewVocab(decQ(a)),
    grammar:viewGrammar,conjugation:viewConjugation,pronunciation:()=>viewPronunciation(a),sounds:viewSounds,
    review:viewReview,games:viewGames,dashboard:viewDashboard,plan:()=>viewPlan(a),search:()=>viewSearch(decQ(a)),
    conversation:()=>viewConversation(a),culture:()=>viewCulture(a),practice:()=>viewPractice(a),foundation:()=>viewFoundation(a),exams:()=>viewExams(a,b),library:()=>viewLibrary(a,b,parts[3]),curricula:()=>viewCurricula(a,b),profile:viewProfile,graduates:viewGraduates,messages:()=>viewMessages(a),u:()=>viewPublicProfile(a),developer:viewDeveloper,settings:viewSettings,about:viewAbout,privacy:viewPrivacy,credits:viewCredits}[page]||view404)();
  if(!main.innerHTML.trim())throw new Error('empty view: '+page);
 }catch(err){
  console.error('MF router error',err);
  main.innerHTML=`<section class="empty-state"><span class="empty-icon">${icon('compass')}</span><h2>حصلت مشكلة في فتح الصفحة دي</h2>
  <p class="muted">جرّب ترجع للرئيسية أو تحدّث الصفحة. تقدمك محفوظ ومش هيضيع.</p>
  <div class="hero-cta"><a class="btn gold" href="#/home">ارجع للرئيسية</a> <a class="btn ghost" href="#/levels">المستويات</a></div></section>`}
 if(page!=='home'&&!main.querySelector('h1')){const h=main.querySelector('h2');if(h){const h1=document.createElement('h1');
   [...h.attributes].forEach(at=>h1.setAttribute(at.name,at.value));h1.innerHTML=h.innerHTML;h.replaceWith(h1)}}
 if(page!=='home'&&!main.querySelector('h2'))main.querySelectorAll('h3').forEach(h=>{const n=document.createElement('h2');
   [...h.attributes].forEach(at=>n.setAttribute(at.name,at.value));n.classList.add('h3like');n.innerHTML=h.innerHTML;h.replaceWith(n)});
 /* conv209 is NOT a lesson need: the writing corrector lazy-loads
    it on demand, and including it re-rendered (wiping answers)
    when it landed after the sections were already complete. */
 const need=page==='curricula'?['curricula']:page==='lesson'&&LEVELS.includes(a)?['extra','rc','tasks84','deep'+a]:page==='culture'?['culture','slang']:page==='library'?['libA','libB','libC','libX','lib31a','lib31b','lib51','lib73','lib110']:page==='practice'?['practice']:page==='plan'?['hours110']:page==='foundation'?[{A1:'foundA',A2:'foundA',B1:'foundB',B2:'foundB',C1:'foundC',C2:'foundC'}[a]||'foundA','gram75']:page==='grammar'?['foundA','foundB','foundC','gram75']:page==='placement'?[...LEVELS.map(l=>'deep'+l),'rc','exam78']:(page==='exam'||page==='exams')&&LEVELS.includes(a)?['deep'+a,'rc','exam78']:[];
 if(page==='lesson'&&need.every(lazyReady)&&window._mfLessonPending==='#/lesson/'+a+'/'+b)
  window._mfLessonPending='';
 if(need.length&&need.some(n=>!lazyReady(n))){const hash=location.hash;
  Promise.all(need.map(loadLazy)).then(oks=>{
   /* Opening a lesson section pushStates a step hash, so the exact
      -hash guard bailed whenever the learner clicked a section
      before lazy data landed: deep sections never appeared that
      visit and progress stayed over the partial list. Same lesson
      (menu or any section) still counts as here. */
   const lessonHash=page==='lesson'?'#/lesson/'+a+'/'+b:'';
   const here=page==='lesson'
    ?(location.hash===lessonHash||location.hash.startsWith(lessonHash+'/'))
    :location.hash===hash;
   if(!here||examLock)return;
   if(_userEngaged&&page!=='lesson')return;
   if(oks.every(Boolean)){
    /* Engaged inside a section: defer the re-render until the
       learner returns to the menu (showStep) instead of wiping
       in-progress answers; at the menu it is safe now. */
    if(page==='lesson'&&_userEngaged&&location.hash.startsWith(lessonHash+'/step-')){
     window._mfLessonPending=lessonHash;return}
    _preserveScroll=scrollY;router()}
   else if(page==='lesson'&&!oks[need.indexOf('deep'+a)]
    &&!(window._mfDeepFailed||{})[a]){
    /* Deep file failed: re-render once with the base dialogue/
       reading as fallback (showBase) instead of a lesson silently
       missing its deep sections; the retry this triggers toasts
       on a second failure via the branch below. */
    window._mfDeepFailed=window._mfDeepFailed||{};window._mfDeepFailed[a]=true;
    if(_userEngaged&&location.hash.startsWith(lessonHash+'/step-')){
     window._mfLessonPending=lessonHash;return}
    _preserveScroll=scrollY;router()}
   else if(main.querySelector('.skeleton-page,[data-load-wait]')){
    /* Round-33: offline lazy-load failure left skeleton/"loading"
       placeholders forever with only a toast. Full error state. */
    main.innerHTML=LOAD_FAIL;
    const rb=$('#loadRetry');if(rb)rb.onclick=()=>router();
    applyExplainMode(main);applySiteLang()}
   else{const soft=main.querySelector('[data-load-wait-soft]');
    if(soft)soft.textContent='البرنامج ما اتحمّلش — اتأكد من النت وحدّث الصفحة.';
    toast('جزء من المحتوى ما اتحمّلش — حدّث الصفحة لو لقيت حاجة ناقصة')}})}
 applyExplainMode(main);watchFusha();syncExplainToggle();applySiteLang();document.body.classList.add('app-ready');
 main.focus({preventScroll:true})}
const backBtnEl=$('#backBtn');if(backBtnEl)backBtnEl.onclick=goBack;
/* Stage 241: top colored scroll progress bar removed entirely (user order);
   scroll handler keeps only the header shadow. */
{const onScroll=()=>document.body.classList.toggle('scrolled',window.scrollY>8);
 addEventListener('scroll',onScroll,{passive:true});onScroll()}
window.addEventListener('hashchange',()=>{_userTouched=false;_userEngaged=false;router()});
router();

/* Stage 228: gentle PWA install prompt. Phone/tablet: stays on screen
   until installed (or snoozed with "not now"). Windows/Mac/laptop:
   appears briefly and disappears by itself after 10 seconds.
   Stage 230 fix: tapping Install did not install — the banner showed
   at 1.4s but the service worker registered on idle (up to 2.5s) and
   beforeinstallprompt was only caught in app.js, so the tap often
   found no install event and fell back to help text. The event is now
   captured in boot-head.js from first paint, the SW registers as soon
   as app.js runs, the tap waits briefly for the event, a dismissed
   native prompt no longer snoozes the banner for 7 days, and an
   Stage 231: one install notification only. Once installed (native
   event, standalone launch, or an installed related app) it is marked
   done permanently and never shown again; there is no second
   "restore the icon" state. */
let _installEvent=window.__mfInstallEvent||null,_installEl=null,_installTimer=0,_installShown=false,_installBusy=false,_installChecked=!navigator.getInstalledRelatedApps;
const _installStandalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true;
const _installTouchDevice=()=>matchMedia('(pointer: coarse)').matches||((navigator.maxTouchPoints||0)>0&&!matchMedia('(hover: hover)').matches&&Math.min(screen.width||innerWidth,innerHeight)<=1180); /* perf audit: a touch laptop (fine pointer + hover) is desktop — 10s hide, not persistent */
const _installIos=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&(navigator.maxTouchPoints||0)>1);
/* Stage 231: installed means done for good on this device. The done
   flag is never cleared by a later browser visit. */
try{localStorage.removeItem('mf.installPromptDone');localStorage.removeItem('mf.installPromptSnooze')}catch(e){}
function _installMarkDone(){try{localStorage.setItem('mf.installPromptDone2','1');localStorage.removeItem('mf.installPromptSnooze2')}catch(e){}}
function _installHide(snoozeDays){if(_installEl&&_installEl.contains(document.activeElement)){const m=$('#main');if(m)m.focus({preventScroll:true})}
 if(_installEl)_installEl.classList.remove('show');clearTimeout(_installTimer);
 if(snoozeDays){try{localStorage.setItem('mf.installPromptSnooze2',String(Date.now()+snoozeDays*864e5))}catch(e){}}
 setTimeout(()=>{if(_installEl){_installEl.remove();_installEl=null}},450)}
function _installCanShow(){if(!_installChecked)return false;
 if(_installStandalone()){_installMarkDone();return false}
 try{if(localStorage.getItem('mf.installPromptDone2')==='1')return false}catch(e){}
 try{if(+localStorage.getItem('mf.installPromptSnooze2')>Date.now())return false}catch(e){}
 return true}
function _installSteps(){
 /* perf audit: inside WhatsApp/Facebook/Instagram/TikTok/Telegram the
    browser menu has no install entry — the only path is opening MF in
    a real browser first. Firefox desktop likewise cannot install PWAs. */
 if(/WhatsApp|FBAN|FBAV|Instagram|TikTok|Telegram/i.test(navigator.userAgent))
  return _installIos()?'انت فاتح MF من داخل تطبيق، والتثبيت مش متاح هنا. دوس ⋯ أو زر المشاركة واختار «فتح في Safari»، وبعدين دوس زر المشاركة و«إضافة إلى الشاشة الرئيسية».'
   :'انت فاتح MF من داخل تطبيق، والتثبيت مش متاح هنا. دوس ⋮ فوق واختار «فتح في Chrome» أو «فتح في المتصفح»، وبعدين دوس «ثبّت التطبيق» من هناك.';
 if(_installIos())return 'من Safari: دوس زر المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية»، وبعدين «إضافة».';
 if(_installTouchDevice())return 'دوس قائمة المتصفح (⋮) فوق، واختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»، وبعدين «تثبيت». لو لقيت «فتح التطبيق» يبقى MF متثبت عندك أصلًا.';
 if(/Firefox/i.test(navigator.userAgent))return 'متصفح Firefox على الكمبيوتر مش بيدعم تثبيت التطبيقات. افتح MF في Chrome أو Edge ودوس أيقونة التثبيت في شريط العنوان، أو اعمل علامة مرجعية للصفحة دي.';
 return 'دوس أيقونة التثبيت في شريط العنوان، أو افتح قائمة المتصفح واختار «تثبيت MF».'}
function _installHelp(msg){if(!_installEl)return;const h=_installEl.querySelector('.install-help');
 if(h){h.hidden=false;h.textContent=msg}applySiteLang()}
function _installSyncUi(){if(!_installEl||_installBusy)return;
 const go=_installEl.querySelector('.install-go'),
  title=_installEl.querySelector('.install-title'),
  sub=_installEl.querySelector('.install-sub');
 title.textContent='ثبّت MF على شاشتك';
 sub.textContent='افتحه بسرعة زي التطبيق، وكمّل مذاكرتك من نفس المكان.';
 go.textContent='ثبّت التطبيق'
 go.disabled=false;applySiteLang()}
function _installSetEvent(e){_installEvent=e;window.__mfInstallEvent=e;
 _installSyncUi();setTimeout(_installShow,300)}
function _installWaitEvent(ms){if(_installEvent)return Promise.resolve(_installEvent);
 return new Promise(res=>{const done=()=>{removeEventListener('mf-install-ready',done);
   clearTimeout(t);res(_installEvent||window.__mfInstallEvent||null)};
  const t=setTimeout(done,ms);addEventListener('mf-install-ready',done)})}
function _installShow(){if(_installShown||_installEl||!_installCanShow())return;
 if(document.hidden||examLock||($('#loginModal')&&!$('#loginModal').hidden)){setTimeout(_installShow,2500);return}
 /* Stage 240: big prompt at the TOP as before (user order). */
 _installShown=true;
 const touch=_installTouchDevice();
 const el=document.createElement('aside');el.className='install-prompt';el.id='installPrompt';
 el.setAttribute('role','complementary');el.setAttribute('aria-label','تثبيت MF على الشاشة');
 el.innerHTML=`<img class="install-logo" src="assets/logo-mf-book-sm.png?v=${MF_BUILD}" alt="MF" width="54" height="61">
  <div class="install-copy"><strong class="install-title">ثبّت MF على شاشتك</strong>
  <span class="install-sub">افتحه بسرعة زي التطبيق، وكمّل مذاكرتك من نفس المكان.</span>
  <small class="install-help" aria-live="polite" hidden></small></div>
  <div class="install-actions">
   <button type="button" class="btn gold install-go">ثبّت التطبيق</button>
   <button type="button" class="install-later">مش دلوقتي</button>
  </div>
  <button type="button" class="install-close" aria-label="إغلاق تنبيه التثبيت"><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>`;
 document.body.appendChild(el);_installEl=el;
 requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')));
 const go=el.querySelector('.install-go');
 const snooze=()=>_installHide(7);
 el.querySelector('.install-close').onclick=snooze;
 el.querySelector('.install-later').onclick=snooze;
 el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();snooze()}});
 _installSyncUi();
 go.onclick=async()=>{if(_installBusy)return;
  clearTimeout(_installTimer); /* tapped: never auto-hide/snooze under the native prompt or the help text */
  _installBusy=true;
  try{
   if(!_installEvent&&!_installIos()){
    go.disabled=true;go.textContent='بيجهّز التثبيت…';applySiteLang();
    /* Stay inside the tap's transient activation window so Chrome
       still accepts prompt() when the event lands. */
    _installEvent=await _installWaitEvent(2500)}
   if(_installEvent){const ev=_installEvent;_installEvent=null;window.__mfInstallEvent=null;
    go.disabled=true;go.textContent='بيفتح التثبيت…';applySiteLang();
    await ev.prompt();const choice=await ev.userChoice;
    if(choice&&choice.outcome==='accepted'){
     _installMarkDone();_installHide(0)}
    else{_installBusy=false;_installSyncUi();_installHelp(_installSteps())}}
   else{_installBusy=false;_installSyncUi();_installHelp(_installSteps())}}
  catch(e){_installBusy=false;_installSyncUi();_installHelp(_installSteps())}};
 if(!touch){const autoHide=()=>{if(_installEl===el&&(el.contains(document.activeElement)||el.matches(':hover'))){_installTimer=setTimeout(autoHide,4000);return}_installHide(7)};
  _installTimer=setTimeout(autoHide,10000)}}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();_installSetEvent(e)});
addEventListener('mf-install-ready',()=>{if(window.__mfInstallEvent)_installSetEvent(window.__mfInstallEvent)});
addEventListener('appinstalled',()=>{_installEvent=null;window.__mfInstallEvent=null;
 _installBusy=false;_installMarkDone();_installHide(0);toast('تمام، MF اتثبت على شاشتك')});
if(navigator.getInstalledRelatedApps)Promise.race([
 navigator.getInstalledRelatedApps(),
 new Promise(res=>setTimeout(()=>res(null),2500))]).then(apps=>{
 _installChecked=true;
 if(apps&&apps.length){_installMarkDone();_installHide(0)}
 else setTimeout(_installShow,300)}).catch(()=>{_installChecked=true;setTimeout(_installShow,300)});
setTimeout(_installShow,1400);

/* Stage 53: idle preload capped to ~155KB small files (see idlePreload);
   data loads on demand per route. SW registers after load, off the
   critical path, so first paint/interaction are never competing with it. */
{idlePreload();const reg=()=>{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').then(r=>{r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});
 /* Round-24 offline warm-up: auth scripts and the desktop hero are
    fetched before the SW controls the first visit, so an offline
    reload had no login/avatar and a broken hero. Re-fetch them
    through the SW once it controls the page (HTTP cache makes this
    ~free) so they land in the runtime caches; precache budget
    cannot hold them. */
 const warm=()=>{if(!navigator.serviceWorker.controller)return;
  const hero=document.querySelector('.phero-img');
  ['js/auth-config.js?v='+MF_BUILD,'js/auth.min.js?v='+MF_BUILD,
   hero&&hero.currentSrc?new URL(hero.currentSrc).pathname.replace(/^\//,''):'']
   .filter(Boolean).forEach(u=>fetch(u).then(x=>x.arrayBuffer()).catch(()=>{}));
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}};
 if(navigator.serviceWorker.controller)warm();
 else navigator.serviceWorker.addEventListener('controllerchange',warm,{once:true});
}).catch(()=>{})};
 /* Stage 230: register now, not on idle — beforeinstallprompt only
    fires once a SW with a fetch handler controls the page, and the
    install banner tap used to arrive before that. */
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',reg,{once:true});else reg()};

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
function lessonExercises(lv,u){if(u.bespokeExercises)return u.bespokeExercises;
 return (lv==='A1'&&u.id===1)?sampleExercises(u):generatedLessonExercises(lv,u)}
function grammarExplainerHTML(){const verbs={parler:'parl',manger:'mang',regarder:'regard',écouter:'écout'};
 const ends=[['je','e'],['tu','es'],['il / elle','e'],['nous','ons'],['vous','ez'],['ils / elles','ent']];
 return `<section class="block card" id="grammarAnim"><h2 class="title">${icon('zap','section-icon')} القاعدة متحركة: جرّب بنفسك</h2>
 <p class="muted">اختار فعل وشوف النهاية الدهبي بتتغير مع كل فاعل. الجذر ثابت، النهاية هي اللي بتتحرك.</p>
 <div class="verb-switch" role="group" aria-label="اختر فعل">${Object.keys(verbs).map((v,i)=>`<button data-verb="${v}" aria-pressed="${i===0}">${v}</button>`).join('')}</div>
 <div class="grammar-anim" lang="fr">${ends.map(([p,e])=>`<div class="row"><span class="pron">${p}</span><span><span class="stem">parl</span><span class="end">${e}</span></span></div>`).join('')}</div>
 <p class="muted">ملحوظة نطق: نهايات je/tu/il/ils بتتنطق زي بعض تقريبًا، و-ent ساكتة. وmanger مع nous بتبقى <span class="fr" lang="fr"><strong>mangeons</strong></span>.</p></section>`}
function injectGrammar(){if(!['#/lesson/A1/1','#/lesson/A1/1/step-grammar'].includes(location.hash)||$('#grammarAnim'))return;
 const g=$('#step-grammar');
 if(g){g.insertAdjacentHTML('beforeend',grammarExplainerHTML());
  const stems={parler:'parl',manger:'mang',regarder:'regard',écouter:'écout'};
  $$('#grammarAnim [data-verb]').forEach(b=>b.onclick=()=>{
   $$('#grammarAnim [data-verb]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   $$('#grammarAnim .stem').forEach((s,i)=>{s.textContent=stems[b.dataset.verb]+(b.dataset.verb==='manger'&&i===3?'e':'')});
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $$('#grammarAnim .end').forEach((el,i)=>el.animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:350,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)'}))})}}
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
function animateIn(){const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const showAll=()=>$$('.reveal').forEach(e=>e.classList.add('shown'));
 if(reduced||!('IntersectionObserver' in window)){showAll();return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  e.target.classList.add('shown');
  io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -4% 0px'});
 $$('.reveal').forEach((e,i)=>{e.style.setProperty('--d',((i%6)*60)+'ms');io.observe(e)});
 /* safety net: content must never stay invisible (no layout reads) */
 setTimeout(showAll,2500)}
/* Native smooth scroll (CSS) — no scroll-jacking library. */
injectGrammar();

/* Update check (round-24): a tab left open never learned about a new
   build (check ran once at load, and was skipped entirely if an exam
   was locked at that moment), while the new SW already claimed the
   page — old JS then lazy-loaded new-build data. Now: check on load
   and on return to the tab (throttled); reload at once only when
   idle, otherwise defer to the next navigation (router applies
   _pendingBuild, never mid-exam). Reload once per build. */
let _reloadAttempted=0;
function reloadForBuild(build){
 /* Loop-proof: claim this build in persistent storage BEFORE reloading.
    If storage is blocked we do not auto-reload at all — a stale cached
    shell + fresh version.json must never spin refreshes on entry. */
 if(_reloadAttempted>=build)return;
 let claimed=false;
 for(const st of [localStorage,sessionStorage]){try{
  if((+st.getItem('mf.reloadedFor')||0)>=build)return;
  st.setItem('mf.reloadedFor',String(build));
  claimed=st.getItem('mf.reloadedFor')===String(build);if(claimed)break}catch(e){}}
 if(!claimed)return;
 _reloadAttempted=build;
 let went=false;const go=()=>{if(!went){went=true;location.reload()}};
 setTimeout(go,1500); /* SW update must never hang the refresh */
 if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)
  navigator.serviceWorker.getRegistration().then(reg=>reg?reg.update():null).then(go).catch(go);
 else go()}
let _updChecked=0;
function checkUpdate(){
 if(Date.now()-_updChecked<60000)return;_updChecked=Date.now();
 const ctl=('AbortController' in window)?new AbortController():null;
 const kill=ctl?setTimeout(()=>ctl.abort(),4000):0;
 fetch('version.json?t='+Date.now(),{cache:'no-store',signal:ctl?ctl.signal:undefined})
  .then(r=>r.json()).then(v=>{clearTimeout(kill);
  if(!v||!(v.build>MF_BUILD))return;
  /* Stage 251: never auto-reload over a pronunciation recording or
     its result; the update applies on the next navigation instead. */
  if(examLock||_userEngaged||document.hidden
    ||location.hash.startsWith('#/pronunciation')){_pendingBuild=v.build;return}
  reloadForBuild(v.build)}).catch(()=>clearTimeout(kill))}
setTimeout(checkUpdate,2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate()});

/* ===== Stage 11: homepage order — welcome, levels, curricula, library, graduates, tools (real photography, proven landing patterns) ===== */
function viewHome(){const done=Object.keys(state.done).length;const due=srsDueCount();
 const nxt=nextUnit(),streak=currentStreak();
 const returning=!!(done||due||state.placement||state.xp>0||streak);
 /* CTA follows the learner, not the brochure: review first when due,
    then continue where they stopped; placement only for newcomers
    (or as secondary for someone who played but never placed). */
 const cta=due
  ?`<a class="btn gold big" href="#/review">ابدأ المراجعة (${due} بطاقة)</a>
   ${nxt?`<a class="btn glass big" href="#/lesson/${nxt.lv}/${nxt.u.id}">كمّل ${nxt.lv} · وحدة ${nxt.u.id}</a>`:`<a class="btn glass big" href="#/dashboard">لوحة تقدمي</a>`}`
  :done&&nxt
  ?`<a class="btn gold big" href="#/lesson/${nxt.lv}/${nxt.u.id}">كمّل من حيث وقفت: ${nxt.lv} · وحدة ${nxt.u.id}</a>
   <a class="btn glass big" href="#/dashboard">لوحة تقدمي</a>`
  :done
  ?`<a class="btn gold big" href="#/dashboard">لوحة تقدمي</a>
   <a class="btn glass big" href="#/exams">امتحانات الأقسام</a>`
  :state.placement
  ?`<a class="btn gold big" href="#/lesson/${nxt.lv}/${nxt.u.id}">ابدأ من مستواك ${nxt.lv} · وحدة ${nxt.u.id}</a>
   <a class="btn glass big" href="#/levels">تصفح المستويات</a>`
  :returning
  ?`<a class="btn gold big" href="#/lesson/${nxt.lv}/${nxt.u.id}">ابدأ أول درس</a>
   <a class="btn glass big" href="#/placement">اعرف مستواك الحقيقي</a>`
  :`<a class="btn gold big" href="#/placement">اعرف مستواك الحقيقي</a>
   <a class="btn glass big" href="#/lesson/A1/1">جرّب أول درس</a>`;
 const enHome=siteLang==='en';
 const streakTxt=enHome?(streak===1?'1 day':streak+' days'):(streak===1?'يوم واحد':streak===2?'يومين':streak<=10?streak+' أيام':streak+' يوم');
 const nextParts=[];
 if(streak)nextParts.push(enHome?`${icon('flame')} Your streak: ${streakTxt}${state.lastDay===today()?' — done for today':' — study today so you do not lose it'}`:`${icon('flame')} سلسلتك ${streakTxt}${state.lastDay===today()?' وكمّلت النهاردة':' — ذاكر النهاردة عشان ما تقعش'}`);
 if(due)nextParts.push(`عندك ${due} بطاقة مراجعة مستحقة النهاردة`);
 else if(done)nextParts.push(`خلّصت ${done} من 72 وحدة`);
 else if(state.placement)nextParts.push(`مستواك المقترح ${state.placement}`);
 const welcomeName=(()=>{try{const u=window.MF_AUTH&&MF_AUTH.user&&MF_AUTH.user();if(u&&u.displayName)return u.displayName;return localStorage.getItem('mf.signedIn')==='1'?(localStorage.getItem('mf.displayName')||''):''}catch(e){return ''}})();
 main.innerHTML=`
 <section class="phero">
  <picture><source media="(max-width:700px)" srcset="assets/photos/hero-eiffel-mobile.webp"><img class="phero-img" src="assets/photos/hero-eiffel.webp" srcset="assets/photos/hero-eiffel-sm.webp 800w, assets/photos/hero-eiffel.webp 1600w" sizes="(min-width:1240px) 1116px,100vw" alt="برج إيفل، رمز باريس وفرنسا" width="1600" height="1064" fetchpriority="high" decoding="async"></picture>
  <div class="phero-shade"></div>
  <div class="phero-in">
   <h1>${enHome?(welcomeName?`Welcome, ${esc(welcomeName)},<br>to <span class="phero-brand" dir="ltr">MF</span> — learn French`:'Welcome to <span class="phero-brand" dir="ltr">MF</span><br>learn French'):(welcomeName?`مرحبًا بك ${esc(welcomeName)}<br>في <span class="phero-brand" dir="ltr">MF</span> لتعلم اللغة الفرنسية`:'مرحبًا بك في <span class="phero-brand" dir="ltr">MF</span><br>لتعلم اللغة الفرنسية')}</h1>
   <p class="phero-sub">${enHome?'A complete curriculum based on the European CEFR framework.':'منهج كامل على إطار CEFR الأوروبي.'}</p>
   <div class="hero-cta">${cta}</div>
   ${returning&&nextParts.length?`<p class="phero-next">${enHome?'Welcome back —':'أهلًا بيك من جديد —'} ${nextParts.join(' · ')}.</p>`:''}
  </div>
 </section>
 <section class="block reveal">
   <h2 class="title big-title">${icon('layers','section-icon')} المستويات من A1 لحد C2</h2>
   <div class="level-grid home-levels">${LEVELS.map(lv=>levelCardHTML(lv)).join('')}</div>
 </section>
 <section class="block reveal cv">
   <h2 class="title big-title">${icon('school','section-icon')} مناهج المدرسة في مصر</h2>
   <div class="level-grid home-levels curr-grid">${Object.keys(CURR_TRACK_META).map(currTrackCardHTML).join('')}</div>
 </section>


<section class="lib-home reveal cv">
  <img src="assets/photos/library.webp" srcset="assets/photos/library-480.webp 480w, assets/photos/library-sm.webp 800w, assets/photos/library.webp 1600w" sizes="(max-width:820px) 100vw,(min-width:1240px) 597px,55vw" alt="مكتبة كبيرة مليانة كتب" width="1600" height="938" loading="lazy" decoding="async">
  <div class="lib-home-in">
   <p class="lib-hero-eyebrow">${icon('book')} مكتبة MF</p>
   <h2>عندنا مكتبة فرنسية كاملة</h2>
   <p>270 نصًا من A1 لحد C2، بصوت مولّد وترجمة وأسئلة فهم.</p>
   <div class="hero-cta"><a class="btn gold big" href="#/library">ادخل المكتبة</a></div>
  </div>
 </section>
<section class="grad-home reveal cv" aria-labelledby="gradHomeTitle">
  <div class="grad-home-icon">${icon('grad')}</div>
  <div class="grad-home-main">
   <p class="grad-home-eyebrow">مرشدون موثّقون</p>
   <h2 id="gradHomeTitle">خريجو MF</h2>
   <p>اسأل طالبًا موثّقًا وصل B2 أو أعلى، بمحادثة أو فيديو بموافقته — التواصل لمن عمره 18 سنة أو أكثر.</p>
  </div>
  <a class="btn gold grad-home-cta" href="#/graduates">شوف الخريجين</a>
 </section>
 <section class="block cv">
  <h2 class="title big-title">${icon('blocks','section-icon')} كل اللي تحتاجه في مكان واحد</h2>
  <div class="tools bento-grid">
   ${[['#/pronunciation','مدرب النطق','نتيجتك بالنسبة المئوية، كلمة كلمة.','mic'],
      ['#/exams','امتحانات الأقسام','امتحان لكل مهارة في كل مستوى.','grad'],
      ['#/review','المراجعة الذكية','بطاقات قبل ما تنسى.','refresh'],
      ['#/conjugation','مدرب التصريف','30 فعلًا في 11 زمنًا بصوت مولّد.','repeat'],
      ['#/search','بحث وقاموس','دور على أي كلمة واسمعها.','search'],
      ['#/games','ألعاب مفردات','ذاكرة وإملاء وتحدي سرعة.','game'],
      ['#/conversation','تدريب المحادثة','مواقف حقيقية خطوة بخطوة.','message']]
     .map(t=>`<a class="tool reveal" href="${t[0]}"><span class="tool-icon">${icon(t[3])}</span><h3>${t[1]}</h3><p>${t[2]}</p><span class="text-link">افتح ←</span></a>`).join('')}
  </div></section>
`;
 animateIn()}
