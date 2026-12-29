// Difficulty meter for the boss: the same kind of player as balance.cjs (looks ahead, presses with human timing error).
// Prints hits taken and time to win. SEEDS=8 SIGMA=90 node tests/balance-boss.cjs
const run=require('./game.cjs')
run(({seeds,sigma})=>{
 sound=false;prefs.nonstop=true
 const nothing=()=>{}
 sfx=monsterSound=addBurst=ring=stars=dust=updateHud=lifeLost=bossBar=bsfx=showPerk=sweep=tone=noise=end=split=nothing
 const copy=()=>({boss:structuredClone(boss),player:{...player,safe:{...player.safe},trail:[]},bolts:bolts.map(b=>({...b})),worldTime,lives,dashReady,heart:heart&&{...heart},camera,active})
 const paste=s=>{boss=structuredClone(s.boss);player={...s.player,safe:{...s.player.safe},trail:[]};bolts=s.bolts.map(b=>({...b}));worldTime=s.worldTime;lives=s.lives;dashReady=s.dashReady;heart=s.heart&&{...s.heart};camera=s.camera;active=s.active;eshots=[];particles=[]}
 const value=()=>{const b=boss;if(b.s==='die')return 1e6;let v=-bossLeft()*300+lives*4000-(player.dying>0?4000:0)
  if(b.s==='rune'){const open=b.runes.filter(r=>!r.on);v+=(b.round||0)*3000+(b.runes.length-open.length)*700;v-=Math.min(...open.map(r=>Math.hypot(r.x-player.x,r.y-player.y)))*.5}
  else v+=(b.dashDone?30000:b.ph===2&&b.round?b.round*3000+4200:0)-Math.abs(player.x-b.x)*.12-Math.abs(player.y-b.y)*.9-((b.x-player.x)*player.face<0?60:0)
  if(!b.shield)for(const m of bolts)if((b.x-m.x)*m.dir>0&&Math.abs(m.y-b.y)<b.r+10&&Math.abs(b.x-m.x)<m.life*m.speed)v+=170
  return v+(dashReady?40:0)-b.orbs.filter(o=>Math.hypot(o.x-player.x,o.y-player.y)<70).length*40}
 const tick=(p,k)=>{kb.r=p.move>0;kb.l=p.move<0;if((true)&&player.spell<=0)cast();if(k===p.jump)jump();if(k===p.dash)dash();worldTime+=STEP;update(STEP);particles.length=0}
 const PLANS=[];for(const move of[1,0,-1])PLANS.push({move,jump:null,dash:null},{move,jump:0,dash:null},{move,jump:14,dash:null},{move,jump:null,dash:0})
 const out=[]
 for(let seed=0;seed<seeds;seed++){
  const r=rng(seed*7919+11),err=()=>Math.round(Math.sqrt(-2*Math.log(r()||1e-9))*Math.cos(6.283*r())*sigma/STEP)
  startGame();level=BOSS_LEVEL;upgrades=gearFor(level);lives=1000;initLevel()
  let t=0;const by={}
  while(boss&&boss.s!=='die'&&t<36000){
   const now=copy();let best,score=-1e18
   for(const p of PLANS){if(p.dash!==null&&!dashReady)continue
    paste(now);for(let k=0;k<70&&active&&boss.s!=='die';k++)tick(p,k);const v=value();if(v>score){score=v;best=p}}
   paste(now)
   const real={move:best.move,jump:best.jump===null?null:Math.max(0,best.jump+err()),dash:best.dash===null?null:Math.max(0,best.dash+err())}
   const span=Math.max(22,(real.jump??0)+1,(real.dash??0)+1)
   for(let k=0;k<span&&boss.s!=='die';k++,t++){const l=lives,ph=boss.ph+boss.s;tick(real,k);if(lives<l)by[ph]=(by[ph]||0)+1}
  }
  const o={seed,hits:Object.values(by).reduce((a,c)=>a+c,0),seconds:Math.round(t/120),won:boss.s==='die',by};out.push(o);console.log(JSON.stringify(o))
 }
 const h=out.map(o=>o.hits).sort((a,b)=>a-b);console.log('median hits',h[h.length>>1],'won',out.filter(o=>o.won).length+'/'+out.length)
},'qa',process.env.FILE||'development.html',{seeds:+process.env.SEEDS||16,sigma:+(process.env.SIGMA??90)}).then(()=>{})
