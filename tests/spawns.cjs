// Dies on and beside every platform of every level, by falling and by riding broken ground, and through every way back.
// Whoever does nothing after coming back must stay alive and unhurt.
const run=require('./game.cjs')
run(()=>{
 sound=false;let n=0
 const tick=k=>{for(let i=0;i<k&&active;i++){worldTime+=STEP;update(STEP)}}
 const fail=(m,i)=>{throw Error(m+' level '+(level+1)+' platform '+i+' x '+Math.round(player.x)+' y '+Math.round(player.y)+' lives '+lives)}
 const calm=(i,m,want)=>{for(let k=0;k<900;k++){tick(1);if(!active||lives!==want||player.dying>0)fail(m+' hurt after '+k,i)}
  if(!player.ground)fail(m+' not standing',i);n++}
 for(let l=1;l<=23;l++){
  __AMELYNE_QA_SET_LEVEL__(l);const count=platforms.length
  for(let i=0;i<count;i++)for(const f of [.15,.5,.92])for(const way of ['fall','ride','ad']){
   __AMELYNE_QA_SET_LEVEL__(l);kb.l=kb.r=kb.fire=false
   const p=platforms[i];if(way==='ride'&&p.kind!=='crack')continue
   worldTime=i*900+f*2000;lives=way==='ad'?1:9
   // the last firm ground on the way here, then the spot itself
   // nobody comes back on top of a mushroom, the safe spot is always well before it
   for(let q=0;q<=i;q++)if(!platforms[q].kind||q===i){const o=platforms[q],m=springs.find(s=>s.on===q);let x=o.x+o.w*f;if(m&&Math.abs(x-m.x)<60)x=m.x-60;Object.assign(player,{x,y:o.y-34,vx:0,vy:0,ground:true,on:q,inv:9e9,jumps:0});tick(3)}
   if(way==='ride')tick(400);else if(!(player.dying>0)){player.y=H+80;player.ground=false;tick(1)}
   for(let k=0;k<200&&active&&player.dying>0;k++)tick(1)
   if(way==='ad'){if(active)fail('still alive',i);$('#revive').click();calm(i,way,1)}else calm(i,way,8)
  }
 }
 // stepping off after the rest is a normal game again
 __AMELYNE_QA_SET_LEVEL__(5);respawn({x:100,y:platforms[0].y-34});kb.r=true;tick(30);kb.r=false;if(player.shelter)throw Error('shelter stays')
 return n+' returns OK'
}).then(console.log)
