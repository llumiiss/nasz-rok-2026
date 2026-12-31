// Animacja wstępna: oko ze znaków -> źrenica -> gwiazdy -> serce. Czas w sekundach.
const Oko=(()=>{
const RAMP=" .'`:-~=+*|i!tcjxrzXYUJCLQ0OZmwqpdbkhao#MW&8%B@",N=RAMP.length,KROP=1,MIN=RAMP.indexOf('-'),PLUS=RAMP.indexOf('+'),KRES=RAMP.indexOf('|');
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const KONIEC=16.2;let raf=0;
function graj(cv,gotowe,odT=0){
 const c=cv.getContext('2d');let W,H,cw,ch,cols,rows,atlas,maska,mc,mala,sc,img,szum,dpr;
 const gw=Array.from({length:230},()=>({x:(Math.random()-.5)*2.4,y:(Math.random()-.5)*2.4,z:Math.random()}));
 function rozmiar(){dpr=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*dpr|0;H=cv.height=innerHeight*dpr|0;
  ch=Math.max(8*dpr,Math.sqrt(W*H/(6200*.6)));cw=Math.max(3,Math.round(ch*.6));ch=Math.round(ch);cols=Math.ceil(W/cw);rows=Math.ceil(H/ch);
  atlas=document.createElement('canvas');atlas.width=cw*N;atlas.height=ch;const x=atlas.getContext('2d');x.font=`bold ${ch*1.02}px Consolas,Menlo,"Courier New",monospace`;x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='center';for(let i=0;i<N;i++){x.save();x.beginPath();x.rect(i*cw,0,cw,ch);x.clip();x.fillText(RAMP[i],i*cw+cw/2,ch*.54);x.restore()}
  maska=document.createElement('canvas');maska.width=W;maska.height=H;mc=maska.getContext('2d');mala=document.createElement('canvas');mala.width=cols;mala.height=rows;sc=mala.getContext('2d');img=sc.createImageData(cols,rows);szum=new Float32Array(cols*rows)}
 rozmiar();const onR=()=>rozmiar();addEventListener('resize',onR);
 let t0=performance.now()-odT*1000,ost=-1,bicie=0;
 function klatka(now){const t=(now-t0)/1000;
  if(t>KONIEC){stop();gotowe();return}
  if(now-ost>90){ost=now;for(let i=0;i<szum.length;i++)szum[i]=Math.random()}
  // powieka: otwarcie, dwa mrugnięcia
  let op=ss(.5,1.9,t);for(const b of[2.7,4.3])op*=1-Math.exp(-(((t-b)/.09)**2));
  const z=Math.exp(Math.max(0,t-4.9)*.6)*(1+.02*t),S=Math.min(W*.44,H*.5),gx=.05*Math.sin(t*1.3)*(1-ss(4.6,5.6,t))+(t>3&&t<4.1?.07:0)*(1-ss(3.9,4.1,t)),gy=0;
  const pr=.135+.03*Math.sin(t*2)*(1-ss(5,6,t))+.05*ss(5,8,t),IR=.39,hz=ss(7,13,t),hs=(.012+.26*hz**2.2+Math.exp(Math.max(0,t-13.6)*2.3)*.02*ss(13.6,14.2,t))*(1+.06*Math.max(0,Math.sin(t*6.2))**6);
  if(t>8.6&&t-bicie>1.013&&t<15){bicie=t;Dzwiek.efekt('bicie')}
  const px=img.data,mn=Math.min(W,H),alfa=ss(0,.5,t);
  // gwiazdy na siatce
  const st=new Map();if(t>5)for(const g of gw){const zz=((g.z-t*.13)%1+1)%1,k=.35/(zz+.04),X=(g.x*k*mn*.5+W/2)/cw|0,Y=(g.y*k*mn*.5+H/2)/ch|0;if(X<0||Y<0||X>=cols||Y>=rows)continue;const b=1-zz;st.set(Y*cols+X,b>.7?PLUS:KROP);if(b>.8){if(X)st.set(Y*cols+X-1,MIN);if(X<cols-1)st.set(Y*cols+X+1,MIN);st.set((Y-1)*cols+X,KRES);st.set((Y+1)*cols+X,KRES)}}
  mc.clearRect(0,0,W,H);
  for(let j=0,i=0;j<rows;j++)for(let k=0;k<cols;k++,i++){
   const sx=(k+.5)*cw-W/2,sy=H/2-(j+.5)*ch,u=sx/S/z,v=sy/S/z;let r=0,g=0,b=0,L=0,gw0=0;
   const q=1-u*u,wn=q>0,top=wn?.5*q**.72+.05*u:0,bot=wn?-.33*q**.85:0,lid=bot+(top-bot)*op,ex=u-gx,ey=v-gy,ro=Math.hypot(ex,ey);
   if(wn&&v<lid&&v>bot&&op>.03){
    if(ro<pr){ // kosmos i serce
     const s=st.get(i)||0;gw0=s;L=s?.75:0;r=235;g=240;b=255;if(t<5.5){L=.03;r=30;g=34;b=40}
     const hx=sx/(hs*mn),hy=sy/(hs*mn)+.1,hq=(hy-.72*Math.sqrt(Math.abs(hx)))*.92,fv=Math.hypot(hx,hq)-1;
     if(t>6.5&&fv<0){const e=cl(-fv*1.7-.08);r=255;g=mix(70,238,e);b=mix(135,246,e);L=.5+.5*e;gw0=0}
     else if(t>6.5&&fv<.2){r=170;g=20;b=75;L=.3*(1-fv/.2)}
    }else if(ro<IR){const n=(ro-pr)/(IR-pr),an=Math.atan2(ey,ex),w=.5+.28*Math.sin(an*31+Math.sin(an*7)*2)+.22*Math.sin(an*57+1.7);
     const o=1-ss(0,.42,n);r=mix(122,146,o);g=mix(144,152,o);b=mix(130,112,o);const li=(.62+.62*w)*(1-.72*ss(.74,1,n))*(1-.35*ss(.12,0,n))*(1-.45*ss(top-.2,top,v));r*=li*1.25;g*=li*1.25;b*=li*1.25;L=cl(.28+li*.55)}
    else{const e=cl(1.15-Math.abs(u)*.55-ss(top-.2,top,v)*.45);r=232*e;g=233*e;b=236*e;L=.72*e+.2}
    const hl=Math.hypot(ex-.1,(ey-.12)*1.1);if(hl<.062&&t<9){const f=1-ss(6,8.5,t);r=mix(r,255,f);g=mix(g,255,f);b=mix(b,255,f);L=mix(L,1,f)}
    if(lid-v<.035){r=26;g=20;b=24;L=.4}
   }else{ // skóra, kreska, rzęsy, brew
    const sh=.93-.2*Math.hypot(u*.55,v*.7)+.05*Math.sin(u*9+v*5);r=244*sh;g=190*sh;b=170*sh;L=.72*sh+.06;
    if(wn){const d=v-lid;if(d>=0&&d<.055){r=24;g=18;b=22;L=.35}
     else if(d>0&&d<.2+.07*u&&Math.sin((u-d*.55*Math.sign(u||1))*34)>.72){r=34;g=25;b=28;L=.38}
     const cr=v-top-.13;if(op>.4&&Math.abs(cr)<.018){r*=.62;g*=.55;b*=.55}
     const db=bot-v;if(db>0&&db<.03){r*=.6;g*=.5;b*=.5}}
    const wx=u-.86,wy=v-(.06+.52*wx);if(wx>0&&wx<.5&&Math.abs(wy)<.062*(1-wx/.5)){r=20;g=16;b=20;L=.36}
    const bw=.86-.3*(u-.15)**2,bd=Math.abs(v-bw);if(u>-1.05&&u<1.2&&bd<.075*(1-ss(.5,1.2,u)*.75)){const s=.7+.3*Math.sin(u*60+v*40);r=118*s;g=74*s;b=50*s;L=.42}
    if(Math.hypot(u-.98,v-.77)<.03||Math.hypot(u-.93,v-.55)<.03){r=g=b=235;L=1}
   }
   if(t>15){const f=ss(15,15.9,t);r=mix(r,255,f);g=mix(g,190,f);b=mix(b,215,f);L=mix(L,1,f)}
   const o=i*4;px[o]=r;px[o+1]=g;px[o+2]=b;px[o+3]=255*alfa*cl(.35+L);
   const gl=gw0?gw0:cl(L+(L>.05?(szum[i]-.5)*.16:0))*(N-1)|0;if(gl)mc.drawImage(atlas,gl*cw,0,cw,ch,k*cw,j*ch,cw,ch)
  }
  sc.putImageData(img,0,0);c.globalCompositeOperation='copy';c.imageSmoothingEnabled=false;c.drawImage(mala,0,0,cols*cw,rows*ch);c.globalCompositeOperation='destination-in';c.drawImage(maska,0,0);
  c.globalCompositeOperation='destination-over';if(t>15){c.fillStyle=`rgba(255,120,165,${ss(15,16,t)})`;c.fillRect(0,0,W,H)}c.fillStyle='#07090d';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
  raf=requestAnimationFrame(klatka)}
 function stop(){cancelAnimationFrame(raf);removeEventListener('resize',onR)}
 raf=requestAnimationFrame(klatka);return{stop}
}
// różowe piksele znikają losowo i odsłaniają grę
function odslon(cv,gotowe){const c=cv.getContext('2d'),W=cv.width,H=cv.height,s=Math.max(12,Math.round(Math.min(W,H)/22)),k=[];c.fillStyle='#ff78a5';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s)k.push([Math.hypot(x-W/2,y-H/2)/Math.hypot(W,H)*1.2+Math.random()*.5,x,y]);k.sort((a,b)=>a[0]-b[0]);let i=0;const t0=performance.now();(function f(n){const t=(n-t0)/1300;while(i<k.length&&k[i][0]<t)c.clearRect(k[i][1],k[i++][2],s,s);i<k.length?requestAnimationFrame(f):gotowe()})(t0)}
return{graj,odslon,KONIEC}})();
