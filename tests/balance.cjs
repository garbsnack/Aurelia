// Difficulty meter. A player that looks ahead 1.5 s but presses with human timing error plays every level many times.
// Prints damage (hits and falls) per level; lives never run out here. SEEDS=12 SIGMA=60 LEVELS=1-23 node tests/balance.cjs
const run=require('./game.cjs')
const [from,to]=(process.env.LEVELS||'1-23').split('-').map(Number)
run(({from,to,seeds,sigma,every})=>{
 sound=false;prefs.nonstop=true
 const nothing=()=>{}
 sfx=monsterSound=addBurst=ring=stars=dust=updateHud=burstPlate=lifeLost=levelTag=nothing
 nextLevel=travel=nothing
 const copy=()=>({ground:platforms.map(p=>[p.y,p.ct]),player:{...player,safe:{...player.safe},trail:[]},enemies:enemies.map(e=>({...e})),got:gems.map(g=>g.got),shards,bolts:bolts.map(b=>({...b})),eshots:eshots.map(q=>({...q})),camera,worldTime,lives,dashReady,pt:portal.t,clean,untouched,flawless})
 const paste=s=>{platforms.forEach((p,i)=>{[p.y,p.ct]=s.ground[i]});gems.forEach((g,i)=>g.got=s.got[i]);shards=s.shards;player={...s.player,safe:{...s.player.safe},trail:[]};enemies=s.enemies.map(e=>({...e}));bolts=s.bolts.map(b=>({...b}));eshots=s.eshots.map(q=>({...q}));camera=s.camera;worldTime=s.worldTime;lives=s.lives;dashReady=s.dashReady;portal.t=s.pt;particles=[];({clean,untouched,flawless}=s)}
 // one tick of a plan: move -1/0/1 from tick 'at', jumps at given ticks (or at apex), dash at a tick
 const tick=(plan,t,mem)=>{
  const move=t<plan.until?plan.move:1
  kb.r=move>0;kb.l=move<0;if((level!==0||player.chain!==2
  if(t===plan.jump){jump())&&player.spell<=0)cast();mem.jumped=1}
  else if(plan.again&&mem.jumped&&mem.jumped<=plan.again&&player.vy>.12&&!player.ground){jump();mem.jumped++}
  if(t===plan.dash)dash()
  worldTime+=STEP;update(STEP);particles.length=0}
 const PLANS=[]
 for(const jumpAt of[null,0,12,28])for(const again of jumpAt===null?[0]:[0,1,2])PLANS.push({move:1,until:0,jump:jumpAt,again,dash:null})
 PLANS.push({move:0,until:40,jump:null,again:0,dash:null},{move:0,until:100,jump:null,again:0,dash:null},{move:-1,until:36,jump:null,again:0,dash:null},{move:1,until:0,jump:null,again:0,dash:0},{move:1,until:0,jump:0,again:0,dash:30},{move:1,until:0,jump:0,again:2,dash:45},{move:0,until:40,jump:0,again:2,dash:null})
 const solid=x=>platforms.some(q=>x>q.x-14&&x<q.x+q.w+14&&q.y>player.y)
 const edge=a=>player.ground?!solid(player.x+a):player.vy>.25&&player.jumps<upgrades.jumps&&!solid(player.x+60)
 const HORIZON=190,EVERY=every,out=[]
 const forecast=(s,plan)=>{paste(s);const mem={},l=lives;let hit=HORIZON
  // after the first choice the forecast assumes the player keeps jumping off edges
  for(let t=0;t<HORIZON;t++){
   if(t>Math.max(EVERY,(plan.jump??0)+20,plan.until)&&edge(10))jump()
   tick(plan,t,mem);if(lives<l||player.dying>0){hit=t;break}if(player.x>=portal.x-25)return 1e6-t}
  const p=player;return(hit<HORIZON?-1e5+hit*200:0)+(shards-s.shards)*90+p.chain*150+p.boost*.03+p.x+(p.ground?40:p.y<430?0:-300)-(plan.jump!==null?6:0)-(plan.dash!==null?25:0)-(plan.move<1?15:0)}
 startGame()
 for(let i=from-1;i<to;i++){
  const hits=[],where={},fulls=[],got=[];let timeouts=0
  for(let seed=0;seed<seeds;seed++){
   const r=rng(seed*7919+i*131+7),err=()=>{const a=Math.sqrt(-2*Math.log(r()||1e-9))*Math.cos(6.283*r());return Math.round(a*sigma/STEP)}
   level=i;upgrades=gearFor(i);lives=1000;eggs=new Set();hearts=new Set();checkpoint=null;homeLevel=-1;for(const k in prog)delete prog[k];initLevel();shards=0;active=true;paused=false;
   if(i){player.chain=upgrades.chain?5:3;player.stomped=true;player.boost=upgrades.chain?CHAIN_MS_UP:CHAIN_MS}
   let full=0,ticks=0
   let t=0,due=null
   while(player.x<portal.x-25&&t<6000){
    const now=copy();let best=null,score=-1e18
    for(const plan of PLANS){
     if(plan.dash!==null&&(!upgrades.dash||!dashReady))continue
     if(plan.jump===0&&player.jumps>=upgrades.jumps)continue
     // a person aims for the middle of the window: the choice is judged together with an early and a late press
     let v=forecast(now,plan)
     if(plan.jump!==null||plan.dash!==null){const off=k=>({...plan,jump:plan.jump===null?null:Math.max(0,plan.jump+k),dash:plan.dash===null?null:Math.max(0,plan.dash+k)});v=(v+forecast(now,off(-10))+forecast(now,off(10)))/3}
     if(v>score){score=v;best=plan}}
    paste(now)
    const real={...best,jump:best.jump===null?null:Math.max(0,best.jump+err()),dash:best.dash===null?null:Math.max(0,best.dash+err())},mem={}
    let k=0
    // a press that is due soon is made before the player looks again
    const span=Math.max(EVERY,real.jump!==null&&real.jump<30?real.jump+1:0)
    for(;k<span&&player.x<portal.x-25;k++,t++){const l=lives
     // the reflex at an edge is pressed for real too, with the same human timing error
     if(k>Math.max((real.jump??0)+20,real.until)&&due===null&&edge(32))due=t+Math.max(0,9+err())
     if(due!==null&&t>=due){if(edge(60)||!player.ground)jump();due=null}
     tick(real,k,mem);ticks++;if(player.chain===(upgrades.chain?5:3))full++;if(lives<l){const q=platforms.reduce((n,f,k)=>f.x<=player.x?k:n,0),key="p"+q+(player.dying>0?"fall":"hit");where[key]=(where[key]||0)+1}}
    while(player.dying>0){worldTime+=STEP;update(STEP)}
   }
   if(t>=6000)timeouts++
   hits.push(1000-lives);fulls.push(full/ticks);got.push(shards)
  }
  hits.sort((a,b)=>a-b)
  const mean=hits.reduce((a,c)=>a+c,0)/seeds,top=Object.entries(where).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([x,n])=>x+":"+n).join(' ')
  out.push({level:i+1,capped:+(hits.reduce((a,c)=>a+Math.min(8,c),0)/seeds).toFixed(2),mean:+mean.toFixed(2),median:hits[seeds>>1],max:hits.at(-1),full:Math.round(100*fulls.reduce((a,c)=>a+c,0)/seeds),shards:+(got.reduce((a,c)=>a+c,0)/seeds).toFixed(1),clean:hits.filter(h=>!h).length,timeouts,top})
  console.log(JSON.stringify(out.at(-1)))
 }
 return out.length
},'qa',process.env.FILE||'development.html',{from,to,seeds:+process.env.SEEDS||10,sigma:+(process.env.SIGMA??90),every:+process.env.EVERY||26}).then(()=>{})
