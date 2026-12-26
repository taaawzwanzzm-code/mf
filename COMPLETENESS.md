# MF completeness audit vs original prompt (Stage 35)

Live: https://mf-french.pages.dev/

## Present and verified in site
- 6 CEFR levels A1–C2 × 12 units = 72 units, organized roadmap/level path/lesson steps.
- 4,320 vocabulary words (60/unit) with gender, IPA, example + Arabic translation, recorded word + sentence audio.
- Grammar in every unit + grammar reference (search/filter/quiz), conjugation trainer 24 verbs × 6 tenses with recorded forms.
- Dialogues + situation dialogues, 72 animated cartoon dialogue videos (adult man/woman, no music). Stage 74 (build 77) regenerated all 72 with coverage montage: establishing wide/two-shot/speaker close-ups/over-shoulder/listener reaction, eased camera push-ins, audio-envelope mouth sync, expressive gestures/brows, karaoke word-highlight French subtitles + Arabic, logo title/outro cards, 960×540 24fps, 6 scene themes, outfit variety. Pipeline preserved in scripts/gen-dialogue-videos.py.
- Listening training, dictation, reading + comprehension questions, writing saved locally with self-check, exercises with explained feedback.
- Placement (multi-skill), unit tests, level exams DELF/DALF-style with timer + per-skill /25 scoring.
- SRS review, dictionary/search (words + phrases/idioms), pronunciation record/compare + recognition, games (4), XP/streaks/badges, study plan, dashboard, export/import.
- Library: 252 graded stories/conversations/readings (83,243 French words; Stage 51 added 36 texts and Stage 73 added 36 more, 6/level each, 10 vocab/text in Stage 73 = 360 new vocab entries, 2,016 library vocab entries total) with recorded Piper audio, translation, comprehension (counts shown live on site).
- Stage 31: per-level practice bank (48 grammar/vocab drills + 6 writing + 6 speaking tasks per level)
- Stage 54 (build 57): practice bank deepened to 60 drills (30 grammar + 30 vocab) + 9 writing + 9 speaking tasks per level = 468 tasks total (+108; 72 new drills). B2–C2 production audit: old writing targets (B2 70–115, C1 80–120, C2 85–140 words) were far below DELF B2 (~250) / DALF C1 (~470) / C2 (~700); new B2 tasks target 160–250, C1 200–280, C2 220–320 words with models of 166–223 words (full exam lengths remain on the exam page, self-checked). All 252 speaking phrases have recorded Piper audio (72 new phrases reuse existing recordings, 0 new files); new writing models are reading models with no audio button, so no browser-TTS fallback is triggered., Eiffel Tower hero (mobile portrait crop), level-colour shine restored, icon tiles, social links in homepage footer.
- Culture/idioms per level; slang/registers per level (Stage 30); phonetics/liaison/spelling page (Stage 30).
- Stage 35 per-level completion packs (#/foundation/<level>): A1 true-beginner start (alphabet, numbers, greetings/introductions/family) + 8 missing A1 grammar topics; A2–C2 each 6 missing CECRL grammar topics with Egyptian explanation, 3 recorded examples and a quiz per topic; plus one 10-line two-voice situation conversation per level. 283 new recorded MP3s; audio map 14,870 entries, 0 missing for the new pack.
- Per level totals after Stage 35: 12 units, 720 vocab (180 core + 540 deep), 216+ dialogue lines, 252–300 exercises, 42 library texts, 16 idioms, 8 slang, practice bank, 12 videos, completion pack.
- Stage 75 (build 78): CEFR grammar gap audit vs unit grammar + Stage 35 packs. Real gaps filled with 4 new rules/level (24 rules, each: when/structure in Egyptian Arabic, 4 recorded examples, 2 common Arab mistakes with recorded correction, 3 quizzes = 96 examples, 72 quizzes): A1 c'est/il est/il y a, pronoms toniques, pays/villes/transports (à/en/au/aux), verbes en -ir/-re; A2 négations jamais/plus/rien/personne/que, durée depuis/pendant/il y a/dans/pour, indéfinis tout/chaque/plusieurs, être en train de/venir de/il faut; B1 pronoms possessifs/démonstratifs, indicatif vs subjonctif après que, avant de/après avoir/avant que/après que, c'est… qui/que; B2 causatif faire + infinitif, verbes et prépositions, au cas où/si seulement/pourvu que, constructions impersonnelles; C1 proposition participiale, avoir beau/à force de/faute de/quitte à, modalisation (il se peut que/soi-disant), inversion après adverbe; C2 temps rares (passé surcomposé, subjonctif plus-que-parfait), langage juridique/administratif, figures de style, verbes défectifs/formules figées. 130 new Piper MP3s (144 spoken texts, 131 unique, 1 reused); audio map 16,158 entries, 0 missing. Grammar reference now lists unit + Stage 35 + Stage 75 rules together: 130 rules (A1 21, A2 21, B1–C2 22 each); the two brief supplementary cards (passé récent, infinitif passé) were removed as now covered in full. Site files 17,991 (Cloudflare 20k cap).
- Arabic RTL / French LTR, light/dark, offline PWA + network-first updates, accessibility audit, SEO, credits/licenses page, English-only developer credit.
- Audio: pre-recorded licensed Piper voices (siwis CC BY 4.0, gilles CC0); browser TTS is error-fallback only.

## Honest remaining gaps (not faked)
- Voices are clear synthetic Piper, not human recordings; no Lingua Libre human audio integrated.
- Exam writing/oral production are self-checked, not examiner-graded; reading questions are topic/comprehension level.
- Higher levels (B2–C2) site+library material is short of full CEFR guided hours without learner practice/reading outside the site — stated on level pages.
- Library is original graded texts (not licensed published novels) and grows stage by stage; counts on site are real.
- Animation is refined flat 2D cartoon, not studio/Pixar quality.
- Repo is large (~850 MB with audio/video); GitHub Pages serving verified, worth watching.
- Real-phone visual verdict remains the user's screenshot.
- Stage 36 validation: VALIDATION.md (Lighthouse/axe/CEFR matrix/DELF-DALF alignment, honest verdict). Exam instant feedback removed (no right/wrong until submit); deep vocab now enters SRS; level data lazy-loads per route (first paint 586→160 KiB).
