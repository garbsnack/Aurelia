const run=require('./game.cjs')
async function check(mobile){
 return run(()=>{
  sound=false
  const verify=(condition,msg)=>{if(!condition)throw Error('Level '+(level+1)+' '+msg)}
  const original=drawPlatform
  const jumpReach=(jumps,rise)=>{let y=0,vy=-.82,x=0,used=1;for(let t=0;t<6000;t+=STEP){vy+=.0024*STEP;y+=vy*STEP;x+=.264*STEP;if(vy>=0&&used<jumps){vy=-.78;used++}if(vy>0&&y>=-rise)break}return x+26}
  let margin=Infinity,frames=0
  drawPlatform=p=>{
   const matrix=ctx.getTransform()
   verify(Math.abs(matrix.f-matrix.d*VIEW_TOP)<.01,'camera shifted')
   original(p)
  }
  for(let n=1;n<=24;n++){
   __AMELYNE_QA_SET_LEVEL__(n)
   const start=platforms[0],end=boss?start:platforms.at(-1)
   verify(start.y===328&&end.y===start.y&&player.y===start.y-34,'spawn')
   if(!boss){
    verify(portal.y===end.y-48,'portal')
    for(const [a,b] of [[start,platforms[1]],[platforms.at(-2),end]]){
     const gap=b.x-a.x-a.w
     // a canyon belongs to the mushroom in front of it
     if(!springs.some(q=>platforms[q.on].x===a.x))margin=Math.min(margin,jumpReach(upgrades.jumps,a.y-b.y)-gap)
    }
   }
   for(const x of [100,550,end.x+200]){
    player.x=x;camera=Math.max(0,x-W*.38);render();frames++
   }
  }
  verify(margin>0,'boost required')
  return {touch:TOUCH,frames,margin}
 },'qa',undefined,null,{context:mobile?{viewport:{width:844,height:390},hasTouch:true,isMobile:true}:{}})
}
;(async()=>{for(const mobile of [true,false])console.log(await check(mobile))})()
