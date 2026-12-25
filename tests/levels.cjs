// The drawing board for levels 1-23. Every level has a shape of its own; this file turns the drawings into PLATFORMS, MONSTERS,
// FEATURES and the golden eggs in development.html, checks them, and draws an overview. Afterwards run solve.cjs, solve-collector.cjs and solve-boss.cjs.
// One line per platform between the portals: height/width/monsters[/feature]. Smaller height = higher up. A leading > or < makes the gap before it
// longer or shorter. gap: how much of the safest jump a normal gap uses, beat: its rhythm from gap to gap. egg: [platform before the gap, up|down, bounce step type].
const fs=require('node:fs')
const D=[
{name:'Sunmeadow',beat:[1,0.8,1.2],idea:'soft steps up a hill and down again',gap:.46,m:['350/300/p','300/180/p','245/420/p','290/240/p','350/180/p','385/400/p']},
{name:'Dewdrop Trail',beat:[0.8,0.7,0.7,1.3,1],idea:'one long slide, then the climb out',gap:.42,m:['280/260/p','340/230/p+p','400/220/p+p','450/330/p','360/210/p','265/260/p'],egg:[4,'up']},
{name:'Wind Bridges',beat:[1.3,0.75],idea:'swaying bridges between high and low banks',gap:.46,m:['240/230/p','380/300/p+p/m','230/220/p','390/260/Pp+p','250/210/p','340/250/P+p']},
{name:'Crown Gate',beat:[1,0.75,0.75,1.2,1.2,0.75,1.3],idea:'a pyramid with the crown at the top',gap:.47,m:['390/230/p','310/200/P+p','220/200/pP','130/330/p+P','220/200/p/m','310/200/Pp','400/230/p+p'],egg:[6,'down']},
{name:'Moonlit Shore',beat:[1.2,1,1,1.2],idea:'small stones right above the water',gap:.48,m:['420/170/b','<440/150/p','<425/240/bp+b/c','340/360/pb','440/160/b','<420/150/p+b','<440/240/pb/c']},
{name:'Silver Ravine',beat:[0.8,0.8,0.8,1.4,1,1],idea:'down into the ravine and up the far wall',gap:.56,m:['280/240/bp','370/190/b+p/c','460/180/p','470/350/bp+b','440/170/p/c','340/200/bp','230/230/b+p/c'],egg:[3,'down']},
{name:'Nightglade',beat:[1.2,0.85],idea:'two storeys: jump between canopy and floor',gap:.46,m:['230/220/b','360/210/pB+p/c','240/200/p','370/220/Pb/c','260/230/bp','>330/200/P+p','230/200/B+b','360/210/p/c']},
{name:'Moon Gate',beat:[1,0.8,0.8,0.8,0.8,1.1],idea:'a stairway to the moon and one great fall',gap:.42,m:['430/210/Pp','370/170/b+B/c','310/200/pP','250/180/B+p/c','190/170/b','130/320/pB','>420/200/B+b','340/220/Pb/c'],egg:[6,'up']},
{name:'Aster Garden',beat:[1.1,0.7,0.7,1.4],idea:'rolling hills with mushrooms in the hollows',gap:.52,m:['300/200/g','230/210/p+g','310/190/g+p','420/300/p/s','190/210/g+p','280/200/p+g','420/220/p/s','200/220/p+p']},
{name:'Comet Tail Path',beat:[1.2,0.7,0.7,0.7,0.7,0.7,1.5,0.8,1],idea:'down the tail of a comet, then thrown back to the top',gap:.46,m:['170/200/p','215/170/g+g','265/170/p+f','320/170/f','375/200/g+p','430/220/g/s','180/200/f+p','250/170/g','330/190/p+f'],egg:[3,'up',2]},
{name:'Nebula Grove',beat:[0.75,1.3,0.75,1.2],idea:'slender trunks of every height',gap:.48,m:['330/120/g+p','210/200/f/s','360/110/G+p','270/140/p','430/150/g+f','300/200/G/s','170/110/p+g','340/140/f+p','240/170/G']},
{name:'Comet Temple',beat:[1,0.7,0.7,1.3,1.1,1.1,1.3,0.7,0.7,1],idea:'a temple: broad steps, high hall, broad steps',gap:.42,m:['410/200/f','330/190/p+f','240/180/a','150/360/pg+p','150/200/f/s','150/360/Gf+G','240/180/a+p','330/200/g/s','410/190/P+f'],egg:[6,'down',3]},
{name:'Ember Pass',beat:[1.1,0.7,1,0.8,0.8],idea:'twin peaks with a hot valley between them',gap:.64,m:['230/170/f','160/150/g+f','>420/190/p+F','450/180/a//g','430/170/f+g','290/150/F+g','170/170/p','430/180/g+F//','440/200/Ff//','270/160/g']},
{name:'Lava Rift',beat:[1.15,0.8,1.25,0.8],idea:'wide gaps low over the lava',gap:.7,m:['430/170/F//g','390/180/g+f','440/150/p+F','400/320/ap+g','450/160/F//g','390/150/g+F','440/170/g//g','380/150/F+p','450/180/a+f','390/160/F']},
{name:'Ashen Woods',beat:[1.25,0.7],idea:'burnt trunks: long leaps, hard landings',gap:.58,m:['230/150/g','390/170/F+f','180/140/P//g','420/180/F+g','310/170/a','220/180/F+F','<400/150/G//g','270/150/f+F','<440/190/a+G/c','300/150/F'],egg:[6,'down']},
{name:'Phoenix Crater',beat:[0.8,0.8,0.8,1.1,0.7,0.7,0.7,1.2,0.9,0.9,1.2],idea:'up the rim, down into the crater, out on wings',gap:.6,m:['350/160/F+G','240/150/p//g','140/160/F+f','>450/170/a+F','465/150/G//g','450/160/F+P','465/180/a//g','330/140/F+g','220/150/P//g','130/170/G+F','300/160/G+f']},
{name:'Drift Harbor',beat:[1.35,0.6],idea:'pairs of piers, every other pair afloat',gap:.72,m:['300/180/b','290/200/P+G/m','170/150/p+b','170/330/Pb','400/190/g+p/m','400/150/B+p','220/160/a','210/180/p+B/m','390/170/P+g','380/150/P','270/170/b+p']},
{name:'Aurora Bridge',beat:[1.2,0.7,0.7,0.7,0.9,1.2,1.2,0.9,0.7,0.7,0.7,1.2],idea:'one great arch across the sky',gap:.62,m:['420/170/p+p','350/160/B/m','280/150/g+p','215/150/P+b','165/170/a','140/320/PG+b','165/150/P+p/m','215/150/G','280/160/p+a','350/160/B+p/m','420/170/p'],egg:[5,'down',0]},
{name:'Prism Storm',beat:[1,1,0.7,1.3],idea:'a lightning bolt: top to bottom and back',gap:.54,m:['190/170/P','400/160/p+B','180/150/g/m','410/330/bP','200/150/P+a','430/170/G+p/m','230/150/b','<420/160/p+P/c','190/160/G+B','390/170/p/m','220/150/a+P','400/160/g+p']},
{name:'Daydream Spire',beat:[1.35,0.75,0.75],idea:'three spires, each taller than the last',gap:.52,m:['420/170/B','320/150/p+G/m','240/150/a','430/160/b+P','310/150/p+G/c','190/150/a+P','<440/170/P/m','330/150/p+B','230/170/P','<160/200/b+p','>400/160/a+P','290/160/P+g/m']},
{name:'Void Shore',beat:[0.65,0.72,0.79,0.86,0.93,1,1.07,1.14,1.21,1.28,1.35,0.8,1],idea:'waves that grow until they break',gap:.6,m:['350/210/v','300/170/v+a/m','370/180/v','270/170/a/c','390/190/v+v','230/170/a+v/m','420/180/V','190/170/a+V/c','440/200/V+v','170/170/v','430/180/a+v','260/190/V+v'],egg:[11,'up',5]},
{name:'Shattered Orbit',beat:[1.2,0.7,0.7,1.1],idea:'round the orbit of a broken world',gap:.54,m:['250/210/v+v','170/160/a/c','130/180/V','150/160/v+V/m','230/170/a+v','340/190/V/c','430/160/a','465/340/V+v','440/170/v/m','350/160/a+V','240/190/v/c','160/160/a+v','290/200/V']},
{name:'Event Horizon',beat:[0.7,0.7,0.8,0.8,0.9,1,1.2,1.2,1,0.9,0.9,1,1.2],idea:'drawn down towards the hole, then the last climb',gap:.55,m:['140/200/V','180/160/a+V/m','240/180/v','310/160/a','390/190/V+v/c','460/170/a+V','470/360/V','450/160/V+v/m','350/180/a','250/160/a+v/c','150/190/V+V','>430/180/v','300/170/a+V'],egg:[12,'down',4]}
]
const STEP=1000/120,JUMP=[0,140,267,394],jumpsAt=i=>i>=7?3:i>=1?2:1
const reach=(jumps,rise)=>{let y=0,vy=-.82,x=0,used=1;for(let t=0;t<6000;t+=STEP){vy+=.0024*STEP;y+=vy*STEP;x+=.264*STEP;if(vy>=0&&used<jumps){vy=-.78;used++}if(vy>0&&y>=-rise)break}return x+26}
const P=[],M=[],F={},E={},bad=[]
D.forEach((L,i)=>{const n=i+1,J=jumpsAt(i),say=m=>bad.push('level '+n+' '+m)
 const rows=L.m.map(s=>{const [,mark,rest]=/^([<>]?)(.*)$/.exec(s),[y,w,word,own,gap]=rest.split('/');return{mark,y:+y,w:+w,word,own:own||'',vent:gap||''}})
 const all=[[-100,328,430]];let marks=['']
 rows.push({mark:'',y:328,w:520,last:1})
 rows.forEach((r,k)=>{const q=all.at(-1),rise=q[1]-r.y;if(rise>JUMP[J]*.72)say('climb '+rise+' before '+(k+1))
  const safe=reach(J,Math.max(rise,-120)),f=Math.min(.8,L.gap*L.beat[k%L.beat.length]*(r.mark==='>'?1.25:r.mark==='<'?.74:1))
  all.push([Math.round((q[0]+q[2]+Math.max(90,safe*f))*10)/10,r.y,r.w])})
 rows.pop();P.push(all);M.push(rows.map(r=>r.word).join(' '))
 const feat=[];rows.forEach((r,k)=>{const [g,air]=r.word.split('+')
  if(r.own)feat.push(r.own+(k+1));if(r.vent){feat.push('g'+(k+1));if(air)say('geyser under a flyer '+(k+1))}
  if(g.length>1&&r.w<195)say('narrow for two '+(k+1));if(new Set(g).size<g.length)say('twins '+(k+1))
  if(r.own==='s'&&(g.length>1||air||r.w<195))say('spring '+(k+1))
  if(i>=16&&i<20&&/f/i.test(r.word))say('fire in Dreamdrift')})
 if(feat.length)F[n]=feat.join(' ')
 if(L.egg){const [at,way,type]=L.egg,a=all[at],b=all[at+1],x=Math.round((a[0]+a[2]+b[0])/2),top=Math.min(a[1],b[1]),low=Math.max(a[1],b[1])
  const y=way==='up'?Math.max(-80,Math.round(low-34-JUMP[J]*(type===undefined?.86:1.05))):Math.min(535,Math.round(low-34+JUMP[J]*.76-26))
  const e={x,y};if(n>=12)e.shell=true
  if(type===3)e.fly=[[x-98,y,3],[x+98,y,3]];else if(type===4)e.fly=[[x+133,y-8,4]];else if(type!==undefined)e.fly=[[x+200,Math.round((y+top)/2)-30,type]]
  E[n]=e
  if(rows[at-1].own||rows[at]?.own||rows[at-1].vent)say('egg beside a feature')
  for(const p of all)if(x+62>p[0]&&x-72<p[0]+p[2]&&y+72>p[1]-60&&y-72<p[1]+90)say('egg in a platform')}
})
const list=o=>'{'+Object.entries(o).map(([k,v])=>k+':'+(typeof v==='string'?JSON.stringify(v):'{x:'+v.x+',y:'+v.y+(v.shell?',shell:true':'')+(v.fly?',fly:'+JSON.stringify(v.fly):'')+'}')).join(',\n ')+'}'
// overview
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="'+23*110+'" style="background:#1a1040">'
P.forEach((all,i)=>{const s=1700/9400,o=i*110+22,v=y=>o+(y+100)*.125
 svg+='<text x="4" y="'+(o+2)+'" fill="#fff" font-size="12" font-family="sans-serif">'+(i+1)+' '+D[i].name+' – '+D[i].idea+'  '+M[i].replace(/&/g,'')+'  '+(F[i+1]||'')+'</text>'
 for(const [x,y,w] of all)svg+='<rect x="'+(20+x*s)+'" y="'+v(y)+'" width="'+w*s+'" height="5" fill="#7fe6a0"/>'
 if(E[i+1])svg+='<circle cx="'+(20+E[i+1].x*s)+'" cy="'+v(E[i+1].y)+'" r="4" fill="#ffd24d"/>'})
fs.writeFileSync(require('node:os').tmpdir()+'/levels.svg',svg+'</svg>')
if(bad.length){console.log(bad.join('\n'));process.exit(1)}
let h=fs.readFileSync('development.html','utf8')
const swap=(from,to,text)=>{const a=h.indexOf(from),b=h.indexOf(to,a);if(a<0||b<0)throw Error(from);h=h.slice(0,a)+text+h.slice(b+to.length)}
swap('const PLATFORMS=[','\n];','const PLATFORMS=[\n'+P.map(p=>JSON.stringify(p)).join(',\n')+'\n];')
swap('const MONSTERS=[','\n];','const MONSTERS=[\n'+M.map(m=>JSON.stringify(m)).join(',\n')+'\n];')
swap('const FEATURES={','};','const FEATURES='+list(F)+';')
swap('const hunts={','\n};','const hunts='+list(E).replace(/}$/,'\n}')+';')
fs.writeFileSync('development.html',h)
console.log('written, lengths '+P.map(p=>Math.round(p.at(-1)[0])).join(' '))
