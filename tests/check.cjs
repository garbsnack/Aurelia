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
  let total=0,shots=0,fixed=0,flags=0,hp=0
  for(let i=1;i<=23;i++){
   go(i)
   // purple and fire are stomped; frost and thorn have spikes
   const allowed=i<5?[0]:i<9?[0,1]:i<12?[2,3]:i<13?[2,3,4]:i<17?[2,3,4]:i<21?[0,1,3,4]:[4,5]
   const roster=enemies.filter(e=>!e.step)
   check(roster.every(e=>allowed.includes(e.type)),'chapter')
   if(i===1)check(!enemies.some(e=>e.flying),'no flyers on the first level')
   if(i<3)check(!roster.some(e=>e.fierce),'no upgraded monsters yet')
   if(i<13)check(!roster.some(e=>e.fierce&&e.type===2),'upgraded fire starts in the lava')
   if(i<=20){
    const stomp=roster.filter(e=>e.canStomp).length/roster.length
    check(i<5?stomp===1:i<17?stomp>=.35&&stomp<=.7:stomp>=.1,'mix '+stomp.toFixed(2))
   }
   if(i>16&&i<21)check(roster.every(e=>e.fierce||e.armored),'only upgraded monsters and armour in Dreamdrift')
   let streak=0
   for(const e of roster.slice().sort((a,b)=>a.baseX-b.baseX)){
    streak=e.canStomp?0:streak+1
    if(i<=16)check(streak<=4,"hazard streak "+i)
   }
   if(i>=21)check(enemies.filter(e=>e.armored).length>=4,'late armor')
   const xs=gems.map(g=>g.x).sort((a,b)=>a-b)
   check(xs.every((x,k)=>!k||x-xs[k-1]>=109),'shards in a clump')
   for(const g of gems)for(const e of enemies)check(Math.hypot(Math.max(0,Math.abs(g.x-e.baseX)-e.range),Math.max(0,e.baseY-(e.lift==='leap'?LEAP.height:e.lift?SWOOP:0)-g.y,g.y-e.baseY-(e.lift==='swoop'?SWOOP:0)))>52,'shard on a monster at '+g.x)
   // prizes lie free, and only their own guards are near them
   for(const o of [egg,flag].filter(Boolean)){
    check(platforms.every(p=>o.x+16<p.x||o.x-16>p.x+p.w||o.y+20<p.y-40||o.y-18>p.y+66),'prize in a platform '+o.x)
    check(enemies.every(e=>e.step||Math.abs(e.baseX-o.x)>90||Math.abs(e.baseY-o.y)>90),'stranger at a prize '+o.x)}
   if(heart)check(enemies.every(e=>Math.hypot(e.baseX-heart.x,e.baseY-heart.y)>60),'monster on a heart')
   for(const w of MONSTERS[i-1].split(' '))check(new Set(w.split('+')[0]).size===w.split('+')[0].length,'twins '+w)
   for(const o of [flag,heart,egg].filter(Boolean))check(geysers.every(g=>Math.abs(g.x-o.x)>60),'geyser on an extra')
   if(flag)check(!platforms.some(p=>p.kind&&Math.abs(p.x+p.w/2-flag.spawn.x)<2),'checkpoint on loose ground')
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
    check(player.carry&&egg&&!eggs.has(level),'carried until landing')
    player.ground=true;updateExtras()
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
   check(player.carry&&egg,'ordinary egg contact')
   if(n===2){const L=lives;lives--;lifeLost();Object.assign(player,{x:egg.x-300,lastX:egg.x-300});updateExtras();check(egg&&!player.carry&&!eggs.has(n-1),'a lost life sends the egg back');lives=L;Object.assign(player,{x:egg.x,y:eggY()+28,vy:0,lastX:egg.x,lastY:eggY()+28});updateExtras()}
   player.ground=true;updateExtras()
   check(!egg&&eggs.has(n-1),'egg counts on landing')
  }
  check(lives>10&&$('#lives').textContent.split('♥').length-1===lives&&$('#lives').textContent.split('\n').length===Math.ceil(lives/11),'every heart shown in rows of eleven')
  go(12)
  player.jumps=3;dash();jump()
  while(player.dash>0)update(STEP)
  check(player.jumps===1&&player.vy<0,'dash jump')
  // the dash never replaces the ground
  Object.assign(player,{y:120,vy:0,ground:false,x:platforms[1].x-60});enemies=[];const spent=dashReady
  for(let i=0;i<70;i++){player.y=120;player.vy=0;update(STEP)}
  check(!spent&&!dashReady,'no dash without ground');player.y=platforms[0].y-34;player.x=200;for(let i=0;i<8;i++)update(STEP);check(dashReady,'ground gives the dash back')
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
  nextLevel();check(boss.ph===0&&!boss.rn&&boss.hits===24,'reset')
  const notes=[]
  tone=(...args)=>notes.push(args)
  sound=true;sfx('gem');sound=false
  check(notes.map(a=>Math.round(a[0])).join()==='523,659,784,1047,262','shard chime')
  return {total,shots,fixed,flags,hp}
 }))
}
main()
