// Eggs and checkpoints cannot be taken by anyone who only runs forward: tries thousands of entries at every speed, height and jump.
const run=require('./game.cjs')
run(()=>{
 sound=false;const names=[];let tries=0,entered=0
 for(let l=1;l<=23;l++){
  __AMELYNE_QA_SET_LEVEL__(l);const list=nooks.map(n=>({...n}))
  for(const n of list){
   names.push(l+(egg&&egg.x===n.x?' egg':' flag'))
   for(const chain of [0,3,5])for(let y=n.y-170;y<=n.y+170;y+=17)for(const vy of [-.8,-.4,0,.4])for(const x of [110,70])for(const act of [0,1,2]){
    __AMELYNE_QA_SET_LEVEL__(l);enemies=[];geysers=[];springs=[];platforms=[platforms[0]];lives=99;const prize=()=>egg&&egg.x===n.x?eggs.size===0:!flag.got
    eggs.clear();checkpoint=null;if(flag)flag.got=false
    Object.assign(player,{x:n.x-x,y,vx:.48,vy,chain,boost:9e5,ground:false,jumps:0,inv:9e9,safe:null});kb.r=true;kb.l=false
    const had=eggs.size
    for(let i=0;i<70;i++){if(act&&i%14===6){if(act===1)jump();else dash()}worldTime+=STEP;const px=player.x;update(STEP);if(player.y>620)break}
    if(eggs.size>had||flag?.got&&n.x===flag.x)throw Error('forward run took '+names.at(-1)+' y '+(y-n.y)+' vy '+vy+' chain '+chain+' act '+act)
    tries++}
   // from the right it opens
   __AMELYNE_QA_SET_LEVEL__(l);enemies=[];lives=99;kb.r=false;kb.l=true
   Object.assign(player,{x:n.x+75,y:n.y,vx:-.3,vy:0,ground:false,jumps:1,inv:9e9,face:-1});if(egg?.shell)dash()
   for(let i=0;i<60;i++){worldTime+=STEP;update(STEP)}
   if(egg&&egg.x===n.x||flag&&flag.x===n.x&&!flag.got)throw Error('closed from the right '+names.at(-1));entered++
   kb.l=false}
 }
 if(entered!==16)throw Error('nooks '+entered)
 return names.join(', ')+' · '+tries+' forward tries'
}).then(console.log)
