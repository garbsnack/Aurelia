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
 const fire=await page.locator('#spell').boundingBox()
 await send('touchStart',{x:fire.x+fire.width/2,y:fire.y+fire.height/2,id:3})
 assert.equal(await page.evaluate(()=>testGame('for(let i=0;i<32;i++)update(STEP);bolts.length')),1,'holding fire gives one shot')
 await send('touchEnd')
 assert.equal(await page.evaluate(()=>testGame('holding("spell")')),false)
 console.log('touch fire, one shot per press OK')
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
  startGame()
  for(let n=0;n<3;n++){
   end(false)
   check($('#revive').textContent.includes('CONTINUE HERE'),'standalone continue')
   $('#revive').click()
   check(active&&lives===1&&assisted,'free resume')
  }
  let ok,cancel,ready=false
  window.__plat={rewardedReady:()=>ready,rewarded:(a,b)=>{ok=a;cancel=b}}
  end(false);$('#revive').click()
  check(!active&&!adOpen&&!ok,'host loading')
  ready=true
  $('#revive').click();cancel();ok()
  check(!active&&!adOpen&&!$('#revive').disabled,'cancel')
  $('#revive').click();ok();ok()
  check(active&&lives===1&&assisted&&!adOpen,'reward')
  saveBest(1,5);check(readBests().levels[0]===1000,'assisted')
  for(let i=0;i<24;i++){
   level=i;upgrades=gearFor(i);initLevel()
   lives=0;end(false)
   const btn=$('#revive'),rect=btn.getBoundingClientRect()
   check(rect.height>0&&rect.top>=0&&rect.bottom<=innerHeight,'continue visibility '+(i+1))
   btn.click();ok()
   check(lives===1&&active&&level===i,'continue level '+(i+1))
  }
  openOptions()
  const flowing=prefs.nonstop
  $('#options [name=nonstop]').click()
  $('#options button').click()
  check(prefs.nonstop===!flowing,'nonstop setting')
  console.log('24 death screens, repeated free resume, PB and host callbacks OK')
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
   player.ground=true;updateExtras()
   if(egg||!eggs.has(n-1))throw Error('mobile egg '+n)
  }
  console.log('mobile eggs',eggs.size)
 },'qa',undefined,null,{context:{viewport:{width:844,height:390},hasTouch:true,isMobile:true}})
}
main()
