/* Stage333: raw reading-comp options must not reward longest/shortest
   picking (option padding was removed in stage 330). Also fails on
   duplicate options or an out-of-range answer index. */
const fs=require('fs'),vm=require('vm');
const rc={};vm.runInNewContext(fs.readFileSync(__dirname+'/../data/reading-comp.js','utf8'),{window:rc});
let fail=false;
for(const lv of Object.keys(rc.MF_RC)){
 let longest=0,shortest=0,n=0;
 for(const unit of Object.values(rc.MF_RC[lv]))for(const q of unit){
  const opts=q[1],a=q[2];
  if(!Array.isArray(opts)||a<0||a>=opts.length||new Set(opts).size!==opts.length){console.log(lv,'BAD QUESTION',JSON.stringify(q));fail=true;continue;}
  const lens=opts.map(o=>String(o).length),mx=Math.max(...lens),mn=Math.min(...lens);
  if(lens[a]===mx)longest+=1/lens.filter(l=>l===mx).length;
  if(lens[a]===mn)shortest+=1/lens.filter(l=>l===mn).length;
  n++;}
 console.log(lv,'n='+n,'longest-picker',(100*longest/n).toFixed(1)+'%','shortest-picker',(100*shortest/n).toFixed(1)+'%');
 if(longest/n>.40||shortest/n>.40)fail=true;
}
process.exit(fail?1:0);
