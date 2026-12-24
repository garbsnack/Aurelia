const run=require('./game.cjs')
async function main(){
 await run(()=>{
  sound=false
  $('#adminToggle').click()
  $('#adminLevel').value=23
  $('#admin [data-a=go]').click()
  if(!boss||!testRun||!assisted)throw Error('admin')
  $('#admin [data-a=prev]').click()
  if(level!==22)throw Error('prev')
  console.log('admin OK')
 },'admin')
 console.log(await run(()=>{
  const check=(v,m)=>{if(!v)throw Error(m+' level '+(level+1))}
  sound=false
  const go=window.__AMELYNE_QA_SET_LEVEL__
  go(1)
  check(assisted&&testRun&&$('#qaPanel'),'qa')
  const seq=(up,a)=>__AMELYNE_QA_CHAIN__(up,a).map(p=>p.chain).join('')
  check(seq(false,[3,3,1,1,2])==='11223'&&seq(true,[3,3,3,3,3,3])==='123455','speed')
  let previousHazards=0
  let total=0,shots=0,fixed=0,flags=0,hp=0
  for(let i=1;i<=23;i++){
   go(i)
   const allowed=i<5?[0]:i<9?[0,1]:i<12?[2,3]:i<17?[2,3,4]:i<21?[1,2,4]:[4,5]
   check(enemies.every(e=>allowed.includes(e.type)),'chapter')
   const hazards=enemies.filter(e=>!e.canStomp).length
   check(hazards>=previousHazards-1&&hazards<=previousHazards+(i>=22?3:2),"difficulty "+i)
   previousHazards=hazards
   let streak=0
   for(const e of enemies.slice().sort((a,b)=>a.baseX-b.baseX)){
    streak=e.canStomp?0:streak+1
    if(i<=20)check(streak<=(i<11?2:4),"hazard streak "+i)
   }
   if(i>=21)check(enemies.filter(e=>e.armored).length>=12,'late armor')
   check(gems.length===18&&gems.every(g=>g.x<platforms.at(-1).x&&portal.x-g.x>400),'gate clear')
   total+=enemies.length;flags+=+!!flag;hp+=+!!heart
   console.log(i,enemies.length,...[0,1,2,3,4,5].map(t=>enemies.filter(e=>e.type===t).length))
   for(const e of enemies){
    check(e.range>=0&&Number.isFinite(e.speed)&&e.canStomp===[0,2,5].includes(e.type),'patrol')
    if(e.type!==2)continue
    const saved=enemies
    enemies=[e];eshots=[]
    camera=Math.max(0,e.x-W/2)
    Object.assign(player,{x:e.x+160,y:e.y,inv:1000,vy:0})
    e.fs=0;update(STEP)
    check(eshots.some(q=>q.fire&&q.vx>0),'fire')
    shots++;fixed+=+!!e.fixed;enemies=saved
   }
  }
  for(const dir of [-1,1]){
   eggs.clear()
   for(const n of [23,2,18,4,21,6,12,8,15,10]){
    go(n)
    const shell=egg.shell
    Object.assign(player,{x:egg.x-dir*36,y:eggY(),face:dir,dash:STEP/2,inv:1000})
    player.lastX=player.x;player.lastY=player.y;player.dashFrame=false;
    if(shell)check(!touchesEgg(),"locked")
    update(STEP)
    if(!shell&&!eggs.has(level))throw Error('egg '+n)
    check(!egg&&eggs.has(n-1)&&player.dash<=0,'final dash')
   }
   check(eggs.size===10,'ten')
  }
  eggs.clear()
  for(const n of [2,4,6,8,10]){
   go(n)
   Object.assign(player,{x:egg.x,y:eggY()+28,vy:0})
   update(STEP)
   check(!egg&&eggs.has(n-1),'ordinary egg contact')
  }
  check(lives>10&&$('#lives').textContent.includes(String(lives)),'uncapped hearts')
  go(12)
  player.jumps=3;dash();jump()
  while(player.dash>0)update(STEP)
  check(player.jumps===1&&player.vy<0,'dash jump')
  kb.r=true;dispatchEvent(new Event('blur'));check(!keys.r,'blur')
  const safe={x:180,y:platforms[0].y-34}
  player.safe=safe;end(false);$('#revive').click()
  check(active&&lives===1&&player.x===safe.x&&assisted,'continue')
  go(24)
  const advance=()=>{for(let i=0;i<300&&boss.shield;i++)update(STEP)}
  for(let phase=1;phase<=3;phase++){
   advance();check(boss.ph===phase&&!boss.shield,'phase')
   bossBolt({x:boss.x,y:boss.y})
   check(player.chain===0,'boss speed')
   bossDamage(100)
  }
  for(const gate of [28,14]){
   check(boss.hits===gate&&boss.s==='rune','gate')
   render()
   for(const r of boss.runes){
    for(let i=0;i<100;i++)bossBolt({x:boss.x,y:boss.y,pierce:true})
    bossDamage(100)
    Object.assign(player,{x:boss.x,y:boss.y,dash:STEP*2,inv:500,bossDashHit:false})
    update(STEP)
    check(boss.hits===gate&&boss.shield,'spam')
    Object.assign(player,{x:r.x-8,y:r.y,face:1,dash:STEP/2})
    update(STEP);check(r.on,'rune')
   }
   check(!boss.shield&&boss.s==='rstun','break')
   bossDamage(100)
  }
  check(boss.s==='die','kill')
  retryBoss();check(!boss&&level===22,'retry')
  nextLevel();check(boss.ph===0&&!boss.rn&&boss.hits===20,'reset')
  const notes=[]
  tone=(...args)=>notes.push(args)
  sound=true;sfx('gem');sound=false
  check(notes.map(a=>a[0]).join()==='660,880,1100,1320,1760','V51')
  return {total,shots,fixed,flags,hp}
 }))
}
main()
