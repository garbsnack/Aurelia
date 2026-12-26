// Practice, own keys and game controller. Run: node tests/practice.cjs
const run=require('./game.cjs')
;(async()=>{
 await run(async()=>{
  const $=s=>document.querySelector(s),ok=(c,m)=>{if(!c)throw Error(m)}
  const key=(type,k)=>dispatchEvent(new KeyboardEvent(type,{key:k,bubbles:true}))
  $('#practice').click();ok($('#practiceView'),'list');ok(document.querySelectorAll('#practiceView [data-lv]').length===24,'24 levels')
  for(const i of [0,4,11,22,23]){
   if(!$('#practiceView'))$('#plist').click()
   $('#practiceView [data-lv="'+i+'"]').click()
   ok(practice===i&&level===i&&assisted&&!paused&&active,'go '+i);ok(!!boss===(i===23),'boss '+i)
   ok($('#records').textContent.startsWith('PRACTICE '+(i+1)),'label')
  }
  practiceGo(4);runTime=9000;practiceDone();ok(level===4&&runTime===0&&practice===4&&active,'repeat')
  $('#plist').click();ok(paused,'list pauses');$('#practiceBack').click();ok(!paused,'resume')
  startGame();ok(practice===-1&&level===0&&assisted===testRun,'full run again')
  console.log('practice OK')
  ok(mapKey('a')==='a'&&mapKey(' ')===' ','default keys')
  ok(bindKey('jump','k')&&mapKey('k')===' '&&mapKey(' ')===''&&mapKey('w')==='','rebind jump')
  ok(!bindKey('jump','r')&&!bindKey('jump','escape'),'reserved')
  ok(bindKey('fire','k')&&mapKey('k')==='enter'&&mainKey('jump')==='enter','swap')
  prefs.keys={};bindKey('jump','k');player.jumps=0;player.dying=0;player.dash=0;key('keydown','k');ok(player.jumps===1,'own key jumps');player.jumps=0;key('keydown',' ');ok(player.jumps===0,'old key quiet')
  bindKey('right','l');key('keydown','l');ok(kb.r,'right down');key('keyup','l');ok(!kb.r,'right up')
  prefs.keys={};console.log('keys OK')
  const pad={connected:true,axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false}))}
  navigator.getGamepads=()=>[pad]
  const set=(i,v)=>{pad.buttons[i].pressed=v;pollPad()}
  player.jumps=0;set(0,true);ok(player.jumps===1,'pad jump');pollPad();ok(player.jumps===1,'no repeat');set(0,false)
  set(15,true);ok(kb.r,'pad right');set(15,false);ok(!kb.r,'pad release')
  pad.axes[0]=-1;pollPad();ok(kb.l,'stick');pad.axes[0]=0;pollPad();ok(!kb.l,'stick release')
  set(2,true);ok(kb.fire,'fire');set(2,false);ok(!kb.fire,'fire off')
  set(9,true);ok(paused,'pause');set(9,false);set(9,true);ok(!paused,'resume');set(9,false)
  set(8,true);ok($('#confirmView'),'back asks');set(8,false);set(1,true);ok(!$('#confirmView')&&!paused,'B cancels');set(1,false)
  set(8,true);set(8,false);set(0,true);ok(!$('#confirmView'),'A takes cancel by default');set(0,false)
  console.log('gamepad OK')
 },'qa')
})()
