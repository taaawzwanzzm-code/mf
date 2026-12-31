/* Stage 385: MF Personal Tutor.
   Premium chat-shell pattern adapted from ready open-source chat UI
   kits (chatcn / ChatterBox, MIT) into MF's own navy/gold design
   system — no copied code, no framework, no API key, no fake AI.
   Every answer is produced on-device from MF content: a grammar
   knowledge base, themed vocabulary, generated exercises with real
   checking, the site's guided conversation scenarios (conv209), and
   the site's writing corrector (local rules + free LanguageTool on
   send only). Unknown questions are answered honestly with the
   closest real MF section instead of an invented reply. */
(()=>{const H=window.MF_TUTOR_H;if(!H)return;
const{esc,icon,toast,loadLazy,getMain,getLang}=H;
const en=()=>getLang()==='en';
const T=(ar,enTxt)=>en()?enTxt:ar;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’]/g,"'").replace(/[^a-z0-9\u0600-\u06ff' ]+/g,' ').replace(/\s+/g,' ').trim();

/* ---------- grammar knowledge base ---------- */
const GRAMMAR=[
{k:['etre','être','فعل يكون','اكون'],lv:'A1',t:['فعل être — أكون','The verb être — to be'],
 b:['être بيوصف مين انت وجنسيتك وشغلك وحالتك. تصريفه: je suis، tu es، il/elle est، nous sommes، vous êtes، ils/elles sont.',
    'Être describes who you are, nationality, job and state: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.'],
 ex:[['Je suis étudiant.','أنا طالب.','I am a student.'],['Elle est égyptienne.','هي مصرية.','She is Egyptian.'],['Nous sommes à Paris.','إحنا في باريس.','We are in Paris.']],
 tip:['العمر مش بـêtre: بنقول j’ai 20 ans.','Age uses avoir, not être: j’ai 20 ans.']},
{k:['avoir','فعل يملك','عندي'],lv:'A1',t:['فعل avoir — عندي / أملك','The verb avoir — to have'],
 b:['avoir للملكية والعمر والإحساس: j’ai، tu as، il/elle a، nous avons، vous avez، ils/elles ont.',
    'Avoir is for possession, age and feelings: j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont.'],
 ex:[['J’ai un frère.','عندي أخ.','I have a brother.'],['Elle a faim.','هي جعانة.','She is hungry.'],['Nous avons un cours.','عندنا حصة.','We have a class.']],
 tip:['j’ai faim / soif / peur — إحساس بـavoir.','j’ai faim / soif / peur — feelings take avoir.']},
{k:['article','ادوات','أدوات','le la','un une','du de la','partitif','تجزي'],lv:'A1',t:['الأدوات: le / la / un / une / du','Articles: le / la / un / une / du'],
 b:['le للمذكر المعروف، la للمؤنث المعروف، les للجمع، وl’ قبل حرف متحرك. un/une لشيء مش محدد. du/de la/de l’ لكمية مش محددة من أكل أو شرب، وبعد النفي بتبقى de: je ne bois pas de café.',
    'le (masc. known), la (fem. known), les (plural), l’ before a vowel. un/une = an unspecified thing. du/de la/de l’ = an unspecified amount of food/drink; after negation it becomes de: je ne bois pas de café.'],
 ex:[['Le livre est sur la table.','الكتاب على الترابيزة.','The book is on the table.'],['Je voudrais du pain.','عايز عيش.','I would like some bread.'],['Ce n’est pas un problème.','دي مش مشكلة.','It is not a problem.']],
 tip:['بعد كمية بنقول de بس: beaucoup de livres.','After a quantity use de only: beaucoup de livres.']},
{k:['negation','نفي','ne pas','مش'],lv:'A1',t:['النفي ne … pas','Negation ne … pas'],
 b:['النفي بيحاوط الفعل المصرف: je ne parle pas. قبل حرف متحرك ne بتبقى n’. ومع المصدر: ne pas parler. وفي الكلام اليومي ne بتتسقط كتير، بس في الكتابة الرسمية بتتكتب.',
    'Negation wraps the conjugated verb: je ne parle pas. Before a vowel ne becomes n’. With an infinitive: ne pas parler. In everyday speech ne is often dropped, but formal writing keeps it.'],
 ex:[['Je ne comprends pas.','أنا مش فاهم.','I do not understand.'],['Elle n’aime pas le café.','هي مش بتحب القهوة.','She does not like coffee.'],['Nous ne travaillons pas le dimanche.','مش بنشتغل يوم الأحد.','We do not work on Sunday.']],
 tip:['jamais = أبدًا، plus = ما بقاش، rien = ولا حاجة.','jamais = never, plus = no longer, rien = nothing.']},
{k:['question','سؤال','اسأل','est-ce que','inversion'],lv:'A1',t:['تكوين السؤال','Asking questions'],
 b:['ثلاث طرق: نغمة صوت (Tu viens ?)، أو est-ce que (Est-ce que tu viens ?)، أو قلب الفعل والفاعل في الرسمي (Viens-tu ?). وكلمات السؤال: où فين، quand إمتى، pourquoi ليه، comment إزاي، combien بكام/كام.',
    'Three ways: intonation (Tu viens ?), est-ce que (Est-ce que tu viens ?), or inversion in formal French (Viens-tu ?). Question words: où where, quand when, pourquoi why, comment how, combien how much/many.'],
 ex:[['Où est la gare ?','المحطة فين؟','Where is the station?'],['Pourquoi tu apprends le français ?','بتتعلم فرنساوي ليه؟','Why are you learning French?'],['Combien ça coûte ?','بكام ده؟','How much does it cost?']],
 tip:['qu’est-ce que = إيه اللي، وqui = مين.','qu’est-ce que = what, qui = who.']},
{k:['passe compose','passé composé','الماضي المركب','ماضي'],lv:'A2',t:['الماضي المركب passé composé','Passé composé'],
 b:['حدث خلص في الماضي: avoir أو être في المضارع + اسم المفعول. أغلب الأفعال بـavoir، وأفعال الحركة والبقاء والأفعال الضميرية بـêtre، ومع être اسم المفعول بيتفق مع الفاعل: elle est allée.',
    'A completed past event: avoir or être in the present + past participle. Most verbs take avoir; movement/staying and reflexive verbs take être, and with être the participle agrees: elle est allée.'],
 ex:[['J’ai mangé au restaurant.','أكلت في المطعم.','I ate at the restaurant.'],['Elle est arrivée hier.','هي وصلت امبارح.','She arrived yesterday.'],['Nous nous sommes levés tôt.','صحينا بدري.','We got up early.']],
 tip:['hier / déjà / une fois علامات حدث خلص.','hier / déjà / une fois signal a finished event.']},
{k:['imparfait','الماضي المستمر','وصف الماضي'],lv:'A2',t:['الماضي المستمر imparfait','Imparfait'],
 b:['الوصف والعادات والخلفية في الماضي: بناخد جذر nous في المضارع ونضيف -ais, -ais, -ait, -ions, -iez, -aient. الاستثناء être: j’étais.',
    'Description, habits and background in the past: take the nous present stem and add -ais, -ais, -ait, -ions, -iez, -aient. Exception être: j’étais.'],
 ex:[['Quand j’étais enfant, je jouais dehors.','لما كنت طفل، كنت بلعب بره.','When I was a child, I used to play outside.'],['Il faisait beau.','الجو كان حلو.','The weather was nice.'],['Nous habitions au Caire.','كنا ساكنين في القاهرة.','We used to live in Cairo.']],
 tip:['الخلفية imparfait، والحدث اللي قطعها passé composé.','Background = imparfait; the interrupting event = passé composé.']},
{k:['futur','مستقبل','futur proche','futur simple'],lv:'A2',t:['المستقبل: القريب والبسيط','Future: near and simple'],
 b:['القريب: aller + مصدر لخطة قريبة (je vais partir). البسيط: المصدر + -ai, -as, -a, -ons, -ez, -ont لحدث أبعد أو وعد (je partirai).',
    'Near future: aller + infinitive for a near plan (je vais partir). Simple future: infinitive + -ai, -as, -a, -ons, -ez, -ont for a later event or promise (je partirai).'],
 ex:[['Je vais étudier ce soir.','هذاكر الليلة.','I am going to study tonight.'],['Demain, nous visiterons Paris.','بكره هنزور باريس.','Tomorrow we will visit Paris.'],['Tu réussiras !','هتنجح!','You will succeed!']],
 tip:['جذور شاذة: je serai، j’aurai، j’irai، je ferai.','Irregular stems: je serai, j’aurai, j’irai, je ferai.']},
{k:['pronoun','ضمير','ضمائر','cod','coi','lui leur'],lv:'A2',t:['ضمائر المفعول le / la / lui / leur','Object pronouns le / la / lui / leur'],
 b:['le/la/les بيحلوا محل مفعول مباشر (je le vois)، وlui/leur محل à + شخص (je lui parle). مكانهم قبل الفعل المصرف، وقبل المصدر في تركيب فعلين: je veux le voir.',
    'le/la/les replace a direct object (je le vois); lui/leur replace à + person (je lui parle). They go before the conjugated verb, and before the infinitive with two verbs: je veux le voir.'],
 ex:[['Tu connais ce film ? — Oui, je le connais.','تعرف الفيلم ده؟ — أيوه أعرفه.','Do you know this film? — Yes, I know it.'],['Je téléphone à ma mère. — Je lui téléphone.','بكلم أمي. — بكلمها.','I call my mother. — I call her.'],['Elle veut les acheter.','هي عايزة تشتريهم.','She wants to buy them.']],
 tip:['y = هناك/للمكان، en = منه/منها للكمية.','y = there/to a place, en = of it/them for quantity.']},
{k:['reflexive','ضميري','se lever','افعال ضميرية'],lv:'A2',t:['الأفعال الضميرية','Reflexive verbs'],
 b:['الفاعل بيعمل الفعل لنفسه: je me lève، tu te lèves، il se lève، nous nous levons، vous vous levez، ils se lèvent. وفي الماضي بتتصرف بـêtre.',
    'The subject acts on itself: je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent. In the past they take être.'],
 ex:[['Je me réveille à six heures.','بصحى الساعة ستة.','I wake up at six.'],['Elle s’est couchée tard.','هي نامت متأخر.','She went to bed late.'],['Nous nous préparons.','إحنا بنجهز نفسنا.','We are getting ready.']],
 tip:['في الأمر المثبت: Lève-toi !','Affirmative imperative: Lève-toi !']},
{k:['preposition','حرف جر','prepositions','à en au'],lv:'A1',t:['حروف الجر à / en / au / aux','Prepositions à / en / au / aux'],
 b:['à + le = au، à + les = aux. البلاد المؤنثة واللي بتبدأ بمتحرك بـen: en France، en Égypte. البلاد المذكرة بـau: au Canada. والمدن بـà: à Paris.',
    'à + le = au, à + les = aux. Feminine and vowel-initial countries take en: en France, en Égypte. Masculine countries take au: au Canada. Cities take à: à Paris.'],
 ex:[['Je vais au marché.','رايح السوق.','I am going to the market.'],['Elle habite en France.','هي ساكنة في فرنسا.','She lives in France.'],['Nous parlons aux étudiants.','بنتكلم مع الطلبة.','We are speaking to the students.']],
 tip:['de + le = du، de + les = des.','de + le = du, de + les = des.']},
{k:['gender','مذكر','مؤنث','masculin','feminin','جمع','plural'],lv:'A1',t:['المذكر والمؤنث والجمع','Gender and plural'],
 b:['كل اسم له جنس يتحفظ مع أداته: un livre، une table. نهايات مؤنثة غالبًا -tion, -ette, -ance، ومذكرة غالبًا -age, -ment, -eau. الجمع غالبًا +s ما بيتنطقش، و-al بتبقى -aux: journal → journaux.',
    'Every noun has a gender learned with its article: un livre, une table. Often feminine: -tion, -ette, -ance; often masculine: -age, -ment, -eau. Plural usually adds a silent -s; -al becomes -aux: journal → journaux.'],
 ex:[['une nation, un voyage','أمة، رحلة','a nation, a trip'],['les enfants jouent','الأطفال بيلعبوا','the children are playing'],['des journaux français','جرائد فرنسية','French newspapers']],
 tip:['احفظ الكلمة بأداتها دايمًا، مش لوحدها.','Always learn a word with its article, never alone.']},
{k:['conditionnel','شرطي','politesse','voudrais'],lv:'B1',t:['الصيغة الشرطية conditionnel','Conditional'],
 b:['لطلب بأدب وافتراض: جذر المستقبل + نهايات imparfait. Je voudrais ألطف من je veux. ومع si + imparfait: Si j’avais le temps, je voyagerais.',
    'For polite requests and hypotheses: future stem + imparfait endings. Je voudrais is politer than je veux. With si + imparfait: Si j’avais le temps, je voyagerais.'],
 ex:[['Je voudrais un café, s’il vous plaît.','عايز قهوة لو سمحت.','I would like a coffee, please.'],['Tu pourrais m’aider ?','تقدر تساعدني؟','Could you help me?'],['Si j’étais riche, je voyagerais.','لو كنت غني، كنت سافرت.','If I were rich, I would travel.']],
 tip:['si ما بيجيش بعدها conditionnel في نفس الجملة.','Never put the conditional right after si in the same clause.']},
{k:['subjonctif','منصوب'],lv:'B1',t:['المنصوب subjonctif','Subjunctive'],
 b:['بعد il faut que، je veux que، bien que، pour que، avant que. بناخد جذر ils في المضارع + -e, -es, -e, -ions, -iez, -ent. شاذ: je sois، j’aie، je fasse، je puisse.',
    'After il faut que, je veux que, bien que, pour que, avant que. Take the ils present stem + -e, -es, -e, -ions, -iez, -ent. Irregular: je sois, j’aie, je fasse, je puisse.'],
 ex:[['Il faut que tu viennes.','لازم تيجي.','You must come.'],['Je veux que vous soyez prêt.','عايزك تكون جاهز.','I want you to be ready.'],['Bien qu’il pleuve, nous sortons.','رغم إنها بتمطر، خارجين.','Although it is raining, we are going out.']],
 tip:['نفس الفاعل؟ مصدر: je veux partir، مش que.','Same subject? Use the infinitive: je veux partir.']},
{k:['relatif','موصول','qui que dont','relative'],lv:'B1',t:['الضمائر الموصولة qui / que / où / dont','Relative pronouns qui / que / où / dont'],
 b:['qui فاعل (l’homme qui parle)، que مفعول (le livre que je lis)، où مكان أو زمان (la ville où j’habite)، dont = de + شيء (le film dont je parle).',
    'qui = subject (l’homme qui parle), que = object (le livre que je lis), où = place/time (la ville où j’habite), dont = de + thing (le film dont je parle).'],
 ex:[['La femme qui travaille ici est ma sœur.','الست اللي بتشتغل هنا أختي.','The woman who works here is my sister.'],['Le livre que tu lis est célèbre.','الكتاب اللي بتقراه مشهور.','The book you are reading is famous.'],['C’est le sujet dont nous parlons.','ده الموضوع اللي بنتكلم عنه.','That is the topic we are talking about.']],
 tip:['que قبل متحرك بتبقى qu’: le film qu’elle regarde.','que becomes qu’ before a vowel: le film qu’elle regarde.']},
{k:['comparatif','مقارنة','plus que','superlatif','تفضيل'],lv:'A2',t:['المقارنة والتفضيل','Comparatives and superlatives'],
 b:['plus … que = أكتر من، moins … que = أقل من، aussi … que = زي. والتفضيل: le/la/les plus. شاذ: bon → meilleur، bien → mieux.',
    'plus … que = more than, moins … que = less than, aussi … que = as … as. Superlative: le/la/les plus. Irregular: bon → meilleur, bien → mieux.'],
 ex:[['Paris est plus grand que Lyon.','باريس أكبر من ليون.','Paris is bigger than Lyon.'],['Elle parle mieux que moi.','هي بتتكلم أحسن مني.','She speaks better than me.'],['C’est le meilleur film.','ده أحسن فيلم.','It is the best film.']],
 tip:['meilleur صفة، mieux ظرف.','meilleur is an adjective, mieux an adverb.']},
{k:['discours rapporte','كلام منقول','reported'],lv:'B2',t:['الكلام المنقول','Reported speech'],
 b:['لما ننقل كلام حد في الماضي، الزمن بيرجع خطوة: présent → imparfait، passé composé → plus-que-parfait، futur → conditionnel. والضمائر والظروف بتتغير: demain → le lendemain.',
    'When reporting speech in the past, tenses shift back: present → imparfait, passé composé → plus-que-parfait, future → conditional. Pronouns and time words change too: demain → le lendemain.'],
 ex:[['Il dit : « Je suis fatigué. » → Il a dit qu’il était fatigué.','قال: أنا تعبان ← قال إنه كان تعبان.','He said he was tired.'],['Elle a promis qu’elle viendrait.','وعدت إنها هتيجي.','She promised she would come.']],
 tip:['سؤال منقول: il demande si / où / ce que.','Reported question: il demande si / où / ce que.']},
{k:['passif','مبني للمجهول','passive'],lv:'B2',t:['المبني للمجهول','Passive voice'],
 b:['être في زمن الجملة + اسم المفعول متفق مع الفاعل الجديد + par + الفاعل الأصلي. Actif: On a construit ce pont. Passif: Ce pont a été construit.',
    'être in the sentence tense + past participle agreeing with the new subject + par + original doer. Active: On a construit ce pont. Passive: Ce pont a été construit.'],
 ex:[['La lettre a été écrite par Marie.','الجواب اتكتب بواسطة ماري.','The letter was written by Marie.'],['Ce musée est visité par des millions de touristes.','المتحف ده بيزوره ملايين السياح.','This museum is visited by millions of tourists.']],
 tip:['في الكلام اليومي on + فعل نشط أشيع.','In everyday speech, on + active verb is more common.']}];

/* ---------- vocabulary themes ---------- */
const VOCAB=[
{k:['تحية','سلام','greeting','bonjour'],t:['التحيات','Greetings'],w:[
['bonjour','صباح الخير / أهلًا','hello','Bonjour, comment allez-vous ?'],['bonsoir','مساء الخير','good evening','Bonsoir, bienvenue !'],
['au revoir','مع السلامة','goodbye','Au revoir, à demain !'],['merci beaucoup','شكرًا جدًا','thank you very much','Merci beaucoup pour votre aide.'],
['s’il vous plaît','لو سمحت','please','Un café, s’il vous plaît.'],['excusez-moi','بعد إذنك','excuse me','Excusez-moi, où est la gare ?'],
['enchanté','تشرفت بيك','nice to meet you','Enchanté de faire votre connaissance.'],['à bientôt','أشوفك قريب','see you soon','À bientôt, bonne journée !']]},
{k:['اكل','أكل','طعام','food','manger','كافيه','cafe'],t:['الأكل والكافيه','Food and café'],w:[
['un café','قهوة','a coffee','Je voudrais un café.'],['le pain','العيش','bread','Le pain est frais.'],
['le fromage','الجبنة','cheese','J’aime le fromage français.'],['l’addition','الحساب','the bill','L’addition, s’il vous plaît.'],
['délicieux','لذيذ','delicious','Ce plat est délicieux.'],['le petit déjeuner','الفطار','breakfast','Le petit déjeuner est à huit heures.'],
['une table pour deux','ترابيزة لاتنين','a table for two','Une table pour deux, s’il vous plaît.'],['sans sucre','من غير سكر','without sugar','Un thé sans sucre, merci.']]},
{k:['سفر','travel','مطار','قطار','hotel','فندق'],t:['السفر والفندق','Travel and hotel'],w:[
['un billet','تذكرة','a ticket','Un billet pour Lyon, s’il vous plaît.'],['la gare','المحطة','the station','La gare est près d’ici.'],
['une chambre','أوضة','a room','Je voudrais une chambre pour deux nuits.'],['la réservation','الحجز','the reservation','J’ai une réservation au nom de Mahmoud.'],
['le passeport','جواز السفر','the passport','Voici mon passeport.'],['en retard','متأخر','late','Le train est en retard.'],
['le départ','المغادرة','departure','Le départ est à neuf heures.'],['l’arrivée','الوصول','arrival','L’arrivée est prévue à midi.']]},
{k:['شغل','عمل','work','job','مقابلة'],t:['الشغل والمقابلة','Work and interview'],w:[
['un poste','وظيفة','a position','Je cherche un poste intéressant.'],['l’expérience','الخبرة','experience','J’ai trois ans d’expérience.'],
['une équipe','فريق','a team','Je travaille bien en équipe.'],['un entretien','مقابلة','an interview','L’entretien est demain matin.'],
['le salaire','المرتب','salary','Le salaire est négociable.'],['responsable','مسؤول','responsible','Je suis responsable et organisé.'],
['un objectif','هدف','a goal','Mon objectif est de progresser.'],['réussir','ينجح','to succeed','Je veux réussir dans ce domaine.']]},
{k:['مشاعر','feelings','احساس'],t:['المشاعر','Feelings'],w:[
['heureux','سعيد','happy','Je suis très heureux aujourd’hui.'],['fatigué','تعبان','tired','Elle est fatiguée après le travail.'],
['inquiet','قلقان','worried','Ne sois pas inquiet.'],['fier','فخور','proud','Je suis fier de toi.'],
['surpris','متفاجئ','surprised','Nous sommes surpris par la nouvelle.'],['calme','هادي','calm','Reste calme, tout va bien.'],
['motivé','متحمس','motivated','Je suis motivé pour apprendre.'],['confiant','واثق','confident','Sois confiant, tu peux le faire.']]},
{k:['روابط','connectors','كلمات ربط'],t:['روابط الكتابة','Writing connectors'],w:[
['d’abord','أولًا','first','D’abord, je présente le sujet.'],['ensuite','بعدين','then','Ensuite, je donne un exemple.'],
['cependant','لكن / مع ذلك','however','Cependant, ce n’est pas toujours vrai.'],['en revanche','في المقابل','on the other hand','En revanche, le prix est élevé.'],
['par conséquent','وبالتالي','consequently','Par conséquent, il faut agir vite.'],['en effet','فعلًا / في الواقع','indeed','En effet, les chiffres le montrent.'],
['d’ailleurs','وبالمناسبة','moreover','D’ailleurs, c’est moins cher.'],['en conclusion','في الختام','in conclusion','En conclusion, je suis pour cette idée.']]}];

/* ---------- exercises ---------- */
const EX={
'Pré-A1':[['Comment dit-on « شكرًا » ?',['Merci','Bonjour','Au revoir'],0,'Merci = شكرًا.','Merci = thank you.'],
['Quelle lettre vient après B ?',['A','C','D'],1,'A, B, C — بعد B تيجي C.','A, B, C — C comes after B.'],
['« Trois » = ?',['2','3','4'],1,'un=1, deux=2, trois=3.','un=1, deux=2, trois=3.'],
['Comment dit-on « صباح الخير » ?',['Bonsoir','Bonjour','Merci'],1,'Bonjour للنهار، bonsoir للمسا.','Bonjour by day, bonsoir in the evening.']],
A1:[['Je ___ étudiant.',['suis','es','est'],0,'مع je بنقول suis.','With je: suis.'],
['Elle ___ un frère.',['ai','a','ont'],1,'مع elle بنقول a.','With elle: a.'],
['Nous ne travaillons ___ le dimanche.',['pas','plus','jamais'],0,'النفي الأساسي ne…pas.','Basic negation is ne…pas.'],
['___ est la gare ?',['Qui','Où','Quand'],1,'Où = فين للمكان.','Où asks about place.'],
['Je voudrais ___ pain.',['du','le','un'],0,'كمية مش محددة: du pain.','Unspecified amount: du pain.'],
['Tu ___ français ?',['parle','parles','parlent'],1,'مع tu نهاية -es.','With tu the ending is -es.']],
A2:[['Hier, nous ___ au cinéma.',['allons','sommes allés','irons'],1,'حدث خلص امبارح: passé composé بـêtre.','Finished yesterday: passé composé with être.'],
['Quand j’étais enfant, je ___ dehors.',['jouais','ai joué','jouerai'],0,'عادة في الماضي: imparfait.','Past habit: imparfait.'],
['Tu connais ce film ? Oui, je ___ connais.',['lui','le','y'],1,'مفعول مباشر مذكر: le.','Direct masculine object: le.'],
['Demain, je ___ partir tôt.',['vais','suis','ai'],0,'مستقبل قريب: aller + مصدر.','Near future: aller + infinitive.'],
['Paris est ___ grand que Lyon.',['plus','très','aussi'],0,'مقارنة: plus…que.','Comparison: plus…que.'],
['Je me ___ à six heures.',['lève','lèves','lèvent'],0,'مع je: je me lève.','With je: je me lève.']],
B1:[['Si j’avais le temps, je ___ .',['voyagerai','voyagerais','voyage'],1,'si + imparfait ← conditionnel.','si + imparfait → conditional.'],
['Il faut que tu ___ .',['viens','viennes','venir'],1,'بعد il faut que: subjonctif.','After il faut que: subjunctive.'],
['Le livre ___ je lis est célèbre.',['qui','que','dont'],1,'مفعول: que.','Object: que.'],
['Je voudrais ___ un café.',['prendre','prends','pris'],0,'بعد voudrais مصدر.','After voudrais, infinitive.'],
['Bien qu’il ___, nous sortons.',['pleut','pleuve','pleuvra'],1,'بعد bien que: subjonctif.','After bien que: subjunctive.'],
['Elle m’a dit qu’elle ___ fatiguée.',['est','était','sera'],1,'كلام منقول: présent بيرجع imparfait.','Reported speech shifts present to imparfait.']],
B2:[['Ce pont ___ en 1900.',['a construit','a été construit','construit'],1,'مبني للمجهول: être + اسم مفعول.','Passive: être + past participle.'],
['Il a promis qu’il ___ .',['viendra','viendrait','vient'],1,'مستقبل في الماضي: conditionnel.','Future in the past: conditional.'],
['C’est le sujet ___ nous parlons.',['que','qui','dont'],2,'parler de → dont.','parler de → dont.'],
['Après ___ , il est parti.',['manger','avoir mangé','mangé'],1,'après + مصدر ماضي: après avoir mangé.','après + past infinitive.'],
['Je doute qu’il ___ raison.',['a','ait','aura'],1,'بعد الشك: subjonctif.','After doubt: subjunctive.'],
['___ les difficultés, il a réussi.',['Malgré','Bien que','Pour'],0,'malgré + اسم.','malgré + noun.']],
C1:[['___ il ait travaillé dur, il a échoué.',['Bien qu’','Malgré','À cause'],0,'bien que + subjonctif.','bien que + subjunctive.'],
['Il est essentiel que chacun ___ .',['participe','participera','participer'],0,'بعد il est essentiel que: subjonctif.','After il est essentiel que: subjunctive.'],
['Ce dont il s’agit, c’est ___ .',['de patience','patience','à patience'],0,'s’agir de.','s’agir de.'],
['À peine ___ -il arrivé qu’il est reparti.',['était','est','a'],0,'à peine + plus-que-parfait مع قلب.','à peine + pluperfect with inversion.'],
['Quoi qu’il ___ , reste calme.',['arrive','arrivera','arriver'],0,'quoi que + subjonctif.','quoi que + subjunctive.']],
C2:[['Fût-ce vrai, je n’y ___ pas.',['croirais','crois','croirai'],0,'افتراض أدبي: conditionnel.','Literary hypothesis: conditional.'],
['Il s’en faut de peu qu’il ne ___ .',['tombe','tombera','tomber'],0,'il s’en faut de peu que + subjonctif.','il s’en faut de peu que + subjunctive.'],
['Sans qu’il s’en ___ compte, le temps passait.',['rende','rend','rendra'],0,'sans que + subjonctif.','sans que + subjunctive.'],
['Dût-il pleuvoir, nous ___.',['partirons','partons','partir'],0,'dût-il = حتى لو، وبعدها مستقبل.','dût-il = even if, followed by future.'],
['Pour peu qu’on y ___ , on comprend.',['réfléchisse','réfléchit','réfléchira'],0,'pour peu que + subjonctif.','pour peu que + subjunctive.']]};

const MODES=[
['general','grad','المدرس','Tutor',T('اسأل عن أي شيء','Ask anything')],
['grammar','blocks','القواعد','Grammar',T('اشرح لي قاعدة','Explain a rule')],
['writing','pen','تصحيح الكتابة','Writing',T('صحح جملتي','Correct my sentence')],
['vocabulary','book','المفردات','Vocabulary',T('كلمات بمثال وصوت','Words with examples')],
['conversation','message','المحادثة','Conversation',T('موقف خطوة بخطوة','Step-by-step scenario')],
['exercise','target','التدريبات','Exercises',T('اختبر مستواك','Test your level')]];
const LEVELS=['Pré-A1','A1','A2','B1','B2','C1','C2'];
let mode='general',level='A1',expl='ar',pending=null,conv=null,usedEx=new Set(),busy=false,history=[];

function frLine(fr,extra){return `<span class="tutor-fr" lang="fr" dir="ltr"><strong>${esc(fr)}</strong>${extra?` <span class="tutor-fr-tr">${esc(extra)}</span>`:''}<button type="button" class="tutor-say" data-say="${esc(fr)}" aria-label="${T('اسمعها','Listen')}">${icon('volume')}</button></span>`}
function saveHist(){try{localStorage.setItem('mf.tutor385',JSON.stringify({mode,level,expl,history:history.slice(-40)}))}catch(e){}}
function loadHist(){try{const d=JSON.parse(localStorage.getItem('mf.tutor385')||'null');if(d){mode=d.mode||mode;level=d.level||level;expl=d.expl||expl;history=Array.isArray(d.history)?d.history:[]}}catch(e){}}

function view(){
 loadHist();
 const main=getMain();
 if(!document.getElementById('tutor385css')){const st=document.createElement('style');st.id='tutor385css';st.textContent='/* Stage 385: MF Personal Tutor — premium chat shell (ready chat-UI\n   pattern: header/presence, mode rail, bubbles, suggestion chips,\n   sticky composer) in MF navy/gold. Distinct from plain tool cards,\n   calm in light/dark, 44px targets, no sideways scroll. */\n.tutor-wrap{max-width:920px;margin:0 auto}\n.tutor-shell{background:var(--surface);border:1px solid color-mix(in srgb,var(--gold-bright) 35%,var(--line));border-radius:24px;overflow:hidden;box-shadow:var(--shadow-lift)}\n.tutor-head{display:flex;align-items:center;gap:.9rem;padding:1.1rem 1.2rem;color:#fff;background:radial-gradient(120% 180% at 85% -20%,rgba(217,119,6,.55),transparent 55%),linear-gradient(135deg,#081638,#0b1e4b 55%,#12306e)}\n.tutor-ava{flex:none;width:56px;height:56px;border-radius:18px;display:grid;place-items:center;background:rgba(255,255,255,.96);border:2px solid rgba(243,201,107,.85);overflow:hidden}\n.tutor-ava img{width:44px;height:50px;object-fit:contain}\n.tutor-head-txt{flex:1;min-width:0}\n.tutor-head-txt h2{margin:0;font-size:1.35rem;line-height:1.35;color:#fff}\n.tutor-head-txt p{margin:.15rem 0 0;font-size:.88rem;line-height:1.6;color:#dbe4ff}\n.tutor-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#34d399;margin-inline-end:.45rem;box-shadow:0 0 0 4px rgba(52,211,153,.22)}\n.tutor-clear{flex:none;min-height:44px;padding:.55rem .9rem;border-radius:999px;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.1);color:#fff;font-weight:800}\n.tutor-clear:active{transform:scale(.97)}\n.tutor-controls{display:flex;gap:.8rem;flex-wrap:wrap;padding:.9rem 1.2rem 0}\n.tutor-controls label{flex:1;min-width:150px;font-size:.85rem;font-weight:800;color:var(--muted)}\n.tutor-controls select{display:block;width:100%;min-height:48px;margin-top:.3rem;padding:.55rem .8rem;border-radius:14px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font:inherit;font-weight:700}\n.tutor-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7rem;padding:1rem 1.2rem}\n.tutor-mode{display:flex;flex-direction:column;align-items:flex-start;gap:.15rem;min-height:86px;padding:.8rem;border-radius:18px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);text-align:start;transition:border-color .2s,background .2s,transform .2s}\n.tutor-mode:hover{border-color:var(--gold-bright)}\n.tutor-mode:active{transform:scale(.98)}\n.tutor-mode.active{border-color:var(--gold-bright);background:color-mix(in srgb,var(--gold-bright) 12%,var(--surface));box-shadow:inset 0 0 0 1px var(--gold-bright)}\n.tutor-mode-ic{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,#1d4ed8,var(--navy));color:#f3c96b;margin-bottom:.25rem}\n.tutor-mode strong{line-height:1.45}\n.tutor-mode small{color:var(--muted);line-height:1.5}\n.tutor-chat{height:min(56vh,540px);min-height:340px;overflow-y:auto;padding:1.1rem 1.2rem;display:flex;flex-direction:column;gap:.9rem;background:radial-gradient(90% 60% at 50% 0%,color-mix(in srgb,var(--gold-bright) 7%,transparent),transparent),var(--bg);border-top:1px solid var(--line);border-bottom:1px solid var(--line);scroll-behavior:smooth}\n.tutor-msg{display:flex;gap:.55rem;max-width:92%}\n.tutor-msg.bot{align-self:flex-start}\n.tutor-msg.user{align-self:flex-end;flex-direction:row-reverse}\n.tutor-msg-ava{flex:none;width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:var(--navy);color:#f3c96b;font-size:.72rem;font-weight:900;border:1px solid rgba(243,201,107,.7)}\n.tutor-bubble{padding:.85rem 1rem;border-radius:20px;line-height:1.75;overflow-wrap:anywhere;box-shadow:var(--shadow)}\n.tutor-msg.bot .tutor-bubble{background:var(--surface);border:1px solid var(--line);border-start-start-radius:6px}\n.tutor-msg.user .tutor-bubble{background:linear-gradient(145deg,#12306e,var(--navy));color:#fff;border-start-end-radius:6px}\n.tutor-bubble h3{margin:0 0 .45rem;font-size:1.08rem}\n.tutor-bubble p:last-child{margin-bottom:0}\n.tutor-fr{display:inline-flex;align-items:center;gap:.45rem;flex-wrap:wrap;unicode-bidi:isolate}\n.tutor-say{display:inline-grid;place-items:center;width:36px;height:36px;flex:none;border-radius:50%;border:1px solid color-mix(in srgb,var(--gold-bright) 45%,var(--line));background:color-mix(in srgb,var(--gold-bright) 12%,var(--surface));color:var(--gold)}\n.tutor-say:active{transform:scale(.94)}\n.tutor-ex{display:flex;flex-wrap:wrap;gap:.35rem .8rem;align-items:center;padding:.55rem .7rem;border-radius:14px;background:var(--surface-2)}\n.tutor-tip{padding:.6rem .8rem;border-radius:14px;background:color-mix(in srgb,var(--gold-bright) 10%,var(--surface));border:1px dashed color-mix(in srgb,var(--gold-bright) 45%,var(--line))}\n.tutor-links a{font-weight:800}\n.tutor-words{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:.7rem}\n.tutor-word{padding:.75rem;border-radius:16px;border:1px solid var(--line);background:var(--surface-2)}\n.tutor-word p{margin:.45rem 0 0;font-size:.94rem}\n.tutor-mean{display:block;color:var(--muted);font-weight:700}\n.tutor-q{font-size:1.12rem;font-weight:800}\n.tutor-opts{display:grid;gap:.55rem;margin:.7rem 0}\n.tutor-opt{min-height:48px;padding:.65rem .9rem;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:700;text-align:start}\n.tutor-opt:hover{border-color:var(--gold-bright)}\n.tutor-opt:active{transform:scale(.99)}\n.tutor-ok{color:var(--ok);font-weight:900}\n.tutor-no{color:var(--bad);font-weight:900}\n.tutor-issues{margin:.4rem 0;padding-inline-start:1.2rem}\n.tutor-chips{display:flex;gap:.55rem;flex-wrap:wrap;padding:.85rem 1.2rem 0}\n.tutor-chips.in{padding:.4rem 0 0}\n.tutor-chip{min-height:44px;padding:.5rem .85rem;border-radius:999px;border:1px solid color-mix(in srgb,var(--gold-bright) 45%,var(--line));background:var(--surface);color:var(--ink);font-weight:700}\n.tutor-chip:active{transform:scale(.97)}\n.tutor-composer{position:sticky;bottom:0;display:flex;gap:.6rem;align-items:flex-end;padding:.9rem 1.2rem 1.1rem;background:var(--surface)}\n.tutor-composer textarea{flex:1;min-width:0;min-height:52px;max-height:140px;resize:none;padding:.8rem 1rem;border-radius:18px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font:inherit;line-height:1.6}\n.tutor-composer textarea:focus{outline:3px solid color-mix(in srgb,var(--gold-bright) 55%,transparent);border-color:var(--gold-bright)}\n.tutor-mic,.tutor-send{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:1.15rem}\n.tutor-mic{border:1px solid var(--line);background:var(--surface-2);color:var(--ink)}\n.tutor-mic.listening{background:var(--bad-bg);color:var(--bad);border-color:var(--bad)}\n.tutor-send{border:0;background:linear-gradient(145deg,var(--gold-bright),#92400e);color:#fff;box-shadow:0 8px 20px rgba(180,83,9,.3)}\nhtml[dir=rtl] .tutor-send span{transform:scaleX(-1)}\n.tutor-send:active,.tutor-mic:active{transform:scale(.95)}\n.tutor-note{margin:0;padding:0 1.2rem 1.1rem;color:var(--muted);font-size:.84rem;line-height:1.7}\n.tutor-typing{display:inline-flex;gap:5px;padding:.35rem .2rem}\n.tutor-typing i{width:8px;height:8px;border-radius:50%;background:var(--gold-bright);animation:tutorBlink 1s infinite}\n.tutor-typing i:nth-child(2){animation-delay:.15s}.tutor-typing i:nth-child(3){animation-delay:.3s}\n@keyframes tutorBlink{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}\n@media(max-width:640px){\n .tutor-head{padding:1rem}.tutor-head-txt h2{font-size:1.18rem}.tutor-clear{padding:.5rem .7rem}\n .tutor-modes{grid-template-columns:repeat(2,minmax(0,1fr));padding:.85rem}\n .tutor-controls,.tutor-chat,.tutor-chips,.tutor-composer{padding-inline:.85rem}\n .tutor-msg{max-width:97%}.tutor-chat{height:52vh}\n}\n@media(prefers-reduced-motion:reduce){.tutor-typing i{animation:none}.tutor-chat{scroll-behavior:auto}}\n\n';document.head.appendChild(st)}
 main.innerHTML=`<section class="tutor-wrap" aria-label="MF Personal Tutor">
  <div class="tutor-shell">
   <header class="tutor-head">
    <span class="tutor-ava" aria-hidden="true"><img src="assets/logo-mf-book-xs.png" alt="" width="44" height="50"></span>
    <div class="tutor-head-txt"><h2>MF Personal Tutor</h2>
     <p><span class="tutor-dot" aria-hidden="true"></span>${T('مدرّسك الشخصي — بيجاوب من محتوى MF على جهازك، من غير حساب ومن غير مفتاح','Your personal tutor — answers from MF content on your device, no account, no key')}</p></div>
    <button type="button" class="tutor-clear" id="tutorClear">${T('محادثة جديدة','New chat')}</button>
   </header>
   <div class="tutor-controls">
    <label>${T('مستواك','Your level')}<select id="tutorLevel">${LEVELS.map(l=>`<option ${l===level?'selected':''}>${l}</option>`).join('')}</select></label>
    <label>${T('لغة الشرح','Explanation')}<select id="tutorExpl">
     <option value="ar" ${expl==='ar'?'selected':''}>${T('بالعربي','Arabic')}</option>
     <option value="fr" ${expl==='fr'?'selected':''}>En français</option>
     <option value="both" ${expl==='both'?'selected':''}>${T('عربي وفرنساوي','Arabic + French')}</option></select></label>
   </div>
   <nav class="tutor-modes" aria-label="${T('نوع المساعدة','Help type')}">
    ${MODES.map(m=>`<button type="button" class="tutor-mode ${m[0]===mode?'active':''}" data-mode="${m[0]}" aria-pressed="${m[0]===mode}"><span class="tutor-mode-ic">${icon(m[1])}</span><strong>${en()?m[3]:m[2]}</strong><small>${m[4]}</small></button>`).join('')}
   </nav>
   <div class="tutor-chat" id="tutorChat" aria-live="polite"></div>
   <div class="tutor-chips" id="tutorChips"></div>
   <form class="tutor-composer" id="tutorForm">
    <button type="button" class="tutor-mic" id="tutorMic" aria-label="${T('اتكلم بدل ما تكتب','Speak instead of typing')}">${icon('mic')}</button>
    <textarea id="tutorInput" rows="1" maxlength="2000" placeholder="${T('اكتب سؤالك بالعربي أو الفرنساوي…','Write your question in Arabic or French…')}" aria-label="${T('رسالتك للمدرس','Your message to the tutor')}"></textarea>
    <button type="submit" class="tutor-send" id="tutorSend" aria-label="${T('إرسال','Send')}"><span aria-hidden="true">➤</span></button>
   </form>
   <p class="tutor-note">${T('بصراحة: ده مدرّس من محتوى MF وقواعد الموقع، مش ذكاء اصطناعي حر — لو سألت بره اللي يعرفه هيقولك ويدلّك على القسم الصح. تصحيح الكتابة بيتبعت لـLanguageTool المجاني عند الإرسال بس.','Honestly: this tutor answers from MF content and site rules, not free-form AI — outside what it knows it will say so and point you to the right section. Writing checks go to free LanguageTool only when you send.')}</p>
  </div></section>`;
 const chat=main.querySelector('#tutorChat'),input=main.querySelector('#tutorInput');
 const scroll=()=>{chat.scrollTop=chat.scrollHeight};
 function bubble(html,who,store=true){
  const d=document.createElement('div');d.className='tutor-msg '+who;
  d.innerHTML=(who==='bot'?`<span class="tutor-msg-ava" aria-hidden="true">MF</span>`:'')+`<div class="tutor-bubble">${html}</div>`;
  chat.appendChild(d);scroll();
  if(store){history.push({who,html});saveHist()}
  return d}
 function chips(list){
  const c=main.querySelector('#tutorChips');
  c.innerHTML=list.map(x=>`<button type="button" class="tutor-chip">${esc(x)}</button>`).join('');
  c.querySelectorAll('.tutor-chip').forEach(b=>b.onclick=()=>{input.value=b.textContent;submit()})}
 function defaultChips(){
  chips(mode==='grammar'?[T('اشرح passé composé','Explain passé composé'),T('إمتى أستخدم subjonctif؟','When do I use the subjunctive?'),T('الفرق بين le و un','le vs un')]
   :mode==='writing'?[T('Je suis aller au marché hier.','Je suis aller au marché hier.'),T('Elle a 20 ans et elle habite en Paris.','Elle a 20 ans et elle habite en Paris.')]
   :mode==='vocabulary'?[T('كلمات السفر','Travel words'),T('كلمات الشغل','Work words'),T('روابط الكتابة','Writing connectors')]
   :mode==='conversation'?[T('ابدأ موقف الكافيه','Start the café scenario'),T('ابدأ موقف مقابلة الشغل','Start the job interview')]
   :mode==='exercise'?[T('اديني تدريب','Give me an exercise'),T('تدريب تاني','Another exercise')]
   :[T('اشرح لي être و avoir','Explain être and avoir'),T('عايز كلمات للسفر','Travel words please'),T('اديني تدريب على مستواي','An exercise at my level'),T('صحح: Je ne sais pas le réponse.','Correct: Je ne sais pas le réponse.')])}
 function typing(){const d=bubble('<span class="tutor-typing" aria-label="…"><i></i><i></i><i></i></span>','bot',false);return()=>d.remove()}

 /* ----- answer builders ----- */
 function grammarAnswer(g){
  const showAr=expl!=='fr'&&!en(),showEn=en();
  let h=`<h3>${esc(en()?g.t[1]:g.t[0])} <span class="pill">${g.lv}</span></h3>`;
  h+=`<p>${esc(showEn?g.b[1]:g.b[0])}</p>`;
  if(expl==='both'&&!en())h+=`<p class="tutor-fr-note" lang="fr" dir="ltr">${esc(g.b[1])}</p>`;
  h+=g.ex.map(e=>`<p class="tutor-ex">${frLine(e[0])}<span>${esc(en()?e[2]:e[1])}</span></p>`).join('');
  h+=`<p class="tutor-tip">${icon('zap')} ${esc(en()?g.tip[1]:g.tip[0])}</p>`;
  h+=`<p class="tutor-links"><a href="#/grammar">${T('مرجع القواعد كله','Full grammar reference')}</a> · <a href="#/level/${g.lv}">${T('مستوى','Level')} ${g.lv}</a></p>`;
  return h}
 function vocabAnswer(v){
  let h=`<h3>${esc(en()?v.t[1]:v.t[0])}</h3><div class="tutor-words">`;
  h+=v.w.map(w=>`<div class="tutor-word"><div>${frLine(w[0])}<span class="tutor-mean">${esc(en()?w[2]:w[1])}</span></div><p>${frLine(w[3])}</p></div>`).join('');
  h+=`</div><p class="tutor-links"><a href="#/search">${T('دور على أي كلمة في القاموس','Look up any word in the dictionary')}</a> · <a href="#/vocab">${T('مفردات المستويات','Level vocabulary')}</a></p>`;
  return h}
 function exerciseAnswer(){
  const bank=EX[level]||EX.A1;
  let idx=bank.findIndex((_,i)=>!usedEx.has(level+i));
  if(idx<0){usedEx=new Set([...usedEx].filter(x=>!x.startsWith(level)));idx=0}
  usedEx.add(level+idx);const q=bank[idx];
  pending={type:'exercise',q};
  return `<h3>${T('تدريب','Exercise')} ${level}</h3><p class="tutor-q" lang="fr" dir="ltr">${esc(q[0])}</p>
   <div class="tutor-opts">${q[1].map((o,i)=>`<button type="button" class="tutor-opt" data-opt="${i}" lang="fr" dir="ltr">${esc(o)}</button>`).join('')}</div>
   <p class="muted">${T('اختار، أو اكتب إجابتك تحت.','Choose, or type your answer below.')}</p>`}
 function checkExercise(text,optIdx){
  const q=pending.q;pending=null;
  const ok=optIdx!==undefined?optIdx===q[2]:norm(text)===norm(q[1][q[2]]);
  return `<p class="${ok?'tutor-ok':'tutor-no'}">${ok?T('صح! أحسنت.','Correct! Well done.'):T('مش صح. الصح:','Not quite. Correct answer:')+' '+frLine(q[1][q[2]])}</p>
   <p>${esc(en()?q[4]:q[3])}</p><p class="muted">${T('اكتب «تدريب تاني» لو عايز تكمل.','Type “another exercise” to continue.')}</p>`}
 async function writingAnswer(text){
  const fr=text.replace(/^(صحح|صحّح|correct|corrige)[:：]?\s*/i,'').trim();
  if(!/[A-Za-zÀ-ÿ]/.test(fr))return `<p>${T('اكتب الجملة الفرنساوية اللي عايز أصححها، زي:','Write the French sentence to correct, e.g.')} </p><p>${frLine('Je suis aller au marché hier.')}</p>`;
  if(!window.MF209)await loadLazy('conv209');
  if(!window.MF209||!MF209.analyzeWritingOnline)return `<p>${T('المصحح ما اتحمّلش — اتأكد من النت وجرب تاني.','The corrector did not load — check your connection and retry.')}</p>`;
  const r=await MF209.analyzeWritingOnline(fr);
  let h=`<h3>${T('تصحيح كتابتك','Your writing corrected')} <span class="pill">${r.score}/100</span></h3>`;
  h+=`<p class="tutor-ex">${frLine(r.fixed)}</p>`;
  if(r.issues&&r.issues.length)h+='<ul class="tutor-issues">'+r.issues.slice(0,8).map(i=>`<li>${esc(i.msg)}</li>`).join('')+'</ul>';
  else h+=`<p class="tutor-ok">${T('ما لقيتش أخطاء في الجملة دي.','No errors found in this sentence.')}</p>`;
  if(r.limited)h+=`<p class="muted">${esc(r.notice||'')}</p>`;
  h+=`<p class="muted">${T('ده فحص تدريبي بقواعد الموقع وLanguageTool المجاني، مش درجة رسمية.','A training check using site rules and free LanguageTool, not an official grade.')}</p>`;
  return h}
 async function convStart(text){
  if(!window.MF209)await loadLazy('conv209');
  const scs=(window.MF209&&MF209.convScenarios)||[];
  if(!scs.length)return `<p>${T('مواقف المحادثة ما اتحمّلتش — جرب تاني.','Conversation scenarios did not load — please retry.')}</p>`;
  const n=norm(text);
  let sc=scs.find(s=>n.includes(norm(s.title))||n.includes(s.id))
    ||scs.find(s=>/كافيه|cafe/.test(n)&&s.id==='cafe')
    ||scs.find(s=>/شغل|مقابلة|job|interview/.test(n)&&s.id==='work')
    ||scs.find(s=>/دكتور|doctor/.test(n)&&s.id==='doctor')
    ||scs.find(s=>/طريق|محطة|direction/.test(n)&&s.id==='directions')
    ||scs.find(s=>s.level===level)||scs[0];
  conv={sc,turn:0,score:0};
  return convTurn(`<h3>${esc(sc.title)} · ${sc.level}</h3><p>${esc(sc.goal)}. ${T('رد باختيار أو اكتب ردك بنفسك.','Reply by choosing or typing your own.')}</p>`)}
 function convTurn(prefix=''){
  const t=conv.sc.turns[conv.turn];
  pending={type:'conv'};
  return prefix+`<p class="tutor-ex">${frLine(t.p)}<span>${esc(t.ar)}</span></p>
   <div class="tutor-opts">${t.opts.map((o,i)=>`<button type="button" class="tutor-opt" data-opt="${i}" lang="fr" dir="ltr">${esc(o)}</button>`).join('')}</div>`}
 function convCheck(text,optIdx){
  const t=conv.sc.turns[conv.turn];
  const ok=optIdx!==undefined?optIdx===t.ok:(window.MF209&&MF209.convFreeGood(t,text));
  if(ok)conv.score++;
  let h=`<p class="${ok?'tutor-ok':'tutor-no'}">${ok?T('رد طبيعي، أحسنت.','Natural reply, well done.'):T('الرد الأنسب هنا:','The most natural reply here:')+' '+frLine(t.opts[t.ok])}</p><p>${esc(t.why)}</p>`;
  conv.turn++;
  if(conv.turn>=conv.sc.turns.length){
   h+=`<p><strong>${T('خلص الموقف:','Scenario complete:')} ${conv.score}/${conv.sc.turns.length}</strong></p>
    <p class="tutor-links"><a href="#/conversation">${T('كل مواقف المحادثة','All conversation scenarios')}</a></p>`;
   conv=null;pending=null;return h}
  return h+convTurn()}

 function fallback(text){
  const n=norm(text);
  const links=[];
  if(/نطق|pronunc|صوت/.test(n))links.push(['#/pronunciation',T('مدرب النطق','Pronunciation trainer')]);
  if(/امتحان|اختبار|exam|test/.test(n))links.push(['#/exams',T('امتحانات الأقسام','Section exams')],['#/placement',T('اختبار تحديد المستوى','Placement test')]);
  if(/تصريف|conjugation|conjug/.test(n))links.push(['#/conjugation',T('مدرب التصريف','Conjugation trainer')]);
  if(/قصة|قراءة|مكتبة|story|reading|library/.test(n))links.push(['#/library',T('مكتبة MF','MF Library')]);
  if(/منهج|مدرسة|curricul/.test(n))links.push(['#/curricula',T('مناهج مصر','Egypt curricula')]);
  if(/خطة|plan|اذاكر|study/.test(n))links.push(['#/plan',T('خطة الدراسة','Study plan')]);
  if(!links.length)links.push(['#/grammar',T('مرجع القواعد','Grammar reference')],['#/search',T('بحث وقاموس','Search and dictionary')],['#/levels',T('المستويات','Levels')]);
  return `<p>${T('السؤال ده بره اللي أعرفه من محتوى MF، ومش هخترع إجابة. جرّب تسألني عن قاعدة باسمها (زي passé composé)، أو كلمات موضوع (زي السفر)، أو ابعت جملة أصححها، أو اطلب تدريب. وأقرب قسم لسؤالك:','That is outside what I know from MF content, and I will not invent an answer. Ask me about a named rule (e.g. passé composé), a vocabulary theme (e.g. travel), send a sentence to correct, or request an exercise. Closest section:')}</p>
   <p class="tutor-links">${links.map(l=>`<a href="${l[0]}">${esc(l[1])}</a>`).join(' · ')}</p>`}

 async function answer(text){
  const n=norm(text);
  if(pending&&pending.type==='exercise'&&!/تدريب|exercise|تاني|another/.test(n))return checkExercise(text);
  if(pending&&pending.type==='conv'&&!/وقف|stop|خلاص/.test(n))return convCheck(text);
  if(/^(سلام|اهلا|أهلا|hello|hi|bonjour|salut)\b/.test(n)&&n.length<30)
   return `<p>${frLine('Bonjour !')} ${T('أهلًا بيك. اختار نوع المساعدة فوق أو اسألني على طول.','Welcome. Pick a help type above or just ask me.')}</p>`;
  if(mode==='writing'||/^(صحح|صحّح|correct|corrige)\b/.test(text.trim()))return writingAnswer(text);
  if(mode==='exercise'||/تدريب|اختبرني|exercise|quiz/.test(n))return exerciseAnswer();
  if(mode==='conversation'||/محادثة|موقف|conversation|scenario/.test(n))return convStart(text);
  const g=GRAMMAR.find(g=>g.k.some(k=>n.includes(norm(k))));
  if(g&&(mode==='grammar'||mode==='general'))return grammarAnswer(g);
  const v=VOCAB.find(v=>v.k.some(k=>n.includes(norm(k))));
  if(v&&(mode==='vocabulary'||mode==='general'))return vocabAnswer(v);
  if(mode==='grammar')return `<p>${T('قولّي اسم القاعدة وأشرحها بمثال وصوت. اللي أعرفه دلوقتي:','Name the rule and I will explain it with examples and audio. I currently cover:')}</p><div class="tutor-chips in">${GRAMMAR.map(g=>`<button type="button" class="tutor-chip" data-ask="${esc(g.t[0])}">${esc(en()?g.t[1]:g.t[0])}</button>`).join('')}</div>`;
  if(mode==='vocabulary')return `<p>${T('اختار موضوع وأديك كلماته بمثال وصوت:','Pick a theme for words with examples and audio:')}</p><div class="tutor-chips in">${VOCAB.map(v=>`<button type="button" class="tutor-chip" data-ask="${esc(v.t[0])}">${esc(en()?v.t[1]:v.t[0])}</button>`).join('')}</div>`;
  return fallback(text)}

 async function submit(optIdx){
  if(busy)return;
  const text=input.value.trim();
  if(optIdx===undefined&&!text)return;
  busy=true;
  const shown=optIdx!==undefined?(pending&&pending.type==='exercise'?pending.q[1][optIdx]:pending&&pending.type==='conv'?conv.sc.turns[conv.turn].opts[optIdx]:''):text;
  bubble(`<p>${esc(shown)}</p>`,'user');
  input.value='';input.style.height='auto';
  const stop=typing();
  try{
   let html;
   if(optIdx!==undefined&&pending&&pending.type==='exercise')html=checkExercise('',optIdx);
   else if(optIdx!==undefined&&pending&&pending.type==='conv')html=convCheck('',optIdx);
   else html=await answer(text);
   stop();bubble(html,'bot');
  }catch(e){stop();bubble(`<p>${T('حصلت مشكلة لحظية — جرب تاني.','Something hiccuped — please retry.')}</p>`,'bot')}
  busy=false;defaultChips();input.focus()}

 /* ----- wiring ----- */
 main.querySelector('#tutorForm').onsubmit=e=>{e.preventDefault();submit()};
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit()}});
 input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(140,input.scrollHeight)+'px'});
 main.querySelectorAll('.tutor-mode').forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;pending=null;conv=null;saveHist();
  main.querySelectorAll('.tutor-mode').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});
  defaultChips();input.focus()});
 main.querySelector('#tutorLevel').onchange=e=>{level=e.target.value;saveHist();toast(T('مستواك بقى ','Level set to ')+level)};
 main.querySelector('#tutorExpl').onchange=e=>{expl=e.target.value;saveHist()};
 main.querySelector('#tutorClear').onclick=()=>{history=[];pending=null;conv=null;saveHist();chat.innerHTML='';welcome()};
 chat.addEventListener('click',e=>{
  const say=e.target.closest('[data-say]');
  if(say){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(say.dataset.say);u.lang='fr-FR';u.rate=.92;speechSynthesis.speak(u)}catch(err){toast(T('الصوت مش متاح في المتصفح ده.','Audio is not available in this browser.'))}return}
  const opt=e.target.closest('[data-opt]');
  if(opt){submit(+opt.dataset.opt);return}
  const ask=e.target.closest('[data-ask]');
  if(ask){input.value=ask.dataset.ask;submit()}});
 const mic=main.querySelector('#tutorMic');
 mic.onclick=()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast(T('التعرف على الصوت مش متاح في المتصفح ده — اكتب بدل كده.','Speech recognition is not available in this browser — please type.'));return}
  const r=new SR();r.lang=mode==='conversation'||mode==='writing'?'fr-FR':(en()?'en-US':'ar-EG');
  mic.classList.add('listening');
  r.onresult=e=>{input.value=e.results[0][0].transcript;input.focus()};
  r.onend=()=>mic.classList.remove('listening');
  r.onerror=()=>{mic.classList.remove('listening');toast(T('ما سمعتش كويس — جرب تاني.','I did not catch that — please retry.'))};
  try{r.start()}catch(e){mic.classList.remove('listening')}};

 function welcome(){
  bubble(`<p>${frLine('Bonjour !')} <strong>${T('أهلًا بيك في مدرّسك الشخصي.','Welcome to your personal tutor.')}</strong></p>
   <p>${T('أقدر أشرح قاعدة بمثال وصوت، أديك كلمات موضوع، أصحح جملتك، أدرّبك بموقف محادثة، أو أختبرك على مستواك. اختار من فوق أو اكتب سؤالك على طول.','I can explain a rule with examples and audio, teach themed vocabulary, correct your sentence, practise a conversation scenario, or test you at your level. Pick above or just type.')}</p>`,'bot')}
 if(history.length)history.forEach(m=>bubble(m.html,m.who,false));
 else welcome();
 defaultChips();
}
window.MF_TUTOR={view};
})();
