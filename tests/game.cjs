const {chromium}=require('playwright')
const fs=require('node:fs')
async function run(fn,mode='qa',file='development.html',arg,options={}){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 const page=await browser.newPage(options.context)
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{if(m.type()==='log')console.log(m.text())})
 const url='https://amelyne.invalid/development.html?'+mode+'=1'
 await page.route('**/*',r=>r.request().url()===url?r.fulfill({contentType:'text/html',body:fs.readFileSync(file,'utf8').replace('initLevel();render();showRecords();loadRecord();','window.testGame=source=>eval(source);initLevel();render();showRecords();loadRecord();')}):r.abort())
 await page.addInitScript(()=>{window.frame=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>1})
 await page.goto(url)
 if(options.before)await options.before(page)
 const result=await page.evaluate(([source,arg])=>testGame(source)(arg),[fn.toString(),arg])
 if(await page.evaluate(()=>Object.keys(localStorage).some(k=>/pb|ghost|record/.test(k))))errors.push('Record written')
 if(errors.length)throw Error(errors.join('\n'))
 return result
 }finally{await browser.close()}
}
module.exports=run
