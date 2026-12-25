// Run from the repository root. Each row gives the stride in physics ticks,
// then input codes. Direction = floor(code/3) (right, neutral, left).
// Remainder 0/1/2 = coast/jump/dash. Fire whenever ready.
const run=require('./game.cjs')
const file=process.argv.slice(2).find(a=>a.endsWith('.txt'))||'tests/fast.txt'
const rows=require('node:fs').readFileSync(file,'utf8').trim().split('\n')
const mobile=process.argv.slice(2).find(a=>/^\d+x\d+$/.test(a))
let context={}
if(mobile){
 const [width,height]=mobile.split('x').map(Number)
 context={viewport:{width,height},isMobile:true,hasTouch:true}
 const route=require('./mobile-boss.json')[mobile]
 if(!route||file.includes('collector'))throw Error('Unsupported mobile route')
 rows[23]='16 '+route
}
run(({rows,nonstop,fast})=>{
 prefs.nonstop=nonstop
 sound=false
 startGame()
 const assert=(ok,msg)=>{if(!ok)throw Error(msg+' level '+(level+1)+' x '+player.x+' shards '+shards+' lives '+lives)}
 const hold=()=>[egg&&!egg.shell&&egg,flag&&!flag.got&&flag].some(o=>o&&o.y<0&&enemies.some(e=>e.flying&&!e.dead&&Math.abs(e.x-o.x)<320))
 let flags=0;const had=new Set()
 let warm=0,peak=0,damage=0,stalls=0,drops=0,ticks=0,count=0,popups=0,atBoss=0
 const visited=new Set(),phases=new Set()
 for(const row of rows){
  const [stride,actions]=row.split(' '),i=level
  if(!visited.has(i)){
   visited.add(i)
   count+=gems.length
  }
  if(boss)atBoss=ticks
  for(const a of actions){
   if(fast&&!boss)assert(a<3,'Released right')
   kb.r=a<3;kb.l=a>=6
   if(a%3===1)jump()
   if(a%3===2)dash()
   for(let j=0;j<stride&&level===i;j++){
    // Release fire at two links to leave a stomper alive on level one.
    kb.fire=(level!==0||player.chain!==2)&&(fast||!hold())
    const oldX=player.x,oldLives=lives,oldChain=player.chain
    if(!boss&&oldChain===(upgrades.chain?5:3))peak++
    if(!peak)warm=ticks
    ticks++;runTime+=STEP;worldTime+=STEP;update(STEP)
    if(flag?.got&&!had.has(level)&&checkpoint?.level===level){had.add(level);flags++}
    if(!boss){
     if(lives<oldLives)damage++
     if(level===i&&player.x<=oldX)stalls++
     if(player.chain<oldChain)drops++
    }else phases.add(boss.s)
    assert(lives>0,'Game over')
   }
  }
  assert(level!==i||boss?.s==='die','Incomplete row')
  if(!active){
   assert($('#upgradeGo'),'Missing upgrade')
   popups++
   $('#upgradeGo').click()
  }
  console.log(i+1,'->',level+1,lives,eggs.size)
 }
 kb.fire=kb.l=kb.r=false
 for(let j=0;j<550&&active;j++){worldTime+=STEP;update(STEP);ticks++}
 assert(!active&&$('.panel.deluxe')&&boss.rn===2,'No victory')
 assert(count===414&&popups===(nonstop?0:7)&&visited.size===24,'Inventory')
 if(!fast)assert(eggs.size===10&&flags===6,'Eggs and checkpoints '+eggs.size+' '+flags)
 // the straight run must never brush past a prize
 if(fast)assert(!eggs.size&&!flags,'prize on the speedrun line')
 if(fast)assert(!stalls&&!damage&&!drops&&peak/(atBoss-warm)>.98,'speed regression')
 return {damage,stalls,drops,peak:peak/(atBoss-warm),count,popups,eggs:eggs.size,flags,lives,atBoss:atBoss/120,total:ticks/120,phases:[...phases]}
},'qa',undefined,{rows,nonstop:process.argv.includes('--nonstop'),fast:!file.includes('collector')},{context}).then(console.log)
