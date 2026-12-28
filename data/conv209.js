/* Stage 209 lazy: writing correction + conversation training.
   Loaded on lesson/conversation routes only (app.min budget). */
(()=>{const H=window.MF209H;const{esc,icon,speakBtn,toast,addXP,shuffle,$}=H;const main=H.getMain();
/* ===== Stage 209: writing correction (rule-based, honest) =====
   A transparent on-device checker for the most common learner errors
   (accents, elision, punctuation, a few agreement patterns). It is a
   training aid, NOT a teacher and NOT an official grade — the UI says
   so. Never wired into exam writing boxes (that would be cheating). */
const FR_SAFE_FIXES=[
 [/\bparceque\b/gi,'parce que','parce que كلمتين'],
 [/\best ce que\b/gi,'est-ce que','est-ce que بشرطات'],
 [/\baujourd hui\b/gi,"aujourd'hui","aujourd'hui بفاصلة علوية"],
 [/\bd accord\b/gi,"d'accord","d'accord بفاصلة علوية"],
 [/\bs il vous pla[iî]t\b/gi,"s'il vous plaît","s'il vous plaît"],
 [/\btres\b/gi,'très','très عليها accent grave'],
 [/\bdeja\b/gi,'déjà','déjà عليها accents'],
 [/\bfrancais\b/gi,'français','français فيها ç'],
 [/\bfrancaise\b/gi,'française','française فيها ç'],
 [/\bapres\b/gi,'après','après عليها accent grave'],
 [/\btres bien\b/gi,'très bien','très bien'],
 [/\bbeaucoup des\b/gi,'beaucoup de','بعد beaucoup بنقول de مش des'],
 [/\bje suis aller\b/gi,'je suis allé','مع être بنستخدم اسم المفعول allé'],
 [/\btu es aller\b/gi,'tu es allé','مع être بنستخدم اسم المفعول allé'],
 [/\bil est aller\b/gi,'il est allé','مع être بنستخدم اسم المفعول allé'],
 [/\belle est aller\b/gi,'elle est allée','مع être والمؤنث: allée'],
 [/\bje vais a\b/gi,'je vais à','à عليها accent لما تكون حرف جر'],
 [/\bje habite\b/gi,"j'habite","j'habite — حذف e قبل حرف متحرك"],
 [/\bje aime\b/gi,"j'aime","j'aime — حذف e قبل حرف متحرك"],
 [/\bje ai\b/gi,"j'ai","j'ai — حذف e قبل حرف متحرك"],
 [/\bje etudie\b/gi,"j'étudie","j'étudie — حذف e وaccent"],
 [/\ble ecole\b/gi,"l'école","l'école — حذف e قبل حرف متحرك"],
 [/\bla ecole\b/gi,"l'école","l'école — حذف e قبل حرف متحرك"],
 [/\bcest\b/gi,"c'est","c'est بفاصلة علوية"],
 [/\bparis\b/g,'Paris','Paris اسم مدينة بحرف كبير'],
 [/\bfrance\b/g,'France','France اسم بلد بحرف كبير'],
 [/\begypte\b/gi,'Égypte','Égypte اسم بلد بحرف كبير وaccent'],
 [/\bje suis (\d+) ans\b/gi,"j'ai $1 ans",'العمر بـavoir مش être: j\'ai … ans'],
 [/\bil a allé(?![\p{L}])/giu,'il est allé','فعل aller بيتصرف مع être في الماضي: il est allé'],
 [/\belle a allée\b/gi,'elle est allée','فعل aller بيتصرف مع être في الماضي: elle est allée'],
 [/(?<![\p{L}])[aà] le école(?![\p{L}])/giu,"à l'école",'قبل حرف متحرك le بتبقى l\' : à l\'école'],
 [/(?<![\p{L}])[aà] le marché(?![\p{L}])/giu,'au marché','à + le بتندمج وتبقى au: au marché'],
 [/(?<![\p{L}])[aà] les amis(?![\p{L}])/giu,'aux amis','à + les بتندمج وتبقى aux: aux amis']];

/* ===== Stage 213: large model-sentence bank (A1-C2) =====
   Compact bundled generator: correct templates x lexicon expand on-device
   to >100,000 model sentences, so the site adds no thousands of files and
   stays under the Cloudflare file cap. The bank is a reference for the
   nearest correct model; rules below decide errors. An unseen correct
   sentence is never declared wrong merely because it is absent. */
const WB_SUBJ=[['je',0],['tu',1],['il',2],['elle',2],['nous',3],['vous',4],['ils',5],['elles',5]];
const WB_VERBS=[ // infinitive, present forms je/tu/il/nous/vous/ils, participle
 ['parler',['parle','parles','parle','parlons','parlez','parlent'],'parlé'],
 ['regarder',['regarde','regardes','regarde','regardons','regardez','regardent'],'regardé'],
 ['écouter',['écoute','écoutes','écoute','écoutons','écoutez','écoutent'],'écouté'],
 ['étudier',['étudie','étudies','étudie','étudions','étudiez','étudient'],'étudié'],
 ['préparer',['prépare','prépares','prépare','préparons','préparez','préparent'],'préparé'],
 ['visiter',['visite','visites','visite','visitons','visitez','visitent'],'visité'],
 ['acheter',['achète','achètes','achète','achetons','achetez','achètent'],'acheté'],
 ['chercher',['cherche','cherches','cherche','cherchons','cherchez','cherchent'],'cherché'],
 ['aimer',['aime','aimes','aime','aimons','aimez','aiment'],'aimé'],
 ['préférer',['préfère','préfères','préfère','préférons','préférez','préfèrent'],'préféré'],
 ['lire',['lis','lis','lit','lisons','lisez','lisent'],'lu'],
 ['écrire',['écris','écris','écrit','écrivons','écrivez','écrivent'],'écrit'],
 ['apprendre',['apprends','apprends','apprend','apprenons','apprenez','apprennent'],'appris'],
 ['comprendre',['comprends','comprends','comprend','comprenons','comprenez','comprennent'],'compris'],
 ['faire',['fais','fais','fait','faisons','faites','font'],'fait'],
 ['prendre',['prends','prends','prend','prenons','prenez','prennent'],'pris'],
 ['voir',['vois','vois','voit','voyons','voyez','voient'],'vu'],
 ['connaître',['connais','connais','connaît','connaissons','connaissez','connaissent'],'connu'],
 ['suivre',['suis','suis','suit','suivons','suivez','suivent'],'suivi'],
 ['choisir',['choisis','choisis','choisit','choisissons','choisissez','choisissent'],'choisi']];
const WB_OBJ=['le français','la grammaire','un livre intéressant','une histoire courte','le journal','la leçon','un film français','une chanson douce','le vocabulaire nouveau','la prononciation','un exercice difficile','une question importante','le texte complet','la culture française','un projet utile','une lettre claire','le dialogue','la littérature','un article récent','une méthode efficace'];
const WB_PLACE=['à la maison','à l’école','au bureau','à la bibliothèque','dans la classe','au marché','dans le parc','à Paris','en France','chez un ami','dans un café','à l’université'];
const WB_TIME=['chaque jour','le matin','le soir','cette semaine','avec attention','avec plaisir','sans stress','régulièrement','souvent','depuis un mois'];
const WB_AVOIR=['ai','as','a','avons','avez','ont'];
const WB_ETRE=['suis','es','est','sommes','êtes','sont'];
const WB_ALLER=['vais','vas','va','allons','allez','vont'];
const WB_SUBJONCTIF={parler:['parle','parles','parle','parlions','parliez','parlent'],étudier:['étudie','étudies','étudie','étudiions','étudiiez','étudient'],lire:['lise','lises','lise','lisions','lisiez','lisent'],écrire:['écrive','écrives','écrive','écrivions','écriviez','écrivent'],apprendre:['apprenne','apprennes','apprenne','apprenions','appreniez','apprennent'],faire:['fasse','fasses','fasse','fassions','fassiez','fassent'],prendre:['prenne','prennes','prenne','prenions','preniez','prennent'],voir:['voie','voies','voie','voyions','voyiez','voient']};
const wbCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const wbJe=(subj,verb)=>subj==='je'&&/^[aeiouyàâéèêëîïôùûh]/i.test(verb)?"j’"+verb:subj+' '+verb;
let WB_BANK=null,WB_INDEX=null,WB_LEN=null,WB_EXACT=null;
function buildWritingBank(){
 if(WB_BANK)return WB_BANK;
 const out=[];const add=(level,s)=>out.push(level+'|'+wbCap(s.replace(/’/g,"'"))+'.');
 for(const[subj,pi]of WB_SUBJ)for(const[inf,forms,part]of WB_VERBS)for(const obj of WB_OBJ){
  add('A1',wbJe(subj,forms[pi])+' '+obj);
  for(const place of WB_PLACE)add('A1',wbJe(subj,forms[pi])+' '+obj+' '+place);
  for(const time of WB_TIME)add('A2',wbJe(subj,forms[pi])+' '+obj+' '+time);
  add('A2',wbJe(subj,WB_AVOIR[pi])+' '+part+' '+obj+' hier');
  add('A2',wbJe(subj,WB_ALLER[pi])+' '+inf+' '+obj+' demain');
  add('B1',wbJe(subj,forms[pi])+' '+obj+' parce que c’est utile pour progresser');
  add('B1','quand '+wbJe(subj,forms[pi])+' '+obj+', je comprends mieux la langue');
 }
 for(const[subj,pi]of WB_SUBJ)for(const obj of WB_OBJ)for(const place of WB_PLACE)for(const time of WB_TIME)
  add('A2',wbJe(subj,WB_ALLER[pi])+' '+place+' '+time+' pour étudier '+obj);
 const triggers=['il faut que','je veux que','bien que','avant que','pour que'];
 for(const trig of triggers)for(const[subj,pi]of WB_SUBJ)for(const inf of Object.keys(WB_SUBJONCTIF))for(const obj of WB_OBJ)
  add('B2',trig+' '+wbJe(subj,WB_SUBJONCTIF[inf][pi])+' '+obj+' avec attention');
 const connectors=['cependant','en revanche','par conséquent','en outre','néanmoins','de plus','en effet','autrement dit'];
 for(const c of connectors)for(const[subj,pi]of WB_SUBJ)for(const[inf,forms]of WB_VERBS)for(const obj of WB_OBJ)
  add(pi<3?'C1':'C2',c+', '+wbJe(subj,forms[pi])+' '+obj+' afin de développer une expression plus précise et nuancée');
 const opinions=['à mon avis','selon moi','il me semble que','je suis convaincu que','on peut affirmer que'];
 for(const op of opinions)for(const[subj,pi]of WB_SUBJ)for(const[inf,forms]of WB_VERBS)for(const obj of WB_OBJ)
  add('C1',op+' '+wbJe(subj,forms[pi])+' '+obj+' constitue un moyen efficace de progresser durablement');
 WB_BANK=out;WB_INDEX=new Map();WB_LEN=new Uint8Array(out.length);WB_EXACT=new Map();
 const stop=new Set('je tu il elle nous vous ils elles le la les un une des de du au aux à en et est sont que qui pour avec dans sur ce cette ces mon ma mes ton ta tes son sa ses'.split(' '));
 out.forEach((row,id)=>{const norm=wbNorm(row.slice(3));if(!WB_EXACT.has(norm))WB_EXACT.set(norm,id);const toks=new Set(norm.split(' '));WB_LEN[id]=Math.min(255,[...toks].filter(t=>t.length>=4).length);
  toks.forEach(t=>{if(t.length<4||stop.has(t))return;let a=WB_INDEX.get(t);if(!a)WB_INDEX.set(t,a=[]);a.push(id)})});
 return out}
function wbNorm(s){return String(s||'').toLowerCase().replace(/[àâä]/g,'a').replace(/[éèêë]/g,'e').replace(/[îï]/g,'i').replace(/[ôö]/g,'o').replace(/[ùûü]/g,'u').replace(/ç/g,'c').replace(/’/g,"'").replace(/[^a-z0-9']+/g,' ').trim()}
function nearestModel(text){
 buildWritingBank();
 const first=String(text||'').split(/[.!?…\n]+/).map(x=>x.trim()).filter(Boolean)[0]||'';
 const exactId=WB_EXACT.get(wbNorm(first));if(exactId!==undefined){const row=WB_BANK[exactId];return{level:row.slice(0,2),sentence:row.slice(3),score:100}}
 const toks=[...new Set(wbNorm(first).split(' ').filter(t=>t.length>=3))];
 if(toks.length<3)return null;
 const cand=new Map();
 const rare=toks.filter(t=>WB_INDEX.has(t)).sort((a,b)=>WB_INDEX.get(a).length-WB_INDEX.get(b).length).slice(0,5);
 for(const t of rare){for(const id of WB_INDEX.get(t))cand.set(id,(cand.get(id)||0)+1)}
 let best=null,bestScore=0;
 const longCount=toks.filter(t=>t.length>=4).length||toks.length;
 for(const[id,hits]of cand){if(hits<2)continue;
  let score=hits/Math.max(longCount,WB_LEN[id]||longCount);const subj=wbNorm(first).split(' ')[0];if(['je','tu','il','elle','nous','vous','ils','elles'].includes(subj)&&wbNorm(WB_BANK[id].slice(3)).startsWith(subj+' '))score+=.08;
  if(score>bestScore){const row=WB_BANK[id];bestScore=score;best={level:row.slice(0,2),sentence:row.slice(3),score:Math.round(score*100)}}}
 return bestScore>=.35?best:null}
/* Extra high-frequency learner-error rules (stage 213). */
const WB_NOUNS_M='marché bureau parc café livre journal texte dialogue projet article exercice vocabulaire film matin soir travail cours examen problème voyage pays monde temps jour mois an'.split(' ');
const WB_NOUNS_F='école maison classe bibliothèque université leçon question histoire chanson lettre méthode culture littérature prononciation grammaire ville gare pharmacie boulangerie'.split(' ');
const WB_PLURALS='amis livres questions exercices textes enfants étudiants professeurs parents voisins collègues résultats problèmes idées phrases mots'.split(' ');
function extraWritingIssues(fixed,issues){
 const apply=(re,to,why)=>{const m=fixed.match(re);if(m){const shown=m[0].replace(re,to);
  const cap=/^[A-ZÀ-Ö]/.test(m[0])&&typeof shown==='string'?shown.charAt(0).toUpperCase()+shown.slice(1):shown;issues.push({type:'fix',msg:`«${m[0]}» ← «${cap}» — ${why}`});fixed=fixed.replace(re,typeof to==='function'?cap:cap)}};
 apply(/\bje suis (faim|soif|chaud|froid|peur|raison|tort)\b/gi,"j'ai $1",'الحالات دي بـavoir: j’ai faim/soif/peur…');
 apply(/\btu es (faim|soif|peur|raison|tort)\b/gi,'tu as $1','الحالات دي بـavoir مش être');
 apply(/\bil est (faim|soif|peur|raison|tort)\b/gi,'il a $1','الحالات دي بـavoir مش être');
 apply(/\belle est (faim|soif|peur|raison|tort)\b/gi,'elle a $1','الحالات دي بـavoir مش être');
 apply(/\bje suis besoin de\b/gi,"j'ai besoin de",'avoir besoin de = محتاج');
 apply(/\bje suis envie de\b/gi,"j'ai envie de",'avoir envie de = نفسي في');
 for(const n of WB_NOUNS_M){apply(new RegExp('\\bà le '+n+'\\b','gi'),'au '+n,'à + le = au');
  apply(new RegExp('\\bde le '+n+'\\b','gi'),'du '+n,'de + le = du');
  apply(new RegExp('\\bla '+n+'\\b','gi'),'le '+n,n+' مذكر: le '+n)}
 for(const n of WB_NOUNS_F){const art=/^[aeiouyàâéèêëîïôùûh]/i.test(n)?"l'":'la ';
  apply(new RegExp('\\bà le '+n+'\\b','gi'),'à '+art+n,'راجع أداة التعريف: à '+art+n);
  apply(new RegExp('\\ble '+n+'\\b','gi',),art+n,n+' مؤنث: '+art+n)}
 for(const n of WB_PLURALS){apply(new RegExp('\\bà les '+n+'\\b','gi'),'aux '+n,'à + les = aux');
  apply(new RegExp('\\bde les '+n+'\\b','gi'),'des '+n,'de + les = des')}
 apply(/\bje vais à (parler|étudier|lire|écrire|apprendre|faire|prendre|voir|manger|travailler|partir|venir)\b/gi,'je vais $1','بعد aller + مصدر من غير à لما المعنى مستقبل قريب');
 apply(/\bje peux (parle|étudie|lis|écris|apprends|fais|prends|vois|mange|travaille)\b/gi,(m,v)=>'je peux '+({parle:'parler','étudie':'étudier',lis:'lire','écris':'écrire',apprends:'apprendre',fais:'faire',prends:'prendre',vois:'voir',mange:'manger',travaille:'travailler'}[v.toLowerCase()]||v),'بعد pouvoir بنستخدم المصدر');
 apply(/\bil faut (parle|étudie|lis|écris|apprends|fais|prends|vois)\b/gi,(m,v)=>'il faut '+({parle:'parler','étudie':'étudier',lis:'lire','écris':'écrire',apprends:'apprendre',fais:'faire',prends:'prendre',vois:'voir'}[v.toLowerCase()]||v),'il faut + مصدر');
 apply(/\belle est grand\b/gi,'elle est grande','المؤنث grande');
 apply(/\belle est petit\b/gi,'elle est petite','المؤنث petite');
 apply(/\bils sont grand\b/gi,'ils sont grands','الجمع grands');
 apply(/\belles sont grand\b/gi,'elles sont grandes','جمع المؤنث grandes');
 apply(/\bje ne sais pas rien\b/gi,'je ne sais rien','نفي واحد: ne…rien');
 apply(/\bje n'ai pas de temps\b/gi,"je n'ai pas le temps",'التعبير الصح: je n’ai pas le temps');
 apply(/\bplus meilleur\b/gi,'meilleur','meilleur لوحدها من غير plus');
 apply(/\btrès beaucoup\b/gi,'beaucoup','beaucoup لوحدها من غير très');
 apply(/\bje suis en retard de\b/gi,'je suis en retard à cause de','en retard à cause de = متأخر بسبب');
 apply(/\bdépendre à\b/gi,'dépendre de','dépendre de = يعتمد على');
 apply(/\bpenser de (toi|moi|lui|elle|nous|vous|eux)\b/gi,'penser à $1','penser à + شخص = يفكر فيه');
 apply(/\bhabiter en Paris\b/gi,'habiter à Paris','المدينة بـà: à Paris');
 apply(/\baller en Paris\b/gi,'aller à Paris','المدينة بـà: à Paris');
 apply(/\b(vais|vas|va|allons|allez|vont|aller) à France\b/gi,'$1 en France','البلد المؤنث بـen: en France');
 apply(/\bje suis de Égypte\b/gi,"je suis d'Égypte",'de قبل حرف متحرك بتبقى d’');
 // subject-verb mismatches generated from the bank verb table
 for(const[inf,forms]of WB_VERBS){
  const wrong={je:[forms[3],forms[5]],tu:[forms[0]],nous:[forms[0],forms[2]],vous:[forms[0]],ils:[forms[2]],elles:[forms[2]]};
  for(const[subj,pi]of WB_SUBJ){for(const w of (wrong[subj]||[])){
   if(!w||w===forms[pi])continue;
   apply(new RegExp('\\b'+subj+' '+w+'\\b','gi'),wbJe(subj,forms[pi]),'تصريف '+inf+' مع '+subj+': '+wbJe(subj,forms[pi]))}}}
 return fixed}

function analyzeWriting(text){
 const issues=[];let fixed=String(text||'');
 const words=(fixed.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)||[]);
 if(words.length<5)return{issues:[{type:'warn',msg:'اكتب 5 كلمات على الأقل عشان أقدر أراجع معاك.'}],fixed,score:0,stats:{words:words.length,sentences:0,connectors:0}};
 fixed=extraWritingIssues(fixed,issues);
 for(const[re,to,why]of FR_SAFE_FIXES){if(!why)continue;
  const m=fixed.match(re);if(m){const shown=m[0].replace(re,to);const cap=/^[A-ZÀ-Ö]/.test(m[0])&&typeof shown==='string'?shown.charAt(0).toUpperCase()+shown.slice(1):shown;issues.push({type:'fix',msg:`«${m[0]}» ← «${cap}» — ${why}`});fixed=fixed.replace(re,typeof to==='function'?cap:cap)}}
 if(/ {2,}/.test(fixed)){issues.push({type:'fix',msg:'مسافات مزدوجة اتشالت.'});fixed=fixed.replace(/ {2,}/g,' ')}
 if(/\s+[,.]/.test(fixed)){issues.push({type:'fix',msg:'مافيش مسافة قبل النقطة أو الفاصلة في الفرنساوي.'});fixed=fixed.replace(/\s+([,.])/g,'$1')}
 if(/[^ \n][?!;:]/.test(fixed)){issues.push({type:'fix',msg:'في الفرنساوي بنسيب مسافة قبل ? ! ; : — اتضافت.'});fixed=fixed.replace(/([^\s])([?!;:])/g,'$1 $2')}
 const capFix=fixed.replace(/(^\s*[a-zàâäéèêëîïôöùûüç])|([.!?]\s+[a-zàâäéèêëîïôöùûüç])/g,s=>s.toUpperCase());
 if(capFix!==fixed){issues.push({type:'fix',msg:'كل جملة بتبدأ بحرف كبير.'});fixed=capFix}
 if(!/[.!?…]\s*$/.test(fixed.trim())){issues.push({type:'warn',msg:'آخر جملة مش منتهية بنقطة أو علامة استفهام.'})}
 const rep=fixed.match(/\b([\p{L}']{2,})\s+\1\b/iu);
 if(rep)issues.push({type:'warn',msg:`كلمة «${rep[1]}» متكررة ورا بعض — قصدك كده؟`});
 if(/\b(les|des|mes|tes|ses|ces)\s+[\p{L}]+[^sxz]\s+(est|a)\b/iu.test(fixed))
  issues.push({type:'warn',msg:'راجع الجمع: بعد les/des الاسم والفعل غالبًا جمع (sont/ont مش est/a).'});
 if(/\bje\s+[aeiouyàâéèêëîïôùûh]/i.test(fixed))
  issues.push({type:'warn',msg:'راجع je قبل حرف متحرك: غالبًا بتبقى j\' (زي j\'aime).'});
 if(/\b(a|à)\s+(le|la|les)\b/i.test(fixed)&&/\b(je|tu|il|elle|nous|vous|ils|elles)\s+(vais|vas|va|allons|allez|vont)\s+a\b/i.test(fixed))
  issues.push({type:'warn',msg:'راجع à (حرف جر) مقابل a (فعل avoir).'});
 const sentences=fixed.split(/[.!?…]+/).map(s=>s.trim()).filter(Boolean);
 const conn=(fixed.toLowerCase().match(/\b(et|mais|parce que|donc|alors|ensuite|d'abord|enfin|cependant|pourtant|par exemple|en plus)\b/g)||[]).length;
 if(sentences.length>=3&&conn===0)issues.push({type:'tip',msg:'جرّب روابط بين الجمل: et, mais, parce que, ensuite, enfin.'});
 if(words.length>=40&&sentences.length<3)issues.push({type:'tip',msg:'النص طويل في جمل قليلة — قسّمه جمل أقصر أوضح.'});
 const uniq=new Set(words.map(w=>w.toLowerCase())).size;
 let score=100-issues.filter(i=>i.type==='fix').length*6-issues.filter(i=>i.type==='warn').length*8;
 if(conn>=2)score+=4;if(uniq/Math.max(words.length,1)>.55)score+=4;
 score=Math.max(10,Math.min(100,score));
 const model=nearestModel(fixed);if(model&&model.score>=98)issues.push({type:'tip',msg:'جملتك مطابقة لنموذج صحيح في بنك الجمل ('+model.level+').'});else if(model)issues.push({type:'tip',msg:'أقرب نموذج صحيح من بنك الجمل ('+model.level+'): «'+model.sentence+'» — قارن تركيبها بجملتك.'});
 return{issues,fixed,score,model,stats:{words:words.length,sentences:sentences.length,connectors:conn,bank:WB_BANK?WB_BANK.length:0}}}
/* ===== Stage 209: conversation training =====
   Turn-based scenarios: listen to the partner, then either pick the
   natural reply or type your own (keyword-checked). Honest scope:
   guided practice, not a free conversation with a human/AI. */
const CONV_SCENARIOS=[
 {id:'cafe',level:'A1',title:'في الكافيه',goal:'اطلب مشروب وادفع بأدب',turns:[
  {p:'Bonjour ! Vous désirez ?',ar:'أهلًا! حضرتك عايز إيه؟',opts:['Je voudrais un café, s\'il vous plaît.','Je suis café.','Café moi vite.'],ok:0,keys:['voudrais','café','cafe'],why:'Je voudrais = أنا عايز بأدب.'},
  {p:'Avec du lait ou sans lait ?',ar:'بلبن ولا من غير لبن؟',opts:['Avec du lait, merci.','Je lait oui.','Lait est moi.'],ok:0,keys:['lait'],why:'Avec du lait = بلبن.'},
  {p:'Voilà votre café. Ça fera trois euros.',ar:'اتفضل القهوة، الحساب 3 يورو.',opts:['Voici trois euros, merci beaucoup.','Je euros trois.','Donne argent.'],ok:0,keys:['voici','euros','merci'],why:'Voici = اتفضل.'},
  {p:'Merci, bonne journée !',ar:'شكرًا، يومك سعيد!',opts:['Merci, à vous aussi !','Je journée.','Au revoir café.'],ok:0,keys:['aussi','merci','revoir'],why:'À vous aussi = وانت كمان.'}]},
 {id:'intro',level:'A1',title:'أول تعارف',goal:'عرّف بنفسك واسأل عن اللي قدامك',turns:[
  {p:'Salut ! Comment tu t\'appelles ?',ar:'أهلًا! اسمك إيه؟',opts:['Je m\'appelle Karim. Et toi ?','Je Karim nom.','Appelle moi tu.'],ok:0,keys:['appelle'],why:'Je m\'appelle = اسمي.'},
  {p:'Moi, c\'est Léa. Tu viens d\'où ?',ar:'أنا ليا. انت منين؟',opts:['Je viens d\'Égypte.','Je Égypte viens.','Moi pays.'],ok:0,keys:['viens','égypte','egypte'],why:'Je viens de/d\' = أنا من.'},
  {p:'Tu apprends le français depuis longtemps ?',ar:'بتتعلم فرنساوي من زمان؟',opts:['Non, je commence cette année.','Je français longtemps non.','Apprendre moi.'],ok:0,keys:['commence','non','oui','depuis'],why:'Je commence = أنا ببدأ.'},
  {p:'Enchantée ! À bientôt, Karim.',ar:'تشرفت بيك! أشوفك قريب يا كريم.',opts:['Enchanté aussi, à bientôt !','Je bientôt.','Léa merci nom.'],ok:0,keys:['enchanté','enchante','bientôt','bientot'],why:'Enchanté = تشرفت.'}]},
 {id:'directions',level:'A2',title:'اسأل عن الطريق',goal:'اسأل عن المحطة وافهم الاتجاهات',turns:[
  {p:'Bonjour, vous cherchez quelque chose ?',ar:'أهلًا، بتدور على حاجة؟',opts:['Oui, excusez-moi, où est la gare ?','Gare où moi ?','Je cherche gare vite.'],ok:0,keys:['gare','où','ou'],why:'Où est… ? = فين؟'},
  {p:'Allez tout droit, puis tournez à gauche.',ar:'امشِ على طول، وبعدين لف شمال.',opts:['Tout droit, puis à gauche. C\'est loin ?','Je gauche droit.','Tourne moi.'],ok:0,keys:['gauche','loin','droit'],why:'À gauche = شمال، tout droit = على طول.'},
  {p:'Non, c\'est à cinq minutes à pied.',ar:'لا، خمس دقايق مشي.',opts:['Parfait, merci beaucoup !','Je pied cinq.','Minutes moi.'],ok:0,keys:['merci','parfait'],why:'À pied = مشي.'},
  {p:'De rien, bon voyage !',ar:'العفو، رحلة سعيدة!',opts:['Merci, au revoir !','Voyage je.','Gare merci pied.'],ok:0,keys:['merci','revoir'],why:'Bon voyage = رحلة سعيدة.'}]},
 {id:'doctor',level:'B1',title:'عند الدكتور',goal:'اشرح أعراضك وافهم النصيحة',turns:[
  {p:'Bonjour, qu\'est-ce qui vous amène ?',ar:'أهلًا، إيه اللي جابك؟',opts:['J\'ai mal à la tête depuis deux jours.','Tête moi mal.','Je docteur tête.'],ok:0,keys:['mal','tête','tete'],why:'J\'ai mal à = عندي ألم في.'},
  {p:'Vous avez de la fièvre ?',ar:'عندك سخونية؟',opts:['Oui, un peu, surtout le soir.','Fièvre moi soir.','Je chaud oui.'],ok:0,keys:['oui','non','fièvre','fievre'],why:'Avoir de la fièvre = عنده سخونية.'},
  {p:'Reposez-vous et buvez beaucoup d\'eau.',ar:'ارتاح واشرب ميه كتير.',opts:['D\'accord. Je dois prendre un médicament ?','Eau moi beaucoup.','Repos je.'],ok:0,keys:['médicament','medicament','accord'],why:'Je dois = لازم.'},
  {p:'Oui, voici l\'ordonnance. Revenez si ça continue.',ar:'أيوه، اتفضل الروشتة. ارجع لو استمر.',opts:['Merci docteur, au revoir.','Ordonnance moi.','Continue je.'],ok:0,keys:['merci','revoir'],why:'Ordonnance = روشتة.'}]},
 {id:'work',level:'B2',title:'مقابلة شغل',goal:'اتكلم عن خبرتك وخططك',turns:[
  {p:'Parlez-moi de votre expérience.',ar:'كلمني عن خبرتك.',opts:['J\'ai travaillé trois ans dans le service client.','Je travail client.','Expérience moi trois.'],ok:0,keys:['travaillé','travaille','expérience','experience','ans'],why:'J\'ai travaillé = اشتغلت.'},
  {p:'Pourquoi voulez-vous ce poste ?',ar:'ليه عايز الوظيفة دي؟',opts:['Parce que je veux évoluer et apprendre de nouvelles compétences.','Je poste veux.','Parce travail.'],ok:0,keys:['parce','veux','apprendre','évoluer','evoluer'],why:'Parce que je veux = عشان أنا عايز.'},
  {p:'Quelles sont vos qualités ?',ar:'إيه مميزاتك؟',opts:['Je suis organisé et je travaille bien en équipe.','Je qualité équipe.','Moi organisé.'],ok:0,keys:['organisé','organise','équipe','equipe','suis'],why:'Je suis + صفة.'},
  {p:'Merci. Nous vous répondrons la semaine prochaine.',ar:'شكرًا. هنرد عليك الأسبوع الجاي.',opts:['Merci pour votre temps. Bonne journée !','Semaine moi.','Répondre vous.'],ok:0,keys:['merci'],why:'Merci pour votre temps = شكرًا على وقتك.'}]},
 {id:'debate',level:'C1',title:'نقاش رأي',goal:'عبّر عن رأيك ورد بأدب على رأي مخالف',turns:[
  {p:'À mon avis, le télétravail rend les gens moins efficaces.',ar:'في رأيي، الشغل من البيت بيخلي الناس أقل كفاءة.',opts:['Je comprends, mais cela dépend surtout de l\'organisation.','Non, tu as tort, point.','Télétravail moi.'],ok:0,keys:['comprends','dépend','depend','mais'],why:'Je comprends, mais… = فاهم، بس…'},
  {p:'Pourtant, la communication devient plus lente.',ar:'ومع ذلك، التواصل بيبقى أبطأ.',opts:['C\'est vrai, même si les outils numériques aident beaucoup.','Communication lente non.','Outils moi.'],ok:0,keys:['vrai','même','meme','outils'],why:'Même si = حتى لو.'},
  {p:'Donc, vous êtes entièrement pour ?',ar:'يعني انت معاه تمامًا؟',opts:['Pas entièrement : un modèle hybride me semble plus équilibré.','Oui tout.','Hybride je.'],ok:0,keys:['hybride','équilibré','equilibre','entièrement','entierement'],why:'Modèle hybride = نموذج مختلط.'},
  {p:'C\'est un point de vue intéressant.',ar:'دي وجهة نظر مثيرة للاهتمام.',opts:['Merci, l\'important est de rester flexible.','Point vue moi.','Flexible je.'],ok:0,keys:['merci','flexible','important'],why:'L\'important est de = المهم هو.'}]}];
function viewConversation(id){
 const sc=CONV_SCENARIOS.find(s=>s.id===id);
 if(!sc){main.innerHTML=`<h2 class="title">${icon('message','section-icon')} تدريب المحادثة</h2>
  <p class="muted">اختار موقف واسمع الطرف التاني، وبعدين رد باختيار الرد الطبيعي أو اكتب ردك بنفسك. ده تدريب موجّه خطوة بخطوة، مش محادثة حرة مع بني آدم — والمحادثة الحقيقية مع خريجو MF موجودة في قسمهم.</p>
  <div class="tools bento-grid">${CONV_SCENARIOS.map(s=>`<a class="tool" href="#/conversation/${s.id}"><span class="tool-icon">${icon('message')}</span><h3>${s.title} · ${s.level}</h3><p>${s.goal}</p><span class="text-link">ابدأ ←</span></a>`).join('')}</div>`;return}
 let turn=0,score=0;const doneKey='mf.convDone.'+sc.id;
 const render=()=>{
  if(turn>=sc.turns.length){
   const first=!localStorage.getItem(doneKey);
   if(first){try{localStorage.setItem(doneKey,'1')}catch(e){}addXP(15,'لإكمال تدريب محادثة: '+sc.title)}
   main.innerHTML=`<h2 class="title">${icon('trophy','section-icon')} خلصت: ${sc.title}</h2>
    <div class="card"><p>جبت <strong>${score} من ${sc.turns.length}</strong> من أول مرة.</p>
    <p class="muted">عيد الموقف وحاول ترد بكتابتك انت من غير اختيارات، وبعدين مثّله بصوت عالي كله على بعضه.</p>
    <p><a class="btn gold" href="#/conversation/${sc.id}" id="convAgain">عيد الموقف</a> <a class="btn ghost" href="#/conversation">مواقف تانية</a></p></div>`;
   const ag=$('#convAgain');if(ag)ag.onclick=e=>{e.preventDefault();turn=0;score=0;render()};return}
  const t=sc.turns[turn];
  const opts=shuffle(t.opts.map((o,i)=>({o,ok:i===t.ok})));
  main.innerHTML=`<h2 class="title">${icon('message','section-icon')} ${sc.title} · ${sc.level}</h2>
   <p class="muted">الهدف: ${sc.goal} · خطوة ${turn+1} من ${sc.turns.length}</p>
   <div class="card"><div class="bubble"><span class="fr" lang="fr">${esc(t.p)}</span> ${speakBtn(t.p)}<br><span class="muted">${esc(t.ar)}</span></div>
   <p><strong>ردك:</strong></p><div id="convOpts">${opts.map((x,i)=>`<p><button type="button" class="btn ghost conv-opt" data-ok="${x.ok?1:0}"><span class="fr" lang="fr">${esc(x.o)}</span></button></p>`).join('')}</div>
   <p class="muted">أو اكتب ردك بنفسك:</p>
   <p><input id="convFree" type="text" maxlength="300" placeholder="Écris ta réponse…" aria-label="اكتب ردك بالفرنساوي" style="width:100%">
   <button type="button" class="btn small" id="convFreeBtn">ابعت ردي</button></p>
   <div id="convFeed" role="status"></div></div>`;
  const feed=(good,msg)=>{const f=$('#convFeed');if(!f)return;
   f.innerHTML=`<div class="tip-box">${good?'✅':'💡'} ${esc(msg)}<br><span class="muted">${esc(t.why)}</span>
   <p><button type="button" class="btn gold" id="convNext">${turn+1>=sc.turns.length?'شوف النتيجة':'الخطوة اللي بعدها'}</button></p></div>`;
   $('#convNext').onclick=()=>{turn++;render()}};
  main.querySelectorAll('.conv-opt').forEach(b=>b.onclick=()=>{
   const good=b.dataset.ok==='1';if(good)score++;
   main.querySelectorAll('.conv-opt').forEach(x=>x.disabled=true);
   feed(good,good?'رد طبيعي وصح.':'الرد ده مش طبيعي — الصح: '+t.opts[t.ok])});
  $('#convFreeBtn').onclick=()=>{
   const v=($('#convFree').value||'').toLowerCase();
   if(v.trim().split(/\s+/).length<2){toast('اكتب جملة كاملة');return}
   const good=t.keys.some(k=>v.includes(k));
   if(good)score++;
   main.querySelectorAll('.conv-opt').forEach(x=>x.disabled=true);
   feed(good,good?'ردك وصل المعنى صح.':'ردك مش واضح في الموقف ده — نموذج: '+t.opts[t.ok])}};
 render()}

window.MF209={analyzeWriting,viewConversation,bankCount:()=>buildWritingBank().length};
/* Warm the bank in idle time so the first correction click is fast. */
try{if(window.requestIdleCallback)requestIdleCallback(()=>buildWritingBank(),{timeout:4000});else setTimeout(buildWritingBank,1500)}catch(e){}})();
