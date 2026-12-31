(()=>{
const $=i=>document.getElementById(i),pok=(e,v)=>$(e).classList.toggle('ukryty',!v),czekaj=ms=>new Promise(r=>setTimeout(r,ms));
const cv=$('gra'),c=cv.getContext('2d'),SK=['STY','LUT','MAR','KWI','MAJ','CZE','LIP','SIE','WRZ','PAŹ','LIS','GRU'],DOP=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
let klucz,T,VW,VH,tryb='kod',cel=null,trzyma=0,ost=0;
const st={x:Swiat.X0+30,dir:1,faza:0,idzie:false,otwarte:0,serca:[],szczury:[{x:0,dir:1},{x:0,dir:1}],zebrane:0};
// --- odszyfrowanie
const hex=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16)),pam=new Map(),TYP={jpg:'image/jpeg',film:'video/mp4',audio:'audio/mp4'};
let sekret='';try{sekret=location.hash.slice(1)||localStorage.rok26k||''}catch(e){sekret=location.hash.slice(1)}
async function zKodu(k){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(k.trim().toLowerCase()+'#'+sekret),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:hex(KLUCZ.sol),iterations:KLUCZ.iter},m,{name:'AES-GCM',length:256},false,['decrypt'])}
async function bajty(n,k=klucz){const r=await fetch('d/'+n+'?'+WERSJA);if(!r.ok)throw new Error('siec');const b=await r.arrayBuffer();return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))}
function plik(n,typ){if(!pam.has(n)){const p=bajty(n).then(b=>URL.createObjectURL(new Blob([b],{type:TYP[typ]})));p.catch(()=>pam.delete(n));pam.set(n,p)}return pam.get(n)}
const naZapas=(m,i)=>{const w=T.miesiace[m].wspomnienia[i];if(w)plik(w.src,w.film?'film':'jpg').catch(()=>{})};
function zwolnij(m){for(const w of T.miesiace[m].wspomnienia){const p=pam.get(w.src);if(p){pam.delete(w.src);p.then(u=>URL.revokeObjectURL(u)).catch(()=>{})}}}
const muzyka=n=>Dzwiek.muzyka(n,T.muzyka[n]?plik(T.muzyka[n],'audio'):null);
// --- kod wejścia
$('kodInfo').textContent=KLUCZ.hint||'';if(!KLUCZ.cyfry)$('kodPole').inputMode='text';
$('kodForm').onsubmit=async e=>{e.preventDefault();const v=$('kodPole').value;if(!v.trim())return;Dzwiek.start();if(!sekret){$('kodStan').textContent='Otwórz grę przez kod QR albo pełny link';return}if(!window.crypto||!crypto.subtle){$('kodStan').textContent='Otwórz stronę przez https';return}
 $('kodStan').textContent='chwilka…';let k;try{k=await zKodu(v);const b=await bajty('00.bin',k);klucz=k;try{localStorage.rok26k=sekret}catch(e){}T=JSON.parse(new TextDecoder().decode(b))}catch(x){$('kodStan').textContent=x.message=='siec'?'Brak internetu – spróbuj ponownie':'To nie ten kod. Spróbuj jeszcze raz';Dzwiek.efekt('zle');return}
 $('kodPole').blur();gotowe()};
function gotowe(){$('tTytul').textContent=T.tytul;$('tPod').textContent=T.ona&&T.on?`${T.ona} ♥ ${T.on}`:T.podtytul;$('tSzczury').textContent=T.szczur_bialy&&T.szczur_czekoladowy?`ORAZ ${T.szczur_bialy} I ${T.szczur_czekoladowy}`.toUpperCase():'';$('imiona').replaceChildren(...[T.ona,T.on,T.szczur_bialy,T.szczur_czekoladowy].map(n=>{const s=document.createElement('span');s.textContent=n;s.hidden=true;return s}));
 try{st.otwarte=Math.min(12,Math.max(0,JSON.parse(localStorage.rok26||'{}').o|0))}catch(e){}
 for(let x=Swiat.X0+60;x<Swiat.META-50;x+=25)if(!T.miesiace.some((_,i)=>Math.abs(Swiat.stacja(i)-x)<20))st.serca.push({x,z:false});
 ustaw();kropki();pok('kod',false);pok('dotknij',true);tryb='tytul';plik(T.miesiace[Math.min(st.otwarte,11)].wspomnienia[0].src,T.miesiace[Math.min(st.otwarte,11)].wspomnienia[0].film?'film':'jpg').catch(()=>{});requestAnimationFrame(klatka)}
function ustaw(){st.x=st.otwarte?Swiat.stacja(st.otwarte-1):Swiat.X0+30;st.zebrane=0;for(const s of st.serca){s.z=s.x<=st.x+2;if(s.z)st.zebrane++}st.szczury.forEach((s,i)=>s.x=st.x-30-i*17);$('serduszka').textContent='♥ '+st.zebrane;$('start').textContent=st.otwarte?'▶ DALEJ':'▶ START';pok('odnowa',st.otwarte>0)}
const zapisz=()=>{try{localStorage.rok26=JSON.stringify({o:st.otwarte})}catch(e){}};
// --- animacja wstępna
$('dotknijGuzik').onclick=()=>{Dzwiek.start();muzyka('intro');pok('dotknij',false);tryb='oko';let film;const koniec=()=>{film.stop();pok('pomin',false);Dzwiek.efekt('skrzynia');tryb='tytul';Oko.odslon($('oko'),()=>{pok('oko',false);pok('tytul',true);$('start').focus({preventScroll:true})})};film=Oko.graj($('oko'),koniec);setTimeout(()=>{if(tryb=='oko')pok('pomin',true)},2500);$('pomin').onclick=koniec};
$('start').onclick=()=>{Dzwiek.efekt('klik');pok('tytul',false);pok('hud',true);tryb='mapa';pora();dalej()};
$('odnowa').onclick=()=>{st.otwarte=0;zapisz();ustaw();kropki()};
const PORY=['zima','zima','wiosna','wiosna','wiosna','lato','lato','lato','jesien','jesien','jesien','zima'];
function pora(){muzyka(PORY[Math.floor(Swiat.mies(st.x))])}
function dalej(){const o=st.otwarte;$('dalej').textContent=o<12?`${o?'DALEJ':'W DROGĘ'}: ${T.miesiace[o].nazwa} ▶`:'DO FINAŁU ▶';pok('dalej',tryb=='mapa'&&cel===null);$('licznik').textContent=`MIESIĄCE ${o}/12`}
const granica=()=>st.otwarte<12?Swiat.stacja(st.otwarte):Swiat.META-36;
$('dalej').onclick=()=>{Dzwiek.start();Dzwiek.efekt('klik');cel=granica();dalej()};
$('dzwiek').onclick=()=>{Dzwiek.start();$('dzwiek').classList.toggle('cicho',!Dzwiek.przelacz())};
function kropki(){$('kropki').replaceChildren(...SK.map((n,i)=>{const b=document.createElement('button');b.textContent=n;b.disabled=i>=st.otwarte;b.className=i<st.otwarte?'jest':'';b.onclick=()=>{if(tryb=='mapa'&&cel===null)miesiac(i)};return b}))}
// --- imiona nad postaciami: na początku drogi i po dotknięciu szczura
const pisk=[0,0];
function imiona(t){const e=$('imiona').children,kx=innerWidth/VW,ky=innerHeight/VH,pocz=st.otwarte==0&&st.x<Swiat.X0+150,xy=[[st.x+4,-30],[st.x-st.dir*13-4,-41],[st.szczury[0].x,13],[st.szczury[1].x,24]];for(let i=0;i<4;i++){const s=e[i],p=i>1&&pisk[i-2]>t,w=tryb=='mapa'&&!!s.textContent&&(pocz||p);if(s.hidden==w)s.hidden=!w;if(w){s.style.transform=`translate(${(xy[i][0]-st.cx)*kx|0}px,${(Swiat.py(xy[i][0])+xy[i][1]-st.cy)*ky|0}px) translate(-50%,-50%)`;s.className=p?'pisk':''}}}
function wSzczura(e){const x=e.clientX*VW/innerWidth+st.cx,y=e.clientY*VH/innerHeight+st.cy,i=st.szczury.findIndex(s=>Math.abs(s.x-x)<12&&Math.abs(Swiat.py(s.x)+4-y)<14);if(i<0)return false;pisk[i]=performance.now()/1000+2;Dzwiek.efekt('pisk');return true}
// --- sterowanie: strzałki albo przytrzymanie mapy
addEventListener('keydown',e=>{if(e.key=='Escape'){if(!$('polaroid').classList.contains('ukryty'))zamknijP();else if(!$('kalendarz').classList.contains('ukryty'))$('naMape').click()}
 if(tryb=='wspomnienie'&&!$('polaroid').classList.contains('ukryty')){if(e.key=='ArrowRight')$('pDalej').click();if(e.key=='ArrowLeft')$('pWstecz').click()}
 else if(tryb=='mapa'&&(e.key=='ArrowRight'||e.key=='ArrowLeft')){trzyma=e.key=='ArrowRight'?1:-1;cel=null}});
addEventListener('keyup',e=>{if(e.key.startsWith('Arrow')){trzyma=0;if(tryb=='mapa')dalej()}});
cv.addEventListener('pointerdown',e=>{if(tryb=='mapa'&&!wSzczura(e)){trzyma=e.clientX>innerWidth*.42?1:-1;cel=null}});for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>{if(trzyma){trzyma=0;if(tryb=='mapa')dalej()}});addEventListener('contextmenu',e=>{if(e.target==cv)e.preventDefault()});
// --- pętla gry
function rozmiar(){const s=Math.max(1.5,Math.min(innerWidth/195,innerHeight/235));const k=s>=3?Math.floor(s):s;VW=Math.ceil(innerWidth/k);VH=Math.ceil(innerHeight/k);cv.width=VW;cv.height=VH}rozmiar();addEventListener('resize',rozmiar);
function klatka(n){requestAnimationFrame(klatka);const t=n/1000,dt=Math.min(.05,t-ost);ost=t;if(tryb=='oko'||tryb=='final')return;
 if(tryb=='mapa'){let d=cel!==null?Math.sign(cel-st.x):trzyma,v=66;st.idzie=!!d;if(d){st.dir=d;const g=granica(),nx=st.x+d*v*dt;st.x=Math.max(Swiat.X0+30,Math.min(g,nx));st.faza+=dt*11;if(st.x>=g-.01&&d>0){cel=null;trzyma=0;st.idzie=false;st.otwarte<12?otworz():final()}else if(st.x==Swiat.X0+30)st.idzie=false;
   for(const s of st.serca)if(!s.z&&Math.abs(s.x-st.x)<5){s.z=true;st.zebrane++;$('serduszka').textContent='♥ '+st.zebrane;Dzwiek.efekt('serce')}pora()}}else st.idzie=false;
 st.szczury.forEach((s,i)=>{const c=st.x-st.dir*(31+i*18),r=c-s.x;s.idzie=Math.abs(r)>4||(s.idzie&&Math.abs(r)>1);if(s.idzie){s.dir=Math.sign(r);s.x+=Math.sign(r)*Math.min(Math.abs(r),(58+Math.abs(r)*1.1+Math.sin(t*3+i*2)*12)*dt)}else s.dir=st.dir});
 st.wys=tryb=='tytul'?.72:tryb=='rozdzial'?.35:.52;Swiat.rysuj(c,VW,VH,st,t);imiona(t)}
// --- miesiąc
async function otworz(){const i=st.otwarte,m=T.miesiace[i];tryb='rozdzial';pok('dalej',false);st.otwarte++;zapisz();kropki();Dzwiek.efekt('skrzynia');$('licznik').textContent=`MIESIĄCE ${st.otwarte}/12`;naZapas(i,0);naZapas(i,1);if(T.miesiace[i+1]){const w=T.miesiace[i+1].wspomnienia[0];setTimeout(()=>plik(w.src,w.film?'film':'jpg').catch(()=>{}),4000)}
 $('rNr').textContent=`ROZDZIAŁ ${i+1}`;$('rNazwa').textContent=m.nazwa;$('rMotto').textContent=m.motto;pok('rozdzial',true);await czekaj(2300);pok('rozdzial',false);miesiac(i)}
let mi=0,wi=0,audio=null;
function miesiac(i){mi=i;tryb='wspomnienie';pok('dalej',false);const m=T.miesiace[i],d=$('dni'),el=[];$('kNazwa').textContent=m.nazwa;$('kMotto').textContent=m.motto;
 for(const n of['PN','WT','ŚR','CZ','PT','SO','ND']){const s=document.createElement('span');s.textContent=n;el.push(s)}
 const pusty=(new Date(2026,i,1).getDay()+6)%7,ile=new Date(2026,i+1,0).getDate();for(let k=0;k<pusty;k++)el.push(document.createElement('span'));
 const przycisk=(ws,opis)=>{const b=document.createElement('button');b.innerHTML='<b></b>';b.firstChild.textContent=opis;b.style.backgroundImage=`url(${ws[0].mini})`;b.className=ws.every(w=>w.byl)?'byl':'';b.setAttribute('aria-label','Wspomnienie '+opis);if(ws.length>1){const q=document.createElement('i');q.textContent='×'+ws.length;b.append(q)}b.onclick=()=>polaroid(m.wspomnienia.indexOf(ws.find(w=>!w.byl)||ws[0]));return b};
 for(let k=1;k<=ile;k++){const ws=m.wspomnienia.filter(w=>w.dzien===k);if(ws.length)el.push(przycisk(ws,''+k));else{const s=document.createElement('div');s.textContent=k;el.push(s)}}d.replaceChildren(...el);
 const bd=m.wspomnienia.filter(w=>!w.dzien);$('bezDaty').replaceChildren(...(bd.length?[przycisk(bd,'pewnego dnia…')]:[]));
 pok('glos',!!m.glosowka);const by=m.wspomnienia.filter(w=>w.byl).length;$('kStan').textContent=`♥ ${by} Z ${m.wspomnienia.length}`;pok('kalendarz',true)}
$('glos').onclick=async()=>{if(audio){audio.pause();audio=null;$('glos').firstChild.textContent='▶';Dzwiek.scisz(false);return}audio=new Audio(await plik(T.miesiace[mi].glosowka,'audio'));Dzwiek.scisz(true);$('glos').firstChild.textContent='■';audio.onended=()=>{audio=null;$('glos').firstChild.textContent='▶';Dzwiek.scisz(false)};audio.play()};
$('naMape').onclick=()=>{zwolnij(mi);if(audio)$('glos').click();pok('kalendarz',false);tryb='mapa';Dzwiek.efekt('klik');dalej()};
async function polaroid(i){wi=i;const m=T.miesiace[mi],w=m.wspomnienia[i];if(audio)$('glos').click();Dzwiek.efekt('klik');w.byl=true;const box=$('pMedia'),f=$('polaroid').querySelector('figure');box.textContent='…';$('pPodpis').textContent=w.podpis;$('pData').textContent=w.dzien?`${w.dzien} ${DOP[mi]} 2026`:`${DOP[mi]==='maja'?'maj':m.nazwa.toLowerCase()} 2026`;if(m.wspomnienia.length>1)$('pData').textContent+=` · ${i+1}/${m.wspomnienia.length}`;naZapas(mi,i+1);$('pDalej').textContent=i<m.wspomnienia.length-1?'DALEJ ▶':'KALENDARZ ▶';$('pWstecz').style.visibility=i?'visible':'hidden';pok('polaroid',true);f.style.animation='none';f.offsetWidth;f.style.animation='';
 let u;try{u=await plik(w.src,w.film?'film':'jpg')}catch(e){if(wi===i)box.textContent='Nie wczytało się. Spróbuj ponownie';return}if(wi!==i||$('polaroid').classList.contains('ukryty'))return;
 const e=document.createElement(w.film?'video':'img');box.classList.toggle('kolko',!!w.kolo);if(w.film){e.playsInline=true;e.loop=true;e.muted=!Dzwiek.on;e.src=u;e.onclick=()=>e.paused?e.play():e.pause();Dzwiek.scisz(true);box.replaceChildren(e);e.play().catch(()=>{e.muted=true;e.play().catch(()=>{e.controls=true})})}else{e.alt=w.podpis;e.src=u;box.replaceChildren(e);Dzwiek.scisz(false)}}
function zamknijP(){$('pMedia').replaceChildren();Dzwiek.scisz(false);pok('polaroid',false);miesiac(mi)}
$('pDalej').onclick=()=>wi<T.miesiace[mi].wspomnienia.length-1?polaroid(wi+1):zamknijP();$('pWstecz').onclick=()=>wi&&polaroid(wi-1);
$('polaroid').onclick=e=>{if(e.target==$('polaroid'))zamknijP()};
// --- finał
async function final(){tryb='final';pok('hud',false);pok('dalej',false);muzyka('final');Dzwiek.efekt('skrzynia');pok('final',true);const box=$('zdjecia');box.replaceChildren();$('slowa').classList.remove('widac');$('fPodpis').textContent=T.final.podpis;$('piosenki').textContent=(T.piosenki||[]).length?'NASZ SOUNDTRACK: '+T.piosenki.join(' · '):'';$('zyczenia').replaceChildren(...T.final.zyczenia.map(z=>{const p=document.createElement('p');p.textContent=z;return p}));
 const wsz=T.miesiace.flatMap(m=>m.wspomnienia),ile=Math.min(56,wsz.length),ws=Array.from({length:ile},(_,k)=>wsz[Math.floor(k*wsz.length/ile)]),n=Math.max(28,ile),W=innerWidth,H=innerHeight,s=Math.min(W*.92/34,H*.8/31),r=Math.max(34,s*4.4),im=[];
 for(let k=0;k<n;k++){const a=k/n*6.2832,x=16*Math.sin(a)**3,y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a),e=new Image();e.src=ws[k%ws.length].mini;e.alt='';e.style.cssText=`width:${r}px;height:${r*1.12}px;transform:translate(${k%2?-r*2:W+r}px,${Math.random()*H}px) rotate(${Math.random()*360}deg)`;box.append(e);im.push([e,W/2+x*s-r/2,H/2-y*s-r*.6,Math.random()*24-12])}
 await czekaj(300);for(const[e,x,y,q]of im){e.style.opacity=1;e.style.transform=`translate(${x}px,${y}px) rotate(${q}deg)`;Dzwiek.efekt('serce');await czekaj(130)}
 await czekaj(2600);for(const[e]of im)e.style.opacity=.16;$('slowa').classList.add('widac')}
$('jeszcze').onclick=()=>{pok('final',false);st.otwarte=0;zapisz();T.miesiace.forEach(m=>m.wspomnienia.forEach(w=>w.byl=false));ustaw();kropki();tryb='tytul';pok('tytul',true)};
document.addEventListener('visibilitychange',()=>Dzwiek.uspij(document.hidden));
})();
