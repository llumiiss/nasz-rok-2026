// Dźwięk: krótkie efekty + spokojna melodia zastępcza, dopóki nie ma prawdziwej muzyki w "muzyka".
const Dzwiek=(()=>{let a,gl,mz,on=true,timer,krok=0,el,obecna=null,scisz=1;
const f=n=>440*2**((n-69)/12);
function start(){if(!a){a=new(window.AudioContext||webkitAudioContext)();gl=a.createGain();gl.gain.value=on?1:0;gl.connect(a.destination);mz=a.createGain();mz.gain.value=1.2;mz.connect(gl)}a.resume()}
function ton(n,t,d,v=.1,typ='triangle',cel=gl){if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=typ;o.frequency.value=f(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(cel);o.start(t);o.stop(t+d+.05)}
// Własne melodie gry (oryginalne). Akord = 1 takt (16 kroków); m: [krok,nuta,długość]; perkusja: k stopa, c klaśnięcie, h talerz
const U={
intro:{b:66,ak:[[45,57,60,64],[41,57,60,65]],arp:4,m:[]},
zima:{b:76,ak:[[45,57,64,69],[41,57,60,69],[48,55,64,67],[43,59,62,67]],arp:2,typ:'sine',m:[[64,76,6],[70,74,2],[72,72,8],[80,69,6],[86,72,2],[88,74,8],[96,76,6],[102,79,2],[104,76,8],[112,74,12]]},
wiosna:{b:98,ak:[[48,60,64,67],[43,59,62,67],[45,57,60,64],[41,57,60,65]],arp:2,k:[0,8],h:[4,12],m:[[64,79,3],[68,76,3],[72,79,3],[76,81,4],[80,79,3],[84,74,6],[92,71,3],[96,72,3],[100,76,3],[104,81,6],[112,79,3],[116,77,3],[120,76,6]]},
lato:{b:118,ak:[[33,57],[33,57],[29,53],[31,55]],arp:0,k:[0,3,6,10],c:[8],h:[2,6,10,14],bas:1,dz:1,m:[[0,81,2],[3,81,2],[6,84,2],[10,79,2],[13,76,2],[16,81,2],[19,81,2],[22,86,2],[26,84,2],[29,79,2],[32,77,2],[35,77,2],[38,81,2],[42,76,2],[48,79,2],[51,79,2],[54,83,2],[58,81,2],[61,79,2]]},
jesien:{b:72,ak:[[38,57,60,65],[43,57,59,65],[48,55,59,64],[45,55,60,64]],arp:4,k:[0,7],c:[8],h:[4,12],sw:1,m:[[6,72,4],[12,69,4],[22,71,4],[28,67,4],[38,67,4],[44,71,4],[54,69,8]]},
final:{b:84,ak:[[41,57,60,65],[43,59,62,67],[45,57,64,69],[48,55,64,67]],arp:2,k:[0,8],c:[4,12],od:64,m:[[0,72,6],[6,76,2],[8,81,8],[16,79,6],[22,76,2],[24,74,8],[32,72,6],[38,74,2],[40,76,8],[48,79,12],[64,84,6],[70,81,2],[72,79,8],[80,83,6],[86,79,2],[88,74,8],[96,76,6],[102,81,2],[104,84,8],[112,79,14]]}};
let szum;
function stuk(t,v,hz,d){if(!szum){szum=a.createBuffer(1,a.sampleRate*.4,a.sampleRate);const x=szum.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=szum;q.type='highpass';q.frequency.value=hz;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q).connect(g).connect(mz);s.start(t);s.stop(t+d)}
function stopa(t){const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.0008,t+.26);o.connect(g).connect(mz);o.start(t);o.stop(t+.28)}
function dzwonek(n,t){for(const r of[1,1.48]){const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=f(n)*r;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0008,t+.28);o.connect(g).connect(mz);o.start(t);o.stop(t+.3)}}
function melodia(nazwa){stopM();const u=U[nazwa]||U.zima,s=15/u.b,DL=128;krok=0;let nast=a.currentTime+.12;
 const graj=()=>{if(nast<a.currentTime-1)nast=a.currentTime+.1;while(nast<a.currentTime+.7){const p=krok%16,q=krok%DL,ak=u.ak[(krok>>4)%u.ak.length],t=nast+(u.sw&&krok%4==2?s*.45:0),run=krok>=(u.od||0);
  if(p==0){if(u.bas)ton(ak[0],t,s*7,.2,'sine',mz);else{ton(ak[0],t,s*15,.1,'sine',mz);for(const n of ak.slice(1))ton(n,t,s*16,.022,'triangle',mz)}}if(u.bas&&(p==6||p==10))ton(ak[0]+(p==10?12:0),t,s*3.5,.16,'sine',mz);
  if(u.arp&&krok%u.arp==0)ton(ak[1+(krok/u.arp|0)%(ak.length-1)]+12,t,s*5,.045,u.typ||'triangle',mz);
  if(run){if(u.k&&u.k.includes(p))stopa(t);if(u.c&&u.c.includes(p))stuk(t,.09,1500,.16);if(u.h&&u.h.includes(p))stuk(t,.035,7000,.05)}
  const dl=u.m.length&&u.m[u.m.length-1][0]<64?64:DL;for(const[k,n,d]of u.m)if(k==q%dl&&(u.dz?krok%256>=64:1))u.dz?dzwonek(n,t):ton(n,t,s*d*1.3,.045,u.typ||'square',mz);
  krok++;nast+=s}};graj();timer=setInterval(graj,250)}
function stopM(){clearInterval(timer);if(el){el.pause();el=null}}
return{start,uspij(h){if(!a)return;h?a.suspend():a.resume();if(el)h?el.pause():el.play().catch(()=>{})},get on(){return on},
 efekt(k){if(!a)return;const t=a.currentTime;if(k=='serce'){ton(84,t,.12,.06,'square');ton(88,t+.06,.18,.06,'square')}if(k=='skrzynia')[60,64,67,72,76].forEach((n,i)=>ton(n,t+i*.07,.3,.07,'square'));if(k=='klik')ton(72,t,.07,.05,'square');if(k=='zle'){ton(50,t,.2,.08,'square');ton(46,t+.12,.3,.08,'square')}if(k=='pisk'){ton(96,t,.05,.05,'square');ton(100,t+.07,.08,.05,'square')}if(k=='bicie'){ton(33,t,.22,.5,'sine');ton(31,t+.16,.26,.35,'sine')}},
 async muzyka(nazwa,url){if(!a||obecna===nazwa)return;obecna=nazwa;if(url){const u=await url;if(obecna!==nazwa)return;stopM();el=new Audio(u);el.loop=true;el.volume=.55*scisz;el.muted=!on;el.play().catch(()=>{})}else melodia(nazwa)},
 cisza(){stopM();obecna=null},
 scisz(x){scisz=x?.12:1;if(a)mz.gain.linearRampToValueAtTime(1.2*scisz,a.currentTime+.3);if(el)el.volume=.55*scisz},
 przelacz(){on=!on;if(a)gl.gain.value=on?1:0;if(el)el.muted=!on;return on}}})();
