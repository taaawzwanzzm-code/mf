/* Stage326 proof: displayed reading-comp options (after balanceOpts)
   do not reward picking the longest. Raw bank is skewed (correct
   longest 53-100%); this checks what the learner actually sees. */
const fs=require('fs'),vm=require('vm');
const app=fs.readFileSync(__dirname+'/../js/app.js','utf8');
const seg=app.slice(app.indexOf('const BAL_TAILS_AR='),app.indexOf('function exerciseHTML'));
const ctx={shuffle:a=>a.sort(()=>Math.random()-.5),console};
vm.createContext(ctx);vm.runInContext(seg+';this.balanceOpts=balanceOpts',ctx);
const rc={};vm.runInNewContext(fs.readFileSync(__dirname+'/../data/reading-comp.js','utf8'),{window:rc});
let fail=false;
for(const lv of Object.keys(rc.MF_RC)){
 let uniq=0,pick=0,n=0;
 for(const unit of Object.values(rc.MF_RC[lv]))for(const q of unit){
  for(let k=0;k<2000;k++){const d=ctx.balanceOpts(q[1],q[2],false);
   const lens=d.map(o=>String(o).length),mx=Math.max(...lens);
   if(lens[q[2]]===mx&&lens.filter(l=>l===mx).length===1)uniq++;
   if(lens[q[2]]===mx)pick+=1/lens.filter(l=>l===mx).length;
   n++}}
 const u=(100*uniq/n).toFixed(1),pk=(100*pick/n).toFixed(1);
 console.log(lv,'displayed correct uniquely longest',u+'%','longest-picker score',pk+'%');
 if(uniq/n>.35||pick/n>.35)fail=true;
}
process.exit(fail?1:0);
