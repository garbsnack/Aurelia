// The game must run at the same speed on every screen refresh rate.

const run=require('./game.cjs')
run(()=>{sound=false;const o=[];const real=performance.now;for(const hz of [30,50,59.94,60,75,90,100,120,144,165,240,360]){startGame();loopScheduled=true;acc=0;runTime=0;let t=1000;last=t;const n=Math.round(hz*3);for(let i=0;i<n;i++){t+=1000/hz+(i%3-1)*.3;loop(t)}o.push(hz+' Hz: '+(runTime/(t-1000)).toFixed(3)+'x');active=false}for(const q of o){const v=+q.split(': ')[1].slice(0,-1);if(Math.abs(v-1)>.006)throw Error('clock '+q)}return o.join('\n')}).then(console.log)
