// Builds one upload file per game site from development.html.  node tools/portals.cjs
// GameDistribution and GameMonetize need their game id: GD_ID=... GM_ID=... node tools/portals.cjs
const fs=require('node:fs'),cp=require('node:child_process')
const src=fs.readFileSync('development.html','utf8')
// shared by every site with a kit: tell the site when she is actually playing
const WATCH=`let playing=false;setInterval(()=>{const now=!!window.__amState?.();if(now!==playing){playing=now;try{now?start():stop()}catch(_){}}},200);`
const ad=on=>`window.__amAd&&window.__amAd(${on});`
const SITES={
crazygames:`<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>
<script>(()=>{let sdk=null;const ready=(async()=>{await window.CrazyGames.SDK.init();sdk=window.CrazyGames.SDK;sdk.game.loadingStart?.();sdk.game.loadingStop?.()})().catch(()=>{sdk=null});
const start=()=>sdk?.game.gameplayStart(),stop=()=>sdk?.game.gameplayStop();${WATCH}
const show=(type,won,lost)=>{if(!sdk){lost();return}try{sdk.ad.requestAd(type,{adStarted:()=>{${ad(true)}},adFinished:()=>{${ad(false)}won()},adError:()=>{${ad(false)}lost()}})}catch(_){lost()}};
window.__plat={interstitial:(n,done)=>show("midgame",done,done),rewarded:(ok,no)=>show("rewarded",ok,no)}})();</script>`,
poki:`<script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>
<script>(()=>{let sdk=null;if(window.PokiSDK)window.PokiSDK.init().then(()=>{sdk=window.PokiSDK;sdk.gameLoadingFinished()}).catch(()=>{sdk=window.PokiSDK;sdk.gameLoadingFinished()});
const start=()=>sdk?.gameplayStart(),stop=()=>sdk?.gameplayStop();${WATCH}
window.__plat={interstitial:(n,done)=>{if(!sdk){done();return}sdk.commercialBreak(()=>{${ad(true)}}).then(()=>{${ad(false)}done()},()=>{${ad(false)}done()})},
rewarded:(ok,no)=>{if(!sdk){no();return}sdk.rewardedBreak({onStart:()=>{${ad(true)}}}).then(won=>{${ad(false)}won?ok():no()},()=>{${ad(false)}no()})}}})();</script>`,
gamedistribution:`<script>(()=>{let waiting=null,earned=false;const end=()=>{const w=waiting;waiting=null;w&&w(earned)};
window.GD_OPTIONS={gameId:"__GD_ID__",onEvent:e=>{if(e.name==="SDK_GAME_PAUSE"){${ad(true)}}else if(e.name==="SDK_GAME_START"){${ad(false)}end()}else if(e.name==="SDK_REWARDED_WATCH_COMPLETE")earned=true}};
const show=(type,done)=>{if(!window.gdsdk){done(false);return}waiting=done;earned=false;Promise.resolve(type?window.gdsdk.showAd(type):window.gdsdk.showAd()).then(()=>setTimeout(end,500),()=>{${ad(false)}end()})};
window.__plat={interstitial:(n,done)=>show(null,()=>done()),rewarded:(ok,no)=>show("rewarded",won=>won?ok():no())};
const s=document.createElement("script");s.id="gamedistribution-jssdk";s.src="https://html5.api.gamedistribution.com/main.min.js";document.head.appendChild(s)})();</script>`,
// this kit has no rewarded ads: going on where she fell costs an ordinary break
gamemonetize:`<script>(()=>{let waiting=null,shown=false;const end=()=>{const w=waiting;waiting=null;w&&w(shown)};
window.SDK_OPTIONS={gameId:"__GM_ID__",onEvent:e=>{if(e.name==="SDK_GAME_PAUSE"){shown=true;${ad(true)}}else if(e.name==="SDK_GAME_START"){${ad(false)}end()}}};
const show=done=>{if(!window.sdk?.showBanner){done(false);return}waiting=done;shown=false;window.sdk.showBanner();setTimeout(()=>{if(!shown)end()},4000)};
window.__plat={interstitial:(n,done)=>show(()=>done()),rewarded:(ok,no)=>show(won=>won?ok():no())};
const s=document.createElement("script");s.src="https://api.gamemonetize.com/sdk.js";document.head.appendChild(s)})();</script>`,
// itch.io, Newgrounds, Y8 and other sites without a kit: the plain game, continuing is free
plain:''}
const rep=(s,from,to)=>{if(s.split(from).length!==2)throw Error('expected once: '+from);return s.replace(from,()=>to)}
fs.rmSync('portals',{recursive:true,force:true})
for(const [site,head] of Object.entries(SITES)){
 let s=src
 // no address-bar cheats, no calls to our own server
 s=rep(s,'const testRun=["qa","admin","debug","test"].some(k=>new URLSearchParams(location.search).has(k))','const testRun=false')
 s=rep(s,'if(new URLSearchParams(location.search).has("admin")){','if(false){')
 s=s.replace(/const SUPA_URL="[^"]*",SUPA_KEY="[^"]*"/,'const SUPA_URL="",SUPA_KEY=""')
 s=rep(s,'window.__amState=()=>active&&!paused&&!adOpen;','window.__amState=()=>active&&!paused&&!adOpen;window.__amAd=on=>{adOpen=on;if(on){resetRunInput();stopMusic();audio?.suspend()}else audio?.resume()};')
 s=rep(s,'else retryCheckpoint()}','else adBreakAt("retry",retryCheckpoint,180000)}')
 s=rep(s,'</head>','<style>#toplist{display:none!important}</style>\n'+head.replace('__GD_ID__',process.env.GD_ID||'PUT-GAME-ID-HERE').replace('__GM_ID__',process.env.GM_ID||'PUT-GAME-ID-HERE')+'\n</head>')
 fs.mkdirSync('portals/'+site,{recursive:true})
 fs.writeFileSync('portals/'+site+'/index.html',s)
 fs.cpSync('music','portals/'+site+'/music',{recursive:true})
 cp.execSync('zip -q -r -X ../amelyne-'+site+'.zip index.html music',{cwd:'portals/'+site})
 console.log(site,Math.round(fs.statSync('portals/amelyne-'+site+'.zip').size/1024)+' kB')
}
