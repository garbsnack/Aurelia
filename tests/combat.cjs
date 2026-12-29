const run=require('./game.cjs')
run(()=>{
 sound=false
 const counts={patrol:0,stomp:0,hazard:0,armor:0,ghost:0,contact:0}
 const check=(v,m)=>{if(!v)throw Error(m+' level '+(level+1))}
 for(let i=1;i<=23;i++){
  __AMELYNE_QA_SET_LEVEL__(i)
  const roster=enemies
  const hero=player
  const fixture=e=>{
   enemies=[e];bolts=[];eshots=[];particles=[];worldTime=0;lives=3;e.y=monsterY(e)
   player={...hero,x:e.baseX,y:e.y,vy:0,inv:0,face:1,ground:false}
  }
  for(const src of roster){
   const e={...src}
   fixture(e)
   player.x=Math.max(100,e.x-180);player.inv=5000
   for(let j=0;j<20;j++){
    worldTime+=STEP;update(STEP)
    check(Number.isFinite(e.x)&&Math.abs(e.x-e.baseX)<=e.range+.01,'patrol')
   }
   counts.patrol++
   // Isolate contact from platform snapping and movement.
   const target={...src,range:0}
   const floor=platforms
   platforms=[]
   fixture(target)
   if(target.canStomp){
    player.y=target.y-64;player.vy=.5
    while(target.tier===3&&target.hp>1){const before=target.hp;update(STEP);check(!target.dead&&target.hp===before-1&&player.vy<0,'gold');fixture(target);player.y=target.y-64;player.vy=.5}
    update(STEP);check(target.dead&&player.vy<0,'stomp');counts.stomp++
   }else{
    update(STEP);check(!target.dead&&lives===2,'hazard');counts.hazard++
   }
   // full speed never kills on touch
   fixture(target);target.dead=false;player.y=target.y;player.stomped=true;player.chain=upgrades.chain?5:3;player.boost=3000
   update(STEP);check(!target.dead&&lives===2&&!player.chain,'speed contact');counts.contact++
   if(target.armored){
    fixture(target);player.x-=50;cast();update(STEP)
    check(!target.dead&&!bolts.length,'armor blocks')
    player.dash=STEP/2;update(STEP)
    if(target.fierce){check(!target.dead&&target.cracked&&dashReady&&lives===3,'mithril cracks');fixture(target);player.x-=30;player.dashNo=(player.dashNo||0)+1;player.dash=STEP/2;update(STEP)}
    check(target.dead,'dash');target.cracked=false;counts.armor++
   }
   if(src.type===5){
    const ghost={...src,pt:1}
    fixture(ghost);player.inv=5000;player.x-=130
    update(STEP);check(ghost.intang,'fade')
    if(ghost.fierce){player.face=-1;ghost.pt=1;for(let j=0;j<60;j++){player.y=ghost.y;player.vy=0;worldTime+=STEP;update(STEP)}}
    for(let j=0;j<300&&ghost.intang;j++){
     player.y=ghost.y;player.vy=0;worldTime+=STEP;update(STEP)
    }
    check(!ghost.intang&&Number.isFinite(ghost.x),'return')
    if(ghost.nb)check(eshots.length>0,'ghost shot')
    counts.ghost++
   }
   platforms=floor
  }
 }
 return counts
}).then(console.log)
