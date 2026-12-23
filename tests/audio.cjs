const run=require('./game.cjs')
async function main(){
 for(const file of process.argv.slice(2)){
 const results=await run(async ()=>{
  const stats=[]
  for(const n of [1,5,9,13,17,21,24]){
   sound=false;__AMELYNE_QA_SET_LEVEL__(n)
   if(boss){boss.ph=3;boss.s='p3'}
   audio=new OfflineAudioContext(1,44100,44100)
   sound=true;voices=musicStep=bstep=musicDue=0
   musicTick()
   for(let j=0;j<4;j++){sfx('fire');sfx('step')}
   sfx('gem')
   const count=voices
   const samples=(await audio.startRendering()).getChannelData(0)
   let peak=0,sum=0
   for(const v of samples){peak=Math.max(peak,Math.abs(v));sum+=v*v}
   if(!(peak>0&&peak<1))throw Error('peak '+peak)
   stats.push([count,+peak.toFixed(3),+Math.sqrt(sum/samples.length).toFixed(3)])
  }
  return stats
 },'qa',file)
 console.log(file,JSON.stringify(results))
 }
}
main()
