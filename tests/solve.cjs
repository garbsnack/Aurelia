// Route and shard builder. Run after changing PLATFORMS or MONSTERS: node tests/solve.cjs [seed]
// Level by level it finds a nonstop route with a beam search over the real physics, lays the 18 shards
// spread out along that route, never closer than 110 px sideways, and writes SHARD_TABLE and tests/fast.txt.
const run=require('./game.cjs'),fs=require('node:fs')
const boss=fs.readFileSync('tests/fast.txt','utf8').trim().split('\n').at(-1)
run(({seed,first})=>{
 sound=false;prefs.nonstop=true
 const nothing=()=>{}
 sfx=monsterSound=addBurst=ring=stars=dust=updateHud=burstPlate=nothing
 const SPACING=110,STRIDE=5,out={table:[],rows:[],log:[]},advance=nextLevel
 nextLevel=nothing
 const copy=()=>({ground:platforms.map(p=>[p.y,p.ct]),player:{...player,safe:{...player.safe},trail:[]},enemies:enemies.map(e=>({...e})),got:gems.map(g=>g.got),bolts:bolts.map(b=>({...b})),eshots:eshots.map(q=>({...q})),camera,worldTime,shards,score,lives,dashReady,egg,flag:flag&&flag.got,heart:heart&&heart.got,eggs:new Set(eggs),hearts:new Set(hearts),checkpoint,warned:portal.warned,pt:portal.t})
 const paste=s=>{platforms.forEach((p,i)=>{if(s.ground[i])[p.y,p.ct]=s.ground[i]});player={...s.player,safe:{...s.player.safe},trail:[]};enemies=s.enemies.map(e=>({...e}));gems.forEach((g,i)=>g.got=s.got[i]);bolts=s.bolts.map(b=>({...b}));eshots=s.eshots.map(q=>({...q}));camera=s.camera;worldTime=s.worldTime;shards=s.shards;score=s.score;lives=s.lives;dashReady=s.dashReady;egg=s.egg;if(flag)flag.got=s.flag;if(heart)heart.got=s.heart;eggs=new Set(s.eggs);hearts=new Set(s.hearts);checkpoint=s.checkpoint;portal.warned=s.warned;portal.t=s.pt;particles=[]}
 // one decision: returns false when the run is spoiled
 const why=(t)=>{stat_why=t;return false}
 let stat_why=''
 const step=(a,stat)=>{kb.r=true;kb.l=false;if(a===1)jump();if(a===2)dash()
  for(let j=0;j<STRIDE;j++){
   if(player.x>=portal.x-25){stat.done=true;return true}
   if((level!==0||player.chain!==2
   const x=player.x,l=lives,c=player.chain
   worldTime+=STEP)&&player.spell<=0)cast();update(STEP);particles.length=0
   if(lives<l||player.dying>0)return why('hurt '+player.x)
   if(player.x<=x)return why('stall '+x+' '+player.x+' '+active+paused)
   if(player.chain<c){stat.drops++;stat.at=Math.round(player.x)+' ch'+c}
   if(player.chain===(upgrades.chain?5:3))stat.peak++
  }
  return true}
 function beam(width,strict,bonus){
  let nodes=[{s:copy(),path:'',drops:0,peak:0,score:0}]
  for(let depth=0;depth<1400;depth++){
   const next=new Map()
   for(const n of nodes)for(const a of[0,1,2]){
    if(a===2&&(!upgrades.dash||!n.s.dashReady))continue
    if(a===1&&n.s.player.jumps>=upgrades.jumps)continue
    paste(n.s);const stat={drops:n.drops,peak:n.peak,done:false}
    if(!step(a,stat)||(strict&&stat.drops))continue
    const path=n.path+a
    if(stat.done)return{path,drops:stat.drops,peak:stat.peak,s:copy()}
    const p=player,score=p.x*1.5+(p.sprung||0)*600+stat.peak*3+p.chain*200+p.boost*.04-stat.drops*3000+bonus()-(a?3:0)-enemies.filter(e=>!e.dead&&e.x>p.x-40&&e.x<p.x+260).length*6
    const key=[p.x/14|0,p.y/18|0,Math.round(p.vy*5),p.jumps,p.chain,p.dash>0?1:0,dashReady?1:0,shards].join()
    const old=next.get(key)
    if(!old||old.score<score)next.set(key,{s:copy(),path,drops:stat.drops,peak:stat.peak,score})
   }
   if(!next.size)return null
   nodes=[...next.values()].sort((a,b)=>b.score-a.score).slice(0,width)
  }
  return null
 }
 // shape of each level: where the 18 shards want to be
 function targets(r){const list=[{x:200,y:GATE_Y-34,kind:'row'}];let last=''
  for(let i=0;i<platforms.length-1;i++){
   const a=platforms[i],b=platforms[i+1],gx=(a.x+a.w+b.x)/2,hi=Math.min(a.y,b.y),lo=Math.max(a.y,b.y)
   const kinds=['arc','high','low',...(level>0?['dip','dip']:[])].filter(k=>k!==last)
   const canyon=springs.some(q=>q.on===i)&&b.x-a.x-a.w>500,kind=canyon?'high':kinds[r()*kinds.length|0];last=kind
   list.push({x:gx,y:kind==='arc'?hi-105:kind==='high'?hi-(upgrades.jumps>1?215:150):kind==='dip'?Math.min(480,lo+40):hi-55,kind})
   if(i){const m=enemies.find(e=>!e.flying&&e.canStomp&&e.x>a.x&&e.x<a.x+a.w)
    list.push(m&&r()<.5?{x:m.x+30,y:m.y-95,kind:'stomp'}:{x:a.x+a.w*(.25+r()*.5),y:a.y-36,kind:'row'})}
  }
  return list.filter(t=>t.x<platforms.at(-1).x-20)
 }
 function trace(path,state){paste(state);const pts=[],stat={drops:0,peak:0,done:false}
  for(const a of path){
   kb.r=true;if(a==='1')jump();if(a==='2')dash()
   for(let j=0;j<STRIDE&&player.x<portal.x-25;j++){if((level!==0||player.chain!==2)&&player.spell<=0)cast();worldTime+=STEP;update(STEP);particles.length=0;pts.push([player.x,player.y])}
  }
  return pts}
 function choose(pts,aim,r){
  const limit=platforms.at(-1).x-10,avoid=[heart].filter(Boolean),hidden=[flag,egg].filter(Boolean)
  const over=x=>platforms.find(p=>x>p.x-16&&x<p.x+p.w+16)
  // clear of every monster's beat, of springs and geysers, and either at running height or a real jump up
  const tidy=([x,y])=>enemies.every(e=>{const up=e.lift==='leap'?LEAP.height:e.lift?SWOOP:0,down=e.lift==='swoop'?SWOOP:0;return Math.hypot(Math.max(0,Math.abs(e.baseX-x)-e.range),Math.max(0,e.baseY-up-y,y-e.baseY-down))>62})&&springs.every(s=>Math.hypot(s.x-x,s.y-20-y)>62)&&geysers.every(g=>Math.abs(g.x-x)>58)
   &&(p=>!p||y>p.y+60||y<(p.kind==='drift'?p.y0-150:(p.y0??p.y)-104)||!p.kind&&y>p.y-46)(over(x))
  const flyers=flag?enemies.filter(e=>e.flying&&Math.abs(e.x-flag.x)<200):[]
  const ok=([x,y],chosen)=>tidy([x,y])&&x>190&&x<limit&&y<520&&y>-130&&avoid.every(o=>Math.hypot(o.x-x,o.y-y)>100)&&flyers.every(o=>Math.hypot(o.x-x,o.y-y)>90)&&chosen.every(c=>Math.abs(c[0]-x)>=SPACING)&&hidden.every(o=>Math.hypot(o.x-x,o.y-y)>150)
  const near=t=>{let best=-1,d=1e9;pts.forEach((p,i)=>{const q=Math.hypot(p[0]-t.x,p[1]-t.y);if(q<d){d=q;best=i}});return{i:best,d}}
  
  const hits=aim.map(t=>({...near(t),kind:t.kind})).filter(h=>h.d<60&&h.i>=0).sort((a,b)=>a.i-b.i)
  const chosen=[]
  // the first shard keeps the speed carried in from the level before
  if(level){const first=pts.find(p=>p[0]>=200);if(first&&ok(first,chosen))chosen.push(first)}
  // the widest even spacing that still fits 18 shards into the allowed stretches of the route
  const start=chosen.length?chosen[0]:null,row=S=>{const out=start?[start]:[];let last=start?start[0]:300-S
   for(const p of pts){if(out.length===18)break;if(p[0]-last>=S&&ok(p,[])){out.push(p);last=p[0]}}
   return out}
  let S=SPACING,best=[];for(let q=S;q<460;q+=2){const o=row(q);if(o.length<18)break;S=q;best=o}
  if(!best.length)return[]
  // then nudge each one towards the designed spots, as far as its neighbours allow
  for(let k=start?1:0;k<18;k++){
   const lo=(best[k-1]?.[0]??190)+S*.72,hi=k<17?best[k+1][0]-S*.72:limit
   const spots=hits.filter(h=>h.kind!=='row').map(h=>pts[h.i]).filter(p=>p[0]>lo&&p[0]<hi&&p[0]-(best[k-1]?.[0]??0)>=SPACING&&(k===17||best[k+1][0]-p[0]>=SPACING)&&ok(p,[]))
   if(spots.length)best[k]=spots[r()*spots.length|0]
  }
  chosen.splice(0,chosen.length,...best)
  return chosen.slice(0,18).map(([x,y])=>[Math.round(x),Math.round(y)]).sort((a,b)=>a[0]-b[0])
 }
 startGame()
 for(let i=0;i<23;i++){
  if(level!==i)throw Error('out of step '+level+' '+i)
  SHARD_TABLE[i]=[]
  const keep={chain:player.chain,boost:player.boost,stomped:player.stomped,vx:player.vx};initLevel();Object.assign(player,keep)
  const entry=copy();let found=null,used=0
  for(let t=0;t<14&&!found;t++){
   used=t;SHARD_TABLE[i]=[];paste(entry);initLevel();Object.assign(player,keep);const r=rng(seed*977+i*131+t*17+5)
   gems=targets(r).map(o=>({x:o.x,y:o.y,got:false,phase:0,kind:0,aim:o}));const aim=gems.map(g=>g.aim)
   paste({...entry,got:gems.map(()=>false),shards:0})
   const route=beam([90,90,220,220,500,500,900,900,220,220,220,500,500,500][t],t<8,()=>shards*[130,60,130,300,130,300,130,60][t%8])
   if(!route){out.log.push('L'+(i+1)+' try '+t+' no route');continue}
   const targetGems=gems
   const pts=trace(route.path,{...entry,got:gems.map(()=>false),shards:0})
   for(let c=0;c<6&&!found;c++){
    SHARD_TABLE[i]=[];paste(entry);initLevel();Object.assign(player,keep);const list=choose(pts,aim,rng(seed*31+i*7+t*101+c))
    if(list.length<18){out.log.push('n '+list.length+' pts '+pts.length+' path '+route.path.length+' drops '+route.drops);continue}
    // verify on the level exactly as the game will build it
    SHARD_TABLE[i]=list.flat();paste(entry);initLevel();Object.assign(player,keep);
    const stat={drops:0,peak:0,done:false};let good=true
    for(const a of route.path){if(!step(+a,stat)){good=false;break}}
    if(!(good&&shards===18&&stat.drops<=(t<8?0:1)))out.log.push('g '+good+' sh '+shards+' d '+stat.drops+' rd '+route.drops+' x '+Math.round(player.x)+'/'+portal.x+' '+stat_why);else found={list,path:route.path,at:stat.at,entry:entry.player.chain+'/'+Math.round(entry.player.boost),drops:stat.drops,peak:stat.peak/(route.path.length*STRIDE),lives}
   }
   if(!found)out.log.push('L'+(i+1)+' try '+t+' shards/chain')
  }
  if(!found){out.log.push('FAILED level '+(i+1));break}
  out.table.push(found.list.flat());out.rows.push('5 '+found.path)
  out.log.push('L'+(i+1)+' ok try '+used+' drops '+found.drops+' peak '+found.peak.toFixed(2)+(found.drops?' drop@'+found.at+' of '+Math.round(portal.x)+' entry '+found.entry:''))
  // play it for real and walk through the gate
  SHARD_TABLE[i]=found.list.flat();paste(entry);initLevel();Object.assign(player,keep)
  nextLevel=advance
  for(const a of found.path){kb.r=true;if(a==='1')jump();if(a==='2')dash()
   for(let j=0;j<STRIDE&&level===i;j++){if((level!==0||player.chain!==2)&&player.spell<=0)cast();runTime+=STEP;worldTime+=STEP;update(STEP)}}
  for(let j=0;j<400&&level===i;j++){kb.r=true;if((true)&&player.spell<=0)cast();worldTime+=STEP;update(STEP);out.rows[i]+=j%5?'':'0'}
  if(!active){$('#upgradeGo')?.click()}
  nextLevel=nothing
  console.log(out.log.at(-1)+' '+(Date.now()%1000000))
 }
 return out
},'qa',undefined,{seed:+process.argv[2]||1}).then(o=>{
 console.log(o.log.filter(l=>!/ ok /.test(l)).join('\n'))
 fs.writeFileSync('/tmp/solve.json',JSON.stringify(o))
 if(o.table.length!==23)process.exit(1)
 const file='development.html';let s=fs.readFileSync(file,'utf8')
 const a=s.indexOf('const SHARD_TABLE='),b=s.indexOf('function placeShards')
 s=s.slice(0,a)+'const SHARD_TABLE=[\n'+o.table.map(t=>'['+t.join(',')+']').join(',\n')+'\n];\n'+s.slice(b)
 fs.writeFileSync(file,s)
 fs.writeFileSync('tests/fast.txt',[...o.rows,boss].join('\n')+'\n')
})
