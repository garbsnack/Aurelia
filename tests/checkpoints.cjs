const run=require('./game.cjs')
run(()=>{
 sound=false
 const check=(v,m)=>{if(!v)throw Error(m+' level '+(level+1))}
 const visited=[]
 for(const n of [3,7,11,15,19,23])for(const later of [false,true]){
  __AMELYNE_QA_SET_LEVEL__(n)
  const {x,y}=flag.spawn
  lives=8
  const gear=JSON.stringify(upgrades)
  Object.assign(player,{x:flag.x,y:flag.y,inv:500})
  update(STEP)
  check(flag.got&&checkpoint?.level===n-1,'activation')
  if(later){
   level=n===23?21:n
   upgrades=gearFor(level)
   initLevel()
  }
  lives=1
  Object.assign(player,{y:H+80,dying:0})
  update(STEP)
  for(let t=0;t<100&&active;t++)update(STEP)
  check(!active&&$('#again')&&$('#revive'),'death choices')
  $('#again').click()
  check(active&&lives===8&&level===n-1&&checkpoint.used&&flag.got,'restore')
  const sx=player.x,sy=player.y,monsters=enemies.filter(e=>!e.dead).length
  check(sx<=x&&player.safe.x===sx&&!enemies.some(e=>!e.dead&&Math.abs(e.x-sx)<56&&Math.abs(e.y-sy)<70),'spawn point')
  check(JSON.stringify(upgrades)===gear,'gear')
  check(platforms.some(p=>!p.kind&&sx>=p.x+12&&sx<=p.x+p.w-12&&Math.abs(sy+34-p.y)<.01),'floor')
  check(gems.every((g,i)=>g.got===(g.x<x||checkpoint.taken[i])),'shards')
  check(monsters===enemies.length,'no monster removed')
  for(let t=0;t<180;t++){worldTime+=STEP;update(STEP)}
  check(player.ground&&player.y===sy&&lives===8,'safe landing')
  visited.push(n)
 }
 return visited
}).then(console.log)
