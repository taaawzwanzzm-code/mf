/* MF Stage 419: NEW original Egyptian-curricula enrichment, keyed by the
   same 12 grade ids as data/curricula418.js. Every dialogue, question and
   writing prompt below was written for MF around the themes and grammar of
   that grade's units, with a different theme from stage 418 for the same
   grade — honest original training material, nothing copied from a textbook.
   Schema per grade:
   {
     titleAr, focusAr,
     listening: { titleAr, instructionAr,
                  dialogue: [[speaker, fr, ar], ...],
                  questions: [{ qFr, options, answer, explainAr }] },
     writing:   { titleAr, promptFr, promptAr, words: [min, max],
                  pointsAr: [...], startersFr: [...] },
     exam:      [{ skillAr, qFr, options, answer, explainAr }]  // 6 items
   }
   `answer` is the 0-based index of the correct entry in `options`. */
window.MF_CURRICULA419 = {

p4: {
  titleAr: "الصف الرابع الابتدائي لغات",
  focusAr: "التحية والتعارف، أدوات الفصل، العائلة، الألوان والأرقام",
  listening: {
    titleAr: "عيد ميلاد في الحديقة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Maman", "Joyeux anniversaire, Sami ! Tu as quel âge aujourd'hui ?", "عيد ميلاد سعيد يا سامي! كم عمرك اليوم؟"],
      ["Sami", "J'ai dix ans, maman. Regarde les ballons !", "عمري عشر سنوات يا أمي. انظري إلى البالونات!"],
      ["Maman", "Ils sont beaux : trois ballons verts et deux ballons jaunes.", "إنها جميلة: ثلاث بالونات خضراء وبالونتان صفراوان."],
      ["Sami", "Ma sœur Nour a un gâteau au chocolat.", "أختي نور معها كعكة بالشوكولاتة."],
      ["Nour", "Et voici ton cadeau : un petit chat en peluche gris.", "وهذه هديتك: قطة صغيرة رمادية من القماش المحشو."],
      ["Sami", "Merci, Nour ! Je suis très content.", "شكرًا يا نور! أنا سعيد جدًا."]
    ],
    questions: [
      { qFr: "Quel âge a Sami aujourd'hui ?",
        options: ["Neuf ans", "Dix ans", "Onze ans"], answer: 1,
        explainAr: "قال: J'ai dix ans، أي عمره عشر سنوات، ونستخدم avoir مع العمر." },
      { qFr: "Combien de ballons verts y a-t-il ?",
        options: ["Deux", "Cinq", "Trois"], answer: 2,
        explainAr: "قالت الأم: trois ballons verts، أي ثلاث بالونات خضراء." },
      { qFr: "Quel est le cadeau de Nour ?",
        options: ["Un petit chat en peluche", "Un gâteau au chocolat", "Un ballon jaune"], answer: 0,
        explainAr: "قالت نور: voici ton cadeau : un petit chat en peluche gris، أي هديتك قطة صغيرة محشوة." }
    ]
  },
  writing: {
    titleAr: "حيواني المفضل",
    promptFr: "Présente ton animal préféré : son nom, sa couleur, sa taille et ce que tu fais avec lui.",
    promptAr: "قدّم حيوانك المفضل: اسمه ولونه وحجمه وما تفعله معه.",
    words: [30, 45],
    pointsAr: ["اسم الحيوان بـ c'est", "لونه وحجمه بصفة بعد الاسم", "فرد من العائلة يحبه أيضًا", "جملة أخيرة عن شعورك"],
    startersFr: ["Mon animal préféré, c'est…", "Il est petit et…", "Ma sœur aime aussi…", "Je suis content avec lui. / Je suis contente avec lui."]
  },
  exam: [
    { skillAr: "قواعد: avoir والعمر", qFr: "— Tu as quel âge ? — J'___ neuf ans.",
      options: ["suis", "ai", "es"], answer: 1,
      explainAr: "العمر يُقال بـ avoir: j'ai neuf ans، لا بـ être." },
    { skillAr: "قواعد: être", qFr: "Nous ___ dans le jardin.",
      options: ["sommes", "êtes", "sont"], answer: 0,
      explainAr: "مع nous نقول nous sommes، ومع vous نقول vous êtes." },
    { skillAr: "قواعد: اتفاق اللون", qFr: "Voici une fleur ___.",
      options: ["blanc", "blancs", "blanche"], answer: 2,
      explainAr: "fleur مؤنثة مفردة، فاللون يصبح blanche بصيغة المؤنث." },
    { skillAr: "مفردات: الأرقام", qFr: "Cinq et cinq font ___.",
      options: ["neuf", "dix", "onze"], answer: 1,
      explainAr: "خمسة زائد خمسة يساوي عشرة، وعشرة بالفرنسية dix." },
    { skillAr: "قواعد: un / une", qFr: "J'ai ___ chien noir.",
      options: ["une", "des", "un"], answer: 2,
      explainAr: "chien مذكر مفرد، فيأخذ un؛ وune للمؤنث وdes للجمع." },
    { skillAr: "موقف: التهنئة", qFr: "C'est l'anniversaire de ton ami. Tu lui dis :",
      options: ["Joyeux anniversaire !", "Bonne nuit !", "À demain !"], answer: 0,
      explainAr: "تهنئة عيد الميلاد هي Joyeux anniversaire ! أي «عيد ميلاد سعيد!»." }
  ]
},

p5: {
  titleAr: "الصف الخامس الابتدائي لغات",
  focusAr: "المدرسة والمواد، الجسم والصحة، الأكل والشرب، الرياضة والهوايات",
  listening: {
    titleAr: "نادي الرسم بعد المدرسة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Youssef", "Salut, Mariam ! Tu vas où après l'école ?", "مرحبًا يا مريم! إلى أين تذهبين بعد المدرسة؟"],
      ["Mariam", "Je vais au club de dessin. J'adore les arts plastiques.", "أذهب إلى نادي الرسم. أعشق التربية الفنية."],
      ["Youssef", "Moi, je préfère le sport. Je fais de la natation le lundi.", "أنا أفضّل الرياضة. أمارس السباحة يوم الاثنين."],
      ["Mariam", "Tu n'aimes pas dessiner ?", "ألا تحب الرسم؟"],
      ["Youssef", "Si, mais je dessine mal. Je préfère nager et courir.", "بلى، لكني أرسم بشكل سيئ. أفضّل السباحة والجري."],
      ["Mariam", "Alors, bon sport ! Moi, je dessine un cheval aujourd'hui.", "إذن رياضة سعيدة! أنا أرسم حصانًا اليوم."]
    ],
    questions: [
      { qFr: "Où va Mariam après l'école ?",
        options: ["À la piscine", "Au club de dessin", "Au marché"], answer: 1,
        explainAr: "قالت: Je vais au club de dessin، أي تذهب إلى نادي الرسم." },
      { qFr: "Quel sport fait Youssef le lundi ?",
        options: ["La natation", "Le football", "Le dessin"], answer: 0,
        explainAr: "قال: Je fais de la natation le lundi، أي يمارس السباحة يوم الاثنين." },
      { qFr: "Que dessine Mariam aujourd'hui ?",
        options: ["Un chat", "Une maison", "Un cheval"], answer: 2,
        explainAr: "قالت في النهاية: je dessine un cheval aujourd'hui، أي ترسم حصانًا اليوم." }
    ]
  },
  writing: {
    titleAr: "هوايتي بعد المدرسة",
    promptFr: "Écris un petit texte sur ton loisir après l'école : ce que tu aimes, le jour, et avec qui tu le pratiques.",
    promptAr: "اكتب نصًا صغيرًا عن هوايتك بعد المدرسة: ما تحبه، واليوم، ومع من تمارسها.",
    words: [40, 55],
    pointsAr: ["الهواية بـ j'aime / je préfère", "اليوم من أيام الأسبوع", "رياضة بـ faire de أو jouer à", "مع من تمارسها"],
    startersFr: ["Après l'école, j'aime…", "Le mercredi, je fais…", "Je joue avec…", "Je suis fatigué(e), mais content(e)."]
  },
  exam: [
    { skillAr: "قواعد: النفي", qFr: "Je ___ aime ___ les épinards.",
      options: ["ne … pas", "ne … jamais de", "pas … ne"], answer: 0,
      explainAr: "النفي الأساسي ne … pas يحيط بالفعل: je n'aime pas." },
    { skillAr: "قواعد: faire de", qFr: "Elle fait ___ gymnastique.",
      options: ["du", "de la", "au"], answer: 1,
      explainAr: "gymnastique مؤنثة، ومع faire de تصبح de la gymnastique." },
    { skillAr: "قواعد: الجمع", qFr: "J'ai deux ___ dans mon sac.",
      options: ["livre", "livres", "livress"], answer: 1,
      explainAr: "بعد deux يأتي الاسم جمعًا: deux livres بإضافة s." },
    { skillAr: "مفردات: المواد", qFr: "En cours de ___, on apprend les nombres.",
      options: ["musique", "histoire", "maths"], answer: 2,
      explainAr: "الأعداد تُدرَس في الرياضيات: les maths." },
    { skillAr: "قواعد: aller à", qFr: "Nous allons ___ piscine.",
      options: ["à la", "au", "aux"], answer: 0,
      explainAr: "piscine مؤنثة مفردة، فتندمج à + la وتبقى à la." },
    { skillAr: "موقف: السؤال عن الذوق", qFr: "Tu veux connaître le sport préféré de ton ami. Tu demandes :",
      options: ["Où est ton sac ?", "Quel est ton sport préféré ?", "Comment tu t'appelles ?"], answer: 1,
      explainAr: "السؤال عن الرياضة المفضلة: Quel est ton sport préféré ?" }
  ]
},

p6: {
  titleAr: "الصف السادس الابتدائي لغات",
  focusAr: "البيت والحي، اليوم والساعة، الطقس والفصول، السفر والمواصلات",
  listening: {
    titleAr: "دعوة إلى بيت الجدة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Grand-mère", "Allô, Karim ! Tu viens chez moi vendredi ?", "ألو يا كريم! هل تأتي إلى بيتي يوم الجمعة؟"],
      ["Karim", "Oui, grand-mère. À quelle heure ?", "نعم يا جدتي. في أي ساعة؟"],
      ["Grand-mère", "À quatre heures. Il va faire beau et chaud.", "في الساعة الرابعة. سيكون الجو جميلًا وحارًا."],
      ["Karim", "Je viens à pied. Ta maison est à côté de la boulangerie.", "سآتي ماشيًا. بيتك بجوار المخبز."],
      ["Grand-mère", "Parfait. Je prépare un jus d'orange pour toi.", "ممتاز. سأحضّر لك عصير برتقال."],
      ["Karim", "Merci ! À vendredi, grand-mère.", "شكرًا! إلى يوم الجمعة يا جدتي."]
    ],
    questions: [
      { qFr: "Quand Karim va-t-il chez sa grand-mère ?",
        options: ["Samedi matin", "Vendredi à quatre heures", "Dimanche soir"], answer: 1,
        explainAr: "الدعوة ليوم الجمعة في الساعة الرابعة: vendredi à quatre heures." },
      { qFr: "Quel temps va-t-il faire ?",
        options: ["Il va pleuvoir", "Il va faire froid", "Il va faire beau et chaud"], answer: 2,
        explainAr: "قالت الجدة: Il va faire beau et chaud، أي سيكون الجو جميلًا وحارًا." },
      { qFr: "Où est la maison de la grand-mère ?",
        options: ["À côté de la boulangerie", "Devant l'école", "Loin du marché"], answer: 0,
        explainAr: "قال كريم: Ta maison est à côté de la boulangerie، أي بيتك بجوار المخبز." }
    ]
  },
  writing: {
    titleAr: "بيتي وحيّي في الربيع",
    promptFr: "Décris ta maison et ton quartier au printemps : les pièces, les lieux près de chez toi et le temps qu'il fait.",
    promptAr: "صِف بيتك وحيّك في الربيع: الغرف والأماكن القريبة من بيتك وحالة الطقس.",
    words: [50, 70],
    pointsAr: ["غرفتان بـ il y a", "مكان قريب بـ à côté de / devant", "الطقس في الربيع بـ il fait", "نشاط تفعله في الحي"],
    startersFr: ["Ma maison est…", "Il y a une cuisine et…", "À côté de chez moi, il y a…", "Au printemps, il fait…"]
  },
  exam: [
    { skillAr: "قواعد: il y a", qFr: "Dans ma rue, ___ une pharmacie.",
      options: ["il y a", "il est", "c'est de"], answer: 0,
      explainAr: "للوجود نقول il y a، أي «يوجد»." },
    { skillAr: "قواعد: الساعة", qFr: "Le cours commence à ___. (8 h 30)",
      options: ["huit heures et quart", "huit heures moins quart", "huit heures et demie"], answer: 2,
      explainAr: "8:30 تُقال huit heures et demie، أي الثامنة والنصف." },
    { skillAr: "قواعد: المستقبل القريب", qFr: "Demain, nous ___ visiter le musée.",
      options: ["allez", "vont", "allons"], answer: 2,
      explainAr: "المستقبل القريب = aller في الحاضر + مصدر: nous allons visiter." },
    { skillAr: "مفردات: الطقس", qFr: "En hiver, il fait ___ et il pleut souvent.",
      options: ["chaud", "froid", "beau"], answer: 1,
      explainAr: "في الشتاء الجو بارد: il fait froid." },
    { skillAr: "قواعد: حروف الجر المكانية", qFr: "Le chat est ___ la table. (تحت)",
      options: ["sur", "sous", "chez"], answer: 1,
      explainAr: "«تحت» بالفرنسية sous، وsur تعني «فوق/على»." },
    { skillAr: "موقف: وسيلة المواصلات", qFr: "— Comment tu vas à l'école ? — Je vais ___ bus.",
      options: ["en", "à la", "chez"], answer: 0,
      explainAr: "مع وسائل النقل المغلقة نقول en bus / en train / en voiture." }
  ]
},

m1: {
  titleAr: "الصف الأول الإعدادي لغات",
  focusAr: "الهوية والجنسية، المدرسة الإعدادية، الأذواق والهوايات، وصف الأشخاص، العائلة والبيت، السوق والمائدة",
  listening: {
    titleAr: "صديق جديد في نادي القراءة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Salma", "Bonjour ! Tu es nouveau au club de lecture ?", "مرحبًا! هل أنت جديد في نادي القراءة؟"],
      ["Adam", "Oui, je m'appelle Adam. Je suis marocain et j'habite au Caire.", "نعم، اسمي آدم. أنا مغربي وأسكن في القاهرة."],
      ["Salma", "Moi, je suis égyptienne. Tu aimes quels livres ?", "أنا مصرية. أي كتب تحب؟"],
      ["Adam", "J'adore les histoires d'aventure, mais je déteste les livres tristes.", "أعشق قصص المغامرات، لكني أكره الكتب الحزينة."],
      ["Salma", "Mon frère aîné, grand et drôle, lit aussi des aventures.", "أخي الأكبر، الطويل والمرح، يقرأ أيضًا المغامرات."],
      ["Adam", "Super ! On peut lire ensemble samedi prochain.", "رائع! يمكننا أن نقرأ معًا يوم السبت القادم."]
    ],
    questions: [
      { qFr: "Quelle est la nationalité d'Adam ?",
        options: ["Égyptienne", "Marocaine", "Française"], answer: 1,
        explainAr: "قال: Je suis marocain، أي هو مغربي، والجنسية في السؤال بصيغة المؤنث لأنها nationalité." },
      { qFr: "Quels livres Adam déteste-t-il ?",
        options: ["Les livres tristes", "Les histoires d'aventure", "Les livres de sport"], answer: 0,
        explainAr: "قال: je déteste les livres tristes، أي يكره الكتب الحزينة." },
      { qFr: "Comment est le frère de Salma ?",
        options: ["Petit et timide", "Grand et drôle", "Jeune et triste"], answer: 1,
        explainAr: "وصفته: grand et drôle، أي طويل ومرح." }
    ]
  },
  writing: {
    titleAr: "صديقي المفضل",
    promptFr: "Présente ton meilleur ami ou ta meilleure amie : son âge, sa description, ses goûts et une activité que vous faites ensemble.",
    promptAr: "قدّم صديقك المفضل أو صديقتك المفضلة: العمر والوصف والأذواق ونشاط تفعلانه معًا.",
    words: [60, 80],
    pointsAr: ["الاسم والعمر والجنسية أو المدينة", "وصف جسدي وشخصي بصفتين", "ذوق بـ il/elle aime وآخر بـ il/elle déteste", "نشاط مشترك"],
    startersFr: ["Mon meilleur ami s'appelle… / Ma meilleure amie s'appelle…", "Il est grand et… / Elle est grande et…", "Il aime…, mais il déteste…", "Ensemble, nous…"]
  },
  exam: [
    { skillAr: "قواعد: الجنسية المؤنثة", qFr: "Fatma est ___. Elle habite à Alexandrie.",
      options: ["égyptien", "égyptienne", "égyptiens"], answer: 1,
      explainAr: "مع المؤنث تُضاف ne: égyptien تصبح égyptienne." },
    { skillAr: "قواعد: مكان الصفة", qFr: "C'est une ___ maison.",
      options: ["grande", "grandes", "grand"], answer: 0,
      explainAr: "grand من الصفات التي تأتي قبل الاسم، وتتفق مع maison المؤنثة: grande." },
    { skillAr: "قواعد: aimer + مصدر", qFr: "Ils aiment ___ au parc le vendredi.",
      options: ["jouent", "jouer", "joue"], answer: 1,
      explainAr: "بعد aimer يأتي الفعل في المصدر: aimer jouer." },
    { skillAr: "قواعد: الملكية", qFr: "Voici ___ parents : mon père et ma mère.",
      options: ["mes", "mon", "ma"], answer: 0,
      explainAr: "parents جمع، فأداة الملكية mes." },
    { skillAr: "مفردات: المائدة", qFr: "Pour manger la soupe, j'utilise une ___.",
      options: ["fourchette", "cuillère", "assiette"], answer: 1,
      explainAr: "الحساء يُؤكل بالملعقة: une cuillère." },
    { skillAr: "موقف: السؤال عن السكن", qFr: "Tu veux savoir où habite ton nouvel ami. Tu demandes :",
      options: ["Tu habites où ?", "Tu as quel âge ?", "Tu aimes quoi ?"], answer: 0,
      explainAr: "السؤال عن مكان السكن: Tu habites où ?" }
  ]
},

m2: {
  titleAr: "الصف الثاني الإعدادي لغات",
  focusAr: "رحلة نهاية الأسبوع بالماضي، التسوق والأسعار، المقصف وطلب الطعام، نشرة طقس الغد بالمستقبل",
  listening: {
    titleAr: "تذاكر المتحف",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Hana", "Bonjour, monsieur. Deux billets pour le musée, s'il vous plaît.", "صباح الخير يا سيدي. تذكرتان للمتحف من فضلك."],
      ["L'employé", "Bonjour. Ça fait cent livres pour les deux billets.", "صباح الخير. الثمن مئة جنيه للتذكرتين."],
      ["Hana", "Hier, nous avons visité les pyramides avec l'école.", "أمس زرنا الأهرامات مع المدرسة."],
      ["L'employé", "Aujourd'hui, le musée ferme à cinq heures.", "اليوم يُغلق المتحف في الساعة الخامسة."],
      ["Hana", "D'accord. Demain, il fera beau, nous irons au parc.", "حسنًا. غدًا سيكون الجو جميلًا، وسنذهب إلى الحديقة."],
      ["L'employé", "Bonne visite, et à demain peut-être !", "زيارة سعيدة، وربما إلى الغد!"]
    ],
    questions: [
      { qFr: "Combien coûtent les deux billets ?",
        options: ["Cinquante livres", "Cent livres", "Cinq livres"], answer: 1,
        explainAr: "قال الموظف: Ça fait cent livres، أي الثمن مئة جنيه." },
      { qFr: "Qu'a fait Hana hier ?",
        options: ["Elle a visité les pyramides", "Elle est allée au parc", "Elle a acheté des billets"], answer: 0,
        explainAr: "قالت: Hier, nous avons visité les pyramides، أي زاروا الأهرامات أمس بالماضي المركب." },
      { qFr: "Que fera Hana demain s'il fait beau ?",
        options: ["Elle fermera le musée", "Elle visitera les pyramides", "Elle ira au parc"], answer: 2,
        explainAr: "قالت: Demain, il fera beau, nous irons au parc، أي سيذهبون إلى الحديقة بالمستقبل البسيط." }
    ]
  },
  writing: {
    titleAr: "يوم في المتحف وخطتي غدًا",
    promptFr: "Raconte une visite que tu as faite le week-end dernier, puis dis ce que tu feras demain selon la météo.",
    promptAr: "احكِ عن زيارة قمت بها في نهاية الأسبوع الماضي، ثم قل ما ستفعله غدًا بحسب الطقس.",
    words: [70, 90],
    pointsAr: ["زيارة بالماضي المركب مع avoir أو être", "سعر أو تذكرة بـ ça fait", "طقس الغد بالمستقبل il fera", "خطة الغد بفعل مستقبل آخر"],
    startersFr: ["Samedi dernier, je suis allé(e)…", "Nous avons visité…", "Le billet coûtait…", "Demain, il fera…, alors je…"]
  },
  exam: [
    { skillAr: "قواعد: الماضي المركب مع être", qFr: "Hier, elle ___ allée au marché.",
      options: ["a", "est", "es"], answer: 1,
      explainAr: "aller يُصرَّف في الماضي المركب مع être: elle est allée." },
    { skillAr: "قواعد: اتفاق اسم المفعول", qFr: "Nous sommes ___ à la maison à midi. (rentrer, groupe mixte)",
      options: ["rentré", "rentrée", "rentrés"], answer: 2,
      explainAr: "مع être يتفق اسم المفعول مع الفاعل، وnous جمع: rentrés." },
    { skillAr: "مفردات: الأسعار", qFr: "— ___ coûte ce cahier ? — Vingt livres.",
      options: ["Combien", "Comment", "Quand"], answer: 0,
      explainAr: "السؤال عن الثمن يبدأ بـ combien: Combien coûte… ?" },
    { skillAr: "قواعد: المستقبل البسيط", qFr: "Demain, tu ___ tes devoirs avant le match.",
      options: ["finis", "finiras", "finissais"], answer: 1,
      explainAr: "مع demain نستخدم المستقبل: tu finiras." },
    { skillAr: "قواعد: طلب الطعام", qFr: "Au restaurant : « Je voudrais ___ eau, s'il vous plaît. »",
      options: ["de l'", "du", "des"], answer: 0,
      explainAr: "eau مؤنثة تبدأ بحرف متحرك، فأداة التجزئة de l'." },
    { skillAr: "موقف: نشرة الطقس", qFr: "La météo annonce : « Demain, il y aura des nuages et de la pluie. » Il faut prendre :",
      options: ["des lunettes de soleil", "un parapluie", "un maillot de bain"], answer: 1,
      explainAr: "مع المطر نحتاج مظلة: un parapluie." }
  ]
},

m3: {
  titleAr: "الصف الثالث الإعدادي لغات",
  focusAr: "الرياضة والمنافسة، الثقافة والفنون والمقارنة، حكاية الماضي، خطط المستقبل",
  listening: {
    titleAr: "معرض فني في المدرسة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Rana", "Regarde ce tableau, Tarek. Il est plus coloré que l'autre.", "انظر إلى هذه اللوحة يا طارق. إنها أكثر ألوانًا من الأخرى."],
      ["Tarek", "Oui, mais l'autre est le plus célèbre de l'exposition.", "نعم، لكن الأخرى هي الأشهر في المعرض."],
      ["Rana", "Quand j'étais petite, je dessinais tous les jours.", "عندما كنت صغيرة، كنت أرسم كل يوم."],
      ["Tarek", "Moi, hier, j'ai gagné un concours de photographie.", "أنا أمس فزت في مسابقة تصوير."],
      ["Rana", "Félicitations ! L'année prochaine, je participerai à un concours de dessin.", "مبروك! في العام القادم سأشارك في مسابقة رسم."],
      ["Tarek", "Et je prendrai des photos de ton tableau gagnant !", "وسألتقط صورًا للوحتك الفائزة!"]
    ],
    questions: [
      { qFr: "Comment Rana trouve-t-elle le premier tableau ?",
        options: ["Plus coloré que l'autre", "Moins beau que l'autre", "Le plus célèbre"], answer: 0,
        explainAr: "قالت: Il est plus coloré que l'autre، وهي مقارنة بـ plus … que." },
      { qFr: "Que faisait Rana quand elle était petite ?",
        options: ["Elle gagnait des concours", "Elle dessinait tous les jours", "Elle prenait des photos"], answer: 1,
        explainAr: "قالت بالماضي الناقص: je dessinais tous les jours، أي كانت ترسم كل يوم كعادة." },
      { qFr: "Que fera Rana l'année prochaine ?",
        options: ["Elle fermera l'exposition", "Elle photographiera un tableau", "Elle participera à un concours de dessin"], answer: 2,
        explainAr: "قالت بالمستقبل: je participerai à un concours de dessin." }
    ]
  },
  writing: {
    titleAr: "عمل فني أعجبني ومشروعي",
    promptFr: "Présente une œuvre d'art, un film ou un livre que tu aimes, compare-la à une autre, puis parle de ton projet culturel pour l'avenir.",
    promptAr: "قدّم عملًا فنيًا أو فيلمًا أو كتابًا تحبه، وقارنه بآخر، ثم تحدث عن مشروعك الثقافي للمستقبل.",
    words: [80, 100],
    pointsAr: ["تقديم العمل وسبب الإعجاب", "مقارنة بـ plus / moins … que", "ذكرى بالماضي الناقص أو المركب", "مشروع مستقبلي بالمستقبل البسيط"],
    startersFr: ["J'aime beaucoup… parce que…", "Il est plus… que… / Elle est plus… que…", "Quand j'étais petit(e), je…", "Plus tard, je voudrais…"]
  },
  exam: [
    { skillAr: "قواعد: المقارنة", qFr: "Ce film est ___ intéressant ___ l'autre.",
      options: ["plus … que", "plus … de", "très … que"], answer: 0,
      explainAr: "المقارنة تُبنى بـ plus + صفة + que." },
    { skillAr: "قواعد: التفضيل", qFr: "C'est ___ meilleur joueur de l'équipe.",
      options: ["la", "le", "les"], answer: 1,
      explainAr: "joueur مذكر مفرد، فالتفضيل le meilleur." },
    { skillAr: "قواعد: الماضي الناقص والمركب", qFr: "Pendant que je ___ , le téléphone a sonné.",
      options: ["lisais", "ai lu hier", "lirai"], answer: 0,
      explainAr: "الحدث المستمر في الخلفية بالماضي الناقص lisais، والمقاطع بالماضي المركب a sonné." },
    { skillAr: "قواعد: ضمير الوصل qui", qFr: "L'artiste ___ a peint ce tableau est égyptien.",
      options: ["que", "qui", "où"], answer: 1,
      explainAr: "qui تحل محل الفاعل قبل الفعل a peint." },
    { skillAr: "مفردات: المنافسة", qFr: "Notre équipe a ___ le match deux à un.",
      options: ["perdu", "gagné", "regardé"], answer: 1,
      explainAr: "الفوز بالمباراة: gagner le match." },
    { skillAr: "موقف: إبداء الرأي", qFr: "Tu donnes ton avis sur un livre. Tu dis :",
      options: ["À mon avis, ce livre est passionnant.", "Combien coûte ce livre ?", "Où est la bibliothèque ?"], answer: 0,
      explainAr: "إبداء الرأي يبدأ بـ À mon avis، أي «في رأيي»." }
  ]
},

s1: {
  titleAr: "الصف الأول الثانوي عام وبكالوريا",
  focusAr: "الفصل والزملاء، الفنانون والماضي الناقص، القرّاء وضمائر المفعول، الرياضيون والعادات الصحية، السفر، الصحة والبيئة",
  listening: {
    titleAr: "تنظيف الشاطئ مع الزملاء",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Nadia", "Samedi, notre classe nettoiera la plage. Tu viens avec nous, Khaled ?", "يوم السبت سينظّف فصلنا الشاطئ. هل تأتي معنا يا خالد؟"],
      ["Khaled", "Bien sûr. Quand j'étais enfant, je nageais ici chaque été.", "بالتأكيد. عندما كنت طفلًا، كنت أسبح هنا كل صيف."],
      ["Nadia", "Les sacs en plastique sont dangereux pour les tortues. Il faut les ramasser.", "الأكياس البلاستيكية خطيرة على السلاحف. يجب جمعها."],
      ["Khaled", "Je les ramasserai avec des gants, et je boirai beaucoup d'eau.", "سأجمعها بقفازين، وسأشرب ماءً كثيرًا."],
      ["Nadia", "Après l'effort, on mangera des fruits. C'est bon pour la santé.", "بعد الجهد سنأكل الفاكهة. هذا مفيد للصحة."],
      ["Khaled", "Parfait : une plage propre et un corps en forme !", "ممتاز: شاطئ نظيف وجسم رشيق!"]
    ],
    questions: [
      { qFr: "Que fera la classe samedi ?",
        options: ["Elle nettoiera la plage", "Elle nagera toute la journée", "Elle visitera un musée"], answer: 0,
        explainAr: "قالت نادية بالمستقبل: notre classe nettoiera la plage." },
      { qFr: "Que faisait Khaled quand il était enfant ?",
        options: ["Il ramassait des sacs", "Il nageait chaque été", "Il mangeait des fruits"], answer: 1,
        explainAr: "قال بالماضي الناقص: je nageais ici chaque été، عادة متكررة في الماضي." },
      { qFr: "Pourquoi faut-il ramasser les sacs en plastique ?",
        options: ["Ils sont lourds", "Ils sont dangereux pour les tortues", "Ils sont colorés"], answer: 1,
        explainAr: "قالت: dangereux pour les tortues، أي خطيرة على السلاحف؛ وles ضمير مفعول يعود على الأكياس." }
    ]
  },
  writing: {
    titleAr: "مبادرة بيئية في مدينتي",
    promptFr: "Propose une action pour protéger l'environnement dans ta ville : le problème, ce qu'il faut faire, et une habitude saine liée à cette action.",
    promptAr: "اقترح عملًا لحماية البيئة في مدينتك: المشكلة، وما يجب فعله، وعادة صحية مرتبطة بهذا العمل.",
    words: [90, 110],
    pointsAr: ["مشكلة بيئية واضحة", "حل بـ il faut + مصدر", "ضمير مفعول le / la / les في جملة", "عادة صحية أو ذكرى بالماضي الناقص"],
    startersFr: ["Dans ma ville, le problème, c'est…", "Il faut… pour protéger…", "Nous devons les… / Nous devons le…", "Quand j'étais enfant, je…"]
  },
  exam: [
    { skillAr: "قواعد: الماضي الناقص", qFr: "Autrefois, les artistes ___ dans de petits ateliers.",
      options: ["travaillaient", "travailleront", "ont travaillé demain"], answer: 0,
      explainAr: "العادة في الماضي بالماضي الناقص: ils travaillaient." },
    { skillAr: "قواعد: ضمير المفعول المباشر", qFr: "Tu connais ce roman ? — Oui, je ___ lis en ce moment.",
      options: ["lui", "le", "y"], answer: 1,
      explainAr: "roman مذكر مفرد مفعول مباشر، فيُستبدل بـ le قبل الفعل." },
    { skillAr: "قواعد: il faut", qFr: "Pour rester en forme, il faut ___ chaque jour.",
      options: ["bouge", "bouger", "bougé"], answer: 1,
      explainAr: "بعد il faut يأتي المصدر: il faut bouger." },
    { skillAr: "مفردات: الصحة", qFr: "Un sportif doit dormir assez et manger ___.",
      options: ["équilibré", "rarement", "vite"], answer: 0,
      explainAr: "الأكل المتوازن: manger équilibré." },
    { skillAr: "قواعد: depuis", qFr: "Elle apprend le français ___ deux ans.",
      options: ["pendant hier", "depuis", "dans"], answer: 1,
      explainAr: "فعل بدأ في الماضي وما زال مستمرًا: depuis + مدة، والفعل في الحاضر." },
    { skillAr: "موقف: السفر", qFr: "À la gare, tu demandes l'heure du train pour Louxor. Tu dis :",
      options: ["À quelle heure part le train pour Louxor ?", "Où sont les tortues ?", "Combien de frères as-tu ?"], answer: 0,
      explainAr: "السؤال عن موعد القطار: À quelle heure part le train… ?" }
  ]
},

s2: {
  titleAr: "الصف الثاني الثانوي عام وبكالوريا",
  focusAr: "وجبات متوازنة ونصيحة بالشرطية، المظهر والملابس، وقت الفراغ، مصر والضمائر الموصولة، الفصول والطقس، التكنولوجيا وضمائر المفعول",
  listening: {
    titleAr: "ملابس لرحلة إلى الأقصر",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Dina", "Je pars à Louxor en janvier. Qu'est-ce que je devrais emporter ?", "سأسافر إلى الأقصر في يناير. ماذا ينبغي أن آخذ معي؟"],
      ["Mona", "Tu devrais prendre une veste chaude pour le soir, où il fera frais.", "ينبغي أن تأخذي سترة دافئة للمساء، حيث سيكون الجو باردًا قليلًا."],
      ["Dina", "Et ce chapeau que tu portes, il te va très bien.", "وهذه القبعة التي ترتدينها تناسبك جدًا."],
      ["Mona", "Merci ! Louxor est la ville qui possède des temples magnifiques.", "شكرًا! الأقصر هي المدينة التي تمتلك معابد رائعة."],
      ["Dina", "Je leur enverrai des photos, à mes parents, avec mon téléphone.", "سأرسل لهم صورًا، لوالديّ، بهاتفي."],
      ["Mona", "Bonne idée. Et n'oublie pas des chaussures confortables pour marcher.", "فكرة جيدة. ولا تنسي حذاءً مريحًا للمشي."]
    ],
    questions: [
      { qFr: "Que devrait emporter Dina pour le soir ?",
        options: ["Un maillot de bain", "Une veste chaude", "Des sandales"], answer: 1,
        explainAr: "نصحتها منى بالشرطية: Tu devrais prendre une veste chaude." },
      { qFr: "Selon Mona, qu'est-ce que Louxor possède ?",
        options: ["Des temples magnifiques", "Une grande plage", "Des montagnes de neige"], answer: 0,
        explainAr: "قالت: la ville qui possède des temples magnifiques، وqui ضمير وصل فاعل." },
      { qFr: "À qui Dina enverra-t-elle des photos ?",
        options: ["À Mona", "À ses parents", "À son professeur"], answer: 1,
        explainAr: "قالت: Je leur enverrai des photos, à mes parents، وleur ضمير مفعول غير مباشر للجمع." }
    ]
  },
  writing: {
    titleAr: "رحلة إلى مدينة مصرية",
    promptFr: "Présente une ville égyptienne que tu veux visiter : ce qu'on y voit, la saison idéale, les vêtements à emporter et un conseil avec le conditionnel.",
    promptAr: "قدّم مدينة مصرية تريد زيارتها: ما يُرى فيها، والفصل المثالي، والملابس التي ستأخذها، ونصيحة بالصيغة الشرطية.",
    words: [100, 130],
    pointsAr: ["مدينة مصرية بضمير وصل qui أو où", "الفصل والطقس المتوقع", "ملابس مناسبة ووصفها", "نصيحة بـ tu devrais / il faudrait"],
    startersFr: ["Je voudrais visiter…, la ville qui…", "En hiver, il y fait…", "J'emporterai une veste… et des chaussures…", "Tu devrais aussi…"]
  },
  exam: [
    { skillAr: "قواعد: الشرطية للنصيحة", qFr: "Tu es fatigué : tu ___ te reposer.",
      options: ["devrais", "dois hier", "devras hier"], answer: 0,
      explainAr: "النصيحة المهذبة بالشرطية: tu devrais + مصدر." },
    { skillAr: "قواعد: ضمير الوصل que", qFr: "La robe ___ tu portes est élégante.",
      options: ["qui", "que", "où"], answer: 1,
      explainAr: "que تحل محل المفعول به قبل الفاعل tu: la robe que tu portes." },
    { skillAr: "قواعد: ضمير المفعول غير المباشر", qFr: "Je téléphone à ma grand-mère : je ___ téléphone chaque vendredi.",
      options: ["la", "lui", "leur"], answer: 1,
      explainAr: "téléphoner à quelqu'un، والمفرد يُستبدل بـ lui." },
    { skillAr: "قواعد: أسماء الإشارة", qFr: "___ chaussures sont plus confortables que celles-là.",
      options: ["Ce", "Cette", "Ces"], answer: 2,
      explainAr: "chaussures جمع، فاسم الإشارة ces." },
    { skillAr: "مفردات: وقت الفراغ", qFr: "Le week-end, il passe son temps libre à ___ de la guitare.",
      options: ["jouer", "faire du sport de", "lire un"], answer: 0,
      explainAr: "مع الآلات الموسيقية نقول jouer de : jouer de la guitare." },
    { skillAr: "موقف: وجبة متوازنة", qFr: "Pour un repas équilibré, il faudrait manger :",
      options: ["seulement des bonbons", "des légumes, des protéines et des féculents", "rien du tout"], answer: 1,
      explainAr: "الوجبة المتوازنة تجمع الخضروات والبروتينات والنشويات." }
  ]
},

s3: {
  titleAr: "الصف الثالث الثانوي عام",
  focusAr: "الرياضيون والرأي والحجاج، الذوّاقة والوصفات وen/y، المستكشفون وdont/où، المسافرون وفرضية si",
  listening: {
    titleAr: "نقاش: الرياضة إجبارية في المدرسة؟",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Yasmin", "À mon avis, le sport devrait être obligatoire à l'école.", "في رأيي، ينبغي أن تكون الرياضة إجبارية في المدرسة."],
      ["Omar", "Je suis d'accord, mais certains élèves n'y trouvent aucun plaisir.", "أوافق، لكن بعض التلاميذ لا يجدون فيها أي متعة."],
      ["Yasmin", "Si les cours étaient plus variés, tout le monde y participerait.", "لو كانت الحصص أكثر تنوعًا، لشارك فيها الجميع."],
      ["Omar", "C'est vrai. Le sport dont nous avons besoin doit rester un plaisir.", "صحيح. الرياضة التي نحتاج إليها يجب أن تبقى متعة."],
      ["Yasmin", "Et les champions dont on parle ont commencé à l'école, souvent.", "والأبطال الذين نتحدث عنهم بدأوا في المدرسة غالبًا."],
      ["Omar", "Alors, défendons le sport, mais sans forcer les élèves malades.", "إذن لندافع عن الرياضة، لكن دون إجبار التلاميذ المرضى."]
    ],
    questions: [
      { qFr: "Quelle est l'opinion de Yasmin ?",
        options: ["Le sport devrait être obligatoire", "Le sport est inutile", "Le sport doit disparaître"], answer: 0,
        explainAr: "قالت: le sport devrait être obligatoire à l'école، بالشرطية للتعبير عن الرأي." },
      { qFr: "Selon Omar, quel est le problème pour certains élèves ?",
        options: ["Ils sont champions", "Ils ne trouvent aucun plaisir au sport", "Ils aiment tous les cours"], answer: 1,
        explainAr: "قال: certains élèves n'y trouvent aucun plaisir، وy تعود على الرياضة/الحصص." },
      { qFr: "Que se passerait-il si les cours étaient plus variés ?",
        options: ["Personne ne viendrait", "Tout le monde y participerait", "L'école fermerait"], answer: 1,
        explainAr: "فرضية si + ماضي ناقص يقابلها شرطية: tout le monde y participerait." }
    ]
  },
  writing: {
    titleAr: "مقال رأي: الرياضة في المدرسة",
    promptFr: "Rédige un article d'opinion : le sport doit-il être obligatoire à l'école ? Donne deux arguments, un contre-argument et ta conclusion.",
    promptAr: "اكتب مقال رأي: هل يجب أن تكون الرياضة إجبارية في المدرسة؟ اذكر حجتين وحجة مضادة وخاتمتك.",
    words: [130, 160],
    pointsAr: ["رأي واضح في المقدمة بـ à mon avis", "حجتان بروابط d'abord / ensuite", "حجة مضادة بـ cependant ثم رد عليها", "فرضية si + ماضي ناقص وشرطية، وخاتمة"],
    startersFr: ["À mon avis, le sport…", "D'abord, il permet de… Ensuite,…", "Cependant, certains pensent que…", "Si les cours étaient…, les élèves…"]
  },
  exam: [
    { skillAr: "قواعد: فرضية si", qFr: "Si tu t'entraînais chaque jour, tu ___ champion.",
      options: ["deviendrais", "deviendras hier", "es devenu demain"], answer: 0,
      explainAr: "si + ماضي ناقص يقابلها الشرطية في الجواب: tu deviendrais." },
    { skillAr: "قواعد: الضمير en", qFr: "Des légumes ? Oui, j'___ mange chaque jour.",
      options: ["y", "en", "les lui"], answer: 1,
      explainAr: "en يحل محل مفعول مسبوق بـ des / de: j'en mange." },
    { skillAr: "قواعد: الضمير y", qFr: "Tu vas au stade ? — Oui, j'___ vais samedi.",
      options: ["en", "le", "y"], answer: 2,
      explainAr: "y يحل محل مكان مسبوق بـ à: j'y vais." },
    { skillAr: "قواعد: ضمير الوصل dont", qFr: "L'explorateur ___ je te parle a traversé le désert.",
      options: ["dont", "que je", "où"], answer: 0,
      explainAr: "parler de quelqu'un، فالضمير dont: l'explorateur dont je te parle." },
    { skillAr: "قواعد: ضمير الوصل où", qFr: "Le village ___ il est né se trouve près du Nil.",
      options: ["dont", "où", "qui"], answer: 1,
      explainAr: "où تحل محل المكان: le village où il est né." },
    { skillAr: "مفردات: الوصفة", qFr: "Pour la recette, il faut d'abord ___ les oignons en petits morceaux.",
      options: ["couper", "boire", "porter"], answer: 0,
      explainAr: "تقطيع البصل: couper les oignons." }
  ]
},

a1: {
  titleAr: "الصف الأول الثانوي أزهري",
  focusAr: "تقديم النفس، العائلة والمعهد، اليوم في المعهد بالأفعال الانعكاسية، الهوايات المفضلة",
  listening: {
    titleAr: "صباح يوم الجمعة في البيت",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Mère", "Bilal, à quelle heure tu te lèves le vendredi ?", "يا بلال، في أي ساعة تستيقظ يوم الجمعة؟"],
      ["Bilal", "Je me lève à six heures, puis je me lave et je m'habille.", "أستيقظ في السادسة، ثم أغتسل وأرتدي ملابسي."],
      ["Mère", "Et après le petit déjeuner, qu'est-ce que tu fais ?", "وبعد الفطور، ماذا تفعل؟"],
      ["Bilal", "Je lis un livre avec mon père, puis je joue au football.", "أقرأ كتابًا مع أبي، ثم ألعب كرة القدم."],
      ["Mère", "Ta sœur, elle, se couche tôt le soir.", "أختك تنام مبكرًا في المساء."],
      ["Bilal", "Moi aussi, je me couche à dix heures.", "وأنا أيضًا أنام في العاشرة."]
    ],
    questions: [
      { qFr: "À quelle heure Bilal se lève-t-il le vendredi ?",
        options: ["À six heures", "À dix heures", "À midi"], answer: 0,
        explainAr: "قال: Je me lève à six heures، بفعل انعكاسي se lever." },
      { qFr: "Que fait Bilal après le petit déjeuner ?",
        options: ["Il se couche", "Il lit avec son père", "Il va à l'institut"], answer: 1,
        explainAr: "قال: Je lis un livre avec mon père، أي يقرأ مع أبيه." },
      { qFr: "À quelle heure Bilal se couche-t-il ?",
        options: ["À six heures", "À huit heures", "À dix heures"], answer: 2,
        explainAr: "قال: je me couche à dix heures، أي ينام في العاشرة." }
    ]
  },
  writing: {
    titleAr: "عطلة نهاية الأسبوع مع عائلتي",
    promptFr: "Raconte ton week-end en famille : ton réveil, tes activités, ton loisir préféré et l'heure où tu te couches.",
    promptAr: "احكِ عن عطلة نهاية الأسبوع مع عائلتك: استيقاظك وأنشطتك وهوايتك المفضلة وساعة نومك.",
    words: [60, 80],
    pointsAr: ["فعلان انعكاسيان على الأقل se lever / se coucher", "نشاط عائلي", "هواية مفضلة بـ je préfère", "ساعتان من اليوم"],
    startersFr: ["Le vendredi, je me lève à…", "Après le petit déjeuner, je…", "Mon loisir préféré, c'est…", "Le soir, je me couche à…"]
  },
  exam: [
    { skillAr: "قواعد: الفعل الانعكاسي", qFr: "Elle ___ lève à cinq heures.",
      options: ["se", "me", "te"], answer: 0,
      explainAr: "مع elle الضمير الانعكاسي se: elle se lève." },
    { skillAr: "قواعد: الفعل الانعكاسي مع nous", qFr: "Nous ___ préparons pour l'institut.",
      options: ["se", "nous", "vous"], answer: 1,
      explainAr: "مع nous يتكرر الضمير: nous nous préparons." },
    { skillAr: "قواعد: الملكية", qFr: "Voici ___ institut : il est près de ma maison.",
      options: ["ma", "mon", "mes"], answer: 1,
      explainAr: "institut مذكر مفرد يبدأ بمتحرك، فأداة الملكية mon." },
    { skillAr: "مفردات: الهوايات", qFr: "Son loisir préféré, c'est la ___ : il lit chaque soir.",
      options: ["natation", "lecture", "cuisine"], answer: 1,
      explainAr: "هواية القراءة: la lecture." },
    { skillAr: "قواعد: النفي مع الانعكاسي", qFr: "Le vendredi, je ne ___ lève pas tôt.",
      options: ["me", "se", "nous"], answer: 0,
      explainAr: "في النفي يبقى الضمير الانعكاسي قبل الفعل: je ne me lève pas." },
    { skillAr: "موقف: تقديم العائلة", qFr: "Tu présentes ta famille à un nouvel ami. Tu dis :",
      options: ["Voici mon père, ma mère et ma sœur.", "Je me couche à dix heures.", "Combien coûte ce livre ?"], answer: 0,
      explainAr: "تقديم العائلة يبدأ بـ Voici، أي «هذا/هؤلاء»." }
  ]
},

a2: {
  titleAr: "الصف الثاني الثانوي أزهري",
  focusAr: "حكاية ذكرى بالماضيين، الصحة وشرط si، حماية البيئة وil faut que، الإعلام والتحقق من الخبر",
  listening: {
    titleAr: "زراعة الأشجار في المعهد",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Professeur", "Aujourd'hui, nous plantons des arbres dans la cour de l'institut.", "اليوم نزرع أشجارًا في فناء المعهد."],
      ["Amine", "Quand j'étais petit, mon grand-père plantait un arbre chaque année.", "عندما كنت صغيرًا، كان جدي يزرع شجرة كل عام."],
      ["Professeur", "Il faut que chaque élève arrose son arbre chaque semaine.", "يجب أن يسقي كل طالب شجرته كل أسبوع."],
      ["Amine", "Si nous protégeons ces arbres, l'air sera plus pur.", "إذا حمينا هذه الأشجار، سيكون الهواء أنقى."],
      ["Professeur", "Et avant de partager une photo de l'activité, vérifiez la source.", "وقبل مشاركة صورة للنشاط، تحققوا من المصدر."],
      ["Amine", "Oui, monsieur : un arbre planté, et une information vérifiée !", "نعم يا أستاذ: شجرة مزروعة، ومعلومة مُتحقق منها!"]
    ],
    questions: [
      { qFr: "Que plantent les élèves aujourd'hui ?",
        options: ["Des fleurs au marché", "Des arbres dans la cour", "Des légumes à la maison"], answer: 1,
        explainAr: "قال الأستاذ: nous plantons des arbres dans la cour de l'institut." },
      { qFr: "Que doit faire chaque élève chaque semaine ?",
        options: ["Arroser son arbre", "Couper son arbre", "Photographier la cour"], answer: 0,
        explainAr: "قال: Il faut que chaque élève arrose son arbre، وarrose بصيغة الـ subjonctif بعد il faut que." },
      { qFr: "Que se passera-t-il si les élèves protègent les arbres ?",
        options: ["L'air sera plus pur", "Il pleuvra demain", "La cour fermera"], answer: 0,
        explainAr: "شرط si + حاضر يقابله مستقبل: l'air sera plus pur." }
    ]
  },
  writing: {
    titleAr: "مشروع بيئي في معهدي",
    promptFr: "Présente un projet pour protéger l'environnement dans ton institut : le problème, ce qu'il faut que les élèves fassent, et le résultat si tout le monde participe.",
    promptAr: "قدّم مشروعًا لحماية البيئة في معهدك: المشكلة، وما يجب أن يفعله الطلاب، والنتيجة إذا شارك الجميع.",
    words: [100, 130],
    pointsAr: ["مشكلة بيئية في المعهد أو الحي", "جملة بـ il faut que + subjonctif", "شرط si + حاضر ونتيجة بالمستقبل", "ذكرى قصيرة بالماضي الناقص أو المركب"],
    startersFr: ["Dans mon institut, le problème, c'est…", "Il faut que nous… / Il faut que chaque élève…", "Si tout le monde participe, nous…", "Quand j'étais petit(e), je…"]
  },
  exam: [
    { skillAr: "قواعد: subjonctif بعد il faut que", qFr: "Il faut que tu ___ tes déchets dans la poubelle.",
      options: ["jettes", "jetteras hier", "jeté"], answer: 0,
      explainAr: "بعد il faut que نستخدم الـ subjonctif: que tu jettes." },
    { skillAr: "قواعد: شرط si والحاضر", qFr: "Si tu dors bien, tu ___ en forme demain.",
      options: ["serais hier", "seras", "étais demain"], answer: 1,
      explainAr: "si + حاضر يقابله المستقبل في الجواب: tu seras en forme." },
    { skillAr: "قواعد: الماضي الناقص والمركب", qFr: "Je ___ dans la cour quand le professeur est arrivé.",
      options: ["jouais", "jouerai", "ai joué demain"], answer: 0,
      explainAr: "الخلفية المستمرة بالماضي الناقص jouais، والحدث المقاطع بالماضي المركب est arrivé." },
    { skillAr: "مفردات: التحقق من الخبر", qFr: "Avant de partager une information, il faut vérifier sa ___.",
      options: ["source", "couleur", "taille"], answer: 0,
      explainAr: "التحقق من مصدر الخبر: vérifier sa source." },
    { skillAr: "قواعد: subjonctif مع être", qFr: "Il faut que nous ___ patients avec la nature.",
      options: ["sommes hier", "soyons", "serons hier"], answer: 1,
      explainAr: "subjonctif فعل être مع nous هو soyons." },
    { skillAr: "موقف: نصيحة صحية", qFr: "Ton ami est toujours fatigué. Tu lui conseilles :",
      options: ["Si tu te couches tôt, tu seras en forme.", "Partage cette photo sans vérifier.", "Coupe tous les arbres."], answer: 0,
      explainAr: "نصيحة صحية بشرط si: النوم المبكر يؤدي إلى النشاط." }
  ]
},

a3: {
  titleAr: "الصف الثالث الثانوي أزهري",
  focusAr: "التراث المصري والضمائر الموصولة، نقل كلام الآخرين، النجاح في الدراسة والـ subjonctif، الدفاع عن الرأي والحجاج",
  listening: {
    titleAr: "مقابلة مع مرشد في المتحف",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Journaliste", "Monsieur, pourquoi les jeunes doivent-ils visiter les musées ?", "سيدي، لماذا يجب على الشباب زيارة المتاحف؟"],
      ["Le guide", "Parce qu'un peuple qui connaît son patrimoine protège son avenir.", "لأن الشعب الذي يعرف تراثه يحمي مستقبله."],
      ["Journaliste", "Vous avez dit que le musée ouvrirait une nouvelle salle.", "قلتَ إن المتحف سيفتح قاعة جديدة."],
      ["Le guide", "Oui, une salle dont les objets racontent la vie des anciens Égyptiens.", "نعم، قاعة تحكي مقتنياتها حياة المصريين القدماء."],
      ["Journaliste", "Il est important que les élèves y viennent avec leurs professeurs.", "من المهم أن يأتي التلاميذ إلى هنا مع أساتذتهم."],
      ["Le guide", "Exactement : bien que la visite soit courte, elle laisse un souvenir durable.", "تمامًا: رغم أن الزيارة قصيرة، فإنها تترك ذكرى دائمة."]
    ],
    questions: [
      { qFr: "Selon le guide, pourquoi visiter les musées ?",
        options: ["Pour connaître son patrimoine et protéger son avenir", "Pour acheter des souvenirs", "Pour éviter l'école"], answer: 0,
        explainAr: "قال: un peuple qui connaît son patrimoine protège son avenir، وqui ضمير وصل فاعل." },
      { qFr: "Qu'a annoncé le guide au sujet du musée ?",
        options: ["Il fermerait définitivement", "Il ouvrirait une nouvelle salle", "Il changerait de ville"], answer: 1,
        explainAr: "نقل الصحفي كلامه: Vous avez dit que le musée ouvrirait une nouvelle salle، بالشرطية في الكلام المنقول عن المستقبل." },
      { qFr: "Que raconte la nouvelle salle ?",
        options: ["La vie des anciens Égyptiens", "Les matchs de football", "La météo de demain"], answer: 0,
        explainAr: "قال: une salle dont les objets racontent la vie des anciens Égyptiens، وdont للملكية/الإضافة." }
    ]
  },
  writing: {
    titleAr: "أدافع عن زيارة المتاحف",
    promptFr: "Rédige un texte argumentatif : faut-il encourager les élèves à visiter les musées ? Cite l'avis d'une personne au discours rapporté et défends ton opinion.",
    promptAr: "اكتب نصًا حجاجيًا: هل يجب تشجيع التلاميذ على زيارة المتاحف؟ انقل رأي شخص بالكلام المنقول ودافع عن رأيك.",
    words: [130, 160],
    pointsAr: ["رأي واضح وحجتان بروابط منطقية", "كلام منقول بـ il a dit que…", "ضمير وصل dont أو où", "جملة بـ bien que + subjonctif وخاتمة"],
    startersFr: ["À mon avis, il faut encourager… parce que…", "Un guide a dit que…", "C'est un lieu dont… / C'est un lieu où…", "Bien que…, je reste convaincu(e) que…"]
  },
  exam: [
    { skillAr: "قواعد: الكلام المنقول", qFr: "Il a dit : « Je viendrai demain. » → Il a dit qu'il ___ le lendemain.",
      options: ["viendrait", "viendra hier", "vient hier"], answer: 0,
      explainAr: "المستقبل في الكلام المباشر يصبح شرطية في المنقول بعد فعل ماضٍ: qu'il viendrait." },
    { skillAr: "قواعد: ضمير الوصل dont", qFr: "Le monument ___ la tour est célèbre attire les visiteurs.",
      options: ["où", "dont", "que je"], answer: 1,
      explainAr: "dont تعبّر عن الإضافة/الملكية: le monument dont la tour…" },
    { skillAr: "قواعد: subjonctif بعد bien que", qFr: "Bien qu'il ___ fatigué, il continue à réviser.",
      options: ["est hier", "sera hier", "soit"], answer: 2,
      explainAr: "bien que يتبعها الـ subjonctif: bien qu'il soit fatigué." },
    { skillAr: "قواعد: subjonctif للنجاح", qFr: "Il est important que tu ___ régulièrement pour réussir.",
      options: ["travailleras hier", "travailles", "travaillé"], answer: 1,
      explainAr: "بعد il est important que نستخدم الـ subjonctif: que tu travailles." },
    { skillAr: "مفردات: الحجاج", qFr: "___ , la lecture développe l'esprit ; ensuite, elle enrichit le vocabulaire.",
      options: ["Hier soir", "Peut-être demain", "D'abord"], answer: 2,
      explainAr: "ترتيب الحجج يبدأ بـ D'abord ثم ensuite." },
    { skillAr: "موقف: الدفاع عن الرأي", qFr: "On te demande ton avis sur la protection du patrimoine. Tu réponds :",
      options: ["Je suis convaincu qu'il faut le protéger.", "À quelle heure ouvre le musée ?", "Combien coûte ce billet ?"], answer: 0,
      explainAr: "الدفاع عن الرأي: Je suis convaincu que… أي «أنا مقتنع بأن…»." }
  ]
}

};
