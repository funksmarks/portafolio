{
// ---------- proyectos ----------
const P=[
  {t:'Fragmentos',d:'Identidad visual · 2026',c:['#0f1b2d','#ee7d3b','#2b3d63']},
  {t:'Horizonte',d:'Sitio web interactivo · 2026',c:['#1b2740','#e0a15a','#6b84b0']},
  {t:'Eco',d:'App móvil · 2025',c:['#ee7d3b','#0f1b2d','#f4c9a6']},
  {t:'Ruido blanco',d:'Serie fotográfica · 2025',c:['#e8edf6','#0f1b2d','#8a97ad']}];
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
document.getElementById('grid').innerHTML=P.map((p,k)=>{const r=rnd(k*97+13);let sh='';
  for(let i=0;i<14;i++){const z=8+r()*22,x=40+r()*60,y=r()*90;sh+=`<i style="left:${x}%;top:${y}%;width:${z}%;aspect-ratio:1;background:${p.c[1+(i%2)]};transform:rotate(${r()*90}deg);opacity:${.5+r()*.5}"></i>`}
  return `<a class="card" href="#proyectos"><div class="thumb" style="background:${p.c[0]}">${sh}</div><div class="t"><h3>${p.t}</h3><span>${p.d}</span></div></a>`}).join('');

// ---------- hero: retrato ASCII ----------
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const img=new Image();img.src='img/retrato.webp';
const IW=900,IH=861,RAMP=" .'`,:;-~=+*cxoO%#@",CODE="01<>/{}[];=$#_*";
let W=0,H=0,dpr=1,fig,cols,rows,cw,chh,cells=[],asc,actx;
let t0=performance.now(),introEnd=0,glitched=[];
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};
const rc=()=>CODE[Math.random()*CODE.length|0];

function layout(){
  dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;
  let h,x;
  if(W>900){h=Math.min(H*.92,W*.6*IH/IW);const L=Math.max(W*.05,(W-1240)/2),fw=h*IW/IH;x=Math.min(W*.6,Math.max(W*.5,L+430+fw*.3))-fw*.5}
  else{h=Math.min(H*.64,W*1.05*IH/IW);x=W*.42-h*IW/IH*.5}
  fig={x,y:H-h,w:h*IW/IH,h};
  rows=Math.round(Math.max(64,Math.min(150,h/6.2)));chh=h/rows;cw=chh*.6;cols=Math.ceil(fig.w/cw);
  const o=mk(cols,rows),g=o.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,cols,rows);
  const d=g.getImageData(0,0,cols,rows).data,now=(performance.now()-t0)/1000,done=introEnd&&now>introEnd;
  const Ls=[];for(let k=0;k<cols*rows;k++)if(d[k*4+3]>100)Ls.push((d[k*4]*.3+d[k*4+1]*.59+d[k*4+2]*.11)/255);
  Ls.sort((a,b)=>a-b);const lo=Ls[Ls.length*.03|0]||0,hi=Ls[Ls.length*.995|0]||1;
  cells=[];let mx=0;
  for(let k=0;k<cols*rows;k++){
    const al=d[k*4+3]/255,l=(d[k*4]*.3+d[k*4+1]*.59+d[k*4+2]*.11)/255;
    if(al<.4){cells.push(null);continue}
    let v=Math.max(0,Math.min(1,(l-lo)/(hi-lo)));v=Math.pow(v,1.25);
    if(v<.05&&Math.random()<.85){cells.push(null);continue}
    const fx=(k%cols)/cols,fy=((k/cols)|0)/rows,dd=Math.hypot((fx-.466)/.5,(fy-.4)/.66);
    if(dd>.7&&Math.random()<(dd-.7)/.3){cells.push(null);continue}
    if(fy>.68&&v<.2&&Math.random()<.6){cells.push(null);continue}
    const i=1+Math.round(v*(RAMP.length-2));
    const rev=done?-1:now+.15+(((k/cols)|0)/rows)*1.4+Math.random()*.5;mx=Math.max(mx,rev);
    cells.push({i,v,rev,g:null});
  }
  if(!done)introEnd=mx+.1;
  asc=mk(fig.w*dpr,fig.h*dpr);actx=asc.getContext('2d');actx.scale(dpr,dpr);
  actx.font=`500 ${chh*1.02}px "JetBrains Mono",ui-monospace,monospace`;actx.textBaseline='top';
  glitched=[];drawAll(now);
}
function drawCell(k,t){
  const c=cells[k];const x=(k%cols)*cw,y=((k/cols)|0)*chh;
  actx.clearRect(x-.5,y-.5,cw+1,chh+1);if(!c)return;
  if(t<c.rev){if(t<c.rev-.5)return;actx.fillStyle='rgba(238,125,59,.55)';actx.fillText(rc(),x,y);return}
  if(c.g){actx.fillStyle='#ee7d3b';actx.fillText(c.g,x,y);return}
  const L=60+c.v*195|0;actx.fillStyle=`rgb(${L},${L},${Math.min(255,L+8)})`;actx.fillText(RAMP[c.i],x,y);
}
function drawAll(t){actx.clearRect(0,0,fig.w,fig.h);for(let k=0;k<cells.length;k++)if(cells[k])drawCell(k,t)}

function frame(now){
  const t=(now-t0)/1000;
  if(t<introEnd+.05)drawAll(t);
  else if(!reduce){
    const keep=[];for(const k of glitched){if(cells[k].ge<t){cells[k].g=null;drawCell(k,t)}else keep.push(k)}glitched=keep;
    const n=Math.max(4,cells.length*.003|0);
    for(let j=0;j<n;j++){const k=Math.random()*cells.length|0,c=cells[k];if(!c)continue;
      if(c.v>.3&&Math.random()<.15){c.g=rc();c.ge=t+.15+Math.random()*.6;glitched.push(k)}
      else{const b=c.i;c.i=Math.max(1,Math.min(RAMP.length-1,b+(Math.random()<.5?-1:1)));drawCell(k,t);c.i=b;continue}
      drawCell(k,t)}
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  ctx.drawImage(asc,fig.x,fig.y,fig.w,fig.h);
  requestAnimationFrame(frame);
}
function start(){layout();requestAnimationFrame(frame)}
img.onload=()=>{const f=document.fonts&&document.fonts.load?document.fonts.load('16px "JetBrains Mono"'):Promise.resolve();
  Promise.race([f,new Promise(r=>setTimeout(r,1200))]).then(start,start)};
let rt;const ro=new ResizeObserver(()=>{if(!cells.length)return;clearTimeout(rt);rt=setTimeout(layout,120)});ro.observe(cv);
}