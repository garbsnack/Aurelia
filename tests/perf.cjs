const run=require('./game.cjs')
async function measure(file){
 const timings=await run(async ()=>{
  sound=false
  const samples=[]
  for(const n of [1,23,24]){
   __AMELYNE_QA_SET_LEVEL__(n)
   let last
   for(let i=0;i<80;i++){
    const now=await new Promise(window.frame)
    if(i>=20)samples.push(now-last)
    last=now
    for(let k=0;k<2;k++){worldTime+=STEP;update(STEP)}
    render()
   }
  }
  samples.sort((a,b)=>a-b)
  return [samples.length,samples[90],samples[171],samples.reduce((a,b)=>a+b)/samples.length]
 },'qa',file)
 console.log(file,'frames, median, p95, mean (ms)',timings)
}
;(async()=>{for(const f of process.argv.slice(2))await measure(f)})()
