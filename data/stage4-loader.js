/* Stage 4: hand-written C1(1-12)+C2(1-12) content overrides */
window.applyStage4=function(){try{
 const S=window.MF_STAGE4||{},D=window.MF_DATA||{};
 Object.keys(S).forEach(k=>{const[lv,id]=k.split('-');const u=(D[lv]?.units||[]).find(x=>x.id===+id);if(!u)return;
  const c=S[k];
  if(c.titleFr)u.titleFr=c.titleFr;
  if(c.objective)u.objective=c.objective;
  if(c.explain)u.explain=c.explain;
  if(c.vocab)u.vocab.forEach(w=>{const v=c.vocab[w.base];if(v){w.ipa=v[0];w.ex=v[1];w.exAr=v[2]}});
  if(c.grammar)u.grammar=c.grammar;
  if(c.dialogue)u.dialogue=c.dialogue;
  if(c.reading)u.reading=c.reading;
  if(c.writing)u.writing=c.writing;
  if(c.exercises)u.bespokeExercises=c.exercises.map(ex=>{
    if(ex.audioBase){const w=u.vocab.find(x=>x.base===ex.audioBase);
      return {...ex,audio:w?w.audio:'',audioText:ex.audioBase}}
    return ex});
 });
}catch(e){console.error('stage4',e)}};
