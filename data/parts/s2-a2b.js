/* Section-exam audit (build269): grammar quiz items get a 4th option
   (was 3: 33% guessing, correct uniquely longest in 54% of B2 items)
   and the level gram75 quiz items are appended to unit quiz arrays so
   the section grammar exam draws 20 from ~39, not 20 from 24 (retake
   overlap was ~16.7/20). Appended items sit after the first two, so
   lesson grammar steps are unchanged. */
window.MF_STAGE2=window.MF_STAGE2||{};
Object.assign(window.MF_STAGE2,{
'A2-7':{
titleFr:'Les vacances et le voyage',
objective:'في نهاية الوحدة هتقدر تحكي عن أجازة أو رحلة خلصت، وتقول رحت فين ووصلت إمتى ورجعت إزاي، وتستخدم passé composé مع être والأفعال الانعكاسية صح.',
explain:'إحنا خدنا passé composé قبل كده مع avoir، والنهارده بنعمّقه: مجموعة أفعال حركة وحالة بتاخد être، وكل الأفعال الانعكاسية (se lever, se baigner...) بتاخد être كمان. أهم فخ للمصريين: بنقول بالعربي «أنا رحت» فبنترجمها j’ai allé، لكن الفرنساوي بيقول je suis allé. وفخ تاني: مع être آخر الفعل بيتفق مع الفاعل: elle est partie, ils sont partis، فخد بالك من الـ e والـ s اللي غالبًا مش بتتنطق بس بتتكتب. وفخ تالت: النفي بيحاوط الفعل المساعد: je ne suis pas parti، ومع الانعكاسي: je ne me suis pas levé.',
vocab:{
'vacances':['/va.kɑ̃s/','Cette année, nous passons nos vacances au bord de la mer.','السنة دي بنقضي أجازتنا على البحر.'],
'plage':['/plaʒ/','Les enfants jouent sur la plage depuis ce matin.','العيال بيلعبوا على الشاطئ من الصبح.'],
'mer':['/mɛʁ/','La mer est calme aujourd’hui, on peut nager.','البحر هادي النهارده، نقدر نعوم.'],
'sable':['/sabl/','Le sable est très chaud à midi.','الرمل سخن جدًا وقت الضهر.'],
'maillot de bain':['/ma.jo d(ə) bɛ̃/','N’oublie pas ton maillot de bain, on va à la piscine.','ما تنساش المايوه بتاعك، إحنا رايحين حمام السباحة.'],
'valise':['/va.liz/','Ma valise est trop lourde, je vais enlever quelques vêtements.','شنطتي تقيلة أوي، هشيل منها شوية هدوم.'],
'passeport':['/pas.pɔʁ/','À l’aéroport, on m’a demandé mon passeport.','في المطار طلبوا مني جواز السفر.'],
'retour':['/ʁə.tuʁ/','Le retour en train a duré quatre heures.','الرجوع بالقطر خد أربع ساعات.'],
'avion':['/a.vjɔ̃/','Notre avion part à six heures du matin.','طيارتنا بتطلع الساعة ستة الصبح.'],
'wagon':['/va.ɡɔ̃/','Notre wagon est juste derrière la locomotive.','عربية القطر بتاعتنا ورا الجرار على طول.'],
'métro':['/me.tʁo/','À Paris, je prends le métro tous les jours.','في باريس بركب المترو كل يوم.'],
'quai':['/kɛ/','Le train arrive sur le quai numéro trois.','القطر هيوصل على رصيف رقم تلاتة.'],
'camping':['/kɑ̃.piŋ/','Nous avons réservé une place dans un camping près du lac.','حجزنا مكان في كامبينج قريب من البحيرة.'],
'tente':['/tɑ̃t/','Ils ont monté la tente avant la nuit.','نصبوا الخيمة قبل الليل.'],
'souvenir':['/suv.niʁ/','Je rapporte un petit souvenir pour ma mère.','جايب تذكار صغير لأمي.']
},
grammar:{title:"Révision et approfondissement : le passé composé avec être et les verbes pronominaux",titleAr:"مراجعة وتعمّق: الماضي المركّب مع être والأفعال الانعكاسية",
when:"مراجعة وتعمّق صريحة: القاعدة دي اتشرحت أول مرة في وحدة 1 من نفس المستوى، وهنا بنثبّتها ونوسّعها في سياق وتركيز جديد، مش قاعدة جديدة من الصفر — لو الأساس مش ثابت ارجع لوحدة 1 الأول. بنستخدمه لحكاية حدث خلص في الماضي، خصوصًا في السفر: الوصول، الرحيل، الرجوع، وروتين يوم في الأجازة (صحيت، استحميت، نزلت البحر).",
form:'être في المضارع + participe passé. أفعال être المشهورة: aller, venir, partir, arriver, entrer, sortir, monter, descendre, rester, retourner, naître, mourir, tomber, passer, rentrer, revenir, devenir. وكل فعل انعكاسي بياخد être: je me suis levé, elle s’est baignée. الـ participe passé بيتفق مع الفاعل: مؤنث +e، جمع +s. النفي: je ne suis pas parti / je ne me suis pas levé.',
examples:[
{t:'Nous sommes partis tôt et nous sommes arrivés avant midi.',ar:'مشينا بدري ووصلنا قبل الضهر.'},
{t:'Elle s’est levée à sept heures, puis elle s’est baignée dans la mer.',ar:'هي صحيت الساعة سبعة، وبعدين نزلت البحر.'},
{t:'Ils sont restés au camping et ils ne sont pas rentrés avant dimanche.',ar:'هم قعدوا في الكامبينج وما رجعوش قبل يوم الحد.'}],
mistakes:[
{w:'J’ai allé à la plage hier.',r:'Je suis allé à la plage hier.',why:'aller من أفعال être، فالمساعد suis مش ai.'},
{w:'Elle est parti sans sa valise.',r:'Elle est partie sans sa valise.',why:'مع être الـ participe passé بيتفق مع الفاعل: elle → partie بالـ e.'},
{w:'Je me ai levé à six heures.',r:'Je me suis levé à six heures.',why:'الفعل الانعكاسي دايمًا مع être: je me suis levé.'}],
quiz:[
{q:'Hier soir, nous ___ rentrés très tard.',o:["avons", "sommes", "êtes", "sommes rentré"],a:1,why:'rentrer من أفعال être، ومع nous بنقول nous sommes rentrés.'},
{q:'Elle ___ couchée après le film.',o:["s’est", "a", "se", "s'a"],a:0,why:'se coucher فعل انعكاسي: elle s’est couchée.'},{"q":"___ les matins, elle court dans le parc.","o":["Tout","Tous","Toute","Chaque"],"a":1,"why":"les matins جمع مذكر: tous."}]},
dialogue:[
{fr:'Salut Karim ! Tu es déjà rentré de vacances ?',ar:'أهلًا يا كريم! رجعت من الأجازة خلاص؟'},
{fr:'Oui, je suis revenu hier soir. Je suis allé à Alexandrie avec ma famille.',ar:'أيوه، رجعت امبارح بالليل. رحت إسكندرية مع عيلتي.'},
{fr:'Et vous êtes partis comment, en train ou en voiture ?',ar:'وسافرتوا إزاي، بالقطر ولا بالعربية؟'},
{fr:'En train. Nous sommes arrivés à la gare à neuf heures, et le train est parti à neuf heures et demie.',ar:'بالقطر. وصلنا المحطة الساعة تسعة، والقطر مشي تسعة ونص.'},
{fr:'Vous êtes restés combien de jours là-bas ?',ar:'قعدتوا هناك كام يوم؟'},
{fr:'Cinq jours. Chaque matin, je me levais tôt et je me baignais dans la mer.',ar:'خمس أيام. كل صبح كنت بصحى بدري وأنزل البحر.'},
{fr:'Ta sœur est venue avec vous ?',ar:'أختك جت معاكم؟'},
{fr:'Oui, elle est montée dans le même wagon que nous, et elle a rapporté plein de souvenirs.',ar:'أيوه، ركبت في نفس عربية القطر معانا، وجابت هدايا تذكارية كتير.'}],
reading:{fr:'L’été dernier, Sara et son mari sont partis en vacances dans le sud de la France. Ils ont pris l’avion et ils sont arrivés à Marseille le soir. Le lendemain, ils se sont levés très tôt et ils sont allés à la plage. Sara s’est baignée dans la mer pendant que son mari dormait sur le sable. Le soir, ils sont rentrés à l’hôtel fatigués mais contents. À la fin du voyage, ils ont acheté des souvenirs pour leurs amis et ils sont revenus chez eux le dimanche.',ar:'الصيف اللي فات، سارة وجوزها سافروا أجازة لجنوب فرنسا. خدوا الطيارة ووصلوا مارسيليا بالليل. تاني يوم صحيوا بدري جدًا وراحوا الشاطئ. سارة نزلت البحر وجوزها كان نايم على الرمل. بالليل رجعوا الفندق تعبانين بس مبسوطين. في آخر الرحلة اشتروا هدايا تذكارية لصحابهم ورجعوا بيتهم يوم الحد.'},
writing:{prompt:'اكتب فقرة قصيرة عن أجازة أو رحلة عملتها: رحت فين، سافرت إزاي، عملت إيه هناك، ورجعت إمتى. استخدم passé composé مع être وفعل انعكاسي واحد على الأقل.',
model:'L’été dernier, je suis allé à Hurghada avec mes cousins. Nous sommes partis en bus le jeudi soir et nous sommes arrivés le vendredi matin. Chaque jour, je me levais tôt et je me baignais dans la mer. Nous avons visité la vieille ville et nous avons mangé du poisson frais. Le lundi, nous sommes rentrés à la maison, fatigués mais très contents.'},
exercises:[
{q:'Choisis la bonne phrase :',options:['Je suis allé au marché hier.','J’ai allé au marché hier.','Je suis aller au marché hier.'],answer:0,why:'aller بياخد être والـ participe passé هو allé.'},
{q:'Elle ___ arrivée à l’aéroport à midi.',options:['a','est','s’est'],answer:1,why:'arriver من أفعال être: elle est arrivée.'},
{q:'Ils se sont ___ tôt ce matin.',options:['levé','levée','levés'],answer:2,why:'ils جمع مذكر، فالـ participe passé بياخد s: levés.'},
{q:'« Le quai » يعني إيه؟',options:['عربية القطر','رصيف المحطة','شنطة السفر'],answer:1,why:'le quai هو رصيف المحطة اللي القطر بيقف عنده.'},
{q:'Nous ne ___ pas partis en avion.',options:['avons','sommes','étaient'],answer:1,why:'النفي بيحاوط المساعد: nous ne sommes pas partis.'},
{q:'Quelle phrase est correcte ?',options:['Elle s’est baignées dans la mer.','Elle s’est baignée dans la mer.','Elle a baignée dans la mer.'],answer:1,why:'فعل انعكاسي مع être واتفاق مع elle: baignée.'},
{q:'« N’oublie pas ton passeport ! » — passeport يعني:',options:['جواز السفر','تذكرة القطر','المايوه'],answer:0,why:'le passeport هو جواز السفر.'},
{q:'Vous ___ restés au camping tout le week-end ?',options:['avez','êtes','sont'],answer:1,why:'rester من أفعال être: vous êtes restés.'},
{q:'Je me suis couché tard, mais je ___ levé tôt.',options:['me suis','m’ai','suis me'],answer:0,why:'الانعكاسي: je me suis levé، الضمير قبل المساعد.'},
{q:'« Le retour » عكسها في المعنى:',options:['le départ','la valise','le sable'],answer:0,why:'le retour العودة، وعكسها le départ المغادرة.'},
{q:'Elles ___ descendues du train à Lyon.',options:['soit','sont','a'],answer:1,why:'descendre (من غير مفعول) بياخد être، وelles → descendues.'},
{q:'Choisis la phrase au passé composé correcte :',options:['Hier, je suis resté à la maison.','Hier, je ai resté à la maison.','Hier, je suis rester à la maison.'],answer:0,why:'rester مع être: je suis resté.'},
{type:'input',q:'اكتب الجملة دي في الماضي: « Je vais à la plage. » (ابدأ بـ Hier, je...)',accept:['hier, je suis allé à la plage','hier, je suis allé à la plage.','hier je suis allé à la plage','hier, je suis allee à la plage','hier, je suis allée à la plage'],why:'aller في الماضي: je suis allé (أو allée للمؤنث).'},
{type:'input',q:'كمّل بالفعل المساعد الصح: « Elle ___ partie sans sa valise. » اكتب كلمة واحدة.',accept:['est'],why:'partir من أفعال être: elle est partie.'},
{q:'اسمع واختر الكلمة اللي سمعتها:',options:['la valise','la plage','le voyage','le village'],answer:1,why:'الكلمة اللي سمعتها هي la plage (الشاطئ).',audioBase:'plage'}
]},
'A2-8':{
titleFr:'Les médias et la technologie',
objective:'في نهاية الوحدة هتقدر تتكلم عن عاداتك زمان ودلوقتي في الإعلام والتكنولوجيا، وتقارن بين «كان بيحصل» و«دلوقتي بيحصل» باستخدام imparfait.',
explain:'الـ imparfait هو زمن «كان» في الحكاية: عادات زمان، وصف، وحاجة كانت بتتكرر. التركيبة اللي بتتلخبط فيها الناس: avant + imparfait وبعدين mais maintenant + présent، زي: Avant, je lisais le journal, mais maintenant je regarde les nouvelles sur mon téléphone. فخ مصري مشهور: بنترجم «كنت بلعب» دايمًا بـ je jouais حتى لو الحدث خلص مرة واحدة؛ لو الحدث حصل وخلص في وقت معين استخدم passé composé: Hier, j’ai regardé un reportage. وفخ تاني: جذر الـ imparfait بييجي من nous في المضارع: nous regardons → je regardais، ما عدا être: j’étais.',
vocab:{
'médias':['/me.dja/','Les médias parlent de cette nouvelle depuis hier.','وسائل الإعلام بتتكلم عن الخبر ده من امبارح.'],
'journal':['/ʒuʁ.nal/','Mon père lit le journal chaque matin avec son café.','بابا بيقرأ الجريدة كل صبح مع القهوة بتاعته.'],
'presse':['/pʁɛs/','La presse locale a publié un long article sur le match.','الصحافة المحلية نشرت مقال طويل عن الماتش.'],
'nouvelle':['/nu.vɛl/','Tu as entendu la nouvelle ? Le train est en retard.','سمعت الخبر؟ القطر متأخر.'],
'actualité':['/ak.tɥa.li.te/','Je suis l’actualité sur mon téléphone pendant le trajet.','بتابع الأخبار الجارية على موبايلي وأنا في الطريق.'],
'reportage':['/ʁə.pɔʁ.taʒ/','Hier soir, j’ai regardé un reportage sur les pêcheurs.','امبارح بالليل اتفرجت على تقرير عن الصيادين.'],
'chaîne':['/ʃɛn/','Cette chaîne diffuse des films tous les vendredis.','القناة دي بتذيع أفلام كل يوم جمعة.'],
'émission':['/e.mi.sjɔ̃/','Mon émission préférée commence à huit heures.','برنامجي المفضل بيبدأ الساعة تمانية.'],
'publicité':['/py.bli.si.te/','Il y a trop de publicité pendant les films.','في إعلانات كتير أوي أثناء الأفلام.'],
'réseau social':['/ʁe.zo sɔ.sjal/','Elle partage ses photos sur un réseau social.','هي بتنشر صورها على شبكة تواصل اجتماعي.'],
'application':['/a.pli.ka.sjɔ̃/','J’ai installé une application pour apprendre le français.','نزّلت تطبيق عشان أتعلم فرنساوي.'],
'clavier':['/kla.vje/','Le clavier de mon ordinateur est en arabe et en français.','كيبورد الكمبيوتر بتاعي بالعربي والفرنساوي.'],
'souris':['/su.ʁi/','La souris ne marche plus, je dois changer les piles.','الماوس مش شغال، لازم أغير البطاريات.'],
'imprimante':['/ɛ̃.pʁi.mɑ̃t/','L’imprimante du bureau est en panne depuis lundi.','طابعة المكتب عطلانة من يوم الاتنين.'],
'fichier':['/fi.ʃje/','Envoie-moi le fichier par e-mail, s’il te plaît.','ابعتلي الملف بالإيميل لو سمحت.']
},
grammar:{title:"Révision et approfondissement : l’imparfait : les habitudes d’avant et de maintenant",titleAr:"مراجعة وتعمّق: الماضي المستمر — عادات زمان ودلوقتي",
when:"مراجعة وتعمّق صريحة: القاعدة دي اتشرحت أول مرة في وحدة 2 من نفس المستوى، وهنا بنثبّتها ونوسّعها في سياق وتركيز جديد، مش قاعدة جديدة من الصفر — لو الأساس مش ثابت ارجع لوحدة 2 الأول. بنستخدمه للعادات اللي كانت بتتكرر زمان، وللوصف في الماضي، وللكلام عن «إزاي كانت الحاجة» قبل ما تتغير. كلمات مفتاحية: avant, quand j’étais petit, chaque jour, d’habitude, toujours, souvent.",
form:'خد جذر nous في المضارع (nous regardons → regard-) وزوّد: -ais, -ais, -ait, -ions, -iez, -aient. الاستثناء الوحيد être: j’étais, tu étais, il était, nous étions. للمقارنة مع دلوقتي: Avant, je lisais le journal, mais maintenant je lis les nouvelles en ligne.',
examples:[
{t:'Quand j’étais petit, nous regardions la télévision en famille le soir.',ar:'لما كنت صغير، كنا بنتفرج على التلفزيون مع العيلة بالليل.'},
{t:'Avant, mon père achetait le journal chaque matin ; maintenant, il lit l’actualité sur son téléphone.',ar:'زمان بابا كان بيشتري الجريدة كل صبح؛ دلوقتي بيقرأ الأخبار على موبايله.'},
{t:'D’habitude, elle écoutait la radio en préparant le petit déjeuner.',ar:'عادةً، كانت بتسمع الراديو وهي بتحضّر الفطار.'}],
mistakes:[
{w:'Hier, je regardais un reportage et après je dormais.',r:'Hier, j’ai regardé un reportage et après j’ai dormi.',why:'حدثين خلصوا ورا بعض امبارح = passé composé، مش imparfait.'},
{w:'Quand je suis petit, je jouais dehors.',r:'Quand j’étais petit, je jouais dehors.',why:'الوصف في الماضي بـ imparfait: j’étais petit، وêtre استثناء جذره ét-.'},
{w:'Je regardons la télé hier soir.',r:'Je regardais la télé hier soir (habitude).',why:'نهاية je في الـ imparfait هي -ais: je regardais.'}],
quiz:[
{q:'Avant, nous ___ la radio tous les matins.',o:["écoutons", "écoutions", "avons écouté", "écoutiez"],a:1,why:'عادة زمان مع nous: nous écoutions.'},
{q:'Quand elle était enfant, elle ___ souvent chez sa grand-mère.',o:["allait", "va", "ira", "allaient"],a:0,why:'عادة متكررة في الماضي: elle allait.'},{"q":"___ élève a un cahier.","o":["Chaques","Tous","Quelques","Chaque"],"a":3,"why":"chaque + مفرد: chaque élève."}]},
dialogue:[
{fr:'Dis, quand tu étais petit, tu regardais beaucoup la télévision ?',ar:'قولي، لما كنت صغير كنت بتتفرج على التلفزيون كتير؟'},
{fr:'Oui, chaque soir nous regardions une émission en famille. Il n’y avait pas de téléphone portable.',ar:'أيوه، كل ليلة كنا بنتفرج على برنامج مع العيلة. ما كانش في موبايل.'},
{fr:'Et ton père, il lisait le journal ?',ar:'وباباك كان بيقرأ الجريدة؟'},
{fr:'Tous les matins ! Il achetait le journal en allant au travail. Maintenant, il lit les nouvelles sur une application.',ar:'كل صبح! كان بيشتري الجريدة وهو رايح الشغل. دلوقتي بيقرأ الأخبار على تطبيق.'},
{fr:'Moi, avant, j’écrivais des lettres à mes amis. Aujourd’hui, on se parle sur les réseaux sociaux.',ar:'أنا زمان كنت بكتب جوابات لصحابي. النهارده بنتكلم على السوشيال ميديا.'},
{fr:'C’est vrai. Avant, on attendait les nouvelles du soir ; maintenant, l’actualité arrive à chaque minute.',ar:'صح. زمان كنا بنستنى أخبار بالليل؛ دلوقتي الأخبار بتوصل كل دقيقة.'},
{fr:'Tu préfères la vie d’avant ou celle de maintenant ?',ar:'بتفضل حياة زمان ولا دلوقتي؟'},
{fr:'Un peu les deux : la technologie est pratique, mais avant, on avait plus de temps en famille.',ar:'شوية من الاتنين: التكنولوجيا عملية، بس زمان كان عندنا وقت أكتر مع العيلة.'}],
reading:{fr:'Il y a trente ans, la vie était très différente. Les gens lisaient le journal le matin et regardaient les nouvelles à la télévision le soir. Il n’y avait que quelques chaînes, et les enfants attendaient leur émission préférée toute la semaine. On écrivait des lettres et on attendait la réponse pendant des jours. Aujourd’hui, tout va plus vite : l’actualité arrive sur le téléphone à chaque minute, et on parle à ses amis sur les réseaux sociaux. La technologie est utile, mais parfois, on regrette le calme d’avant.',ar:'من تلاتين سنة، الحياة كانت مختلفة جدًا. الناس كانت بتقرأ الجريدة الصبح وتتفرج على الأخبار في التلفزيون بالليل. ما كانش في غير قنوات قليلة، والعيال كانوا بيستنوا برنامجهم المفضل طول الأسبوع. كنا بنكتب جوابات ونستنى الرد أيام. النهارده كل حاجة أسرع: الأخبار بتوصل على الموبايل كل دقيقة، وبنكلم صحابنا على السوشيال ميديا. التكنولوجيا مفيدة، بس ساعات بنحن لهدوء زمان.'},
writing:{prompt:'اكتب فقرة تقارن فيها بين زمان ودلوقتي في الإعلام أو التكنولوجيا: كنت بتعمل إيه وانت صغير، ودلوقتي بتعمل إيه. استخدم avant / quand j’étais petit مع imparfait، وmaintenant مع المضارع.',
model:'Quand j’étais petit, je regardais les dessins animés à la télévision chaque matin. Mon père lisait le journal et ma mère écoutait la radio dans la cuisine. Nous n’avions pas d’ordinateur à la maison. Maintenant, je suis l’actualité sur mon téléphone et je parle à mes amis sur les réseaux sociaux. La vie est plus rapide, mais je garde de bons souvenirs du temps d’avant.'},
exercises:[
{q:'Avant, je ___ le journal chaque matin.',options:['lisais','lisait','lirai'],answer:0,why:'عادة زمان = imparfait: je lisais.'},
{q:'Nous ___ la télévision en famille quand j’étais enfant.',options:['regardons','regardions','regarderons'],answer:1,why:'nous + imparfait: nous regardions.'},
{q:'« L’imprimante » يعني:',options:['الكيبورد','الماوس','الطابعة'],answer:2,why:'l’imprimante هي الطابعة.'},
{q:'Quand il était étudiant, il ___ souvent à la bibliothèque.',options:['allait','va','est allé'],answer:0,why:'عادة متكررة زمان: il allait.'},
{q:'Choisis la phrase correcte :',options:['Avant, elle écoute la radio chaque jour.','Avant, elle écoutait la radio chaque jour.','Avant, elle écoutera la radio chaque jour.'],answer:1,why:'avant + عادة = imparfait: elle écoutait.'},
{q:'« Un fichier » على الكمبيوتر يعني:',options:['ملف','قناة','إعلان'],answer:0,why:'un fichier هو ملف الكمبيوتر.'},
{q:'Vous ___ souvent vos e-mails au bureau, avant ?',options:['lisez','lisiez','lirez'],answer:1,why:'vous في الـ imparfait نهايتها -iez: vous lisiez.'},
{q:'Il n’y ___ pas de réseaux sociaux quand j’étais petit.',options:['a','avait','avaient'],answer:1,why:'وصف الماضي: il n’y avait pas.'},
{q:'« La publicité » يعني:',options:['الأخبار الجارية','الإعلان','الصحافة'],answer:1,why:'la publicité هي الإعلان/الدعاية.'},
{q:'D’habitude, tu ___ à quelle heure, quand tu étais au lycée ?',options:['te levais','te lèves','t’es levé'],answer:0,why:'عادة زمان مع tu: tu te levais.'},
{q:'Elles ___ des lettres à leurs amies, avant Internet.',options:['écrivent','écrivaient','écriraient'],answer:1,why:'elles + imparfait: elles écrivaient.'},
{q:'« La souris » في سياق الكمبيوتر:',options:['الفأر الحيوان بس','الماوس','الشاشة'],answer:1,why:'la souris ممكن تبقى الفأر أو ماوس الكمبيوتر حسب السياق.'},
{type:'input',q:'اكتب الفعل في الـ imparfait: « Avant, nous (regarder) la télé le soir. » اكتب الفعل بس.',accept:['regardions'],why:'nous regardons → nous regardions.'},
{type:'input',q:'كمّل: « Quand j’___ petit, je jouais dehors. » اكتب كلمة واحدة.',accept:['étais','etais'],why:'être في الـ imparfait: j’étais.'},
{q:'اسمع واختر الكلمة اللي سمعتها:',options:['le journal','le clavier','la chaîne','le fichier'],answer:1,why:'الكلمة اللي سمعتها هي le clavier (الكيبورد).',audioBase:'clavier'}
]},
'A2-9':{
titleFr:'L’environnement et la météo',
objective:'في نهاية الوحدة هتقدر تحكي قصة قصيرة في الماضي عن الجو أو البيئة، وتميّز بين الخلفية والوصف بـ imparfait والأحداث اللي حصلت بـ passé composé.',
explain:'تخيّل الحكاية فيلم: الـ imparfait هو الديكور والجو العام (il faisait froid, le vent soufflait)، والـ passé composé هو اللي حصل فجأة جوّه المشهد (soudain, la pluie a commencé). فخ شائع: ترجمة كل «كان» بـ imparfait وكل فعل بـ passé composé من غير ما تسأل: ده وصف ولا حدث خلص؟ اسأل نفسك: هل أقدر أقول «فجأة» قبل الفعل؟ لو أيوه غالبًا passé composé. كلمات الخلفية: pendant que, d’habitude, il faisait... وكلمات الحدث: soudain, tout à coup, d’abord, ensuite, enfin. والجو في الوصف: il faisait beau / froid / chaud، مش il a fait إلا لو بتتكلم عن يوم معين خلص.',
vocab:{
'environnement':['/ɑ̃.vi.ʁɔn.mɑ̃/','Nous devons protéger l’environnement pour nos enfants.','لازم نحمي البيئة عشان عيالنا.'],
'pollution':['/pɔ.ly.sjɔ̃/','La pollution de l’air est un problème dans les grandes villes.','تلوث الهوا مشكلة في المدن الكبيرة.'],
'protéger':['/pʁɔ.te.ʒe/','Les associations protègent les animaux de la forêt.','الجمعيات بتحمي حيوانات الغابة.'],
'recycler':['/ʁə.si.kle/','Chez nous, on recycle le papier et le verre.','عندنا بنعيد تدوير الورق والإزاز.'],
'déchets':['/de.ʃɛ/','Ne laisse pas tes déchets sur la plage !','ما تسيبش زبالتك على الشاطئ!'],
'planète':['/pla.nɛt/','La Terre est la seule planète où nous pouvons vivre.','الأرض هي الكوكب الوحيد اللي نقدر نعيش عليه.'],
'climat':['/kli.ma/','Le climat du sud est plus chaud que celui du nord.','مناخ الجنوب أسخن من مناخ الشمال.'],
'réchauffement climatique':['/ʁe.ʃof.mɑ̃ kli.ma.tik/','Le réchauffement climatique change la météo dans le monde entier.','الاحترار المناخي بيغير الجو في العالم كله.'],
'météo':['/me.te.o/','Tu as écouté la météo ? Il va pleuvoir demain.','سمعت نشرة الجو؟ هتمطر بكره.'],
'prévision':['/pʁe.vi.zjɔ̃/','Selon les prévisions, il fera beau ce week-end.','حسب التوقعات، الجو هيبقى حلو في الويك إند.'],
'froid':['/fʁwa/','Ferme la fenêtre, le froid entre dans la chambre.','اقفل الشباك، البرد بيدخل الأوضة.'],
'chaleur':['/ʃa.lœʁ/','En été, la chaleur est difficile à supporter à midi.','في الصيف، الحر صعب يتحمل وقت الضهر.'],
'pleuvoir':['/plø.vwaʁ/','Il pleut depuis ce matin, prends un parapluie.','بتمطر من الصبح، خد شمسية.'],
'neiger':['/ne.ʒe/','En montagne, il neige souvent en janvier.','في الجبل، بينزل تلج كتير في يناير.'],
'brouillard':['/bʁu.jaʁ/','Ce matin, il y a du brouillard sur la route.','الصبح ده في شبورة على الطريق.']
},
grammar:{title:"Révision et approfondissement : passé composé ou imparfait ? Raconter au passé",titleAr:"مراجعة وتعمّق: الماضي المركّب ولا المستمر؟ الحكي في الماضي",
when:"مراجعة وتعمّق صريحة: القاعدة دي اتشرحت أول مرة في وحدة 3 من نفس المستوى، وهنا بنثبّتها ونوسّعها في سياق وتركيز جديد، مش قاعدة جديدة من الصفر — لو الأساس مش ثابت ارجع لوحدة 3 الأول. في أي حكاية: imparfait للخلفية والوصف والعادات والحالة، وpassé composé للأحداث المتتابعة اللي حصلت وخلصت وبتحرّك القصة لقدام.",
form:'خلفية: Il faisait froid et le vent soufflait. حدث: Soudain, la pluie a commencé. ترتيب الأحداث: d’abord... ensuite... puis... enfin... مع pendant que: Pendant que je marchais (خلفية)، mon téléphone a sonné (حدث قطع الخلفية).',
examples:[
{t:'Il faisait beau et les oiseaux chantaient quand, soudain, le ciel est devenu noir.',ar:'الجو كان حلو والعصافير بتغني لما فجأة السما اسودّت.'},
{t:'Pendant que nous nettoyions la plage, nous avons trouvé beaucoup de déchets.',ar:'وإحنا بننضف الشاطئ، لقينا زبالة كتير.'},
{t:'D’abord, le brouillard couvrait la route ; ensuite, le soleil est apparu et tout est devenu clair.',ar:'في الأول الشبورة كانت مغطية الطريق؛ بعدين الشمس طلعت وكل حاجة وضحت.'}],
mistakes:[
{w:'Hier, il faisait beau, alors nous allions à la plage une fois.',r:'Hier, il faisait beau, alors nous sommes allés à la plage.',why:'الجو وصف (imparfait)، لكن الذهاب حدث خلص (passé composé).'},
{w:'Pendant que je dormais, le téléphone sonnait une fois et je me réveillais.',r:'Pendant que je dormais, le téléphone a sonné et je me suis réveillé.',why:'الحدث اللي قطع النوم والصحيان أحداث خلصت = passé composé.'},
{w:'Soudain, il pleuvait très fort et nous courions à la maison.',r:'Soudain, il a plu très fort et nous avons couru à la maison.',why:'soudain علامة حدث مفاجئ خلص = passé composé.'}],
quiz:[
{q:'Il ___ froid quand nous sommes sortis de la maison.',o:["faisait", "a fait soudain", "fera", "faisaient"],a:0,why:'وصف الجو كخلفية: il faisait froid.'},
{q:'Pendant que je marchais dans la forêt, je ___ un renard.',o:["voyais toujours", "ai vu", "vois", "a vu"],a:1,why:'حدث حصل أثناء الخلفية: j’ai vu.'},{"q":"Il a ___ amis à Paris.","o":["chaque","plusieurs","tout","même"],"a":1,"why":"amis جمع، وplusieurs مناسبة للجمع وما بتتغيرش."}]},
dialogue:[
{fr:'Tu te souviens de notre journée à la montagne, l’hiver dernier ?',ar:'فاكر يومنا في الجبل الشتا اللي فات؟'},
{fr:'Bien sûr ! Il faisait très froid et il neigeait un peu le matin.',ar:'طبعًا! الجو كان برد جدًا وكان بينزل تلج خفيف الصبح.'},
{fr:'Nous marchions tranquillement quand, soudain, le brouillard est arrivé.',ar:'كنا ماشيين بهدوء لما فجأة الشبورة جت.'},
{fr:'Oui, on ne voyait plus le chemin. Alors nous nous sommes arrêtés près d’un arbre.',ar:'أيوه، ما بقيناش شايفين الطريق. فوقفنا جنب شجرة.'},
{fr:'Et après une heure, le soleil est revenu et tout est devenu beau.',ar:'وبعد ساعة، الشمس رجعت وكل حاجة بقت حلوة.'},
{fr:'C’était magnifique. La neige brillait et l’air était pur, sans pollution.',ar:'كان منظر رائع. التلج كان بيلمع والهوا نقي، من غير تلوث.'},
{fr:'On doit protéger ces endroits, ils sont précieux pour la planète.',ar:'لازم نحمي الأماكن دي، هي مهمة أوي للكوكب.'},
{fr:'Tu as raison. La prochaine fois, on vérifiera la météo avant de partir !',ar:'عندك حق. المرة الجاية هنتأكد من نشرة الجو قبل ما نمشي!'}],
reading:{fr:'Samedi dernier, un groupe de jeunes a organisé une journée pour nettoyer la plage de leur ville. Le matin, il faisait beau et la mer était calme. Pendant qu’ils ramassaient les déchets, ils ont trouvé des bouteilles, des sacs en plastique et même une vieille chaise. Soudain, le vent a commencé à souffler et de gros nuages sont arrivés. Les jeunes ont continué leur travail sans s’arrêter. À la fin de la journée, la plage était propre et tout le monde était fier. Protéger l’environnement commence par de petits gestes.',ar:'يوم السبت اللي فات، مجموعة شباب نظموا يوم لتنضيف شاطئ مدينتهم. الصبح الجو كان حلو والبحر هادي. وهم بيلموا الزبالة، لقوا إزاز وأكياس بلاستيك وحتى كرسي قديم. فجأة الهوا بدأ يهب وغيوم كبيرة جت. الشباب كملوا شغلهم من غير ما يقفوا. في آخر اليوم الشاطئ بقى نضيف والكل كان فخور. حماية البيئة بتبدأ بخطوات صغيرة.'},
writing:{prompt:'اكتب قصة قصيرة في الماضي عن يوم الجو اتغير فيه فجأة أو عن نشاط لحماية البيئة. استخدم imparfait للوصف والخلفية، وpassé composé للأحداث، وكلمات زي soudain وensuite وenfin.',
model:'Dimanche dernier, je me promenais dans le parc avec mon frère. Il faisait chaud et les enfants jouaient près du lac. Soudain, le ciel est devenu gris et il a commencé à pleuvoir très fort. Nous avons couru jusqu’à un café et nous avons attendu une heure. Ensuite, le soleil est revenu et nous sommes rentrés à la maison contents.'},
exercises:[
{q:'Il ___ beau quand nous avons décidé de sortir.',options:['faisait','fera','fait'],answer:0,why:'خلفية ووصف: il faisait beau.'},
{q:'Soudain, la pluie ___ et nous avons couru.',options:['commençait toujours','a commencé','commencera'],answer:1,why:'soudain + حدث: la pluie a commencé.'},
{q:'« Les déchets » يعني:',options:['التلوث','المخلفات','المناخ'],answer:1,why:'les déchets هي المخلفات/الزبالة.'},
{q:'Pendant que je ___ , mon ami a téléphoné.',options:['dormais','dormait','dormirai'],answer:0,why:'pendant que + خلفية مستمرة: je dormais.'},
{q:'« Recycler » يعني:',options:['يحمي','يعيد تدوير','يلوّث'],answer:1,why:'recycler يعني يعيد تدوير.'},
{q:'Choisis la phrase correcte :',options:['Il neigeait quand nous sommes arrivés au village.','Il a neigé toujours quand nous arrivons.','Il neige quand nous sommes arrivés hier toujours.'],answer:0,why:'خلفية imparfait وحدث passé composé.'},
{q:'« Le brouillard » على الطريق يعني:',options:['الحر','الشبورة','المطر'],answer:1,why:'le brouillard هو الشبورة/الضباب.'},
{q:'D’abord, nous avons ramassé les déchets ; ___, nous avons nettoyé la plage.',options:['ensuite','avant','pendant que jamais'],answer:0,why:'ترتيب الأحداث: d’abord... ensuite...'},
{q:'Quand j’étais enfant, il ___ souvent en hiver dans mon village.',options:['neigeait','a neigé','neigera'],answer:0,why:'عادة/وصف زمان: il neigeait souvent.'},
{q:'« La météo » بتقولنا إيه؟',options:['أخبار الرياضة','توقعات الجو','أسعار السوق'],answer:1,why:'la météo هي نشرة/توقعات الجو.'},
{q:'Le vent soufflait et les arbres ___ dans la nuit.',options:['bougeaient','ont bougé une fois soudain','bougeront'],answer:0,why:'وصف مشهد مستمر: les arbres bougeaient.'},
{q:'« Protéger l’environnement » معناها:',options:['تلويث البيئة','حماية البيئة','تغيير المناخ'],answer:1,why:'protéger = يحمي، l’environnement = البيئة.'},
{type:'input',q:'كمّل بـ imparfait ولا passé composé؟ « Il (faire) ___ froid quand je suis sorti. » اكتب الفعل بس.',accept:['faisait'],why:'وصف الجو كخلفية: il faisait froid.'},
{type:'input',q:'كمّل: « Soudain, le téléphone (sonner) ___. » اكتب الفعل في الماضي المركّب.',accept:['a sonné','a sonne'],why:'حدث مفاجئ خلص: le téléphone a sonné.'},
{q:'اسمع واختر الكلمة اللي سمعتها:',options:['la planète','la pollution','la prévision','la chaleur'],answer:0,why:'الكلمة اللي سمعتها هي la planète (الكوكب).',audioBase:'planète'}
]},
'A2-10':{
titleFr:'La poste et les services',
objective:'في نهاية الوحدة هتقدر تتعامل في البريد والمصالح الحكومية، وتتكلم عن خططك ووعودك في المستقبل باستخدام futur simple.',
explain:'الـ futur simple هو مستقبل «هـ...» للوعد والتنبؤ والقرارات والخطط البعيدة: Demain, j’enverrai le colis. فخ مهم: بعد quand وdès que بنستخدم المستقبل مش المضارع: Quand tu arriveras, je te téléphonerai (مش quand tu arrives لو بتتكلم عن المستقبل). وفخ تاني: بعد si بنستخدم المضارع: Si tu viens demain, je t’aiderai — مش si tu viendras. وفيه أفعال شاذة لازم تتحفظ: être → je serai, avoir → j’aurai, aller → j’irai, faire → je ferai, envoyer → j’enverrai, venir → je viendrai, pouvoir → je pourrai, vouloir → je voudrai, recevoir → je recevrai.',
vocab:{
'colis':['/kɔ.li/','Je vais envoyer un colis à ma sœur à l’étranger.','هبعت طرد لأختي بره البلد.'],
'timbre':['/tɛ̃bʁ/','Il faut un timbre pour envoyer cette lettre.','لازم طابع عشان نبعت الجواب ده.'],
'lettre':['/lɛtʁ/','J’ai reçu une lettre de mon ami hier.','وصلني جواب من صاحبي امبارح.'],
'courrier':['/ku.ʁje/','Le facteur apporte le courrier chaque matin.','ساعي البريد بيجيب الجوابات كل صبح.'],
'enveloppe':['/ɑ̃v.lɔp/','Mets la lettre dans une enveloppe et écris l’adresse.','حط الجواب في ظرف واكتب العنوان.'],
'expéditeur':['/ɛks.pe.di.tœʁ/','L’expéditeur écrit son nom en haut de l’enveloppe.','الراسل بيكتب اسمه فوق على الظرف.'],
'destinataire':['/dɛs.ti.na.tɛʁ/','Le destinataire habite au Caire, rue de la République.','المرسل إليه ساكن في القاهرة، شارع الجمهورية.'],
'expédier':['/ɛks.pe.dje/','Nous expédions les colis le lundi et le jeudi.','إحنا بنشحن الطرود يوم الاتنين والخميس.'],
'boîte aux lettres':['/bwat o lɛtʁ/','La boîte aux lettres est devant la poste, à côté de la porte.','صندوق البريد قدام مكتب البريد، جنب الباب.'],
'code postal':['/kɔd pɔs.tal/','N’oublie pas d’écrire le code postal sur l’enveloppe.','ما تنساش تكتب الرقم البريدي على الظرف.'],
'formulaire':['/fɔʁ.my.lɛʁ/','Remplissez ce formulaire en lettres majuscules, s’il vous plaît.','املأ الاستمارة دي بحروف كبيرة لو سمحت.'],
'guichet':['/ɡi.ʃɛ/','Pour les colis, allez au guichet numéro deux.','للطرد، روح شباك رقم اتنين.'],
'service':['/sɛʁ.vis/','Ce service est fermé le vendredi après-midi.','المصلحة دي قافلة يوم الجمعة بعد الضهر.'],
'tampon':['/tɑ̃.pɔ̃/','L’employé met un tampon sur le formulaire.','الموظف بيحط ختم على الاستمارة.'],
"pièce d'identité":['/pjɛs di.dɑ̃.ti.te/','Pour retirer le colis, il faut une pièce d’identité.','عشان تستلم الطرد، لازم بطاقة إثبات شخصية.']
},
grammar:{title:"Révision et approfondissement : le futur simple",titleAr:"مراجعة وتعمّق: المستقبل البسيط في البريد والخدمات",
when:"مراجعة وتعمّق صريحة: القاعدة دي اتشرحت أول مرة في وحدة 4 من نفس المستوى، وهنا بنثبّتها ونوسّعها في سياق وتركيز جديد، مش قاعدة جديدة من الصفر — لو الأساس مش ثابت ارجع لوحدة 4 الأول. للوعد، والتنبؤ، والقرار، والخطط في المستقبل القريب أو البعيد، خصوصًا مع demain, la semaine prochaine, l’année prochaine, bientôt.",
form:'المصدر + النهايات: -ai, -as, -a, -ons, -ez, -ont. أفعال -re بنشيل الـ e الأخيرة: attendre → j’attendrai. أفعال شاذة: être→serai, avoir→aurai, aller→irai, faire→ferai, venir→viendrai, envoyer→enverrai, recevoir→recevrai, pouvoir→pourrai, vouloir→voudrai, voir→verrai. بعد quand + futur، وبعد si + présent.',
examples:[
{t:'Demain, j’irai à la poste et j’enverrai le colis à mon frère.',ar:'بكره هروح البريد وهبعت الطرد لأخويا.'},
{t:'Quand tu recevras la lettre, tu me téléphoneras, d’accord ?',ar:'لما يوصلك الجواب، هتكلمني، اتفقنا؟'},
{t:'Si vous remplissez le formulaire aujourd’hui, le service vous répondra la semaine prochaine.',ar:'لو مليتوا الاستمارة النهارده، المصلحة هترد عليكم الأسبوع الجاي.'}],
mistakes:[
{w:'Demain, je vais envoyerai le colis.',r:'Demain, j’enverrai le colis.',why:'يا futur proche (je vais envoyer) يا futur simple (j’enverrai)، ما تخلطش الاتنين.'},
{w:'Si tu viendras demain, je t’aiderai.',r:'Si tu viens demain, je t’aiderai.',why:'بعد si بنستخدم المضارع، والمستقبل في الجملة التانية.'},
{w:'Quand tu arrives demain, je serai là.',r:'Quand tu arriveras demain, je serai là.',why:'بعد quand لما الكلام عن المستقبل بنستخدم futur: quand tu arriveras.'}],
quiz:[
{q:'La semaine prochaine, nous ___ le formulaire au service.',o:["enverrons", "envoyons", "enverrai", "enverront"],a:0,why:'nous + futur: nous enverrons (envoyer شاذ: enverr-).'},
{q:'Demain, elle ___ à la poste à neuf heures.',o:["ira", "allera", "va", "iras"],a:0,why:'aller في المستقبل شاذ: elle ira.'},{"q":"Attends, je suis en train ___ écrire un message.","o":["à","pour","d'","sans"],"a":2,"why":"en train de + مصدر، وde قبل صوت متحرك بتبقى d'."}]},
dialogue:[
{fr:'Bonjour monsieur, je voudrais envoyer ce colis en France, s’il vous plaît.',ar:'صباح الخير يا فندم، عايز أبعت الطرد ده لفرنسا لو سمحت.'},
{fr:'Bien sûr. Vous remplirez d’abord ce formulaire avec le nom du destinataire.',ar:'طبعًا. هتملى الأول الاستمارة دي باسم المرسل إليه.'},
{fr:'Et je dois écrire le code postal aussi ?',ar:'ولازم أكتب الرقم البريدي كمان؟'},
{fr:'Oui, sans le code postal, le colis arrivera en retard. Vous avez une pièce d’identité ?',ar:'أيوه، من غير الرقم البريدي الطرد هيوصل متأخر. معاك بطاقة إثبات شخصية؟'},
{fr:'La voici. Le colis arrivera quand, à votre avis ?',ar:'اتفضل. الطرد هيوصل إمتى في رأيك؟'},
{fr:'Dans une semaine environ. Vous recevrez un message quand il arrivera.',ar:'في حوالي أسبوع. هيوصلك رسالة لما يوصل.'},
{fr:'Parfait. Et pour une lettre simple, je mets le timbre où ?',ar:'تمام. وبالنسبة لجواب عادي، أحط الطابع فين؟'},
{fr:'En haut à droite de l’enveloppe, puis vous la mettrez dans la boîte aux lettres devant la poste.',ar:'فوق على اليمين على الظرف، وبعدين هتحطه في صندوق البريد قدام مكتب البريد.'}],
reading:{fr:'Demain matin, Madame Nour ira à la poste de son quartier. Elle enverra un colis à sa fille qui étudie à Lyon. D’abord, elle remplira un formulaire au guichet et elle montrera sa pièce d’identité. Ensuite, l’employé mettra un tampon sur le reçu et elle paiera les frais d’envoi. Le colis arrivera en France dans une semaine. Quand sa fille le recevra, elle téléphonera à sa mère pour la remercier. Madame Nour sera très contente d’entendre sa voix.',ar:'بكره الصبح، مدام نور هتروح بريد حيّها. هتبعت طرد لبنتها اللي بتدرس في ليون. الأول هتملى استمارة عند الشباك وهتوري بطاقتها. بعدين الموظف هيحط ختم على الإيصال وهي هتدفع رسوم الشحن. الطرد هيوصل فرنسا في أسبوع. لما بنتها تستلمه، هتكلم أمها عشان تشكرها. مدام نور هتبقى مبسوطة جدًا إنها تسمع صوتها.'},
writing:{prompt:'اكتب فقرة عن خططك الأسبوع الجاي: هتروح فين، هتعمل إيه، وهتبعت أو هتستلم إيه. استخدم futur simple وكلمات زي demain وla semaine prochaine وquand.',
model:'La semaine prochaine, je serai très occupé. Lundi, j’irai au service des passeports et je remplirai un formulaire. Mardi, j’enverrai un colis à mon cousin qui habite à Marseille. Quand il recevra le colis, il m’enverra un message. Le week-end, je resterai à la maison et je me reposerai avec ma famille.'},
exercises:[
{q:'Demain, je ___ à la poste avec le colis.',options:['irai','ira','suis allé'],answer:0,why:'aller في المستقبل: j’irai.'},
{q:'Nous ___ le formulaire ce soir.',options:['remplirons','remplissons','remplirai'],answer:0,why:'nous + futur: nous remplirons.'},
{q:'« Un timbre » بنحطه على:',options:['الظرف','الطرد الكبير بس','الاستمارة'],answer:0,why:'الطابع بيتحط على الظرف فوق على اليمين.'},
{q:'Quand tu ___ , je te donnerai le reçu.',options:['arriveras','arrives','arriverai'],answer:0,why:'quand + مستقبل: quand tu arriveras.'},
{q:'Si vous venez demain, je vous ___.',options:['aiderai','aideras','aide'],answer:0,why:'si + مضارع، والجملة التانية futur: je vous aiderai.'},
{q:'« Le destinataire » هو:',options:['اللي بعت','اللي هيستلم','موظف البريد'],answer:1,why:'le destinataire هو المرسل إليه.'},
{q:'Elle ___ un message quand le colis arrivera.',options:['recevra','reçut','reçoit'],answer:0,why:'recevoir في المستقبل: elle recevra.'},
{q:'« Le guichet » في المصلحة يعني:',options:['الختم','الشباك','صندوق البريد'],answer:1,why:'le guichet هو شباك الخدمة.'},
{q:'Vous ___ contents de recevoir la lettre.',options:['serez','serai','êtes'],answer:0,why:'être في المستقبل مع vous: vous serez.'},
{q:'« Expédier un colis » معناها:',options:['استلام طرد','شحن/إرسال طرد','فتح طرد'],answer:1,why:'expédier يعني يبعت/يشحن.'},
{q:'Ils ___ le courrier demain matin.',options:['apporteront','apportaient','apportera'],answer:0,why:'ils + futur: ils apporteront.'},
{q:'« Une pièce d’identité » ممكن تكون:',options:['طابع بريد','بطاقة أو باسبور','ظرف'],answer:1,why:'هي أي مستند إثبات شخصية.'},
{type:'input',q:'اكتب الفعل في المستقبل: « Demain, j’ (envoyer) ___ le colis. » اكتب الفعل بس.',accept:['enverrai'],why:'envoyer شاذ في المستقبل: j’enverrai.'},
{type:'input',q:'كمّل: « La semaine prochaine, nous (être) ___ en vacances. » اكتب الفعل بس.',accept:['serons'],why:'être في المستقبل مع nous: nous serons.'},
{q:'اسمع واختر الكلمة اللي سمعتها:',options:['le colis','le courrier','le guichet','le tampon'],answer:0,why:'الكلمة اللي سمعتها هي le colis (الطرد).',audioBase:'colis'}
]},
'A2-11':{
titleFr:'La banque et l’argent',
objective:'في نهاية الوحدة هتقدر تتكلم عن حسابك البنكي والفلوس، وتقارن بين بنوك وخدمات وأسعار باستخدام المقارنة والتفضيل.',
explain:'المقارنة في الفرنساوي بسيطة لو حفظت القالب: plus / moins / aussi + صفة + que. أكبر فخ للمصريين: بنقول «أكبر من» فبنترجمها plus grand de، لكن الصح plus grand que. وفخ تاني: bon ما بتتقالش plus bon، بتتقال meilleur، وbien ما بتتقالش plus bien، بتتقال mieux. والتفضيل «الأكبر» هو le/la/les plus + صفة، وبعده de للمجموعة: la banque la plus proche de mon quartier. وخد بالك: plus de + اسم + que للكمية: Il a plus d’argent que moi.',
vocab:{
'compte bancaire':['/kɔ̃t bɑ̃.kɛʁ/','Je vérifie mon compte bancaire sur l’application chaque semaine.','بشوف حسابي البنكي على التطبيق كل أسبوع.'],
'ouvrir un compte':['/u.vʁiʁ œ̃ kɔ̃t/','Pour ouvrir un compte, il faut une pièce d’identité et un justificatif de domicile.','عشان تفتح حساب، لازم بطاقة شخصية وإثبات سكن.'],
"compte d'épargne":['/kɔ̃t de.paʁɲ/','Elle met un peu d’argent sur son compte d’épargne chaque mois.','هي بتحط شوية فلوس في حساب التوفير كل شهر.'],
'déposer':['/de.po.ze/','Je vais déposer ce chèque à la banque demain.','هروح أودع الشيك ده في البنك بكره.'],
'retirer':['/ʁə.ti.ʁe/','Tu peux retirer de l’argent au distributeur, à côté de la porte.','تقدر تسحب فلوس من ماكينة الصراف، جنب الباب.'],
'distributeur':['/dis.tʁi.by.tœʁ/','Le distributeur de notre rue est souvent en panne le week-end.','ماكينة الصراف اللي في شارعنا بتعطل كتير في الويك إند.'],
'billet de banque':['/bi.jɛ d(ə) bɑ̃k/','Il m’a donné un billet de banque de cinquante euros.','اداني ورقة فلوس بخمسين يورو.'],
'code secret':['/kɔd sə.kʁɛ/','Ne donne jamais ton code secret à quelqu’un d’autre.','ما تديش الرقم السري بتاعك لحد أبدًا.'],
'relevé bancaire':['/ʁə.lə.ve bɑ̃.kɛʁ/','Je reçois mon relevé bancaire par e-mail à la fin du mois.','بيوصلني كشف الحساب بالإيميل في آخر الشهر.'],
'virement':['/viʁ.mɑ̃/','Je paie mon loyer par virement le premier du mois.','بدفع إيجاري بتحويل بنكي أول الشهر.'],
'chèque':['/ʃɛk/','Elle a payé le plombier par chèque.','هي دفعت للسباك بشيك.'],
'chéquier':['/ʃe.kje/','Mon chéquier est dans le tiroir du bureau.','دفتر الشيكات بتاعي في درج المكتب.'],
'crédit':['/kʁe.di/','Ils ont pris un crédit pour acheter leur appartement.','خدوا قرض عشان يشتروا شقتهم.'],
'demander un prêt':['/də.mɑ̃.de œ̃ pʁɛ/','Avant de demander un prêt, compare les taux des banques.','قبل ما تطلب قرض، قارن نسب الفايدة بين البنوك.'],
"taux d'intérêt":['/to dɛ̃.te.ʁɛ/','Le taux d’intérêt de cette banque est plus bas que celui de l’autre.','نسبة فايدة البنك ده أقل من البنك التاني.']
},
grammar:{title:"Révision et approfondissement : le comparatif et le superlatif",titleAr:"مراجعة وتعمّق: المقارنة والتفضيل في البنك والفلوس",
when:"مراجعة وتعمّق صريحة: القاعدة دي اتشرحت أول مرة في وحدة 5 من نفس المستوى، وهنا بنثبّتها ونوسّعها في سياق وتركيز جديد، مش قاعدة جديدة من الصفر — لو الأساس مش ثابت ارجع لوحدة 5 الأول. للمقارنة بين حاجتين أو شخصين أو خدمتين (أرخص من، أسرع من، زي... بالظبط)، ولقول «الأفضل/الأكبر» في مجموعة.",
form:'plus/moins/aussi + صفة أو حال + que: Ce compte est plus simple que l’autre. كمية: plus de/moins de/autant de + اسم + que. فعل: Il dépense plus que moi. شاذ: bon→meilleur، bien→mieux، mauvais→pire (أو plus mauvais). تفضيل: le/la/les plus/moins + صفة + de + المجموعة: C’est la banque la plus proche du quartier.',
examples:[
{t:'Ce compte d’épargne est plus intéressant que le compte classique.',ar:'حساب التوفير ده أحسن/أفيد من الحساب العادي.'},
{t:'Le virement est plus rapide que le chèque, mais il n’est pas aussi simple pour tout le monde.',ar:'التحويل أسرع من الشيك، بس مش سهل بنفس الدرجة لكل الناس.'},
{t:'C’est le distributeur le plus proche de chez moi, et il est ouvert jour et nuit.',ar:'دي أقرب ماكينة صراف لبيتي، وهي مفتوحة ليل ونهار.'}],
mistakes:[
{w:'Cette banque est plus bonne que l’autre.',r:'Cette banque est meilleure que l’autre.',why:'bon في المقارنة بتتقال meilleur، مش plus bon.'},
{w:'Mon frère a plus argent de moi.',r:'Mon frère a plus d’argent que moi.',why:'كمية: plus de + اسم + que.'},
{w:'C’est le compte le plus intéressant de la ville que tous.',r:'C’est le compte le plus intéressant de la ville.',why:'التفضيل بياخد de + المجموعة، مش que.'}],
quiz:[
{q:'Le taux de cette banque est ___ bas que celui de l’autre.',o:["plus", "le plus de", "aussi de", "très"],a:0,why:'مقارنة بين اتنين: plus bas que.'},
{q:'C’est ___ meilleur compte pour les étudiants.',o:["le", "plus", "aussi", "la"],a:0,why:'تفضيل: le meilleur compte.'},{"q":"Il vient ___ partir, tu l'as manqué.","o":["de","à","en","pour"],"a":0,"why":"venir de + مصدر يعني لسه ماشي دلوقتي."}]},
dialogue:[
{fr:'Bonjour, je voudrais ouvrir un compte, s’il vous plaît.',ar:'صباح الخير، عايز أفتح حساب لو سمحت.'},
{fr:'Bien sûr. Vous voulez un compte classique ou un compte d’épargne ?',ar:'طبعًا. عايز حساب عادي ولا حساب توفير؟'},
{fr:'Les deux, si possible. Le compte d’épargne est plus intéressant que le compte classique, non ?',ar:'الاتنين لو ينفع. حساب التوفير أفيد من الحساب العادي، مش كده؟'},
{fr:'Oui, le taux d’intérêt est plus élevé, mais vous ne pouvez pas retirer l’argent aussi facilement.',ar:'أيوه، نسبة الفايدة أعلى، بس مش هتقدر تسحب الفلوس بنفس السهولة.'},
{fr:'Et votre banque est plus proche de chez moi que les autres, c’est pratique.',ar:'وبنككم أقرب لبيتي من البنوك التانية، ده عملي.'},
{fr:'C’est vrai, et notre application est la plus simple à utiliser, selon nos clients.',ar:'صح، وتطبيقنا هو الأسهل في الاستخدام حسب عملائنا.'},
{fr:'Parfait. Je déposerai mon premier salaire ici le mois prochain.',ar:'تمام. هودع أول مرتب ليا هنا الشهر الجاي.'},
{fr:'Très bien. Voici votre chéquier, et ne donnez jamais votre code secret à personne.',ar:'كويس جدًا. اتفضل دفتر الشيكات، وما تديش الرقم السري بتاعك لحد أبدًا.'}],
reading:{fr:'Omar veut ouvrir un compte dans une nouvelle banque. Il compare deux banques près de chez lui. La première est plus proche de son travail, mais son taux d’intérêt est plus bas. La deuxième est un peu plus loin, mais son application est plus simple et ses frais sont moins chers. Omar choisit la deuxième banque parce qu’il paie presque tout par virement. Pour lui, c’est le meilleur choix : il dépense moins d’argent et il gagne du temps chaque mois.',ar:'عمر عايز يفتح حساب في بنك جديد. بيقارن بين بنكين قريبين من بيته. الأول أقرب لشغله، بس نسبة فايدته أقل. التاني أبعد شوية، بس تطبيقه أسهل ومصاريفه أرخص. عمر بيختار البنك التاني عشان بيدفع كل حاجة تقريبًا بتحويل. بالنسبة له ده أحسن اختيار: بيصرف فلوس أقل وبيكسب وقت كل شهر.'},
writing:{prompt:'اكتب فقرة تقارن فيها بين بنكين أو خدمتين أو مدينتين: أنهي أقرب، أنهي أرخص، وأنهي الأحسن بالنسبة لك وليه. استخدم plus/moins/aussi... que وle/la plus...',
model:'Je compare deux banques dans mon quartier. La première est plus proche de chez moi que la deuxième, mais ses frais sont plus chers. La deuxième a une application plus simple et un taux d’intérêt plus élevé pour l’épargne. Pour moi, c’est la meilleure banque de la ville, parce que je fais tous mes virements en ligne sans me déplacer. Je vais donc ouvrir mon compte là-bas la semaine prochaine.'},
exercises:[
{q:'Cette banque est ___ proche que l’autre.',options:['plus','le plus de','très'],answer:0,why:'مقارنة: plus proche que.'},
{q:'Le virement est plus rapide ___ le chèque.',options:['de','que','comme'],answer:1,why:'بعد الصفة في المقارنة بنقول que.'},
{q:'« Retirer de l’argent » معناها:',options:['إيداع فلوس','سحب فلوس','تحويل فلوس'],answer:1,why:'retirer يعني يسحب.'},
{q:'C’est le compte ___ intéressant de la banque.',options:['plus','le plus','aussi de'],answer:1,why:'تفضيل: le plus intéressant.'},
{q:'Ce service est meilleur ___ l’ancien.',options:['que','de','par'],answer:0,why:'meilleur + que في المقارنة.'},
{q:'« Un relevé bancaire » هو:',options:['دفتر شيكات','كشف حساب','رقم سري'],answer:1,why:'le relevé bancaire هو كشف الحساب.'},
{q:'Il a plus ___ argent que son frère.',options:['de','d’','que'],answer:1,why:'plus d’argent que: كمية + de وبتتختصر قبل حرف متحرك.'},
{q:'Elle travaille aussi vite ___ sa collègue.',options:['que','de','comme de'],answer:0,why:'aussi + صفة/حال + que.'},
{q:'« Demander un prêt » معناها:',options:['فتح حساب توفير','طلب قرض','سحب فلوس'],answer:1,why:'un prêt هو قرض.'},
{q:'C’est la banque la ___ chère du quartier.',options:['moins','moins que','aussi'],answer:0,why:'تفضيل: la moins chère.'},
{q:'Tu parles français ___ bien que ton professeur ? — Non, il parle mieux.',options:['aussi','plus','le plus'],answer:0,why:'aussi bien que = بنفس الجودة.'},
{q:'« Le code secret » لازم:',options:['تديه لصحابك','ما تديهوش لحد','تكتبه على الكارت'],answer:1,why:'الرقم السري ما يتقالش لحد.'},
{type:'input',q:'كمّل بكلمة واحدة: « Ce compte est plus simple ___ l’autre. »',accept:['que'],why:'المقارنة بـ que مش de.'},
{type:'input',q:'اكتب صيغة المقارنة من bon: « Cette banque est ___ que l’autre. » (أحسن)',accept:['meilleure'],why:'bon → meilleur/meilleure حسب النوع.'},
{q:'اسمع واختر الكلمة اللي سمعتها:',options:['le chèque','le crédit','le virement','le compte'],answer:2,why:'الكلمة اللي سمعتها هي le virement (التحويل البنكي).',audioBase:'virement'}
]},
'A2-12':{
titleFr:'Les voisins et le logement',
objective:'في نهاية الوحدة هتقدر تتكلم عن السكن والجيران والإيجار، وتستخدم ضمائر المفعول به بدل تكرار الأسماء في كلامك.',
explain:'الضمير بيحل محل الاسم عشان ما تكرروش، وبييجي قبل الفعل على طول: Tu connais la voisine ? — Oui, je la connais. أكبر فخ: الخلط بين COD وCOI. اسأل: الفعل بياخد à ولا لأ؟ regarder quelqu’un من غير à يبقى le/la/les، لكن téléphoner à quelqu’un وparler à quelqu’un يبقوا lui/leur. وفخ تاني: مكان الضمير في الأمر المثبت بيروح بعد الفعل بشرطة: Appelle-la ! لكن في النفي بيرجع قبل الفعل: Ne l’appelle pas ! ومع المصدر الضمير قبل المصدر: Je vais l’appeler. وفي الماضي المركّب قبل المساعد: Je l’ai vu hier.',
vocab:{
'voisine':['/vwa.zin/','Ma voisine est très gentille, elle arrose mes plantes quand je voyage.','جارتي طيبة جدًا، بتسقي زرعي لما بسافر.'],
'immeuble':['/i.mœbl/','Notre immeuble a six étages et un petit ascenseur.','عمارتنا ست أدوار وفيها أسانسير صغير.'],
'locataire':['/lɔ.ka.tɛʁ/','Le locataire paie son loyer le premier du mois.','المستأجر بيدفع إيجاره أول الشهر.'],
'propriétaire':['/pʁɔ.pʁi.e.tɛʁ/','Le propriétaire habite au rez-de-chaussée du même immeuble.','صاحب الملك ساكن في الدور الأرضي في نفس العمارة.'],
'loyer':['/lwa.je/','Le loyer de ce studio est de six cents euros par mois.','إيجار الاستوديو ده ستمية يورو في الشهر.'],
'bail':['/baj/','Nous avons signé le bail hier chez le propriétaire.','مضينا عقد الإيجار امبارح عند صاحب الملك.'],
'déménager':['/de.me.na.ʒe/','Ils déménagent le mois prochain dans un appartement plus grand.','هم هيعزّلوا الشهر الجاي لشقة أكبر.'],
'emménager':['/ɑ̃.me.na.ʒe/','Nous emménageons dans le nouvel appartement samedi.','هنسكن في الشقة الجديدة يوم السبت.'],
'déménagement':['/de.me.naʒ.mɑ̃/','Le déménagement a duré toute la journée.','العزال خد اليوم كله.'],
'meubles':['/mœbl/','Ils ont acheté des meubles simples pour le salon.','اشتروا عفش بسيط للصالة.'],
'meublé':['/mø.ble/','Je cherche un studio meublé près de l’université.','بدوّر على استوديو مفروش قريب من الجامعة.'],
'studio':['/sty.djo/','Son studio est petit, mais il est clair et calme.','الاستوديو بتاعه صغير، بس نوره حلو وهادي.'],
'rez-de-chaussée':['/ʁe d(ə) ʃo.se/','La boulangerie est au rez-de-chaussée de l’immeuble.','المخبز في الدور الأرضي من العمارة.'],
'sonnette':['/sɔ.nɛt/','Appuie sur la sonnette, je t’ouvrirai la porte.','دوس على جرس الباب، هفتحلك الباب.'],
'palier':['/pa.lje/','Les enfants laissent leurs chaussures sur le palier.','العيال بيسيبوا جزمهم على البسطة قدام الباب.']
},
grammar:{title:"Révision et approfondissement : les pronoms compléments (COD et COI)",titleAr:"مراجعة وتعمّق: ضمائر المفعول به مع الجيران والسكن",
when:"مراجعة وتعمّق صريحة: القاعدة دي اتشرحت أول مرة في وحدة 6 من نفس المستوى، وهنا بنثبّتها ونوسّعها في سياق وتركيز جديد، مش قاعدة جديدة من الصفر — لو الأساس مش ثابت ارجع لوحدة 6 الأول. لما الاسم معروف من الكلام ومش عايز تكرره: Je connais le propriétaire → Je le connais. وده بيخلي كلامك طبيعي ومختصر زي الفرنساويين.",
form:'COD (من غير à): me, te, le, la, nous, vous, les. COI (à + شخص): me, te, lui, nous, vous, leur. المكان: قبل الفعل (Je la vois / Je lui parle)، قبل المساعد في الماضي (Je l’ai vu)، قبل المصدر (Je vais lui téléphoner). أمر مثبت: بعد الفعل بشرطة وmoi/toi بدل me/te: Appelle-moi ! / Donne-lui le bail ! أمر منفي: قبل الفعل: Ne m’appelle pas !',
examples:[
{t:'Tu connais la nouvelle voisine ? — Oui, je la connais, je lui ai parlé hier.',ar:'تعرف الجارة الجديدة؟ — أيوه، أعرفها، كلمتها امبارح.'},
{t:'Le propriétaire demande le loyer aux locataires ; il le leur demande le premier du mois.',ar:'صاحب الملك بيطلب الإيجار من المستأجرين؛ بيطلبه منهم أول الشهر.'},
{t:'Aide-moi à porter ces meubles, s’il te plaît, mais ne les mets pas sur le palier.',ar:'ساعدني أشيل العفش ده لو سمحت، بس ما تحطوش على البسطة.'}],
mistakes:[
{w:'Je téléphone le propriétaire demain.',r:'Je téléphone au propriétaire demain. / Je lui téléphone demain.',why:'téléphoner بياخد à، فالضمير lui مش le.'},
{w:'Appelle me ce soir !',r:'Appelle-moi ce soir !',why:'في الأمر المثبت الضمير بعد الفعل بشرطة، وme بتبقى moi.'},
{w:'Je vais appeler lui demain.',r:'Je vais l’appeler demain. (appeler quelqu’un) / Je vais lui téléphoner demain.',why:'الضمير بييجي قبل المصدر، مش بعده.'}],
quiz:[
{q:'Tu vois le propriétaire ? — Oui, je ___ vois souvent sur le palier.',o:["lui", "le", "leur", "les"],a:1,why:'voir quelqu’un من غير à يبقى COD: je le vois.'},
{q:'Elle parle à sa voisine tous les jours ; elle ___ parle le matin.',o:["la", "lui", "les", "y"],a:1,why:'parler à quelqu’un يبقى COI: elle lui parle.'},{"q":"___ réserver les billets ce soir.","o":["Il est","Il y a","C'est","Il faut"],"a":3,"why":"«لازم نحجز» تركيبها il faut + مصدر."}]},
dialogue:[
{fr:'Bonjour, vous êtes le nouveau locataire du troisième étage ?',ar:'صباح الخير، انت المستأجر الجديد في الدور التالت؟'},
{fr:'Oui, je viens d’emménager. Je m’appelle Youssef, enchanté.',ar:'أيوه، لسه ساكن جديد. اسمي يوسف، تشرفنا.'},
{fr:'Moi, c’est Madame Leroy, votre voisine. Vous connaissez déjà le propriétaire ?',ar:'أنا مدام لوروا، جارتك. تعرف المالك خلاص؟'},
{fr:'Oui, je le connais, je lui ai téléphoné hier pour le bail.',ar:'أيوه، أعرفه، كلمته في التليفون امبارح بخصوص العقد.'},
{fr:'Si vous avez un problème dans l’appartement, appelez-le, il répond vite.',ar:'لو عندك مشكلة في الشقة، كلمه، بيرد بسرعة.'},
{fr:'Merci. Et la sonnette de ma porte ne marche pas, vous savez qui peut la réparer ?',ar:'شكرًا. وجرس بابي مش شغال، تعرفي مين يقدر يصلحه؟'},
{fr:'Demandez au concierge, il la réparera demain. Il habite au rez-de-chaussée.',ar:'اسأل البواب، هيصلحه بكره. هو ساكن في الدور الأرضي.'},
{fr:'Parfait, je lui demanderai ce soir. Bonne journée, Madame Leroy !',ar:'تمام، هسأله النهارده بالليل. يومك سعيد يا مدام لوروا!'}],
reading:{fr:'Karim et Lina cherchaient un appartement depuis deux mois. Hier, ils ont visité un studio meublé au rez-de-chaussée d’un vieil immeuble. Le propriétaire les a accueillis avec le sourire et il leur a montré toutes les pièces. Le loyer n’était pas cher et les meubles étaient presque neufs. Lina l’a trouvé parfait et Karim lui a dit oui tout de suite. Ils signeront le bail demain et ils emménageront le week-end prochain. Leur nouvelle voisine les attend déjà avec un gâteau !',ar:'كريم ولينا كانوا بيدوّروا على شقة من شهرين. امبارح زاروا استوديو مفروش في الدور الأرضي من عمارة قديمة. المالك استقبلهم بابتسامة ووراهم كل الأوض. الإيجار ما كانش غالي والعفش كان جديد تقريبًا. لينا لقته مثالي وكريم قاله أيوه على طول. هيمضوا العقد بكره وهيسكنوا الويك إند الجاي. جارتهم الجديدة مستنياهم خلاص بكيكة!'},
writing:{prompt:'اكتب فقرة عن سكنك أو سكن بتحلم بيه: العمارة، الجيران، الإيجار، والعفش. واستخدم ضميرين مفعول به على الأقل بدل تكرار الأسماء.',
model:'J’habite dans un petit studio au troisième étage d’un immeuble calme. Mon propriétaire est gentil et je lui paie le loyer le premier du mois. Ma voisine est très sympa : je la vois souvent sur le palier et nous nous parlons le matin. Le studio est meublé, mais je veux acheter quelques meubles nouveaux. Je les choisirai le mois prochain.'},
exercises:[
{q:'Tu connais la voisine ? — Oui, je ___ connais bien.',options:['la','l’','leur'],answer:0,why:'connaître quelqu’un COD مؤنث: je la connais.'},
{q:'Je téléphone au propriétaire ; je ___ téléphone demain.',options:['leur','lui','la'],answer:1,why:'téléphoner à quelqu’un يبقى lui.'},
{q:'« Le loyer » بيدفعه:',options:['صاحب الملك','المستأجر','البواب'],answer:1,why:'المستأجر بيدفع الإيجار لصاحب الملك.'},
{q:'Voici les meubles ; mets-___ dans le salon.',options:['les','leur','l’'],answer:0,why:'أمر مثبت والضمير بعد الفعل: mets-les.'},
{q:'Elle a vu le bail et elle ___ a signé hier.',options:['le','l’','leur'],answer:1,why:'signer quelque chose COD: elle l’a signé، والضمير قبل المساعد.'},
{q:'« Déménager » عكسها تقريبًا:',options:['emménager','signer','rester ici'],answer:0,why:'déménager يعزّل من مكان، emménager يسكن في مكان جديد.'},
{q:'Ne ___ appelle pas trop tard ! (le propriétaire)',options:['le','l’','leur'],answer:1,why:'appeler quelqu’un COD، وفي النفي الضمير قبل الفعل: ne l’appelle pas.'},
{q:'Ils parlent aux voisins ; ils ___ parlent souvent.',options:['leurs','leur','la'],answer:1,why:'parler à + جمع يبقى leur.'},
{q:'« Le palier » هو:',options:['جرس الباب','البسطة قدام باب الشقة','الدور الأرضي'],answer:1,why:'le palier هو البسطة قدام الباب.'},
{q:'Je vais ___ parler demain. (à toi)',options:['te','tu','toi'],answer:0,why:'الضمير قبل المصدر: je vais te parler.'},
{q:'Donne-___ le bail, s’il te plaît. (au locataire)',options:['leur','lui','la'],answer:1,why:'donner quelque chose à quelqu’un: donne-lui (COI).'},
{q:'« Un studio meublé » يعني:',options:['شقة كبيرة فاضية','استوديو مفروش','عمارة جديدة'],answer:1,why:'meublé يعني مفروش.'},
{type:'input',q:'كمّل بضمير واحد: « Tu vois Madame Leroy ? — Oui, je ___ vois sur le palier. »',accept:['la'],why:'voir quelqu’un مؤنث COD: je la vois.'},
{type:'input',q:'اكتب الأمر صح: « (Appeler) ___ ce soir ! » بمعنى كلّمني النهارده بالليل. اكتب الجملة كاملة.',accept:['appelle-moi ce soir','appelle-moi ce soir !','appelle-moi ce soir.'],why:'أمر مثبت: appelle-moi، الضمير بعد الفعل بشرطة وmoi بدل me.'},
{q:'اسمع واختر الكلمة اللي سمعتها:',options:['le loyer','le bail','le palier','le studio'],answer:0,why:'الكلمة اللي سمعتها هي le loyer (الإيجار).',audioBase:'loyer'}
]}
});

/* Stage330 grammar replacements: new level-appropriate topics replace repeated Révision units. */
window.MF_STAGE2['A2-7'].grammar={"title": "Les pronoms relatifs : qui, que, où", "titleAr": "ضمائر الوصل: qui وque وoù — «اللي» و«المكان اللي»", "when": "بيها بتوصل جملتين في جملة واحدة بدل ما تكرر الاسم: الفندق اللي قريب من البحر، التذكرة اللي حجزتها، المدينة اللي سافرنا لها. ودي صيغة هتستخدمها على طول وانت بتوصف رحلة أو فندق أو مكان زرته.", "form": "اسم + qui + فعل: l’hôtel qui est près de la plage (qui هي الفاعل). اسم + que/qu’ + فاعل + فعل: le billet que j’ai réservé (التذكرة مفعول، وأنا الفاعل). مكان أو وقت + où + جملة: la ville où nous dormons. اختبار سريع: اللي بعدها فعل على طول تبقى qui، واللي بعدها فاعل تبقى que، والمكان يبقى où. وخلي بالك: que قبل صوت متحرك بتبقى qu’، أما qui ما بتتختصرش أبدًا.", "examples": [{"t": "C’est l’hôtel qui se trouve près de la plage.", "ar": "ده الفندق اللي موجود قريب من الشاطئ."}, {"t": "Le billet que j’ai réservé en ligne est pour le train de huit heures.", "ar": "التذكرة اللي حجزتها أونلاين لقطر الساعة تمانية."}, {"t": "Marsa Matrouh est la ville où nous passons nos vacances chaque été.", "ar": "مرسى مطروح هي المدينة اللي بنقضي فيها إجازتنا كل صيف."}], "mistakes": [{"w": "L’hôtel que est près de la plage est cher.", "r": "L’hôtel qui est près de la plage est cher.", "why": "بعد ضمير الوصل جاي فعل est على طول، والفندق هو الفاعل، فبنقول qui مش que."}, {"w": "La valise qui j’ai préparée est très lourde.", "r": "La valise que j’ai préparée est très lourde.", "why": "أنا اللي جهزت الشنطة، فالشنطة مفعول وبعد ضمير الوصل فيه فاعل je، فبنقول que."}, {"w": "C’est la plage que nous nageons chaque matin.", "r": "C’est la plage où nous nageons chaque matin.", "why": "الشاطئ مكان بنعوم فيه، والمكان بياخد où. أما que فمحتاجة حاجة تكون مفعول للفعل."}], "quiz": [{"q": "Le guide ___ nous accompagne pendant le voyage parle arabe et français.", "o": ["que", "où", "qui", "qu’"], "a": 2, "why": "المرشد هو اللي بيصاحبنا، يعني هو الفاعل وبعده الفعل accompagne على طول، فبنقول qui."}, {"q": "La chambre ___ nous avons réservée donne sur la mer.", "o": ["qui", "où", "qu’", "que"], "a": 3, "why": "إحنا اللي حجزنا الأوضة، فهي مفعول وبعدها فاعل nous، فبنقول que. وqu’ بتيجي قبل صوت متحرك بس."}, {"q": "C’est le village ___ nous avons dormi pendant le voyage.", "o": ["que", "où", "qui", "qu’"], "a": 1, "why": "القرية مكان نمنا فيه، والمكان بياخد où."}]};
window.MF_STAGE2['A2-8'].grammar={"title": "Les pronoms y et en (introduction)", "titleAr": "الضميران y وen: «هناك» و«منه / عنها»", "when": "عشان ما تكررش مكان أو حاجة اتقالت خلاص: رايح على الموقع ده كل يوم؟ أيوه، بروح له كل يوم. عندك رسايل كتير؟ أيوه، عندي منها عشرين. هتسمعهم في كل كلام عن الموبايل والسوشيال ميديا والتطبيقات.", "form": "y بتحل محل à أو في مكان اتذكر: Tu vas sur ce site ? — Oui, j’y vais (رايح هناك). وen بتحل محل de + حاجة أو كمية: Tu parles de cette série ? — Oui, j’en parle (بتكلم عنها)، ولو فيه عدد بيضل موجود: J’en ai reçu vingt (استلمت منها عشرين). الضميرين بييجوا قبل الفعل على طول، وفي الماضي المركب قبل الفعل المساعد: j’en ai reçu. وخلي بالك: دول مش للأشخاص، الشخص بياخد lui أو leur.", "examples": [{"t": "Tu vas sur ce site de vidéos tous les jours ? — Oui, j’y vais tous les jours.", "ar": "إنت بتدخل على موقع الفيديوهات ده كل يوم؟ — أيوه، بدخل عليه كل يوم."}, {"t": "Tu as reçu beaucoup de messages ? — Oui, j’en ai reçu vingt ce matin.", "ar": "وصلك رسايل كتير؟ — أيوه، وصلني منها عشرين الصبح ده."}, {"t": "Elle parle de son nouveau téléphone ? — Oui, elle en parle tout le temps.", "ar": "هي بتتكلم عن موبايلها الجديد؟ — أيوه، بتتكلم عنه على طول."}], "mistakes": [{"w": "Je vais y tous les soirs pour regarder des vidéos.", "r": "J’y vais tous les soirs pour regarder des vidéos.", "why": "الضمير y بييجي قبل الفعل مش بعده زي العربي: j’y vais."}, {"w": "Tu veux des écouteurs ? — Oui, je veux en deux.", "r": "Tu veux des écouteurs ? — Oui, j’en veux deux.", "why": "en بتيجي قبل الفعل veux، والعدد deux بيضل موجود بعد الفعل."}, {"w": "J’en vais sur ce site tous les jours.", "r": "J’y vais tous les jours.", "why": "الكلام هنا عن مكان بنروح له، فبنستخدم y. أما en فبتاعة de، زي parler de حاجة أو كمية منها."}], "quiz": [{"q": "Tu vas sur ce site de vidéos ? — Oui, j’___ vais chaque soir.", "o": ["en", "y", "le", "les"], "a": 1, "why": "الموقع مكان بنروح له، فبنقول j’y vais يعني بروح هناك."}, {"q": "Tu as combien d’abonnés sur ta chaîne ? — J’___ ai cinq cents.", "o": ["y", "les", "en", "lui"], "a": 2, "why": "الكلام عن عدد من المتابعين، فبنقول j’en ai والعدد cinq cents بيضل موجود."}, {"q": "Elle parle de sa nouvelle application ? — Oui, elle ___ parle souvent.", "o": ["la", "y", "les", "en"], "a": 3, "why": "parler de + حاجة بيتحول ضميرها لـ en: elle en parle يعني بتتكلم عنها."}]};
window.MF_STAGE2['A2-9'].grammar={"title": "Les négations : ne… jamais, plus, rien, personne, que", "titleAr": "النفي: ne… jamais / plus / rien / personne / que — أبدًا، ما بقاش، ولا حاجة، ولا حد، بس", "when": "pas مش أداة النفي الوحيدة، وكل واحدة ليها معنى: عمرها ما بتمطر، ما بقاش فيه شجر، ما شفتش حاجة، ما شفتش حد، والمطر بينزل في الشتا بس. هتحتاجهم وانت بتتكلم عن الجو والبيئة وبتوصف اللي اتغير حوالينا.", "form": "ne + فعل + jamais (أبدًا) / plus (ما بقاش) / rien (ولا حاجة) / que (بس، ودي حصر مش نفي كامل): Il ne pleut qu’en hiver. وكلمة pas بتتشال لما تيجي أداة من دول. في الماضي المركب: rien بتيجي قبل اسم المفعول (je n’ai rien vu) وpersonne بتيجي بعده (je n’ai vu personne). ولو rien أو personne في أول الجملة كفاعل: Rien ne pousse ici / Personne ne vient.", "examples": [{"t": "Il ne pleut qu’en hiver dans cette ville, et il ne neige jamais.", "ar": "المطر بينزل في الشتا بس في المدينة دي، وعمرها ما بتتلج."}, {"t": "Il n’y a plus d’arbres dans ce quartier, et l’air est plus chaud.", "ar": "ما بقاش فيه شجر في الحي ده، والهوا بقى أسخن."}, {"t": "À cause de l’orage, nous n’avons rien vu et nous n’avons vu personne sur la plage.", "ar": "بسبب العاصفة، ما شفناش حاجة ولا شفنا حد على الشاطئ."}], "mistakes": [{"w": "Il ne pleut pas jamais dans le désert.", "r": "Il ne pleut jamais dans le désert.", "why": "pas بتتشال لما تيجي أداة نفي تانية زي jamais، ما بنجمعش الاتنين."}, {"w": "Je n’ai personne vu dans le parc ce matin.", "r": "Je n’ai vu personne dans le parc ce matin.", "why": "personne بتيجي بعد اسم المفعول vu، عكس rien اللي بتيجي قبله."}, {"w": "Dans le brouillard, je n’ai vu rien.", "r": "Dans le brouillard, je n’ai rien vu.", "why": "rien في الماضي المركب مكانها قبل اسم المفعول: je n’ai rien vu."}], "quiz": [{"q": "Dans le désert, il ne pleut presque ___.", "o": ["rien", "personne", "jamais", "que"], "a": 2, "why": "«تقريبًا أبدًا» تركيبها presque jamais، فالمطر تقريبًا عمره ما بينزل هناك."}, {"q": "À cause de l’orage, je n’ai vu ___ sur la plage.", "o": ["rien", "personne", "jamais", "plus"], "a": 1, "why": "الكلام عن ناس على الشاطئ، وpersonne بتيجي بعد اسم المفعول vu: je n’ai vu personne."}, {"q": "Nous ne buvons ___ de l’eau du robinet, jamais de soda.", "o": ["jamais", "rien", "personne", "que"], "a": 3, "why": "المعنى «بس مية حنفية»، والحصر بيبقى بـ ne… que."}]};
window.MF_STAGE2['A2-10'].grammar={"title": "La durée : depuis, pendant, il y a, dans, pour", "titleAr": "المدة والزمن: depuis وpendant وil y a وdans وpour", "when": "وانت بتتابع طرد أو بتستنى خدمة لازم تفرّق بين خمس حاجات: بدأت من امتى ولسه مكملة، قعدت قد إيه وخلصت، حصلت من قد إيه، هتحصل بعد قد إيه، ومخطط لها لمدة قد إيه. كل واحدة ليها كلمة، واللخبطة بينهم بتغير المعنى خالص.", "form": "depuis + نقطة بداية أو مدة، والفعل مضارع لو الحاجة لسه مكملة: J’attends ce colis depuis lundi. pendant + مدة كاملة: Le bureau est resté fermé pendant deux jours. il y a + مدة مع فعل في الماضي يعني «منذ»: J’ai envoyé la lettre il y a une semaine. dans + مدة يعني «بعد» في المستقبل: Le colis arrivera dans deux jours. pour + مدة مخطط لها: J’ai loué une boîte postale pour six mois.", "examples": [{"t": "J’attends ce colis depuis lundi, mais le facteur ne passe que le matin.", "ar": "أنا مستني الطرد ده من يوم الاتنين، بس ساعي البريد بيعدي الصبح بس."}, {"t": "J’ai envoyé le paquet il y a une semaine, et il est resté pendant trois jours au bureau de poste.", "ar": "بعت الطرد من أسبوع، وفضل تلات أيام في مكتب البريد."}, {"t": "Votre colis arrivera dans deux jours. Moi, j’ai loué une boîte postale pour six mois.", "ar": "الطرد بتاع حضرتك هيوصل بعد يومين. أما أنا فأجّرت صندوق بريد لمدة ست شهور."}], "mistakes": [{"w": "J’ai envoyé la lettre depuis une semaine.", "r": "J’ai envoyé la lettre il y a une semaine.", "why": "«بعتها من أسبوع» حدث خلص في نقطة في الماضي، فبنقول il y a. أما depuis فلحاجة بدأت ولسه مكملة."}, {"w": "Je travaille à la poste pendant 2020.", "r": "Je travaille à la poste depuis 2020.", "why": "2020 نقطة بداية مش مدة، والشغل لسه مكمل، فبنستخدم depuis مع المضارع."}, {"w": "Le colis arrivera pendant deux jours.", "r": "Le colis arrivera dans deux jours.", "why": "لو قصدك «هيوصل بعد يومين» فدي dans. أما pendant فبتقول المدة نفسها قعدت قد إيه."}], "quiz": [{"q": "Je suis à la poste ___ neuf heures et j’attends toujours mon tour.", "o": ["pendant", "il y a", "depuis", "dans"], "a": 2, "why": "الساعة تسعة نقطة بداية، ولسه مستني لحد دلوقتي، فبنقول depuis مع المضارع."}, {"q": "Le facteur est passé ___ une heure, tu l’as manqué.", "o": ["il y a", "pendant", "depuis", "pour"], "a": 0, "why": "ساعي البريد عدى وخلص من ساعة، يعني نقطة في الماضي: il y a une heure."}, {"q": "Votre colis arrivera ___ trois jours, vendredi matin.", "o": ["depuis", "pendant", "il y a", "dans"], "a": 3, "why": "الوصول بعد تلات أيام في المستقبل، فبنقول dans trois jours."}]};
window.MF_STAGE2['A2-11'].grammar={"title": "Les indéfinis : tout, chaque, quelques, plusieurs", "titleAr": "كلمات التعميم والكمية: tout وchaque وquelques وplusieurs — كل، كل واحد، كام، كذا", "when": "وانت بتتكلم عن فلوسك وحسابك في البنك: كل الفواتير، كل شهر، معايا كام يورو، وعندي كذا حساب. الأربع كلمات دول بيقولوا الكمية من غير رقم محدد، وكل واحدة ليها شكلها اللي ما ينفعش يتلخبط.", "form": "tout بيتفق مع الاسم: tout l’argent، toute la somme، tous les frais، toutes les factures. chaque بعدها اسم مفرد دايمًا والفعل مفرد: chaque mois، chaque client. quelques + جمع يعني كام أو بعض قليل: quelques euros. plusieurs + جمع يعني كذا أو عدة، وشكلها ما بيتغيرش مذكر ولا مؤنث: plusieurs comptes، plusieurs cartes.", "examples": [{"t": "Je paie toutes mes factures à la banque au début du mois.", "ar": "بدفع كل فواتيري في البنك أول الشهر."}, {"t": "Chaque mois, je mets un peu d’argent de côté.", "ar": "كل شهر بحط على جنب شوية فلوس."}, {"t": "J’ai quelques euros en liquide et plusieurs cartes dans mon portefeuille.", "ar": "معايا كام يورو كاش وكذا كارت في محفظتي."}], "mistakes": [{"w": "Chaque mois, je paie tous mes factures.", "r": "Chaque mois, je paie toutes mes factures.", "why": "factures جمع مؤنث، فبنقول toutes mes factures مش tous."}, {"w": "Chaque clients reçoit un message de la banque.", "r": "Chaque client reçoit un message de la banque.", "why": "chaque بييجي بعدها اسم مفرد دايمًا، والفعل كمان مفرد: chaque client reçoit."}, {"w": "Il me reste quelques euro en liquide.", "r": "Il me reste quelques euros en liquide.", "why": "quelques بييجي بعدها جمع دايمًا: quelques euros."}], "quiz": [{"q": "___ les frais de ce compte sont gratuits.", "o": ["Tout", "Tous", "Toute", "Chaque"], "a": 1, "why": "frais جمع مذكر، فبنقول tous les frais يعني كل المصاريف."}, {"q": "Je reçois mon salaire ___ mois, le premier du mois.", "o": ["chaques", "quelques", "tous", "chaque"], "a": 3, "why": "chaque + اسم مفرد: chaque mois يعني كل شهر. أما tous فمحتاجة les بعدها."}, {"q": "Elle a ___ comptes dans cette banque : un compte courant, un compte d’épargne et un compte pour son fils.", "o": ["chaque", "plusieurs", "toute", "quelque"], "a": 1, "why": "comptes جمع، وplusieurs مناسبة للجمع وشكلها ثابت ما بيتغيرش."}]};
window.MF_STAGE2['A2-12'].grammar={"title": "Être en train de, venir de, il faut + infinitif", "titleAr": "تراكيب مهمة: en train de وvenir de وil faut — بيعمل دلوقتي، لسه عامل، لازم", "when": "في كلامك عن السكن والجيران التلاتة دول ما بيستغناش عنهم: الجيران نايمين دلوقتي، إحنا لسه ناقلين الشقة، ولازم نقفل باب العمارة بالليل. كل تركيب فيهم بيقول توقيت أو واجب من غير ما تحتاج زمن جديد.", "form": "être مصرّف + en train de + مصدر يعني الحاجة بتحصل دلوقتي بالظبط: Ils sont en train de dormir. venir مصرّف + de + مصدر يعني لسه حاصل من شوية: Nous venons d’emménager. il faut + مصدر على طول من غير de يعني لازم عمومًا: Il faut fermer la porte. وخلي بالك: de قبل صوت متحرك بتبقى d’، زي en train d’ouvrir وvenir d’arriver.", "examples": [{"t": "Chut ! Les voisins sont en train de dormir, il est minuit.", "ar": "هشش! الجيران نايمين دلوقتي، الساعة اتناشر بالليل."}, {"t": "Nous venons d’emménager dans cet appartement, nous ne connaissons pas encore les voisins.", "ar": "إحنا لسه ناقلين الشقة دي، ولسه ما نعرفش الجيران."}, {"t": "Il faut fermer la porte de l’immeuble le soir.", "ar": "لازم نقفل باب العمارة بالليل."}], "mistakes": [{"w": "Les voisins sont en train faire du bruit.", "r": "Les voisins sont en train de faire du bruit.", "why": "التركيب كامل en train de، ما ينفعش نشيل de قبل المصدر."}, {"w": "Nous venons emménager dans l’immeuble.", "r": "Nous venons d’emménager dans l’immeuble.", "why": "venir de + مصدر يعني لسه حاصل، وde قبل صوت متحرك بتبقى d’."}, {"w": "Il faut de respecter les voisins.", "r": "Il faut respecter les voisins.", "why": "بعد il faut المصدر بييجي على طول من غير de، عكس en train de وvenir de."}], "quiz": [{"q": "Attends une minute, je suis en train ___ ouvrir la porte.", "o": ["à", "pour", "sans", "d’"], "a": 3, "why": "en train de + مصدر، وde قبل ouvrir اللي بتبدأ بصوت متحرك بتبقى d’."}, {"q": "Les nouveaux voisins viennent ___ arriver, dis-leur bonjour !", "o": ["à", "en", "de", "pour"], "a": 2, "why": "venir de + مصدر يعني لسه واصلين من شوية: ils viennent d’arriver."}, {"q": "___ respecter le silence après vingt-deux heures dans l’immeuble.", "o": ["Il y a", "C’est", "Il est", "Il faut"], "a": 3, "why": "«لازم نحترم الهدوء» تركيبها il faut + مصدر على طول."}]};

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-6']||(window.MF_STAGE2['A1-6']={})).objective="في نهاية الوحدة هتقدر تقول الأرقام والأسعار وتسأل عن تمن الحاجة، وتطلب كمية مش محددة بأدوات التبعيض du وde la وdes صح.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-7']||(window.MF_STAGE2['A1-7']={})).objective="في نهاية الوحدة هتقدر تتكلم عن يومك وحاجاتك وحاجات غيرك بصفات الملكية mon وton وson وnotre وvotre وleur صح.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-8']||(window.MF_STAGE2['A1-8']={})).objective="في نهاية الوحدة هتقدر توصف الناس والحاجات وتشاور عليهم بصفات الإشارة ce وcette وces صح.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-9']||(window.MF_STAGE2['A1-9']={})).objective="في نهاية الوحدة هتقدر توصف الألوان والأشكال، وتستخدم أفعال aller وfaire وvenir في المضارع عشان تقول رايح فين وجاي منين وبتعمل إيه.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-10']||(window.MF_STAGE2['A1-10']={})).objective="في نهاية الوحدة هتقدر تتسوق للهدوم وتسأل عن المقاس والسعر، وتقول خططك القريبة بالمستقبل القريب aller + مصدر.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-11']||(window.MF_STAGE2['A1-11']={})).objective="في نهاية الوحدة هتقدر توصف بيتك وأثاثه، وتتكلم عن روتينك اليومي بالأفعال الانعكاسية زي se lever وse coucher صح.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A1-12']||(window.MF_STAGE2['A1-12']={})).objective="في نهاية الوحدة هتقدر توصف حيّك وتسأل عن عنوان، وتدي وتفهم اتجاهات بسيطة بصيغة الأمر زي allez tout droit وtournez à gauche.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A2-7']||(window.MF_STAGE2['A2-7']={})).objective="في نهاية الوحدة هتقدر تحكي عن أجازة ورحلة، وتربط جملك بضمائر الوصل qui وque وoù من غير ما تكرر الاسم.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A2-8']||(window.MF_STAGE2['A2-8']={})).objective="في نهاية الوحدة هتقدر تتكلم عن الإعلام والتكنولوجيا، وتختصر كلامك بالضميرين y وen بدل تكرار المكان أو الكمية.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A2-9']||(window.MF_STAGE2['A2-9']={})).objective="في نهاية الوحدة هتقدر تتكلم عن البيئة والطقس، وتنفي بدقة بـne… jamais وne… plus وne… rien وne… personne وne… que.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A2-10']||(window.MF_STAGE2['A2-10']={})).objective="في نهاية الوحدة هتقدر تخلّص خدمات البريد، وتعبّر عن المدة والزمن بـdepuis وpendant وil y a وdans وpour صح.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A2-11']||(window.MF_STAGE2['A2-11']={})).objective="في نهاية الوحدة هتقدر تتكلم عن البنك والفلوس، وتستخدم كلمات التعميم والكمية tout وchaque وquelques وplusieurs صح.";

/* Stage446: objective matches the unit's current grammar. */
(window.MF_STAGE2['A2-12']||(window.MF_STAGE2['A2-12']={})).objective="في نهاية الوحدة هتقدر تتكلم عن الجيران والسكن، وتستخدم تراكيب en train de وvenir de وil faut عشان تقول بتعمل إيه دلوقتي ولسه عامل إيه ولازم تعمل إيه.";
