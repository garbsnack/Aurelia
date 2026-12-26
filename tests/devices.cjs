// Layout on phones, foldables, tablets and computers: nothing outside the screen, PAUSED clear of the
// touch buttons, and an upright device pauses the run behind the rotate notice.
const run=require('./game.cjs')
const touch=[[568,320],[640,360],[667,375],[740,360],[844,390],[932,430],[1024,768],[1180,820],[1366,1024],[2208,1768]]
const desk=[[640,360],[800,600],[1024,600],[1366,657],[1920,950],[2560,1330],[3440,1330],[3840,2050],[900,1000]]
;(async()=>{
 for(const [w,h,mobile] of [...touch.map(s=>[...s,true]),...desk.map(s=>[...s,false])]){
  await run(async()=>{},'qa','development.html',undefined,{context:{viewport:{width:w,height:h},hasTouch:mobile,isMobile:mobile},before:async page=>{
   const outside=async name=>{
    const bad=await page.evaluate(()=>[...document.querySelectorAll('button,h1,h2')].filter(e=>!e.closest('#qaPanel,dialog:not([open])')&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})).filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.x<-1||r.y<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)}).map(e=>e.id||e.textContent.trim()))
    if(bad.length)throw Error(`${w}x${h} ${name} outside: ${bad}`)
   }
   const game=code=>page.evaluate(c=>testGame(c),code)
   await outside('start')
   await game('sound=false;openOptions()');await outside('options')
   await page.evaluate(()=>document.querySelector('#options').close())
   await page.evaluate(()=>document.querySelector('#practice').click());await outside('practice')
   await page.evaluate(()=>document.querySelector('#practiceView [data-lv]').click());await outside('practice play')
   await game('startGame()');await outside('play')
   await page.evaluate(()=>document.querySelector('#pause').click());await outside('pause')
   if(mobile){
    const hit=await page.evaluate(()=>{const a=document.querySelector('#toast').getBoundingClientRect();return ['#directionPad','#rightActions'].some(s=>{const b=document.querySelector(s).getBoundingClientRect();return a.x<b.right&&a.right>b.x&&a.y<b.bottom&&a.bottom>b.y})})
    if(hit)throw Error(`${w}x${h} PAUSED on the buttons`)
   }
   await page.evaluate(()=>document.querySelector('#pause').click())
   if(mobile){
    await page.setViewportSize({width:h,height:w});await page.waitForTimeout(200)
    const paused=await game('paused')
    const top=await page.evaluate(()=>[...document.querySelectorAll('#touch button')].every(b=>{const r=b.getBoundingClientRect();return !!document.elementFromPoint(Math.min(innerWidth-2,r.x+r.width/2),r.y+r.height/2)?.closest('#rotateNotice')}))
    if(!paused||!top)throw Error(`${w}x${h} upright paused ${paused} notice on top ${top}`)
    await page.setViewportSize({width:w,height:h})
   }
   await game('lives=0;end(false)');await outside('death')
  }})
 }
 console.log(touch.length+desk.length,'screens ok')
})()
