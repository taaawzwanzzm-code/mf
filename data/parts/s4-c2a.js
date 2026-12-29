/* Section-exam audit (build269): grammar quiz items get a 4th option
   (was 3: 33% guessing, correct uniquely longest in 54% of B2 items)
   and the level gram75 quiz items are appended to unit quiz arrays so
   the section grammar exam draws 20 from ~39, not 20 from 24 (retake
   overlap was ~16.7/20). Appended items sit after the first two, so
   lesson grammar steps are unchanged. */
window.MF_STAGE4=Object.assign(window.MF_STAGE4||{},{
 "C2-1": {
  "titleFr": "La nuance et les figures de style",
  "objective": "في نهاية الوحدة هتقدر تقرأ النص الأدبي والحجاجي الرفيع وتفكّ طبقاته: المعنى الصريح، والمعنى المضمر، والإيحاء، وتختار بنفسك بين صيغ الـsubjonctif الأربع حسب الزمن والمستوى الأسلوبي، من غير ما تبالغ في استعمال الصيغ الأدبية في كلام عادي.",
  "explain": "فخاخ الأسلوب الرفيع: الـlitote بتقول أقل عشان تفهّم أكتر (ce n’est pas mal = ممتاز)، عكس الـhyperbole اللي بتضخّم. والـeuphémisme بيلطّف الحقيقة المؤلمة (il nous a quittés = مات)، أما الـpériphrase فبتستبدل الكلمة بوصفها (le roi des animaux). وellipse ليها معنيين: حذف كلمات مفهومة من السياق، وشكل هندسي بيضاوي. وanaphore تكرار في أول الجمل، مش الضمير العائد في النحو. وimplicite صفة واسم مذكر: l’implicite. وخلي بالك: connotation إيحاء مصاحب، وdénotation المعنى الحرفي؛ الخلط بينهم بيبوّظ تحليل أي نص C2.",
  "vocab": {
   "nuance": ["/ny.ɑ̃s/", "Entre « courageux » et « téméraire », la nuance tient à la mesure du risque.", "الفرق الدقيق بين «شجاع» و«متهوّر» بيكمن في تقدير الخطر."],
   "sous-entendu": ["/su.zɑ̃.tɑ̃.dy/", "Son compliment cachait un sous-entendu que tout le monde a saisi.", "مجاملته كانت مخبية معنى مضمر الكل فهمه."],
   "euphémisme": ["/ø.fe.mism/", "Dire « il nous a quittés » est un euphémisme pour annoncer un décès.", "قول «لقد فارقنا» تلطيف لفظي لإعلان وفاة."],
   "périphrase": ["/pe.ʁi.fʁaz/", "« Le toit du monde » est une périphrase qui désigne l’Himalaya.", "«سقف العالم» كناية وصفية بتشير للهيمالايا."],
   "ellipse": ["/e.lips/", "« Moi, fatigué ? Jamais ! » : l’ellipse du verbe rend la réponse plus vive.", "«أنا، تعبان؟ أبدًا!» حذف الفعل بيخلي الرد أسرع وأقوى."],
   "anaphore": ["/a.na.fɔʁ/", "L’anaphore « je rêve d’un monde où… » rythme tout le discours.", "تكرار «أحلم بعالمٍ فيه…» في أول الجمل بيضبط إيقاع الخطاب كله."],
   "oxymore": ["/ɔk.si.mɔʁ/", "« Une douce violence » est un oxymore qui heurte et séduit à la fois.", "«عنفٌ رقيق» تناقض لفظي بيصدم ويجذب في نفس الوقت."],
   "hyperbole": ["/i.pɛʁ.bɔl/", "« Je meurs de faim » est une hyperbole, non un diagnostic.", "«أموت من الجوع» مبالغة، مش تشخيص طبي."],
   "litote": ["/li.tɔt/", "« Ce n’est pas mal du tout » est une litote qui vaut un éloge.", "«مش وحش خالص» تقليل لفظي بيساوي مدحًا كبيرًا."],
   "métonymie": ["/me.tɔ.ni.mi/", "« Boire un verre » est une métonymie : le contenant pour le contenu.", "«شرب كوبًا» مجاز مرسل: الوعاء بدل المحتوى."],
   "allusion": ["/a.ly.zjɔ̃/", "Son allusion à Icare avertissait discrètement les ambitieux.", "تلميحه لإيكاروس كان بيحذّر الطموحين بهدوء."],
   "connotation": ["/kɔ.nɔ.ta.sjɔ̃/", "« Foyer » a une connotation de chaleur que « logement » n’a pas.", "كلمة «بيت/موقد» ليها إيحاء دفء مش موجود في «سكن»."],
   "implicite": ["/ɛ̃.pli.sit/", "L’implicite de sa remarque était plus blessant que ses mots.", "المضمر في ملاحظته كان أجرح من كلماته نفسها."],
   "subtilité": ["/syp.ti.li.te/", "La subtilité de son ironie échappe aux lecteurs pressés.", "رقة سخريته ودقتها بتفوت القرّاء المستعجلين."],
   "concision": ["/kɔ̃.si.zjɔ̃/", "La concision n’exclut ni la nuance ni l’élégance.", "الإيجاز مش بيستبعد لا الدقة ولا الأناقة."]
  },
  "grammar": {
   "title": "Le subjonctif : choix stylistique entre les quatre formes",
   "titleAr": "الـsubjonctif: اختيار أسلوبي بين الصيغ الأربع (إتقان ما تعرّفت عليه في C1)",
   "when": "في C2 مش بس تعرف إمتى الـsubjonctif واجب (إرادة، شك، مشاعر، حكم، روابط زي bien que وpour que)، لازم تختار صيغته: présent لحدث متزامن أو لاحق، passé لحدث سابق على لحظة الحكم، وimparfait وplus-que-parfait في السرد الأدبي لما الفعل الرئيسي في الماضي ولما عايز مستوى كلاسيكي رفيع. في الكلام اليومي والصحافة الحديثة، الصيغتين الأخيرتين بيتراجعوا لصالح présent/passé حتى مع ماضٍ رئيسي، وده اختيار أسلوبي مش غلطة.",
   "form": "présent: que je parle, que nous parlions. passé: subjonctif présent من avoir/être + participe passé: que j’aie parlé, qu’elle soit partie. imparfait: من جذع passé simple للضمير tu + نهايات -sse: que je parlasse, qu’il fût, que nous fussions, qu’ils eussent. plus-que-parfait: subjonctif imparfait من avoir/être + participe passé: que j’eusse parlé, qu’elle fût partie. توافق الأزمنة الأدبي: Il voulait que je vinsse (متزامن) / que je fusse venu (سابق). أما الحديث: Il voulait que je vienne / que je sois venu.",
   "examples": [
    {"t": "Bien qu’il ait nuancé son propos, le sous-entendu demeurait blessant.", "ar": "رغم إنه خفّف كلامه بدقة، المعنى المضمر فضل جارحًا. (passé: حدث سابق)"},
    {"t": "Elle exigeait que l’on fût d’une concision absolue.", "ar": "كانت بتطالب بإيجاز مطلق. (imparfait أدبي بعد ماضٍ رئيسي)"},
    {"t": "Je doutais qu’il eût saisi l’allusion avant mon explication.", "ar": "كنت شاكك إنه فهم التلميح قبل شرحي. (plus-que-parfait: سابق على الشك الماضي)"}
   ],
   "mistakes": [
    {"w": "Il fallait que tu viens hier.", "r": "Il fallait que tu vinsses hier. (littéraire) / Il fallait que tu viennes hier. (courant)", "why": "الـindicatif viens غلط بعد falloir que؛ الأدبي vinsses والحديث viennes، والاتنين مقبولين حسب المستوى."},
    {"w": "Bien qu’il eût raison, je le contredis chaque jour au bureau.", "r": "Bien qu’il ait raison, je le contredis chaque jour au bureau.", "why": "الصيغة الكلاسيكية eût في سياق يومي حاضر بتبان متكلّفة ومصطنعة؛ الأسلوب لازم يناسب المقام."},
    {"w": "Je suis content que tu aies venu me voir.", "r": "Je suis content que tu sois venu me voir.", "why": "venir بياخد être في الـsubjonctif passé: que tu sois venu، مش aies venu."}
   ],
   "quiz": [
    {"q": "Dans un roman classique : « Il craignait que la lettre ne ___ jamais. » (arriver)", "o": ["arrivât", "arrive", "arrivera", "arrivassent"], "a": 0, "why": "سرد كلاسيكي وفعل رئيسي ماضٍ وحدث متزامن: subjonctif imparfait arrivât."},
    {"q": "« Je regrette que vous ___ cette allusion hier. » (manquer)", "o": ["manquiez", "ayez manqué", "eussiez manqué", "ayez manquées"], "a": 1, "why": "حكم حاضر على حدث ماضٍ سابق: subjonctif passé ayez manqué."}
   ,{"q":"Quelle phrase est au passé surcomposé ?","o":["Il avait fini avant midi.","Il eut fini avant midi.","Il a eu fini avant midi.","Il aura fini avant midi."],"a":2,"why":"a eu fini: مساعد في الماضي المركب + اسم مفعول."},{"q":"« Tu es enfin arrivé ! » suppose que…","o":["l'attente a été longue","c'est la première visite","il est en avance","personne ne l'attendait"],"a":0,"why":"enfin بتفترض انتظارًا طويلًا."}]
  },
  "dialogue": [
   {"fr": "Ton éditorial est d’une concision rare, mais le sous-entendu final m’échappe.", "ar": "افتتاحيتك موجزة بشكل نادر، بس المعنى المضمر في آخرها فاتني."},
   {"fr": "C’était une allusion à son discours : je voulais qu’il la saisît sans que je la nommasse.", "ar": "كان تلميح لخطابه: كنت عايزه يفهمه من غير ما أسمّيه صراحة."},
   {"fr": "Une litote, alors ? Tu dis moins pour suggérer davantage.", "ar": "تقليل لفظي يعني؟ بتقول أقل عشان توحي بأكتر."},
   {"fr": "Exactement. L’hyperbole aurait trahi la subtilité du propos.", "ar": "بالظبط. المبالغة كانت هتخون دقة الكلام."},
   {"fr": "Bien que ton euphémisme adoucisse le jugement, l’implicite reste sévère.", "ar": "رغم إن تلطيفك بيخفف الحكم، المضمر لسه قاسي."},
   {"fr": "Je doute qu’un lecteur attentif s’y trompe : la connotation est claire.", "ar": "أشك إن قارئ منتبه يتلخبط: الإيحاء واضح."},
   {"fr": "Et cette anaphore, « nous savons, nous savons », donne au texte son souffle.", "ar": "والتكرار ده «نحن نعلم، نحن نعلم» بيدي النص نَفَسه."},
   {"fr": "À condition qu’elle ne devienne pas un procédé mécanique, oui.", "ar": "بشرط ما يبقاش أسلوب ميكانيكي، أيوه."}
  ],
  "reading": {
   "fr": "On loue souvent la concision des grands stylistes, comme si elle n’était qu’une économie de mots. Elle est bien davantage : un art de la nuance. Par une litote, l’auteur feint de reculer pour mieux frapper ; par une ellipse, il laisse au lecteur le soin de combler le silence ; par une allusion, il convoque tout un passé sans l’expliquer. Encore faut-il que ces figures ne soient pas des ornements plaqués, mais la forme même de la pensée. Le sous-entendu n’a de force que si l’implicite demeure lisible, et l’hyperbole ne convainc que si elle avoue son excès. La subtilité, en somme, n’est pas l’obscurité : c’est la précision poussée jusqu’à l’invisible, là où chaque connotation compte et où rien n’est dit au hasard.",
   "ar": "كثيرًا ما يُمدح إيجاز كبار الأسلوبيين كأنه مجرد اقتصاد في الكلمات، وهو أكثر من ذلك بكثير: فنّ الدقة والفروق الخفيفة. بالتقليل اللفظي يتظاهر الكاتب بالتراجع ليصيب بدقة أكبر، وبالحذف يترك للقارئ ملء الصمت، وبالتلميح يستدعي ماضيًا كاملًا دون شرحه. لكن لا بد ألا تكون هذه الصور زخارف ملصقة، بل شكل الفكر نفسه. فالمعنى المضمر لا قوة له إلا إذا بقي مفهومًا وقابلًا للإدراك، والمبالغة لا تقنع إلا إذا اعترفت بإفراطها. الدقة الرقيقة، باختصار، ليست غموضًا: إنها الدقة مدفوعة إلى حد اللامرئي، حيث لكل إيحاء وزن ولا يُقال شيء عبثًا."
  },
  "writing": {
   "prompt": "اكتب فقرة نقدية (حوالي ٧ جمل) تحلّل فيها أسلوب خطاب أو مقال: اذكر صورتين بلاغيتين على الأقل، وفرّق بين المعنى الصريح والمضمر، واستخدم subjonctif passé مرة وصيغة أدبية (imparfait أو plus-que-parfait) مرة في سياق سردي مناسب.",
   "model": "Ce discours séduit d’abord par sa concision : chaque phrase semble pesée au trébuchet. L’orateur recourt à l’anaphore pour rythmer son propos, mais il évite l’hyperbole qui l’aurait discrédité. Bien qu’il ait multiplié les euphémismes, l’implicite de son attaque n’échappe à personne. On sentait qu’il voulait que l’auditoire comprît sans qu’il eût à nommer son adversaire. Cette litote finale, d’une subtilité rare, vaut toutes les invectives. Encore fallait-il que la nuance fût perçue, et elle le fut. L’éloquence véritable ne crie pas : elle suggère, puis elle laisse le silence conclure."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la litote</span>؟", "options": ["المبالغة المضخّمة", "التقليل اللفظي للإيحاء بالأكثر", "تكرار أول الجمل", "الوعاء بدل المحتوى"], "answer": 1, "why": "الـlitote بتقول أقل عشان تفهّم أكتر، عكس الـhyperbole."},
   {"q": "إزاي تقول «المعنى المضمر» بالفرنساوي؟", "options": ["la périphrase", "le sous-entendu", "l’oxymore", "la concision"], "answer": 1, "why": "المعنى المضمر هو le sous-entendu، وقريب منه l’implicite."},
   {"q": "<span class=\"fr\" lang=\"fr\">Bien qu’elle ___ son propos, l’allusion restait claire. (nuancer, antériorité)</span> — اختر الصح:", "options": ["ait nuancé", "nuance", "nuancerait"], "answer": 0, "why": "bien que + حدث سابق على الحكم: subjonctif passé ait nuancé."},
   {"q": "في سرد كلاسيكي: <span class=\"fr\" lang=\"fr\">Il exigeait que nous ___ présents.</span> — الصيغة الأدبية:", "options": ["soyons", "fussions", "serions"], "answer": 1, "why": "بعد ماضٍ رئيسي في الأسلوب الكلاسيكي: que nous fussions، وهي subjonctif imparfait من être."},
   {"q": "أي جملة أنسب لمحادثة يومية حديثة؟", "options": ["Il fallait que tu vinsses au bureau.", "Il fallait que tu viennes au bureau.", "Il fallait que tu viens au bureau."], "answer": 1, "why": "في الاستعمال الحديث viennes طبيعية؛ vinsses أدبية متكلّفة في المكتب، وviens غلط نحويًا."},
   {"q": "<span class=\"fr\" lang=\"fr\">« Une obscure clarté »</span> — دي صورة إيه؟", "options": ["métonymie", "oxymore", "ellipse", "périphrase"], "answer": 1, "why": "جمع متناقضين في تركيب واحد هو الـoxymore."},
   {"q": "في الحوار، ليه الكاتب تجنّب المبالغة؟", "options": ["عشان النص يطول", "عشان ما تخونش دقة كلامه", "عشان القارئ ما يفهمش", "عشان يخفي التلميح تمامًا"], "answer": 1, "why": "قال: l’hyperbole aurait trahi la subtilité du propos."},
   {"q": "حسب القراءة، الدقة الرقيقة <span class=\"fr\" lang=\"fr\">la subtilité</span> هي إيه؟", "options": ["غموض مقصود", "دقة مدفوعة لحد اللامرئي", "اقتصاد كلمات بس", "زخرفة ملصقة"], "answer": 1, "why": "النص: la précision poussée jusqu’à l’invisible، ومش obscurité."},
   {"q": "أي جملة صح؟", "options": ["Je doutais qu’il eût compris avant mon explication, dans ce récit au passé.", "Je doute qu’il comprend avant mon explication, dans ce récit au passé.", "Je doute qu’il comprendra avant mon explication, dans ce récit au passé."], "answer": 0, "why": "سابق على شك ماضٍ في سرد أدبي: subjonctif plus-que-parfait eût compris."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">ellipse</span> في تحليل الأسلوب معناها إيه؟", "options": ["شكل بيضاوي بس", "حذف عناصر مفهومة من السياق", "تلطيف الحقيقة", "تكرار الأصوات"], "answer": 1, "why": "في الأسلوب ellipse حذف مفهوم من السياق؛ المعنى الهندسي معنى تاني."},
   {"q": "ما الفرق بين <span class=\"fr\" lang=\"fr\">connotation</span> والمعنى الحرفي؟", "options": ["مفيش فرق", "الإيحاء المصاحب مقابل المعنى الحرفي", "الإيحاء هو المعنى الحرفي", "الاتنين صور بلاغية"], "answer": 1, "why": "connotation إيحاء مصاحب، وdénotation المعنى الحرفي."},
   {"q": "<span class=\"fr\" lang=\"fr\">Pour que la nuance ___ perçue, il faut relire lentement. (être)</span> — اختر الصح:", "options": ["est", "soit", "sera"], "answer": 1, "why": "pour que بتفرض الـsubjonctif présent: qu’elle soit perçue."},
   {"type": "input", "q": "اكتب صيغة الـ<span class=\"fr\" lang=\"fr\">subjonctif imparfait</span> من <span class=\"fr\" lang=\"fr\">être</span> مع <span class=\"fr\" lang=\"fr\">il</span> في: <span class=\"fr\" lang=\"fr\">Il voulait qu’il ___ discret.</span> — كلمة واحدة:", "accept": ["fût"], "why": "الصيغة الأدبية: qu’il fût discret."},
   {"type": "input", "q": "اكتب كلمة معناها «المبالغة» بالفرنساوي (من غير أداة):", "accept": ["hyperbole", "l’hyperbole"], "why": "الإجابة: l’hyperbole /i.pɛʁ.bɔl/."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la nuance", "la concision", "la subtilité", "l’allusion"], "answer": 0, "why": "الكلمة هي la nuance ومعناها الفرق الدقيق.", "audioBase": "nuance"}
  ]
 },
 "C2-2": {
  "titleFr": "L’esprit critique et le raisonnement",
  "objective": "في نهاية الوحدة هتقدر تحلّل حجة وتكشف مغالطاتها بدقة، وتميّز بين الموضوعية والحياد، وتقرأ وتكتب سردًا أدبيًا بالـpassé simple بصيغه الشاذة من غير ما تستعمله في كلام شفهي عادي.",
  "explain": "فخاخ التفكير النقدي: objectivité التزام بالوقائع والأدلة، أما impartialité فهي عدم الانحياز لطرف؛ ممكن تكون محايدًا بين طرفين وغلطان في الوقائع. وamalgame خلط متعمّد أو مهمل بين قضيتين مختلفتين لتشويه واحدة بالأخرى. وpétition de principe إنك تفترض في المقدمة نفس اللي عايز تثبته. وrecul مش تراجع جسدي بس؛ prendre du recul يعني تبعد ذهنيًا عشان تحكم بهدوء. وpréjugé مذكر، وsophisme مذكر رغم نهايته. وفي السرد: passé simple للحدث المكتمل في الحكاية، وimparfait للخلفية والوصف؛ الخلط بينهم بيهدّ إيقاع النص.",
  "vocab": {
   "discernement": ["/di.sɛʁ.nə.mɑ̃/", "Son discernement lui permet de distinguer l’essentiel de l’accessoire.", "بصيرته وتمييزه بيخلوه يفرّق بين الجوهري والهامشي."],
   "lucidité": ["/ly.si.di.te/", "Elle a analysé son échec avec une lucidité sans complaisance.", "حلّلت فشلها بوضوح رؤية من غير مجاملة لنفسها."],
   "recul": ["/ʁə.kyl/", "Prendre du recul avant de répondre évite bien des regrets.", "أخذ مسافة ذهنية قبل الرد بيجنّب ندم كتير."],
   "remise en question": ["/ʁə.miz ɑ̃ kɛs.tjɔ̃/", "Toute remise en question sincère commence par ses propres certitudes.", "أي إعادة نظر صادقة بتبدأ من يقينيات صاحبها نفسه."],
   "préjugé": ["/pʁe.ʒy.ʒe/", "Un préjugé dispense de regarder les faits, et c’est son danger.", "الحكم المسبق بيعفي صاحبه من النظر في الوقائع، وده خطره."],
   "stéréotype": ["/ste.ʁe.ɔ.tip/", "Le stéréotype remplace une personne réelle par une image toute faite.", "الصورة النمطية بتستبدل شخصًا حقيقيًا بصورة جاهزة."],
   "objectivité": ["/ɔb.ʒɛk.ti.vi.te/", "L’objectivité exige des preuves vérifiables, pas des impressions.", "الموضوعية بتطلب أدلة قابلة للتحقق، مش انطباعات."],
   "subjectivité": ["/syb.ʒɛk.ti.vi.te/", "Reconnaître sa subjectivité est déjà un pas vers la rigueur.", "الاعتراف بذاتيتك خطوة أصلًا نحو الدقة."],
   "impartialité": ["/ɛ̃.paʁ.sja.li.te/", "L’impartialité du juge ne signifie pas l’indifférence aux faits.", "حياد القاضي مش معناه اللامبالاة بالوقائع."],
   "sophisme": ["/sɔ.fism/", "Ce sophisme flatte l’auditoire au lieu de le convaincre.", "المغالطة دي بتتملّق الجمهور بدل ما تقنعه."],
   "syllogisme": ["/si.lɔ.ʒism/", "Un syllogisme peut être formellement correct et matériellement faux.", "القياس المنطقي ممكن يكون سليم الشكل وباطل المضمون."],
   "pétition de principe": ["/pe.ti.sjɔ̃ də pʁɛ̃.sip/", "Prouver Dieu par l’Écriture, puis l’Écriture par Dieu, est une pétition de principe.", "إثبات الله بالنص ثم النص بالله مصادرة على المطلوب."],
   "amalgame": ["/a.mal.ɡam/", "Confondre critique et trahison est un amalgame commode.", "الخلط بين النقد والخيانة خلط مريح ومقصود."],
   "contre-argument": ["/kɔ̃.tʁaʁ.ɡy.mɑ̃/", "Un bon contre-argument renforce parfois la thèse qu’il éprouve.", "الحجة المضادة الجيدة أحيانًا بتقوّي الأطروحة اللي بتختبرها."],
   "esprit critique": ["/ɛs.pʁi kʁi.tik/", "L’esprit critique doute d’abord de ce qui le conforte.", "العقل النقدي بيشك أولًا في اللي بيريحه ويؤيده."]
  },
  "grammar": {
   "title": "Le passé simple, temps du récit littéraire",
   "titleAr": "الماضي البسيط: زمن السرد الأدبي وصيغه الشاذة",
   "when": "الـpassé simple زمن الحكاية المكتوبة: حدث مكتمل، محدد، بيحرّك السرد لقدام، خصوصًا بضمير الغائب في الرواية والتاريخ والخرافة. الخلفية والعادة والوصف بالـimparfait، والحدث الأسبق بالـplus-que-parfait. في الكلام الشفهي اليومي بيحل محله الـpassé composé، واستعمال passé simple في محادثة عادية بيبان مسرحيًا. لكن في C2 لازم تقراه بطلاقة وتكتبه في السرد الرسمي والأدبي.",
   "form": "أفعال -er: je parlai, il parla, nous parlâmes, ils parlèrent. أفعال -ir/-re كتير: je finis, il finit, nous finîmes؛ je vendis, il vendit. صيغ شاذة لازم تتحفظ: être → je fus, il fut, ils furent؛ avoir → j’eus, il eut, ils eurent؛ faire → je fis, il fit؛ venir → je vins, il vint, ils vinrent؛ tenir → je tins؛ voir → je vis, il vit؛ pouvoir → je pus؛ savoir → je sus؛ devoir → je dus؛ lire → je lus؛ écrire → j’écrivis؛ naître → je naquis, il naquit؛ mourir → je mourus, il mourut؛ vivre → je vécus؛ prendre → je pris؛ dire → je dis؛ mettre → je mis. علامة سريعة: il fut / il eut / il vint / il fit من أكتر ما يقابلك في الروايات.",
   "examples": [
    {"t": "Quand il eut relu la lettre, il comprit le sophisme de son adversaire.", "ar": "لما أعاد قراءة الرسالة، فهم مغالطة خصمه. (eut relu: passé antérieur، وcomprit: passé simple)"},
    {"t": "Elle prit du recul, examina les faits et réfuta l’amalgame point par point.", "ar": "أخدت مسافة، وفحصت الوقائع، ودحضت الخلط نقطة نقطة."},
    {"t": "Ils vinrent, ils virent, mais ils ne furent pas convaincus.", "ar": "جاءوا، ورأوا، لكنهم لم يقتنعوا."}
   ],
   "mistakes": [
    {"w": "Hier, je fus au marché et j’achetai du pain. (conversation)", "r": "Hier, je suis allé au marché et j’ai acheté du pain.", "why": "في المحادثة اليومية الـpassé composé هو الطبيعي؛ passé simple هنا بيبان أدبيًا مصطنعًا."},
    {"w": "Il faisa semblant de ne pas comprendre.", "r": "Il fit semblant de ne pas comprendre.", "why": "faire شاذة: je fis, il fit، ومفيش faisa."},
    {"w": "Pendant qu’il lisait, le téléphone sonnait soudain et il répondait.", "r": "Pendant qu’il lisait, le téléphone sonna soudain et il répondit.", "why": "الخلفية المستمرة imparfait (lisait)، والحدث المفاجئ المكتمل passé simple (sonna, répondit)."}
   ],
   "quiz": [
    {"q": "« Dès qu’elle ___ la lettre, elle la brûla. » (recevoir)", "o": ["reçut", "receva", "recevait", "reçurent"], "a": 0, "why": "recevoir شاذة في passé simple: elle reçut."},
    {"q": "« Les voyageurs ___ à l’aube et repartirent aussitôt. » (venir)", "o": ["venèrent", "vinrent", "venaient", "vint"], "a": 1, "why": "venir: ils vinrent، وهي من أشهر الصيغ الشاذة."}
   ,{"q":"___-il su la vérité, il aurait refusé.","o":["Aurait","Avait","Saurait","Eût"],"a":3,"why":"القلب الأدبي Eût-il su يعني s'il eût su."},{"q":"« Même le directeur a applaudi » suppose que le directeur…","o":["applaudit toujours","était le moins susceptible d'applaudir","a organisé la fête","n'était pas présent"],"a":1,"why":"même يعني ضد التوقع: آخر واحد متوقع يصفق."}]
  },
  "dialogue": [
   {"fr": "Ton article dénonce un amalgame, mais n’est-ce pas toi qui confonds objectivité et impartialité ?", "ar": "مقالك بيندد بخلط، بس مش إنت اللي بتخلط بين الموضوعية والحياد؟"},
   {"fr": "Non : l’impartialité concerne les parties, l’objectivité concerne les faits.", "ar": "لا: الحياد بيخص الأطراف، والموضوعية بتخص الوقائع."},
   {"fr": "Admettons. Mais ton syllogisme repose sur une pétition de principe.", "ar": "لنسلّم. بس قياسك المنطقي قائم على مصادرة على المطلوب."},
   {"fr": "Précisément, je la dénonce : l’auteur suppose ce qu’il prétend démontrer.", "ar": "بالظبط، أنا بفضحها: الكاتب بيفترض اللي بيدّعي إثباته."},
   {"fr": "Il faut du recul pour voir ses propres préjugés.", "ar": "محتاج مسافة ذهنية عشان تشوف أحكامك المسبقة."},
   {"fr": "Et de la lucidité pour accepter le contre-argument le plus fort.", "ar": "ووضوح رؤية عشان تقبل أقوى حجة مضادة."},
   {"fr": "L’esprit critique commence donc par une remise en question de soi.", "ar": "العقل النقدي بيبدأ إذن بإعادة نظر في الذات."},
   {"fr": "Sans quoi le discernement n’est qu’un stéréotype de plus.", "ar": "وإلا فحسن التمييز مش هيبقى إلا صورة نمطية إضافية."}
  ],
  "reading": {
   "fr": "Le philosophe entra dans la salle, posa ses notes et regarda l’assistance en silence. On attendait un plaidoyer ; il fit tout le contraire. « Je vais d’abord, dit-il, réfuter ma propre thèse. » Un murmure parcourut les rangs. Il exposa le contre-argument le plus redoutable, reconnut la part de subjectivité de son raisonnement et distingua ce qui relevait des faits de ce qui relevait du préjugé. Lorsqu’il eut terminé, personne n’applaudit d’abord : la lucidité déconcerte plus qu’elle ne séduit. Puis un étudiant se leva et demanda si l’objectivité n’était pas un mythe. Le philosophe sourit, prit du recul et répondit que l’esprit critique ne promet pas la certitude, mais qu’il interdit au moins de confondre un sophisme avec une preuve.",
   "ar": "دخل الفيلسوف القاعة، ووضع ملاحظاته، ونظر إلى الحضور صامتًا. كانوا ينتظرون مرافعة، ففعل العكس تمامًا. قال: «سأدحض أولًا أطروحتي نفسها». سرت همهمة في الصفوف. عرض أقوى حجة مضادة، واعترف بنصيب الذاتية في استدلاله، وميّز ما يخص الوقائع مما يخص الحكم المسبق. وحين انتهى، لم يصفّق أحد أولًا: فوضوح الرؤية يربك أكثر مما يفتن. ثم وقف طالب وسأل إن لم تكن الموضوعية أسطورة. ابتسم الفيلسوف، وأخذ مسافة، وأجاب بأن العقل النقدي لا يعد باليقين، لكنه يمنع على الأقل الخلط بين مغالطة ودليل."
  },
  "writing": {
   "prompt": "اكتب مشهدًا سرديًا قصيرًا (حوالي ٧ جمل) بالـpassé simple عن مفكر أو قاضٍ واجه حجة مضادة قوية: استخدم خلفية بالـimparfait، وثلاث صيغ شاذة على الأقل (fut, vint, fit مثلًا)، واذكر مغالطة واحدة باسمها.",
   "model": "Le juge entra dans la salle alors que la foule murmurait encore. L’avocat, sûr de lui, présenta un syllogisme brillant qui n’était qu’une pétition de principe. Le juge l’écouta sans l’interrompre, puis il prit du recul et relut les pièces du dossier. « Votre conclusion, dit-il enfin, suppose précisément ce qu’elle prétend prouver. » Un silence tomba sur l’assistance. L’avocat pâlit, chercha un contre-argument et n’en trouva aucun. Ce jour-là, la lucidité fut plus éloquente que la rhétorique."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">un amalgame</span> في الحجاج؟", "options": ["قياس منطقي سليم", "خلط بين قضيتين مختلفتين", "حياد القاضي", "إعادة نظر"], "answer": 1, "why": "الـamalgame خلط بين قضيتين لتشويه واحدة بالأخرى."},
   {"q": "إزاي تقول «العقل النقدي» بالفرنساوي؟", "options": ["le préjugé", "l’esprit critique", "le sophisme", "le recul"], "answer": 1, "why": "العقل النقدي هو l’esprit critique."},
   {"q": "<span class=\"fr\" lang=\"fr\">Il ___ dans la salle et salua l’assistance. (entrer, récit)</span> — اختر الصح:", "options": ["entra", "entre", "entrera"], "answer": 0, "why": "حدث سردي مكتمل: il entra بالـpassé simple."},
   {"q": "<span class=\"fr\" lang=\"fr\">Elle ___ semblant de réfléchir. (faire, récit)</span> — اختر الصح:", "options": ["faisa", "fit", "fis"], "answer": 1, "why": "faire شاذة: elle fit semblant."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">objectivité</span> و<span class=\"fr\" lang=\"fr\">impartialité</span>؟", "options": ["مفيش فرق", "الأولى التزام بالوقائع، والتانية عدم انحياز لطرف", "الأولى حياد، والتانية وقائع", "الاتنين معناهم ذاتية وانحياز واضح وصريح لطرف معين"], "answer": 1, "why": "objectivité تخص الوقائع والأدلة، وimpartialité تخص الأطراف."},
   {"q": "<span class=\"fr\" lang=\"fr\">Ils ___ convaincus par son discernement. (être, récit)</span> — اختر الصح:", "options": ["furent", "seront", "seraient"], "answer": 0, "why": "être في passé simple: ils furent."},
   {"q": "في الحوار، العقل النقدي بيبدأ بإيه؟", "options": ["مهاجمة الخصم", "إعادة نظر في الذات", "رفض كل الأدلة", "الحياد المطلق"], "answer": 1, "why": "قال: il commence par une remise en question de soi."},
   {"q": "حسب القراءة، الفيلسوف عمل إيه أولًا؟", "options": ["مدح أطروحته", "دحض أطروحته بنفسه", "رفض الأسئلة", "قرأ ملاحظاته حرفيًا"], "answer": 1, "why": "قال: je vais d’abord réfuter ma propre thèse."},
   {"q": "أي جملة سردية صح؟", "options": ["Il naquît en 1800 et moura jeune.", "Il naquit en 1800 et mourut jeune.", "Il naissait en 1800 soudain et mourait jeune."], "answer": 1, "why": "naître → il naquit، وmourir → il mourut، من غير accent على naquit."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">sophisme</span> مذكر ولا مؤنث؟", "options": ["مذكر", "مؤنث"], "answer": 0, "why": "بنقول un sophisme، مذكر رغم نهايته بـe."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">prendre du recul</span>؟", "options": ["يتراجع جسديًا بس", "يأخذ مسافة ذهنية للحكم بهدوء", "يستسلم", "يكرر الحجة"], "answer": 1, "why": "prendre du recul يعني تبعد ذهنيًا عشان تحكم بوضوح."},
   {"q": "<span class=\"fr\" lang=\"fr\">Nous ___ la vérité trop tard. (savoir, récit)</span> — اختر الصح:", "options": ["sûmes", "sûtes", "saurons"], "answer": 0, "why": "savoir في passé simple: nous sûmes، بالأكسون التاريخية."},
   {"type": "input", "q": "اكتب صيغة الـ<span class=\"fr\" lang=\"fr\">passé simple</span> من <span class=\"fr\" lang=\"fr\">venir</span> مع <span class=\"fr\" lang=\"fr\">il</span> في: <span class=\"fr\" lang=\"fr\">Il ___ à l’aube.</span> — كلمة واحدة:", "accept": ["vint"], "why": "venir شاذة: il vint."},
   {"type": "input", "q": "اكتب كلمة معناها «الصورة النمطية» بالفرنساوي (من غير أداة):", "accept": ["stéréotype", "le stéréotype"], "why": "الإجابة: le stéréotype /ste.ʁe.ɔ.tip/."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la lucidité", "la subjectivité", "l’impartialité", "l’objectivité"], "answer": 0, "why": "الكلمة هي la lucidité ومعناها وضوح الرؤية.", "audioBase": "lucidité"}
  ]
 },
 "C2-3": {
  "titleFr": "La poésie et le temps qui passe",
  "objective": "في نهاية الوحدة هتقدر تقرأ الشعر الفرنساوي الكلاسيكي والرومانسي وتفهم معجمه الرفيع، وتستعمل قلب ترتيب الجملة (inversion) لأغراض أسلوبية: بعد ظروف معينة، وفي جمل القول المعترضة، وفي التراكيب الأدبية، من غير إفراط يحوّل كلامك لمحاكاة ساخرة.",
  "explain": "فخاخ المعجم الشعري: azur مذكر (l’azur) ومعناه زرقة السماء أو البحر، وfirmament القبة السماوية، وcontrée مؤنث وتعني إقليمًا بعيدًا بنَفَس أدبي، وcime قمة الشجرة أو الجبل، وonde موجة أو ماء في الشعر (les ondes)، وjadis قديمًا في زمن بعيد، أما naguère فمنذ عهد قريب نسبيًا — الخلط بينهم خطأ شائع. وspleen كلمة إنجليزية الأصل عند بودلير: كآبة وجودية عميقة، أثقل من simple tristesse. وéphémère صفة للزائل سريعًا، وimmuable للثابت لا يتغير، وضدهما قلب الشعر الرومانسي كله. وabîme مذكر: un abîme، رغم نهايته.",
  "vocab": {
   "crépuscule": ["/kʁe.pys.kyl/", "Au crépuscule, la contrée entière semblait retenir son souffle.", "عند الغسق، بدا الإقليم كله كأنه بيحبس أنفاسه."],
   "azur": ["/a.zyʁ/", "L’azur du matin promettait une journée sans nuage.", "زرقة الصباح كانت بتوعد بيوم من غير سحاب."],
   "firmament": ["/fiʁ.ma.mɑ̃/", "Les étoiles parsemaient le firmament d’une poussière d’or.", "النجوم نثرت القبة السماوية بغبار من ذهب."],
   "contrée": ["/kɔ̃.tʁe/", "Il revint, après vingt ans, dans la contrée de son enfance.", "رجع بعد عشرين سنة لإقليم طفولته."],
   "cime": ["/sim/", "Le vent ployait la cime des pins sans les briser.", "الريح كانت بتحني قمم الصنوبر من غير ما تكسرها."],
   "abîme": ["/a.bim/", "Entre son rêve et sa vie s’ouvrait un abîme silencieux.", "بين حلمه وحياته انفتحت هوّة صامتة."],
   "zéphyr": ["/ze.fiʁ/", "Un zéphyr léger soulevait à peine les rideaux.", "نسيم خفيف كان بالكاد بيرفع الستائر."],
   "onde": ["/ɔ̃d/", "L’onde claire reflétait le crépuscule comme un miroir.", "الموجة الصافية عكست الغسق كمرآة."],
   "jadis": ["/ʒa.dis/", "Jadis, ce port accueillait les navires de toutes les mers.", "قديمًا، كان الميناء ده بيستقبل سفن كل البحار."],
   "naguère": ["/na.ɡɛʁ/", "Naguère encore, elle chantait chaque soir à cette fenêtre.", "من عهد قريب، كانت بتغني كل ليلة عند الشباك ده."],
   "destinée": ["/dɛs.ti.ne/", "Il refusait de croire que sa destinée fût écrite d’avance.", "كان بيرفض يصدّق إن مصيره مكتوب سلفًا."],
   "mélancolie": ["/me.lɑ̃.kɔ.li/", "Une douce mélancolie montait avec l’odeur de la pluie.", "كآبة رقيقة كانت بتصعد مع ريحة المطر."],
   "spleen": ["/splin/", "Le spleen baudelairien naît de l’ennui au cœur même de la ville.", "كآبة بودلير الوجودية بتتولد من الملل في قلب المدينة نفسه."],
   "éphémère": ["/e.fe.mɛʁ/", "La gloire est éphémère, l’œuvre parfois demeure.", "المجد زائل سريعًا، والعمل أحيانًا بيبقى."],
   "immuable": ["/i.my.abl/", "Rien n’est immuable, pas même la pierre des cathédrales.", "مفيش حاجة ثابتة لا تتغير، ولا حتى حجر الكاتدرائيات."]
  },
  "grammar": {
   "title": "L’inversion stylistique",
   "titleAr": "قلب ترتيب الجملة لأغراض أسلوبية",
   "when": "القلب في C2 مش بس سؤال: (١) بعد ظروف وروابط في أول الجملة: ainsi, aussi (= لذلك)، peut-être, sans doute, à peine... que, rarement, jamais, en vain — بييجي فعل + ضمير فاعل: Ainsi parlait le poète. (٢) جمل القول المعترضة incises: « Viens », dit-elle. (٣) قلب أدبي بعد مكان/زمان أو لتوازن الإيقاع، خصوصًا مع أفعال الحركة والمجيء وêtre: Dans la vallée coulait une rivière. (٤) بعد que في التمني والتعجب الأدبي: Que vienne le printemps !. القاعدة الذهبية: القلب بيخدم الإيقاع والتركيز، والإفراط فيه بيبان متكلّفًا.",
   "form": "ظرف + فعل مصرف + ضمير فاعل بواصلة: Peut-être viendra-t-il ? (لاحظ -t- بين مصوتين). مع اسم فاعل: Ainsi parlait le poète (اسم بعد الفعل، من غير ضمير). incise: « …, murmura-t-elle, … ». قلب مكاني: Au sommet se dressait une tour. بعد à peine: À peine eut-il parlé qu’elle sortit (passé antérieur + passé simple). تنبيه: aussi في أول الجملة بمعنى «لذلك» بتفرض القلب، أما aussi بمعنى «أيضًا» في وسط الجملة فلا: Il chante aussi. وpeut-être que + ترتيب عادي بديل حديث مقبول: Peut-être qu’il viendra.",
   "examples": [
    {"t": "À peine le crépuscule tombait-il que l’azur devenait cendre.", "ar": "ما كاد الغسق يهبط حتى صارت الزرقة رمادًا."},
    {"t": "« Jadis, murmura-t-elle, cette contrée chantait au bord de l’onde. »", "ar": "«قديمًا، همست، كانت هذه البلاد تغني على ضفة الماء»."},
    {"t": "Sur la cime des pins passait un zéphyr que rien ne retenait.", "ar": "فوق قمم الصنوبر كان يمر نسيم لا يوقفه شيء."}
   ],
   "mistakes": [
    {"w": "Peut-être il viendra demain. (registre soutenu)", "r": "Peut-être viendra-t-il demain. / Peut-être qu’il viendra demain.", "why": "في الأسلوب الرفيع peut-être في الأول بتفرض القلب؛ والبديل الحديث peut-être que + ترتيب عادي."},
    {"w": "« Viens », elle dit doucement.", "r": "« Viens », dit-elle doucement.", "why": "جملة القول المعترضة incise بتتقلب دايمًا: dit-elle، murmura-t-il."},
    {"w": "Aussi il est mélancolique ce soir. (au sens de « également »)", "r": "Il est aussi mélancolique ce soir. / Aussi est-il mélancolique ce soir. (= c’est pourquoi)", "why": "aussi أول الجملة معناها «لذلك» وبتفرض القلب؛ بمعنى «أيضًا» مكانها وسط الجملة."}
   ],
   "quiz": [
    {"q": "« Jamais ___ une telle mélancolie. » (je / éprouver, registre littéraire)", "o": ["je n’avais éprouvé", "n’avais-je éprouvé", "je éprouvais ne", "n’avais-je éprouvée"], "a": 1, "why": "jamais في أول الجملة الأدبية بتفرض القلب: jamais n’avais-je éprouvé."},
    {"q": "« Que ___ le printemps, et avec lui l’espérance ! » (venir)", "o": ["vient", "vienne", "viendra", "viennent"], "a": 1, "why": "تمنٍّ أدبي بعد que: subjonctif مع قلب، que vienne le printemps."}
   ,{"q":"« Qu'il eût compris » est au…","o":["passé simple","subjonctif plus-que-parfait","conditionnel présent","futur antérieur"],"a":1,"why":"eût + اسم مفعول هي صيغة subjonctif plus-que-parfait الأدبية."},{"q":"« Encore un retard ! » exprime…","o":["une première surprise","un fait nouveau sans passé","l'agacement devant une répétition","un compliment sincère"],"a":2,"why":"encore + تعجب = انزعاج من تكرار."}]
  },
  "dialogue": [
   {"fr": "Relis ce vers : « Sur la cime des pins passait un zéphyr. » Quelle légèreté !", "ar": "اقرأ البيت ده تاني: «فوق قمم الصنوبر كان يمر نسيم». يا للخفة!"},
   {"fr": "L’inversion y est musicale : le lieu d’abord, le souffle ensuite.", "ar": "القلب فيه موسيقي: المكان أولًا، ثم النَّفَس."},
   {"fr": "Jadis, les poètes peuplaient le firmament de dieux et de signes.", "ar": "قديمًا، كان الشعراء بيعمّروا القبة السماوية بالآلهة والعلامات."},
   {"fr": "Naguère encore, nous récitions ces poèmes sans les comprendre.", "ar": "من عهد قريب، كنا بنردد القصائد دي من غير ما نفهمها."},
   {"fr": "Peut-être est-ce là le spleen : savoir que tout est éphémère.", "ar": "ربما دي هي الكآبة الوجودية: إنك تعرف إن كل حاجة زائلة."},
   {"fr": "« Rien n’est immuable », murmura-t-elle, « pas même la mélancolie. »", "ar": "«لا شيء ثابت»، همست، «ولا حتى الكآبة»."},
   {"fr": "Ainsi parlait-elle au crépuscule, face à l’onde qui s’assombrissait.", "ar": "هكذا كانت تتكلم عند الغسق، قدام الموج اللي بيظلم."},
   {"fr": "Et dans cet abîme de silence, sa destinée semblait moins lourde.", "ar": "وفي هوّة الصمت دي، بدا مصيرها أخفّ."}
  ],
  "reading": {
   "fr": "Au crépuscule, lorsque l’azur se retire et que le firmament s’allume, la contrée de mon enfance me revient comme une onde lente. Jadis, nous courions vers la rivière dès que sonnait la cloche ; naguère encore, je croyais ces étés immuables. Ils ne l’étaient pas. Sur la cime des pins passe désormais un zéphyr indifférent, et la maison, fermée, regarde l’abîme du jardin abandonné. Peut-être est-ce cela, la mélancolie : non pas pleurer ce qui fut, mais mesurer, sans amertume, la distance entre la destinée rêvée et la vie reçue. Tout est éphémère, dit le spleen ; tout demeure, répond la mémoire. Entre ces deux voix, le poème cherche son équilibre fragile.",
   "ar": "عند الغسق، حين تنسحب الزرقة وتشتعل القبة السماوية، تعود إليّ بلاد طفولتي كموجة بطيئة. قديمًا كنا نركض نحو النهر ما إن يدق الجرس، ومن عهد قريب كنت أظن تلك الصيفيات ثابتة لا تتغير. لم تكن كذلك. فوق قمم الصنوبر يمر الآن نسيم لا مبالٍ، والبيت المغلق ينظر إلى هوّة الحديقة المهجورة. ربما هذه هي الكآبة: لا البكاء على ما كان، بل قياس المسافة، دون مرارة، بين المصير اللي حلمنا بيه والحياة اللي عشناها فعلًا. كل شيء زائل، تقول الكآبة الوجودية؛ كل شيء يبقى، ترد الذاكرة. وبين هذين الصوتين يبحث الشعر عن توازنه الهش."
  },
  "writing": {
   "prompt": "اكتب فقرة شعرية نثرية (حوالي ٧ جمل) عن مكان من طفولتك وقت الغسق: استخدم خمس كلمات على الأقل من معجم الوحدة، وقلبًا بعد ظرف (ainsi / peut-être / à peine)، وجملة قول معترضة incise واحدة.",
   "model": "Au crépuscule, je suis revenu vers la contrée de mon enfance. Sur la cime des oliviers passait un zéphyr chargé d’odeurs anciennes. Jadis, nous descendions vers l’onde en criant ; naguère encore, je croyais ce monde immuable. À peine avais-je franchi le portail que la mélancolie m’a saisi, douce et sans larmes. « Rien n’est éphémère tout à fait », ai-je murmuré, « tant que la mémoire veille. » Ainsi parlait en moi l’enfant que je fus. Et sous le firmament qui s’allumait, ma destinée m’a paru, un instant, réconciliée."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">le crépuscule</span>؟", "options": ["الفجر", "الغسق / الشفق المسائي", "القبة السماوية", "النسيم"], "answer": 1, "why": "le crépuscule هو الغسق، ضوء ما بعد الغروب."},
   {"q": "إزاي تقول «زائل سريعًا» بالفرنساوي؟", "options": ["immuable", "éphémère", "jadis", "naguère"], "answer": 1, "why": "éphémère يعني زائل سريعًا، وضده immuable الثابت."},
   {"q": "<span class=\"fr\" lang=\"fr\">Ainsi ___ le poète au bord de l’onde. (parler, imparfait)</span> — اختر الصح:", "options": ["parlait", "il parlait", "parler"], "answer": 0, "why": "ainsi في الأول + قلب مع اسم فاعل: ainsi parlait le poète."},
   {"q": "<span class=\"fr\" lang=\"fr\">« Je reviendrai », ___-elle doucement. (murmurer, passé simple)</span> — اختر الصح:", "options": ["murmura-t", "murmura", "murmurait-elle"], "answer": 0, "why": "incise بالـpassé simple: murmura-t-elle، مع -t- بين مصوتين."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">jadis</span> و<span class=\"fr\" lang=\"fr\">naguère</span>؟", "options": ["مفيش فرق", "الأولى زمن بعيد، والتانية عهد قريب نسبيًا", "العكس تمامًا", "الاتنين للمستقبل القريب والبعيد على السواء"], "answer": 1, "why": "jadis قديمًا بعيدًا، وnaguère منذ عهد قريب."},
   {"q": "<span class=\"fr\" lang=\"fr\">Peut-être ___-t-il demain. (venir, futur)</span> — اختر الصح:", "options": ["viendra", "vient-il", "venir"], "answer": 0, "why": "قلب بعد peut-être: peut-être viendra-t-il."},
   {"q": "في الحوار، إيه تعريف الكآبة الوجودية عند المتكلم؟", "options": ["الخوف من الليل", "معرفة إن كل حاجة زائلة", "حب الشعر القديم", "النسيان الكامل"], "answer": 1, "why": "قال: savoir que tout est éphémère."},
   {"q": "حسب القراءة، الكآبة <span class=\"fr\" lang=\"fr\">la mélancolie</span> هي إيه؟", "options": ["البكاء على الماضي والندم عليه والحسرة طول العمر كله", "قياس المسافة بين المصير اللي حلمنا بيه والحياة اللي عشناها فعلًا", "رفض الذاكرة", "حب الغسق"], "answer": 1, "why": "النص: mesurer la distance entre la destinée rêvée et la vie reçue."},
   {"q": "أي جملة صح بأسلوب رفيع؟", "options": ["Rarement on voit un tel azur.", "Rarement voit-on un tel azur.", "On rarement voit un tel azur."], "answer": 1, "why": "rarement في أول الجملة الرفيعة بتفرض القلب: rarement voit-on."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">abîme</span> مذكر ولا مؤنث؟", "options": ["مذكر", "مؤنث"], "answer": 0, "why": "بنقول un abîme، مذكر رغم نهايته بـe."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la cime</span>؟", "options": ["الهوّة", "قمة الشجرة أو الجبل", "الموجة", "المصير"], "answer": 1, "why": "la cime هي القمة، أما الهوّة فهي l’abîme."},
   {"q": "<span class=\"fr\" lang=\"fr\">À peine ___-il parlé qu’elle sortit. (avoir)</span> — اختر الصح:", "options": ["eut", "a", "aurait"], "answer": 0, "why": "تركيب أدبي: à peine + passé antérieur (eut parlé) + que + passé simple."},
   {"type": "input", "q": "كمّل بالقلب الصحيح: <span class=\"fr\" lang=\"fr\">Sans doute ___-elle raison.</span> — اكتب الفعل بس (من <span class=\"fr\" lang=\"fr\">avoir</span>، حاضر):", "accept": ["a"], "why": "sans doute في الأول بتفرض القلب: sans doute a-t-elle raison."},
   {"type": "input", "q": "اكتب كلمة معناها «النسيم الخفيف» بالفرنساوي الشعري (من غير أداة):", "accept": ["zéphyr", "le zéphyr"], "why": "الإجابة: le zéphyr /ze.fiʁ/."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["le crépuscule", "le firmament", "le zéphyr", "l’abîme"], "answer": 0, "why": "الكلمة هي le crépuscule ومعناها الغسق.", "audioBase": "crépuscule"}
  ]
 },
 "C2-4": {
  "titleFr": "La rhétorique et la vie publique",
  "objective": "في نهاية الوحدة هتقدر تحلّل خطابًا سياسيًا وتفرّق بين الإقناع والديماغوجية، وتستعمل الجمل الاسمية والمحذوفة (phrases nominales/elliptiques) في العناوين والخطابة بوعي بتأثيرها، من غير ما تتحول كتابتك العادية لشعارات.",
  "explain": "فخاخ الحياة العامة: rhétorique فن الإقناع بالكلام، وقد تُستعمل بمعنى سلبي «كلام فارغ» حسب السياق؛ أما éloquence فهي موهبة التعبير المؤثر. وtribune منبر الخطابة أو صفحة رأي في جريدة، مش محكمة (tribunal). وsuffrage تصويت واقتراع (suffrage universel)، وabstention امتناع عن التصويت. وmotion اقتراح رسمي يُصوَّت عليه، وamendement تعديل مقترح على نص قانوني. وharangue خطاب حماسي طويل، غالبًا بمعنى سلبي خفيف. وplaidoyer مرافعة دفاع، وقد تكون مجازية: un plaidoyer pour la lecture. وخلي بالك: gouvernance أسلوب الحكم والإدارة، مش gouvernement الحكومة نفسها.",
  "vocab": {
   "rhétorique": ["/ʁe.tɔ.ʁik/", "Sa rhétorique repose sur des faits, non sur des slogans.", "فن إقناعه قائم على الوقائع، مش الشعارات."],
   "éloquence": ["/e.lɔ.kɑ̃s/", "L’éloquence sans vérité n’est qu’un art de séduire.", "البلاغة من غير حقيقة مجرد فن إغواء."],
   "tribune": ["/tʁi.byn/", "Il a publié une tribune sévère contre la réforme.", "نشر مقال رأي قاسيًا ضد الإصلاح."],
   "orateur": ["/ɔ.ʁa.tœʁ/", "L’orateur a suspendu son discours pour laisser le silence agir.", "الخطيب أوقف خطابه عشان يخلي الصمت يشتغل."],
   "plaidoyer": ["/plɛ.dwa.je/", "Son livre est un plaidoyer passionné pour l’école publique.", "كتابه مرافعة حماسية دفاعًا عن المدرسة العامة."],
   "harangue": ["/a.ʁɑ̃ɡ/", "Sa harangue interminable a fini par lasser même ses partisans.", "خطابه الحماسي اللا نهائي أتعب حتى أنصاره في النهاية."],
   "démagogie": ["/de.ma.ɡɔ.ʒi/", "Promettre tout à tous relève de la démagogie, non du programme.", "وعد الكل بكل حاجة ديماغوجية، مش برنامج."],
   "populisme": ["/pɔ.py.lism/", "Le populisme oppose un peuple pur à des élites corrompues.", "الشعبوية بتقابل شعبًا نقيًا بنخب فاسدة."],
   "suffrage": ["/sy.fʁaʒ/", "Le suffrage universel demeure le fondement de la légitimité démocratique.", "الاقتراع العام بيظل أساس الشرعية الديمقراطية."],
   "abstention": ["/aps.tɑ̃.sjɔ̃/", "L’abstention massive traduit une défiance envers les institutions.", "الامتناع الجماعي عن التصويت بيعبّر عن عدم ثقة في المؤسسات."],
   "motion": ["/mɔ.sjɔ̃/", "La motion de censure a été rejetée à une courte majorité.", "اقتراح حجب الثقة اترفض بأغلبية ضيقة."],
   "amendement": ["/a.mɑ̃d.mɑ̃/", "Cet amendement protège les locataires les plus fragiles.", "التعديل ده بيحمي المستأجرين الأكثر هشاشة."],
   "légitimité": ["/le.ʒi.ti.mi.te/", "La légitimité ne se décrète pas, elle se mérite chaque jour.", "الشرعية مش بتُفرض بمرسوم، بتُستحق كل يوم."],
   "gouvernance": ["/ɡu.vɛʁ.nɑ̃s/", "Une gouvernance transparente renforce la confiance des citoyens.", "حوكمة شفافة بتقوّي ثقة المواطنين."],
   "allocution": ["/a.lɔ.ky.sjɔ̃/", "Son allocution de fin d’année a duré moins de dix minutes.", "كلمته الرسمية في نهاية السنة دامت أقل من عشر دقائق."]
  },
  "grammar": {
   "title": "Phrases nominales et elliptiques",
   "titleAr": "الجمل الاسمية والمحذوفة: عناوين وخطابة",
   "when": "الجملة الاسمية من غير فعل مصرف: عناوين الصحافة (Victoire historique des Bleus)، شعارات، لافتات، وصف مسرحي، وانفعالات (Quelle éloquence !). والجملة المحذوفة elliptique بتحذف عنصرًا مفهومًا: فعل (Moi, démissionner ? Jamais !)، أو فاعل/مساعد في التوازي الخطابي (Ni promesses creuses, ni démagogie : des actes). تأثيرها: إيجاز، صدمة، إيقاع، وتركيز على الاسم/الصفة. في النص الحجاجي الكامل لازم توازنها بجمل فعلية، وإلا بقى النص سلسلة شعارات.",
   "form": "عنوان: اسم + صفة/مضاف إليه: « Abstention record aux élections »، « Amendement rejeté, motion adoptée » (participe passé من غير مساعد). تعجب: Quelle harangue ! / Quel orateur !. توازٍ محذوف: « À vous la parole, à nous les actes ». حذف في الحوار: « — Tu votes ? — Jamais le dimanche. » سؤال بلاغي محذوف: « La légitimité ? Elle se mérite. » تنبيه: في الكتابة الرسمية الأكاديمية، الجملة الاسمية اختيار أسلوبي مقصود، مش بديل عن بناء حجة؛ والعنوان الصحفي بيحذف الأدوات غالبًا: « Gouvernement en crise » بدل Le gouvernement est en crise.",
   "examples": [
    {"t": "« Abstention record, légitimité fragilisée » : le titre dit l’essentiel sans un verbe.", "ar": "«امتناع قياسي، شرعية مهتزة»: العنوان بيقول الجوهر من غير فعل واحد."},
    {"t": "Ni démagogie ni populisme : un plaidoyer sobre, des faits, des preuves.", "ar": "لا ديماغوجية ولا شعبوية: مرافعة رصينة، وقائع، أدلة."},
    {"t": "Quelle éloquence, et quelle concision dans cette allocution !", "ar": "يا للبلاغة، ويا للإيجاز في هذه الكلمة الرسمية!"}
   ],
   "mistakes": [
    {"w": "Le gouvernement est en crise grave dans le titre du journal, avec tous les articles.", "r": "« Gouvernement en crise » : titre nominal, sans verbe ni article.", "why": "العنوان الصحفي بيحذف الفعل والأدوات للإيجاز والصدمة؛ الجملة الكاملة مكانها متن المقال."},
    {"w": "Moi, je démissionnerai ? Jamais je ne démissionnerai ! (effet recherché : refus sec)", "r": "Moi, démissionner ? Jamais !", "why": "الحذف هنا بيخلق الرفض القاطع والإيقاع؛ الجملة الكاملة بتضعف التأثير المقصود."},
    {"w": "Une allocution courte. Une rhétorique sobre. Des faits. (tout un éditorial ainsi)", "r": "Son allocution, courte et sobre, s’appuyait sur des faits vérifiés.", "why": "تكديس الجمل الاسمية في نص كامل بيحوّله لشعارات؛ لازم جمل فعلية تحمل الحجة."}
   ],
  "quiz": [
    {"q": "Quel titre est une phrase nominale typique de la presse ?", "o": ["Le ministre a démissionné hier soir.", "Démission du ministre, gouvernement en crise", "Le ministre démissionnera demain.", "Le ministre démissionne, le gouvernement est en crise"], "a": 1, "why": "من غير فعل مصرف ولا أدوات: عنوان اسمي صحفي نموذجي."},
    {"q": "« Ni promesses, ni slogans : des actes. » Cette construction est…", "o": ["une subordonnée relative introduite par qui", "une phrase elliptique à valeur rhétorique", "une question indirecte", "une proposition subordonnée circonstancielle de cause"], "a": 1, "why": "حذف الفعل وتوازٍ خطابي: جملة محذوفة بتأثير بلاغي."}
   ,{"q":"___ que le contrat a expiré, il doit être renouvelé.","o":["Nonobstant","Ci-joint","Attendu","À défaut"],"a":2,"why":"تقديم حيثية قانونية: attendu que."}]
  },
  "dialogue": [
   {"fr": "Tu as lu sa tribune ? Un plaidoyer sobre, sans démagogie.", "ar": "قريت مقال رأيه؟ مرافعة رصينة، من غير ديماغوجية."},
   {"fr": "Oui, mais l’orateur, à la tribune de l’Assemblée, a cédé à la harangue.", "ar": "أيوه، بس الخطيب على منبر الجمعية استسلم للخطاب الحماسي الطويل."},
   {"fr": "L’éloquence y perd ce que la rhétorique y gagne en bruit.", "ar": "البلاغة بتخسر هناك ما تكسبه الخطابة ضجيجًا."},
   {"fr": "Le suffrage tranchera, à condition que l’abstention recule.", "ar": "الاقتراع هيحسم، بشرط إن الامتناع يتراجع."},
   {"fr": "La motion sera débattue demain, l’amendement aussi.", "ar": "الاقتراح هيتناقش بكرة، والتعديل كمان."},
   {"fr": "« Légitimité fragilisée », titre le journal. Phrase nominale, effet garanti.", "ar": "«شرعية مهتزة»، كده عنوان الجريدة. جملة اسمية، تأثير مضمون."},
   {"fr": "Le populisme, lui, préfère les slogans aux preuves.", "ar": "أما الشعبوية فبتفضل الشعارات على الأدلة."},
   {"fr": "Une gouvernance digne de ce nom commence par la vérité des faits.", "ar": "حوكمة تستحق الاسم بتبدأ من حقيقة الوقائع."}
  ],
  "reading": {
   "fr": "« Abstention record, légitimité en question. » Le titre, nominal et sec, résumait une soirée électorale entière. Dans son allocution, le chef du gouvernement avait pourtant déployé une rhétorique impeccable : anaphores mesurées, plaidoyer pour la gouvernance transparente, promesse d’un amendement protecteur. Mais l’éloquence ne suffit pas quand les faits résistent. À la tribune, l’opposition dénonça une démagogie tranquille, celle qui promet sans chiffrer. La motion de censure, déposée le lendemain, ne fut pas adoptée ; elle n’en révéla pas moins une fracture durable. Car le suffrage n’est pas un rituel vide : il suppose des citoyens convaincus que leur voix compte. Ni harangues, ni slogans : la démocratie demande des preuves, puis des actes.",
   "ar": "«امتناع قياسي، شرعية موضع سؤال». العنوان الاسمي الجاف لخّص ليلة انتخابية كاملة. في كلمته الرسمية، كان رئيس الحكومة قد وظّف خطابة لا غبار عليها: تكرارات محسوبة، ومرافعة دفاعًا عن حوكمة شفافة، ووعد بتعديل حامٍ. لكن البلاغة لا تكفي حين تقاوم الوقائع. على المنبر، ندّدت المعارضة بديماغوجية هادئة، تلك التي تعد دون أرقام. اقتراح حجب الثقة، المقدّم في اليوم التالي، لم يُعتمد، لكنه كشف مع ذلك شرخًا دائمًا. فالاقتراع ليس طقسًا فارغًا: إنه يفترض مواطنين مقتنعين بأن صوتهم يهم. لا خطب حماسية ولا شعارات: الديمقراطية تطلب أدلة، ثم أفعالًا."
  },
  "writing": {
   "prompt": "اكتب افتتاحية قصيرة (حوالي ٧ جمل) عن خطاب سياسي: ابدأ بعنوان اسمي، واستخدم جملة محذوفة خطابية واحدة، وفرّق بين البلاغة والديماغوجية، واختم بجملة فعلية كاملة تحمل حكمك.",
   "model": "« Éloquence éclatante, preuves absentes. » Tel pourrait être le titre de cette soirée. L’orateur a déployé une rhétorique brillante, anaphores et silences calculés. Ni chiffres, ni calendrier, ni amendement précis : seulement des promesses. Son plaidoyer pour la gouvernance transparente sonnait juste, mais la démagogie guette dès que l’émotion remplace l’argument. Le suffrage, pourtant, n’est pas un concours d’éloquence. Les citoyens attendent des actes vérifiables, non des harangues. La légitimité se mérite par les faits, et elle se perd par les slogans."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la démagogie</span>؟", "options": ["فن الإقناع بالوقائع", "استمالة الجمهور بوعود وتملّق", "الاقتراع العام", "تعديل قانوني"], "answer": 1, "why": "الديماغوجية استمالة الجمهور بالوعود والتملق بدل الحجة."},
   {"q": "إزاي تقول «الامتناع عن التصويت» بالفرنساوي؟", "options": ["le suffrage", "l’abstention", "la motion", "la tribune"], "answer": 1, "why": "الامتناع عن التصويت هو l’abstention، أما الاقتراع فهو le suffrage."},
   {"q": "أي عنوان جملة اسمية صحفية؟", "options": ["Le gouvernement est en crise.", "Gouvernement en crise, motion déposée", "Le gouvernement tombera demain."], "answer": 1, "why": "من غير فعل مصرف: عنوان اسمي نموذجي."},
   {"q": "<span class=\"fr\" lang=\"fr\">Quelle ___ dans cette allocution !</span> — كلمة بمعنى «بلاغة»:", "options": ["éloquence", "abstention", "gouvernance", "harangue"], "answer": 0, "why": "Quelle éloquence ! جملة تعجب اسمية."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">tribune</span> و<span class=\"fr\" lang=\"fr\">tribunal</span>؟", "options": ["مفيش فرق", "الأولى منبر/مقال رأي، والتانية محكمة", "الأولى محكمة، والتانية منبر", "الاتنين اقتراع"], "answer": 1, "why": "la tribune منبر خطابة أو مقال رأي، وle tribunal محكمة."},
   {"q": "<span class=\"fr\" lang=\"fr\">Ni slogans, ni promesses : des actes.</span> — التركيب ده إيه؟", "options": ["جملة محذوفة خطابية", "سؤال غير مباشر", "جملة شرطية", "مبني للمجهول"], "answer": 0, "why": "حذف الفعل وتوازٍ: phrase elliptique بتأثير بلاغي."},
   {"q": "في الحوار، الاقتراع هيحسم بشرط إيه؟", "options": ["زيادة الخطب", "تراجع الامتناع عن التصويت", "إلغاء التعديل", "صمت المعارضة"], "answer": 1, "why": "قال: à condition que l’abstention recule."},
   {"q": "حسب القراءة، ليه البلاغة ما كفتش؟", "options": ["الخطاب كان قصير جدًا ومليان أخطاء لغوية", "الوقائع قاومت والوعود من غير أرقام", "الجمهور غاب", "العنوان كان اسميًا"], "answer": 1, "why": "النص: l’éloquence ne suffit pas quand les faits résistent، ووعد من غير chiffrage."},
   {"q": "أي استعمال أنسب لافتتاحية حجاجية كاملة؟", "options": ["جمل اسمية فقط من أولها لآخرها", "عنوان اسمي ثم جمل فعلية تحمل الحجة", "شعارات من غير أدلة", "حذف كل الأفعال"], "answer": 1, "why": "الجملة الاسمية للصدمة والعنوان، والجمل الفعلية لبناء الحجة."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">plaidoyer</span> معناها إيه؟", "options": ["خطاب حماسي طويل", "مرافعة دفاع", "اقتراح رسمي", "حوكمة"], "answer": 1, "why": "le plaidoyer مرافعة دفاع، حرفية أو مجازية."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">un amendement</span>؟", "options": ["حجب ثقة عن الحكومة كلها في البرلمان", "تعديل مقترح على نص قانوني", "كلمة رسمية", "شرعية"], "answer": 1, "why": "l’amendement تعديل مقترح على مشروع قانون."},
   {"q": "<span class=\"fr\" lang=\"fr\">Moi, ___ ? Jamais !</span> — حذف خطابي بمعنى «أستقيل؟»:", "options": ["démissionner", "démissionnerai", "démissionne"], "answer": 0, "why": "المصدر المحذوف الفاعل والمساعد: Moi, démissionner ? Jamais !"},
   {"type": "input", "q": "اكتب كلمة معناها «الشرعية» بالفرنساوي (من غير أداة):", "accept": ["légitimité", "la légitimité"], "why": "الإجابة: la légitimité /le.ʒi.ti.mi.te/."},
   {"type": "input", "q": "كمّل العنوان الاسمي: <span class=\"fr\" lang=\"fr\">Abstention record, légitimité ___.</span> — كلمة بمعنى «مهتزة/مضعفة» (مؤنث):", "accept": ["fragilisée"], "why": "العنوان: légitimité fragilisée، participe من غير مساعد."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la rhétorique", "l’éloquence", "la démagogie", "la gouvernance"], "answer": 0, "why": "الكلمة هي la rhétorique ومعناها فن الإقناع بالكلام.", "audioBase": "rhétorique"}
  ]
 },
 "C2-5": {
  "titleFr": "La philosophie de l’existence",
  "objective": "في نهاية الوحدة هتقدر تقرأ نصًا فلسفيًا وجوديًا وتناقش مفاهيمه بدقة من غير خلط بين المصطلحات المتقاربة، وتستعمل النفي الأدبي الرفيع: point وguère والـne explétif وne...que، بوعي بفروقها عن النفي العادي.",
  "explain": "فخاخ الفلسفة: essence ماهية الشيء وما يجعله هو، أما être كاسم مذكر (l’être) فالكائن/الوجود نفسه، وexister فعل الوجود الفعلي. وnéant العدم، مذكر. وcontingence إن الشيء كان ممكن ما يكونش أو يكون غير كده، ضد الضرورة. وmauvaise foi عند سارتر مش كذب على الغير، بل خداع الذات للهروب من الحرية. وtranscendance تجاوز الذات أو ما يفوق العالم، ضد immanence الحلول والبقاء داخل العالم/الذات. وaltérité الغيرية: الآخر بما هو آخر. وfinitude محدودية الإنسان وموته. وangoisse قلق وجودي أعمق من peur من خطر محدد. وaliénation اغتراب الإنسان عن ذاته أو عمله.",
  "vocab": {
   "essence": ["/e.sɑ̃s/", "Pour l’existentialisme, l’existence précède l’essence.", "عند الوجودية، الوجود بيسبق الماهية."],
   "être": ["/ɛtʁ/", "L’être humain se définit par ses actes, non par ses intentions.", "الكائن الإنساني بيتعرّف بأفعاله، مش بنواياه."],
   "néant": ["/ne.ɑ̃/", "Face au néant, l’homme invente des raisons de vivre.", "قدام العدم، الإنسان بيخترع أسبابًا للحياة."],
   "angoisse": ["/ɑ̃.ɡwas/", "L’angoisse naît de la liberté autant que de la menace.", "القلق الوجودي بيتولد من الحرية بقدر ما بيتولد من التهديد."],
   "contingence": ["/kɔ̃.tɛ̃.ʒɑ̃s/", "La contingence de notre naissance fonde notre responsabilité.", "عرضية ميلادنا وعدم ضرورته بيأسسوا مسؤوليتنا."],
   "authenticité": ["/o.tɑ̃.ti.si.te/", "L’authenticité exige de regarder sa liberté en face.", "الأصالة بتطلب مواجهة حريتك وجهًا لوجه."],
   "mauvaise foi": ["/mo.vɛz fwa/", "Se dire « je n’avais pas le choix » relève souvent de la mauvaise foi.", "قول «ما كانش عندي اختيار» غالبًا من خداع الذات."],
   "déterminisme": ["/de.tɛʁ.mi.nism/", "Le déterminisme absolu abolirait toute responsabilité morale.", "الحتمية المطلقة هتلغي أي مسؤولية أخلاقية."],
   "transcendance": ["/tʁɑ̃.sɑ̃.dɑ̃s/", "La transcendance désigne ce qui dépasse l’expérience ordinaire.", "التعالي بيشير للي بيفوق التجربة العادية."],
   "immanence": ["/i.ma.nɑ̃s/", "Une philosophie de l’immanence cherche le sens dans ce monde-ci.", "فلسفة الحلول بتدوّر على المعنى في العالم ده نفسه."],
   "altérité": ["/al.te.ʁi.te/", "L’altérité de l’autre résiste à toutes nos catégories.", "غيرية الآخر بتقاوم كل تصنيفاتنا."],
   "finitude": ["/fi.ni.tyd/", "La finitude donne à chaque choix son poids irréversible.", "المحدودية والموت بيدّوا كل اختيار وزنه الذي لا يُعكس."],
   "condition humaine": ["/kɔ̃.di.sjɔ̃ y.mɛn/", "La condition humaine mêle liberté, angoisse et finitude.", "الشرط الإنساني بيمزج الحرية والقلق والمحدودية."],
   "exister": ["/ɛɡ.zis.te/", "Exister, c’est se choisir sans cesse dans la contingence.", "أن توجد يعني تختار نفسك باستمرار وسط العرضية."],
   "aliénation": ["/a.lje.na.sjɔ̃/", "L’aliénation commence quand l’homme devient étranger à son œuvre.", "الاغتراب بيبدأ لما الإنسان يبقى غريبًا عن عمله."]
  },
  "grammar": {
   "title": "La négation littéraire",
   "titleAr": "النفي الأدبي الرفيع: point وguère والزائد والمقيّد",
   "when": "أربع أدوات رفيعة: (١) ne...point نفي قاطع أدبي أقوى وأقدم من pas: Je ne le crois point. (٢) ne...guère يعني «بالكاد/لا يكاد»: Il ne parle guère. (٣) الـne explétif زائد لا ينفي، بعد أفعال الخوف والمنع والمقارنة وavant que وà moins que: Je crains qu’il ne vienne (خايف ييجي، مش خايف ما يجيش). (٤) ne...que تقييد بمعنى «فقط»: Il ne vit que pour elle. الخلط بين explétif والنفي الحقيقي بيقلب المعنى رأسًا على عقب، وده فخ امتحانات C2 الكلاسيكي.",
   "form": "ne + فعل + point/guère: Il n’a point répondu. Il ne reste guère de temps (guère + de + اسم). ne explétif: craindre que + subjonctif مع ne قبل الفعل: Je crains qu’il ne soit trop tard. وكمان: avant qu’il ne parte، à moins qu’il ne pleuve، plus grand qu’on ne le croit. أما لو الخوف من عدم الحدوث، بنضيف pas: Je crains qu’il ne vienne pas. ne...que: Il n’a que vingt ans = عنده عشرين سنة بس. وفي الأسلوب الرفيع ممكن حذف pas مع pouvoir/savoir/oser/cesser: Je ne puis le dire. Je ne sais que répondre.",
   "examples": [
    {"t": "Il ne cherchait point la gloire, mais une authenticité sans témoin.", "ar": "ما كانش بيدوّر على المجد إطلاقًا، بل على أصالة من غير شاهد."},
    {"t": "Je crains que l’angoisse ne soit le prix même de la liberté.", "ar": "أخشى أن يكون القلق هو ثمن الحرية نفسه. (ne زائدة، لا تنفي)"},
    {"t": "Nous ne disposons que d’une vie, et elle ne dure guère.", "ar": "ما عندناش إلا حياة واحدة، وهي بالكاد تدوم."}
   ],
   "mistakes": [
    {"w": "Je crains qu’il ne vienne pas, donc j’espère sa venue.", "r": "Je crains qu’il ne vienne, donc j’espère son absence.", "why": "craindre que + ne explétif معناها خايف إنه ييجي؛ إضافة pas بتعكس المعنى: خايف إنه ما يجيش."},
    {"w": "Il ne parle point guère de sa finitude.", "r": "Il ne parle guère de sa finitude. / Il n’en parle point.", "why": "point وguère ما بيجتمعوش؛ guère = بالكاد، وpoint = إطلاقًا، اختر واحدة."},
    {"w": "Il n’a pas que vingt ans, il est très jeune.", "r": "Il n’a que vingt ans, il est très jeune.", "why": "ne...que من غير pas معناها «فقط»؛ n’a pas que معناها «مش بس» وبتطلب تكملة."}
   ],
   "quiz": [
    {"q": "« Je crains qu’il ne soit trop tard. » Que signifie cette phrase ?", "o": ["Je crains qu’il ne soit pas trop tard.", "Je crains qu’il soit trop tard.", "Je suis sûr qu’il est tôt.", "Je crains qu’il ne soit pas encore trop tard."], "a": 1, "why": "الـne هنا explétif زائدة لا تنفي: خايف يكون الوقت فات."},
    {"q": "« Elle ne vit que pour ses enfants. » = ", "o": ["Elle ne vit pas pour ses enfants.", "Elle vit uniquement pour ses enfants.", "Elle vit à peine pour ses enfants.", "Elle ne vit que très rarement pour ses enfants."], "a": 1, "why": "ne...que تقييد بمعنى فقط: تعيش لأولادها فقط."}
   ,{"q":"___ de réponse sous huit jours, nous annulerons.","o":["Attendu","À défaut","Considérant","Ci-joint"],"a":1,"why":"في غياب رد: à défaut de réponse."}]
  },
  "dialogue": [
   {"fr": "L’existence précède l’essence : voilà qui ne laisse guère de place au déterminisme.", "ar": "الوجود يسبق الماهية: ده ما بيسبش مكان يُذكر للحتمية."},
   {"fr": "Je crains que cette liberté ne soit une source d’angoisse plus que de joie.", "ar": "أخشى أن تكون هذه الحرية مصدر قلق أكثر منها مصدر فرح."},
   {"fr": "Précisément : fuir cette angoisse, c’est tomber dans la mauvaise foi.", "ar": "بالظبط: الهروب من القلق ده سقوط في خداع الذات."},
   {"fr": "L’authenticité ne consiste donc point à se trouver, mais à se choisir.", "ar": "الأصالة إذن مش إنك تلاقي نفسك، بل إنك تختار نفسك."},
   {"fr": "Et l’altérité ? L’autre ne me renvoie-t-il que mon propre néant ?", "ar": "والغيرية؟ مش الآخر بيعكس لي عدمي الخاص بس؟"},
   {"fr": "Non : il m’arrache à l’immanence de mes habitudes.", "ar": "لا: هو بينتشلني من حلول عاداتي وانغلاقها."},
   {"fr": "Notre finitude rend chaque choix irréversible, hélas.", "ar": "محدوديتنا بتخلي كل اختيار لا رجعة فيه، للأسف."},
   {"fr": "C’est la condition humaine : exister sans garantie, mais non sans dignité.", "ar": "دي الحالة الإنسانية: أن توجد بلا ضمان، لكن لا بلا كرامة."}
  ],
  "reading": {
   "fr": "L’homme n’a point d’essence toute faite qui le dispenserait de se choisir. Jeté dans une contingence qu’il n’a pas voulue, il découvre l’angoisse de devoir inventer son chemin sans carte ni garantie. Il peut fuir cette liberté par la mauvaise foi, se raconter qu’il n’était que le produit de son milieu, de son passé, de son caractère. Il peut aussi l’assumer : c’est l’authenticité, qui ne promet ni bonheur ni transcendance facile. Car le néant n’est pas seulement au bout de la vie ; il la traverse, rappelant à chaque instant notre finitude. Reste l’altérité, ce visage qui nous arrache à l’aliénation et nous oblige. Exister, dès lors, n’est guère un repos : c’est une tâche, la plus grave et la plus digne de la condition humaine.",
   "ar": "الإنسان ليست له ماهية جاهزة تعفيه من اختيار نفسه. ملقىً في وضع عارض لم يرده، يكتشف قلق أن عليه اختراع طريقه بلا خريطة ولا ضمان. يستطيع الهروب من هذه الحرية بخداع الذات، بأن يروي لنفسه أنه لم يكن إلا نتاج بيئته وماضيه وطبعه. ويستطيع أيضًا تحمّلها: هذه هي الأصالة، التي لا تعد بسعادة ولا بتجاوز سهل لذاته. فالعدم ليس في نهاية الحياة فقط، بل يعبرها مذكّرًا في كل لحظة بمحدوديتنا. وتبقى الغيرية، ذلك الوجه الذي ينتشلنا من الاغتراب ويلزمنا. أن توجد، منذئذ، ليس راحة تُذكر: إنه مهمة، أجلّ مهام الحالة الإنسانية وأكرمها."
  },
  "writing": {
   "prompt": "اكتب فقرة فلسفية (حوالي ٧ جمل) تناقش فيها: هل الحرية عبء أم كرامة؟ استخدم ne...point مرة، وne...guère مرة، وne explétif بعد craindre que مرة، وne...que مرة، وثلاثة مصطلحات من معجم الوحدة على الأقل.",
   "model": "La liberté n’est point un cadeau tranquille : elle est une charge. Je crains qu’elle ne soit, pour beaucoup, une source d’angoisse plus que de joie. Nous ne disposons que d’une vie, et la finitude rend chaque choix irréversible. Il ne suffit guère de dénoncer le déterminisme pour devenir authentique. Encore faut-il assumer sa contingence sans mauvaise foi. L’altérité, alors, nous arrache à l’aliénation de nos habitudes. Exister ainsi, sans garantie, est peut-être la dignité même de la condition humaine."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la mauvaise foi</span> عند سارتر؟", "options": ["الكذب على الغير", "خداع الذات للهروب من الحرية", "الحتمية المطلقة", "الاغتراب عن العمل"], "answer": 1, "why": "mauvaise foi خداع الذات للهروب من مسؤولية الحرية."},
   {"q": "إزاي تقول «العدم» بالفرنساوي؟", "options": ["l’être", "le néant", "l’angoisse", "la finitude"], "answer": 1, "why": "العدم هو le néant، مذكر."},
   {"q": "<span class=\"fr\" lang=\"fr\">Je crains qu’il ne vienne.</span> — معناها إيه؟", "options": ["خايف إنه ما يجيش", "خايف إنه ييجي", "متأكد إنه هييجي", "مش خايف خالص"], "answer": 1, "why": "الـne هنا explétif زائدة لا تنفي بعد craindre que."},
   {"q": "<span class=\"fr\" lang=\"fr\">Il ne parle ___ de sa finitude.</span> — بمعنى «بالكاد»:", "options": ["point", "guère", "que"], "answer": 1, "why": "ne...guère يعني بالكاد/لا يكاد."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">transcendance</span> و<span class=\"fr\" lang=\"fr\">immanence</span>؟", "options": ["مفيش فرق", "الأولى تجاوز/ما يفوق العالم، والتانية بقاء داخل العالم", "العكس تمامًا", "الاتنين معناهم اغتراب الإنسان عن ذاته وعن مجتمعه كله تمامًا"], "answer": 1, "why": "transcendance تعالٍ وتجاوز، وimmanence حلول وبقاء داخل العالم."},
   {"q": "<span class=\"fr\" lang=\"fr\">Elle n’a ___ vingt ans.</span> — بمعنى «فقط»:", "options": ["pas", "guère", "que"], "answer": 2, "why": "ne...que تقييد بمعنى فقط: عندها عشرين سنة بس."},
   {"q": "في الحوار، الهروب من القلق بيؤدي لإيه؟", "options": ["الأصالة", "خداع الذات", "التعالي", "الحتمية"], "answer": 1, "why": "قال: fuir cette angoisse, c’est tomber dans la mauvaise foi."},
   {"q": "حسب القراءة، الأصالة <span class=\"fr\" lang=\"fr\">l’authenticité</span> هي إيه؟", "options": ["وعد بالسعادة", "تحمّل الحرية من غير ضمان", "الهروب من الاختيار", "إنكار المحدودية"], "answer": 1, "why": "النص: l’assumer : c’est l’authenticité, qui ne promet ni bonheur ni transcendance facile."},
   {"q": "أي جملة صح؟", "options": ["Je crains qu’il ne vienne pas, donc je redoute sa venue.", "Je crains qu’il ne vienne, donc je redoute sa venue.", "Je crains qu’il vient, donc je redoute sa venue."], "answer": 1, "why": "خوف من المجيء = craindre que + subjonctif + ne explétif من غير pas."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">être</span> كاسم في <span class=\"fr\" lang=\"fr\">l’être humain</span> مذكر ولا مؤنث؟", "options": ["مذكر", "مؤنث"], "answer": 0, "why": "بنقول l’être humain، والاسم être مذكر."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la contingence</span>؟", "options": ["الضرورة المطلقة اللي ما تقبلش أي بديل", "إن الشيء كان ممكن يكون غير كده", "الغيرية", "القلق"], "answer": 1, "why": "contingence عرضية الشيء وعدم ضرورته."},
   {"q": "<span class=\"fr\" lang=\"fr\">Il ne cherchait ___ la gloire.</span> — نفي أدبي قاطع:", "options": ["point", "guère", "pas que"], "answer": 0, "why": "ne...point نفي أدبي قاطع أقوى من pas."},
   {"type": "input", "q": "كمّل بالنفي الأدبي: <span class=\"fr\" lang=\"fr\">Je ne le crois ___.</span> — كلمة واحدة بمعنى «إطلاقًا»:", "accept": ["point"], "why": "التركيب: je ne le crois point."},
   {"type": "input", "q": "اكتب كلمة معناها «الاغتراب» بالفرنساوي (من غير أداة):", "accept": ["aliénation", "l’aliénation"], "why": "الإجابة: l’aliénation /a.lje.na.sjɔ̃/."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["l’angoisse", "l’essence", "le néant", "la finitude"], "answer": 0, "why": "الكلمة هي l’angoisse ومعناها القلق الوجودي.", "audioBase": "angoisse"}
  ]
 },
 "C2-6": {
  "titleFr": "La science et les modèles du réel",
  "objective": "في نهاية الوحدة هتقدر تناقش منهج العلم وحدوده بدقة: الفرق بين الارتباط والسببية، ودور النموذج والمحاكاة، وتنقل كلام العلماء في الماضي بتوافق أزمنة كامل، وتستعمل الصيغة الشرطية الماضية بصيغته الثانية الأدبية في سياقها الصحيح.",
  "explain": "فخاخ العلم: corrélation ارتباط إحصائي، وcausalité علاقة سبب ونتيجة؛ الأولى لا تثبت التانية أبدًا لوحدها. وparadigme إطار نظري حاكم لعصر علمي عند كون، مش مجرد «مثال». وmodélisation بناء نموذج مبسّط للواقع، وsimulation تشغيل النموذج لاستكشاف سيناريوهات. وgravité جاذبية في الفيزياء، وقد تعني خطورة في سياق آخر (la gravité de la situation). وmutation تغيّر وراثي أو تحوّل عام، وgénome مجموع المادة الوراثية، مذكر. وneurone مذكر، وparticule مؤنث. وrelativité نظرية أينشتاين، مش «كل حاجة نسبية» بالمعنى العامي. وفي النقل: التوافق الكامل بيحترم لحظة الكلام الأصلية، مش لحظة النقل.",
  "vocab": {
   "paradigme": ["/pa.ʁa.diɡm/", "Un nouveau paradigme ne s’impose qu’après une longue crise.", "النموذج الإرشادي الجديد مش بيفرض نفسه إلا بعد أزمة طويلة."],
   "modélisation": ["/mɔ.de.li.za.sjɔ̃/", "La modélisation du climat repose sur des hypothèses explicites.", "نمذجة المناخ قائمة على فرضيات صريحة."],
   "simulation": ["/si.my.la.sjɔ̃/", "La simulation a révélé un risque que nul n’avait prévu.", "المحاكاة كشفت خطرًا محدش توقّعه."],
   "corrélation": ["/kɔ.ʁe.la.sjɔ̃/", "Une corrélation forte ne prouve pas encore une cause.", "ارتباط قوي لسه مش بيثبت سببًا."],
   "causalité": ["/ko.za.li.te/", "Établir la causalité exige une expérience contrôlée.", "إثبات السببية بيطلب تجربة مضبوطة."],
   "particule": ["/paʁ.ti.kyl/", "Chaque particule découverte déplace les frontières du modèle.", "كل جسيم مكتشف بيحرّك حدود النموذج."],
   "neurone": ["/nø.ʁɔn/", "Un neurone isolé ne pense pas ; c’est le réseau qui apprend.", "خلية عصبية معزولة مش بتفكر؛ الشبكة هي اللي بتتعلم."],
   "photosynthèse": ["/fɔ.tɔ.sɛ̃.tɛz/", "La photosynthèse convertit la lumière en matière vivante.", "البناء الضوئي بيحوّل الضوء لمادة حية."],
   "gravité": ["/ɡʁa.vi.te/", "La gravité courbe la trajectoire même de la lumière.", "الجاذبية بتحني مسار الضوء نفسه."],
   "relativité": ["/ʁə.la.ti.vi.te/", "La relativité a redéfini le temps et l’espace ensemble.", "النسبية أعادت تعريف الزمن والمكان معًا."],
   "mutation": ["/my.ta.sjɔ̃/", "Une mutation peut être neutre, délétère ou avantageuse.", "الطفرة ممكن تكون محايدة أو ضارة أو نافعة."],
   "génome": ["/ʒe.nom/", "Séquencer un génome ne dit pas encore comment il s’exprime.", "تحديد تسلسل الجينوم لسه مش بيقول إزاي بيعبّر عن نفسه."],
   "robotique": ["/ʁɔ.bɔ.tik/", "La robotique chirurgicale exige une précision au millimètre.", "الروبوتات الجراحية بتطلب دقة بالمليمتر."],
   "télescope": ["/te.les.kɔp/", "Ce télescope observe des galaxies vieilles de milliards d’années.", "التلسكوب ده بيرصد مجرات عمرها مليارات السنين."],
   "astrophysique": ["/as.tʁo.fi.zik/", "L’astrophysique lit l’histoire de l’univers dans sa lumière.", "الفيزياء الفلكية بتقرأ تاريخ الكون في ضوئه."]
  },
  "grammar": {
   "title": "Concordance complète et conditionnel passé 2e forme",
   "titleAr": "توافق الأزمنة الكامل والصيغة الشرطية الماضية بصيغته الثانية الأدبية",
   "when": "في نقل الكلام بعد فعل ماضٍ (il a dit que...) بنرجّع الأزمنة درجة: présent → imparfait، passé composé → plus-que-parfait، futur → conditionnel présent، futur antérieur → conditionnel passé، impératif → de + مصدر أو subjonctif. الحقائق العلمية الثابتة ممكن تفضل في الحاضر: Il a rappelé que la lumière se propage dans le vide. وفي السرد الأدبي الرفيع، الـconditionnel passé بصيغته الثانية (شكله شكل subjonctif plus-que-parfait: j’eusse fait, il fût venu) بيحل محل الصيغة الأولى في جملة النتيجة: Si tu m’eusses écouté, tu eusses compris. استعماله في كلام عادي متكلّف جدًا؛ مكانه الرواية الكلاسيكية والنص الرفيع.",
   "form": "توافق: « Je publierai demain » → Il a dit qu’il publierait le lendemain. « J’ai fini » → qu’il avait fini. « Viens ! » → Il lui a dit de venir. ظروف الزمان بتتحول: aujourd’hui → ce jour-là، demain → le lendemain، hier → la veille، ici → là. صيغة ثانية: subjonctif imparfait من avoir/être + participe passé: j’eusse publié، elle fût venue، nous eussions compris. تركيبها الأدبي الكامل: Si + subjonctif plus-que-parfait، نتيجة بالصيغة الثانية: Si le modèle eût été exact, la simulation eût prévu l’écart. أما الحديث: Si le modèle avait été exact, la simulation aurait prévu l’écart.",
   "examples": [
    {"t": "La chercheuse a affirmé que la corrélation observée ne prouvait pas la causalité.", "ar": "أكدت الباحثة إن الارتباط المرصود مش بيثبت السببية. (présent → imparfait)"},
    {"t": "Il avait annoncé qu’il publierait ses données le lendemain.", "ar": "كان أعلن إنه هينشر بياناته في اليوم التالي. (futur → conditionnel، وdemain → le lendemain)"},
    {"t": "Si le télescope eût été orienté plus tôt, nous eussions vu l’explosion.", "ar": "لو كان التلسكوب وُجّه أبكر، كنا شفنا الانفجار. (صيغة ثانية أدبية في الشرط والنتيجة)"}
   ],
   "mistakes": [
    {"w": "Il a dit qu’il viendra demain. (récit au passé)", "r": "Il a dit qu’il viendrait le lendemain.", "why": "بعد فعل نقل ماضٍ: futur → conditionnel présent، وdemain → le lendemain."},
    {"w": "Si tu m’eusses écouté hier au bureau, tu eusses compris le rapport. (conversation)", "r": "Si tu m’avais écouté hier au bureau, tu aurais compris le rapport.", "why": "الصيغة الثانية أدبية كلاسيكية؛ في محادثة مكتب بتبان مسرحية متكلّفة."},
    {"w": "Elle a demandé si la simulation était-elle terminée.", "r": "Elle a demandé si la simulation était terminée.", "why": "في السؤال غير المباشر مفيش قلب ترتيب: si + فاعل + فعل بترتيب عادي."}
   ],
   "quiz": [
    {"q": "« Je séquencerai le génome demain. » → Il a promis qu’il ___ le génome le lendemain.", "o": ["séquencera", "séquencerait", "séquençait", "séquenceraient"], "a": 1, "why": "futur بعد نقل ماضٍ بيبقى conditionnel présent: qu’il séquencerait."},
    {"q": "Dans un roman classique : « Si elle eût su, elle ___ partie. »", "o": ["serait", "fût", "était", "fusse"], "a": 1, "why": "النتيجة بالصيغة الثانية الأدبية: elle fût partie، بدل serait partie الحديثة."}
   ,{"q":"Veuillez trouver ___ la facture.","o":["ci-jointe","ci-joints","ci-jointes","ci-joint"],"a":3,"why":"ci-joint قبل الاسم ثابتة، حتى لو الاسم مؤنث."}]
  },
  "dialogue": [
   {"fr": "La simulation prédit un réchauffement plus rapide que prévu.", "ar": "المحاكاة بتتنبأ باحترار أسرع من المتوقع."},
   {"fr": "Le rapport précise pourtant que la corrélation ne vaut pas causalité.", "ar": "التقرير بيحدد مع ذلك إن الارتباط مش بيساوي سببية."},
   {"fr": "La modélisation repose sur des hypothèses qu’il faut expliciter.", "ar": "النمذجة قائمة على فرضيات لازم تتوضّح صراحة."},
   {"fr": "Un paradigme ne tombe que lorsqu’un autre explique davantage.", "ar": "النموذج الإرشادي مش بيقع إلا لما غيره يفسّر أكتر."},
   {"fr": "Le télescope a capté une particule d’une énergie inouïe.", "ar": "التلسكوب التقط جسيمًا بطاقة هائلة لا تُصدَّق."},
   {"fr": "L’astrophysique avance ainsi, d’observation en réfutation.", "ar": "الفيزياء الفلكية بتتقدم كده، من رصد لدحض."},
   {"fr": "Et le génome ? Une mutation suffit parfois à changer un destin.", "ar": "والجينوم؟ طفرة واحدة أحيانًا تكفي لتغيير مصير."},
   {"fr": "La robotique et le neurone artificiel posent la même question : qu’est-ce qu’apprendre ?", "ar": "الروبوتات والخلية العصبية الاصطناعية بيطرحوا نفس السؤال: ما التعلم؟"}
  ],
  "reading": {
   "fr": "Chaque époque scientifique vit dans un paradigme qu’elle prend pour le réel même. La modélisation, pourtant, ne prétend pas copier le monde : elle en propose une carte simplifiée, utile précisément parce qu’elle omet. La simulation explore ensuite ce que la carte permet de prévoir, sans jamais confondre corrélation et causalité. De la photosynthèse à la relativité, du neurone au génome, les modèles les plus féconds sont ceux qui acceptent leur propre réfutation. Le télescope révèle des galaxies que nul œil ne verra jamais directement ; la robotique prolonge la main comme l’astrophysique prolonge le regard. Reste une leçon d’humilité : une particule, une mutation, un écart infime suffisent à déplacer l’édifice entier. La science n’avance point par certitudes accumulées, mais par erreurs enfin reconnues.",
   "ar": "كل عصر علمي يعيش داخل نموذج إرشادي يظنه الواقع نفسه. لكن النمذجة لا تدّعي نسخ العالم: إنها تقترح خريطة مبسطة له، نافعة بالضبط لأنها تحذف. ثم تستكشف المحاكاة ما تسمح الخريطة بتوقعه، دون خلط أبدًا بين الارتباط والسببية. من البناء الضوئي إلى النسبية، ومن الخلية العصبية إلى الجينوم، النماذج الأكثر عطاءً هي التي تقبل دحضها نفسه. التلسكوب يكشف مجرات لن تراها عين مباشرة أبدًا، والروبوتات تطيل اليد كما تطيل الفيزياء الفلكية النظر. وتبقى عبرة تواضع: جسيم واحد، أو طفرة، أو انحراف ضئيل، يكفي لتحريك البناء كله. العلم لا يتقدم بيقينيات متراكمة، بل بأخطاء يُعترف بها أخيرًا."
  },
  "writing": {
   "prompt": "اكتب فقرة (حوالي ٧ جمل) عن اكتشاف علمي تختاره: انقل تصريح باحث في الماضي بتوافق أزمنة كامل (فعل نقل ماضٍ + تحويل زمن وظرف)، وفرّق بين ارتباط وسببية، واستخدم الصيغة الثانية الأدبية مرة واحدة في جملة شرطية سردية مناسبة.",
   "model": "Hier, l’astrophysicienne a annoncé que son télescope avait capté un signal inattendu. Elle a précisé qu’elle publierait les données brutes le lendemain. La corrélation avec l’explosion observée ne prouvait pas, a-t-elle rappelé, une causalité directe. La simulation, pourtant, confirmait le modèle dans ses grandes lignes. Si l’instrument eût été calibré plus tôt, l’équipe eût détecté le phénomène dès la veille. Une particule, un écart, et le paradigme vacille. La science avance ainsi : par des modèles humbles et des erreurs reconnues."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la causalité</span>؟", "options": ["ارتباط إحصائي", "علاقة سبب ونتيجة", "نموذج إرشادي", "محاكاة"], "answer": 1, "why": "السببية علاقة سبب ونتيجة، أما الارتباط فهو corrélation."},
   {"q": "إزاي تقول «الجينوم» بالفرنساوي؟", "options": ["le gène", "le génome", "la particule", "la mutation"], "answer": 1, "why": "الجينوم هو le génome، مذكر."},
   {"q": "<span class=\"fr\" lang=\"fr\">Il a dit qu’il ___ le lendemain. (venir)</span> — اختر الصح:", "options": ["viendra", "viendrait", "vient"], "answer": 1, "why": "نقل ماضٍ: futur → conditionnel présent viendrait، وdemain → le lendemain."},
   {"q": "<span class=\"fr\" lang=\"fr\">Elle a affirmé que la corrélation ne ___ pas la causalité. (prouver)</span> — اختر الصح:", "options": ["prouve", "prouvait", "prouvera"], "answer": 1, "why": "présent بعد فعل نقل ماضٍ بيبقى imparfait: ne prouvait pas."},
   {"q": "في رواية كلاسيكية: <span class=\"fr\" lang=\"fr\">Si nous eussions su, nous ___ agi autrement.</span> — الصيغة الثانية:", "options": ["aurions", "eussions", "avions"], "answer": 1, "why": "النتيجة بالصيغة الثانية الأدبية: nous eussions agi، بدل aurions agi الحديثة."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">modélisation</span> و<span class=\"fr\" lang=\"fr\">simulation</span>؟", "options": ["مفيش فرق", "الأولى بناء نموذج مبسط، والتانية تشغيله لاستكشاف سيناريوهات", "العكس تمامًا", "الاتنين معناهم سببية وعلاقة سبب بنتيجة حتمية ومباشرة دايمًا"], "answer": 1, "why": "النمذجة بناء النموذج، والمحاكاة تشغيله واستكشاف نتائجه."},
   {"q": "في الحوار، إيه اللي التقرير بيحدده؟", "options": ["الارتباط يساوي سببية", "الارتباط لا يساوي سببية", "المحاكاة غلط دايمًا", "النموذج اكتمل"], "answer": 1, "why": "قال: la corrélation ne vaut pas causalité."},
   {"q": "حسب القراءة، النماذج الأكثر عطاءً هي إيه؟", "options": ["اللي تنسخ الواقع حرفيًا", "اللي تقبل دحضها نفسه", "اللي ما تتحذفش منها حاجة", "اللي تثبت يقينيات متراكمة"], "answer": 1, "why": "النص: ceux qui acceptent leur propre réfutation."},
   {"q": "أي جملة صح في نقل ماضٍ؟", "options": ["Il a demandé si télescope était-il prêt.", "Il a demandé si le télescope était prêt.", "Il a demandé est-ce que le télescope était prêt ?"], "answer": 1, "why": "سؤال غير مباشر: si + ترتيب عادي من غير قلب."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">neurone</span> مذكر ولا مؤنث؟", "options": ["مذكر", "مؤنث"], "answer": 0, "why": "بنقول un neurone، مذكر."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">un paradigme</span> عند كون؟", "options": ["مثال بسيط", "إطار نظري حاكم لعصر علمي", "جسيم صغير", "طفرة وراثية"], "answer": 1, "why": "البارادايم إطار نظري حاكم، مش مجرد مثال."},
   {"q": "<span class=\"fr\" lang=\"fr\">« J’ai fini hier. » → Il a dit qu’il ___ la veille. (finir)</span> — اختر الصح:", "options": ["a fini", "avait fini", "finira"], "answer": 1, "why": "passé composé بعد نقل ماضٍ بيبقى plus-que-parfait: qu’il avait fini la veille."},
   {"type": "input", "q": "كمّل بتوافق الأزمنة: <span class=\"fr\" lang=\"fr\">« Je viendrai. » → Il a dit qu’il ___.</span> — اكتب الفعل بس:", "accept": ["viendrait"], "why": "futur → conditionnel présent: qu’il viendrait."},
   {"type": "input", "q": "اكتب كلمة معناها «الفيزياء الفلكية» بالفرنساوي (من غير أداة):", "accept": ["astrophysique", "l’astrophysique"], "why": "الإجابة: l’astrophysique /as.tʁo.fi.zik/."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["le télescope", "le génome", "le neurone", "le paradigme"], "answer": 0, "why": "الكلمة هي le télescope ومعناها التلسكوب.", "audioBase": "télescope"}
  ]
 }
});
