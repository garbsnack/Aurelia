// Finds winning inputs for the boss on the three arena widths and writes the last row of tests/fast.txt and tests/mobile-boss.json.
// Run after solve.cjs, because the arena is entered with whatever speed the last level leaves. usage: node tests/solve-boss.cjs
const run=require('./game.cjs'),fs=require('node:fs')
const rows=fs.readFileSync('tests/fast.txt','utf8').trim().split('\n').slice(0,23)
const solve=size=>{const [width,height]=size.split('x').map(Number)
 return run(({rows,size})=>{
  prefs.nonstop=true;sound=false
  for(const row of rows.length?rows:[]){if(!window.on){window.on=1;startGame()}
   const [st,a]=row.split(' '),i=level
   for(const c of a){kb.r=c<3;kb.l=c>=6;if(c%3===1)jump();if(c%3===2)dash();for(let j=0;j<+st&&level===i;j++){if((level!==0||player.chain!==2)&&player.spell<=0)cast();runTime+=STEP;worldTime+=STEP;update(STEP)}}}
  if(!boss)throw Error('no arena')
  const nothing=()=>{};sfx=monsterSound=addBurst=ring=stars=dust=updateHud=burstPlate=bossBar=bsfx=showPerk=sweep=tone=noise=nothing
  const clone=o=>structuredClone(o)
  const copy=()=>({boss:clone(boss),player:{...player,safe:{...player.safe},trail:[]},bolts:bolts.map(b=>({...b})),worldTime,lives,dashReady,heart:heart&&{...heart},camera})
  const paste=s=>{boss=clone(s.boss);player={...s.player,safe:{...s.player.safe},trail:[]};bolts=s.bolts.map(b=>({...b}));worldTime=s.worldTime;lives=s.lives;dashReady=s.dashReady;heart=s.heart&&{...s.heart};camera=s.camera;eshots=[];particles=[]}
  const value=()=>{const b=boss;if(b.s==='die')return 1e6;let v=-bossLeft()*300+lives*1500-(player.dying>0?2500:0)
   if(b.s==='rune'){const open=b.runes.filter(r=>!r.on);v+=(3-open.length)*700;const near=Math.min(...open.map(r=>Math.hypot(r.x-player.x,r.y-player.y)));v-=near*.5}
   else{v+=(b.rn||0)*2500-Math.abs(player.x-b.x)*.12-Math.abs(player.y-b.y)*.9-((b.x-player.x)*player.face<0?60:0)}
   // light already on its way to the star counts almost like a hit
   if(!b.shield)for(const m of bolts)if((b.x-m.x)*m.dir>0&&Math.abs(m.y-b.y)<b.r+10&&Math.abs(b.x-m.x)<m.life*m.speed)v+=170
   return v+(dashReady?40:0)-b.orbs.filter(o=>Math.hypot(o.x-player.x,o.y-player.y)<90).length*25}
  const T=16;let nodes=[{s:copy(),path:''}]
  for(let depth=0;depth<420;depth++){const next=new Map()
   for(const n of nodes)for(let a=0;a<9;a++){
    if(a%3===2&&!n.s.dashReady)continue;if(a%3===1&&n.s.player.jumps>=3)continue
    paste(n.s);kb.r=a<3;kb.l=a>=6;if(a%3===1)jump();if(a%3===2)dash()
    for(let j=0;j<T;j++){if((true)&&player.spell<=0)cast();worldTime+=STEP;update(STEP);particles.length=0;if(!active||lives<=0||boss.s==='die')break}
    if(!active||lives<=0)continue
    if(boss.s==='die')return{path:n.path+a,lives,depth}
    const v=value(),k=[player.x/22|0,player.y/22|0,Math.round(player.vy*4),player.jumps,dashReady,lives,bossLeft(),boss.s,boss.runes?.filter(r=>r.on).length].join()
    const o=next.get(k);if(!o||o.v<v)next.set(k,{s:copy(),path:n.path+a,v})}
   nodes=[...next.values()].sort((x,y)=>y.v-x.v).slice(0,70);if(!nodes.length)return null
   if(depth%25===0){const q=nodes[0].s;console.log(size,depth,'left',nodes[0].s.boss.ph+'/'+nodes[0].s.boss.hits,q.boss.s,'lives',q.lives)}
  }
  return null
 },'qa',undefined,{rows,size},{context:{viewport:{width,height},isMobile:size!=='1280x720',hasTouch:size!=='1280x720'}})}
;(async()=>{const out={};for(const size of ['1280x720','844x390','1280x517']){const r=await solve(size);if(!r){console.log('FAILED',size);process.exit(1)}console.log(size,'won, lives',r.lives,'inputs',r.path.length);out[size]=r.path}
 const now=fs.readFileSync('tests/fast.txt','utf8').trim().split('\n').slice(0,23)
 fs.writeFileSync('tests/fast.txt',[...now,'16 '+out['1280x720']].join('\n')+'\n')
 fs.writeFileSync('tests/mobile-boss.json',JSON.stringify({'844x390':out['844x390'],'1280x517':out['1280x517']},null,1)+'\n')
 const c=fs.readFileSync('tests/collector.txt','utf8').trim().split('\n').slice(0,23);fs.writeFileSync('tests/collector.txt',[...c,'16 '+out['1280x720']].join('\n')+'\n')})()
