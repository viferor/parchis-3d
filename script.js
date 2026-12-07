(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],PI=Math.PI;
if(typeof THREE=='undefined'){$('#load').textContent='No se pudo cargar el motor 3D. Revisa la conexión.';return}
const CL=[['Amarillo','#ffc20e'],['Azul','#1f7bff'],['Rojo','#ff2d4b'],['Verde','#14b85f'],['Morado','#9b4dff'],['Naranja','#ff7a12']];
let ST={cam:1,snd:1,sp:1},CF={n:4,pr:0,s:['h','c','c','c','c','c']};
try{Object.assign(ST,JSON.parse(localStorage.getItem('p3s')||'{}'));const c=JSON.parse(localStorage.getItem('p3c')||'null');if(c&&c.s)CF=c}catch(e){}
const sv=()=>{try{localStorage.setItem('p3s',JSON.stringify(ST));localStorage.setItem('p3c',JSON.stringify(CF))}catch(e){}};
let N,S,EP,MP,R0,AP,RC,RI,B;
const geo=n=>{N=n;S=17*n;EP=S-5;MP=S+3;const t=PI/n;R0=1.5/Math.tan(t);AP=R0+8;RC=AP/Math.cos(t);RI=1.5/Math.sin(t);B=RC+.8};
const an=k=>k*2*PI/N,U=k=>[Math.cos(an(k)),Math.sin(an(k))],V=k=>[-Math.sin(an(k)),Math.cos(an(k))];
const ad=(a,b,m=1)=>[a[0]+b[0]*m,a[1]+b[1]*m];
const cell=(k,c,r)=>ad(ad([0,0],U(k),R0+r+.5),V(k),c-1);
const tc=s=>{const k=Math.floor(s/17),i=s%17;return i<8?[k,0,i]:i==8?[k,1,7]:[k,2,16-i]};
const safe=s=>s%17==3||s%17==8||s%17==13,EX=k=>17*k+13,abs=(P,p)=>(EX(P.k)+p)%S;
const keyOf=(P,p)=>p<0||p>=MP?null:p<=EP?'t'+abs(P,p):'c'+P.k+'_'+p;
const cen=(P,p)=>p<=EP?cell(...tc(abs(P,p))):cell(P.k,1,7-(p-EP));
const odr=(P,p)=>{if(p<=EP){const t=tc(abs(P,p));return t[1]==1?U(t[0]):V(t[0])}return V(P.k)};
const hd=()=>(RI+RC)/2,hc=k=>{const a=an(k)+PI/N;return[Math.cos(a)*hd(),Math.sin(a)*hd()]},hr=()=>Math.min(hd()*Math.sin(PI/N)-1.5,AP-hd()*Math.cos(PI/N))*.9;
const V3=p=>new THREE.Vector3(p[0],0,p[1]);
const cv=$('#cv'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const SC=new THREE.Scene(),CAM=new THREE.PerspectiveCamera(40,1,.1,300);
SC.add(new THREE.HemisphereLight(0xffffff,0x5d6f85,.9));
const DL=new THREE.DirectionalLight(0xffffff,.75);DL.position.set(7,22,9);DL.castShadow=true;DL.shadow.mapSize.set(1024,1024);DL.shadow.bias=-.0005;SC.add(DL);
const BG=new THREE.Group(),PC=new THREE.Group(),MK=new THREE.Group();SC.add(BG,PC,MK);
for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.34,28).rotateX(-PI/2),new THREE.MeshBasicMaterial({transparent:true,opacity:.6,depthWrite:false}));m.visible=false;MK.add(m)}
function board(){
while(BG.children.length)BG.remove(BG.children[0]);
const C=2048,c2=document.createElement('canvas');c2.width=c2.height=C;const x=c2.getContext('2d'),s=C/(2*B),X=p=>[(p[0]+B)*s,(p[1]+B)*s];
const pth=a=>{x.beginPath();a.forEach((p,i)=>{const q=X(p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath()};
const fl=(a,f,st,lw)=>{pth(a);if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw*s;x.stroke()}};
const ci=(p,r,f,st,lw)=>{const q=X(p);x.beginPath();x.arc(q[0],q[1],r*s,0,7);if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw*s;x.stroke()}};
const vx=(k,r)=>{const a=an(k)+PI/N;return[Math.cos(a)*r,Math.sin(a)*r]},O=[0,0],INK='#1d2433';
fl([...Array(N)].map((_,k)=>vx(k,RC)),'#fff');
for(let k=0;k<N;k++){const c=CL[k][1],u=U(k),v=V(k),k1=(k+1)%N;
fl([vx(k,RI),ad(ad(O,u,AP),v,1.5),vx(k,RC),ad(ad(O,U(k1),AP),V(k1),-1.5)],c,INK,.05);
const h=hc(k);ci(h,hr(),'rgba(255,255,255,.3)','#fff',.16);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(o=>ci([h[0]+o[0]*.55,h[1]+o[1]*.55],.31,'rgba(0,0,0,.14)'));
fl([O,vx(k-1,RI),vx(k,RI)],c,INK,.05);
for(let cc=0;cc<3;cc++)for(let r=0;r<8;r++){const m=cell(k,cc,r),q=[ad(ad(m,u,-.5),v,-.5),ad(ad(m,u,.5),v,-.5),ad(ad(m,u,.5),v,.5),ad(ad(m,u,-.5),v,.5)];
if(cc==1&&r<7){fl(q,c);fl(q,'rgba(255,255,255,.35)',INK,.045);continue}
const sq=cc==0?17*k+r:cc==1?17*k+8:17*k+16-r,ex=sq%17==13;
fl(q,ex?c:safe(sq)?'#e4ebf6':'#fff',INK,.045);
if(safe(sq))ci(m,.33,null,ex?'#fff':'#8d99b0',.06);
x.save();const p=X(m);x.translate(p[0],p[1]);x.rotate(an(k)+(cc==1?0:PI/2));x.fillStyle=ex?'#fff':'#a3abbb';x.font=`600 ${Math.round(.27*s)}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(sq+1,0,0);x.restore()}}
fl([...Array(N)].map((_,k)=>vx(k,RC)),null,INK,.12);
const T=new THREE.CanvasTexture(c2);T.anisotropy=R.capabilities.getMaxAnisotropy();
const pl=new THREE.Mesh(new THREE.PlaneGeometry(2*B,2*B).rotateX(-PI/2),new THREE.MeshStandardMaterial({map:T,transparent:true,alphaTest:.5,roughness:.75}));pl.receiveShadow=true;
const bs=new THREE.Mesh(new THREE.CylinderGeometry(RC+.5,RC+.75,.8,N,1,false,PI/2-PI/N),new THREE.MeshStandardMaterial({color:0x9a3412,roughness:.45}));bs.position.y=-.41;bs.castShadow=true;
const gr=new THREE.Mesh(new THREE.PlaneGeometry(B*5,B*5).rotateX(-PI/2),new THREE.ShadowMaterial({opacity:.25}));gr.position.y=-.82;gr.receiveShadow=true;
BG.add(pl,bs,gr);const sc=DL.shadow.camera;sc.left=sc.bottom=-B*1.4;sc.right=sc.top=B*1.4;sc.near=1;sc.far=80;sc.updateProjectionMatrix();fit()}
const PG=new THREE.LatheGeometry([[0,0],[.24,0],[.245,.04],[.2,.085],[.11,.26],[.085,.4],[.155,.43],[.155,.465],[.07,.5],[0,.5]].map(p=>new THREE.Vector2(p[0],p[1])),24),HG=new THREE.SphereGeometry(.13,20,16),RG=new THREE.TorusGeometry(.31,.04,8,32).rotateX(PI/2);
function pawn(col){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:col,roughness:.28,metalness:.08}),a=new THREE.Mesh(PG,m),h=new THREE.Mesh(HG,m),r=new THREE.Mesh(RG,new THREE.MeshBasicMaterial({color:0x111827}));h.position.y=.6;a.castShadow=h.castShadow=true;r.position.y=.03;r.visible=false;g.add(a,h,r);a.scale.y=h.scale.y=1.2;h.position.y=.68;g.scale.setScalar(1.1);g.userData={m,r};return g}
let az=0,el=1.05,dist=30,zf=1,tAz=null,lastDrag=0,tw=[];
function fit(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();if(!B)return;const f=Math.tan(CAM.fov*PI/360);dist=(AP+1.3)*1.12/(f*Math.min(1,CAM.aspect))}
addEventListener('resize',fit);
const tween=(o,to,ms,h=0)=>new Promise(r=>{if(ms<=1){o.position.copy(to);return r()}tw.push({o,f:o.position.clone(),to:to.clone(),ms,h,s:performance.now(),r})});
function loop(now){requestAnimationFrame(loop);
if(!G)az+=.002;else if(tAz!=null&&ST.cam&&now-lastDrag>2500){const d=((tAz-az)%(2*PI)+3*PI)%(2*PI)-PI;az+=d*.05}
const d=dist*zf;CAM.position.set(Math.cos(az)*Math.cos(el)*d,Math.sin(el)*d,Math.sin(az)*Math.cos(el)*d);CAM.lookAt(0,-1,0);
tw=tw.filter(a=>{const t=Math.min(1,(now-a.s)/a.ms),e=t<.5?2*t*t:1-((-2*t+2)**2)/2;a.o.position.lerpVectors(a.f,a.to,e);a.o.position.y+=a.h*Math.sin(PI*t);if(t>=1){a.r();return false}return true});
const k=1+.18*Math.sin(now/140);if(G)G.pl.forEach(P=>P.mesh.forEach(m=>{const r=m.userData.r;if(r.visible){r.scale.set(k,1,k);m.userData.m.emissive.setScalar(.12+.1*Math.sin(now/140))}else m.userData.m.emissive.setScalar(0)}));
MK.children.forEach(m=>m.visible&&(m.material.opacity=.45+.25*Math.sin(now/140)));
R.render(SC,CAM)}
let AC=null;const snd=(f,d=.08,ty='sine',v=.15)=>{if(!ST.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}};
addEventListener('pointerdown',()=>{if(ST.snd){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}}});
const tick=()=>snd(640+Math.random()*90,.05,'triangle',.07),boom=()=>{snd(200,.3,'sawtooth',.1);snd(95,.45,'square',.07)},rollS=()=>[0,60,120,190].forEach(t=>setTimeout(()=>snd(300+Math.random()*300,.04,'square',.05),t)),fan=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>snd(f,.2,'triangle',.12),i*120));
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},FR={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]},cube=$('.cube');
cube.innerHTML=[1,2,3,4,5,6].map(n=>`<div class="f f${n}">${[...Array(9)].map((_,i)=>`<i class="${PIP[n].includes(i)?'on':''}"></i>`).join('')}</div>`).join('');
let spin=0;const showDie=(n,ms)=>{spin+=2;const[a,b]=FR[n];cube.style.transition=`transform ${ms}ms cubic-bezier(.2,.9,.3,1)`;cube.style.transform=`rotateX(-20deg) rotateY(25deg) rotateX(${a+360*spin}deg) rotateY(${b+360*(spin+1)}deg)`};
let G=null,TP=null,waitRoll=null,waitPick=null,paused=false;
const W=async p=>{const g=G,r=await p;if(g!==G)throw'x';return r};
const sl=ms=>new Promise(r=>{const f=()=>paused?setTimeout(f,200):r();setTimeout(f,ms)});
const SP=()=>TP&&TP.t=='c'?ST.sp:1;
const msg=t=>$('#msg').textContent=t;
let tT=0;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),1300)};
const ally=(a,b)=>a===b||(G.pairs&&a.team==b.team);
const mate=P=>G.pl.find(Q=>Q!==P&&Q.team==P.team);
const ctrl=P=>G.pairs&&P.p.every(x=>x==MP)?mate(P):P;
function occ(){const O=new Map();for(const Q of G.pl)Q.p.forEach((p,i)=>{const k=keyOf(Q,p);if(k){if(!O.has(k))O.set(k,[]);O.get(k).push({pl:Q,i})}});return O}
function legal(C,v,dice){const O=occ(),ms=[];
if(dice&&v==5){const h=C.p.indexOf(-1);if(h>=0){const o=O.get('t'+EX(C.k))||[];let ok=o.length<2,cap=null;if(!ok){const en=o.filter(x=>!ally(x.pl,C));if(en.length){ok=true;cap=en[en.length-1]}}if(ok)return[{pl:C,i:h,from:-1,to:0,cap}]}}
C.p.forEach((p,i)=>{if(p<0||p>=MP)return;const t=p+v;if(t>MP)return;
for(let q=p+1;q<=t&&q<MP;q++){const o=O.get(keyOf(C,q))||[];if(o.length>=2&&(q==t||o[0].pl===o[1].pl))return}
let cap=null;if(t<=EP){const o=O.get(keyOf(C,t))||[];if(o.length==1&&!ally(o[0].pl,C)&&!safe(abs(C,t)))cap=o[0]}
if(!ms.some(m=>m.from==p))ms.push({pl:C,i,from:p,to:t,cap})});
if(dice&&v>=6){const br=ms.filter(m=>m.from<=EP&&C.p.filter(x=>x==m.from).length==2);if(br.length)return br}
return ms}
function danger(P,p){if(p<0||p>EP)return 0;const s=abs(P,p);if(safe(s))return 0;let n=0;for(const Q of G.pl){if(ally(Q,P))continue;for(const q of Q.p){if(q<0||q>EP)continue;const d=(s-abs(Q,q)+S)%S;if(d>=1&&d<=7&&q+d<=EP)n++}}return n}
function score(m){const P=m.pl;let s=m.to*.4;if(m.cap)s+=120;if(m.to==MP)s+=95;if(m.from<0)s+=70;if(m.to>EP&&m.from<=EP)s+=50;
if(m.to<=EP){if(safe(abs(P,m.to)))s+=18;s-=32*danger(P,m.to)}
if(m.from>=0)s+=28*danger(P,m.from);
if(m.from>=0&&m.from<=EP&&P.p.filter(x=>x==m.from).length==2)s-=12;
if(m.to<MP&&P.p.some((x,j)=>j!=m.i&&x==m.to))s+=10;
return s+Math.random()*6}
const best=ms=>ms.reduce((a,m)=>(m.sc=score(m),!a||m.sc>a.sc?m:a),null);
function slot(P,p,i,j,n){if(p<0){const h=hc(P.k),o=[[-1,-1],[1,-1],[-1,1],[1,1]][i];return[h[0]+o[0]*.55,h[1]+o[1]*.55]}
if(p>=MP){const o=[[.8,-.27],[.8,.27],[.47,-.27],[.47,.27]][j%4];return ad(ad([0,0],U(P.k),R0*o[0]),V(P.k),o[1])}
const c=cen(P,p);return n>1?ad(c,odr(P,p),j?.25:-.25):c}
function layout(){const g={},M=new Map();G.pl.forEach(P=>P.p.forEach((p,i)=>{const k=p<0?'h'+P.k+i:p>=MP?'m'+P.k:keyOf(P,p);(g[k]=g[k]||[]).push([P,i,p])}));for(const k in g)g[k].forEach(([P,i,p],j,a)=>M.set(P.mesh[i],V3(slot(P,p,i,j,a.length))));return M}
function hl(ms){G.pl.forEach(P=>P.mesh.forEach(m=>m.userData.r.visible=false));MK.children.forEach(m=>m.visible=false);ms.forEach((m,j)=>{m.pl.mesh[m.i].userData.r.visible=true;const k=MK.children[j];if(k){k.position.copy(V3(m.to>=MP?slot(m.pl,MP,0,0,1):cen(m.pl,m.to))).setY(.03);k.material.color.set(m.pl.c);k.visible=true;m.mk=k.position}})}
const hl0=()=>MK.children.forEach(m=>m.visible=false);
function chips(){$('#chips').innerHTML=G.pl.map(P=>{const n=P.p.filter(x=>x==MP).length;return`<div class="chip${P===TP?' cur':''}" style="--c:${P.c}"><i></i><b>${P.n}</b>${G.pairs?`<small>${'ABC'[P.team]}</small>`:''}${P.t=='c'?'<small>CPU</small>':''}<span>${[0,1,2,3].map(j=>`<u class="${j<n?'f':''}"></u>`).join('')}</span></div>`}).join('')}
function ui(P){TP=P;document.documentElement.style.setProperty('--pc',P.c);$('#turn b').textContent=P.n;$('#turn span').textContent=P.t=='c'?'Ordenador':G.pairs?'Pareja '+'ABC'[P.team]:'Persona';if(P.t=='h')tAz=an(P.k);chips()}
async function roll(P){
if(P.t=='h'){$('#die').disabled=false;$('#die').classList.add('go');msg('Toca el dado');await new Promise(r=>waitRoll=r);$('#die').disabled=true;$('#die').classList.remove('go')}else{msg('Pensando…');await W(sl(450*SP()))}
const d=1+Math.floor(Math.random()*6);rollS();showDie(d,800*SP());await W(sl(850*SP()));return d}
async function pick(P,ms){if(P.t=='c'){await W(sl(250*SP()));return best(ms)}
if(new Set(ms.map(m=>m.pl.k+'_'+m.from)).size==1){await W(sl(300));return ms[0]}
hl(ms);const m=await new Promise(r=>waitPick={ms,r});hl([]);return m}
function tap(cx,cy){if(!waitPick)return;let b=null,bd=58;for(const m of waitPick.ms)for(const v of[m.pl.mesh[m.i].position.clone().setY(.4),m.mk]){if(!v)continue;const q=v.clone().project(CAM),d=Math.hypot((q.x+1)/2*innerWidth-cx,(1-q.y)/2*innerHeight-cy);if(d<bd){bd=d;b=m}}if(b){const w=waitPick;waitPick=null;w.r(b)}}
async function doMove(m){const P=m.pl,sp=SP(),M=P.mesh[m.i],f=m.from;P.p[m.i]=m.to;if(m.cap)m.cap.pl.p[m.cap.i]=-1;
const L=layout(),cm=m.cap&&m.cap.pl.mesh[m.cap.i];
if(f>=0)for(let q=f+1;q<m.to;q++){await W(tween(M,V3(cen(P,q)),150*sp,.35));tick()}
await W(tween(M,L.get(M),200*sp,f<0?1:.35));tick();
const ps=[];if(cm){boom();ps.push(tween(cm,L.get(cm),650*sp,3))}
L.forEach((v,o)=>{if(o!==M&&o!==cm&&o.position.distanceTo(v)>.01)ps.push(tween(o,v,200*sp))});
await W(Promise.all(ps));chips();const b=[];
if(cm){b.push(20);msg(TP.n+' come y cuenta 20');toast('¡Come! +20')}
if(m.to==MP){b.push(10);msg(TP.n+' llega a meta y cuenta 10');toast('¡Meta! +10')}
if(b.length)await W(sl(600*sp));return b}
async function bonus(P,q){while(q.length){const v=q.shift();if(winner())return;const C=ctrl(P),ms=legal(C,v,false);
if(!ms.length){msg('No puedes contar '+v);await W(sl(900*SP()));continue}
msg('Cuenta '+v+(P.t=='h'?': elige ficha':''));const m=await W(pick(P,ms));P.last=m;q.push(...await W(doMove(m)))}}
async function turn(P){let six=0;P.last=null;ui(P);
if(P.t=='h'&&G.pl.filter(x=>x.t=='h').length>1)toast('Turno de '+P.n);
for(;;){const d=await W(roll(P));
if(d==6&&++six==3){const l=P.last,M=l&&l.pl.mesh[l.i];if(l&&l.pl.p[l.i]>=0&&l.pl.p[l.i]<=EP){l.pl.p[l.i]=-1;boom();const L=layout();await W(Promise.all([...L].map(([o,v])=>tween(o,v,600*SP(),o===M?3:0))));msg('Tres seises: la última ficha vuelve a casa')}else msg('Tres seises: pierdes el turno');toast('¡Tres seises!');chips();await W(sl(1200*SP()));return}
const C=ctrl(P),v=d==6&&!C.p.includes(-1)?7:d,ms=legal(C,v,true);
if(!ms.length){msg(C.p.every(x=>x<0||x==MP)?'Necesitas un 5 para salir':'Sin movimientos posibles');await W(sl(1000*SP()))}
else{msg(v==7?'Sacas 6 y cuentas 7':ms[0].from<0?'Sacas 5: ¡sales!':'Sacas '+d+(P.t=='h'&&ms.length>1?': elige ficha':''));const m=await W(pick(P,ms));P.last=m;const q=await W(doMove(m));await bonus(P,q)}
if(winner()||d!=6)return;msg('¡Seis! Vuelve a tirar')}}
function winner(){if(G.pairs){for(const P of G.pl)if(P.p.every(x=>x==MP)&&mate(P).p.every(x=>x==MP))return[P,mate(P)];return null}const P=G.pl.find(P=>P.p.every(x=>x==MP));return P?[P]:null}
function save(){try{localStorage.setItem('p3g',JSON.stringify({cf:G.cf,cur:G.cur,p:G.pl.map(P=>P.p)}))}catch(e){}}
function loadSave(){try{return JSON.parse(localStorage.getItem('p3g')||'null')}catch(e){return null}}
async function run(){try{for(;;){save();await turn(G.pl[G.cur]);const w=winner();if(w)return end(w);G.cur=(G.cur+1)%G.pl.length}}catch(e){if(e!=='x')console.error(e)}}
function end(w){G.over=1;fan();hl([]);try{localStorage.removeItem('p3g')}catch(e){}document.documentElement.style.setProperty('--pc',w[0].c);$('#wT').textContent=w.length>1?`¡Ganan ${w[0].n} y ${w[1].n}!`:`¡Gana ${w[0].n}!`;$('#wS').textContent=w.some(P=>P.t=='h')?'Enhorabuena, partida impecable.':'El ordenador se lleva esta. ¿La revancha?';msg('Fin de la partida');$('#win').classList.remove('hide')}
function newGame(sv0){const cf=JSON.parse(JSON.stringify(sv0?sv0.cf:CF));geo(cf.n);board();while(PC.children.length)PC.remove(PC.children[0]);tw=[];waitRoll=waitPick=null;paused=false;
const pl=[];for(let k=0;k<N;k++){const t=cf.s[k];if(t=='x'&&!cf.pr)continue;const P={k,t:t=='x'?'c':t,n:CL[k][0],c:CL[k][1],team:k%(N/2),p:[-1,-1,-1,-1]};P.mesh=[0,1,2,3].map(i=>{const m=pawn(P.c);PC.add(m);return m});pl.push(P)}
G={pl,pairs:!!+cf.pr,cur:0,over:0,cf};if(sv0){G.cur=sv0.cur%pl.length;pl.forEach((P,j)=>sv0.p[j]&&(P.p=sv0.p[j].slice()))}
layout().forEach((v,o)=>o.position.copy(v));const fh=pl.find(P=>P.t=='h')||pl[0];az=tAz=an(fh.k);
['#setup','#menu','#win'].forEach(s=>$(s).classList.add('hide'));msg('');run()}
const SEATT={h:'Persona',c:'Ordenador',x:'Nadie'};
function setupUI(){$$('#sN button').forEach(b=>b.classList.toggle('on',+b.dataset.v==CF.n));$$('#sM button').forEach(b=>b.classList.toggle('on',+b.dataset.v==+CF.pr));
$('#seats').innerHTML=CL.slice(0,CF.n).map(([n,c],k)=>`<button class="seat${CF.s[k]=='x'?' x':''}" data-k="${k}" style="--c:${c}"><i></i><b>${n}</b>${CF.pr?`<small>Pareja ${'ABC'[k%(CF.n/2)]}</small>`:''}<span>${SEATT[CF.s[k]]}</span></button>`).join('');
$('#cont').style.display=loadSave()&&!G?'':'none';$('#back').style.display=G&&!G.over?'':'none';$('#err').textContent='';
if(!G){while(PC.children.length)PC.remove(PC.children[0]);hl0();geo(CF.n);board()}}
$('#sN').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.n=+b.dataset.v;sv();setupUI()};
$('#sM').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.pr=+b.dataset.v;if(CF.pr)CF.s=CF.s.map(t=>t=='x'?'c':t);sv();setupUI()};
$('#seats').onclick=e=>{const b=e.target.closest('.seat');if(!b)return;const k=+b.dataset.k,o=CF.pr?['h','c']:['h','c','x'];CF.s[k]=o[(o.indexOf(CF.s[k])+1)%o.length];sv();setupUI()};
$('#go').onclick=()=>{if(CF.s.slice(0,CF.n).filter(t=>t!='x').length<2)return $('#err').textContent='Hacen falta al menos 2 jugadores.';newGame()};
$('#cont').onclick=()=>{const s=loadSave();if(s)newGame(s)};
$('#back').onclick=()=>{$('#setup').classList.add('hide');paused=false};
$('#die').onclick=()=>{if(waitRoll){const r=waitRoll;waitRoll=null;r()}};
$('#menuB').onclick=()=>{if(!G)return;paused=true;tgs();$('#menu').classList.remove('hide')};
$('#mRes').onclick=()=>{$('#menu').classList.add('hide');paused=false};
$('#mNew').onclick=()=>{$('#menu').classList.add('hide');setupUI();$('#setup').classList.remove('hide')};
const tgs=()=>{$('#tCam').setAttribute('aria-pressed',!!ST.cam);$('#tSnd').setAttribute('aria-pressed',!!ST.snd);$$('#sSp button').forEach(b=>b.classList.toggle('on',+b.dataset.v==ST.sp))};
$('#tCam').onclick=()=>{ST.cam=ST.cam?0:1;sv();tgs()};$('#tSnd').onclick=()=>{ST.snd=ST.snd?0:1;sv();tgs()};
$('#sSp').onclick=e=>{const b=e.target.closest('button');if(!b)return;ST.sp=+b.dataset.v;sv();tgs()};
$('#wAg').onclick=()=>newGame();$('#wMn').onclick=()=>{$('#win').classList.add('hide');G=null;setupUI();$('#setup').classList.remove('hide')};
const pts=new Map();let s0=null,pd0=1,zf0=1;const pdst=()=>{const a=[...pts.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1};
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1)s0={t:performance.now(),mv:0};else{if(s0)s0.mv=99;pd0=pdst();zf0=zf}});
cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
if(pts.size==1&&s0){s0.mv+=Math.abs(dx)+Math.abs(dy);if(s0.mv>8){az+=dx*.008;el=Math.min(1.45,Math.max(.42,el+dy*.005));lastDrag=performance.now()}}else if(pts.size==2){zf=Math.min(1.6,Math.max(.4,zf0*pd0/pdst()));lastDrag=performance.now()}});
const up=e=>{if(!pts.delete(e.pointerId))return;if(s0&&!pts.size){if(s0.mv<=8&&performance.now()-s0.t<700)tap(e.clientX,e.clientY);s0=null}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zf=Math.min(1.6,Math.max(.4,zf*(e.deltaY>0?1.08:.93)))},{passive:false});
const start=()=>{$('#load').remove();setupUI();fit();requestAnimationFrame(loop)};
(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,sl(1500)]):Promise.resolve()).then(start);
})();
