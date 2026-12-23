const run=require('./game.cjs')
const assert=require('node:assert/strict')
async function touch(page){
 const cdp=await page.context().newCDPSession(page)
 const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
 await page.evaluate(()=>testGame('sound=false;startGame()'))
 const box=await page.locator('#directionPad').boundingBox()
 const jump=await page.locator('#jump').boundingBox()
 assert(box?.width&&jump?.width)
 const right={x:box.x+.75*box.width,y:box.y+box.height/2,id:1}
 const left={...right,x:box.x+.25*box.width}
 const up={x:jump.x+jump.width/2,y:jump.y+jump.height/2,id:2}
 const state=()=>page.evaluate(()=>testGame('[keys.l,keys.r,player.jumps]'))
 await send('touchStart',right)
 assert.deepEqual(await state(),[false,true,0])
 await send('touchStart',right,up)
 assert.deepEqual(await state(),[false,true,1])
 await send('touchEnd',right)
 await send('touchMove',left)
 assert.deepEqual(await state(),[true,false,1])
 await send('touchCancel')
 assert.deepEqual(await state(),[false,false,1])
 await send('touchStart',right)
 await send('touchEnd')
 assert.deepEqual(await state(),[false,false,1])
 console.log('touch OK')
}
async function main(){
 await run(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)}
  const data=new Map()
  store.get=k=>structuredClone(data.get(k))
  store.set=(k,v)=>data.set(k,structuredClone(v))
  runTime=1000;split(1);runTime=2600;split(2)
  check(readBests().levels.join()==='1000,1600','split')
  saveBest(1,1500);saveBest(2,1200)
  check(readBests().levels.join()==='1000,1200','min')
  end(true)
  check(!readBests().all&&personal().time===2600,'regular')
  eggs=new Set(Object.keys(hunts));runTime=4000;end(true)
  check(readBests().all===4000&&personal().time===2600,'collector')
  showBoard()
  check($('#localBests summary').textContent.includes('00:04.0')&&document.querySelectorAll('#localBests .brow').length===24,'board')
  $('#boardClose').click()
  startGame();end(false);check(!$('#revive'),'no host')
  let ok,cancel
  window.__plat={rewardedReady:()=>true,rewarded:(a,b)=>{ok=a;cancel=b}}
  offerRevive();$('#revive').click();cancel();ok()
  check(!active&&!adOpen&&!$('#revive').disabled,'cancel')
  $('#revive').click();ok();ok()
  check(active&&lives===1&&assisted&&!adOpen,'reward')
  saveBest(1,5);check(readBests().levels[0]===1000,'assisted')
  console.log('local PB and host callbacks OK')
 },'isolated',undefined,null,{context:{viewport:{width:844,height:390},hasTouch:true,isMobile:true},before:touch})
 await run(()=>{
  sound=false
  for(const n of [2,4,6,8,10,12,15,18,21,23]){
   __AMELYNE_QA_SET_LEVEL__(n)
   camera=egg.x-W/2
   Object.assign(player,{x:egg.x-25,y:eggY(),face:1})
   render()
   if(egg.shell)dash()
   update(STEP)
   if(egg||!eggs.has(n-1))throw Error('mobile egg '+n)
  }
  console.log('mobile eggs',eggs.size)
 },'qa',undefined,null,{context:{viewport:{width:844,height:390},hasTouch:true,isMobile:true}})
}
main()
