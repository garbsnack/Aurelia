// The stars on the cape: nine of them, inside the cloth, clear of the body and without jumps, in every pose. usage: node tests/cape.cjs
const run=require('./game.cjs'),fs=require('node:fs')
run(()=>{__AMELYNE_QA_SET_LEVEL__(1);active=false;const g=ctx,real={},seen={path:null,stars:[],cur:null}
 for(const k of ['beginPath','moveTo','lineTo','bezierCurveTo','quadraticCurveTo','closePath','stroke','fill'])real[k]=g[k].bind(g)
 let path,star,cape
 g.beginPath=()=>{path=new Path2D();star=[];real.beginPath()}
 for(const k of ['moveTo','bezierCurveTo','quadraticCurveTo','closePath'])g[k]=(...a)=>{path[k](...a);real[k](...a)}
 g.lineTo=(x,y)=>{path.lineTo(x,y);star.push([x,y]);real.lineTo(x,y)}
 g.stroke=()=>{cape=path;real.stroke()};g.fill=()=>{if(star.length===8)seen.stars.push(star);real.fill()}
 const out={frames:0,count:new Set(),outside:0,hidden:0,jump:0}
 g.setTransform(1,0,0,1,0,0)
 for(const cx of [0,.25,.5,.75,1])for(const cy of [-1,-.5,0,.5,1])for(const chain of [0,2,4,5]){let last=null
  for(let t=0;t<700;t+=8.33){seen.stars=[];player.chain=chain;drawCape(cx,cy,t);out.frames++;out.count.add(seen.stars.length)
   const mid=seen.stars.map(s=>[(s[0][0]+s[4][0])/2,(s[2][1]+s[6][1])/2])
   for(const s of seen.stars)for(const k of [0,2,4,6]){const[x,y]=s[k];if(!g.isPointInPath(cape,x,y)){out.outside++;const key=seen.stars.indexOf(s)+':'+cx;(out.where??={})[key]=(out.where[key]||0)+1};if((x/22)**2+(y/25)**2<1)out.hidden++}
   if(last)mid.forEach((p,i)=>out.jump=Math.max(out.jump,Math.hypot(p[0]-last[i][0],p[1]-last[i][1])));last=mid}}
 out.count=[...out.count]
 // a picture of five poses for the eye
 for(const k in real)delete g[k];canvas.width=1500;canvas.height=600;g.setTransform(1,0,0,1,0,0);g.fillStyle='#b98ac8';g.fillRect(0,0,1500,600)
 ;[[0,0,0,0],[.5,0,200,2],[1,0,400,4],[1,-1,600,5],[1,1,800,3]].forEach((q,i)=>{for(const [y,dt] of [[200,0],[450,137]]){g.save();g.translate(220+i*290,y);g.scale(3.6,3.6);player.chain=q[3];drawCape(q[0],q[1],q[2]+dt);g.fillStyle='#ffe0f4';g.beginPath();g.ellipse(0,0,22,25,0,0,7);g.fill();g.restore()}})
 return{...out,png:canvas.toDataURL()}},'qa').then(({png,...o})=>{fs.writeFileSync(require('node:os').tmpdir()+'/cape.png',Buffer.from(png.split(',')[1],'base64'));console.log(JSON.stringify(o));if(o.count.join()!=='9'||o.outside||o.jump>2.5)process.exit(1)})
