/* Section-exam audit (build269): grammar quiz items get a 4th option
   (was 3: 33% guessing, correct uniquely longest in 54% of B2 items)
   and the level gram75 quiz items are appended to unit quiz arrays so
   the section grammar exam draws 20 from ~39, not 20 from 24 (retake
   overlap was ~16.7/20). Appended items sit after the first two, so
   lesson grammar steps are unchanged. */
window.MF_STAGE4=Object.assign(window.MF_STAGE4||{},{
 "C1-1": {
  "titleFr": "La recherche universitaire",
  "objective": "في نهاية الوحدة هتقدر تتكلم عن بحث أكاديمي من الإشكالية للمناقشة، وتقرأ نصوص أدبية وفلسفية قديمة وحديثة من غير ما تتعثر في صيغ الـsubjonctif الأدبية اللي بتظهر فيها.",
  "explain": "تنبيه إيقاع صريح: مفردات C1 الموسّعة حوالي 310 كلمة في الوحدة (15 أساسية + حوالي 295 موسّعة)، مقابل حوالي 175 في وحدة B2 — دي قفزة حجم مقصودة عند مدخل C1، فخد كلمات كل وحدة على دفعات صغيرة وراجعها بالتكرار المتباعد بدل ما تحاول تخلّصها في جلسة واحدة. فخاخ: problématique مش «مشكلة» عابرة، دي الإشكالية/السؤال المركزي للبحث، ومؤنث. وmémoire مذكر لما يعني رسالة ماجستير/بحث (un mémoire)، ومؤنث لما يعني الذاكرة (la mémoire). وdémarche هنا منهج/مسار فكري مش «خطوة». وérudit اسم وصفة (عالِم واسع الاطّلاع) أما érudition فهي الاطّلاع نفسه. والـsubjonctif imparfait زي qu’il fût وqu’elle parlât شكله غريب لكنه بيظهر في الأدب والامتحانات، ومش مطلوب منك تستخدمه في كلامك اليومي.",
  "vocab": {
   "problématique": ["/pʁɔ.ble.ma.tik/", "La problématique de ce mémoire porte sur la transmission des manuscrits médiévaux.", "إشكالية البحث ده بتتناول نقل المخطوطات في العصور الوسطى."],
   "dissertation": ["/di.sɛʁ.ta.sjɔ̃/", "Sa dissertation oppose deux lectures du même texte avant de trancher.", "مقاله الحجاجي بيقابل بين قراءتين لنفس النص قبل ما يحسم."],
   "mémoire": ["/me.mwaʁ/", "Elle soutiendra son mémoire de master devant un jury de trois professeurs.", "هتناقش رسالة الماجستير بتاعتها قدام لجنة من تلات أساتذة."],
   "soutenance": ["/sut.nɑ̃s/", "La soutenance a duré deux heures, questions du jury comprises.", "المناقشة استمرت ساعتين، بما فيها أسئلة اللجنة."],
   "corpus": ["/kɔʁ.pys/", "Son corpus réunit quarante lettres écrites entre 1880 et 1914.", "مدوّنة بحثه بتضم أربعين رسالة مكتوبة بين ١٨٨٠ و١٩١٤."],
   "bibliographie": ["/bi.bli.jɔ.ɡʁa.fi/", "Une bibliographie commentée vaut mieux qu’une longue liste indifférenciée.", "قائمة مراجع مشروحة أفضل من قائمة طويلة من غير تمييز."],
   "citation": ["/si.ta.sjɔ̃/", "Chaque citation doit être exacte, guillemets et référence à l’appui.", "كل اقتباس لازم يكون دقيق، بعلامات تنصيص ومرجع يدعمه."],
   "note de bas de page": ["/nɔt də bɑ də paʒ/", "La note de bas de page précise la source sans interrompre la lecture.", "الهامش أسفل الصفحة بيحدد المصدر من غير ما يقطع القراءة."],
   "synthèse": ["/sɛ̃.tɛz/", "La synthèse ne juxtapose pas les idées : elle les articule.", "التركيب/الخلاصة مش بيحط الأفكار جنب بعض، هو بيربطها ببعض."],
   "antithèse": ["/ɑ̃.ti.tɛz/", "Après la thèse, l’antithèse examine les arguments contraires.", "بعد الأطروحة، النقيض بيفحص الحجج المضادة."],
   "démarche": ["/de.maʁʃ/", "Sa démarche consiste à partir des archives pour remonter aux idées.", "منهجه بيبدأ من الأرشيف ويرجع منه للأفكار."],
   "érudition": ["/e.ʁy.di.sjɔ̃/", "Son érudition impressionne, mais elle ne remplace pas l’analyse.", "اطّلاعه الواسع مبهر، بس ما بيحلّش محل التحليل."],
   "érudit": ["/e.ʁy.di/", "Cet érudit connaît les variantes de chaque manuscrit par cœur.", "العالِم واسع الاطّلاع ده حافظ اختلافات كل مخطوطة عن ظهر قلب."],
   "plagiat": ["/pla.ʒja/", "Le plagiat, même partiel, peut annuler la soutenance.", "السرقة العلمية، حتى لو جزئية، ممكن تلغي المناقشة."],
   "archives": ["/aʁ.ʃiv/", "Les archives départementales conservent les registres depuis le XVIIIe siècle.", "أرشيف المحافظة بيحفظ السجلات من القرن التمنتاشر."]
  },
  "grammar": {
   "title": "Le subjonctif littéraire (reconnaissance) : imparfait et plus-que-parfait",
   "titleAr": "الـsubjonctif الأدبي: تعرّف وفهم الماضي الناقص والماضي التام",
   "when": "في الأدب والكتابة الرسمية جدًا، لما الفعل الرئيسي في الماضي، الـsubjonctif بياخد صيغة أدبية: imparfait du subjonctif لحدث متزامن أو لاحق (il fallait qu’il vînt)، وplus-que-parfait du subjonctif لحدث سابق (il regrettait qu’elle fût partie). في الكلام الحديث بنقول il fallait qu’il vienne وil regrettait qu’elle soit partie، فالمطلوب C1 إنك تفهم الصيغة الأدبية وتتعرف عليها، وتعرف تستخدمها في كتابة رسمية لو اخترت الأسلوب ده.",
   "form": "Imparfait du subjonctif: من passé simple + نهايات -sse, -sses, -^t, -ssions, -ssiez, -ssent: que je parlasse, que tu parlasses, qu’il parlât, que nous parlassions. أفعال مهمة: être → que je fusse, qu’il fût؛ avoir → que j’eusse, qu’il eût؛ faire → qu’il fît؛ venir → qu’il vînt؛ pouvoir → qu’il pût. Plus-que-parfait du subjonctif: imparfait du subjonctif من avoir/être + participe passé: qu’il eût fini, qu’elle fût partie. وتنبيه: qu’il eût fini ممكن تيجي بمعنى conditionnel passé أدبي: s’il eût su = s’il avait su.",
   "examples": [
    {"t": "Le directeur exigea que le mémoire fût déposé avant la fin du mois.", "ar": "المدير اشترط إن البحث يتسلّم قبل آخر الشهر."},
    {"t": "Bien qu’elle eût consulté toutes les archives, une lettre lui échappa.", "ar": "رغم إنها راجعت الأرشيف كله، رسالة واحدة فلتت منها."},
    {"t": "Il cherchait un corpus qui permît de comparer les deux époques.", "ar": "كان بيدوّر على مدوّنة تسمح بمقارنة العصرين."}
   ],
   "mistakes": [
    {"w": "Il fallait qu’il venait à la soutenance.", "r": "Il fallait qu’il vînt à la soutenance. (littéraire) / Il fallait qu’il vienne. (moderne)", "why": "falloir que بيفرض الـsubjonctif؛ venir أدبيًا qu’il vînt وحديثًا qu’il vienne، وممنوع الـindicatif venait."},
    {"w": "Bien qu’il ait été érudit, il commit un plagiat.", "r": "Bien qu’il fût érudit, il commit un plagiat.", "why": "في التوافق الأدبي مع فعل رئيسي ماضي (commit)، بنستخدم imparfait du subjonctif: qu’il fût، مش صيغة حديثة مخلوطة."},
    {"w": "Je voulais qu’elle eusse terminé sa synthèse.", "r": "Je voulais qu’elle eût terminé sa synthèse.", "why": "مع elle النهاية -^t: qu’elle eût؛ أما eusse فدي مع je."}
   ],
   "quiz": [
    {"q": "Le jury demanda que la candidate ___ sa démarche. (expliquer, style littéraire)", "o": ["expliquât", "expliquait", "expliquera", "expliqua"], "a": 0, "why": "توافق أدبي بعد ماضي: imparfait du subjonctif qu’elle expliquât."},
    {"q": "« S’il eût connu la source, il l’aurait citée » équivaut à :", "o": ["S’il connaît la source…", "S’il avait connu la source…", "S’il connaîtra la source…", "S'il aurait connu"], "a": 1, "why": "plus-que-parfait du subjonctif في جملة si الأدبية = plus-que-parfait de l’indicatif."}
   ,{"q":"Une fois les lettres ___, elle est sortie.","o":["envoyé","envoyée","envoyées","envoyés"],"a":2,"why":"les lettres جمع مؤنث: envoyées."},{"q":"Deux solutions existent. ___ semble plus réaliste.","o":["La seconde","Seconde elle","Celle","Il"],"a":0,"why":"إعادة تسمية مرتبة: la seconde."}]
  },
  "dialogue": [
   {"fr": "Ta problématique est-elle enfin arrêtée pour le mémoire ?", "ar": "إشكاليتك اتحددت أخيرًا للبحث؟"},
   {"fr": "Oui : je compare deux corpus, et ma démarche part des archives.", "ar": "أيوه: بقارن مدوّنتين، ومنهجي بيبدأ من الأرشيف."},
   {"fr": "Le jury exigera que chaque citation soit vérifiable.", "ar": "اللجنة هتشترط إن كل اقتباس يكون قابل للتحقق."},
   {"fr": "Je mets donc la référence en note de bas de page, systématiquement.", "ar": "فبحط المرجع في هامش أسفل الصفحة، بشكل منهجي."},
   {"fr": "Et ta dissertation, thèse, antithèse, synthèse ?", "ar": "ومقالك الحجاجي، أطروحة ونقيض وتركيب؟"},
   {"fr": "Exactement, mais la synthèse doit dépasser la simple opposition.", "ar": "بالظبط، بس التركيب لازم يتجاوز مجرد المقابلة."},
   {"fr": "Attention au plagiat involontaire dans la bibliographie.", "ar": "خد بالك من السرقة العلمية غير المقصودة في المراجع."},
   {"fr": "Un érudit m’a prévenue : l’érudition sans rigueur ne suffit pas à la soutenance.", "ar": "عالِم واسع الاطّلاع حذّرني: الاطّلاع من غير دقة مش كفاية للمناقشة."}
  ],
  "reading": {
   "fr": "Lorsque l’historienne entra dans les archives, elle ne cherchait pas une confirmation, mais une question. Son mémoire devait reposer sur un corpus de lettres que nul n’avait encore confrontées. Il fallait qu’elle lût chaque pièce avant de formuler sa problématique, car une citation isolée peut tromper le chercheur le plus érudit. Bien qu’elle eût classé des centaines de documents, une note de bas de page, presque effacée, renversa son hypothèse. Sa démarche changea alors : au lieu d’opposer thèse et antithèse de façon mécanique, elle construisit une synthèse qui rendait justice aux contradictions des sources. Le jour de la soutenance, le jury salua cette honnêteté intellectuelle, tout en rappelant que l’érudition ne protège jamais, à elle seule, contre le plagiat des idées reçues.",
   "ar": "لما المؤرخة دخلت الأرشيف، ماكانتش بتدوّر على تأكيد، لكن على سؤال. بحثها كان لازم يقوم على مدوّنة رسائل محدش قارنها ببعض قبل كده. كان لازم تقرأ كل وثيقة قبل ما تصيغ إشكاليتها، لأن اقتباس معزول ممكن يضلّل أكثر باحث اطّلاعًا. ورغم إنها صنّفت مئات الوثائق، هامش أسفل صفحة شبه ممحو قلب فرضيتها. فاتغيّر منهجها: بدل مقابلة الأطروحة والنقيض ميكانيكيًا، بنت تركيبًا أنصف تناقضات المصادر. ويوم المناقشة، اللجنة حيّت الأمانة الفكرية دي، مع التذكير إن الاطّلاع الواسع لوحده عمره ما بيحمي من سرقة الأفكار الجاهزة."
  },
  "writing": {
   "prompt": "اكتب فقرة أكاديمية (حوالي ٧ جمل) تقدّم فيها مشروع بحث: الإشكالية، المدوّنة، المنهج، ومصدرين، وازاي هتتجنب الـplagiat. استخدم على الأقل صيغة subjonctif أدبية واحدة بشكل صحيح.",
   "model": "Ce mémoire se propose d’examiner la manière dont les lettres d’exil construisent une identité partagée. La problématique est la suivante : la correspondance entretient-elle le lien avec le pays d’origine, ou consacre-t-elle la rupture ? Le corpus réunit soixante lettres conservées aux archives municipales. Ma démarche consiste à confronter chaque citation à son contexte d’écriture. Il fallait que je lusse l’ensemble du fonds avant de retenir une hypothèse. La bibliographie distinguera les sources primaires des études critiques. Ainsi, la synthèse finale reposera sur des preuves vérifiables, loin de tout plagiat."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la problématique</span> في بحث جامعي؟", "options": ["مشكلة إدارية", "الإشكالية", "قائمة المراجع", "يوم المناقشة"], "answer": 1, "why": "problématique هي السؤال المركزي اللي البحث بيجاوب عنه."},
   {"q": "إزاي تقول «مناقشة رسالة» بالفرنساوي؟", "options": ["la synthèse", "le corpus", "la soutenance", "la démarche"], "answer": 2, "why": "المناقشة قدام اللجنة هي la soutenance."},
   {"q": "<span class=\"fr\" lang=\"fr\">Il exigea qu’elle ___ présente. (être, style littéraire)</span> — اختر الصح:", "options": ["était", "fût", "soit été", "serait"], "answer": 1, "why": "imparfait du subjonctif من être مع elle: qu’elle fût."},
   {"q": "<span class=\"fr\" lang=\"fr\">Bien qu’il ___ toutes les archives, il manqua une lettre. (consulter, antériorité littéraire)</span> — اختر الصح:", "options": ["eût consulté", "consultait", "consultera", "consulterait"], "answer": 0, "why": "حدث سابق على فعل ماضي: plus-que-parfait du subjonctif qu’il eût consulté."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">un mémoire</span> و<span class=\"fr\" lang=\"fr\">la mémoire</span>؟", "options": ["مفيش فرق", "الأول بحث/رسالة، والتانية الذاكرة", "الأول الذاكرة، والتانية بحث", "الاتنين مؤنث"], "answer": 1, "why": "un mémoire مذكر بمعنى بحث، وla mémoire مؤنث بمعنى ذاكرة."},
   {"q": "أي جملة بأسلوب أدبي سليم؟", "options": ["Il fallait qu’il venait.", "Il fallait qu’il vînt.", "Il fallait qu’il viendra.", "Il fallait qu’il vient."], "answer": 1, "why": "venir في imparfait du subjonctif: qu’il vînt."},
   {"q": "في الحوار، المرجع بيتحط فين؟", "options": ["في العنوان", "في هامش أسفل الصفحة", "في قائمة المراجع بس", "مش بيتحط"], "answer": 1, "why": "قال: je mets la référence en note de bas de page."},
   {"q": "حسب القراءة، إيه اللي قلب فرضية المؤرخة؟", "options": ["اقتباس مشهور", "هامش شبه ممحو", "رأي اللجنة", "رسالة جديدة من الناشر"], "answer": 1, "why": "النص: une note de bas de page, presque effacée, renversa son hypothèse."},
   {"q": "صح ولا غلط: <span class=\"fr\" lang=\"fr\">la synthèse</span> مجرد وضع الأفكار جنب بعض من غير ربط.", "options": ["صح", "غلط، هي بتربط الأفكار وتتجاوز المقابلة", "صح في الأدب بس، أما في البحث العلمي فهي مجرد تجميع", "غلط لأنها قائمة مراجع"], "answer": 1, "why": "التركيب بيربط الأفكار ويتجاوز تعارض الأطروحة والنقيض."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">le plagiat</span>؟", "options": ["الاطّلاع الواسع", "السرقة العلمية", "المنهج", "الهامش"], "answer": 1, "why": "le plagiat هو نقل عمل غيرك ونسبته لنفسك."},
   {"q": "<span class=\"fr\" lang=\"fr\">S’il ___ su, il aurait cité la source. (style littéraire)</span> — اختر الصح:", "options": ["eût", "eusse", "ait", "aura"], "answer": 0, "why": "مع il: s’il eût su = s’il avait su أدبيًا."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">démarche</span> في سياق البحث معناها الأقرب؟", "options": ["خطوة على السلم", "منهج/مسار فكري", "إجراء إداري بس", "مشية"], "answer": 1, "why": "démarche بحثيًا هي المنهج والمسار الفكري المتبع."},
   {"type": "input", "q": "اكتب صيغة imparfait du subjonctif من <span class=\"fr\" lang=\"fr\">être</span> مع <span class=\"fr\" lang=\"fr\">il</span> في: <span class=\"fr\" lang=\"fr\">Il fallait qu’il ___ érudit.</span> — كلمة واحدة:", "accept": ["fût"], "why": "être أدبيًا: que je fusse, qu’il fût."},
   {"type": "input", "q": "اكتب كلمة معناها «قائمة المراجع» بالفرنساوي (من غير أداة):", "accept": ["bibliographie", "la bibliographie"], "why": "الإجابة: la bibliographie."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la soutenance", "la synthèse", "la citation", "la dissertation"], "answer": 0, "why": "الكلمة هي la soutenance ومعناها مناقشة الرسالة.", "audioBase": "soutenance"}
  ]
 },
 "C1-2": {
  "titleFr": "Littérature et poésie",
  "objective": "في نهاية الوحدة هتقدر تحلّل نص أدبي بمصطلحات دقيقة، وتفهم أخبار الصحافة لما تنقل معلومة من غير ما تأكدها، باستخدام الـconditionnel journalistique بوعي.",
  "explain": "فخاخ: point de vue مش «رأي» بس، في السرد هو زاوية الرؤية/التبئير. وlyrisme غنائية/فيض عاطفي مش «كلمات أغنية». وironie سخرية بتقول عكس المقصود، أما satire فهجاء ناقد للمجتمع، وparodie محاكاة ساخرة لأسلوب أو عمل. وأخطر فخ صحفي: le romancier aurait plag... يعني «يُقال/حسب مصادر» مش إثبات؛ الخلط بينه وبين الماضي المؤكد بيحوّل إشاعة لحقيقة.",
  "vocab": {
   "romancier": ["/ʁɔ.mɑ̃.sje/", "Ce romancier construit ses intrigues comme des enquêtes policières.", "الروائي ده بيبني حبكاته زي تحقيقات بوليسية."],
   "poème": ["/pɔ.ɛm/", "Elle a appris ce poème par cœur dès la première lecture.", "حفظت القصيدة دي عن ظهر قلب من أول قراءة."],
   "strophe": ["/stʁɔf/", "Chaque strophe compte quatre vers et un refrain discret.", "كل مقطع شعري فيه أربع أبيات ولازمة خفيفة."],
   "rime": ["/ʁim/", "La rime riche rapproche des sons presque identiques.", "القافية الغنية بتقرّب أصوات شبه متطابقة."],
   "lyrisme": ["/li.ʁism/", "Le lyrisme de ces pages tient à l’élan des phrases plus qu’aux images.", "غنائية الصفحات دي جاية من اندفاع الجمل أكتر من الصور."],
   "allégorie": ["/a.le.ɡɔ.ʁi/", "La caverne est une allégorie de l’ignorance et de la libération.", "الكهف رمز تمثيلي/أليجوريا للجهل والتحرر."],
   "ironie": ["/i.ʁɔ.ni/", "Son ironie blesse sans jamais élever la voix.", "سخريته بتجرح من غير ما يعلّي صوته أبدًا."],
   "satire": ["/sa.tiʁ/", "Cette satire dénonce la vanité des puissants avec un rire froid.", "الهجاء ده بيفضح غرور الأقوياء بضحك بارد."],
   "parodie": ["/pa.ʁɔ.di/", "La parodie imite le style du roman policier pour s’en moquer.", "المحاكاة الساخرة بتقلّد أسلوب الرواية البوليسية عشان تسخر منه."],
   "protagoniste": ["/pʁɔ.ta.ɡɔ.nist/", "Le protagoniste hésite entre la loyauté et la vérité.", "البطل/الشخصية المحورية بيتردد بين الولاء والحقيقة."],
   "dénouement": ["/de.nu.mɑ̃/", "Le dénouement révèle que le témoin avait tout inventé.", "الحل/الخاتمة بيكشف إن الشاهد اخترع كل حاجة."],
   "rebondissement": ["/ʁə.bɔ̃.dis.mɑ̃/", "Un rebondissement inattendu relance l’intrigue au dernier chapitre.", "تطوّر مفاجئ بيعيد إطلاق الحبكة في الفصل الأخير."],
   "narration": ["/na.ʁa.sjɔ̃/", "La narration alterne le présent du héros et ses souvenirs d’enfance.", "السرد بيتناوب بين حاضر البطل وذكريات طفولته."],
   "point de vue": ["/pwɛ̃ də vy/", "Le point de vue interne nous enferme dans la conscience du protagoniste.", "وجهة النظر الداخلية بتحبسنا في وعي البطل."],
   "chapitre": ["/ʃa.pitʁ/", "Le chapitre final ne compte que trois pages, mais il change tout.", "الفصل الأخير تلات صفحات بس، لكنه بيغيّر كل حاجة."]
  },
  "grammar": {
   "title": "Le conditionnel journalistique",
   "titleAr": "الصيغة الشرطية الصحفية: نقل الخبر من غير تأكيده",
   "when": "الصحافة الفرنساوية بتستخدم الـconditionnel لنقل معلومة من مصدر من غير ما تتبناها: présent للحدث الجاري أو المستقبلي المزعوم (le ministre démissionnerait demain)، وpassé للحدث اللي حصل حسب المصدر (le romancier aurait copié un manuscrit). وظيفته الحذر ونسبة الكلام لمصدره، وغالبًا مع selon, d’après, aux dires de. لو المعلومة مؤكدة رسميًا، الصحفي بيستخدم الـindicatif، فاختيار الصيغة نفسه موقف من صدق الخبر.",
   "form": "Conditionnel présent: radical du futur + نهايات imparfait: il démissionnerait, ils annonceraient. Conditionnel passé: conditionnel من avoir/être + participe passé: il aurait annoncé, elle serait partie. صيغ ثابتة في الأخبار: aurait été aperçu (يُقال إنه شوهد)، serait en fuite، aurait l’intention de. وتنبيه: ده مش شرط si؛ مفيش فرضية، فيه مسافة من الخبر.",
   "examples": [
    {"t": "Selon l’éditeur, le romancier aurait achevé son dernier chapitre hier soir.", "ar": "حسب الناشر، يُقال إن الروائي أنهى فصله الأخير امبارح بالليل."},
    {"t": "La poétesse préparerait un recueil entièrement consacré à la mer.", "ar": "يُقال إن الشاعرة بتحضّر ديوان مخصص بالكامل للبحر."},
    {"t": "D’après un témoin, le manuscrit aurait été dérobé avant la publication.", "ar": "حسب شاهد، يُقال إن المخطوطة اتسرقت قبل النشر."}
   ],
   "mistakes": [
    {"w": "Le journal affirme avec certitude que le poète aurait volé ces vers.", "r": "Le journal rapporte que le poète aurait volé ces vers, sans le confirmer.", "why": "aurait volé صيغة حذر ونقل، فما تنفعش مع تأكيد قاطع؛ التأكيد بيحتاج indicatif ودليل."},
    {"w": "Si le romancier aurait fini, il publierait.", "r": "Si le romancier avait fini, il publierait.", "why": "بعد si ممنوع الـconditionnel؛ بنستخدم plus-que-parfait أو imparfait حسب الزمن."},
    {"w": "Elle serait écrit une satire célèbre.", "r": "Elle aurait écrit une satire célèbre.", "why": "écrire بياخد avoir: elle aurait écrit، مش serait."}
   ],
   "quiz": [
    {"q": "« Le protagoniste serait inspiré d’un personnage réel » signifie :", "o": ["C’est prouvé par des documents officiels", "On le dit, sans confirmation", "C’est faux", "C'est confirmé par l'auteur lui-même"], "a": 1, "why": "الـconditionnel الصحفي بينسب المعلومة لمصدر من غير تأكيد."},
    {"q": "D’après la radio, l’auteur ___ un prix international. (recevoir, hier, non confirmé)", "o": ["a reçu", "aurait reçu", "recevra", "aurait reçue"], "a": 1, "why": "حدث ماضي غير مؤكد: conditionnel passé aurait reçu."}
   ,{"q":"___ la vérité, il a changé d'avis.","o":["Compris que","Ayant compris","Il comprend","Avoir comprendre"],"a":1,"why":"مشارك ماضي مركب للسبب/الأسبقية: ayant compris."},{"q":"Le gouvernement a annoncé une réforme. ___ inquiète les syndicats.","o":["Il","Cette mesure","Celui","En"],"a":1,"why":"إعادة تسمية تلخّص: cette mesure."}]
  },
  "dialogue": [
   {"fr": "Tu as lu la critique ? Le romancier aurait plagié le dénouement d’un classique.", "ar": "قريت النقد؟ يُقال إن الروائي سرق خاتمة عمل كلاسيكي."},
   {"fr": "Aurait, justement : rien n’est prouvé, et la parodie assume ses emprunts.", "ar": "«يُقال» بالظبط: مفيش حاجة مثبتة، والمحاكاة الساخرة معلنة اقتباساتها."},
   {"fr": "Pour moi, son ironie relève de la satire, pas du vol.", "ar": "بالنسبالي، سخريته من الهجاء الناقد، مش سرقة."},
   {"fr": "Le point de vue interne rend le protagoniste très attachant.", "ar": "وجهة النظر الداخلية بتخلي البطل محبّب جدًا."},
   {"fr": "Et chaque chapitre se termine sur un rebondissement.", "ar": "وكل فصل بيخلص بتطوّر مفاجئ."},
   {"fr": "Tu préfères sa narration ou ses poèmes ?", "ar": "بتفضل سرده ولا قصايده؟"},
   {"fr": "Ses poèmes : une strophe suffit à installer le lyrisme, rime après rime.", "ar": "قصايده: مقطع واحد يكفي لتأسيس الغنائية، قافية ورا قافية."},
   {"fr": "L’allégorie du voyage y traverse tout le recueil, paraît-il.", "ar": "رمزية الرحلة بتخترق الديوان كله، على ما يبدو."}
  ],
  "reading": {
   "fr": "La presse littéraire s’est emballée cette semaine : un romancier célèbre aurait retrouvé, dans les papiers de sa grand-mère, le chapitre perdu d’un poème épique. Selon son éditeur, le texte compterait douze strophes d’une grande pureté, où la rime soutient un lyrisme rare. Mais les spécialistes restent prudents : l’allégorie centrale rappellerait étrangement une satire du siècle précédent, et la narration, en point de vue interne, semblerait trop moderne pour l’époque supposée. Le protagoniste, un marin sans mémoire, y connaîtrait un rebondissement final digne d’un roman contemporain. En attendant l’expertise, le conditionnel s’impose : il protège le lecteur contre l’enthousiasme des titres et rappelle qu’une ironie de l’histoire peut transformer un scoop en parodie involontaire.",
   "ar": "الصحافة الأدبية اتحمست الأسبوع ده: يُقال إن روائي مشهور لقى، في أوراق جدته، الفصل المفقود من قصيدة ملحمية. حسب ناشره، يُقال إن النص فيه اتناشر مقطعًا بنقاء كبير، والقافية فيه بتدعم غنائية نادرة. لكن المتخصصين حذرين: يُقال إن الرمزية المركزية بتفكّر بشكل غريب بهجاء من القرن اللي فات، والسرد بوجهة نظر داخلية يبدو أحدث من العصر المفترض. ويُقال إن البطل، بحّار فاقد الذاكرة، بيواجه فيه تطوّرًا أخيرًا يليق برواية معاصرة. وفي انتظار الخبرة، صيغة الاحتمال الصحفية بتفرض نفسها: بيحمي القارئ من حماس العناوين وبيفكّرنا إن سخرية التاريخ ممكن تحوّل السبق الصحفي لمحاكاة ساخرة غير مقصودة."
  },
  "writing": {
   "prompt": "اكتب فقرة نقدية (حوالي ٧ جمل) عن رواية أو قصيدة: البطل، وجهة النظر، تطوّر مفاجئ، والخاتمة، وانقل معلومة غير مؤكدة عن المؤلف بالـconditionnel journalistique مع مصدرها.",
   "model": "Ce roman s’ouvre sur un protagoniste qui a tout perdu, sauf sa mémoire des lieux. La narration, en point de vue interne, nous fait partager ses doutes sans les résoudre. Chaque chapitre ajoute une pièce au puzzle, jusqu’au rebondissement central. L’ironie du romancier vise alors les certitudes du lecteur lui-même. Le dénouement, sobre et inattendu, refuse toute consolation facile. Selon un journal, l’auteur aurait écrit la fin en une seule nuit. Vrai ou faux, ce récit possède le lyrisme discret des œuvres qui durent."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">le dénouement</span>؟", "options": ["بداية الرواية", "حل العقدة/الخاتمة", "المقطع الشعري", "القافية"], "answer": 1, "why": "le dénouement هو حل الحبكة في النهاية."},
   {"q": "إزاي تقول «محاكاة ساخرة» بالفرنساوي؟", "options": ["la satire", "l’allégorie", "la parodie", "l’ironie"], "answer": 2, "why": "المحاكاة الساخرة لعمل أو أسلوب هي la parodie."},
   {"q": "<span class=\"fr\" lang=\"fr\">Selon la presse, le poète ___ ce recueil en exil. (écrire, non confirmé)</span> — اختر الصح:", "options": ["a écrit", "aurait écrit", "écrira", "écrivait"], "answer": 1, "why": "خبر ماضي منقول من غير تأكيد: aurait écrit."},
   {"q": "<span class=\"fr\" lang=\"fr\">Le ministre ___ demain, d’après son entourage.</span> — معلومة مستقبلية غير مؤكدة:", "options": ["démissionnerait", "a démissionné", "démissionnait hier", "démissionnera"], "answer": 0, "why": "conditionnel présent صحفي لحدث مزعوم قادم: démissionnerait."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">ironie</span> و<span class=\"fr\" lang=\"fr\">satire</span>؟", "options": ["مفيش فرق", "ironie قول عكس المقصود سخريةً، وsatire هجاء ناقد للمجتمع", "satire مدح للشخصيات والأبطال، وironie رثاء على الأطلال القديمة", "الاتنين أنواع قافية"], "answer": 1, "why": "ironie آلية قول، وsatire نوع ناقد يستهدف عيوب المجتمع."},
   {"q": "أي جملة بتنقل خبر بحذر صحفي؟", "options": ["Il est certain qu’il aurait volé le manuscrit.", "Il aurait volé le manuscrit, selon un témoin.", "Si il aurait volé, on le saurait.", "Il a volé le manuscrit, c’est prouvé."], "answer": 1, "why": "aurait volé + مصدر (selon un témoin) = نقل من غير تبنّي."},
   {"q": "في الحوار، ليه المتكلم رافض اتهام السرقة؟", "options": ["لأن الروائي مشهور ومش محتاج يسرق من حد أصلًا", "لأن مفيش إثبات والمحاكاة معلنة اقتباساتها", "لأن النقد قصير", "لأن الفصول كتير"], "answer": 1, "why": "قال: rien n’est prouvé, et la parodie assume ses emprunts."},
   {"q": "حسب القراءة، ليه المتخصصين حذرين؟", "options": ["النص قصير", "السرد يبدو أحدث من العصر المفترض", "الناشر مجهول ومفيش أي معلومة عنه في السجلات", "القافية ضعيفة"], "answer": 1, "why": "النص: la narration semblerait trop moderne pour l’époque supposée."},
   {"q": "صح ولا غلط: <span class=\"fr\" lang=\"fr\">il aurait gagné</span> في عنوان صحفي معناها إنه كسب أكيد.", "options": ["صح", "غلط، معناها يُقال إنه كسب من غير تأكيد", "صح لو فيه مصدر رسمي موثوق بيأكد الخبر تمامًا", "غلط لأنها مستقبل"], "answer": 1, "why": "الـconditionnel passé الصحفي بيعلّق التأكيد."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">un rebondissement</span>؟", "options": ["تكرار ممل", "تطوّر مفاجئ في الحبكة", "فصل أخير", "وجهة نظر"], "answer": 1, "why": "rebondissement تطوّر غير متوقع يعيد إطلاق الأحداث."},
   {"q": "<span class=\"fr\" lang=\"fr\">Elle ___ partie avant la fin du chapitre, paraît-il.</span> — اختر الصح:", "options": ["aurait", "serait", "avait", "aura"], "answer": 1, "why": "partir بياخد être: elle serait partie."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">point de vue interne</span> في السرد تعني؟", "options": ["رأي الناقد الشخصي في الرواية كلها من أولها", "زاوية رؤية من داخل وعي الشخصية", "مكان الطباعة", "عنوان الفصل"], "answer": 1, "why": "التبئير الداخلي بيقدّم الأحداث من وعي الشخصية."},
   {"type": "input", "q": "كمّل بالـconditionnel passé الصحفي: <span class=\"fr\" lang=\"fr\">Selon l’éditeur, elle ___ achevé le poème.</span> — اكتب المساعد بس:", "accept": ["aurait"], "why": "achever بياخد avoir: elle aurait achevé."},
   {"type": "input", "q": "اكتب كلمة معناها «المقطع الشعري» بالفرنساوي (من غير أداة):", "accept": ["strophe", "la strophe"], "why": "الإجابة: la strophe."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la rime", "le lyrisme", "la satire", "le chapitre"], "answer": 1, "why": "الكلمة هي le lyrisme ومعناها الغنائية.", "audioBase": "lyrisme"}
  ]
 },
 "C1-3": {
  "titleFr": "Philosophie et pensée",
  "objective": "في نهاية الوحدة هتقدر تناقش تيارات فلسفية بمصطلحاتها الدقيقة، وتبرز عنصر في الجملة للتركيز أو التصحيح أو المقابلة باستخدام أدوات الـmise en relief.",
  "explain": "فخاخ: raisonnement استدلال/تسلسل حجج، مش «سبب»؛ والسبب raison. وprémisse مقدّمة منطقية مؤنث. وabsurde اسم وصفة (العبث/العبثي) ومذكر كاسم. وفي الإبراز: c’est... qui للفاعل، وc’est... que للمفعول أو الظرف، والخلط بينهم بيغيّر المعنى. وكمان ce qui فاعل وce que مفعول: ce qui compte / ce que je pense، ودي من أشهر فخاخ C1.",
  "vocab": {
   "penseur": ["/pɑ̃.sœʁ/", "Ce penseur a remis en question les évidences de son siècle.", "المفكر ده شكّك في بديهيات عصره."],
   "rationalisme": ["/ʁa.sjɔ.na.lism/", "Le rationalisme fait de la raison le juge suprême de la vérité.", "العقلانية بتخلي العقل الحكم الأعلى للحقيقة."],
   "idéologie": ["/i.de.ɔ.lɔ.ʒi/", "Toute idéologie tend à présenter ses valeurs comme des évidences.", "أي أيديولوجيا بتميل تقدّم قيمها كبديهيات."],
   "scepticisme": ["/skɛp.ti.sism/", "Son scepticisme le pousse à suspendre son jugement.", "شكّه/نزعته الشكية بتدفعه يعلّق حكمه."],
   "métaphysique": ["/me.ta.fi.zik/", "La métaphysique interroge l’être au-delà de l’expérience sensible.", "الميتافيزيقا بتسائل الوجود فيما وراء التجربة الحسية."],
   "matérialisme": ["/ma.te.ʁja.lism/", "Le matérialisme explique la pensée à partir de la matière.", "المادية بتفسّر الفكر انطلاقًا من المادة."],
   "humanisme": ["/y.ma.nism/", "L’humanisme place la dignité de l’homme au centre de la réflexion.", "الإنسانية/النزعة الإنسانية بتحط كرامة الإنسان في مركز التفكير."],
   "dialectique": ["/dja.lɛk.tik/", "Sa dialectique avance par contradictions dépassées.", "جدليته بتتقدم بتناقضات يتم تجاوزها."],
   "paradoxe": ["/pa.ʁa.dɔks/", "Le paradoxe du menteur défie la logique la plus simple.", "مفارقة الكذاب بتتحدى أبسط منطق."],
   "absurde": ["/ab.syʁd/", "Face à l’absurde, il choisit la révolte plutôt que le renoncement.", "قدام العبث، بيختار التمرد بدل الاستسلام."],
   "existentialisme": ["/ɛɡ.zis.tɑ̃.sja.lism/", "L’existentialisme affirme que l’existence précède l’essence.", "الوجودية بتؤكد إن الوجود بيسبق الماهية."],
   "nihilisme": ["/ni.i.lism/", "Le nihilisme nie toute valeur supérieure à la vie.", "العدمية بتنكر أي قيمة عليا فوق الحياة."],
   "contemplation": ["/kɔ̃.tɑ̃.pla.sjɔ̃/", "La contemplation n’est pas une fuite, mais une attention prolongée.", "التأمل مش هروب، لكنه انتباه ممتد."],
   "raisonnement": ["/ʁɛ.zɔn.mɑ̃/", "Un raisonnement valide peut partir de prémisses fausses.", "استدلال سليم الشكل ممكن ينطلق من مقدمات خاطئة."],
   "prémisse": ["/pʁe.mis/", "Si la prémisse est fausse, la conclusion s’effondre.", "لو المقدمة المنطقية خاطئة، النتيجة بتنهار."]
  },
  "grammar": {
   "title": "La mise en relief : c’est… qui/que, ce qui/ce que, dislocation",
   "titleAr": "الإبراز: التركيز على عنصر في الجملة",
   "when": "بنبرز عنصر لما نصحّح، نقابل، أو نركّز: C’est la raison qui juge (مش التجربة)، C’est ce paradoxe que je retiens. وبصيغة ce qui/ce que + c’est بنقدّم الموضوع وبعدين الحكم: Ce qui compte, c’est la prémisse. والـdislocation بننقل عنصر لبرّه الجملة ونعوّضه بضمير، شائعة في الكلام وللتركيز: Ce penseur, je le relis souvent؛ Moi, ce scepticisme, il me séduit. في الكتابة الرسمية الـdislocation المزدوجة تقيلة، فاستخدمها بحساب.",
   "form": "C’est + élément + qui + verbe (فاعل): C’est l’humanisme qui...؛ C’est + élément + que + sujet + verbe (مفعول/ظرف): C’est demain que...، C’est à la raison que je fais confiance (حرف الجر بيبقى). جمع: Ce sont les idées qui... وضمائر: C’est moi qui ai raison (الفعل بيتوافق مع moi)، C’est toi que je cherche. Ce qui + verbe (فاعل)، ce que + sujet + verbe (مفعول)، ce dont + ... de، ce à quoi + ... à. Dislocation: élément détaché + pronom de reprise (le/la/les, y, en).",
   "examples": [
    {"t": "C’est le scepticisme qui protège le penseur contre les idéologies.", "ar": "الشكّ هو اللي بيحمي المفكر من الأيديولوجيات."},
    {"t": "Ce que je conteste, ce n’est pas la conclusion, c’est la prémisse.", "ar": "اللي بعترض عليه مش النتيجة، دي المقدمة المنطقية."},
    {"t": "L’absurde, lui, ne se laisse pas dissoudre par un raisonnement.", "ar": "العبث، هو بالذات، ما بيذوبش باستدلال."}
   ],
   "mistakes": [
    {"w": "C’est la raison que juge la vérité.", "r": "C’est la raison qui juge la vérité.", "why": "العنصر المبرز فاعل juge، فبنستخدم qui مش que."},
    {"w": "Ce que compte, c’est la prémisse.", "r": "Ce qui compte, c’est la prémisse.", "why": "compte محتاج فاعل: ce qui؛ أما ce que فمفعول بييجي بعده فاعل."},
    {"w": "C’est moi qui a raison.", "r": "C’est moi qui ai raison.", "why": "الفعل بيتوافق مع الضمير المبرز: moi → j’ai، فبنقول qui ai."}
   ],
   "quiz": [
    {"q": "C’est à la contemplation ___ il consacre ses matinées.", "o": ["qui", "que", "dont", "auquel"], "a": 1, "why": "العنصر المبرز متمم بحرف جر (à la contemplation) فبنستخدم que مع بقاء حرف الجر."},
    {"q": "___ je retiens de ce paradoxe, c’est sa fécondité.", "o": ["Ce qui", "Ce que", "Ce dont", "Ce à quoi"], "a": 1, "why": "je retiens quelque chose: المبرز مفعول، فبنستخدم ce que."}
   ,{"q":"___ fatiguée, elle s'est assise un moment.","o":["Être","Été","Est","Étant"],"a":3,"why":"المشارك الحاضر من être هو étant."},{"q":"Les résultats sont bons ; ___, les coûts augmentent.","o":["parce que","en revanche","afin que","dès que"],"a":1,"why":"en revanche للتقابل مع ما سبق."}]
  },
  "dialogue": [
   {"fr": "Ce qui me frappe chez ce penseur, c’est son scepticisme méthodique.", "ar": "اللي بيدهشني عند المفكر ده هو شكّه المنهجي."},
   {"fr": "C’est la raison, chez lui, qui juge même la métaphysique.", "ar": "العقل عنده هو اللي بيحكم حتى على الميتافيزيقا."},
   {"fr": "Pourtant, ce rationalisme, je le trouve parfois étroit.", "ar": "ومع ذلك، العقلانية دي بلاقيها أحيانًا ضيقة."},
   {"fr": "Ce que tu vises, c’est son matérialisme, pas sa dialectique.", "ar": "اللي بتقصده هو ماديته، مش جدليته."},
   {"fr": "L’absurde, lui, échappe à tout raisonnement clos.", "ar": "العبث، هو بالذات، بيهرب من أي استدلال مغلق."},
   {"fr": "C’est précisément ce paradoxe que l’existentialisme assume.", "ar": "المفارقة دي بالظبط هي اللي الوجودية بتتحملها."},
   {"fr": "Et l’humanisme, dans tout cela ?", "ar": "والنزعة الإنسانية في كل ده؟"},
   {"fr": "C’est lui qui empêche le scepticisme de glisser vers le nihilisme.", "ar": "هي اللي بتمنع الشك من الانزلاق نحو العدمية."}
  ],
  "reading": {
   "fr": "Ce qui distingue un penseur d’un idéologue, ce n’est pas la force de ses convictions, c’est sa manière de les exposer à la contradiction. L’idéologie, elle, protège ses prémisses ; la philosophie les met à l’épreuve. C’est le scepticisme qui, de l’Antiquité à nos jours, rappelle que tout raisonnement repose sur des points de départ discutables. Le rationalisme a cru que la raison suffirait à fonder la vérité ; le matérialisme lui a répondu que la pensée naît de la matière ; la dialectique, elle, a tenté de dépasser l’opposition. Quant à l’existentialisme, c’est l’absurde qu’il place au centre : ni la contemplation ni le nihilisme ne dispensent l’homme de choisir. Ce que ces courants partagent, au fond, c’est un humanisme inquiet, qui fait de la question une forme de dignité.",
   "ar": "اللي بيميز المفكر عن الأيديولوجي مش قوة قناعاته، دي طريقته في تعريضها للتناقض. الأيديولوجيا بتحمي مقدماتها؛ الفلسفة بتحطها على المحك. والشك هو اللي، من العصور القديمة لحد النهاردة، بيفكّرنا إن أي استدلال بيقوم على نقاط انطلاق قابلة للنقاش. العقلانية افتكرت إن العقل يكفي لتأسيس الحقيقة؛ المادية ردت عليها إن الفكر بيولد من المادة؛ والجدلية حاولت تتجاوز المقابلة. أما الوجودية، فالعبث هو اللي بتحطه في المركز: لا التأمل ولا العدمية بيعفوا الإنسان من الاختيار. واللي التيارات دي بتشاركه في العمق هو نزعة إنسانية قلقة، بتخلي السؤال شكل من أشكال الكرامة."
  },
  "writing": {
   "prompt": "اكتب فقرة فلسفية قصيرة (حوالي ٧ جمل) تدافع فيها عن تيار أو تنقده: استخدم c’est... qui مرة، وc’est... que مرة، وce qui/ce que مرة، وdislocation مرة واحدة على الأقل.",
   "model": "Ce qui me retient dans l’existentialisme, c’est son refus des consolations toutes faites. C’est l’homme, et non une essence préalable, qui se définit par ses actes. Ce que je conteste, en revanche, c’est le glissement possible vers le nihilisme. L’absurde, lui, ne doit pas devenir une excuse pour ne rien construire. C’est par le raisonnement et la contemplation que la liberté prend forme. Le scepticisme, je le garde comme un garde-fou contre toute idéologie. Ainsi, cet humanisme exigeant reste, à mes yeux, une pensée de la responsabilité."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">une prémisse</span>؟", "options": ["نتيجة نهائية", "مقدمة منطقية", "مفارقة", "تأمل"], "answer": 1, "why": "la prémisse هي المقدمة اللي الاستدلال بينطلق منها."},
   {"q": "إزاي تقول «العدمية» بالفرنساوي؟", "options": ["le scepticisme", "le nihilisme", "le rationalisme", "l’humanisme"], "answer": 1, "why": "العدمية هي le nihilisme."},
   {"q": "<span class=\"fr\" lang=\"fr\">C’est la dialectique ___ dépasse la contradiction.</span> — اختر الصح:", "options": ["que", "qui", "dont", "où"], "answer": 1, "why": "العنصر المبرز فاعل dépasse فبنستخدم qui."},
   {"q": "<span class=\"fr\" lang=\"fr\">___ compte, c’est la rigueur du raisonnement.</span> — اختر الصح:", "options": ["Ce que", "Ce qui", "Ce dont", "Ce à quoi"], "answer": 1, "why": "compte محتاج فاعل: ce qui compte."},
   {"q": "<span class=\"fr\" lang=\"fr\">C’est ce paradoxe ___ je retiens.</span> — اختر الصح:", "options": ["qui", "que", "où", "dont"], "answer": 1, "why": "المبرز مفعول je retiens، فبنستخدم que."},
   {"q": "أي جملة فيها dislocation سليمة؟", "options": ["Ce penseur, je le relis souvent.", "Ce penseur, je relis souvent.", "Je ce penseur le relis souvent.", "Ce penseur, je relis le souvent."], "answer": 0, "why": "العنصر المنقول لازم يتعوّض بضمير: je le relis."},
   {"q": "في الحوار، إيه اللي بيمنع الشك من الانزلاق للعدمية؟", "options": ["المادية", "النزعة الإنسانية", "الجدلية", "التأمل"], "answer": 1, "why": "قال: c’est lui (l’humanisme) qui empêche le scepticisme de glisser vers le nihilisme."},
   {"q": "حسب القراءة، إيه الفرق بين المفكر والأيديولوجي؟", "options": ["قوة القناعات", "تعريض القناعات للتناقض", "عدد الكتب", "رفض العقل"], "answer": 1, "why": "النص: sa manière de les exposer à la contradiction."},
   {"q": "صح ولا غلط: <span class=\"fr\" lang=\"fr\">c’est moi qui a raison</span> جملة سليمة.", "options": ["صح", "غلط، الصح qui ai لأن الفعل بيتوافق مع moi", "صح، لأن الفعل بيتصرف دايمًا بصيغة الغايب", "غلط لأن moi ممنوعة"], "answer": 1, "why": "c’est moi qui ai raison: التوافق مع الضمير المبرز."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">le scepticisme</span>؟", "options": ["اليقين المطلق", "النزعة الشكية/تعليق الحكم", "المادية", "الغنائية"], "answer": 1, "why": "scepticisme نزعة للشك وتعليق الحكم لحد قيام الدليل."},
   {"q": "<span class=\"fr\" lang=\"fr\">Ce sont les idées ___ survivent aux penseurs.</span> — اختر الصح:", "options": ["que", "qui", "dont", "où"], "answer": 1, "why": "جمع + فاعل: ce sont les idées qui survivent."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">raisonnement</span> معناها الأقرب؟", "options": ["سبب واحد", "استدلال", "عقلانية", "مقدمة"], "answer": 1, "why": "raisonnement هو الاستدلال كتسلسل، أما السبب فهو raison."},
   {"type": "input", "q": "كمّل: <span class=\"fr\" lang=\"fr\">C’est la contemplation ___ apaise l’esprit.</span> — كلمة واحدة:", "accept": ["qui"], "why": "العنصر المبرز فاعل apaise فبنستخدم qui."},
   {"type": "input", "q": "اكتب كلمة معناها «المفارقة» بالفرنساوي (من غير أداة):", "accept": ["paradoxe", "le paradoxe"], "why": "الإجابة: le paradoxe."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["le rationalisme", "le matérialisme", "l’existentialisme", "le nihilisme"], "answer": 2, "why": "الكلمة هي l’existentialisme ومعناها الوجودية.", "audioBase": "existentialisme"}
  ]
 },
 "C1-4": {
  "titleFr": "La rigueur scientifique",
  "objective": "في نهاية الوحدة هتقدر تقرأ وتكتب نص علمي مكثّف: تحوّل الأفعال والصفات لأسماء عشان تلخّص وتربط، من غير ما تخنق الجملة أو تغيّر المعنى.",
  "explain": "فخاخ: précision دقة التفاصيل، وexactitude مطابقة الحقيقة، وrigueur صرامة المنهج؛ التلاتة مش مترادفات كاملة. وmesure قياس ومؤنث، وécart فارق/انحراف ومذكر، وéchantillon عيّنة ومذكر رغم نهايته. وفي الـnominalisation الفخ إنك تكدّس أسماء: la mise en œuvre de l’application du protocole جملة مخنوقة؛ الاسم بيكثّف، والفعل بيحرّك، والكاتب الشاطر بيوازن.",
  "vocab": {
   "rigueur": ["/ʁi.ɡœʁ/", "La rigueur du protocole conditionne la valeur des résultats.", "صرامة البروتوكول بتحدد قيمة النتائج."],
   "précision": ["/pʁe.si.zjɔ̃/", "La précision de l’instrument atteint le millième de millimètre.", "دقة الجهاز بتوصل لجزء من ألف من المليمتر."],
   "exactitude": ["/ɛɡ.zak.ti.tyd/", "L’exactitude des données a été vérifiée deux fois.", "مطابقة البيانات للحقيقة اتحققت مرتين."],
   "protocole": ["/pʁɔ.tɔ.kɔl/", "Le protocole décrit chaque étape avant le début de l’expérience.", "البروتوكول بيوصف كل خطوة قبل بداية التجربة."],
   "échantillon": ["/e.ʃɑ̃.ti.jɔ̃/", "L’échantillon comprend deux mille personnes tirées au hasard.", "العيّنة بتضم ألفين شخص اتختاروا عشوائيًا."],
   "variable": ["/va.ʁjabl/", "On ne modifie qu’une variable à la fois pour isoler son effet.", "بنغيّر متغير واحد بس في المرة عشان نعزل تأثيره."],
   "mesure": ["/mə.zyʁ/", "Chaque mesure est répétée trois fois dans les mêmes conditions.", "كل قياس بيتكرر تلات مرات في نفس الظروف."],
   "incertitude": ["/ɛ̃.sɛʁ.ti.tyd/", "L’incertitude fait partie du résultat, elle ne le discrédite pas.", "عدم اليقين جزء من النتيجة، مش بيضعف مصداقيتها."],
   "reproductibilité": ["/ʁə.pʁɔ.dyk.ti.bi.li.te/", "La reproductibilité distingue un fait d’une anecdote de laboratoire.", "قابلية إعادة الإنتاج بتميز الحقيقة عن حكاية معمل عابرة."],
   "fiabilité": ["/fja.bi.li.te/", "La fiabilité de l’appareil a été testée pendant un an.", "موثوقية الجهاز اتختبرت لمدة سنة."],
   "validité": ["/va.li.di.te/", "La validité externe concerne la généralisation à d’autres populations.", "الصدق/الصلاحية الخارجية بتخص التعميم على مجتمعات تانية."],
   "quantifier": ["/kɑ̃.ti.fje/", "Quantifier l’incertitude, c’est déjà la maîtriser en partie.", "قياس عدم اليقين كمّيًا هو بداية السيطرة عليه جزئيًا."],
   "calibrer": ["/ka.li.bʁe/", "Il faut calibrer l’instrument avant chaque série de mesures.", "لازم تعاير الجهاز قبل كل سلسلة قياسات."],
   "marge d’erreur": ["/maʁʒ dɛ.ʁœʁ/", "La marge d’erreur du sondage est de deux points.", "هامش خطأ الاستطلاع نقطتين."],
   "écart": ["/e.kaʁ/", "L’écart entre les deux mesures reste inférieur au seuil admis.", "الفارق بين القياسين لسه أقل من الحد المسموح."]
  },
  "grammar": {
   "title": "La nominalisation",
   "titleAr": "التحويل الاسمي: تكثيف الجملة باسم",
   "when": "الأسلوب العلمي والإداري بيحوّل الفعل أو الصفة لاسم عشان يلخّص حدث ويخليه موضوع للجملة اللي بعدها: On a mesuré l’écart → La mesure de l’écart a révélé... وبنستخدمها في العناوين والملخصات والربط بين الفقرات. الخطر: إفراطها بيخفي الفاعل ويجمّد النص، ففي الكتابة الجيدة بنبدّل بين اسم مكثّف وفعل واضح، وخصوصًا لما المسؤولية أو السببية مهمة.",
   "form": "لواحق منتجة: -tion/-sion (appliquer→application، précis→précision)، -ité (fiable→fiabilité، valide→validité، reproductible→reproductibilité)، وmesurer→mesure من جذر مختلف، -ance/-ence (résister→résistance)، -ment (développer→développement)، -age (calibrer→calibrage). تحويلات بجذع مختلف: croître→croissance، échouer→échec، choisir→choix. بنية الاسم: la mesure de l’écart par l’équipe (de للمفعول، par للفاعل). وجملة سببية: Parce que l’échantillon était petit, les résultats... → La petitesse de l’échantillon limite les résultats.",
   "examples": [
    {"t": "La calibration régulière de l’instrument garantit la fiabilité des mesures.", "ar": "معايرة الجهاز بانتظام بتضمن موثوقية القياسات."},
    {"t": "L’augmentation de l’écart entre les groupes a conduit à réviser le protocole.", "ar": "زيادة الفارق بين المجموعتين أدت لمراجعة البروتوكول."},
    {"t": "La quantification de l’incertitude renforce, paradoxalement, la validité du résultat.", "ar": "قياس عدم اليقين كمّيًا بيقوّي، على نحو مفارق، صلاحية النتيجة."}
   ],
   "mistakes": [
    {"w": "La mise en œuvre de l’application de la réalisation du protocole a commencé.", "r": "L’application du protocole a commencé.", "why": "تكديس أسماء مترادفة بيخنق الجملة؛ اسم واحد دقيق يكفي."},
    {"w": "La fiablité de l’appareil est prouvée.", "r": "La fiabilité de l’appareil est prouvée.", "why": "اللاحقة -ité مع بقاء الجذع: fiable → fiabilité، مش fiablité."},
    {"w": "La mesure par l’écart a révélé un problème.", "r": "La mesure de l’écart a révélé un problème.", "why": "المفعول بعد الاسم بييجي بـde، أما par فللفاعل: la mesure de l’écart par l’équipe."}
   ],
   "quiz": [
    {"q": "Nominalisez : « On a calibré l’instrument » →", "o": ["Le calibrage de l’instrument", "La calibrance de l’instrument", "Le calibré de l’instrument", "Le calibrement"], "a": 0, "why": "calibrer → le calibrage باللاحقة -age."},
    {"q": "« Parce que l’échantillon était représentatif, on a généralisé » →", "o": ["La représentativité de l’échantillon a permis la généralisation", "La représentation de l’échantillon a permis le général", "Le représentatif de l’échantillon a généralisé", "La représentativité de l'échantillon a permis la généralisance"], "a": 0, "why": "représentatif → représentativité، وgénéraliser → généralisation."}
   ,{"q":"Elle a beau ___, elle ne comprend toujours pas.","o":["répète","répéter","répété","que répéter"],"a":1,"why":"avoir beau + مصدر: a beau répéter."}]
  },
  "dialogue": [
   {"fr": "La reproductibilité de vos résultats a-t-elle été vérifiée ?", "ar": "تم التحقق من قابلية إعادة إنتاج نتائجكم؟"},
   {"fr": "Oui, deux laboratoires ont suivi le même protocole, à la lettre.", "ar": "أيوه، معملين اتبعوا نفس البروتوكول حرفيًا."},
   {"fr": "Quelle est la marge d’erreur sur la mesure principale ?", "ar": "إيه هامش الخطأ في القياس الرئيسي؟"},
   {"fr": "Un écart maximal de deux pour cent, incertitude comprise.", "ar": "فارق أقصى اتنين في المية، شامل عدم اليقين."},
   {"fr": "L’échantillon me paraît petit pour une telle validité externe.", "ar": "العيّنة باينة صغيرة على صلاحية خارجية بالحجم ده."},
   {"fr": "C’est la limite que nous assumons : la généralisation reste prudente.", "ar": "ده الحد اللي بنعترف بيه: التعميم بيبقى حذر."},
   {"fr": "La rigueur, ici, c’est quantifier ce qu’on ne sait pas.", "ar": "الصرامة هنا هي قياس اللي ما نعرفوش كمّيًا."},
   {"fr": "Et calibrer avant chaque série, sans exception.", "ar": "والمعايرة قبل كل سلسلة، من غير استثناء."}
  ],
  "reading": {
   "fr": "La crise de la reproductibilité a secoué les sciences au début du XXIe siècle : des résultats célèbres, obtenus dans des laboratoires prestigieux, résistaient mal à la répétition. L’analyse des échecs a révélé des causes convergentes : la petitesse des échantillons, la flexibilité excessive des protocoles, la publication sélective des résultats positifs. La réponse de la communauté n’a pas été le renoncement, mais un durcissement des exigences : l’enregistrement préalable des hypothèses, la transparence des données, la quantification systématique de l’incertitude. Cette rigueur nouvelle ne garantit ni la précision ni l’exactitude absolues ; elle rend simplement l’erreur visible et discutable. Or, en science, la visibilité de l’écart entre le réel et la mesure n’est pas un aveu de faiblesse : c’est la condition même de la fiabilité.",
   "ar": "أزمة قابلية إعادة الإنتاج هزّت العلوم في بداية القرن الواحد والعشرين: نتائج مشهورة، اتحققت في معامل مرموقة، صمدت بصعوبة قدام التكرار. تحليل الإخفاقات كشف أسباب متقاربة: صغر العيّنات، ومرونة البروتوكولات المفرطة، ونشر النتائج الإيجابية انتقائيًا. رد المجتمع العلمي ماكانش الاستسلام، لكن تشديد المتطلبات: تسجيل الفرضيات مسبقًا، وشفافية البيانات، وقياس عدم اليقين كمّيًا بشكل منهجي. الصرامة الجديدة دي مش بتضمن الدقة ولا المطابقة المطلقة؛ هي بس بتخلي الخطأ مرئي وقابل للنقاش. وفي العلم، رؤية الفارق بين الواقع والقياس مش اعتراف بالضعف: دي شرط الموثوقية نفسه."
  },
  "writing": {
   "prompt": "اكتب ملخصًا علميًا (حوالي ٧ جمل) لتجربة متخيلة: البروتوكول، العيّنة، المتغير، هامش الخطأ، وحدود التعميم. استخدم على الأقل أربع nominalisations سليمة من غير تكديس.",
   "model": "Cette étude examine l’effet de la lumière naturelle sur la concentration des élèves. Le protocole prévoit la mesure de l’attention dans deux salles comparables. L’échantillon comprend cent vingt élèves répartis au hasard. La seule variable modifiée est l’éclairage, calibré avant chaque session. L’écart observé atteint huit pour cent, avec une marge d’erreur de deux points. La quantification de l’incertitude invite toutefois à la prudence. La généralisation à d’autres établissements exigera donc une réplication indépendante."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">un échantillon</span>؟", "options": ["متغير", "عيّنة", "هامش خطأ", "بروتوكول"], "answer": 1, "why": "l’échantillon هو العيّنة المدروسة."},
   {"q": "إزاي تقول «قابلية إعادة الإنتاج» بالفرنساوي؟", "options": ["la fiabilité", "la reproductibilité", "la validité", "l’incertitude"], "answer": 1, "why": "قابلية إعادة الإنتاج هي la reproductibilité."},
   {"q": "حوّل لاسم: <span class=\"fr\" lang=\"fr\">On a mesuré l’écart</span> → <span class=\"fr\" lang=\"fr\">La ___ de l’écart</span>", "options": ["mesure", "mesurage", "mesurité", "mesurance"], "answer": 0, "why": "mesurer → la mesure، وهي صيغة اسمية أصلية."},
   {"q": "حوّل لاسم: <span class=\"fr\" lang=\"fr\">L’appareil est fiable</span> → <span class=\"fr\" lang=\"fr\">La ___ de l’appareil</span>", "options": ["fiablité", "fiabilité", "fiablance", "fiablage"], "answer": 1, "why": "fiable → fiabilité باللاحقة -ité."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">précision</span> و<span class=\"fr\" lang=\"fr\">exactitude</span>؟", "options": ["مفيش فرق", "précision دقة التفاصيل، وexactitude مطابقة الحقيقة", "العكس تمامًا", "الاتنين عن العيّنة وحجمها وطريقة اختيارها من المجتمع كله"], "answer": 1, "why": "ممكن قياس دقيق التفاصيل لكنه غير مطابق للحقيقة لو الجهاز منحاز."},
   {"q": "أي جملة مكثّفة سليمة من غير تكديس؟", "options": ["La mise en œuvre de l’application du protocole a commencé.", "L’application du protocole a commencé.", "Le commencement de la mise en œuvre applicative a débuté.", "L’application de la mise en œuvre du protocole a commencé."], "answer": 1, "why": "اسم واحد دقيق يكفي؛ التكديس بيخنق المعنى."},
   {"q": "في الحوار، إيه الحد اللي الباحثين بيعترفوا بيه؟", "options": ["الجهاز قديم", "صغر العيّنة بيقيّد التعميم", "البروتوكول سري", "القياس مستحيل"], "answer": 1, "why": "قال: la généralisation reste prudente بسبب حجم العيّنة."},
   {"q": "حسب القراءة، رد العلماء على أزمة إعادة الإنتاج كان إيه؟", "options": ["الاستسلام", "تشديد المتطلبات وشفافية البيانات", "إخفاء الأخطاء والتستر عليها قدام الجمهور كله", "إلغاء التجارب"], "answer": 1, "why": "النص: un durcissement des exigences: enregistrement préalable, transparence, quantification."},
   {"q": "صح ولا غلط: <span class=\"fr\" lang=\"fr\">la mesure par l’écart</span> صياغة سليمة.", "options": ["صح", "غلط، المفعول بـde: la mesure de l’écart", "صح لو الفاعل مجهول ومش مذكور في الجملة أصلًا", "غلط لأن mesure مذكر"], "answer": 1, "why": "de للمفعول وpar للفاعل بعد الاسم المشتق."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">calibrer un instrument</span>؟", "options": ["يكسر الجهاز", "يعاير الجهاز", "يخفي الجهاز", "يبيع الجهاز"], "answer": 1, "why": "calibrer يعني يضبط الجهاز على مرجع دقيق."},
   {"q": "حوّل: <span class=\"fr\" lang=\"fr\">Les résultats ont augmenté</span> بصيغة اسمية تبدأ بـ<span class=\"fr\" lang=\"fr\">L’___ des résultats</span>", "options": ["augmentation", "augmentance", "augmentité", "augmentage"], "answer": 0, "why": "augmenter → augmentation باللاحقة -tion."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">écart</span> مذكر ولا مؤنث؟", "options": ["مذكر", "مؤنث", "جمع دايمًا", "من غير جنس نحوي"], "answer": 0, "why": "بنقول un écart، فهي مذكر."},
   {"type": "input", "q": "اكتب الاسم المشتق من <span class=\"fr\" lang=\"fr\">valide</span> في: <span class=\"fr\" lang=\"fr\">La ___ externe de l’étude</span> — كلمة واحدة:", "accept": ["validité"], "why": "valide → validité."},
   {"type": "input", "q": "اكتب كلمة معناها «عدم اليقين» بالفرنساوي (من غير أداة):", "accept": ["incertitude", "l’incertitude"], "why": "الإجابة: l’incertitude."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la rigueur", "la mesure", "la variable", "la fiabilité"], "answer": 0, "why": "الكلمة هي la rigueur ومعناها صرامة المنهج.", "audioBase": "rigueur"}
  ]
 },
 "C1-5": {
  "titleFr": "Diplomatie et négociations",
  "objective": "في نهاية الوحدة هتقدر تتابع وتعلّق على مفاوضات دبلوماسية، وتعبّر عن تنازل معقّد: تعترف بنقطة الخصم وتتمسك بموقفك في نفس الجملة.",
  "explain": "فخاخ: concession هنا تنازل تفاوضي، مش «امتياز» بس. وsommet قمة (اجتماع رؤساء) ومذكر، وpourparlers محادثات تمهيدية جمع مذكر دايمًا. وtrêve هدنة مؤقتة، أما traité فمعاهدة مكتوبة ملزمة، وcessez-le-feu وقف إطلاق نار. وفي التنازل: bien que/quoique + subjonctif، أما quand bien même + conditionnel، وavoir beau + مصدر معناها «مهما حاول/رغم إنه عمل» والنتيجة ما اتغيرتش.",
  "vocab": {
   "ambassadeur": ["/ɑ̃.ba.sa.dœʁ/", "L’ambassadeur a remis ses lettres de créance au président.", "السفير سلّم أوراق اعتماده للرئيس."],
   "ambassade": ["/ɑ̃.ba.sad/", "L’ambassade organise une réception pour la fête nationale.", "السفارة بتنظّم حفل استقبال للعيد الوطني."],
   "consulat": ["/kɔ̃.sy.la/", "Le consulat délivre les visas et assiste les ressortissants.", "القنصلية بتصدر التأشيرات وبتساعد المواطنين."],
   "diplomatie": ["/di.plɔ.ma.si/", "La diplomatie préfère les mots qui laissent une porte ouverte.", "الدبلوماسية بتفضل الكلمات اللي بتسيب باب مفتوح."],
   "négocier": ["/ne.ɡɔ.sje/", "Les deux délégations négocient depuis l’aube sans désemparer.", "الوفدان بيتفاوضوا من الفجر من غير توقف."],
   "traité": ["/tʁe.te/", "Le traité entrera en vigueur après ratification par les parlements.", "المعاهدة هتدخل حيز التنفيذ بعد تصديق البرلمانات."],
   "trêve": ["/tʁɛv/", "La trêve humanitaire permettra d’évacuer les blessés.", "الهدنة الإنسانية هتسمح بإخلاء المصابين."],
   "cessez-le-feu": ["/se.se.lə.fø/", "Le cessez-le-feu, fragile, a tenu malgré quelques violations.", "وقف إطلاق النار، رغم هشاشته، صمد رغم بعض الانتهاكات."],
   "médiation": ["/me.dja.sjɔ̃/", "La médiation d’un pays neutre a relancé les pourparlers.", "وساطة دولة محايدة أعادت إطلاق المحادثات."],
   "médiateur": ["/me.dja.tœʁ/", "Le médiateur écoute chaque camp séparément avant de les réunir.", "الوسيط بيسمع كل طرف على حدة قبل ما يجمعهم."],
   "compromis": ["/kɔ̃.pʁɔ.mi/", "Un compromis n’est pas une défaite : c’est un équilibre négocié.", "الحل الوسط مش هزيمة: هو توازن متفاوض عليه."],
   "concession": ["/kɔ̃.se.sjɔ̃/", "Chaque concession appelle un geste symétrique de l’autre camp.", "كل تنازل بيستدعي خطوة مماثلة من الطرف التاني."],
   "sommet": ["/sɔ.mɛ/", "Le sommet réunira douze chefs d’État la semaine prochaine.", "القمة هتجمع اتناشر رئيس دولة الأسبوع الجاي."],
   "délégation": ["/de.le.ɡa.sjɔ̃/", "La délégation comprend des diplomates et des experts militaires.", "الوفد بيضم دبلوماسيين وخبراء عسكريين."],
   "pourparlers": ["/puʁ.paʁ.le/", "Les pourparlers secrets ont duré trois mois avant l’annonce officielle.", "المحادثات السرية استمرت تلات شهور قبل الإعلان الرسمي."]
  },
  "grammar": {
   "title": "La concession complexe",
   "titleAr": "التنازل المعقّد: الاعتراف والتمسّك في جملة واحدة",
   "when": "التنازل يعني تعترف بحقيقة ضد موقفك وبعدين تتمسك بيه. درجات: bien que/quoique + subjonctif (رغم إن، أسلوب محايد-رسمي)، encore que + subjonctif (مع تحفظ يصحّح اللي قبله: il viendra, encore qu’il soit fatigué)، quand bien même + conditionnel (حتى لو افترضنا أقصى حالة، النتيجة ثابتة)، avoir beau + infinitif (مهما عمل، مفيش نتيجة). وفي التفاوض اختيار الصيغة بيكشف قد إيه التنازل حقيقي أو شكلي.",
   "form": "Bien que / quoique / encore que + subjonctif: bien que la trêve soit fragile... Quand bien même + conditionnel présent/passé: quand bien même il signerait / il aurait signé...، والجملة الرئيسية conditionnel أو futur حسب المعنى. Avoir beau (متصرّف) + infinitif، والفاعل واحد: Il a beau négocier, l’autre camp ne cède pas؛ ماضي: Il a eu beau insister... بدائل اسمية: malgré / en dépit de + nom. وتنبيه: quoique كلمة واحدة للتنازل، أما quoi que + subjonctif فمعناها «مهما كان اللي»: quoi qu’il dise.",
   "examples": [
    {"t": "Bien que la médiation ait échoué deux fois, les pourparlers reprennent demain.", "ar": "رغم إن الوساطة فشلت مرتين، المحادثات هتستأنف بكرة."},
    {"t": "Quand bien même le sommet échouerait, le cessez-le-feu resterait en vigueur.", "ar": "حتى لو القمة فشلت، وقف إطلاق النار هيفضل ساري."},
    {"t": "L’ambassadeur a beau multiplier les concessions, la délégation adverse campe sur ses positions.", "ar": "مهما السفير كثّر التنازلات، الوفد الخصم ثابت على مواقفه."}
   ],
   "mistakes": [
    {"w": "Bien que la trêve est fragile, elle tient.", "r": "Bien que la trêve soit fragile, elle tient.", "why": "bien que بيفرض الـsubjonctif: qu’elle soit، مش est."},
    {"w": "Quand bien même il signera, nous resterons vigilants.", "r": "Quand bien même il signerait, nous resterons vigilants.", "why": "quand bien même بييجي بعده conditionnel، مش futur."},
    {"w": "Il est beau négocier, rien ne change.", "r": "Il a beau négocier, rien ne change.", "why": "الصيغة avoir beau + مصدر: il a beau négocier، مش être beau."}
   ],
   "quiz": [
    {"q": "Quoique le traité ___ signé, son application reste incertaine.", "o": ["est", "soit", "sera", "soient"], "a": 1, "why": "quoique + subjonctif: qu’il soit signé."},
    {"q": "Elle a beau ___ , le médiateur ne tranche pas.", "o": ["insister", "insiste", "insistera", "insistant"], "a": 0, "why": "avoir beau + infinitif: elle a beau insister."}
   ,{"q":"___ de preuves, l'affaire a été classée.","o":["À force","Quitte","Faute","Loin"],"a":2,"why":"لعدم وجود أدلة: faute de preuves."}]
  },
  "dialogue": [
   {"fr": "Les pourparlers ont-ils avancé, malgré le climat de méfiance ?", "ar": "المحادثات تقدّمت، رغم أجواء عدم الثقة؟"},
   {"fr": "Bien que chaque délégation campe sur ses positions, une trêve se dessine.", "ar": "رغم إن كل وفد ثابت على مواقفه، هدنة بدأت تتشكل."},
   {"fr": "Le médiateur a beau proposer des compromis, les concessions restent symboliques.", "ar": "مهما الوسيط اقترح حلول وسط، التنازلات لسه رمزية."},
   {"fr": "Quand bien même le sommet échouerait, le cessez-le-feu tiendrait, paraît-il.", "ar": "حتى لو القمة فشلت، وقف إطلاق النار هيصمد، على ما يبدو."},
   {"fr": "L’ambassadeur reste prudent : encore que les signaux soient encourageants.", "ar": "السفير حذر: مع إن الإشارات مشجعة."},
   {"fr": "La diplomatie avance ainsi, un mot après l’autre.", "ar": "الدبلوماسية بتتقدم كده، كلمة ورا كلمة."},
   {"fr": "Et le consulat prépare l’évacuation, au cas où.", "ar": "والقنصلية بتجهّز الإخلاء، احتياطيًا."},
   {"fr": "Quoi qu’il arrive, la médiation aura rouvert un canal.", "ar": "مهما حصل، الوساطة هتكون فتحت قناة من جديد."}
  ],
  "reading": {
   "fr": "Après des mois de pourparlers secrets, les deux délégations se sont retrouvées sous l’égide d’un médiateur respecté des deux camps. Bien que la méfiance demeurât profonde, un cessez-le-feu a été signé, puis une trêve humanitaire de trente jours. Chaque camp a beau proclamer sa victoire, le texte n’est qu’un compromis : concessions territoriales symboliques d’un côté, garanties de sécurité de l’autre. Quand bien même le sommet des chefs d’État échouerait à transformer l’essai, la diplomatie aurait déjà prouvé qu’un canal direct vaut mieux que les communiqués belliqueux. L’ambassadeur, prudent, rappelle encore que le traité définitif reste à négocier. Mais dans une région lasse de guerre, même une trêve fragile constitue un événement.",
   "ar": "بعد شهور من المحادثات السرية، الوفدان اتقابلوا تحت رعاية وسيط بيحترمه الطرفان. ورغم إن عدم الثقة فضل عميق، اتوقّع وقف إطلاق نار، وبعده هدنة إنسانية تلاتين يوم. ومهما كل طرف أعلن انتصاره، النص مش أكتر من حل وسط: تنازلات إقليمية رمزية من ناحية، وضمانات أمنية من الناحية التانية. وحتى لو قمة رؤساء الدول فشلت في تحويل المحاولة لنجاح، الدبلوماسية هتكون أثبتت إن قناة مباشرة أفضل من البيانات الحربية. السفير، بحذر، بيفكّر كمان إن المعاهدة النهائية لسه محتاجة تفاوض. لكن في منطقة تعبت من الحرب، حتى هدنة هشة تعتبر حدثًا."
  },
  "writing": {
   "prompt": "اكتب تحليلًا قصيرًا (حوالي ٧ جمل) لمفاوضات متخيلة بين طرفين: الوساطة، تنازل من كل طرف، وهدنة هشة. استخدم bien que، وquand bien même، وavoir beau مرة واحدة على الأقل لكل صيغة.",
   "model": "Les pourparlers, menés sous l’égide d’un médiateur neutre, ont duré six semaines. Bien que les deux délégations aient affiché leur fermeté, chacune a consenti une concession réelle. Le premier camp a accepté une trêve humanitaire, le second un retrait symbolique. Le médiateur a beau souligner ces progrès, la méfiance demeure. Quand bien même le sommet échouerait, le cessez-le-feu resterait un acquis. La diplomatie ne promet pas la paix définitive, mais elle éloigne la guerre. C’est déjà, pour les populations, un compromis précieux."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">une trêve</span>؟", "options": ["معاهدة نهائية", "هدنة مؤقتة", "قمة رؤساء", "وفد"], "answer": 1, "why": "la trêve هدنة مؤقتة لوقف القتال."},
   {"q": "إزاي تقول «حل وسط» بالفرنساوي؟", "options": ["une concession", "un compromis", "un sommet", "un consulat"], "answer": 1, "why": "الحل الوسط المتفاوض عليه هو un compromis."},
   {"q": "<span class=\"fr\" lang=\"fr\">Bien que le cessez-le-feu ___ fragile, il tient.</span> — اختر الصح:", "options": ["est", "soit", "sera", "serait"], "answer": 1, "why": "bien que + subjonctif: qu’il soit fragile."},
   {"q": "<span class=\"fr\" lang=\"fr\">Quand bien même il ___ , nous ne signerions pas.</span> — اختر الصح:", "options": ["insistera", "insisterait", "insiste", "insistait"], "answer": 1, "why": "quand bien même + conditionnel: il insisterait."},
   {"q": "<span class=\"fr\" lang=\"fr\">Elle a beau ___ , la délégation ne cède pas.</span> — اختر الصح:", "options": ["négocier", "négocie", "négociera", "négocié"], "answer": 0, "why": "avoir beau + infinitif: elle a beau négocier."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">quoique</span> و<span class=\"fr\" lang=\"fr\">quoi que</span>؟", "options": ["مفيش فرق", "quoique بمعنى رغم إن، وquoi que بمعنى مهما كان اللي", "العكس تمامًا", "الاتنين أسماء مذكرة بتتستخدم في أول الجملة دايمًا أبدًا"], "answer": 1, "why": "quoique il soit fatigué = رغم تعبه؛ quoi qu’il dise = مهما قال."},
   {"q": "في الحوار، التنازلات وصفها إيه؟", "options": ["كبيرة وحاسمة", "رمزية", "سرية تمامًا", "مرفوضة"], "answer": 1, "why": "قال: les concessions restent symboliques."},
   {"q": "حسب القراءة، النص الموقّع في حقيقته إيه؟", "options": ["انتصار كامل لطرف", "حل وسط بتنازلات وضمانات", "معاهدة سلام نهائية", "بيان حربي"], "answer": 1, "why": "النص: le texte n’est qu’un compromis."},
   {"q": "صح ولا غلط: <span class=\"fr\" lang=\"fr\">encore que</span> بييجي بعدها indicatif دايمًا.", "options": ["صح", "غلط، بييجي بعدها subjonctif", "صح في الصحافة بس", "غلط لأنها اسم"], "answer": 1, "why": "encore que + subjonctif، وبتضيف تحفظ يصحّح اللي قبلها."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">les pourparlers</span>؟", "options": ["التنازلات", "المحادثات التمهيدية", "الضمانات", "البيانات"], "answer": 1, "why": "les pourparlers محادثات تفاوضية، غالبًا تمهيدية أو سرية."},
   {"q": "أي جملة تنازل سليمة؟", "options": ["Bien qu’il est ambassadeur, il doute.", "Bien qu’il soit ambassadeur, il doute.", "Malgré qu’il soit ambassadeur, il doute.", "Bien qu’il sera ambassadeur, il doute."], "answer": 1, "why": "bien que + subjonctif: qu’il soit؛ وmalgré ما بيجيش بعدها جملة."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">sommet</span> في السياسة تعني؟", "options": ["قمة جبل بس", "اجتماع رؤساء الدول", "سفارة", "وساطة"], "answer": 1, "why": "un sommet اجتماع على أعلى مستوى بين رؤساء الدول أو الحكومات."},
   {"type": "input", "q": "كمّل: <span class=\"fr\" lang=\"fr\">Quoiqu’elle ___ fatiguée, la médiatrice poursuit.</span> — اكتب صيغة être المناسبة:", "accept": ["soit"], "why": "quoique + subjonctif: quoiqu’elle soit fatiguée."},
   {"type": "input", "q": "اكتب كلمة معناها «الوساطة» بالفرنساوي (من غير أداة):", "accept": ["médiation", "la médiation"], "why": "الإجابة: la médiation."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["la diplomatie", "la délégation", "la concession", "la médiation"], "answer": 0, "why": "الكلمة هي la diplomatie ومعناها الدبلوماسية.", "audioBase": "diplomatie"}
  ]
 },
 "C1-6": {
  "titleFr": "Médias et information",
  "objective": "في نهاية الوحدة هتقدر تحلّل المشهد الإعلامي بمصطلحاته، وتميّز في النصوص السردية والصحفية بين صوت الراوي وصوت الشخصية لما يمتزجوا في الأسلوب غير المباشر الحر.",
  "explain": "فخاخ: chronique عمود/فقرة رأي منتظمة، وchroniqueur كاتبها، مش «تاريخ». وcanular خبر كاذب/خدعة، أما scoop فسبق صحفي حقيقي. وplateau بلاتوه/استوديو الحوار. وفي الأسلوب غير المباشر الحر مفيش قال ولا علامات تنصيص: الزمن ماضي الراوي (imparfait/conditionnel) لكن الأسئلة والتعجب والضمائر الزمنية (demain, maintenant) من الشخصية، فلو قريته كرأي الراوي هتفسّر النص غلط.",
  "vocab": {
   "paysage médiatique": ["/pe.i.zaʒ me.dja.tik/", "Le paysage médiatique a été bouleversé par les plateformes numériques.", "المشهد الإعلامي اتقلب بسبب المنصات الرقمية."],
   "presse écrite": ["/pʁɛs e.kʁit/", "La presse écrite cherche un modèle économique durable.", "الصحافة المكتوبة بتدوّر على نموذج اقتصادي مستدام."],
   "presse en ligne": ["/pʁɛs ɑ̃ liɲ/", "La presse en ligne publie en continu, au risque de la précipitation.", "الصحافة الإلكترونية بتنشر باستمرار، مع خطر التسرّع."],
   "documentaire": ["/dɔ.ky.mɑ̃.tɛʁ/", "Ce documentaire suit une rédaction pendant une campagne électorale.", "الفيلم الوثائقي ده بيتابع غرفة أخبار أثناء حملة انتخابية."],
   "chaîne d’information": ["/ʃɛn dɛ̃.fɔʁ.ma.sjɔ̃/", "Une chaîne d’information en continu remplit l’antenne, même sans événement.", "قناة إخبارية على مدار الساعة بتملأ البث، حتى من غير حدث."],
   "retransmission": ["/ʁə.tʁɑ̃s.mi.sjɔ̃/", "La retransmission du débat a attiré des millions de téléspectateurs.", "بث/نقل المناظرة جذب ملايين المشاهدين."],
   "animateur": ["/a.ni.ma.tœʁ/", "L’animateur relance ses invités sans jamais les laisser déraper.", "المذيع/مقدّم البرنامج بيحفّز ضيوفه من غير ما يسيبهم يخرجوا عن الموضوع."],
   "plateau": ["/pla.to/", "Sur le plateau, quatre chroniqueurs débattent du même sujet.", "على البلاتوه، أربع كتّاب أعمدة بيتناقشوا في نفس الموضوع."],
   "chronique": ["/kʁɔ.nik/", "Sa chronique hebdomadaire mêle humour et analyse politique.", "عموده الأسبوعي بيمزج الفكاهة بالتحليل السياسي."],
   "chroniqueur": ["/kʁɔ.ni.kœʁ/", "Ce chroniqueur est redouté pour la précision de ses informations.", "كاتب العمود ده مرهوب لدقة معلوماته."],
   "ligne éditoriale": ["/liɲ e.di.tɔ.ʁjal/", "La ligne éditoriale du journal reste résolument européenne.", "الخط التحريري للجريدة لسه أوروبي التوجه بحسم."],
   "viralité": ["/vi.ʁa.li.te/", "La viralité récompense l’émotion plus que la vérification.", "الانتشار الفيروسي بيكافئ المشاعر أكتر من التحقق."],
   "réseaux sociaux": ["/ʁe.zo sɔ.sjo/", "Les réseaux sociaux accélèrent la circulation des rumeurs.", "شبكات التواصل الاجتماعي بتسرّع انتشار الشائعات."],
   "canular": ["/ka.ny.laʁ/", "Le canular, partagé des milliers de fois, a été démenti trop tard.", "الخبر الكاذب/الخدعة، اللي اتشارك آلاف المرات، اتكذّب متأخر."],
   "scoop": ["/skup/", "Le scoop n’a de valeur que s’il résiste à la vérification.", "السبق الصحفي مالوش قيمة إلا لو صمد قدام التحقق."]
  },
  "grammar": {
   "title": "Le style indirect libre",
   "titleAr": "الأسلوب غير المباشر الحر: امتزاج صوت الراوي والشخصية",
   "when": "بين الأسلوب المباشر («Je pars demain !» dit-elle) وغير المباشر (Elle dit qu’elle part le lendemain) فيه منطقة وسط أدبية وصحفية: غير المباشر الحر، من غير فعل قول ولا تنصيص، لكن بعلامات الشخصية: سؤال، تعجب، كلمات تقييم، demain/maintenant. بنستخدمه في الرواية لندخل وعي الشخصية، وفي الصحافة أحيانًا لنقل أجواء مصدر من غير اقتباس حرفي. خطورته إن القارئ ينسب رأي الشخصية للراوي أو للصحفي.",
   "form": "تحويلات: الضمائر لضمير الغائب (je → il/elle)، الأزمنة بتتراجع زي غير المباشر (présent → imparfait، futur → conditionnel، passé composé → plus-que-parfait)، لكن مؤشرات الشخصية بتفضل: demain, hier, maintenant, ici, questions directes sans inversion obligatoire, exclamations, interjections. مثال: Direct: «Demain, tout changera !» Indirect libre: Demain, tout changerait ! وكان لازم/وجوب: Il fallait partir, et vite ! (مش Il fallait qu’il parte).",
   "examples": [
    {"t": "Elle regarda l’écran. Demain, la chronique ferait scandale, c’était certain !", "ar": "بصّت للشاشة. بكرة، العمود هيعمل فضيحة، ده أكيد! (صوت الشخصية داخل السرد)"},
    {"t": "Le rédacteur hésita. Un scoop pareil, pouvait-on vraiment le publier sans vérifier ?", "ar": "المحرر تردد. سبق زي ده، هل فعلًا ممكن نشره من غير تحقق؟"},
    {"t": "Il relut le titre. Encore un canular, évidemment, et les réseaux sociaux s’enflammeraient.", "ar": "أعاد قراءة العنوان. خدعة تانية، طبعًا، وشبكات التواصل هتشتعل."}
   ],
   "mistakes": [
    {"w": "Elle pensa : demain, tout changerait, dit-elle.", "r": "Elle regarda l’écran. Demain, tout changerait !", "why": "غير المباشر الحر من غير فعل قول ولا تنصيص؛ وجود dit-elle بيحوّله لمباشر مشوّش."},
    {"w": "Demain, tout changera, se dit le chroniqueur dans le récit au passé.", "r": "Demain, tout changerait !", "why": "في سرد ماضي، futur الشخصية بيتراجع لـconditionnel: changerait، مع بقاء demain."},
    {"w": "Il se demanda si est-ce qu’il publierait le scoop.", "r": "Publierait-il le scoop ? / Il se demanda s’il publierait le scoop.", "why": "خلط سؤال مباشر بغير مباشر؛ اختر صيغة واحدة: حر بسؤال، أو غير مباشر بـsi."}
   ],
   "quiz": [
    {"q": "« Il ferma le journal. Encore un canular ! » — ce passage relève :", "o": ["du style direct", "du style indirect libre", "d’une citation officielle", "du discours rapporté au style direct"], "a": 1, "why": "مفيش فعل قول ولا تنصيص، والتعجب صوت الشخصية داخل سرد ماضي."},
    {"q": "Transformez en indirect libre (récit au passé) : « Je publierai demain. »", "o": ["Il publierait demain.", "Il publiera demain, dit-il.", "Qu’il publie demain.", "Il publierait le lendemain, dit-il."], "a": 0, "why": "ضمير غائب + conditionnel + بقاء demain: Il publierait demain."}
   ,{"q":"Il a pris le risque, ___ à tout perdre.","o":["faute","loin","force","quitte"],"a":3,"why":"حتى لو خسر كل حاجة: quitte à tout perdre."}]
  },
  "dialogue": [
   {"fr": "Le paysage médiatique ne laisse plus le temps de vérifier, tu ne trouves pas ?", "ar": "المشهد الإعلامي ما بقاش يسيب وقت للتحقق، مش شايف كده؟"},
   {"fr": "La presse en ligne court après la viralité, la presse écrite après les abonnés.", "ar": "الصحافة الإلكترونية بتجري ورا الانتشار، والمكتوبة ورا المشتركين."},
   {"fr": "Sur le plateau, l’animateur a laissé passer un canular énorme.", "ar": "على البلاتوه، المذيع عدّى خدعة ضخمة."},
   {"fr": "C’est la ligne éditoriale qui devrait fixer les limites, pas l’audience.", "ar": "الخط التحريري هو اللي المفروض يحدد الحدود، مش نسبة المشاهدة."},
   {"fr": "Le chroniqueur, lui, a vérifié avant de publier sa chronique.", "ar": "كاتب العمود، هو بالذات، تحقق قبل ما ينشر عموده."},
   {"fr": "Et la retransmission du documentaire a calmé le débat.", "ar": "وبث الفيلم الوثائقي هدّى النقاش."},
   {"fr": "Une chaîne d’information devrait distinguer scoop et rumeur.", "ar": "قناة إخبارية المفروض تميز بين السبق والشائعة."},
   {"fr": "Les réseaux sociaux, eux, ne distinguent rien : ils amplifient.", "ar": "شبكات التواصل، هي بالذات، ما بتميزش حاجة: هي بتضخّم."}
  ],
  "reading": {
   "fr": "La rédactrice en chef regarda les chiffres d’audience. Encore un canular en tête des partages, évidemment ! La presse en ligne avait repris la rumeur dès l’aube, les réseaux sociaux l’avaient amplifiée, et la chaîne d’information, prudente, la commentait sans la confirmer. Fallait-il publier un démenti, au risque d’offrir au mensonge une seconde vie ? Demain, le chroniqueur consacrerait sa chronique à la viralité, et le plateau du soir débattrait de la ligne éditoriale. Elle soupira. Le scoop véritable, celui que son journal préparait depuis des mois, attendrait encore. Dans le paysage médiatique actuel, la vérification avançait à pied pendant que l’émotion voyageait en avion. Elle choisit pourtant de vérifier, une fois de plus.",
   "ar": "رئيسة التحرير بصّت لأرقام المشاهدة. خدعة تانية على قمة المشاركات، طبعًا! الصحافة الإلكترونية نقلت الشائعة من الفجر، وشبكات التواصل ضخّمتها، والقناة الإخبارية، بحذر، علّقت عليها من غير ما تأكدها. هل لازم نشر تكذيب، مع خطر إعطاء الكذبة حياة تانية؟ بكرة، كاتب العمود هيخصص عموده للانتشار الفيروسي، وبلاتوه المساء هيناقش الخط التحريري. تنهدت. السبق الحقيقي، اللي جريدتها بتحضّره من شهور، هيستنى كمان. في المشهد الإعلامي الحالي، التحقق بيتقدم على رجليه بينما المشاعر بتسافر بالطيارة. ومع ذلك اختارت تتحقق، مرة كمان."
  },
  "writing": {
   "prompt": "اكتب مشهدًا قصيرًا (حوالي ٧ جمل) في غرفة أخبار: قرار نشر خبر مثير، واستخدم الأسلوب غير المباشر الحر مرتين على الأقل (سؤال أو تعجب من وعي الشخصية داخل سرد ماضي)، مع مفردات إعلامية دقيقة.",
   "model": "Le rédacteur relut l’alerte une dernière fois. Un scoop pareil, pouvait-on le laisser à la concurrence ? La presse en ligne publierait dans l’heure, les réseaux sociaux s’enflammeraient avant midi. Il appela pourtant le chroniqueur chargé de la vérification. Encore un canular, évidemment, si la source mentait ! La ligne éditoriale du journal exigeait deux confirmations indépendantes. Il attendit donc, pendant que la chaîne d’information commentait déjà la rumeur. La patience, ce soir-là, serait sa seule exclusivité."
  },
  "exercises": [
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">un canular</span>؟", "options": ["سبق صحفي", "خبر كاذب/خدعة", "خط تحريري", "بلاتوه"], "answer": 1, "why": "le canular خدعة أو خبر مفبرك، عكس الـscoop الحقيقي."},
   {"q": "إزاي تقول «الخط التحريري» بالفرنساوي؟", "options": ["la chronique", "la ligne éditoriale", "la viralité", "la retransmission"], "answer": 1, "why": "الخط التحريري هو la ligne éditoriale."},
   {"q": "أي مقطع أسلوب غير مباشر حر؟", "options": ["« Je pars demain ! » dit-elle.", "Elle dit qu’elle part le lendemain.", "Elle ferma la porte. Demain, tout changerait !", "Elle annonce : je pars demain."], "answer": 2, "why": "مفيش فعل قول ولا تنصيص، وdemain + conditionnel من وعي الشخصية."},
   {"q": "حوّل لغير مباشر حر في سرد ماضي: <span class=\"fr\" lang=\"fr\">« Je vérifierai maintenant. »</span>", "options": ["Elle vérifierait maintenant.", "Elle vérifiera maintenant, dit-elle.", "Qu’elle vérifie maintenant.", "Elle a dit qu’elle vérifierait maintenant."], "answer": 0, "why": "futur بيتراجع لـconditionnel مع بقاء maintenant."},
   {"q": "الفرق بين <span class=\"fr\" lang=\"fr\">chronique</span> و<span class=\"fr\" lang=\"fr\">scoop</span>؟", "options": ["مفيش فرق", "chronique عمود رأي منتظم، وscoop سبق صحفي", "العكس تمامًا", "الاتنين قنوات إخبارية بتذيع على مدار الساعة"], "answer": 1, "why": "chronique فقرة/عمود منتظم، وscoop خبر حصري سابق."},
   {"q": "أي جملة مشوّشة الأسلوب؟", "options": ["Fallait-il publier ? Elle hésita.", "Il se demanda si est-ce qu’il publierait.", "Il se demanda s’il publierait.", "Il publierait le scoop, pensa-t-il."], "answer": 1, "why": "خلط si غير المباشرة بسؤال مباشر est-ce que خطأ."},
   {"q": "في الحوار، مين اللي تحقق قبل النشر؟", "options": ["المذيع", "كاتب العمود", "القناة الإخبارية", "شبكات التواصل"], "answer": 1, "why": "قال: le chroniqueur a vérifié avant de publier sa chronique."},
   {"q": "حسب القراءة، رئيسة التحرير اختارت إيه في النهاية؟", "options": ["النشر فورًا", "التحقق مرة كمان", "إغلاق الجريدة", "تجاهل الشائعة تمامًا"], "answer": 1, "why": "النص: elle choisit pourtant de vérifier, une fois de plus."},
   {"q": "صح ولا غلط: في غير المباشر الحر، <span class=\"fr\" lang=\"fr\">demain</span> بتتحول دايمًا لـ<span class=\"fr\" lang=\"fr\">le lendemain</span>.", "options": ["صح", "غلط، مؤشرات الشخصية زي demain بتفضل", "صح في الصحافة بس", "غلط لأن demain ممنوعة"], "answer": 1, "why": "بقاء demain/maintenant علامة مميزة لصوت الشخصية."},
   {"q": "ما معنى <span class=\"fr\" lang=\"fr\">la viralité</span>؟", "options": ["التحقق", "الانتشار السريع الواسع", "البث المباشر", "الاشتراك"], "answer": 1, "why": "la viralité هي الانتشار الفيروسي السريع للمحتوى."},
   {"q": "<span class=\"fr\" lang=\"fr\">Il relut le titre. Encore un canular, évidemment !</span> — التعجب صوت مين؟", "options": ["الراوي بالضرورة", "الشخصية داخل السرد", "القارئ", "المصدر الرسمي"], "answer": 1, "why": "في غير المباشر الحر التعجب من وعي الشخصية، مش حكم الراوي."},
   {"q": "كلمة <span class=\"fr\" lang=\"fr\">plateau</span> في الإعلام تعني؟", "options": ["صينية", "بلاتوه الحوار", "عمود رأي", "قناة"], "answer": 1, "why": "le plateau هو موقع تصوير/حوار البرنامج."},
   {"type": "input", "q": "كمّل بصيغة غير مباشر حر: <span class=\"fr\" lang=\"fr\">Elle hésita. Demain, le journal ___ le scoop. (publier)</span> — اكتب الفعل بس:", "accept": ["publierait"], "why": "futur الشخصية بيتراجع لـconditionnel: publierait، مع بقاء demain."},
   {"type": "input", "q": "اكتب كلمة معناها «سبق صحفي» بالفرنساوي (من غير أداة):", "accept": ["scoop", "le scoop"], "why": "الإجابة: le scoop."},
   {"q": "اسمع واختر الكلمة اللي سمعتها:", "options": ["le documentaire", "le canular", "le scoop", "le plateau"], "answer": 1, "why": "الكلمة هي le canular ومعناها خبر كاذب/خدعة.", "audioBase": "canular"}
  ]
 }
});
