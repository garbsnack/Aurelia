// Every egg and checkpoint must be takeable without ever sinking near the death line (FLOOR, default 540; a fall kills below 610)
// and the player back on solid ground without losing a life. usage: node tests/eggs-back.cjs LEVEL [egg|flag|heart] [width]
const run=require('./game.cjs')
const N=+process.argv[2],KIND=process.argv[3]||'egg',WIDTH=+process.argv[4]||60,FLOOR=+process.env.FLOOR||540
run(({N,W0,KIND,FLOOR})=>{
 sound=false;sfx=monsterSound=addBurst=ring=stars=dust=updateHud=burstPlate=eggFinale=nextLevel=()=>{}
 const copy=()=>({ground:platforms.map(p=>[p.y,p.ct]),player:{...player,safe:{...player.safe},trail:[]},enemies:enemies.map(e=>({...e})),bolts:bolts.map(b=>({...b})),eshots:eshots.map(q=>({...q})),camera,worldTime,lives,dashReady,egg,fg:flag&&flag.got})
 const paste=s=>{platforms.forEach((p,i)=>{[p.y,p.ct]=s.ground[i]});player={...s.player,safe:{...s.player.safe},trail:[]};enemies=s.enemies.map(e=>({...e}));bolts=s.bolts.map(b=>({...b}));eshots=s.eshots.map(q=>({...q}));camera=s.camera;worldTime=s.worldTime;lives=s.lives;dashReady=s.dashReady;egg=s.egg;if(flag)flag.got=s.fg;checkpoint=null;eggs.clear();particles=[]}
 eggs.clear();hearts.clear();__AMELYNE_QA_SET_LEVEL__(N);const want=KIND==='flag'?flag:KIND==='heart'?heart:egg;if(!want)return 'no '+KIND
 const e={x:want.x,y:want.y},has=()=>KIND==='flag'?!flag.got:KIND==='heart'?!heart.got:!!egg
 // start on the platforms around the egg
 let nodes=[];const base=copy()
 for(const p of platforms)for(let x=p.x+40;x<p.x+p.w-30;x+=90)if(Math.abs(x-e.x)<560){paste(base);Object.assign(player,{x,y:p.y-34,safe:{x,y:p.y-34},ground:true,on:platforms.indexOf(p),jumps:0,vx:0,vy:0,air:0});camera=Math.max(0,x-W*.35);nodes.push({s:copy(),path:'',x:x-e.x|0,y:p.y})}
 const t0=Date.now(),p0=()=>false
 for(let d=0;d<200&&Date.now()-t0<150000;d++){const next=new Map()
  for(const n of nodes)for(let a=0;a<9;a++){
   if(a%3===2&&(!upgrades.dash||!n.s.dashReady))continue;if(a%3===1&&n.s.player.jumps>=upgrades.jumps)continue
   paste(n.s);const dir=a/3|0;kb.r=dir===0;kb.l=dir===2;if(a%3===1)jump();if(a%3===2)dash();const L=lives;let bad=false,done=false
   for(let j=0;j<10;j++){if((true)&&player.spell<=0)cast();worldTime+=STEP;update(STEP);if(lives<L||player.dying>0||player.y>FLOOR){bad=true;break}if(!has()&&player.ground){done=true;break}}
   if(bad)continue
   const path=n.path+a
   if(done)return{ok:true,start_dx:n.x,plats_y:n.y,steg:path.length,jumps:[...path].filter(c=>c%3==1).length,dash:[...path].filter(c=>c%3==2).length,path,taken_mellan:upgrades.jumps}
   const p=player,got=!has()||(KIND==='egg'&&!!p0()),near=got?Math.min(...platforms.map(q=>Math.hypot(Math.max(q.x-p.x,0,p.x-q.x-q.w),Math.max(0,p.y-(q.y-34))*1.5))):Math.hypot(e.x-p.x,(e.y-p.y)*1.3)
   const v=(got?5000:0)-near-(p.jumps||0)*4
   const k=[p.x/12|0,p.y/14|0,Math.round(p.vy*5),p.jumps,dashReady?1:0,got?1:0].join(),o=next.get(k)
   if(!o||o.v<v)next.set(k,{s:copy(),v,path,x:n.x,y:n.y})}
  if(!next.size)break
  nodes=[...next.values()].sort((a,b)=>b.v-a.v).slice(0,W0)}
 return{ok:false,maxed:nodes.length}
},'qa',undefined,{N,W0:WIDTH,KIND,FLOOR}).then(o=>console.log('RES '+KIND+' '+N+' '+JSON.stringify(o)))
