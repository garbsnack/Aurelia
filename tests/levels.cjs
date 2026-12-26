// The drawing board for levels 1-23. Every level has a shape of its own; this file turns the drawings into PLATFORMS, MONSTERS,
// FEATURES and the golden eggs in development.html, checks them, and draws an overview. Afterwards run solve.cjs, solve-collector.cjs and solve-boss.cjs.
// One line per platform between the portals: height/width/monsters[/feature]. Smaller height = higher up. A leading > or < makes the gap before it
// longer or shorter, ^ makes it a canyon that only the mushroom in front of it can clear. gap: how much of the safest jump a normal gap uses, beat: its rhythm from gap to gap. egg, flag and heart: [platform, sideways from its middle or 'gap' for the gap after it, height, guards and steps as [sideways, height, kind]].
// A heart written [platform,'dip'] hangs under the gap after that platform. Shells (dash only) from level 12.
const fs=require('node:fs')
const D=[
{name:'Sunmeadow',beat:[1,0.8,1.2],idea:'soft steps up a hill and down again',gap:.46,m:['350/300/p','300/180/p','245/420/.','290/240/p','350/180/p','385/400/p']},
{name:'Dewdrop Trail',beat:[0.8,0.7,0.7,1.3,1],idea:'one long slide, then the climb out',gap:.42,m:['280/260/p','340/230/p+p','400/220/p+p','450/330/p','360/210/p','265/260/p'],egg:[4,-60,-70,[170,150,'p']]},
{name:'Wind Bridges',beat:[1.3,0.75],idea:'swaying bridges between high and low banks',gap:.39,m:['240/230/p+p','380/300/p/m','260/220/.','400/260/Pp+p','280/210/p','340/250/P+p'],flag:[4,-30,-98,[160,130,'p']],heart:[2,'dip']},
{name:'Crown Gate',beat:[1,0.75,0.75,1.2,1.2,0.75,1.3],idea:'a pyramid with the crown at the top',gap:.51,m:['390/230/p','310/200/P+p','220/200/pP','130/330/p+P','220/200/p/m','310/200/Pp','400/230/p+p'],egg:[7,0,562,[-76,546,'p'],[76,546,'p']]},
{name:'Moonlit Shore',beat:[1.2,1,1,1.2],idea:'small stones right above the water',gap:.51,m:['420/170/b','<440/150/p','<425/240/bp+b/c','340/360/pb','440/160/b','<420/150/p+b','<440/240/pb/c']},
{name:'Silver Ravine',beat:[0.8,0.8,0.8,1.4,1,1],idea:'down into the ravine and up the far wall',gap:.62,m:['280/240/bp','370/190/b+p/c','460/180/p','470/350/bp+b','440/170/p/c','340/200/bp','230/260/b+p'],egg:[4,100,580,[-78,570,'b'],[78,570,'b']],heart:[1,'dip']},
{name:'Nightglade',beat:[1.2,0.85],idea:'two storeys: jump between canopy and floor',gap:.49,m:['230/220/b','360/210/pB+p/c','240/200/p','370/220/Pb/c','260/230/bp','>330/200/P+p','230/200/B+b','360/210/p/c'],flag:[6,0,530,[-80,520,'b']]},
{name:'Moon Gate',beat:[1,0.8,0.8,0.8,0.8,1.1],idea:'a stairway to the moon and one great fall',gap:.60,m:['430/210/Pp','370/170/b+B/c','310/200/pP','250/180/B+p/c','190/170/b','130/320/pB','>420/200/B+b','340/220/Pb/c'],egg:[7,0,570,[-78,560,'b'],[78,560,'b']]},
{name:'Aster Garden',beat:[1.1,0.7,0.7,1.4],idea:'rolling hills with mushrooms in the hollows',gap:.52,m:['300/200/g','230/210/f','310/190/g+f','420/300/g/s','^190/210/g+f','280/200/f+g','420/220/f/s','^200/220/g+f'],heart:[7,60,30]},
{name:'Comet Tail Path',beat:[1.2,0.7,0.7,0.7,0.7,0.7,1.5,0.8,1],idea:'down the tail of a comet, then thrown back to the top',gap:.46,m:['170/200/f','215/170/g+f','265/170/f+g','320/170/g','375/200/f+g','430/220/g/s','^180/200/f+g','250/170/g','330/190/f+g'],egg:[6,-60,-95]},
{name:'Nebula Grove',beat:[0.75,1.3,0.75,1.2],idea:'slender trunks of every height',gap:.44,m:['330/120/g','210/200/f+g','330/110/G','400/140/f','430/210/G/s','^230/200/f+G','170/110/g+f','340/140/f+g','240/220/G+f'],flag:[5,-70,-90]},
{name:'Comet Temple',beat:[1,0.7,0.7,1.3,1.1,1.1,1.3,0.7,0.7,1],idea:'a temple: broad steps, high hall, broad steps',gap:.40,m:['410/200/f','330/190/g+f','240/180/a','150/360/gf+g','150/200/f','150/360/Gf+G','240/180/a+f','330/200/g','410/190/f+G'],egg:[8,'gap',552,[-60,552,'g'],[60,552,'g']],heart:[5,'dip']},
{name:'Ember Pass',beat:[1.1,0.7,1,0.8,0.8],idea:'twin peaks with a hot valley between them',gap:.60,m:['230/170/f','160/150/g+f','>420/190/F+f','450/180/a//g','430/170/f+g','290/150/g','170/170/f','430/180/g+f','440/200/aF','270/160/g']},
{name:'Lava Rift',beat:[1.15,0.8,1.25,0.8],idea:'wide gaps low over the lava',gap:.69,m:['430/170/f//g','390/180/g+f','440/150/f','400/320/ag+f','450/160/F','390/150/g+f','440/170/g//g','380/150/F+g','450/180/a+f','390/160/F']},
{name:'Ashen Woods',beat:[1.25,0.7],idea:'burnt trunks: long leaps, hard landings',gap:.72,m:['230/150/g+f','390/170/F+f','180/140/g//g','420/180/f+g','310/170/a+g','220/180/F//g','<400/150/G//g','270/150/f+F','<440/190/a+G/c','300/150/F'],egg:[7,0,562],flag:[4,0,560,[84,548,'g']],heart:[8,'dip']},
{name:'Phoenix Crater',beat:[0.8,0.8,0.8,1.1,0.7,0.7,0.7,1.2,0.9,0.9,1.2],idea:'up the rim, down into the crater, out on wings',gap:.59,m:['350/160/F+g','240/150/f//g','140/160/F+f','>450/170/a+F','465/150/G//g','450/160/F+g','465/180/a','330/140/F+G','220/150/f//g','130/170/G+F','300/160/a+F']},
{name:'Drift Harbor',beat:[1.35,0.6],idea:'pairs of piers, every other pair afloat',gap:.51,m:['300/180/B','290/200/P+G/m','170/150/a+B','170/330/PB','400/190/G+P/m','400/150/A+B','220/160/a','210/180/P+B/m','390/170/G+a','380/150/B','270/170/A+P']},
{name:'Aurora Bridge',beat:[1.2,0.7,0.7,0.7,0.9,1.2,1.2,0.9,0.7,0.7,0.7,1.2],idea:'one great arch across the sky',gap:.58,m:['420/170/G+B','350/160/A/m','280/150/B+P','215/150/G+a','165/170/a+B','140/320/PG+B','165/150/A+G/m','215/150/B','280/160/G+a','350/160/B+P/m','420/170/A'],egg:[6,'gap',420,[-120,330,'P']],heart:[9,'dip']},
{name:'Prism Storm',beat:[1,1,0.7,1.3],idea:'a lightning bolt: top to bottom and back',gap:.55,m:['190/170/B+P','400/160/A+G','180/150/G+B/m','410/330/BA','200/150/P+a','430/170/G+B/m','230/150/A','<420/160/B+P/c','190/160/G+A','390/170/a+B/m','220/150/A+G','400/160/B+G'],flag:[4,-40,600,[-120,588,'G'],[40,588,'G']]},
{name:'Daydream Spire',beat:[1.35,0.75,0.75],idea:'three spires, each taller than the last',gap:.56,m:['420/170/B+G','320/150/A+B/m','240/150/a','430/160/G+P','310/150/B+G/c','190/150/A+B','<440/170/P+a/m','330/150/G+B','230/170/A','<160/200/B+G','>400/160/a+P','290/160/G+A/m'],heart:[3,'dip']},
{name:'Void Shore',beat:[0.65,0.72,0.79,0.86,0.93,1,1.07,1.14,1.21,1.28,1.35,0.8,1],idea:'waves that grow until they break',gap:.58,m:['350/210/v','300/170/v+a/m','370/180/a','270/170/V/c','390/190/v+V','230/170/a+v/m','420/180/V','190/170/a+V/c','440/240/V','215/170/A','430/180/a+V','260/190/V+A'],egg:[9,-40,-95,[190,110,'v']]},
{name:'Shattered Orbit',beat:[1.2,0.7,0.7,1.1],idea:'round the orbit of a broken world',gap:.66,m:['250/210/V+v','170/190/A','130/210/V','150/160/a+V/m','230/170/A+v','340/190/V/c','430/160/A','465/340/Va+V','440/170/V/m','350/160/a+V','240/190/V/c','160/160/A+V','290/200/V']},
{name:'Event Horizon',beat:[0.7,0.7,0.8,0.8,0.9,1,1.2,1.2,1,0.9,0.9,1,1.2],idea:'drawn down towards the hole, then the last climb',gap:.78,m:['140/170/V','180/150/A+V/m','240/150/V','310/150/A','390/160/V+a/c','460/150/A','470/360/Va+V','450/150/V+A/m','350/150/A','250/150/a+V/c','150/160/V+V','>430/150/A','300/150/A+V'],egg:[7,0,582,[-80,570,'a'],[80,570,'a']],flag:[9,-40,600,[-120,588,'V'],[40,588,'V']],heart:[2,'dip']}
]
const STEP=1000/120,JUMP=[0,140,267,394],jumpsAt=i=>i>=7?3:i>=1?2:1
const reach=(jumps,rise)=>{let y=0,vy=-.82,x=0,used=1;for(let t=0;t<6000;t+=STEP){vy+=.0024*STEP;y+=vy*STEP;x+=.264*STEP;if(vy>=0&&used<jumps){vy=-.78;used++}if(vy>0&&y>=-rise)break}return x+26}
// the same jump at full speed, three links
const run=(jumps,rise)=>(342+(jumps-1)*325+Math.sqrt(Math.max(0,JUMP[jumps]-rise)*2/.0024))*.264*1.38+26,CANYON=545
const K={},H={}
const P=[],M=[],F={},E={},bad=[]
D.forEach((L,i)=>{const n=i+1,J=jumpsAt(i),say=m=>bad.push('level '+n+' '+m)
 const rows=L.m.map(s=>{const [,mark,rest]=/^([<>^]?)(.*)$/.exec(s),[y,w,word,own,gap]=rest.split('/');return{mark,y:+y,w:+w,word,own:own||'',vent:gap||''}})
 const all=[[-100,328,430]];let marks=['']
 rows.push({mark:'',y:328,w:520,last:1})
 rows.forEach((r,k)=>{const q=all.at(-1),rise=q[1]-r.y;if(rise>JUMP[J]*.72)say('climb '+rise+' before '+(k+1))
  if(r.mark==='^'){if(rows[k-1].own!=='s')say('canyon without a mushroom '+(k+1));if(run(J,rise)>CANYON-8)say('canyon can be jumped '+(k+1))}
  const safe=reach(J,Math.max(rise,-120)),f=Math.min(.8,L.gap*L.beat[k%L.beat.length]*(r.mark==='>'?1.25:r.mark==='<'?.74:1))
  all.push([Math.round((q[0]+q[2]+(r.mark==='^'?CANYON:Math.max(90,safe*f)))*10)/10,r.y,r.w])})
 rows.pop();P.push(all);M.push(rows.map(r=>r.word).join(' '))
 const feat=[];rows.forEach((r,k)=>{const [g,air]=r.word.split('+')
  if(r.own)feat.push(r.own+(k+1));if(r.vent){feat.push('g'+(k+1));if(air)say('geyser under a flyer '+(k+1))}
  if(g.length>1&&r.w<195)say('narrow for two '+(k+1));if(new Set(g).size<g.length)say('twins '+(k+1))
  if(r.own==='s'&&(g.length>1||air||r.w<195))say('spring '+(k+1))
  if(i>=16&&i<20&&/[fpbg]/.test(r.word))say('only upgraded monsters and armour in Dreamdrift')})
 if(feat.length)F[n]=feat.join(' ')
 const spot=(what,[at,dx,y,...fly])=>{const a=all[at],b=all[at+1],low=Math.max(a[1],b[1]),mid=dx==='gap'||dx==='dip'?(a[0]+a[2]+b[0])/2:a[0]+a[2]/2+dx,x=Math.round(mid)
  if(dx==='dip')y=Math.min(500,low+62)
  for(const p of all)if(x+20>p[0]&&x-20<p[0]+p[2]&&y+20>p[1]-46&&y-20<p[1]+72)say(what+' in a platform')
  if(dx==='dip'&&(rows[at-1].vent))say(what+' in a geyser')
  return{x,y,...(fly.length?{fly:fly.map(([u,v,c])=>[x+u,v,c])}:{})}}
 if(L.egg){E[n]=spot('egg',L.egg);if(n>=12)E[n].shell=true}
 if(L.flag){K[n]={...spot('flag',L.flag),on:L.flag[0]};if(rows[L.flag[0]-1].own&&rows[L.flag[0]-1].own!=='s'){const k=[L.flag[0]-1,L.flag[0]+1].find(k=>k>0&&!rows[k-1]?.own);K[n].on=k}}
 if(L.heart){const h=spot('heart',L.heart);H[n]=[h.x,h.y]}
})
const list=o=>'{'+Object.entries(o).map(([k,v])=>k+':'+JSON.stringify(v).replace(/"([a-z]+)":/g,'$1:')).join(',\n ')+'}'
// overview
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="'+23*110+'" style="background:#1a1040">'
P.forEach((all,i)=>{const s=1700/9400,o=i*110+22,v=y=>o+(y+100)*.125
 svg+='<text x="4" y="'+(o+2)+'" fill="#fff" font-size="12" font-family="sans-serif">'+(i+1)+' '+D[i].name+' – '+D[i].idea+'  '+M[i].replace(/&/g,'')+'  '+(F[i+1]||'')+'</text>'
 for(const [x,y,w] of all)svg+='<rect x="'+(20+x*s)+'" y="'+v(y)+'" width="'+w*s+'" height="5" fill="#7fe6a0"/>'
 for(const [o2,c] of [[K,'#7dffb0'],[H,'#ff5a7a']]){const q=o2[i+1];if(q)svg+='<circle cx="'+(20+(q.x??q[0])*s)+'" cy="'+v(q.y??q[1])+'" r="4" fill="'+c+'"/>'}
 if(E[i+1])svg+='<circle cx="'+(20+E[i+1].x*s)+'" cy="'+v(E[i+1].y)+'" r="4" fill="#ffd24d"/>'})
fs.writeFileSync(require('node:os').tmpdir()+'/levels.svg',svg+'</svg>')
if(bad.length){console.log(bad.join('\n'));process.exit(1)}
let h=fs.readFileSync('development.html','utf8')
const swap=(from,to,text)=>{const a=h.indexOf(from),b=h.indexOf(to,a);if(a<0||b<0)throw Error(from);h=h.slice(0,a)+text+h.slice(b+to.length)}
swap('const PLATFORMS=[','\n];','const PLATFORMS=[\n'+P.map(p=>JSON.stringify(p)).join(',\n')+'\n];')
swap('const MONSTERS=[','\n];','const MONSTERS=[\n'+M.map(m=>JSON.stringify(m)).join(',\n')+'\n];')
swap('const FEATURES={','};','const FEATURES='+list(F)+';')
swap('const FLAGS={','\n};','const FLAGS='+list(K).replace(/}$/,'\n}')+';')
swap('const HEARTS={','\n};','const HEARTS='+list(H).replace(/}$/,'\n}')+';')
swap('const hunts={','\n};','const hunts='+list(E).replace(/}$/,'\n}')+';')
fs.writeFileSync('development.html',h)
console.log('written, lengths '+P.map(p=>Math.round(p.at(-1)[0])).join(' '))
