// The ground of each realm: drifting platforms carry, cracked ones drop and return, mushrooms launch, geysers burn.
const run=require('./game.cjs')
run(()=>{
 const check=(v,m)=>{if(!v)throw Error(m+' level '+(level+1))}
 sound=false
 const count={drift:0,crack:0,spring:0,geyser:0},go=__AMELYNE_QA_SET_LEVEL__
 const tick=n=>{for(let i=0;i<n;i++){worldTime+=STEP;update(STEP)}}
 const stand=i=>{const p=platforms[i];enemies=[];eshots=[];Object.assign(player,{x:p.x+p.w*.4,y:p.y-34,vx:0,vy:0,ground:true,on:i,inv:0,dash:0,dying:0,jumps:0});lives=9;tick(1)}
 for(let l=1;l<=23;l++){
  go(l)
  for(const s of springs)check(!platforms[s.on].kind,'one feature per platform')
  for(const [i,p] of [...platforms.entries()].filter(e=>e[1].kind)){
   go(l);stand(i);const q=platforms[i]
   check(player.ground,'stand')
   if(p.kind==='drift'){
    let lo=1e9,hi=-1e9
    for(let k=0;k<450;k++){tick(1);check(player.ground&&Math.abs(player.y-(q.y-34))<.01,'carried');lo=Math.min(lo,q.y);hi=Math.max(hi,q.y)}
    check(hi-lo>60,'range')
   }else{
    tick(80);check(player.ground&&q.y===q.y0,'holds for a runner')
    tick(120);check(q.y>q.y0+60,'drops')
    Object.assign(player,{x:platforms[0].x+200,y:platforms[0].y-34,vy:0,ground:true,on:0,dying:0})
    tick(330);check(q.y===q.y0&&!q.ct,'returns')
   }
   check(!player.safe||player.safe.x<q.x||player.safe.x>q.x+q.w,'never a safe spot')
   count[p.kind]++
  }
  go(l)
  for(const s of springs){stand(s.on);player.x=s.x;tick(2);check(player.vy<-1&&!player.ground&&player.jumps===0,'walking onto it launches too');stand(s.on);player.x=s.x-60;tick(5);check(player.ground,'beside it nothing happens')
   Object.assign(player,{y:platforms[s.on].y-90,vy:.1,ground:false,jumps:1,x:s.x});for(let k=0;k<40&&player.vy>=0;k++)tick(1);check(player.vy<-1&&!player.ground&&player.jumps===0,'launch keeps every jump');let top=player.y;for(let k=0;k<90;k++){tick(1);top=Math.min(top,player.y)}check(platforms[s.on].y-34-top>250||top<=30-VIEW_TOP,'height');count.spring++}
  go(l)
  for(const g of geysers){
   const at=t=>{enemies=[];worldTime=GEYSER.cycle*3-g.shift%GEYSER.cycle+t;Object.assign(player,{x:g.x,y:g.top+40,vx:0,vy:0,inv:0,dash:0,dying:0,ground:false});lives=9;update(STEP)}
   at(GEYSER.warn+100);check(lives===9,'warning is safe')
   at(GEYSER.burst+100);check(lives===8,'burst')
   at(GEYSER.burst+100);player.inv=0;player.dash=100;const l0=lives;player.x=g.x;update(STEP);check(lives===l0,'dash passes')
   count.geyser++
  }
  render()
 }
 return count
}).then(console.log)
