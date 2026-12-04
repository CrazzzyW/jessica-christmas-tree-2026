'use strict';
const treeCanvas=document.getElementById('tree');
const ctx=treeCanvas.getContext('2d');
ctx.scale(2,2);
let seed=20261225;
const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const range=(a,b)=>a+rand()*(b-a);
const circle=(c,x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();};
function line(x,y,ex,ey,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ex,ey);ctx.stroke();}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');circle(c,x,y,r,g);}
// All decoration is drawn locally; no remote graphics or tracking are needed.
glow(ctx,350,382,302,'#6b8c3d12');
ctx.save();ctx.translate(350,677);ctx.scale(1,.16);glow(ctx,0,0,280,'#9ebc7b26');ctx.restore();
const trunk=ctx.createLinearGradient(331,0,369,0);trunk.addColorStop(0,'#271d14');trunk.addColorStop(.5,'#69513a');trunk.addColorStop(1,'#261d12');ctx.fillStyle=trunk;ctx.fillRect(333,555,34,104);
// Back-to-front tiers give the evergreen a dimensional silhouette.
for(let tier=9;tier>=0;tier--){
 const top=92+tier*45,base=top+125,width=34+tier*22;
 const fill=ctx.createLinearGradient(350-width,top,350+width,base);fill.addColorStop(0,'#14573e');fill.addColorStop(.47,'#164c34');fill.addColorStop(1,'#062e24');
 ctx.beginPath();ctx.moveTo(350,top-30);
 for(let k=0;k<=10;k++){const t=k/10;ctx.lineTo(350-width*t-range(0,8),top+t*125+(k%2?9:0));}
 for(let k=0;k<=16;k++){const t=k/16;ctx.lineTo(350-width+2*width*t,base+(k%2?range(7,17):range(-4,4)));}
 for(let k=10;k>=0;k--){const t=k/10;ctx.lineTo(350+width*t+range(0,8),top+t*125+(k%2?9:0));}
 ctx.closePath();ctx.fillStyle=fill;ctx.fill();
 for(let b=0;b<23;b++){
  const side=b%2?1:-1,level=range(.12,1),sy=top+level*105-16;
  const ex=350+side*width*level*range(.66,1.03),ey=sy+range(25,53);const sx=350+side*range(0,15);
  line(sx,sy,ex,ey,'#1a4b34',2);
  for(let n=0;n<34;n++){
   const t=n/34,px=sx+(ex-sx)*t,py=sy+(ey-sy)*t;
   const len=range(8,23)*(1-t*.4);const light=range(23,43);
   line(px,py,px+side*len*.8,py-len*.6,`hsla(${range(135,158)},${range(27,43)}%,${light}%,.78)`,range(.5,1.2));
   line(px,py,px+side*len*.6,py+len*.47,`hsla(152,34%,${light*.7}%,.85)`,.8);
  }
 }
}
// A fine gold garland winds around the front of the tree.
const bulbs=[];const colors=['#ffb45e','#ff5967','#71d5c1','#91bfff','#e7cb76'];
for(let row=0;row<6;row++){
 const cy=164+row*75,w=35+row*32;ctx.beginPath();
 for(let n=0;n<=100;n++){const t=n/100,x=350-w+2*w*t,y=cy+Math.sin(t*Math.PI)*30;if(!n)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
 ctx.strokeStyle='#b6a16788';ctx.lineWidth=1.25;ctx.stroke();
 const count=5+row*3;
 for(let n=0;n<count;n++){const t=(n+.25)/count;bulbs.push({x:350-w+2*w*t,y:cy+Math.sin(t*Math.PI)*30,r:range(2.4,3.6),color:colors[(n+row*2)%5],phase:row*.55+n*.66});}
}
function bauble(x,y,r,color){
 line(x,y-r-10,x,y-r,'#b6a36c',.8);ctx.fillStyle='#bba471';ctx.fillRect(x-r*.3,y-r-3,r*.6,5);
 const g=ctx.createRadialGradient(x-r*.32,y-r*.42,r*.03,x+r*.22,y+r*.2,r*1.2);g.addColorStop(0,'#fff1c4');g.addColorStop(.19,color);g.addColorStop(.68,color);g.addColorStop(1,'#061716');circle(ctx,x,y,r,g);circle(ctx,x-r*.35,y-r*.4,r*.16,'#fff7db88');
}
[[335,201,8,'#c69f49'],[380,251,11,'#bf3b42'],[301,299,12,'#d4aa55'],[367,332,9,'#ac2e3d'],[420,358,12,'#c0994a'],[266,397,10,'#a42f37'],[333,415,13,'#c79c47'],[391,439,10,'#b94349'],[462,477,12,'#caa25e'],[295,490,12,'#c03740'],[224,531,12,'#c99c44'],[352,544,13,'#b8323c'],[411,560,11,'#d1b774'],[493,578,10,'#a32d38'],[273,585,11,'#c5a25f'],[375,270,6,'#d4bd80']].forEach(a=>bauble(...a));
// Star topper and gifts.
function star(c,x,y,outer,inner){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?inner:outer;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}c.closePath();}
glow(ctx,350,92,73,'#edd29727');star(ctx,350,92,28,12);const sg=ctx.createLinearGradient(330,69,367,114);sg.addColorStop(0,'#fff3c4');sg.addColorStop(.5,'#e7c77c');sg.addColorStop(1,'#ad7d32');ctx.fillStyle=sg;ctx.fill();
for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;line(350,92,350+Math.cos(a)*27,92+Math.sin(a)*27,'#fff0b955',.7);}
const giftCanvas=document.getElementById('gifts'),giftCtx=giftCanvas.getContext('2d');giftCtx.scale(2,2);
function gift(x,y,w,h,color,ribbon,angle){const ctx=giftCtx;ctx.save();ctx.translate(x,y);ctx.rotate(angle);const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,color);g.addColorStop(1,'#182e25');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.strokeStyle='#d5cc9a25';ctx.strokeRect(.5,.5,w-1,h-1);ctx.fillStyle=ribbon;ctx.fillRect(w*.43,0,w*.13,h);ctx.fillRect(0,h*.27,w,5);ctx.fillStyle=color;ctx.fillRect(-3,0,w+6,10);ctx.fillStyle=ribbon;ctx.fillRect(w*.43,0,w*.13,10);ctx.strokeStyle=ribbon;ctx.lineWidth=2;for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(w*.5,0);ctx.bezierCurveTo(w*.5+side*36,-27,w*.5+side*35,4,w*.5,0);ctx.stroke();}ctx.restore();}
gift(218,619,79,53,'#a64b4d','#dbb97d',-.08);gift(284,644,90,44,'#bb9b64','#f0d5a0',.04);gift(405,627,72,60,'#295348','#bdae7c',.08);gift(383,667,62,30,'#a04543','#d7b57d',-.04);
// Preserve the finished artwork across browser compositor and viewport changes.
const treeArt=new Image();treeArt.id='tree-art';treeArt.alt='';treeArt.setAttribute('aria-hidden','true');treeArt.src=treeCanvas.toDataURL('image/png');treeCanvas.replaceWith(treeArt);
const giftArt=new Image();giftArt.id='gift-art';giftArt.alt='';giftArt.setAttribute('aria-hidden','true');giftArt.src=giftCanvas.toDataURL('image/png');giftCanvas.replaceWith(giftArt);
// Soft, infrequent twinkling shares one clock with Shin-chan's gentle nod.
const lightCtx=document.getElementById('lights').getContext('2d');lightCtx.scale(2,2);
const snowCanvas=document.getElementById('snow'),snowCtx=snowCanvas.getContext('2d'),avatar=document.getElementById('shinchan');
const media=matchMedia('(prefers-reduced-motion: reduce)');let twinkle=!media.matches,snowing=!media.matches;
let sw=0,sh=0,flakes=[],last=0,start=performance.now(),timer;
function resize(){sw=innerWidth;sh=innerHeight;const d=Math.min(devicePixelRatio||1,2);snowCanvas.width=sw*d;snowCanvas.height=sh*d;snowCtx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:sw<700?42:85},()=>({x:range(0,sw),y:range(0,sh),r:range(.6,2),speed:range(9,28),drift:range(2,8),phase:range(0,6.28),alpha:range(.15,.55)}));}
function render(now){
 const dt=Math.min((now-last)/1000,.04);last=now;const t=(now-start)/1000;const beat=t*Math.PI*2/3.8;
 lightCtx.clearRect(0,0,700,760);
 for(const b of bulbs){const pulse=twinkle?.52+.48*(.5+.5*Math.sin(beat+b.phase)): .8;lightCtx.globalAlpha=pulse;glow(lightCtx,b.x,b.y,14,b.color+'55');glow(lightCtx,b.x,b.y,7,b.color+'aa');circle(lightCtx,b.x,b.y,b.r,b.color);circle(lightCtx,b.x-.55,b.y-.65,b.r*.42,'#fff8e5');}
 lightCtx.globalAlpha=twinkle?.7+.25*Math.sin(beat):.9;glow(lightCtx,350,92,48,'#ffe7a33a');lightCtx.globalAlpha=1;
 avatar.style.transform=twinkle?`rotate(${Math.sin(beat)*7}deg) translateY(${Math.cos(beat*2)*1.5}px)`:'rotate(0deg)';
 snowCtx.clearRect(0,0,sw,sh);
 if(snowing){for(const f of flakes){f.y+=f.speed*dt;f.x+=Math.sin(t*.3+f.phase)*f.drift*dt;if(f.y>sh+4){f.y=-4;f.x=rand()*sw;}if(f.x>sw+4)f.x=-4;if(f.x< -4)f.x=sw+4;circle(snowCtx,f.x,f.y,f.r,`rgba(222,239,230,${f.alpha})`);}}
 if(!document.hidden)requestAnimationFrame(render);
}
function updateButtons(){const l=document.getElementById('lights-toggle'),s=document.getElementById('snow-toggle');l.setAttribute('aria-pressed',String(twinkle));l.querySelector('span').textContent=twinkle?'彩灯 · 闪烁':'彩灯 · 常亮';s.setAttribute('aria-pressed',String(snowing));s.querySelector('span').textContent=snowing?'飘雪 · 开启':'飘雪 · 关闭';}
document.getElementById('lights-toggle').addEventListener('click',()=>{twinkle=!twinkle;updateButtons();});
document.getElementById('snow-toggle').addEventListener('click',()=>{snowing=!snowing;updateButtons();});
media.addEventListener('change',e=>{twinkle=!e.matches;snowing=!e.matches;updateButtons();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=performance.now();requestAnimationFrame(render);}});
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('visible'),3200);}
document.getElementById('share').addEventListener('click',()=>{
 const url=new URL(location.href);url.hash='';url.search='';
 const input=document.getElementById('share-url');input.value=url.href;document.getElementById('copy-link').textContent='复制网址';document.getElementById('share-dialog').showModal();input.focus();input.select();
});
document.getElementById('copy-link').addEventListener('click',async()=>{
 const input=document.getElementById('share-url');
 try{await navigator.clipboard.writeText(input.value);document.getElementById('copy-link').textContent='已复制 ✓';}
 catch{input.focus();input.select();document.getElementById('copy-link').textContent='请长按或按 Ctrl+C 复制网址';}
});
addEventListener('resize',resize,{passive:true});resize();updateButtons();requestAnimationFrame(render);
