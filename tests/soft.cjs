// Renders every sound effect off line and reports how sharp it is: energy above 2.5 kHz, spectral centroid and peak.
const run=require('./game.cjs')
run(async()=>{
 const fft=(re,im)=>{const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j|=b;if(i<j){[re[i],re[j]]=[re[j],re[i]]}}for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l;for(let i=0;i<n;i+=l)for(let k=0;k<l/2;k++){const c=Math.cos(a*k),s=Math.sin(a*k),x=i+k,y=x+l/2,tr=re[y]*c-im[y]*s,ti=re[y]*s+im[y]*c;re[y]=re[x]-tr;im[y]=im[x]-ti;re[x]+=tr;im[x]+=ti}}}
 const list=['gem','jump','djump','boost','dash','lost','heart','open','spell','portal','death','respawn','upgrade','egg','eggs','win','spit','fire','land','spring','geyser','crack','step','locked','click','pause','resume'].map(k=>[k,()=>sfx(k)])
 list.push(['stomp1',()=>{stompAt=-1e9;stompSound()}],['stomp6',()=>{stompRun=5;stompAt=performance.now();stompSound()}])
 for(let i=0;i<6;i++)for(const w of['hit','die'])if(VOICE_OF[i][w])list.push(['m'+i+w,()=>VOICE_OF[i][w]()])
 const out={}
 for(const[name,play]of list){sound=false;audio=new OfflineAudioContext(1,44100*3,44100);sound=true;voices=0;play()
  const d=(await audio.startRendering()).getChannelData(0),N=1<<17,re=new Float64Array(N),im=new Float64Array(N);let peak=0;for(let i=0;i<d.length;i++){peak=Math.max(peak,Math.abs(d[i]));if(i<N)re[i]=d[i]}
  fft(re,im);let all=0,hi=0,cen=0;for(let k=1;k<N/2;k++){const f=k*44100/N,p=re[k]*re[k]+im[k]*im[k];all+=p;cen+=f*p;if(f>2500)hi+=p}
  if(all)out[name]=[+(100*hi/all).toFixed(1),Math.round(cen/all),+peak.toFixed(2)]}
 return out
},'qa').then(r=>console.log(JSON.stringify(r)))
