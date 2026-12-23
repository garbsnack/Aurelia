const {chromium}=require('playwright')
const fs=require('node:fs')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 try{
 for(const mobile of [true,false]){
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:mobile,isMobile:mobile})
  const url='https://amelyne.invalid/development.html?test=1'
  await page.route('**/*',r=>r.request().url()===url?r.fulfill({contentType:'text/html',body:fs.readFileSync(process.argv[2]||'development.html','utf8')}):r.abort())
  await page.addInitScript(()=>{
   window.focused=[]
   addEventListener('focusin',e=>focused.push(e.target.id))
  })
  await page.goto(url)
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
  const ids=await page.evaluate(()=>window.focused)
  console.log(mobile?'touch':'desktop',ids)
  if(mobile){
   assert.deepEqual(ids,[])
   const button=page.locator('#dismissKeyboard')
   const rect=await button.boundingBox()
   assert(rect&&rect.y+rect.height<150,'dismissal must be above the keyboard')
   await page.evaluate(()=>{
    const input=document.createElement('input')
    input.id='stale';document.body.append(input);input.focus()
    window.dispatchEvent(new Event('pageshow'))
   })
   assert.equal(await page.evaluate(()=>document.activeElement.tagName),'BODY')
   await page.evaluate(()=>{
    window.modes=[]
    addEventListener('focusin',e=>modes.push(e.target.inputMode))
   })
   await button.tap()
   await page.waitForTimeout(120)
   assert.deepEqual(await page.evaluate(()=>window.modes),['none'])
   assert.equal(await page.evaluate(()=>document.activeElement.tagName),'BODY')
   assert(await page.locator('#start').isVisible())
   await page.evaluate(()=>{document.querySelector('#stale').remove();window.focused=[]})
   await page.tap('#start')
  }else{
   assert.equal(await page.locator('#dismissKeyboard').count(),0)
   assert(ids.includes('start'))
   await page.keyboard.press('Space')
  }
  await page.waitForSelector('#overlay.hidden',{state:'attached',timeout:3000})
  if(mobile){
   await page.tap('#restart')
   await page.waitForSelector('#askNo',{timeout:3000})
   assert.deepEqual(await page.evaluate(()=>window.focused),[])
   await page.tap('#askNo')
   assert.equal(await page.locator('#confirmView').count(),0)
  }
  await page.close()
 }
 }finally{await browser.close()}
})()
