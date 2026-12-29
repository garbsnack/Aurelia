const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']})
 const page=await b.newPage(),errors=[],got=[]
 page.on('pageerror',e=>errors.push(String(e)))
 await page.route('**/*',r=>{const u=new URL(r.request().url());const f=decodeURIComponent(u.pathname.slice(1))
  if(u.host!=='amelyne.invalid'||!fs.existsSync(f))return r.abort();got.push(f)
  if(f==='development.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(f,'utf8').replace('initLevel();render();showRecords();loadRecord();','window.T=s=>eval(s);initLevel();render();showRecords();loadRecord();')})
  r.fulfill({contentType:'audio/mpeg',body:fs.readFileSync(f)})})
 await page.goto('https://amelyne.invalid/development.html?qa=1')
 const st=()=>page.evaluate(()=>T('({key:rec.key,live:rec.live.map(v=>v.n),bad:Object.keys(rec.bad),buf:Object.keys(rec.buf),ph:boss?boss.ph:null,bs:boss?boss.s:null,gain:rec.gain&&+rec.gain.gain.value.toFixed(3),ctx:audio&&audio.state})'))
 const log=async t=>console.log(t,JSON.stringify(await st())),w=ms=>page.waitForTimeout(ms)
 await page.mouse.click(5,5);await w(600);await log('meny')
 await page.evaluate(()=>T('startGame();player.inv=1e9;lives=99'));await w(2500);await log('bana1')
 for(const l of [5,9,13,17,21]){await page.evaluate(n=>T('__AMELYNE_QA_SET_LEVEL__('+n+');player.inv=1e9;startMusic()'),l);await w(2500);await log('bana'+l)}
 await page.evaluate(()=>T('$("#pause").click()'));await w(300);await log('paus')
 await page.evaluate(()=>T('$("#pause").click()'));await w(500);await log('fortsätt')
 await page.evaluate(()=>T('__AMELYNE_QA_SET_LEVEL__(24);player.inv=1e9;startMusic()'));await w(1200);await log('boss intro')
 await w(3000);await log('fas1')
 for(const i of [1,2]){await page.evaluate(()=>T('player.inv=1e9;boss.hits=0;bossNext()'));await w(400);await log('byte'+i);await w(3500);await log('fas'+(i+1))}
 await page.evaluate(()=>T('$("#pause").click()'));await w(300);await page.evaluate(()=>T('$("#pause").click()'));await w(400);await log('paus i fas3')
 await page.evaluate(()=>T('boss.hits=0;bossNext()'));await w(2500);await log('boss dör')
 await page.evaluate(()=>T('end(true)'));await w(12500);await log('seger')
 await page.evaluate(()=>T('startGame()'));await w(1500);await log('ny runda')
 const loops=await page.evaluate(async()=>T(`(async()=>{const out=[];for(const n in LOOP){const d=await audio.decodeAudioData(await(await fetch("music/"+n+".mp3")).arrayBuffer());rec.buf[n]=d;const[S,E]=LOOP[n],v=recNode(n,audio.currentTime+.02,E+3,true);out.push([n,v.src.loop&&v.src.loopStart===S&&v.src.loopEnd===E,d.duration>E+1,Math.abs(v.offset-(S+3))<.001]);v.src.stop()}rec.live=[];return out})()`))
 console.log('loopar',JSON.stringify(loops));if(loops.length!==7||loops.some(l=>!(l[1]&&l[2]&&l[3])))errors.push('loop')
 // nivåer: gamla syntmusiken mot filerna och effekterna
 const lv=await page.evaluate(async()=>T(`(async()=>{const rms=b=>{const a=b.getChannelData(0);let s=0,p=0;for(const v of a){s+=v*v;p=Math.max(p,Math.abs(v))}return[+(10*Math.log10(s/a.length)).toFixed(1),+p.toFixed(3)]};stopMusic();active=false;const out={};const real=audio;
  for(const [k,fn] of [["syntbana",()=>{for(let i=0;i<24;i++){const T2=TUNES[0];tone(T2.n[i%T2.n.length],.34,"sine",.009,i*.25)}}],["meny",()=>{for(let i=0;i<24;i++){musicStep=i;menuTune(0)}}],["effekter",()=>{sfx("gem");sfx("fire")}]]){
   audio=new OfflineAudioContext(1,44100*6,44100);voices=0;inMusic=k!=="effekter";sound=true;out_=null;fn();mix();inMusic=false;out[k]=rms(await audio.startRendering())}
  audio=real;const a=await(await fetch("music/dawn.mp3")).arrayBuffer(),d=await audio.decodeAudioData(a),x=d.getChannelData(0);let s=0;for(const v of x)s+=v*v;out.fil=+(10*Math.log10(s/x.length)+20*Math.log10(.36)).toFixed(1);return out})()`.replace('out_=null;','')))
 console.log(JSON.stringify(lv));console.log('fel',errors);await b.close()
})()
