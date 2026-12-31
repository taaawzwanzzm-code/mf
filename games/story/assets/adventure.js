/* MF – The French Adventure. Built on ready templates/engines: Phaser (MIT) scene structure + Ink/inkjs (MIT) dialogue choices. Art/font credits in index.html. */
const WORLDS=[
 ['البداية من الصفر','الحروف والأصوات والأرقام الأولى','airport'],
 ['أول كلمات فرنساوية','التحية والتعارف والأيام والشهور','cafe'],
 ['بناء الجمل','الضمائر والأفعال والأدوات والنفي','university'],
 ['الفرنساوي اليومي','العيلة والأكل واللبس والوقت','room'],
 ['محمود يوصل فرنسا','المطار والمترو والفندق والتسوق','airport'],
 ['تواصل مستقل','مواقف حقيقية بثقة أكبر','cafe'],
 ['حياة باريس','السكن والشغل والخدمات','office'],
 ['دراسة وصداقات','الجامعة والآراء والنقاش','university'],
 ['مسار مهني','المقابلات والعروض والتفاوض','office'],
 ['إتقان وقيادة','ثقافة وفروق دقيقة وطلاقة','career']];
const PLAN=[
'اكتشف الحروف الفرنساوية','الحروف الكبيرة والصغيرة','أصوات الحروف الأساسية','أصوات الحروف المتحركة','تركيبات النطق المهمة','نطق كلمات بسيطة','الأرقام 0 إلى 10','الأرقام 11 إلى 20','الأرقام حتى 100','تحدي النطق والمفردات الأول',
'التحيات','الوداع','عرّف بنفسك','اسأل عن الاسم','عبارات مهذبة','نعم ولا وردود أساسية','عبارات الفصل','أسئلة أساسية','أيام الأسبوع','الشهور والتواريخ',
'الضمائر الشخصية','فعل être','فعل avoir','أفعال منتظمة أساسية','الأدوات','المذكر والمؤنث','المفرد والجمع','صفات أساسية','النفي','كوّن جملًا بسيطة',
'العيلة','الأكل والشرب','الألوان','الملابس','الأرقام والأسعار','الوقت والمواعيد','الأنشطة اليومية','طرح الأسئلة','وصف الناس','محادثة يومية كاملة',
'مفردات المطار','إعلانات المطار','الكلام مع موظفي المطار','اسأل عن الاتجاهات','شراء تذاكر المواصلات','مترو باريس','تسجيل دخول الفندق','طلب الأكل','التسوق','النجاة في أول يوم بباريس',
'حجز موعد','عند الطبيب','في الصيدلية','البنك والحساب','البريد والطرود','استئجار شقة','مشاكل السكن','المقارنة والتفضيل','حكي الماضي','خطط المستقبل',
'العمل الجماعي','اجتماعات قصيرة','كتابة إيميل','مكالمات هاتفية','خدمة العملاء','شكاوى وحلول','السفر داخل فرنسا','الطقس والطبيعة','الأخبار الأساسية','محادثة مستقلة',
'محاضرات الجامعة','تقديم عرض','التعبير عن الرأي','الموافقة والاختلاف','السينما والكتب','الرياضة والصحة','الصداقات','ذكريات وقصص','فرضيات وشرط','نقاش B1 الكبير',
'سيرة ذاتية','مقابلة عمل','نقاط القوة','تفاوض مهني','إدارة مشروع','عرض تقديمي','كتابة رسمية','اجتماعات متقدمة','حل النزاعات','تحدي B2',
'فروق لغوية دقيقة','تعبيرات اصطلاحية','سخرية وتلاعب بالألفاظ','تحليل نصوص','خطابة وإقناع','قيادة فريق','ثقافة فرنسية عميقة','كتابة إبداعية','مناظرة متقدمة','الطلاقة الكاملة'];
/* Each playable level: teach items [fr, ar], then tasks generated as listening, meaning, writing, mission. */
const L=[
{t:PLAN[0],bg:'airport',npc:'مدام كلير',intro:'محمود وصل فرنسا ومش عارف ولا حرف. كلير هتبدأ معاه من أول خطوة.',items:[['A','حرف A — يُنطق «آ»'],['B','حرف B — يُنطق «بيه»'],['C','حرف C — يُنطق «سيه»'],['D','حرف D — يُنطق «ديه»'],['E','حرف E — يُنطق «أو» خفيفة'],['F','حرف F — يُنطق «إف»']],mission:['كلير كتبت اسم محمود: MAHMOUD. أول حرف إيه؟','M','A','F','M هو أول حرف في MAHMOUD.']},
{t:PLAN[1],bg:'airport',npc:'مدام كلير',intro:'الحرف الكبير والصغير هما نفس الحرف، بس الشكل بيختلف.',items:[['A a','كبير وصغير'],['B b','كبير وصغير'],['E e','كبير وصغير'],['M m','كبير وصغير'],['P p','كبير وصغير'],['R r','كبير وصغير']],mission:['إيه الحرف الصغير المقابل لـ P؟','p','q','b','P يقابلها p.']},
{t:PLAN[2],bg:'cafe',npc:'لوكاس',intro:'دلوقتي نسمع أصوات الحروف في كلمات حقيقية.',items:[['avion','طيارة'],['bus','أتوبيس'],['café','قهوة / كافيه'],['gare','محطة قطر'],['hôtel','فندق'],['rue','شارع']],mission:['كلمة café بتبدأ بصوت حرف إيه؟','C','G','R','café تبدأ بحرف C.']},
{t:PLAN[3],bg:'cafe',npc:'لوكاس',intro:'الحروف المتحركة هي قلب النطق الفرنساوي.',items:[['a — Paris','باريس'],['e — le','أداة تعريف للمذكر'],['i — merci','شكرًا'],['o — hôtel','فندق'],['u — rue','شارع'],['y — stylo','قلم']],mission:['في كلمة merci، آخر صوت متحرك إيه؟','i','a','o','merci بتنتهي بصوت i.']},
{t:PLAN[4],bg:'university',npc:'صوفي',intro:'تركيبات زي ou وoi وch بتغيّر النطق خالص.',items:[['ou — vous','حضرتك / أنتم'],['oi — moi','أنا'],['ch — chat','قطة'],['au — chaud','سخن'],['eau — eau','مية'],['ai — maison','بيت']],mission:['تركيبة ou في vous بتتنطق زي إيه؟','«أو»','«وا»','«ش»','ou بتتنطق «أو».']},
{t:PLAN[5],bg:'university',npc:'صوفي',intro:'نقرأ كلمات قصيرة حتة حتة من غير خوف.',items:[['Paris','باريس'],['merci','شكرًا'],['bonjour','صباح الخير / أهلًا'],['taxi','تاكسي'],['métro','مترو'],['sortie','مخرج']],mission:['لافتة SORTIE في المطار معناها إيه؟','مخرج','مدخل','تذاكر','sortie يعني مخرج.']},
{t:PLAN[6],bg:'room',npc:'مدام لوران',intro:'الأرقام الأولى هتنفع محمود في كل حاجة.',items:[['zéro','صفر'],['un','واحد'],['deux','اتنين'],['trois','تلاتة'],['quatre','أربعة'],['cinq','خمسة'],['six','ستة'],['sept','سبعة'],['huit','تمانية'],['neuf','تسعة'],['dix','عشرة']],mission:['القهوة بـ cinq يورو. يعني كام؟','5','3','8','cinq يعني خمسة.']},
{t:PLAN[7],bg:'room',npc:'مدام لوران',intro:'نكمل من 11 لحد 20.',items:[['onze','11'],['douze','12'],['treize','13'],['quatorze','14'],['quinze','15'],['seize','16'],['dix-sept','17'],['dix-huit','18'],['dix-neuf','19'],['vingt','20']],mission:['التاكسي بـ douze يورو. يعني كام؟','12','20','2','douze يعني 12.']},
{t:PLAN[8],bg:'office',npc:'كريم',intro:'العشرات لحد 100، وخد بالك من 70 و80 و90 الفرنساوية.',items:[['trente','30'],['quarante','40'],['cinquante','50'],['soixante','60'],['soixante-dix','70'],['quatre-vingts','80'],['quatre-vingt-dix','90'],['cent','100']],mission:['الإيجار quatre cents يورو. cent لوحدها يعني كام؟','100','10','1000','cent يعني مية.']},
{t:PLAN[9],bg:'airport',npc:'مدام كلير',intro:'تحدي العالم الأول: حروف وأصوات وأرقام وكلمات من رحلة محمود.',items:[['bonjour','أهلًا'],['merci','شكرًا'],['sortie','مخرج'],['vingt','20'],['Paris','باريس'],['taxi','تاكسي']],mission:['محمود عايز يقول شكرًا. يقول إيه؟','Merci !','Bonjour !','Sortie !','merci يعني شكرًا.']}];
let P={unlocked:1,levels:{},xp:0,coins:50,review:[]};
try{const p=JSON.parse(localStorage.getItem('mf.adventure')||'null');if(p&&p.levels)P=p;
 else{const old=JSON.parse(localStorage.getItem('mf.story.progress')||'null');if(old&&old.money)P.coins=old.money;}}catch(e){}
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function save(){try{localStorage.setItem('mf.adventure',JSON.stringify(P))}catch(e){}}
let cur=null,step=0,mistakes=0,score=0,sceneRef=null,move={x:0,y:0},reached=false;
function speak(fr,slow){try{const u=new SpeechSynthesisUtterance(fr);u.lang='fr-FR';u.rate=slow?.62:.88;const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith('fr'));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function hud(){$('hud').textContent='⭐ '+P.xp+' XP · 🪙 '+P.coins+(P.review.length?' · مراجعة '+P.review.length:'')}
function showMap(){
 $('panel').classList.add('hidden');$('hudBar').classList.add('hidden');$('controls').classList.add('hidden');
 const map=$('map');map.classList.remove('hidden');const g=$('levelGrid');g.innerHTML='';
 WORLDS.forEach((w,wi)=>{
  const sec=document.createElement('section');sec.className='world';
  sec.innerHTML='<div class="world-head"><img src="assets/'+w[2]+'.webp" alt=""><div><small>العالم '+(wi+1)+'</small><h2>'+esc(w[0])+'</h2><p>'+esc(w[1])+'</p></div></div><div class="levels"></div>';
  const grid=sec.querySelector('.levels');
  for(let i=0;i<10;i++){const n=wi*10+i+1,done=P.levels[n],playable=n<=10,locked=!playable||n>P.unlocked;
   const b=document.createElement('button');b.className='lv'+(locked?' locked':'')+(done?' done':'');
   b.innerHTML='<span class="lv-num">'+n+'</span><b>'+esc(PLAN[n-1])+'</b><small>'+(done?'★'.repeat(done.stars)+'☆'.repeat(3-done.stars):playable?(locked?'🔒 خلّص اللي قبله':'▶ العب'):'🔒 في الخطة — لسه ما اتبنتش')+'</small>';
   b.onclick=()=>{if(!locked)start(n)};grid.appendChild(b);}
  g.appendChild(sec);});
 if(sceneRef){sceneRef.setBg('airport');sceneRef.heroMode(true)}
}
function inkChoice(text,ok,why,fr){return{text,ok,why,fr}}
function start(n){
 cur=n;step=0;mistakes=0;score=0;reached=false;const lv=L[n-1];
 $('map').classList.add('hidden');$('panel').classList.remove('hidden');$('hudBar').classList.remove('hidden');$('controls').classList.remove('hidden');
 $('lvPill').innerHTML='<b>مستوى '+n+'</b> · '+esc(lv.t);hud();
 if(sceneRef){sceneRef.setBg(lv.bg);sceneRef.heroMode(false);sceneRef.resetHero()}
 renderIntro();
}
function box(name,ar,fr,choices,listenFr){
 $('name').textContent=name;$('ar').textContent=ar;$('fr').textContent=fr||'';$('msg').textContent='';
 const c=$('choices');c.innerHTML='';
 $('listen').onclick=()=>speak(listenFr||fr);
 $('slow').onclick=()=>speak(listenFr||fr,true);
 choices.forEach(ch=>{const b=document.createElement('button');b.className='choice';b.innerHTML=esc(ch.text);
  b.onclick=()=>answer(ch,b);c.appendChild(b);});
}
function answer(ch,btn){
 if(ch.ok===undefined){ch.go&&ch.go();return}
 if(ch.ok){btn.classList.add('good');score+=20;$('msg').textContent='صح! '+ch.why;speak(ch.fr||'Bravo !');
  [...$('choices').children].forEach(b=>b.disabled=true);
  const b=document.createElement('button');b.className='choice good';b.textContent='أكمل ▶';b.onclick=()=>{step++;renderStep()};$('choices').appendChild(b);}
 else{btn.classList.add('bad');btn.disabled=true;mistakes++;$('msg').textContent='مش صح. '+ch.why;
  if(cur&&!P.review.includes(cur))P.review.push(cur);save();hud();speak(ch.fr||'')}
}
function renderIntro(){const lv=L[cur-1];
 box(lv.npc,lv.intro+' حرّك محمود بالأسهم أو أزرار الحركة لحد العلامة الدهبي، وبعدين ابدأ المهمة.','Bonjour, Mahmoud !',
  [{text:reached?'ابدأ المهمة ▶':'امشِ للعلامة الدهبي الأول',go:()=>{if(reached){step=1;renderStep()}else $('msg').textContent='حرّك محمود لحد الدايرة الدهبي فوق.'}}],'Bonjour, Mahmoud !');}
function shuffled(a){return a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])}
function renderStep(){
 const lv=L[cur-1],items=lv.items;
 if(step===1){ /* teach */
  $('name').textContent=lv.npc;$('ar').textContent='اتعلم الأول، ودوس على أي كلمة تسمعها:';$('fr').textContent=items.map(i=>i[0]).join(' · ');
  $('msg').textContent='';const c=$('choices');c.innerHTML='';
  items.forEach(it=>{const b=document.createElement('button');b.className='choice teach';b.innerHTML='<span class="f" lang="fr">'+esc(it[0])+'</span> — '+esc(it[1])+' 🔊';
   b.onclick=()=>speak(it[0].split(' — ')[0]);c.appendChild(b);});
  const b=document.createElement('button');b.className='choice good';b.textContent='فهمت، اختبرني ▶';b.onclick=()=>{step=2;renderStep()};c.appendChild(b);
  $('listen').onclick=()=>speak(items[0][0]);$('slow').onclick=()=>speak(items[0][0],true);return;}
 if(step===2){const it=items[(cur*2)%items.length],others=shuffled(items.filter(x=>x!==it)).slice(0,2);
  box('استماع','اسمع الكلمة واختار معناها. الكلمة مش مكتوبة قبل ما تجاوب.','🔊 ؟',
   shuffled([inkChoice(it[1],1,'الكلمة كانت '+it[0]+' ومعناها '+it[1]+'.',it[0]),
    ...others.map(o=>inkChoice(o[1],0,'اسمع تاني وركّز في أول صوت.',it[0]))]),it[0]);return;}
 if(step===3){const it=items[(cur*3+1)%items.length],others=shuffled(items.filter(x=>x!==it)).slice(0,2);
  box('مفردات','إيه معنى «'+it[0]+'»؟',it[0],
   shuffled([inkChoice(it[1],1,'معناها '+it[1]+'.',it[0]),...others.map(o=>inkChoice(o[1],0,'دي معنى '+o[0]+'.',it[0]))]),it[0]);return;}
 if(step===4){const it=items[(cur+2)%items.length];
  $('name').textContent='كتابة';$('ar').textContent='اكتب بالفرنساوي: '+it[1];$('fr').textContent='✍️';
  $('msg').textContent='';const c=$('choices');c.innerHTML='';
  const inp=document.createElement('input');inp.className='write';inp.dir='ltr';inp.lang='fr';inp.placeholder='Écris ici…';inp.autocomplete='off';c.appendChild(inp);
  const b=document.createElement('button');b.className='choice good';b.textContent='صحّح';c.appendChild(b);
  $('listen').onclick=()=>speak(it[0]);$('slow').onclick=()=>speak(it[0],true);
  b.onclick=()=>{const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
   const target=it[0].split(' — ')[0];
   if(norm(inp.value)===norm(target)){score+=20;$('msg').textContent='صح! '+target+' — '+it[1];speak(target);b.disabled=true;inp.disabled=true;
    const n=document.createElement('button');n.className='choice good';n.textContent='أكمل ▶';n.onclick=()=>{step=5;renderStep()};c.appendChild(n);}
   else{mistakes++;$('msg').textContent='قريبة. الصح: '+target+' — اسمعها واكتبها تاني.';
    if(!P.review.includes(cur))P.review.push(cur);save();hud();speak(target,true)}};
  setTimeout(()=>inp.focus(),50);return;}
 if(step===5){const m=lv.mission;
  box('مهمة '+lv.npc,m[0],'Mission',
   shuffled([inkChoice(m[1],1,m[4],m[1]),inkChoice(m[2],0,m[4],m[1]),inkChoice(m[3],0,m[4],m[1])]),m[1]);return;}
 finish();
}
function finish(){
 const stars=mistakes===0?3:mistakes<=2?2:1,prev=P.levels[cur];
 const xp=score+stars*10,coins=stars*5;
 if(!prev){P.xp+=xp;P.coins+=coins}
 P.levels[cur]={stars:Math.max(stars,prev?prev.stars:0),score:Math.max(score,prev?prev.score:0)};
 P.unlocked=Math.max(P.unlocked,Math.min(10,cur+1));
 P.review=P.review.filter(x=>x!==cur);save();hud();
 if(sceneRef)sceneRef.celebrate();
 box('محمود','خلصت المستوى '+cur+'! نجومك '+'★'.repeat(stars)+'☆'.repeat(3-stars)+(prev?'':' · كسبت '+xp+' XP و'+coins+' عملة')+' · تقدمك اتحفظ على الجهاز.','Bravo, Mahmoud !',
  [{text:cur<10?'المستوى اللي بعده ▶':'خريطة المغامرة',go:()=>cur<10?start(cur+1):showMap()},
   {text:'خريطة المغامرة',go:showMap}],'Bravo, Mahmoud !');
}
/* movement controls */
document.querySelectorAll('[data-move]').forEach(b=>{
 const [x,y]=b.dataset.move.split(',').map(Number);
 const on=e=>{e.preventDefault();move={x,y}},off=()=>{move={x:0,y:0}};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);});
addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft')move={x:-1,y:0};if(k==='ArrowRight')move={x:1,y:0};if(k==='ArrowUp')move={x:0,y:-1};if(k==='ArrowDown')move={x:0,y:1}});
addEventListener('keyup',()=>move={x:0,y:0});
class Scene extends Phaser.Scene{
 preload(){['airport','room','cafe','university','office','career'].forEach(k=>this.load.image(k,'assets/'+k+'.webp'));
  this.load.image('surprised','assets/mahmoud-surprised.webp');this.load.image('thoughtful','assets/mahmoud-thoughtful.webp');}
 create(){sceneRef=this;const W=this.scale.width,H=this.scale.height;
  this.bg=this.add.image(W/2,H/2,'airport');this.fitBg();
  this.add.rectangle(W/2,H,W,H,0x060a1e,.22).setOrigin(.5,1);
  this.target=this.add.circle(W*.78,H*.30,30,0xffd66e,.25).setStrokeStyle(4,0xffd66e);
  this.tweens.add({targets:this.target,scale:1.25,alpha:.55,duration:700,yoyo:true,repeat:-1});
  this.hero=this.add.image(W*.28,H*.34,'surprised');this.hero.setScale(H*.42/this.hero.height);
  for(let i=0;i<26;i++){const c=this.add.circle(Math.random()*W,Math.random()*H*.6,2+Math.random()*3,0xffd66e,.75);
   this.tweens.add({targets:c,y:c.y-40-Math.random()*50,alpha:.08,duration:2400+Math.random()*2600,yoyo:true,repeat:-1})}
  showMap();requestAnimationFrame(()=>$('fade').style.opacity='0');}
 update(){if(!this.hero||!cur||reached)return;const W=this.scale.width,H=this.scale.height;
  this.hero.x=Phaser.Math.Clamp(this.hero.x+move.x*3.4,W*.12,W*.88);
  this.hero.y=Phaser.Math.Clamp(this.hero.y+move.y*3.4,H*.16,H*.52);
  if(move.x)this.hero.setFlipX(move.x<0);
  if(Phaser.Math.Distance.Between(this.hero.x,this.hero.y,this.target.x,this.target.y)<64){
   reached=true;this.target.setFillStyle(0x2fbf71,.5);$('msg').textContent='وصلت! دوس «ابدأ المهمة».';renderIntro();}}
 fitBg(){const W=this.scale.width,H=this.scale.height;this.bg.setPosition(W/2,H/2);this.bg.setScale(Math.max(W/this.bg.width,H/this.bg.height));}
 setBg(k){if(this.bg&&this.textures.exists(k)){this.bg.setTexture(k);this.fitBg()}}
 resetHero(){const W=this.scale.width,H=this.scale.height;this.hero.setPosition(W*.28,H*.34);this.target.setPosition(W*.78,H*.30);this.target.setFillStyle(0xffd66e,.25)}
 heroMode(map){const H=this.scale.height;if(!this.hero)return;this.target.setVisible(!map);
  this.tweens.add({targets:this.hero,y:map?H*.24:H*.34,scale:(map?H*.34:H*.42)/this.hero.height,duration:550,ease:'Sine.easeInOut'});}
 celebrate(){for(let i=0;i<36;i++){const c=this.add.circle(this.hero.x,this.hero.y,3+Math.random()*4,0xffd66e,1);
  this.tweens.add({targets:c,x:c.x+(Math.random()-.5)*260,y:c.y-Math.random()*220,alpha:0,duration:1100,onComplete:()=>c.destroy()})}}
}
new Phaser.Game({type:Phaser.AUTO,parent:'game',transparent:true,scale:{mode:Phaser.Scale.RESIZE,width:'100%',height:'100%'},scene:Scene});
