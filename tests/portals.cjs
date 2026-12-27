// Every site build: starts and plays with its kit stubbed and with the kit blocked (ad blocker). node tests/portals.cjs
const {chromium}=require('playwright'),fs=require('node:fs')
const STUB={
crazygames:`window.__log=[];window.CrazyGames={SDK:{init:async()=>{},game:{gameplayStart:()=>__log.push('start'),gameplayStop:()=>__log.push('stop')},ad:{requestAd:(t,c)=>{__log.push(t);c.adStarted();setTimeout(c.adFinished,50)}}}}`,
poki:`window.__log=[];window.PokiSDK={init:async()=>{},gameLoadingFinished(){},gameplayStart:()=>__log.push('start'),gameplayStop:()=>__log.push('stop'),commercialBreak:s=>{__log.push('midgame');s();return new Promise(r=>setTimeout(r,50))},rewardedBreak:o=>{__log.push('rewarded');o.onStart();return new Promise(r=>setTimeout(()=>r(true),50))}}`,
gamedistribution:`window.__log=[];window.gdsdk={showAd:t=>{__log.push(t||'midgame');const e=window.GD_OPTIONS.onEvent;e({name:'SDK_GAME_PAUSE'});return new Promise(r=>setTimeout(()=>{if(t)e({name:'SDK_REWARDED_WATCH_COMPLETE'});e({name:'SDK_GAME_START'});r()},50))}}`,
gamemonetize:`window.__log=[];window.sdk={showBanner:()=>{__log.push('ad');const e=window.SDK_OPTIONS.onEvent;e({name:'SDK_GAME_PAUSE'});setTimeout(()=>e({name:'SDK_GAME_START'}),50)}}`,
plain:''}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 let bad=0
 for(const site of Object.keys(STUB))for(const blocked of[false,true]){
  const page=await browser.newPage(),errors=[],outside=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',r=>{const u=r.request().url()
   if(u.startsWith('https://amelyne.invalid/'))return r.fulfill({contentType:'text/html',body:fs.readFileSync('portals/'+site+'/index.html')})
   if(u.startsWith('data:'))return r.continue()
   outside.push(u)
   if(!blocked&&/\.js$/.test(u))return r.fulfill({contentType:'text/javascript',body:STUB[site]})
   return r.abort()})
  await page.goto('https://amelyne.invalid/?admin=1&qa=1')
  await page.waitForTimeout(700)
  await page.click('#start');await page.waitForTimeout(300)
  await page.keyboard.down('ArrowRight');await page.waitForTimeout(700);await page.keyboard.up('ArrowRight')
  const out=await page.evaluate(async()=>{const call=f=>new Promise(res=>{const t=setTimeout(()=>res('hung'),6000);f(v=>{clearTimeout(t);res(v)})})
   const r={playing:window.__amState(),toplist:[...document.querySelectorAll('#toplist')].some(e=>e.offsetParent),admin:!!document.querySelector('#adminToggle')}
   if(window.__plat){r.inter=await call(d=>window.__plat.interstitial('x',()=>d('done')));r.reward=await call(d=>window.__plat.rewarded(()=>d('won'),()=>d('lost')))}
   r.after=window.__amState();r.log=(window.__log||[]).join(',');return r})
  const kit=site!=='plain'
  const ok=!errors.length&&out.playing&&out.after&&!out.admin&&!out.toplist&&!outside.some(u=>/supabase/.test(u))&&(!kit||out.inter==='done'&&out.reward===(blocked?'lost':'won'))
  if(!ok)bad++
  console.log(site,blocked?'blocked':'stubbed',ok?'ok':'FAIL',JSON.stringify(out),errors.join(';'))
  await page.close()
 }
 await browser.close();process.exit(bad?1:0)
})()
