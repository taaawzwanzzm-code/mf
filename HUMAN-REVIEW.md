# MF human-review queue

Purpose: every new or rewritten French/Arabic learning-content item added from stage 327 onward is listed here for a human French/Arabic reviewer before it is treated as final. Automated checks do not replace that review.

## Stage 327 — P5 items 19-22 (2026-12-30)

Status: [ ] human review pending

### Item 19 — dictionary Arabic-first labels and explanation
- [ ] Arabic dictionary intro in `js/app.js` (`viewVocab`): Arabic meaning first for MF curriculum/frequent core words; explicit “لا يوجد معنى عربي بعد” label otherwise.
- [ ] Arabic card labels: “المعنى بالعربي”, “من كلمات منهج MF”, “لا يوجد معنى عربي بعد”, “الشرح اللي تحت بالفرنسية/الإنجليزية بس”, loading label.
- [ ] Credits wording in `js/app.js` (`viewCredits`) explaining Arabic glosses come from original MF curriculum/core vocabulary and derived big-dictionary data remains CC BY-SA 4.0.
- [ ] No new Arabic word glosses were invented in this stage; glosses shown are existing MF curriculum/core entries matched by form/lemma. Reviewer should spot-check homographs where the first curriculum sense may not match the big-dictionary sense.

### Item 20 — writing/speaking rubrics and model answers
- [ ] 60 Arabic rubric criteria (5 writing + 5 speaking for each of A1, A2, B1, B2, C1, C2) in `data/exam78.js` (`PRODUCTION_RUBRICS`).
- [ ] 12 French model answers (one writing + one speaking model per level) in the same object. C2 writing model is explicitly labelled a condensed structure/style model, not a full 700-word answer.
- [ ] Arabic teacher-limit note: free checker/rubrics support training but do not replace a teacher/examiner, especially C1/C2.
- [ ] 77 English translations for the new Arabic UI/rubric text appended to `data/en2.js` (stage 327 block).

### Exact new rubric/model source for review

```js
/* Stage327 P5-20 (human-review marked in HUMAN-REVIEW.md):
   clear self-assessment rubrics + one model answer per level for
   writing and speaking. Training support only: the free writing
   checker and these rubrics do not replace a teacher/examiner,
   especially at C1/C2 where argument, register and interaction
   need human correction. Score each criterion 0/1/2. */
const PRODUCTION_RUBRICS={
A1:{w:['جاوبت على كل المطلوب بجمل بسيطة','رتبت الرسالة: تحية ثم معلومات ثم ختام','استخدمت كلمات يومية صح','الأفعال الأساسية والاتفاق مفهومين','بدأت الجمل بحروف كبيرة وحطيت نقط'],
 o:['قدمت نفسك وجاوبت على الأسئلة البسيطة','اتكلمت بجمل قصيرة من غير توقف طويل','استخدمت كلمات التحية والتعارف','التراكيب الأساسية مفهومة','النطق واضح حتى لو فيه أخطاء'],
 wm:`Bonjour Léa,\nMerci beaucoup pour ton invitation ! Je viens samedi avec plaisir. Je peux apporter un gâteau au chocolat. À quelle heure commence la fête ?\nÀ samedi !\nKarim`,
 om:`Bonjour, je m'appelle Karim. J'habite au Caire et je suis étudiant. J'aime le football et la musique. Le week-end, je vais souvent au café avec mes amis.`},
A2:{w:['حكيت الحدث كله بالترتيب','استخدمت روابط زمنية: d’abord, ensuite, enfin','وصفت الأشخاص والأماكن بكلمات مناسبة','فرّقت بين passé composé وimparfait في أغلب المواضع','راجعت الاتفاق والإملاء وعلامات الترقيم'],
 o:['حكيت موقفًا كاملًا من غير قراءة','ربطت الأحداث بترتيب واضح','وصفت وعبّرت عن رأي بسيط','استخدمت الماضي والحاضر بشكل مفهوم','نطقك وإيقاعك يسمحان بفهمك من أول مرة'],
 wm:`Le week-end dernier, je suis allé à Alexandrie avec ma sœur. D’abord, nous avons pris le train tôt le matin. Ensuite, nous avons visité la vieille ville et nous avons déjeuné près de la mer. Il faisait beau, alors nous sommes restés sur la plage jusqu’au soir. Enfin, nous sommes rentrés fatigués mais très contents.`,
 om:`Le week-end dernier, je suis allé chez mon cousin. Nous avons regardé un film, puis nous avons préparé le dîner ensemble. J’ai beaucoup aimé cette soirée parce que nous avons ri et parlé de nos projets.`},
B1:{w:['عبّرت عن رأي واضح وبررته بأسباب وأمثلة','نظمت النص في مقدمة وتطوير وخاتمة','استخدمت روابط رأي وسبب ونتيجة','استخدمت الشرط والرأي والزمن المناسب بدقة مقبولة','الأسلوب مفهوم والأخطاء لا تمنع الفهم'],
 o:['عرضت رأيك ودافعت عنه بأسباب','تفاعلت مع موقف يومي من غير تحضير طويل','استخدمت أمثلة وروابط متنوعة','القواعد كافية للمعنى رغم بعض الأخطاء','الكلام متصل والنطق واضح'],
 wm:`À mon avis, les téléphones peuvent être utiles à l’école s’ils sont bien encadrés. D’abord, ils permettent de chercher une information rapidement. Ensuite, ils aident les élèves à travailler ensemble sur un projet. Cependant, ils peuvent aussi distraire pendant le cours. C’est pourquoi je pense qu’il faut des règles claires : téléphone éteint pendant les explications, mais autorisé pour une activité précise. Ainsi, l’école profite de la technologie sans perdre l’attention des élèves.`,
 om:`À mon avis, travailler à l’étranger pendant un an est une bonne expérience. On améliore sa langue et on découvre une autre culture. Bien sûr, ce n’est pas toujours facile, mais si on prépare bien son départ, on revient avec plus de confiance.`},
B2:{w:['بنيت حجة متوازنة: موقف واعتراض ورد وخاتمة','طوّرت كل فكرة بمثال أو دليل','استخدمت مفردات دقيقة وروابط حجاجية متنوعة','نوّعت التراكيب والضمائر والـsubjonctif عند الحاجة','السجل رسمي ومتسق والأخطاء قليلة'],
 o:['عرضت إشكالية ودافعت عن موقف متماسك','رددت على اعتراضات من غير ما تفقد الخيط','استخدمت أمثلة وروابط حجاجية دقيقة','القواعد متنوعة والأخطاء لا تعطل المعنى','الطلاقة والنطق والتنغيم مناسبون لنقاش حقيقي'],
 wm:`Le télétravail est souvent présenté comme un progrès évident. Il réduit les trajets, offre une souplesse réelle et peut améliorer la concentration. Pourtant, il brouille la frontière entre vie privée et vie professionnelle : certains salariés peinent à décrocher, tandis que d’autres se sentent isolés.\nFaut-il donc revenir entièrement au bureau ? Pas nécessairement. La solution la plus raisonnable consiste à définir des règles communes : des jours de présence pour travailler ensemble, des horaires de disponibilité clairs et une évaluation fondée sur les résultats plutôt que sur la visibilité. Ainsi, l’entreprise conserve les avantages du télétravail sans sacrifier la cohésion d’équipe.`,
 om:`Je défendrai l’idée que les pistes cyclables améliorent la ville, à condition de repenser le partage de l’espace public. Certes, certains commerçants craignent de perdre des clients. Toutefois, les études montrent que les cyclistes dépensent autant que les automobilistes, simplement plus souvent. Le vrai enjeu n’est donc pas d’opposer les usagers, mais d’organiser des itinéraires sûrs et continus.`},
C1:{w:['لخّصت الوثائق بأمانة من غير نسخ أو رأي شخصي في الـsynthèse','واجهت الآراء ورتبتها في إشكالية واضحة','طوّرت مقالًا حجاجيًا بأمثلة وحدود للرأي','استخدمت مفردات مجردة وسجلًا أكاديميًا دقيقًا','التراكيب معقدة ومتحكم فيها والربط بين الفقرات محكم'],
 o:['عرضت ملفًا معقدًا بترتيب وإشكالية واضحين','ناقشت واعترضت وعدّلت موقفك عند الحاجة','استخدمت مفردات دقيقة وفروقًا دلالية','القواعد والسجل في مستوى أكاديمي ثابت','الطلاقة والتنغيم يخدمان الحجة لا يشتتانها'],
 wm:`Les documents opposent deux lectures de la transparence. Pour les uns, publier davantage de données renforce le contrôle démocratique. Pour les autres, cette abondance peut produire l’illusion du contrôle si les informations restent illisibles ou invérifiables. Le point commun est clair : la transparence ne vaut que si elle rend l’action publique intelligible.\nÀ mes yeux, il faut donc distinguer quantité et qualité. Une information rare mais sourcée, datée et accompagnée de ses limites nourrit un débat plus exigeant qu’une masse de fichiers inexploitables. Encore faut-il que les institutions acceptent de rendre des comptes, faute de quoi la publication devient une mise en scène. La transparence n’est pas un remède automatique ; c’est une discipline.`,
 om:`Je soutiendrai que l’intelligence artificielle ne supprime pas le travail en bloc, mais qu’elle déplace les tâches et les compétences. Certes, certaines activités répétitives disparaissent. Toutefois, de nouveaux métiers émergent, qui exigent jugement et relation humaine. Le risque principal est donc une transition mal accompagnée, dont les salariés les moins qualifiés supporteraient seuls le coût.`},
C2:{w:['أعدت بناء ملف طويل في نص منظم ومكثف من غير تشويه','ميّزت بين عرض المصادر وتطويرك الشخصي النقدي','حللت الفروق الدقيقة والضمنيات والسجل','الأسلوب رفيع وطبيعي والمفردات شديدة الدقة','التحكم النحوي والربط شبه كاملين على طول النص'],
 o:['لخّصت مصدرًا صوتيًا طويلًا ثم طوّرت موقفًا شخصيًا','ناظرت بعمق وردّدت على الاعتراضات الدقيقة','استخدمت سجلًا رفيعًا وفروقًا دلالية دقيقة','القواعد متحكم فيها حتى في التراكيب المعقدة','الحضور والطلاقة والنطق في مستوى مناظرة حقيقية'],
 wm:`Il est des silences qui en disent plus long que les discours. Lorsque le personnage central se tait au moment même où l’on attendrait une confession, ce refus devient le véritable événement du récit. L’auteur ne ménage pas un effet de suspense ; il suggère que certaines vérités ne se laissent pas formuler sans être trahies.\nCe dépouillement n’est pas un appauvrissement. Il oblige le lecteur à habiter l’incertitude et à entendre ce que les phrases taisent. Encore faut-il accepter cette lenteur : la justesse naît ici de ce qui n’est pas dit, et nulle démonstration n’aurait atteint la même précision.`,
 om:`Je défendrai l’idée que le silence, dans certaines œuvres tardives, n’est ni un vide ni un artifice. Il marque le point où la parole, en voulant tout expliquer, trahirait ce qu’elle prétend révéler. Le lecteur n’est donc pas privé de sens ; il est contraint de l’approcher progressivement, dans les intervalles du texte.`}};
const rubricHTML=(lv,kind)=>{const r=PRODUCTION_RUBRICS[lv];if(!r)return'';
 const items=kind==='w'?r.w:r.o,model=kind==='w'?r.wm:r.om;
 const high=lv==='C1'||lv==='C2';
 return `<details class="rubric-box"><summary>معايير التقييم الذاتي ${lv} — قيّم كل معيار: 0 لسه، 1 جزئيًا، 2 ثابت (المجموع من 10)</summary>
 <ol>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 <p class="muted">دي معايير تدريب ذاتي على نمط ${lv[0]==='C'?'DALF':'DELF'}، مش درجة مصحّح رسمي. مصحح الكتابة المجاني بيساعدك في الأخطاء الواضحة، لكنه ما بيقيّمش قوة الحجة ولا السجل ولا التفاعل الشفهي.${high?' في C1 وC2 بالذات الموقع بيدعمك ويدربك، لكنه ما بيغنيش عن معلم أو مصحح بشري يراجع كتابتك ويناقشك.':' لو هدفك امتحان رسمي، خلي معلم يراجع إنتاجك من وقت للتاني.'}</p></details>
 <details><summary>نموذج إجابة ${lv} للمقارنة — بص عليه بعد ما تخلص${lv==='C2'&&kind==='w'?' (نموذج مكثف للبنية والأسلوب، مش نص 700 كلمة كامل)':''}</summary><p class="fr" lang="fr">${esc(model).replace(/\n/g,'<br>')}</p></details>`};
```

### Item 21 — verification report
- [ ] Review the stage 327 verification summary in the stage report: automated audio/live/code checks are listed separately from real-device, real-account and microphone checks that remain unverified.

### Future stages
Add a dated section here for every later stage that creates or rewrites French/Arabic learning content, with unchecked boxes until a human reviewer signs it off.

## Stage 328 — P5 literal completion (2026-12-30)

Status: [ ] human review pending

### Item 19 — external openly licensed Arabic glosses
- [ ] `data/arabic-glosses.js`: 4,587 frequent French forms (from the 20,000 most frequent Lexique 3.83 forms) with Arabic glosses by part of speech, derived from English Wiktionary translation tables via kaikki.org/Wiktextract (CC BY-SA 4.0 + GFDL; 961 forms) and Open Multilingual Wordnet — WOLF French (CeCILL-C) joined to Arabic WordNet (CC BY-SA 3.0) by shared synset. Reviewer should spot-check homographs and verb senses; MF curriculum Arabic takes priority in the UI and entries without Arabic are labelled “لا يوجد معنى عربي بعد”.
- [ ] New Arabic UI/credits wording in `js/app.js` and 5 English translations in `data/en2.js`.

### Item 20 — full C2 writing model
- [ ] C2 writing model in `data/exam78.js` replaced with a full original 806-word model (labelled “نموذج كامل 806 كلمة”), replacing the condensed model. Full text is in that file for review. Rubrics and teacher-limit note from stage 327 unchanged.

### Item 21 — verification report (stage 328)
Verified automatically/locally:
- Audio: 19,099 MP3 files present, 0 zero-byte (548,635,461 bytes total). This does not prove every clip pronounces the intended words; human listening to all clips remains unverified.
- Live site before publish: build 327, homepage 200, `firestore.rules` and `HUMAN-REVIEW.md` return 404.
- Code paths inspected: Google Identity Services button + signInWithPopup fallback (`js/auth.js`), progress sync merge/save-on-hide, speech recognition `fr-FR` with up to 5 alternatives and typed fallback (`js/app.js`).
- Dictionary/C2 model checked in a local Chromium/Playwright run at phone size (see stage report).
Not verified (needs real account/devices, cannot be claimed from here):
- Real Google sign-in with a real account, progress appearing on a second device, second-account isolation on one device, published Firestore rules matching the repo file.
- Speech-recognition accuracy and microphone behaviour on real Android and iPhone; real-device audio playback (including iOS sprite Range behaviour).
- Human listening review of all audio and human French/Arabic review of items above.

## Stage 330 — literal fix list (2026-12-30)

Status: [ ] human review pending for every item below. Automated checks do not replace that review.

- [ ] Reading-comprehension options/questions rewritten: 216 items (36/level) in `data/reading-comp.js`; B2-C2 questions and options in French.
- [ ] Authored listening/reading exam questions rewritten: listenLong/listenShort/read for A1-C2 in `data/exam78.js` (`LONG_DOCS`); B2-C2 in French; no audio sentence in question/options before submission.
- [ ] Library comprehension options rewritten: 828 items (A1/A2/B1 126 each, B2/C1/C2 150 each) in `data/library*.js`.
- [ ] 33 new grammar lessons replacing repeated revision units: A1 units 6-12 (partitives, possessives, demonstratives, aller/faire/venir, futur proche, reflexive verbs, imperative), A2 units 7-12, B1/B2/C1/C2 units 8-12. Titles in `data/meta.js`, lessons appended in `data/parts/s*-*b.js`. Each: explanation, form, 3 examples, 3 realistic mistakes, 3 quiz items.
- [ ] B1 unit 6 corrections: realistic futur-antérieur mistake replacing `Dès que tu finiras fini`; quiz item 3 replaced with futur-antérieur item.
- [ ] Absurd hier/demain distractors replaced with realistic learner mistakes (about 31 options across parts/deep files); legitimate reported-speech/register uses kept.
- [ ] Templated example sentences rewritten: 83 in A2 deep vocab, 38 in C1 deep vocab, including `fragmenter` (Arabic gloss now verb form يفتّت / يجزّئ, conjugated example).
- [ ] C1/C2 deep readings extended: 24 texts, each now 838-884 French words, with Arabic translation of the continuation in `data/deep-c1.js` / `data/deep-c2.js`.
- [ ] Placement bank expansion: per level +2 reading passages (4 questions), +4 language items, +1 listening document (3 questions) in `data/exam78.js` (`PLACE_EXTRA`); B2-C2 comprehension in French.
- [ ] Production rubrics surfaced in lessons and practice (`PROD_RUBRICS` in `js/app.js`), same criteria as exam rubrics; teacher-limit note included.
- [ ] New Arabic UI text: chat/video closure notices, graduates display-only text, beta label, report-a-mistake, install-after-lesson behaviour, C1 core/optional vocabulary headings, adaptive placement text.
- [ ] New synthetic Piper audio (siwis/gilles) for grammar examples, rewritten examples, placement listening lines, and C1/C2 reading-extension paragraphs. Human listening check pending; voices are synthetic, not human recordings.

## Stage 334 — Pre-A1 (unsigned, needs human review)
- New original French/Arabic curriculum in data/prea1.js: 17 modules, 51 lessons, 421 items with IPA/examples, 102 authored quiz questions with explanations.
- New UI strings in js/app.js: Pre-A1 card, level page, lesson exercises, final exam, weak-module recommendations.
- Reviewer should check: French accuracy, Arabic explanations, IPA, gender/articles, CEFR Pre-A1 alignment.

## Stage 336 — Pre-A1 A-Z section (unsigned, needs human review)
- A-Z letter section on the Pre-A1 page: French letter names, IPA, one word per letter, audio plays the word only.
- Letter example words changed to recorded-clip words: avion, bois, enfant, kayak, orange, usine, voiture, wifi (Arabic glosses in data/prea1.js).

## Pre-A1 rewrite — 10 units (after build337, 2026-12-30)

Status: [ ] human review pending for every item below. Automated checks do not replace that review.

- [ ] `data/prea1.js` replaced: 10 units x 3 lessons = 30 lessons, 240 items
  `[fr, ar, ipa, example, exampleAr, emoji, speak]`, 90 authored quiz questions
  (9/unit; listen/match/arrange/letters/write-heard/choose in every unit)
  `[q, opts, ans, why, type, speak, qClean]`, each with immediate why.
  Unit order: 1 letter names only A-Z (IPA + Arabic approximation, name-vs-sound
  warning for H/G/C/J), 2 letter+word exact list avion...zéro with article/IPA/
  meaning/emoji, 3 accents é è ê ë à â î ï ô ù û ç œ (name, effect, 2 examples),
  4 ou oi au/eau ai/ei eu ch gn ph qu ill (ville exception), nasals an/en on in
  un, silent finals, liaison les amis, 5 hard pairs poisson/boisson, vin/fin,
  tu/tout, rue/roue, thé/taie, deux/de, beau/bon, 6 numbers 0-20, 21-69,
  70-100 logic (soixante-dix, quatre-vingts...), age/phone pairs/prices,
  7 lowercase days/months, seasons, aujourd'hui/demain/hier, dates with
  premier, hour/half, 8 greetings + tu/vous, 9 introductions + spelling a name
  + simple form, 10 colors/family/classroom/food-drink with un/une +
  Écoutez/Répétez/Lisez/Écrivez/Regardez/Je ne comprends pas/
  Répétez s'il vous plaît. Wording: «مبني على وصف Pre-A1 في الإطار الأوروبي
  CEFR» and explicitly not accredited / not a certificate.
- [ ] Audio: 415 unique spoken texts (every letter name, word, example and
  quiz speak text). 113 already had recorded clips (refs copied into
  `data/audio-map-common.js` so Pre-A1 resolves from the common shard);
  302 new clips generated with Piper fr_FR-siwis-medium (SIWIS, CC BY 4.0,
  synthetic voice, not human) packed into `audio/sprite/prea1-1..4.mp3`
  (100/100/100/2 clips, 64 kbps mono, 0.35 s gaps). 14 alias keys added
  (qu -> letter-name clip; accent signs -> accent-name clips, except à whose
  pre-existing word clip was restored). Common shard 4,895 -> 5,286 keys,
  0 removed, 0 existing refs changed. Site files 19,636 (< 20,000).
- [ ] Prompt errors found and corrected in the data (reviewer to confirm):
  menu does not start with E (kept per exact list, labelled «حرف E في وسطها»;
  a true E word would be école/éléphant); quatre and zéro are numbers with no
  article, unlike the other unit-2 words; wagon W = /v/, xylophone X = /ɡz/,
  yaourt final t pronounced by many speakers; œ is a ligature, not an accent;
  ù occurs practically only in où; ill exceptions are ville/mille/tranquille;
  un /œ̃/ merges toward in /ɛ̃/ for many speakers; thé/taie /te/ vs /tɛ/ is
  narrowed in some dialects and taie (pillowcase) is a rare word; 21/31/41/51/61
  take et but quatre-vingt-un does not, and quatre-vingts loses its s before
  another number; soixante-dix/quatre-vingt-dix are France usage
  (septante/nonante in Belgium/Switzerland); days/months are lowercase;
  premier is only for the 1st of the month; bonne nuit is before sleep, not an
  arrival greeting; six/dix/huit/neuf/vingt final consonants change before a
  following word (six livres, neuf ans, vingt ans).
- [ ] Unverified listening (no human has heard these yet; durations/offsets
  and decoding verified automatically only): all 302 new Piper clips, in
  particular single letter names (a, e, i, o, u, bé, cé, dé, effe, gé, ache,
  ji, ka, elle, emme, enne, pé, cu for qu, erre, esse, té, vé, double vé, ixe,
  i grec, zède), accent-name phrases (e accent aigu/grave/circonflexe, e tréma,
  a/i/o/u accent names, c cédille, e dans l'o), comma-list clips
  (poisson, boisson / tu, tout / thé, taie / bleu, bleue etc.), the phone-number
  clips (zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit and
  Numéro de téléphone : 06 12 34 56 78, where Piper reads the digits),
  form-field examples with colons (Nom de famille : Salah, Adresse : Le Caire),
  and liaison/nasal examples (les amis, enfant, bon, vin). Also unverified:
  real-phone sprite seeking in prea1-*.mp3 and the 113 reused clips in their
  new Pre-A1 context.
- [ ] App integration still owed by the parent stage (not done here, by task
  scope): js/app.js still describes 17 units/51 lessons/421 items, route guard
  allows units 1-17 x lessons 1-3 (new 10x3 fits), letter grid reads unit 1
  lessons 1-2 (26 letters, example = letter name), lesson audio button plays
  item example (x[3]) not speak (x[6]), authored quiz type/speak/qClean fields
  are ignored by the current renderer (q text is answerable without audio;
  qClean is the no-leak version for listen/write-heard), and the final exam
  draws 2 questions per unit (20 total).

## Stage 446 — pre-launch audit update (2027-01-01)

Status: [ ] human review pending. Nothing in this section has been
reviewed by a qualified human French/Arabic reviewer. Automated
checks in stage 446 (structure, counts, question simulation,
conjugation tables, audio pitch sampling, link checks) are not human
review and do not accredit the site with CEFR, DELF or DALF.

Superseded/dead items above: the dictionary and `data/arabic-glosses.js`
were removed at the owner's order (stages 400-403); the old 17-unit
Pré-A1 description was replaced by the current 10 units / 30 lessons;
the Pré-A1 app-integration debt listed above was completed in later
stages. Do not review those dead items.

Content added or changed in stages 338-446 that still needs a human
French/Arabic reviewer before being treated as final:

- [ ] Library texts and questions added in stages 403, 405, 418, 419
  (480 texts total, A1-C2), including Arabic and English translations.
- [ ] Conversation situations expanded to 42 (stages 418-419) and
  their expected replies and explanations.
- [ ] Egyptian school curricula expansions (stages 404, 417-419, 444):
  original training material in official term order, not copied books;
  official 2026/2027 ministry/Azhar match is NOT verified.
- [ ] «قهوة فرنساوي» video selection (stages 422-443) and ordered
  Arabic/English courses: titles/descriptions screened, not every
  minute watched by a human.
- [ ] Pré-A1 current 10 units / 30 lessons / 240 items / 90 questions
  and its synthetic Piper siwis audio (no human listening yet).
- [ ] Unit objectives rewritten in stage 446 for 33 units
  (A1 6-12, A2 7-12, B1/B2/C1/C2 8-12) to match each unit's current
  grammar, with English translations in `data/en2.js`.
- [ ] Writing model answers below C2 are condensed structure/style
  models, shorter than the exam word counts; labelled as such in
  stage 446. C1/C2 readiness for a real DALF still needs a human
  teacher/examiner.
- [ ] All synthetic Piper siwis audio, including the regenerated
  A1 unit 1 dialogue in stage 446: pitch-sampled automatically,
  not human-listened clip by clip.

## Stage 449 — curricula English completion (2027-01-01)

Status: [ ] human review pending. 956 complete English entries in
`data/en449.js` for Egyptian-curricula strings that still showed
Arabic in English mode (official notes, extra training packs
418/419/444 dialogue/writing/explanations, term-2 unit strings),
plus English branches for composed curricula template sentences in
`js/app.js`. Automated checks: every visible curricula string
(3,051) translates with no Arabic left; browser crawl of all
curricula routes in English/Arabic. No Arabic content changed.

## Stage 450 (2027-01-01)
- New original content, not yet human-reviewed: B1 +144 vocabulary entries, C1/C2 dialogue extensions (+24 lines each), one listening + one reading exam document per level A1-C2, 36 reading-comprehension questions A1-B1, one writing + one oral prompt per level, 6 Pre-A1 free-production tasks, daily speaking-minute topics (7 per level), Egyptian curricula extra packs for grades p4-p6/m1-m3. Audio is synthetic Piper siwis (female), not human. Writing/speaking remain guided self-assessment, not human correction.
