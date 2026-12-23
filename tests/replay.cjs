// Run from the repository root. Each row gives the stride in physics ticks,
// then input codes. Direction = floor(code/3) (right, neutral, left).
// Remainder 0/1/2 = coast/jump/dash. Fire whenever ready.
const run=require('./game.cjs')
const file=process.argv[2]||'tests/fast.txt'
const rows=require('node:fs').readFileSync(file,'utf8').trim().split('\n')
run(rows=>{
 sound=false
 startGame()
 const assert=(ok,msg)=>{if(!ok)throw Error(msg+' level '+(level+1)+' x '+player.x+' shards '+shards+' lives '+lives)}
 let ticks=0,deep=0,count=0,popups=0,atBoss=0
 const visited=new Set(),phases=new Set()
 for(const row of rows){
  const [stride,actions]=row.split(' '),i=level
  if(!visited.has(i)){
   visited.add(i)
   count+=gems.length
   deep+=gems.filter(g=>g.deep).length
  }
  if(boss)atBoss=ticks
  for(const a of actions){
   if(rows.length===24&&!boss)assert(a<3,'Released right')
   kb.r=a<3;kb.l=a>=6
   if(a%3===1)jump()
   if(a%3===2)dash()
   for(let j=0;j<stride&&level===i;j++){
    if(player.spell<=0)cast()
    ticks++;runTime+=STEP;worldTime+=STEP;update(STEP)
    if(boss)phases.add(boss.s)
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
 kb.l=kb.r=false
 for(let j=0;j<550&&active;j++){worldTime+=STEP;update(STEP);ticks++}
 assert(!active&&$('.panel.deluxe')&&boss.rn===2,'No victory')
 assert(count===414&&deep===37&&popups===7&&visited.size===24,'Inventory')
 if(rows.length>24)assert(eggs.size===10,'Eggs')
 return {count,deep,popups,eggs:eggs.size,lives,atBoss:atBoss/120,total:ticks/120,phases:[...phases]}
},'qa',undefined,rows).then(console.log)
