/* MF Stage 418: original Egyptian-curricula enrichment, keyed by the grade
   ids in data/curricula114.js (window.MF_CURRICULA). Every dialogue,
   question and writing prompt below was written for MF around the themes
   and grammar of that grade's units — nothing is copied from a textbook.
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
window.MF_CURRICULA418 = {

p4: {
  titleAr: "الصف الرابع الابتدائي لغات",
  focusAr: "التحية والتعارف، أدوات الفصل، العائلة، الألوان والأرقام",
  listening: {
    titleAr: "تلميذة جديدة في الفصل",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Mme Nour", "Bonjour ! Comment tu t'appelles ?", "صباح الخير! ما اسمك؟"],
      ["Lina", "Bonjour, madame. Je m'appelle Lina.", "صباح الخير يا أستاذة. اسمي لينا."],
      ["Mme Nour", "Bienvenue, Lina ! Voici ton cahier rouge.", "أهلًا بك يا لينا! هذه كراستك الحمراء."],
      ["Lina", "Merci, madame. Et mon stylo ?", "شكرًا يا أستاذة. وقلمي؟"],
      ["Mme Nour", "Ton stylo bleu est dans ton sac.", "قلمك الأزرق في حقيبتك."],
      ["Lina", "Ah oui ! Merci beaucoup.", "آه نعم! شكرًا جزيلًا."]
    ],
    questions: [
      { qFr: "Comment s'appelle la nouvelle élève ?",
        options: ["Nour", "Lina", "Sara"], answer: 1,
        explainAr: "قالت: Je m'appelle Lina، أي «اسمي لينا»." },
      { qFr: "De quelle couleur est le cahier de Lina ?",
        options: ["Bleu", "Vert", "Rouge"], answer: 2,
        explainAr: "المعلمة قالت: ton cahier rouge، أي كراستك الحمراء؛ والصفة تأتي بعد الاسم." },
      { qFr: "Où est le stylo de Lina ?",
        options: ["Dans son sac", "Sur la table", "Dans la classe de Sara"], answer: 0,
        explainAr: "قالت المعلمة: Ton stylo bleu est dans ton sac، أي قلمك الأزرق في حقيبتك." }
    ]
  },
  writing: {
    titleAr: "بطاقة تعريف صغيرة",
    promptFr: "Présente-toi en quelques phrases : ton prénom, ton âge, ta famille et ta couleur préférée.",
    promptAr: "عرّف بنفسك في جمل قصيرة: اسمك وعمرك وعائلتك ولونك المفضل.",
    words: [30, 45],
    pointsAr: ["الاسم والعمر", "فردان من العائلة بـ mon / ma", "اللون المفضل", "تحية في البداية أو النهاية"],
    startersFr: ["Bonjour ! Je m'appelle…", "J'ai … ans.", "Voici mon père et ma mère.", "Ma couleur préférée est…"]
  },
  exam: [
    { skillAr: "قواعد: s'appeler", qFr: "— Comment tu t'appelles ? — Je ___ Karim.",
      options: ["m'appelle", "t'appelles", "s'appelle"], answer: 0,
      explainAr: "مع je نقول je m'appelle، ومع tu نقول tu t'appelles." },
    { skillAr: "قواعد: un / une", qFr: "C'est ___ règle.",
      options: ["un", "une", "des"], answer: 1,
      explainAr: "règle مؤنثة، فتأخذ une؛ وun للمذكر وdes للجمع." },
    { skillAr: "قواعد: mon / ma", qFr: "Voici ___ sœur, elle s'appelle Maya.",
      options: ["mon", "mes", "ma"], answer: 2,
      explainAr: "sœur مؤنثة مفردة فتأخذ ma، وmon للمذكر وmes للجمع." },
    { skillAr: "قواعد: الصفة بعد الاسم", qFr: "J'ai un sac ___.",
      options: ["bleu", "bleue", "bleus"], answer: 0,
      explainAr: "sac مذكر مفرد، فالصفة bleu بعده بصيغة المذكر المفرد." },
    { skillAr: "مفردات: الأرقام", qFr: "Quatre et trois font ___.",
      options: ["six", "sept", "huit"], answer: 1,
      explainAr: "أربعة زائد ثلاثة يساوي سبعة، وسبعة بالفرنسية sept." },
    { skillAr: "موقف: الرد المهذب", qFr: "Ton ami te dit : « Merci ! » Tu réponds :",
      options: ["Au revoir !", "Pardon !", "De rien !"], answer: 2,
      explainAr: "الرد على merci هو de rien أي «العفو»." }
  ]
},

p5: {
  titleAr: "الصف الخامس الابتدائي لغات",
  focusAr: "المدرسة والمواد، الجسم والصحة، الأكل والشرب، الرياضة والهوايات",
  listening: {
    titleAr: "عند طبيبة المدرسة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Le médecin", "Bonjour, Omar. Qu'est-ce que tu as ?", "مرحبًا يا عمر. ماذا بك؟"],
      ["Omar", "J'ai mal à la tête et je suis fatigué.", "عندي صداع وأنا متعب."],
      ["Le médecin", "Tu bois de l'eau ? Tu manges bien ?", "هل تشرب الماء؟ هل تأكل جيدًا؟"],
      ["Omar", "Je bois du jus, mais je ne mange pas le matin.", "أشرب عصيرًا، لكني لا آكل في الصباح."],
      ["Le médecin", "Mange du pain et du fromage le matin, et bois de l'eau.", "كُل خبزًا وجبنًا في الصباح، واشرب الماء."],
      ["Omar", "D'accord, merci docteur.", "حسنًا، شكرًا جزيلًا."]
    ],
    questions: [
      { qFr: "Pourquoi Omar va-t-il chez le médecin ?",
        options: ["Il a mal au pied", "Il a mal à la tête", "Il a faim"], answer: 1,
        explainAr: "قال: J'ai mal à la tête، أي عنده ألم في رأسه." },
      { qFr: "Que boit Omar ?",
        options: ["De l'eau", "Du lait", "Du jus"], answer: 2,
        explainAr: "قال: Je bois du jus، أي يشرب عصيرًا، ولم يذكر الماء كعادته." },
      { qFr: "Quel conseil donne le médecin ?",
        options: ["Manger le matin et boire de l'eau", "Jouer au football", "Dormir en classe"], answer: 0,
        explainAr: "نصحته أن يأكل في الصباح ويشرب الماء." }
    ]
  },
  writing: {
    titleAr: "يوم صحي في مدرستي",
    promptFr: "Écris un petit texte sur ta journée à l'école : ta matière préférée, ton repas et ton sport.",
    promptAr: "اكتب نصًا صغيرًا عن يومك في المدرسة: مادتك المفضلة ووجبتك ورياضتك.",
    words: [40, 55],
    pointsAr: ["المادة المفضلة بـ j'aime", "وجبة بأداة تجزئة du / de la", "رياضة بـ jouer à أو faire de", "جملة عن الصحة"],
    startersFr: ["À l'école, j'aime…", "À midi, je mange…", "Je joue au… / Je fais de la…", "Je bois de l'eau parce que…"]
  },
  exam: [
    { skillAr: "قواعد: aimer + مادة", qFr: "J'aime ___ français.",
      options: ["le", "du", "un"], answer: 0,
      explainAr: "بعد aimer نستخدم أداة التعريف: j'aime le français." },
    { skillAr: "قواعد: avoir mal à", qFr: "Elle a mal ___ dents.",
      options: ["à la", "aux", "au"], answer: 1,
      explainAr: "dents جمع، فتندمج à + les لتصبح aux: mal aux dents." },
    { skillAr: "قواعد: أدوات التجزئة", qFr: "Je mange ___ fromage.",
      options: ["de la", "des", "du"], answer: 2,
      explainAr: "fromage مذكر، فأداة التجزئة معه du." },
    { skillAr: "قواعد: jouer à", qFr: "Nous jouons ___ football le vendredi.",
      options: ["au", "du", "de la"], answer: 0,
      explainAr: "مع ألعاب الكرة نقول jouer à، وà + le تصبح au." },
    { skillAr: "قواعد: faire de", qFr: "Ma sœur fait ___ natation.",
      options: ["au", "de la", "à la"], answer: 1,
      explainAr: "مع أنشطة مثل السباحة نقول faire de، وnatation مؤنثة فتصبح de la." },
    { skillAr: "مفردات: المدرسة", qFr: "On lit des livres à la ___.",
      options: ["cour", "cantine", "bibliothèque"], answer: 2,
      explainAr: "bibliothèque هي المكتبة، وهي مكان قراءة الكتب." }
  ]
},

p6: {
  titleAr: "الصف السادس الابتدائي لغات",
  focusAr: "البيت والحي، اليوم والساعة، الطقس والفصول، السفر والمواصلات",
  listening: {
    titleAr: "رحلة بالقطار في الشتاء",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Youssef", "Demain, nous partons chez ma grand-mère.", "غدًا نسافر إلى جدتي."],
      ["Salma", "Vous allez en train ou en bus ?", "هل تذهبون بالقطار أم بالأوتوبيس؟"],
      ["Youssef", "En train. La gare est près de notre maison.", "بالقطار. المحطة قريبة من بيتنا."],
      ["Salma", "À quelle heure partez-vous ?", "في أي ساعة تسافرون؟"],
      ["Youssef", "À huit heures. Il fait froid en hiver, je mets mon manteau.", "في الثامنة. الجو بارد في الشتاء، سألبس معطفي."],
      ["Salma", "Bon voyage !", "رحلة سعيدة!"]
    ],
    questions: [
      { qFr: "Comment Youssef va-t-il chez sa grand-mère ?",
        options: ["En bus", "En train", "À pied"], answer: 1,
        explainAr: "قال: En train، أي بالقطار." },
      { qFr: "À quelle heure part le train ?",
        options: ["À sept heures", "À neuf heures", "À huit heures"], answer: 2,
        explainAr: "قال: À huit heures، أي في الساعة الثامنة." },
      { qFr: "Pourquoi Youssef met-il son manteau ?",
        options: ["Parce qu'il fait froid", "Parce qu'il fait chaud", "Parce qu'il pleut dans le train"], answer: 0,
        explainAr: "قال: Il fait froid en hiver، فالجو بارد في الشتاء." }
    ]
  },
  writing: {
    titleAr: "يومي ورحلة أحلم بها",
    promptFr: "Décris ta journée et un voyage que tu veux faire : l'heure du réveil, tes activités, la ville et le transport.",
    promptAr: "صِف يومك ورحلة تريد القيام بها: ساعة الاستيقاظ وأنشطتك والمدينة ووسيلة النقل.",
    words: [50, 70],
    pointsAr: ["فعل انعكاسي مثل je me lève مع الساعة", "نشاطان في اليوم", "مدينة ووسيلة نقل بـ aller en / à", "جملة عن الطقس"],
    startersFr: ["Je me lève à…", "Le matin, je…", "Je veux aller à… en…", "Là-bas, il fait…"]
  },
  exam: [
    { skillAr: "قواعد: حروف جر المكان", qFr: "Le marché est ___ notre maison, à deux minutes.",
      options: ["près de", "loin de", "sous"], answer: 0,
      explainAr: "près de تعني «قريبًا من»، وهي المناسبة لمسافة دقيقتين." },
    { skillAr: "قواعد: الأفعال الانعكاسية", qFr: "Le matin, je ___ à six heures.",
      options: ["lève", "me lève", "se lève"], answer: 1,
      explainAr: "الفعل se lever انعكاسي، ومع je يصبح je me lève." },
    { skillAr: "قواعد: il fait + طقس", qFr: "En hiver, il ___ froid.",
      options: ["est", "a", "fait"], answer: 2,
      explainAr: "للطقس نقول il fait froid / il fait chaud." },
    { skillAr: "قواعد: وسيلة النقل", qFr: "Nous allons à l'école ___ bus.",
      options: ["en", "à", "au"], answer: 0,
      explainAr: "مع وسائل النقل المغلقة نقول en bus / en train، وà pied للمشي." },
    { skillAr: "مفردات: الساعة", qFr: "Il est midi : c'est ___ heures.",
      options: ["douze", "deux", "dix"], answer: 0,
      explainAr: "midi تعني الثانية عشرة ظهرًا، أي douze heures." },
    { skillAr: "مفردات: البيت", qFr: "Maman prépare le repas dans la ___.",
      options: ["chambre", "cuisine", "rue"], answer: 1,
      explainAr: "cuisine هي المطبخ، وهو مكان إعداد الطعام." }
  ]
},

m1: {
  titleAr: "الصف الأول الإعدادي لغات",
  focusAr: "الهوية والجنسية، المدرسة الإعدادية، الأذواق والهوايات، وصف الأشخاص، العائلة والبيت، السوق والمائدة",
  listening: {
    titleAr: "أول يوم في المدرسة الإعدادية",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Karim", "Salut ! Tu es nouveau dans ce collège ?", "أهلًا! هل أنت جديد في هذه المدرسة الإعدادية؟"],
      ["Adam", "Oui, je m'appelle Adam. J'habite à Assouan.", "نعم، اسمي آدم. أسكن في أسوان."],
      ["Karim", "Moi, j'habite près du collège. Tu aimes le sport ?", "أنا أسكن قرب المدرسة. هل تحب الرياضة؟"],
      ["Adam", "J'adore jouer au football, mais je déteste courir le matin.", "أعشق لعب كرة القدم، لكني أكره الجري في الصباح."],
      ["Karim", "À midi, nous mangeons à la cantine. Tu viens ?", "ظهرًا نأكل في المقصف. هل تأتي؟"],
      ["Adam", "Bien sûr, merci !", "بالتأكيد، شكرًا!"]
    ],
    questions: [
      { qFr: "Où habite Adam ?",
        options: ["Près du collège", "À Assouan", "À la cantine"], answer: 1,
        explainAr: "قال آدم: J'habite à Assouan، أي يسكن في أسوان." },
      { qFr: "Qu'est-ce qu'Adam déteste ?",
        options: ["Jouer au football", "Manger à la cantine", "Courir le matin"], answer: 2,
        explainAr: "قال: je déteste courir le matin، أي يكره الجري صباحًا." },
      { qFr: "Où mangent-ils à midi ?",
        options: ["À la cantine", "Au gymnase", "Dans la classe"], answer: 0,
        explainAr: "قال كريم: nous mangeons à la cantine، أي في المقصف." }
    ]
  },
  writing: {
    titleAr: "أقدّم نفسي ومدرستي",
    promptFr: "Présente-toi à un nouvel ami : ta nationalité, ta ville, ton collège, tes goûts et une personne de ta famille.",
    promptAr: "قدّم نفسك لصديق جديد: جنسيتك ومدينتك ومدرستك وأذواقك وشخصًا من عائلتك.",
    words: [60, 80],
    pointsAr: ["الجنسية والمدينة بـ être وhabiter à", "مكانان في المدرسة بـ au / à la", "ذوقان بـ adorer / détester + مصدر", "وصف شخص بصفة مؤنثة أو مذكرة صحيحة"],
    startersFr: ["Je suis égyptien(ne) et j'habite à…", "Dans mon collège, il y a…", "J'adore…, mais je déteste…", "Ma sœur est… / Mon frère est…"]
  },
  exam: [
    { skillAr: "قواعد: تأنيث الجنسية", qFr: "Nour est ___.",
      options: ["égyptien", "égyptienne", "égyptiens"], answer: 1,
      explainAr: "مع المؤنث نضيف ne: égyptien تصبح égyptienne." },
    { skillAr: "قواعد: habiter à", qFr: "Nous habitons ___ Louxor.",
      options: ["au", "en", "à"], answer: 2,
      explainAr: "قبل اسم المدينة نستخدم à: habiter à Louxor." },
    { skillAr: "قواعد: au / à la", qFr: "Je vais ___ laboratoire avec ma classe.",
      options: ["au", "à la", "du"], answer: 0,
      explainAr: "laboratoire مذكر، وà + le تندمج لتصبح au." },
    { skillAr: "قواعد: adorer + مصدر", qFr: "Elle adore ___.",
      options: ["dessine", "dessiner", "dessiné"], answer: 1,
      explainAr: "بعد adorer يأتي الفعل في المصدر: adorer dessiner." },
    { skillAr: "قواعد: تأنيث الصفة", qFr: "Ma professeure est très ___.",
      options: ["gentil", "gentils", "gentille"], answer: 2,
      explainAr: "الصفة توافق المؤنث: gentil تصبح gentille." },
    { skillAr: "قواعد: أدوات التجزئة", qFr: "Au marché, j'achète ___ légumes et ___ fromage.",
      options: ["des / du", "du / des", "de la / de la"], answer: 0,
      explainAr: "légumes جمع فتأخذ des، وfromage مذكر فيأخذ du." }
  ]
},

m2: {
  titleAr: "الصف الثاني الإعدادي لغات",
  focusAr: "رحلة نهاية الأسبوع بالماضي، التسوق والأسعار، المقصف وطلب الطعام، نشرة طقس الغد بالمستقبل",
  listening: {
    titleAr: "في السوق قبل الرحلة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Hana", "Bonjour ! Combien coûte ce sac ?", "مرحبًا! كم ثمن هذه الحقيبة؟"],
      ["Le vendeur", "Il coûte deux cents livres.", "ثمنها مئتا جنيه."],
      ["Hana", "C'est cher ! Vous avez un sac bon marché ?", "هذا غالٍ! هل عندكم حقيبة رخيصة؟"],
      ["Le vendeur", "Oui, celui-ci coûte cent vingt livres.", "نعم، هذه بمئة وعشرين جنيهًا."],
      ["Hana", "Parfait. Je pars en excursion demain avec ma classe.", "ممتاز. سأسافر في رحلة غدًا مع فصلي."],
      ["Le vendeur", "Bon voyage, mademoiselle !", "رحلة سعيدة يا آنسة!"]
    ],
    questions: [
      { qFr: "Combien coûte le premier sac ?",
        options: ["Cent vingt livres", "Deux cents livres", "Deux livres"], answer: 1,
        explainAr: "قال البائع: deux cents livres، أي مئتا جنيه." },
      { qFr: "Pourquoi Hana achète-t-elle un sac ?",
        options: ["Pour l'école", "Pour sa mère", "Pour une excursion"], answer: 2,
        explainAr: "قالت إنها مسافرة في رحلة غدًا مع فصلها." },
      { qFr: "Quel sac choisit Hana ?",
        options: ["Le sac bon marché", "Le sac cher", "Aucun sac"], answer: 0,
        explainAr: "اختارت الحقيبة الأرخص بمئة وعشرين جنيهًا وقالت: Parfait." }
    ]
  },
  writing: {
    titleAr: "رحلة نهاية الأسبوع وطقس الغد",
    promptFr: "Raconte un week-end passé et annonce tes projets pour demain avec la météo.",
    promptAr: "احكِ عن عطلة نهاية أسبوع مضت، وأعلن خططك لغد مع حالة الطقس.",
    words: [70, 90],
    pointsAr: ["فعلان بالماضي المركب مع être", "سعر أو شراء بـ combien coûte", "جملة مستقبل بسيط عن الغد", "وصف طقس الغد"],
    startersFr: ["Le week-end dernier, je suis parti(e)…", "J'ai acheté… pour… livres.", "Demain, il fera…", "Nous rentrerons…"]
  },
  exam: [
    { skillAr: "قواعد: الماضي مع être", qFr: "Hier, elle ___ à Alexandrie.",
      options: ["est partie", "a parti", "est parti"], answer: 0,
      explainAr: "partir يأخذ être، واسم المفعول يوافق المؤنث: elle est partie." },
    { skillAr: "مفردات: الأسعار", qFr: "— ___ coûte ce livre ? — Cinquante livres.",
      options: ["Comment", "Combien", "Pourquoi"], answer: 1,
      explainAr: "للسؤال عن الثمن نقول: Combien coûte…؟" },
    { skillAr: "قواعد: كمية + de", qFr: "Je voudrais un kilo ___ pommes.",
      options: ["des", "du", "de"], answer: 2,
      explainAr: "بعد الكمية نستخدم de فقط: un kilo de pommes." },
    { skillAr: "قواعد: ضمير en", qFr: "— Tu veux des frites ? — Oui, j'___ veux.",
      options: ["en", "y", "les"], answer: 0,
      explainAr: "en يحل محل des frites بعد vouloir: j'en veux." },
    { skillAr: "قواعد: المستقبل البسيط", qFr: "Demain, le soleil ___.",
      options: ["brille hier", "brillera", "brillait"], answer: 1,
      explainAr: "مع demain نستخدم المستقبل: il brillera." },
    { skillAr: "قواعد: مستقبل nous", qFr: "Nous ___ dimanche soir.",
      options: ["rentrer", "rentrons hier", "rentrerons"], answer: 2,
      explainAr: "نهاية المستقبل مع nous هي -ons على المصدر: nous rentrerons." }
  ]
},

m3: {
  titleAr: "الصف الثالث الإعدادي لغات",
  focusAr: "الرياضة والمنافسة، الثقافة والفنون والمقارنة، حكاية الماضي، خطط المستقبل",
  listening: {
    titleAr: "قبل مباراة المدرسة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["L'entraîneur", "Demain, c'est la compétition. Vous devez bien dormir.", "غدًا المنافسة. يجب أن تناموا جيدًا."],
      ["Mazen", "Coach, je veux gagner, mais l'adversaire est plus fort que nous.", "يا كابتن، أريد الفوز، لكن الخصم أقوى منا."],
      ["L'entraîneur", "Vous pouvez gagner si vous vous entraînez avec effort.", "يمكنكم الفوز إذا تدربتم بجهد."],
      ["Mazen", "Hier, nous avons travaillé deux heures.", "أمس تدربنا ساعتين."],
      ["L'entraîneur", "Très bien. D'abord le repos, ensuite le match !", "جيد جدًا. أولًا الراحة، ثم المباراة!"],
      ["Mazen", "D'accord, nous allons faire de notre mieux.", "حسنًا، سنبذل قصارى جهدنا."]
    ],
    questions: [
      { qFr: "Que doivent faire les joueurs avant la compétition ?",
        options: ["Bien dormir", "Lire un roman", "Visiter un musée"], answer: 0,
        explainAr: "قال المدرب: Vous devez bien dormir، أي يجب أن يناموا جيدًا." },
      { qFr: "Selon Mazen, comment est l'adversaire ?",
        options: ["Plus faible", "Plus fort", "Fatigué"], answer: 1,
        explainAr: "قال: l'adversaire est plus fort que nous، أي الخصم أقوى منهم." },
      { qFr: "Combien de temps ont-ils travaillé hier ?",
        options: ["Une heure", "Trois heures", "Deux heures"], answer: 2,
        explainAr: "قال مازن: nous avons travaillé deux heures، أي ساعتين." }
    ]
  },
  writing: {
    titleAr: "ذكرى ومشروع",
    promptFr: "Raconte un souvenir de l'année dernière, puis présente ton projet pour l'année prochaine.",
    promptAr: "احكِ ذكرى من العام الماضي، ثم قدّم مشروعك للعام القادم.",
    words: [80, 100],
    pointsAr: ["حكاية بالماضي المركب مع روابط d'abord / ensuite / enfin", "مقارنة بـ plus… que", "مشروع بالمستقبل القريب aller + مصدر", "مهنة أو هدف تريد تحقيقه"],
    startersFr: ["L'année dernière, d'abord, j'ai…", "Ensuite, nous avons…", "L'année prochaine, je vais…", "Je rêve de devenir…"]
  },
  exam: [
    { skillAr: "قواعد: pouvoir + مصدر", qFr: "Tu ___ réussir si tu travailles.",
      options: ["peux", "pouvoir", "pouvons"], answer: 0,
      explainAr: "مع tu تصريف pouvoir هو peux، وبعده مصدر réussir." },
    { skillAr: "قواعد: المقارنة", qFr: "Ce roman est ___ intéressant ___ ce film.",
      options: ["plus / de", "plus / que", "très / que"], answer: 1,
      explainAr: "صيغة المقارنة: plus + صفة + que." },
    { skillAr: "قواعد: الماضي مع avoir", qFr: "Hier, j'___ un musée avec ma classe.",
      options: ["suis visité", "visite", "ai visité"], answer: 2,
      explainAr: "visiter يأخذ avoir في الماضي المركب: j'ai visité." },
    { skillAr: "روابط الحكاية", qFr: "___, nous avons déjeuné, puis nous sommes rentrés.",
      options: ["D'abord", "Demain", "Parce que"], answer: 0,
      explainAr: "d'abord تعني «أولًا» وتبدأ تسلسل الحكاية قبل puis." },
    { skillAr: "قواعد: المستقبل القريب", qFr: "L'année prochaine, je ___ étudier la médecine.",
      options: ["vais", "suis", "ai"], answer: 0,
      explainAr: "المستقبل القريب: aller في المضارع + مصدر، ومع je نقول je vais étudier." },
    { skillAr: "مفردات: المشاريع", qFr: "Plus tard, elle veut ___ professeure.",
      options: ["rêver", "devenir", "réussir"], answer: 1,
      explainAr: "devenir تعني «يصبح»، فنقول devenir professeure." }
  ]
},

s1: {
  titleAr: "الصف الأول الثانوي عام وبكالوريا",
  focusAr: "الفصل والزملاء، الفنانون والماضي الناقص، القرّاء وضمائر المفعول، الرياضيون والعادات الصحية، السفر، الصحة والبيئة",
  listening: {
    titleAr: "نادي القراءة والرياضة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Dina", "Tu lis quoi en ce moment ?", "ماذا تقرأ الآن؟"],
      ["Tarek", "Un roman d'aventure. Je le lis chaque soir.", "رواية مغامرات. أقرأها كل مساء."],
      ["Dina", "Quand j'étais petite, je lisais des histoires avant de dormir.", "عندما كنت صغيرة، كنت أقرأ قصصًا قبل النوم."],
      ["Tarek", "Et le sport ? Tu t'entraînes toujours ?", "والرياضة؟ هل ما زلت تتدربين؟"],
      ["Dina", "Oui, mais il faut se reposer aussi. Je ne cours jamais le soir.", "نعم، لكن يجب الراحة أيضًا. لا أجري أبدًا في المساء."],
      ["Tarek", "Tu as raison : lire et bouger, c'est la santé !", "أنت محقة: القراءة والحركة هما الصحة!"]
    ],
    questions: [
      { qFr: "Que lit Tarek chaque soir ?",
        options: ["Un journal", "Un roman d'aventure", "Un livre de sport"], answer: 1,
        explainAr: "قال: Un roman d'aventure. Je le lis chaque soir." },
      { qFr: "Que faisait Dina quand elle était petite ?",
        options: ["Elle courait le soir", "Elle lisait des histoires", "Elle voyageait seule"], answer: 1,
        explainAr: "قالت بالماضي الناقص: je lisais des histoires avant de dormir." },
      { qFr: "Que ne fait jamais Dina ?",
        options: ["Lire le soir", "Se reposer", "Courir le soir"], answer: 2,
        explainAr: "قالت: Je ne cours jamais le soir، أي لا تجري أبدًا مساءً." }
    ]
  },
  writing: {
    titleAr: "فنان أو رياضي يعجبني",
    promptFr: "Présente un artiste ou un athlète que tu admires : son passé, ses habitudes et ce qu'il faut faire pour réussir comme lui.",
    promptAr: "قدّم فنانًا أو رياضيًا تعجب به: ماضيه وعاداته وما يجب فعله للنجاح مثله.",
    words: [90, 110],
    pointsAr: ["وصف الماضي بالماضي الناقص imparfait", "ضمير مفعول مباشر le / la / les", "نصيحة بـ il faut + مصدر", "عادة منفية بـ ne… jamais"],
    startersFr: ["Quand il/elle était jeune, il/elle…", "Je le/la regarde parce que…", "Pour réussir, il faut…", "Il/Elle ne… jamais."]
  },
  exam: [
    { skillAr: "قواعد: مضارع -er", qFr: "En classe, nous ___ en groupe.",
      options: ["travaille", "travaillons", "travaillez"], answer: 1,
      explainAr: "مع nous نهاية أفعال -er في المضارع هي -ons: nous travaillons." },
    { skillAr: "قواعد: imparfait للوصف", qFr: "Quand il était enfant, il ___ chaque jour.",
      options: ["dessinait", "dessinera", "dessine"], answer: 0,
      explainAr: "عادة في الماضي توصف بالماضي الناقص: il dessinait." },
    { skillAr: "قواعد: ضمير مفعول مباشر", qFr: "Ce roman est super, je ___ lis ce soir.",
      options: ["la", "les", "le"], answer: 2,
      explainAr: "roman مذكر مفرد، فضمير المفعول المباشر le ويأتي قبل الفعل." },
    { skillAr: "قواعد: ne… jamais", qFr: "Un athlète ne doit ___ oublier l'échauffement.",
      options: ["jamais", "toujours pas", "rien"], answer: 0,
      explainAr: "النفي «أبدًا» هو ne… jamais حول الفعل المصرف." },
    { skillAr: "قواعد: المستقبل القريب", qFr: "Demain, nous ___ partir en voyage.",
      options: ["allons", "sommes", "avons"], answer: 0,
      explainAr: "aller + مصدر للمستقبل القريب: nous allons partir." },
    { skillAr: "قواعد: il faut + مصدر", qFr: "Pour protéger l'environnement, il faut ___ les déchets.",
      options: ["recycle", "recycler", "recyclé"], answer: 1,
      explainAr: "بعد il faut يأتي المصدر: il faut recycler." }
  ]
},

s2: {
  titleAr: "الصف الثاني الثانوي عام وبكالوريا",
  focusAr: "وجبات متوازنة ونصيحة بالشرطية، المظهر والملابس، وقت الفراغ، مصر والضمائر الموصولة، الفصول والطقس، التكنولوجيا وضمائر المفعول",
  listening: {
    titleAr: "رسالة ونصيحة صحية",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Nadia", "Je suis fatiguée et je bois trop de soda.", "أنا متعبة وأشرب الكثير من الصودا."],
      ["Rami", "Tu devrais boire de l'eau et manger un repas équilibré.", "ينبغي أن تشربي الماء وتأكلي وجبة متوازنة."],
      ["Nadia", "Tu as raison. Je vais lui écrire un message, à ma sœur, pour cuisiner ensemble.", "أنت محق. سأكتب لها رسالة، لأختي، لنطبخ معًا."],
      ["Rami", "Bonne idée ! Et le week-end, qu'est-ce que tu fais ?", "فكرة جيدة! وفي نهاية الأسبوع، ماذا تفعلين؟"],
      ["Nadia", "J'adore visiter les lieux qui racontent l'histoire de l'Égypte.", "أعشق زيارة الأماكن التي تحكي تاريخ مصر."],
      ["Rami", "Alors, en été, nous visiterons un temple ensemble.", "إذن، في الصيف، سنزور معبدًا معًا."]
    ],
    questions: [
      { qFr: "Quel est le problème de Nadia ?",
        options: ["Elle boit trop de soda", "Elle n'aime pas l'Égypte", "Elle a perdu son téléphone"], answer: 0,
        explainAr: "قالت: je bois trop de soda، أي تشرب صودا أكثر من اللازم." },
      { qFr: "À qui Nadia va-t-elle écrire un message ?",
        options: ["À Rami", "À sa sœur", "À son professeur"], answer: 1,
        explainAr: "قالت: je vais lui écrire… à ma sœur، فضمير lui يعود على أختها." },
      { qFr: "Qu'est-ce que Nadia adore visiter ?",
        options: ["Les magasins de vêtements", "Les lieux qui racontent l'histoire de l'Égypte", "Les restaurants"], answer: 1,
        explainAr: "قالت: les lieux qui racontent l'histoire de l'Égypte، وفيها qui ضمير موصول فاعل." }
    ]
  },
  writing: {
    titleAr: "بلدي وتكنولوجيا يومي",
    promptFr: "Décris un lieu de ton pays que tu aimes et explique comment tu utilises la technologie sans en abuser.",
    promptAr: "صِف مكانًا في بلدك تحبه، واشرح كيف تستخدم التكنولوجيا دون إفراط.",
    words: [100, 130],
    pointsAr: ["ضمير موصول qui وآخر que", "نصيحة بالصيغة الشرطية conditionnel", "ضمير مفعول غير مباشر lui / leur", "فصل من السنة بـ en + فصل"],
    startersFr: ["C'est un lieu qui…", "Le monument que je préfère…", "On devrait protéger…", "Je lui envoie… / Je leur écris…"]
  },
  exam: [
    { skillAr: "قواعد: conditionnel للنصيحة", qFr: "Tu ___ manger moins de sucreries.",
      options: ["devrais", "dois hier", "devras hier"], answer: 0,
      explainAr: "النصيحة المهذبة بالصيغة الشرطية: tu devrais + مصدر." },
    { skillAr: "قواعد: ce / cette / ces", qFr: "___ chemise te va très bien.",
      options: ["Ce", "Cette", "Ces"], answer: 1,
      explainAr: "chemise مؤنثة مفردة فتأخذ cette." },
    { skillAr: "قواعد: qui موصول", qFr: "Le Nil est un fleuve ___ traverse l'Égypte.",
      options: ["que", "qui", "dont"], answer: 1,
      explainAr: "qui ضمير موصول فاعل لفعل traverse." },
    { skillAr: "قواعد: que موصول", qFr: "Le temple ___ nous visitons est très ancien.",
      options: ["qui", "où", "que"], answer: 2,
      explainAr: "que ضمير موصول مفعول به لفعل visitons." },
    { skillAr: "قواعد: en + فصل", qFr: "___ hiver, il fait froid dans le désert la nuit.",
      options: ["En", "Au", "À la"], answer: 0,
      explainAr: "مع الفصول نقول en hiver / en été / en automne، وau printemps استثناء." },
    { skillAr: "قواعد: ضمير غير مباشر", qFr: "Je ___ envoie un message à mon ami chaque jour.",
      options: ["le", "lui", "les"], answer: 1,
      explainAr: "envoyer quelque chose à quelqu'un: الشخص يأخذ lui للمفرد." }
  ]
},

s3: {
  titleAr: "الصف الثالث الثانوي عام",
  focusAr: "الرياضيون والرأي والحجاج، الذوّاقة والوصفات وen/y، المستكشفون وdont/où، المسافرون وفرضية si",
  listening: {
    titleAr: "حلم رحلة ووصفة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Farida", "Si j'avais plus de temps, je voyagerais dans le désert.", "لو كان عندي وقت أكثر، لسافرت في الصحراء."],
      ["Hassan", "Moi, je préfère la cuisine. Ce plat, tu y mets quoi ?", "أنا أفضل الطبخ. هذا الطبق، ماذا تضعين فيه؟"],
      ["Farida", "J'y mets des épices, et j'en mets très peu, du sel.", "أضع فيه بهارات، وأضع منه قليلًا جدًا، الملح."],
      ["Hassan", "Bien que ce soit épicé, je l'adore !", "رغم أنه حار، أنا أعشقه!"],
      ["Farida", "En revanche, je n'aime pas les plats trop sucrés.", "في المقابل، لا أحب الأطباق الحلوة جدًا."],
      ["Hassan", "Chacun son goût, comme les voyageurs et les gourmands !", "لكلٍّ ذوقه، كالمسافرين والذوّاقة!"]
    ],
    questions: [
      { qFr: "Que ferait Farida si elle avait plus de temps ?",
        options: ["Elle cuisinerait", "Elle voyagerait dans le désert", "Elle dormirait"], answer: 1,
        explainAr: "فرضية si + imparfait نتيجتها conditionnel: je voyagerais." },
      { qFr: "De quoi Farida met-elle très peu ?",
        options: ["Des épices", "Du sel", "Du sucre"], answer: 1,
        explainAr: "قالت: j'en mets très peu, du sel، فضمير en يعود على الملح." },
      { qFr: "Qu'est-ce que Farida n'aime pas ?",
        options: ["Les plats épicés", "Le désert", "Les plats trop sucrés"], answer: 2,
        explainAr: "قالت بعد en revanche: je n'aime pas les plats trop sucrés." }
    ]
  },
  writing: {
    titleAr: "رأيي: السفر أم الرياضة؟",
    promptFr: "Donne ton opinion : vaut-il mieux voyager ou faire du sport pour être heureux ? Argumente avec des exemples.",
    promptAr: "أبدِ رأيك: أيهما أفضل للسعادة، السفر أم الرياضة؟ احتج بأمثلة.",
    words: [130, 160],
    pointsAr: ["رأي واضح وحجتان وخاتمة", "bien que + subjonctif", "فرضية si + imparfait ثم conditionnel", "رابط معارضة مثل en revanche"],
    startersFr: ["À mon avis,…", "Bien que ce soit…, je pense que…", "Si j'avais…, je…", "En revanche,… / En conclusion,…"]
  },
  exam: [
    { skillAr: "قواعد: bien que + subjonctif", qFr: "Bien qu'il ___ fatigué, le sportif continue.",
      options: ["est", "soit", "sera"], answer: 1,
      explainAr: "بعد bien que نستخدم الـ subjonctif: bien qu'il soit." },
    { skillAr: "قواعد: ضمير en", qFr: "— Tu mets du sucre dans le thé ? — Oui, j'___ mets un peu.",
      options: ["y", "en", "le"], answer: 1,
      explainAr: "en يحل محل du sucre مع كمية un peu." },
    { skillAr: "قواعد: ضمير y", qFr: "— Tu vas au marché ? — Oui, j'___ vais à midi.",
      options: ["en", "le", "y"], answer: 2,
      explainAr: "y يحل محل au marché كمكان: j'y vais." },
    { skillAr: "قواعد: dont موصول", qFr: "C'est l'oasis ___ je te parle depuis hier.",
      options: ["dont", "que", "qui"], answer: 0,
      explainAr: "parler de quelque chose، فالضمير الموصول dont." },
    { skillAr: "قواعد: où موصول", qFr: "La ville ___ il est né se trouve près du Nil.",
      options: ["dont", "où", "que"], answer: 1,
      explainAr: "où ضمير موصول للمكان: la ville où il est né." },
    { skillAr: "قواعد: فرضية si", qFr: "Si nous avions un passeport, nous ___.",
      options: ["voyagerons hier", "voyagions demain", "voyagerions"], answer: 2,
      explainAr: "si + imparfait يقابلها conditionnel في النتيجة: nous voyagerions." }
  ]
},

a1: {
  titleAr: "الصف الأول الثانوي أزهري",
  focusAr: "تقديم النفس، العائلة والمعهد، اليوم في المعهد بالأفعال الانعكاسية، الهوايات المفضلة",
  listening: {
    titleAr: "طالب جديد في المعهد",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Le professeur", "Bonjour, présente-toi à la classe.", "مرحبًا، قدّم نفسك للفصل."],
      ["Bilal", "Je m'appelle Bilal, j'ai quinze ans et j'habite à Tanta.", "اسمي بلال، عمري خمس عشرة سنة وأسكن في طنطا."],
      ["Le professeur", "À quelle heure te lèves-tu ?", "في أي ساعة تستيقظ؟"],
      ["Bilal", "Je me lève à cinq heures, puis je révise mes leçons.", "أستيقظ في الخامسة، ثم أراجع دروسي."],
      ["Le professeur", "Et tes loisirs ?", "وهواياتك؟"],
      ["Bilal", "J'adore la lecture et je joue au football avec mon frère.", "أعشق القراءة وألعب كرة القدم مع أخي."]
    ],
    questions: [
      { qFr: "Quel âge a Bilal ?",
        options: ["Quatorze ans", "Quinze ans", "Seize ans"], answer: 1,
        explainAr: "قال: j'ai quinze ans، أي عمره خمس عشرة سنة." },
      { qFr: "À quelle heure Bilal se lève-t-il ?",
        options: ["À cinq heures", "À six heures", "À sept heures"], answer: 0,
        explainAr: "قال: Je me lève à cinq heures." },
      { qFr: "Avec qui joue-t-il au football ?",
        options: ["Avec son professeur", "Avec son ami", "Avec son frère"], answer: 2,
        explainAr: "قال: je joue au football avec mon frère، أي مع أخيه." }
    ]
  },
  writing: {
    titleAr: "يومي في المعهد",
    promptFr: "Présente-toi et décris ta journée à l'institut et ton loisir préféré.",
    promptAr: "قدّم نفسك وصِف يومك في المعهد وهوايتك المفضلة.",
    words: [60, 80],
    pointsAr: ["الاسم والعمر والمدينة", "فعلان انعكاسيان في اليوم", "شخص من العائلة بـ mon / ma", "هواية بـ adorer أو jouer à / faire de"],
    startersFr: ["Je m'appelle… et j'ai… ans.", "Je me lève à… puis je…", "Mon père / Ma mère…", "Mon loisir préféré est…"]
  },
  exam: [
    { skillAr: "قواعد: العمر بـ avoir", qFr: "Je ___ seize ans.",
      options: ["suis", "ai", "vais"], answer: 1,
      explainAr: "العمر بالفرنسية بـ avoir: j'ai seize ans." },
    { skillAr: "قواعد: mon / ma", qFr: "Voici ___ mère et ___ père.",
      options: ["mon / ma", "ma / mon", "mes / mes"], answer: 1,
      explainAr: "mère مؤنثة فتأخذ ma، وpère مذكر فيأخذ mon." },
    { skillAr: "قواعد: الأفعال الانعكاسية", qFr: "Le soir, nous ___ à dix heures.",
      options: ["couchons", "nous couchons", "se couchent"], answer: 1,
      explainAr: "الفعل se coucher انعكاسي، ومع nous: nous nous couchons." },
    { skillAr: "قواعد: jouer à", qFr: "Ils jouent ___ football après les cours.",
      options: ["au", "du", "de la"], answer: 0,
      explainAr: "jouer à + le football تصبح jouer au football." },
    { skillAr: "قواعد: faire de", qFr: "Elle fait ___ natation le vendredi.",
      options: ["au", "de la", "à la"], answer: 1,
      explainAr: "faire de + la natation تصبح faire de la natation." },
    { skillAr: "قواعد: adorer + مصدر", qFr: "J'adore ___ des livres le soir.",
      options: ["lis", "lire", "lu"], answer: 1,
      explainAr: "بعد adorer يأتي المصدر: adorer lire." }
  ]
},

a2: {
  titleAr: "الصف الثاني الثانوي أزهري",
  focusAr: "حكاية ذكرى بالماضيين، الصحة وشرط si، حماية البيئة وil faut que، الإعلام والتحقق من الخبر",
  listening: {
    titleAr: "خبر على الهاتف",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Sami", "Regarde ! On dit que l'institut fermera demain.", "انظر! يقولون إن المعهد سيغلق غدًا."],
      ["Mariam", "Attends, vérifie la source avant de partager.", "انتظر، تحقق من المصدر قبل المشاركة."],
      ["Sami", "C'est un message sans nom…", "إنها رسالة بلا اسم…"],
      ["Mariam", "Alors c'est peut-être une rumeur. Il faut que nous soyons prudents.", "إذن ربما هي إشاعة. يجب أن نكون حذرين."],
      ["Sami", "Tu as raison. Si l'information est vraie, l'institut l'annoncera.", "أنت محقة. إن كان الخبر صحيحًا، سيعلنه المعهد."],
      ["Mariam", "Exactement : vérifier d'abord, partager ensuite.", "بالضبط: التحقق أولًا، والمشاركة بعد ذلك."]
    ],
    questions: [
      { qFr: "Que dit le message reçu par Sami ?",
        options: ["L'institut fermera demain", "Il y a un examen demain", "Le professeur est malade"], answer: 0,
        explainAr: "الرسالة تقول: l'institut fermera demain، أي سيغلق المعهد غدًا." },
      { qFr: "Pourquoi Mariam demande-t-elle de vérifier ?",
        options: ["Parce que le message est long", "Parce que la source est inconnue", "Parce qu'elle déteste les téléphones"], answer: 1,
        explainAr: "الرسالة بلا اسم، فالمصدر مجهول وقد تكون إشاعة." },
      { qFr: "Selon Mariam, que faut-il faire d'abord ?",
        options: ["Partager vite", "Vérifier l'information", "Éteindre le téléphone"], answer: 1,
        explainAr: "قالت: vérifier d'abord, partager ensuite." }
    ]
  },
  writing: {
    titleAr: "ذكرى لا تُنسى وبيئتي",
    promptFr: "Raconte un souvenir inoubliable, puis explique ce qu'il faut faire pour protéger l'environnement.",
    promptAr: "احكِ ذكرى لا تُنسى، ثم اشرح ما يجب فعله لحماية البيئة.",
    words: [100, 130],
    pointsAr: ["وصف بالماضي الناقص وحدث مفاجئ بالماضي المركب", "روابط d'abord / ensuite / enfin", "il faut que + subjonctif", "شرط si + مضارع ثم مستقبل"],
    startersFr: ["Autrefois, je… Soudain,…", "D'abord,… ensuite,… enfin,…", "Il faut que nous…", "Si nous protégeons…, nous…"]
  },
  exam: [
    { skillAr: "قواعد: ماضيان معًا", qFr: "Pendant que je dormais, le téléphone ___.",
      options: ["a sonné", "sonnera", "sonne demain"], answer: 0,
      explainAr: "الخلفية بالماضي الناقص dormais والحدث المفاجئ بالماضي المركب a sonné." },
    { skillAr: "قواعد: si + مضارع", qFr: "Si tu dors bien, tu ___ en forme demain.",
      options: ["serais", "seras", "étais"], answer: 1,
      explainAr: "si + مضارع نتيجتها مستقبل: tu seras en forme." },
    { skillAr: "قواعد: il faut que + subjonctif", qFr: "Il faut que nous ___ l'eau.",
      options: ["économisons", "économiser", "économisions"], answer: 2,
      explainAr: "بعد il faut que نستخدم الـ subjonctif: que nous économisions." },
    { skillAr: "مفردات: الإعلام", qFr: "Une information fausse qui circule vite est une ___.",
      options: ["source", "rumeur", "preuve"], answer: 1,
      explainAr: "rumeur تعني «إشاعة»، وهي خبر غير مؤكد ينتشر بسرعة." },
    { skillAr: "قواعد: imparfait للعادة", qFr: "Autrefois, les enfants ___ dehors chaque jour.",
      options: ["jouaient", "joueront", "jouent"], answer: 0,
      explainAr: "عادة قديمة متكررة توصف بالماضي الناقص: ils jouaient." },
    { skillAr: "روابط: pourtant", qFr: "Il est fatigué, ___ il continue à réviser.",
      options: ["parce que", "pourtant", "donc hier"], answer: 1,
      explainAr: "pourtant تعني «ومع ذلك» وتفيد المعارضة بين التعب والاستمرار." }
  ]
},

a3: {
  titleAr: "الصف الثالث الثانوي أزهري",
  focusAr: "التراث المصري والضمائر الموصولة، نقل كلام الآخرين، النجاح في الدراسة والـ subjonctif، الدفاع عن الرأي والحجاج",
  listening: {
    titleAr: "نقاش حول التراث والدراسة",
    instructionAr: "استمع إلى الحوار أو اقرأه بصوت عالٍ، ثم اختر الإجابة الصحيحة.",
    dialogue: [
      ["Le professeur", "Hier, le guide a dit qu'il nous montrerait un temple antique.", "أمس قال المرشد إنه سيرينا معبدًا أثريًا."],
      ["Yasmine", "C'est le temple dont tout le monde parle ?", "هل هو المعبد الذي يتحدث عنه الجميع؟"],
      ["Le professeur", "Oui, celui où les inscriptions racontent notre civilisation.", "نعم، ذاك الذي تحكي نقوشه حضارتنا."],
      ["Yasmine", "Je veux que nous protégions ce patrimoine.", "أريد أن نحمي هذا التراث."],
      ["Le professeur", "À mon avis, le connaître aide aussi à réussir ses études.", "في رأيي، معرفته تساعد أيضًا على النجاح في الدراسة."],
      ["Yasmine", "En conclusion, protéger le passé prépare l'avenir.", "في الختام، حماية الماضي تُعدّ للمستقبل."]
    ],
    questions: [
      { qFr: "Qu'est-ce que le guide a dit hier ?",
        options: ["Qu'il montrerait un temple antique", "Qu'il fermerait le musée", "Qu'il annulerait l'examen"], answer: 0,
        explainAr: "كلام منقول بالماضي: il a dit qu'il nous montrerait un temple antique." },
      { qFr: "Que veut Yasmine ?",
        options: ["Voyager seule", "Que nous protégions le patrimoine", "Quitter l'institut"], answer: 1,
        explainAr: "قالت: Je veux que nous protégions ce patrimoine، وبعد vouloir que يأتي subjonctif." },
      { qFr: "Selon le professeur, à quoi aide la connaissance du patrimoine ?",
        options: ["À réussir ses études", "À éviter les examens", "À gagner de l'argent"], answer: 0,
        explainAr: "قال: le connaître aide aussi à réussir ses études." }
    ]
  },
  writing: {
    titleAr: "أدافع عن رأيي",
    promptFr: "Défends ton opinion : faut-il protéger le patrimoine égyptien avant de construire du nouveau ? Argumente et conclus.",
    promptAr: "دافع عن رأيك: هل يجب حماية التراث المصري قبل بناء الجديد؟ احتج واختم.",
    words: [130, 160],
    pointsAr: ["رأي وحجتان وحجة مضادة وخاتمة", "ضميران موصولان من qui / que / dont / où", "vouloir que أو il faut que + subjonctif", "نقل قول بـ il a dit que"],
    startersFr: ["À mon avis,…", "D'abord,… Ensuite,…", "Certains disent que…, mais…", "En conclusion,…"]
  },
  exam: [
    { skillAr: "قواعد: dont موصول", qFr: "C'est la civilisation ___ nous sommes fiers.",
      options: ["dont", "que", "qui"], answer: 0,
      explainAr: "être fier de quelque chose، فالضمير الموصول dont." },
    { skillAr: "قواعد: où موصول", qFr: "Le musée ___ se trouve cette statue est au Caire.",
      options: ["dont", "où", "que"], answer: 1,
      explainAr: "où ضمير موصول للمكان: le musée où se trouve…" },
    { skillAr: "قواعد: كلام منقول", qFr: "Il a dit : « Je viendrai demain. » → Il a dit qu'il viendrait ___.",
      options: ["demain", "le lendemain", "la veille"], answer: 1,
      explainAr: "في الكلام المنقول بالماضي تصبح demain هي le lendemain." },
    { skillAr: "قواعد: demander si", qFr: "Elle m'a demandé ___ je révisais chaque jour.",
      options: ["que", "si", "dont"], answer: 1,
      explainAr: "السؤال المنقول بنعم/لا يُنقل بـ demander si." },
    { skillAr: "قواعد: vouloir que + subjonctif", qFr: "Je veux que tu ___ ton examen.",
      options: ["réussis", "réussisses", "réussir"], answer: 1,
      explainAr: "بعد vouloir que نستخدم الـ subjonctif: que tu réussisses." },
    { skillAr: "حجاج: الخاتمة", qFr: "Pour terminer un texte d'opinion, on écrit :",
      options: ["D'abord,…", "En conclusion,…", "Par exemple,…"], answer: 1,
      explainAr: "en conclusion تعني «في الختام» وتُنهي نص الرأي." }
  ]
}

};
