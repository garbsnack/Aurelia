// How hard each egg, checkpoint and heart is. A search plays towards every prize at full speed without ever turning, stopping or losing a link,
// and has to be back on solid ground afterwards. Eggs and checkpoints may not be taken like that. usage: node tests/prizes.cjs [width] [first level]
const run=require('./game.cjs')
run(({width,from})=>{
 sound=false;const nothing=()=>{},out=[],failed=[]
 sfx=monsterSound=addBurst=ring=stars=dust=updateHud=burstPlate=eggToast=eggFinale=nextLevel=nothing
 const copy=()=>({ground:platforms.map(p=>[p.y,p.ct]),player:{...player,safe:{...player.safe},trail:[]},enemies:enemies.map(e=>({...e})),got:gems.map(g=>g.got),bolts:bolts.map(b=>({...b})),eshots:eshots.map(q=>({...q})),camera,worldTime,shards,lives,dashReady,egg,flag:flag&&flag.got,heart:heart&&heart.got})
 const paste=s=>{platforms.forEach((p,i)=>{[p.y,p.ct]=s.ground[i]});player={...s.player,safe:{...s.player.safe},trail:[]};enemies=s.enemies.map(e=>({...e}));gems.forEach((g,i)=>g.got=s.got[i]);bolts=s.bolts.map(b=>({...b}));eshots=s.eshots.map(q=>({...q}));camera=s.camera;worldTime=s.worldTime;shards=s.shards;lives=s.lives;dashReady=s.dashReady;egg=s.egg;if(flag)flag.got=s.flag;if(heart)heart.got=s.heart;eggs.clear();hearts.clear();checkpoint=null;particles=[]}
 for(let l=from;l<=23;l++)for(const kind of ['egg','flag','heart']){
  eggs.clear();hearts.clear();checkpoint=null;__AMELYNE_QA_SET_LEVEL__(l)
  const o={egg,flag,heart}[kind];if(!o)continue
  const x=o.x,y=o.y,got=()=>kind==='egg'?!egg:o.got||heart?.got&&kind==='heart'
  const max=upgrades.chain?5:Math.min(3,l===1?1:3);Object.assign(player,{chain:max,stomped:max>2,boost:2400,vx:.48})
  let nodes=[{s:copy(),t:0}],hit=null
  for(let d=0;d<420&&!hit;d++){const next=new Map()
   for(const n of nodes)for(const a of [0,1,2]){
    if(a===2&&(!upgrades.dash||!n.s.dashReady))continue;if(a===1&&n.s.player.jumps>=upgrades.jumps)continue
    paste(n.s);kb.r=true;kb.l=false;if(a===1)jump();if(a===2)dash();const c=player.chain,L=lives;let bad=false
    for(let j=0;j<6;j++){kb.fire=!enemies.some(e=>e.step&&e.canStomp&&!e.dead&&Math.abs(e.x-x)<320);worldTime+=STEP;update(STEP);if(lives<L||player.dying>0||player.chain<c){bad=true;break}}
    if(bad||!got()&&player.x>x+40||player.x>portal.x-40)continue
    const t=got();if(t&&player.ground){hit=player.x;break}
    const held=kind==='egg'&&player.carry,near=held?Math.min(...platforms.map(q=>Math.hypot(Math.max(q.x-player.x,0,player.x-q.x-q.w),Math.max(0,player.y-(q.y-34))*1.5))):Math.hypot(x-player.x,(y-player.y)*(Math.abs(x-player.x)<420?1.4:.15)),v=(t||held?5000:0)-near+player.boost*.02-(t?0:(player.jumps||0)*4)
    const k=[player.x/12|0,player.y/14|0,Math.round(player.vy*6),player.jumps,dashReady?1:0,t?1:0,player.carry?1:0].join(),q=next.get(k)
    if(!q||q.v<v)next.set(k,{s:copy(),v})}
   if(hit||!next.size)break
   nodes=[...next.values()].sort((p,q)=>q.v-p.v).slice(0,width)}
  const line=l+' '+kind+(hit?' can be taken in full flight':' needs a turn, a stop or a lost link')
  out.push(line);if(hit&&kind!=='heart')failed.push(line)
 }
 return out.join('\n')+'\n'+failed.length+' of the eggs and checkpoints lie on a perfect run'
},'qa',undefined,{width:+process.argv[2]||90,from:+process.argv[3]||1}).then(console.log)
