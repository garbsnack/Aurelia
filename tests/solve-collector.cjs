// Collector route builder: all 18 shards and all ten eggs, six checkpoints and eight hearts. Run after tests/solve.cjs.
const run=require('./game.cjs'),fs=require('node:fs')
const boss=fs.readFileSync('tests/collector.txt','utf8').trim().split('\n').at(-1)
run(({done_})=>{
 sound=false;prefs.nonstop=false
 const nothing=()=>{}
 sfx=monsterSound=addBurst=ring=stars=dust=updateHud=burstPlate=eggToast=eggFinale=nothing
 // the steps up to a high prize must be left alive
 const hold=()=>[egg,flag&&!flag.got&&flag].some(o=>o&&enemies.some(e=>e.step&&e.canStomp&&!e.dead&&Math.abs(e.x-o.x)<320))
 const prizes=()=>[egg,flag&&!flag.got&&flag,heart&&!heart.got&&heart].filter(Boolean)
 const advance=nextLevel,out={rows:[],log:[]}
 const copy=()=>({ground:platforms.map(p=>[p.y,p.ct]),player:{...player,safe:{...player.safe},trail:[]},enemies:enemies.map(e=>({...e})),got:gems.map(g=>g.got),bolts:bolts.map(b=>({...b})),eshots:eshots.map(q=>({...q})),camera,worldTime,shards,score,lives,dashReady,egg,flag:flag&&flag.got,heart:heart&&heart.got,eggs:new Set(eggs),hearts:new Set(hearts),checkpoint,warned:portal.warned,pt:portal.t})
 const paste=s=>{platforms.forEach((p,i)=>{if(s.ground[i])[p.y,p.ct]=s.ground[i]});player={...s.player,safe:{...s.player.safe},trail:[]};enemies=s.enemies.map(e=>({...e}));gems.forEach((g,i)=>g.got=s.got[i]);bolts=s.bolts.map(b=>({...b}));eshots=s.eshots.map(q=>({...q}));camera=s.camera;worldTime=s.worldTime;shards=s.shards;score=s.score;lives=s.lives;dashReady=s.dashReady;egg=s.egg;if(flag)flag.got=s.flag;if(heart)heart.got=s.heart;eggs=new Set(s.eggs);hearts=new Set(s.hearts);checkpoint=s.checkpoint;portal.warned=s.warned;portal.t=s.pt;particles=[]}
 const key=a=>{const d=a/3|0;kb.r=d===0;kb.l=d===2;if(a%3===1)jump();if(a%3===2)dash()}
 function beam(stride,width){
  nextLevel=nothing
  const start=copy(),need=prizes().length,i=level
  let nodes=[{s:start,path:''}],best=-1,since=0
  for(let depth=0;depth<900;depth++){
   const next=new Map()
   for(const n of nodes)for(let a=0;a<9;a++){
    const p0=n.s.player
    if(a%3===2&&(!upgrades.dash||!n.s.dashReady))continue
    if(a%3===1&&p0.jumps>=upgrades.jumps)continue
    paste(n.s);key(a)
    let done=false
    for(let j=0;j<stride;j++){
     if(kb.l&&player.x<=60){lives=0;break}
     if(shards>=18&&!prizes().length&&player.x>=portal.x-25){done=true;break}
     if(player.x>=portal.x-60&&(shards<18||prizes().length))break
     kb.fire=(level!==0||player.chain!==2)&&!hold();worldTime+=STEP;update(STEP);particles.length=0
     if(!active||lives<=0)break
    }
    const path=n.path+a
    if(done)return{path,s:copy()}
    if(!active||lives<=0)continue
    const p=player,targets=gems.filter(g=>!g.got);targets.push(...prizes());targets.sort((u,v)=>u.x-v.x)
    // a prize with a stepping stone is entered from a bounce on it
    const o=targets[0],guard=o&&o.y<0&&prizes().includes(o)&&enemies.find(e=>e.step&&e.canStomp&&!e.dead&&Math.abs(e.x-o.x)<320)
    const reach=q=>Math.hypot(q.x-p.x,(q.y-p.y)*1.3)
    // over a mushroom the way up starts with the mushroom
    const pad=o&&o.y<60&&!guard&&springs.find(q=>Math.abs(q.x-o.x)<330&&p.y>120&&!(p.vy<-.3&&p.sprung))
    // a carried egg only counts on solid ground, so head for it
    const down=o&&o===egg&&p.carry&&Math.min(...platforms.map(q=>Math.hypot(Math.max(q.x-p.x,0,p.x-q.x-q.w),Math.max(0,p.y-(q.y-34))*1.5)))
    const far=o===egg&&p.carry?down-3000:guard?reach({x:guard.x,y:guard.y-70})+200:pad?reach({x:pad.x,y:pad.y-50})+300:!o?reach({x:portal.x,y:GATE_Y-30}):reach(o)
    const score=shards*3000+(need-prizes().length)*9000-far-(guard?900:0)-(start.lives-lives)*2500-(p.dying>0?4000:0)+(p.jumps<upgrades.jumps?20:0)
    const k=[p.x/14|0,p.y/18|0,Math.round(p.vy*5),p.jumps,p.dash>0?1:0,dashReady?1:0,shards,prizes().length,lives,guard?1:0,p.carry?1:0].join()
    const old=next.get(k)
    if(!old||old.score<score)next.set(k,{s:copy(),path,score})
   }
   if(!next.size)break
   nodes=[...next.values()].sort((a,b)=>b.score-a.score).slice(0,width)
   // give up early when the search stands still
   const got=nodes[0].s.shards+(nodes[0].s.egg?0:1)+(nodes[0].s.flag?1:0)+(nodes[0].s.heart?1:0)
   if(got>best){best=got;since=depth}else if(depth-since>150)break
  }
  paste(start);return null
 }
 startGame()
 for(let i=0;i<23;i++){
  if(level!==i)throw Error('out of step '+level)
  const entry=copy(),flag0=!!flag;let route,stride
  // a few neutral frames first shift the monsters' rhythm, which is cheaper than a much wider search
  // PART keeps the finished rows, so a new run continues from the level that failed
  const part=done_[i]
  if(part){const [st,p]=part.split(' ');for(const a of p){key(+a);for(let j=0;j<+st&&level===i;j++){kb.fire=(level!==0||player.chain!==2)&&!hold();runTime+=STEP;worldTime+=STEP;update(STEP)}}
   if(level===i)throw Error('saved row no longer finishes level '+(i+1));if(!active)$('#upgradeGo')?.click();out.rows.push(part);continue}
  for(const [st,w,wait] of[[10,60,0],[10,60,40],[10,120,90],[8,120,0],[12,150,150],[10,250,0],[10,250,60],[8,600,30],[12,900,0]]){
   paste(entry);kb.r=kb.l=false;let pre=0
   for(;pre<Math.round(wait/st);pre++)for(let j=0;j<st;j++){kb.fire=true;worldTime+=STEP;update(STEP)}
   route=beam(stride=st,w);if(!route)continue;route.path='3'.repeat(pre)+route.path
   paste(entry);nextLevel=nothing;const was=runTime;for(const a of route.path){key(+a);for(let j=0;j<st;j++){kb.fire=(level!==0||player.chain!==2)&&!hold();worldTime+=STEP;update(STEP)}}
   let through=false;for(let j=0;j<600&&!through;j++){if(j%st===0){kb.r=true;kb.l=false}kb.fire=(level!==0||player.chain!==2)&&!hold();worldTime+=STEP;update(STEP);through=shards>=18&&player.x>=portal.x-25&&lives>0}
   runTime=was;if(through)break;console.log('replay differs, level '+(i+1)+' stride '+st+' lives '+lives+' x '+(player.x|0)+' shards '+shards);route=null
  }
  if(!route){out.log.push('FAILED level '+(i+1));break}
  paste(entry);nextLevel=advance
  let played=''
  for(const a of route.path){played+=a;key(+a);for(let j=0;j<stride&&level===i;j++){kb.fire=(level!==0||player.chain!==2)&&!hold();runTime+=STEP;worldTime+=STEP;update(STEP)}}
  for(let j=0;j<600&&level===i;j++){if(j%stride===0){played+='0';kb.r=true;kb.l=false}kb.fire=(level!==0||player.chain!==2)&&!hold();runTime+=STEP;worldTime+=STEP;update(STEP)}
  if(level===i){out.log.push('STUCK level '+(i+1));break}
  if(!active)$('#upgradeGo')?.click()
  out.rows.push(stride+' '+played);out.log.push('L'+(i+1)+' ok lives '+lives+' eggs '+eggs.size+(flag0?' checkpoint':''))
  console.log(out.log.at(-1))
 }
 return out
},'qa',undefined,{done_:process.env.PART&&fs.existsSync(process.env.PART)?fs.readFileSync(process.env.PART,'utf8').trim().split('\n'):[]}).then(o=>{console.log(o.log.at(-1));if(process.env.PART)fs.writeFileSync(process.env.PART,o.rows.join('\n')+'\n');if(o.rows.length!==23)process.exit(1);fs.writeFileSync('tests/collector.txt',[...o.rows,boss].join('\n')+'\n')})
