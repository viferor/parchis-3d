(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],PI=Math.PI;
if(typeof THREE=='undefined'){$('#load').textContent='No se pudo cargar el motor 3D. Revisa la conexión.';return}
const CL=[['Amarillo','#ffd400'],['Azul','#1e88ff'],['Rojo','#f2302a'],['Verde','#2db52a'],['Morado','#9b4dff'],['Naranja','#ff7a12']];
const RD={sal:'5',c20:1,c10:1,s7:1,t6:1,bar:1,bk:0,dd:0,so:1,cs:0,ss:0,r6:1,reb:0,f1:0,rc:0,gn:4,cm:1};let ST={cam:1,snd:1,sp:1},CF={n:4,pr:0,s:['h','c','c','c','c','c'],r:{...RD}};
try{Object.assign(ST,JSON.parse(localStorage.getItem('p3s')||'{}'));const c=JSON.parse(localStorage.getItem('p3c')||'null');if(c&&c.s)CF=c}catch(e){}CF.r={...RD,...(CF.r||{})};if(ST.lock===undefined)ST.lock=2;
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const COL=(k,cf=CF)=>{const c=new THREE.Color((cf.col&&cf.col[k])||CL[k][1]),h={};c.getHSL(h);const s=+cf.sat||1;c.setHSL(h.h,Math.min(1,h.s*s),Math.min(.85,Math.max(.12,h.l*(s>1?1-(s-1)*.25:1+(1-s)*.3))));return'#'+c.getHexString()};
const sv=()=>{try{localStorage.setItem('p3s',JSON.stringify(ST));localStorage.setItem('p3c',JSON.stringify(CF))}catch(e){}};
let N,S,EP,MP,R0,AP,RC,RI,B;
const CW=1.85,CLN=.82,HW=1.5*CW;const geo=n=>{N=n;S=17*n;EP=S-5;MP=S+3;const t=PI/n;R0=HW/Math.tan(t);AP=R0+8*CLN;RC=AP/Math.cos(t);RI=HW/Math.sin(t);B=RC+.45};
const an=k=>k*2*PI/N,U=k=>[Math.cos(an(k)),Math.sin(an(k))],V=k=>[-Math.sin(an(k)),Math.cos(an(k))];
const ad=(a,b,m=1)=>[a[0]+b[0]*m,a[1]+b[1]*m];
const cell=(k,c,r)=>ad(ad([0,0],U(k),R0+(r+.5)*CLN),V(k),(c-1)*CW);
const tc=s=>{const k=Math.floor(s/17),i=s%17;return i<8?[k,0,i]:i==8?[k,1,7]:[k,2,16-i]};
const HOME=-9,MINP=-4,safe=s=>s%17==3||s%17==8||s%17==13,EX=k=>17*k+13,abs=(P,p)=>(EX(P.k)+p+S)%S;
const keyOf=(P,p)=>p==HOME||p>=MP?null:p<=EP?'t'+abs(P,p):'c'+P.k+'_'+p;
const cen=(P,p)=>p<=EP?cell(...tc(abs(P,p))):cell(P.k,1,7-(p-EP));
const odr=(P,p)=>p<=EP?V(tc(abs(P,p))[0]):V(P.k);
let XE=0,XA=0;const ext=p=>{p=p.slice();if(XE){const i=XA;if(Math.abs(p[i])>=AP-1e-6)p[i]+=Math.sign(p[i])*XE}return p};
const hd=()=>(RI+RC)/2,hc=k=>{const a=an(k)+PI/N,p=[Math.cos(a)*hd(),Math.sin(a)*hd()];if(XE)p[XA]+=Math.sign(p[XA])*XE/2;return p},hr=()=>Math.min(hd()*Math.sin(PI/N)-HW,AP-hd()*Math.cos(PI/N))*.9;
const V3=p=>new THREE.Vector3(p[0],0,-p[1]);
const scr=v=>{const q=v.clone().project(CAM);return[(q.x+1)/2*innerWidth,(1-q.y)/2*innerHeight]};
const cv=$('#cv'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.LinearToneMapping;R.toneMappingExposure=1;
const LC=h=>new THREE.Color(h).convertSRGBToLinear();
const shade=(h,a)=>{const c=new THREE.Color(h);return'#'+(a>0?c.lerp(new THREE.Color(1,1,1),a):c.multiplyScalar(1+a)).getHexString()};
const woodTex=()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,512,0);g.addColorStop(0,'#8a2d10');g.addColorStop(.5,'#a8431c');g.addColorStop(1,'#7c2a0e');x.fillStyle=g;x.fillRect(0,0,512,512);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${Math.random()<.5?'60,15,5':'200,110,60'},${.05+Math.random()*.12})`;x.lineWidth=1+Math.random()*3;x.beginPath();const y=Math.random()*512;x.moveTo(0,y);for(let X=0;X<=512;X+=32)x.lineTo(X,y+Math.sin(X/60+i)*6+Math.random()*3);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.12,.12);t.encoding=THREE.sRGBEncoding;return t};
const SC=new THREE.Scene(),CAM=new THREE.PerspectiveCamera(40,1,.1,300);
{const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene(),sg=new THREE.SphereGeometry(60,32,16),cs=[],tp=new THREE.Color(0xbfe9ff),bt=new THREE.Color(0x0d3b4a);for(let i=0;i<sg.attributes.position.count;i++){const y=sg.attributes.position.getY(i)/60,c=bt.clone().lerp(tp,(y+1)/2);cs.push(c.r,c.g,c.b)}sg.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));es.add(new THREE.Mesh(sg,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));[[0,40,0,30],[30,25,20,14],[-30,20,-15,10]].forEach(([a,b,c,w])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w),new THREE.MeshBasicMaterial({color:new THREE.Color(2.6,2.6,2.4),side:THREE.DoubleSide}));m.position.set(a,b,c);m.lookAt(0,0,0);es.add(m)});SC.environment=pm.fromScene(es,.04).texture}
SC.add(new THREE.HemisphereLight(0xffffff,0x40566e,.25));
const DL=new THREE.DirectionalLight(0xfff0dc,1.15);DL.position.set(7,22,9);DL.castShadow=true;DL.shadow.mapSize.set(2048,2048);DL.shadow.bias=-.0004;DL.shadow.normalBias=.02;SC.add(DL);
const FL=new THREE.DirectionalLight(0xa8dcff,.35);FL.position.set(-10,8,-12);SC.add(FL);
const BG=new THREE.Group(),PC=new THREE.Group(),MK=new THREE.Group();SC.add(BG,PC,MK);
for(let i=0;i<32;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.34,28).rotateX(-PI/2),new THREE.MeshBasicMaterial({transparent:true,opacity:.6,depthWrite:false}));m.visible=false;MK.add(m)}
function board(kp){const Bx=B+(XA==0?XE:0),By=B+(XA==1?XE:0),Bm=Math.max(Bx,By);
while(BG.children.length)BG.remove(BG.children[0]);
const mk=(C,bm)=>{const c2=document.createElement('canvas');c2.width=Math.round(C*Bx/Bm);c2.height=Math.round(C*By/Bm);const x=c2.getContext('2d'),s=C/(2*Bm),X=p=>[(p[0]+Bx)*s,(By-p[1])*s];
const pth=a=>{x.beginPath();a.forEach((p,i)=>{const q=X(p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath()};
const fl=(a,f,st,lw)=>{pth(a);if(f&&(!bm||f[0]=='!')){x.fillStyle=typeof f=='string'?f.replace('!',''):f;x.fill()}if(st){x.strokeStyle=bm?'#000':st;x.lineWidth=lw*s*(bm?1.6:1);x.stroke()}};
const ci=(p,r,f,st,lw)=>{const q=X(p);x.beginPath();x.arc(q[0],q[1],r*s,0,7);if(f&&(!bm||f[0]=='!')){x.fillStyle=typeof f=='string'?f.replace('!',''):f;x.fill()}if(st){x.strokeStyle=bm?'#000':st;x.lineWidth=lw*s*(bm?1.6:1);x.stroke()}};
const rg=(p,r,c0,c1)=>{const q=X(p),g=x.createRadialGradient(q[0],q[1],0,q[0],q[1],r*s);g.addColorStop(0,c0);g.addColorStop(1,c1);return g};
const vx=(k,r)=>{const a=an(k)+PI/N;return ext([Math.cos(a)*r,Math.sin(a)*r])},O=[0,0],INK='#1d2433';
fl([...Array(N)].map((_,k)=>vx(k,RC)),bm?'!#fff':'#fbfcff');
for(let k=0;k<N;k++){const c=COL(k),u=U(k),v=V(k),k1=(k+1)%N,h=hc(k);
if(XE&&Math.abs(u[XA])>.5)fl([ad(ad(O,u,AP),v,-HW),ad(ad(O,u,AP+XE),v,-HW),ad(ad(O,u,AP+XE),v,HW),ad(ad(O,u,AP),v,HW)],bm?'!#fff':'#e8eef7',INK,.06);
pth([vx(k,RI),ext(ad(ad(O,u,AP),v,HW)),vx(k,RC),ext(ad(ad(O,U(k1),AP),V(k1),-HW))]);if(!bm){x.fillStyle=rg(h,hr()*2.6,c,shade(c,-.1));x.fill()}x.strokeStyle=bm?'#000':INK;x.lineWidth=s*.06;x.stroke();
ci(h,hr(),bm?null:rg(h,hr(),'rgba(255,255,255,.1)','rgba(255,255,255,0)'),'#fff',.18);
pth([O,vx(k-1,RI),vx(k,RI)]);if(!bm){x.fillStyle=c;x.fill()}x.strokeStyle=bm?'#000':INK;x.lineWidth=s*.05;x.stroke();
for(let cc=0;cc<3;cc++)for(let r=0;r<8;r++){const m=cell(k,cc,r),q=[ad(ad(m,u,-CLN/2),v,-CW/2),ad(ad(m,u,CLN/2),v,-CW/2),ad(ad(m,u,CLN/2),v,CW/2),ad(ad(m,u,-CLN/2),v,CW/2)];
if(cc==1&&r<7){fl(q,c,INK,.045);continue}
const sq=cc==0?17*k+r:cc==1?17*k+8:17*k+16-r,ex=sq%17==13;
fl(q,ex?c:safe(sq)?'#a4a7ad':'#fff',INK,.045);
if(safe(sq))ci(ad(m,v,-(cc==1?1:cc-1)*CW*.16),CLN*.38,ex?null:'#fff','#fff',.06);
if(!bm){x.save();const p=X(ad(m,v,(cc==1?1:cc-1)*CW*.31));x.translate(p[0],p[1]);x.rotate(-an(k)-PI/2);x.fillStyle=ex?'#fff':'#2b2f38';x.font=`500 ${Math.round(.4*s)}px 'Helvetica Neue',Helvetica,Arial,Roboto,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText((sq-8+S)%S||S,0,0);x.restore()}}}
if(!bm){const g=x.createRadialGradient(c2.width/2,c2.height/2,C*.1,c2.width/2,c2.height/2,C*.55);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,20,40,.06)');pth([...Array(N)].map((_,k)=>vx(k,RC)));x.fillStyle=g;x.fill()}
fl([...Array(N)].map((_,k)=>vx(k,RC)),null,INK,.12);
const T=new THREE.CanvasTexture(c2);T.anisotropy=R.capabilities.getMaxAnisotropy();if(!bm)T.encoding=THREE.sRGBEncoding;return T};
const pl=new THREE.Mesh(new THREE.PlaneGeometry(2*Bx,2*By).rotateX(-PI/2),new THREE.MeshStandardMaterial({map:mk(R.capabilities.maxTextureSize>=8192?4096:2048,0),bumpMap:mk(1024,1),bumpScale:.035,transparent:true,alphaTest:.5,roughness:.9,metalness:0,envMapIntensity:.05}));pl.receiveShadow=true;
const vxs=r=>[...Array(N)].map((_,k)=>{const a=an(k)+PI/N,p=ext([Math.cos(a)*r,Math.sin(a)*r]);return new THREE.Vector2(p[0],p[1])});
const rs=new THREE.Shape(vxs(RC+.45));rs.holes.push(new THREE.Path(vxs(RC+.02)));
const wm=new THREE.MeshPhysicalMaterial({map:woodTex(),roughness:.4,envMapIntensity:.5,clearcoat:1,clearcoatRoughness:.12});
const rim=new THREE.Mesh(new THREE.ExtrudeGeometry(rs,{depth:.22,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelSegments:4}).rotateX(-PI/2),wm);rim.position.y=-.05;rim.castShadow=rim.receiveShadow=true;
const bs=new THREE.Mesh(XE?new THREE.BoxGeometry(2*(AP+.4+(XA==0?XE:0)),.8,2*(AP+.4+(XA==1?XE:0))):new THREE.CylinderGeometry(RC+.5,RC+.7,.8,N,1,false,PI/2-PI/N),wm);bs.position.y=-.45;bs.castShadow=true;bs.receiveShadow=true;
const gr=new THREE.Mesh(new THREE.PlaneGeometry(B*5,B*5).rotateX(-PI/2),new THREE.ShadowMaterial({opacity:.3}));gr.position.y=-.86;gr.receiveShadow=true;
BG.add(rim);BG.add(pl,bs,gr);if(!kp||!WD)physWorld();const sc=DL.shadow.camera;sc.left=sc.bottom=-Bm*1.4;sc.right=sc.top=Bm*1.4;sc.near=1;sc.far=80;sc.updateProjectionMatrix();fit()}
const PG=new THREE.LatheGeometry([[0,0],[.235,0],[.25,.015],[.255,.04],[.245,.07],[.21,.095],[.16,.125],[.125,.18],[.1,.27],[.088,.36],[.095,.4],[.14,.42],[.16,.44],[.15,.465],[.11,.485],[.06,.5],[0,.5]].map(p=>new THREE.Vector2(p[0],p[1])),40),HG=new THREE.SphereGeometry(.135,32,24),RG=new THREE.TorusGeometry(.31,.04,8,32).rotateX(PI/2);
const V2=p=>new THREE.Vector2(p[0],p[1]),PGc=new THREE.LatheGeometry([[0,0],[.22,0],[.245,.012],[.255,.04],[.255,.1],[.245,.125],[.225,.135],[.205,.13],[.195,.115],[.18,.11],[.16,.122],[.14,.11],[.08,.105],[0,.105]].map(V2),48),PGb=new THREE.LatheGeometry([[0,0],[.2,0],[.215,.02],[.2,.05],[.12,.075],[0,.075]].map(V2),40),HGb=new THREE.SphereGeometry(.17,32,24);
const PTX={};function ptex(col){if(PTX[col])return PTX[col];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,256,0,0);g.addColorStop(0,shade(col,-.45));g.addColorStop(.4,shade(col,-.1));g.addColorStop(.75,col);g.addColorStop(1,shade(col,-.05));x.fillStyle=g;x.fillRect(0,0,256,256);for(let i=0;i<18;i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${.03+Math.random()*.05})`;const y=Math.random()*256;x.fillRect(0,y,256,1+Math.random()*3)}for(let i=0;i<2600;i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${Math.random()*.07})`;x.fillRect(Math.random()*256,Math.random()*256,1.5,1.5)}[.22,.5,.78].forEach(v=>{x.fillStyle='rgba(0,0,0,.14)';x.fillRect(0,256*(1-v)-1,256,2);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,256*(1-v)+1,256,1)});const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const n=document.createElement('canvas');n.width=n.height=128;const y=n.getContext('2d');y.fillStyle='#808080';y.fillRect(0,0,128,128);for(let i=0;i<1400;i++){const v=110+Math.random()*40|0;y.fillStyle=`rgb(${v},${v},${v})`;y.fillRect(Math.random()*128,Math.random()*128,1,1)}const b=new THREE.CanvasTexture(n);b.wrapS=b.wrapT=THREE.RepeatWrapping;b.repeat.set(3,3);return PTX[col]=[t,b]}
function pawn(col,ty){const[tx,bt]=ptex(col),g=new THREE.Group(),m=new THREE.MeshPhysicalMaterial({map:tx,bumpMap:bt,bumpScale:.004,roughness:.38,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.55}),r=new THREE.Mesh(RG,new THREE.MeshBasicMaterial({color:0x111827}));const add=(geo,y,sy)=>{const o=new THREE.Mesh(geo,m);o.position.y=y;o.scale.y=sy;o.castShadow=true;g.add(o)};if(ty=='c')add(PGc,0,1);else if(ty=='b'){add(PGb,0,1);add(HGb,.24,1)}else{add(PG,0,1.2);add(HG,.68,1.2)}r.position.y=.03;r.visible=false;g.add(r);g.scale.setScalar(1.5);g.userData={m,r};return g}
let lt=0,az=0,el=1.05,dist=30,zf=1,tAz=null,lastDrag=0,tw=[];
const VO={x:0,y:0};const camPos=()=>{const d=dist*zf;CAM.position.set(Math.cos(az)*Math.cos(el)*d,Math.sin(el)*d,Math.sin(az)*Math.cos(el)*d);CAM.lookAt(0,-1,0);CAM.updateMatrixWorld()};
function fit(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);CAM.aspect=w/h;if(VO.x||VO.y)CAM.setViewOffset(w,h,VO.x,VO.y,w,h);else CAM.clearViewOffset();CAM.updateProjectionMatrix();if(!B)return;const f=Math.tan(CAM.fov*PI/360);dist=(AP+1.3)*1.12/(f*Math.min(1,CAM.aspect))}
addEventListener('resize',()=>{fit();if(ST.lock==2)setTimeout(bestFit,50)});
function bestFit(){if(!B)return;const w=innerWidth,h=innerHeight,hm=document.body.classList.contains('home'),ld=document.body.classList.contains('land'),wd=e=>e?e.getBoundingClientRect().width:0;let t=$('#top').getBoundingClientRect().bottom+4,b=h-(hm?$('#home .card').getBoundingClientRect().height+22:$('#bot').getBoundingClientRect().height)-4,sd=0;if(ld){t=6;b=h-6;sd=Math.max(wd($('#turn')),Math.max(wd($('#chips')),wd($('#dbox'))),wd($('.tb')))+20}const rc=ST.rc!==0&&N==4;if(rc&&ld){sd=6}let sl0=sd,sr=sd;if(ld&&hm){sl0=8;sr=wd($('#home .card'))+36}el=PI/2-1e-4;CAM.fov=30;if(TP&&TP.t=='h')az=-an(TP.k);VO.x=VO.y=0;fit();
{let xa=0,xe=0;if(rc){camPos();const v=new THREE.Vector3().setFromMatrixColumn(CAM.matrixWorld,w>h?0:1);xa=Math.abs(v.x)>Math.abs(v.z)?0:1;const L=w>h?w-4-sl0-sr:b-t,Sh=w>h?b-t:w-8;xe=Math.max(0,Math.min(7,(AP+.5)*(L/Sh-1)-.05));if(xe<.3)xe=0}if((xa!=XA||Math.abs(xe-XE)>.05)&&!dieQ){XA=xa;XE=xe;board(1);if(G)layout().forEach((v,o)=>o.position.copy(v))}}
const ps=[];for(let k=0;k<N;k++){const a=an(k)+PI/N,r=RC+.12,p=ext([Math.cos(a)*r,Math.sin(a)*r]);ps.push(new THREE.Vector3(p[0],0,-p[1]))}
const bb=()=>{camPos();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;ps.forEach(p=>{const s=scr(p);x0=Math.min(x0,s[0]);x1=Math.max(x1,s[0]);y0=Math.min(y0,s[1]);y1=Math.max(y1,s[1])});return{x0,x1,y0,y1}};
let lo=.2,hi=3;for(let i=0;i<24;i++){zf=(lo+hi)/2;const q=bb();if(q.x1-q.x0<=w-4-sl0-sr&&q.y1-q.y0<=b-t)hi=zf;else lo=zf}zf=hi;const q=bb();VO.x=(q.x0+q.x1)/2-w/2-(sl0-sr)/2;VO.y=(q.y0+q.y1)/2-(t+b)/2;fit();ST.lock=2;saveView()}
const saveView=()=>{ST.view={az,el,zf,vx:VO.x,vy:VO.y};sv();vbtn()};
const vbtn=()=>{$('#lockB').setAttribute('aria-pressed',!!ST.lock);$('#fitB').setAttribute('aria-pressed',ST.lock==2)};
const tween=(o,to,ms,h=0)=>new Promise(r=>{if(ms<=1){o.position.copy(to);return r()}tw.push({o,f:o.position.clone(),to:to.clone(),ms,h,s:performance.now(),r})});
function loop(now){requestAnimationFrame(loop);const dt=Math.min(100,now-(lt||now));lt=now;
if(dieQ&&WD&&!paused){const f=1/SP();const hs=1/120,mx=Math.ceil(10*f);WD._acc=(WD._acc||0)+Math.min(dt,70)/1000*f;let ns=0;while(WD._acc>=hs&&ns<mx){WD.internalStep(hs);WD._acc-=hs;ns++}if(ns>=mx)WD._acc=0;let mv=0,zz=true;for(let i=0;i<dieQ.n;i++){const b=DBS[i];DMS[i].position.copy(b.position);DMS[i].quaternion.copy(b.quaternion);mv+=b.velocity.length()+b.angularVelocity.length();if(b.sleepState!=CANNON.Body.SLEEPING)zz=false}dieQ.still=mv<.12*dieQ.n?dieQ.still+dt*f:0;const bad=b=>topY(b)<=.96||b.position.y>DS*.8,fl=!DBS.slice(0,dieQ.n).some(bad),st=zz||dieQ.still>300;if(st&&!fl&&(dieQ.nu||0)<4){dieQ.nu=(dieQ.nu||0)+1;DBS.slice(0,dieQ.n).forEach(b=>{if(bad(b)){const l=Math.hypot(b.position.x,b.position.z)||1;b.wakeUp();b.velocity.set(-b.position.x/l*1.6+rnd(.6),2.4,-b.position.z/l*1.6+rnd(.6));b.angularVelocity.set(rnd(5),rnd(5),rnd(5))}});dieQ.still=0}else if(st||now-dieQ.t>12000*SP()){const q=dieQ;dieQ=null;DBS.slice(0,q.n).forEach((b,i)=>{snapF(b);DMS[i].position.copy(b.position);DMS[i].quaternion.copy(b.quaternion)});q.r(DBS.slice(0,q.n).map(topFace))}}
if(!G&&!ST.lock)az+=.002;else if(G&&!ST.lock&&tAz!=null&&ST.cam&&now-lastDrag>2500){const d=((tAz-az)%(2*PI)+3*PI)%(2*PI)-PI;az+=d*.05}
camPos();
tw=tw.filter(a=>{const t=Math.min(1,(now-a.s)/a.ms),e=t<.5?2*t*t:1-((-2*t+2)**2)/2;a.o.position.lerpVectors(a.f,a.to,e);a.o.position.y+=a.h*Math.sin(PI*t);if(t>=1){a.r();return false}return true});
const k=1+.18*Math.sin(now/140);if(G)G.pl.forEach(P=>P.mesh.forEach(m=>{const r=m.userData.r;if(r.visible){r.scale.set(k,1,k);m.userData.m.emissive.setScalar(.12+.1*Math.sin(now/140))}else m.userData.m.emissive.setScalar(0)}));
MK.children.forEach(m=>m.visible&&(m.material.opacity=.45+.25*Math.sin(now/140)));
R.render(SC,CAM)}
let AC=null,MG=null;const ac=()=>{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.connect(AC.destination);loadCB()}MG.gain.value=ST.vol==null?1:ST.vol;return AC};
const tone=(f,d=.08,ty='sine',v=.15,f2)=>{if(!ST.snd)return;try{const A=ac(),o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(MG);o.start(t);o.stop(t+d)}catch(e){}};
let nb=null;const noise=(d,fr,q,v,fr2,ty='bandpass')=>{if(!ST.snd)return;try{const A=ac(),t=A.currentTime;if(!nb){nb=A.createBuffer(1,Math.floor(A.sampleRate*1.2),A.sampleRate);const c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;f.type=ty;f.frequency.setValueAtTime(fr,t);if(fr2)f.frequency.exponentialRampToValueAtTime(fr2,t+d);f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(MG);s.start(t,Math.random()*.5);s.stop(t+d)}catch(e){}};
const arp=(fs,st,ty='triangle',v=.12,d=.22)=>fs.forEach((f,i)=>setTimeout(()=>tone(f,d,ty,v),i*st*1000)),R1=()=>Math.random();
const SE={dado:['Choque del dado',{mesa:['Madera grave',v=>{const k=R1();noise(.09,380+k*260,1.3,1.1*v,220);tone(150+k*60,.07,'triangle',.22*v,90);tone(520+k*180,.025,'sine',.05*v)}],madera:['Madera clara',v=>noise(.07,900+R1()*900,1.4,.9*v)],plastico:['Plástico',v=>noise(.04,3800+R1()*2000,2.2,.6*v)],suave:['Suave',v=>noise(.1,700+R1()*400,1,.5*v)],marfil:['Marfil',v=>{noise(.05,2600+R1()*1200,3,.7*v);tone(1900+R1()*500,.04,'sine',.05*v)}]}],
ficha:['Paso de ficha',{toc:['Toc',()=>tone(640+R1()*90,.05,'triangle',.07)],madera:['Madera',()=>noise(.06,900+R1()*200,3,.4)],pop:['Pop',()=>tone(420,.08,'sine',.12,900)],clic:['Clic',()=>noise(.02,4000,1,.3)]}],
comer:['Comer ficha',{golpe:['Golpe',()=>{tone(200,.3,'sawtooth',.1);tone(95,.45,'square',.07)}],zas:['Zas',()=>noise(.35,3500,1.5,.5,250)],boing:['Boing',()=>tone(320,.45,'sine',.18,70)],risa:['Risa',()=>[0,1,2,3].forEach(i=>setTimeout(()=>tone(520-i*40,.12,'square',.06,420-i*40),i*130))]}],
meta:['Llegar a meta',{campana:['Campana',()=>[880,1320,1760].forEach((f,i)=>tone(f,1.3-i*.3,'sine',.09/(i+1)))],fanfarria:['Fanfarria',()=>arp([523,659,784],.11)],estrella:['Estrella',()=>arp([1047,1319,1568,2093],.06,'sine',.08,.3)]}],
victoria:['Victoria',{fanfarria:['Fanfarria',()=>arp([523,659,784,1047],.12)],aplausos:['Aplausos',()=>{for(let i=0;i<40;i++)setTimeout(()=>noise(.06,1800+R1()*1500,.8,.25+R1()*.25),i*45+R1()*40)}],organo:['Órgano',()=>arp([392,523,659,784,1047],.18,'square',.06,.5)]}],
turno:['Tu turno',{ding:['Ding',()=>tone(988,.3,'sine',.1)],doble:['Ding-dong',()=>{tone(784,.18,'sine',.1);setTimeout(()=>tone(1047,.3,'sine',.1),150)}],silbato:['Silbato',()=>tone(2100,.25,'sine',.06,2400)]}]};
const d2b=u=>{const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer};
const SD={dado:'mesa',ficha:'toc',comer:'golpe',meta:'campana',victoria:'fanfarria',turno:'ding'},CB={};
const loadCB=()=>Object.keys(SE).forEach(e=>{try{const u=localStorage.getItem('p3snd_'+e);if(u&&!CB[e])Promise.resolve(d2b(u)).then(b=>AC.decodeAudioData(b)).then(x=>CB[e]=x).catch(()=>{})}catch(_){}});
let lc=0;const play=(e,v=1)=>{if(!ST.snd)return;const sel=(ST.sn&&ST.sn[e])||SD[e];if(sel=='off')return;if(e=='dado'){const t0=performance.now();if(t0-lc<35)return;lc=t0}if(sel=='custom'){try{const A=ac(),b=CB[e];if(!b)return;const s=A.createBufferSource(),g=A.createGain();s.buffer=b;g.gain.value=Math.min(1,v);s.connect(g).connect(MG);s.start()}catch(_){}return}const p=SE[e][1][sel]||SE[e][1][SD[e]];p[1](v)};
addEventListener('pointerdown',()=>{if(ST.snd){try{ac().resume()}catch(e){}}});
const tick=()=>play('ficha'),boom=()=>play('comer'),rollS=()=>[0,90,170].forEach(t=>setTimeout(()=>clack(.25),t)),fan=()=>play('victoria');
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},FR={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]},cubes=$$('.cube');
cubes.forEach(c=>c.innerHTML=[1,2,3,4,5,6].map(n=>`<div class="f f${n}">${[...Array(9)].map((_,i)=>`<i class="${PIP[n].includes(i)?'on':''}"></i>`).join('')}</div>`).join(''));
const clack=v=>play('dado',v);
const PH=typeof CANNON!='undefined',DS=1.25,FV=[1,6,2,5,3,4],FN=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];let WD=null,DBS=[],dieQ=null,FLK=null;
const rnd=m=>(Math.random()-.5)*2*m;
const dieTex=n=>{const C=256,c=document.createElement('canvas');c.width=c.height=C;const x=c.getContext('2d'),P=[[.25,.25],[.5,.25],[.75,.25],[.25,.5],[.5,.5],[.75,.5],[.25,.75],[.5,.75],[.75,.75]],g=x.createRadialGradient(C*.4,C*.35,C*.05,C/2,C/2,C*.75);g.addColorStop(0,'#fbf1d8');g.addColorStop(.6,'#efdfb8');g.addColorStop(1,'#dcc595');x.fillStyle=g;x.fillRect(0,0,C,C);
for(let i=0;i<26;i++){x.strokeStyle=`rgba(170,140,90,${.04+Math.random()*.06})`;x.lineWidth=1+Math.random()*2;x.beginPath();const y=Math.random()*C;x.moveTo(0,y);x.bezierCurveTo(C*.3,y+rnd(12),C*.7,y+rnd(12),C,y+rnd(8));x.stroke()}
PIP[n].forEach(i=>{const px=P[i][0]*C,py=P[i][1]*C,r=(n==1?.13:.085)*C,h=x.createRadialGradient(px+r*.25,py+r*.25,r*.05,px,py,r);h.addColorStop(0,'#1a1a1a');h.addColorStop(.6,'#040404');h.addColorStop(1,'#000');x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=h;x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2.2;x.beginPath();x.arc(px,py,r+1.2,-.1*PI,.6*PI);x.stroke();x.strokeStyle='rgba(60,40,20,.35)';x.lineWidth=2;x.beginPath();x.arc(px,py,r+1,.9*PI,1.6*PI);x.stroke();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(px-r*.32,py-r*.35,r*.28,r*.16,-.6,0,7);x.fill()});
const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const rbox=(s,r)=>{const g=new THREE.BoxGeometry(s,s,s,8,8,8),p=g.attributes.position,nm=g.attributes.normal,h=s/2-r,v=new THREE.Vector3(),c=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(Math.max(-h,Math.min(h,v.x)),Math.max(-h,Math.min(h,v.y)),Math.max(-h,Math.min(h,v.z)));const d=v.clone().sub(c).normalize();v.copy(c).addScaledVector(d,r);p.setXYZ(i,v.x,v.y,v.z);nm.setXYZ(i,d.x,d.y,d.z)}return g};
const DMAT=FV.map(n=>new THREE.MeshPhysicalMaterial({map:dieTex(n),roughnessMap:dieTex(n),roughness:.6,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:.8})),DGEO=rbox(DS,DS*.16),DMS=[0,1].map(()=>{const m=new THREE.Mesh(DGEO,DMAT);m.castShadow=true;m.visible=false;SC.add(m);return m});
function physWorld(){if(!PH)return;dieQ=null;DMS.forEach(m=>m.visible=false);WD=new CANNON.World();WD.gravity.set(0,-24,0);WD.allowSleep=true;WD.broadphase=new CANNON.NaiveBroadphase();WD.solver.iterations=12;
const gm=new CANNON.Material(),dm=new CANNON.Material();WD.addContactMaterial(new CANNON.ContactMaterial(gm,dm,{friction:.38,restitution:.28}));WD.addContactMaterial(new CANNON.ContactMaterial(dm,dm,{friction:.25,restitution:.35}));
const g=new CANNON.Body({mass:0,material:gm});g.addShape(new CANNON.Plane());g.quaternion.setFromAxisAngle(new CANNON.Vec3(1,0,0),-PI/2);WD.addBody(g);
for(let k=0;k<N;k++){const u=U(k),w=new CANNON.Body({mass:0,material:gm});w.addShape(new CANNON.Plane());w.position.set(u[0]*(AP+.02),0,u[1]*(AP+.02));w.quaternion.setFromVectors(new CANNON.Vec3(0,0,1),new CANNON.Vec3(-u[0],0,-u[1]));WD.addBody(w)}
DBS=[0,1].map(()=>{const b=new CANNON.Body({mass:1,material:dm,linearDamping:.1,angularDamping:.22});b.addShape(new CANNON.Box(new CANNON.Vec3(DS/2,DS/2,DS/2)));b.allowSleep=true;b.sleepSpeedLimit=.08;b.sleepTimeLimit=.4;b.inW=0;b.addEventListener('collide',e=>{const v=Math.abs(e.contact.getImpactVelocityAlongNormal());if(v>.8)clack(Math.min(1,v/14))});return b})}
function restDice(P){const n=G.r.dd?2:1,a=-an(P.k);DMS.forEach((D,i)=>{if(i>=n){D.visible=false;return}if(D.visible&&!dieQ)return;D.position.set(Math.cos(a)*(AP-2.2)-Math.sin(a)*(n>1?(i?.9:-.9):0),DS/2,Math.sin(a)*(AP-2.2)+Math.cos(a)*(n>1?(i?.9:-.9):0));D.quaternion.set(0,0,0,1);D.visible=true})}
const syncB=b=>{b.previousPosition.copy(b.position);b.interpolatedPosition.copy(b.position);b.interpolatedQuaternion.copy(b.quaternion)};
function throwDice(P,n){if(!PH||!WD)return Promise.resolve([...Array(n)].map(()=>1+Math.floor(Math.random()*6)));
DBS.forEach((b,i)=>{if(i<n&&!b.inW){WD.addBody(b);b.inW=1}if(i>=n&&b.inW){WD.removeBody(b);b.inW=0;DMS[i].visible=false}});
const fk=FLK;FLK=null;for(let i=0;i<n;i++){const b=DBS[i];let u,sp,pw=1;if(fk){const D=DMS[i],s=Math.hypot(fk.v[0],fk.v[1]);b.position.set(D.position.x,1.4,D.position.z);b.quaternion.set(D.quaternion.x,D.quaternion.y,D.quaternion.z,D.quaternion.w);b.wakeUp();b.velocity.set(fk.v[0]+rnd(.4),1+s*.06,fk.v[1]+rnd(.4));const av=3+s*1.1;b.angularVelocity.set(rnd(av),rnd(av),rnd(av));DMS[i].visible=true;syncB(b);continue}else{const D=DMS[i],a=-an(P.k),o=n>1?(i?.9:-.9):0;let x=D.position.x,z=D.position.z;if(!D.visible){x=Math.cos(a)*(AP-2.2)-Math.sin(a)*o;z=Math.sin(a)*(AP-2.2)+Math.cos(a)*o}const tx=rnd(AP*.35)-Math.cos(a)*AP*.1,tz=rnd(AP*.35)-Math.sin(a)*AP*.1,dx=tx-x,dz=tz-z,dl=Math.hypot(dx,dz)||1;u=[-dx/dl,-dz/dl];sp=Math.min(7,dl*.9)+Math.random();b.position.set(x,DS/2+.25,z);b.quaternion.set(D.quaternion.x,D.quaternion.y,D.quaternion.z,D.quaternion.w)}b.wakeUp();b.velocity.set(-u[0]*sp+rnd(.5),6+Math.random()*1.5,-u[1]*sp+rnd(.5));const av=9+Math.random()*5;b.angularVelocity.set(rnd(av),rnd(av),rnd(av));syncB(b);DMS[i].visible=true}
return new Promise(r=>dieQ={r,t:performance.now(),still:0,n})}
function topY(b){const q=new THREE.Quaternion(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w);return Math.max(...FN.map(n=>new THREE.Vector3(n[0],n[1],n[2]).applyQuaternion(q).y))}
function snapF(b){const q=new THREE.Quaternion(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w);let bn=null,by=-9;FN.forEach(n=>{const v=new THREE.Vector3(n[0],n[1],n[2]).applyQuaternion(q);if(v.y>by){by=v.y;bn=v}});const c=new THREE.Quaternion().setFromUnitVectors(bn,new THREE.Vector3(0,1,0)).multiply(q);b.quaternion.set(c.x,c.y,c.z,c.w);b.position.y=DS/2;b.velocity.set(0,0,0);b.angularVelocity.set(0,0,0);syncB(b)}
function topFace(b){const q=new THREE.Quaternion(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w);let k=0,by=-9;FN.forEach((n,i)=>{const y=new THREE.Vector3(n[0],n[1],n[2]).applyQuaternion(q).y;if(y>by){by=y;k=i}});return FV[k]}
let spin=0;const showDie=(n,ms,i=0)=>{const[a,b]=FR[n],c=cubes[i];c.style.transition=`transform ${ms}ms cubic-bezier(.2,.9,.3,1)`;c.style.transform=`rotateX(-20deg) rotateY(25deg) rotateX(${a+360*spin}deg) rotateY(${b+360*(spin+1)}deg)`};
let G=null,TP=null,waitRoll=null,waitPick=null,paused=false;
const W=async p=>{const g=G,r=await p;if(g!==G)throw'x';return r};
const sl=ms=>new Promise(r=>{const f=()=>paused?setTimeout(f,200):r();setTimeout(f,ms)});
let TS=1;try{TS=+localStorage.getItem('p3t')||1}catch(e){}const SP=()=>TS;
const msg=t=>$('#msg').textContent=t;
let tT=0;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),1300)};
const ally=(a,b)=>a===b||(G.pairs&&a.team==b.team);
const mate=P=>G.pl.find(Q=>Q!==P&&Q.team==P.team);
const ctrl=P=>G.pairs&&fin(P)?mate(P):P,fin=P=>P.p.filter(x=>x==MP).length>=(+G.r.gn||4),sf=x=>!G.r.ss&&safe(x),mcap=(C,o,s)=>o.length==1&&o[0].pl!==C&&G.pairs&&G.r.cm&&ally(o[0].pl,C)&&!sf(s);
function occ(){const O=new Map();for(const Q of G.pl)Q.p.forEach((p,i)=>{const k=keyOf(Q,p);if(k){if(!O.has(k))O.set(k,[]);O.get(k).push({pl:Q,i})}});return O}
const SAL=()=>G.se||G.r.sal,canExit=d=>SAL()=='a'||d==5||(SAL()=='56'&&d==6),exitTxt=()=>({5:'un 5',56:'un 5 o un 6',a:'cualquier número'})[SAL()];
function exitM(C,O,adv=0){const h=C.p.indexOf(HOME);if(h<0)return null;const o=O.get('t'+EX(C.k))||[];let ok=o.length<2,cap=null;if(!ok){const en=o.filter(x=>!ally(x.pl,C));if(en.length){ok=true;cap=en[en.length-1]}}if(G.r.cs&&!cap){const en=o.filter(x=>!ally(x.pl,C));if(en.length){ok=true;cap=en[en.length-1]}}if(!ok)return null;
if(adv>0&&!cap){let fine=true;for(let q=1;q<=adv;q++){const r=O.get(keyOf(C,q))||[];if(r.length>=2&&(q==adv||(G.r.bar&&r[0].pl===r[1].pl))){fine=false;break}}if(fine){const r=O.get(keyOf(C,adv))||[];const mc=mcap(C,r,abs(C,adv));return{pl:C,i:h,from:HOME,to:adv,cap:(r.length==1&&!ally(r[0].pl,C)&&!sf(abs(C,adv)))||mc?r[0]:null,cm:mc?1:0}}}
return{pl:C,i:h,from:HOME,to:0,cap}}
function legal(C,v,dice,d){const O=occ(),ms=[];
if(dice&&canExit(d)){const em=exitM(C,O,SAL()=='a'&&!G.r.dd?v:0);if(em){if((SAL()!='a'||G.r.dd)&&G.r.so)return[em];ms.push(em)}}
const tryM=(i,p,t)=>{const st=t>p?1:-1;for(let q=p+st;st>0?q<=t&&q<MP:q>=t;q+=st){const o=O.get(keyOf(C,q))||[];if(o.length>=2&&(q==t||(G.r.bar&&o[0].pl===o[1].pl)))return}let cap=null,cm=0;if(t<=EP){const o=O.get(keyOf(C,t))||[];if(o.length==1&&!ally(o[0].pl,C)&&!sf(abs(C,t)))cap=o[0];else if(mcap(C,o,abs(C,t))){cap=o[0];cm=1}}if(!ms.some(m=>m.from==p&&m.to==t))ms.push({pl:C,i,from:p,to:t,cap,cm})};
C.p.forEach((p,i)=>{if(p==HOME||p>=MP)return;if(p+v<=MP)tryM(i,p,p+v);else if(G.r.reb){const t=2*MP-p-v;if(t>EP&&t!=p&&(O.get(keyOf(C,t))||[]).length<2&&!ms.some(m=>m.from==p&&m.to==t))ms.push({pl:C,i,from:p,to:t,cap:null})}if(G.r.bk&&p<=EP&&p-v>=MINP)tryM(i,p,p-v)});
if(dice&&v>=6&&G.r.bar){const br=ms.filter(m=>m.from!=HOME&&m.from<=EP&&C.p.filter(x=>x==m.from).length==2);if(br.length)return br}
return ms}
const PRB=(()=>{const a=[],b=[];for(let d=0;d<=14;d++){a[d]=d>=1&&d<=6?1/6:0;let n=0;for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)if(x==d||y==d||x+y==d)n++;b[d]=n/36}return a.map((v,d)=>[v,b[d]])})(),prb=d=>d<0||d>14?0:PRB[d][G.r.dd?1:0];
function pv(p){return p==HOME?0:p>=MP?110:p>EP?55+p:18+p}
function evalS(P,pos){const T=[],E=[],O=new Map();G.pl.forEach((Q,qi)=>pos[qi].forEach(p=>{const k=keyOf(Q,p);if(k){O.set(k,(O.get(k)||[]).concat([Q]))}}));
G.pl.forEach((Q,qi)=>pos[qi].forEach(p=>(ally(Q,P)?T:E).push([Q,p])));
const tm=new Set(G.pl.filter(Q=>!ally(Q,P)).map(Q=>G.pairs?Q.team:Q.k)).size||1;let v=0;
const lone=(Q,p)=>{if(p==HOME||p>EP)return false;const k=keyOf(Q,p),o=O.get(k)||[];return o.length==1&&!sf(abs(Q,p))};
const reach=(A,a,D,dd)=>{if(a==HOME||a>EP||dd==HOME||dd>EP)return 0;const d=(abs(D,dd)-abs(A,a)+S)%S;let r=0;if(d>=1&&a+d<=EP)r+=prb(d);if(G.r.bk){const b=S-d;if(b>=1&&a-b>=MINP)r+=prb(b)}if(G.r.c20&&d==20&&a+d<=EP)r+=.05;return r};
for(const[Q,p]of T){v+=pv(p);if(lone(Q,p)){let r=0;for(const[A,a]of E)r+=reach(A,a,Q,p);v-=Math.min(.9,r)*(pv(p)+25)}}
let ev=0;for(const[Q,p]of E){ev+=pv(p);if(lone(Q,p)){let r=0;for(const[A,a]of T)r+=reach(A,a,Q,p);ev-=Math.min(.9,r)*(pv(p)+25)*.35}}
v-=ev/tm;
if(G.r.bar)for(const[k,o]of O)if(o.length==2&&o[0]===o[1]&&ally(o[0],P)){const[Q]=o,qi=G.pl.indexOf(Q),bp=pos[qi].find(p=>keyOf(Q,p)==k);for(const[A,a]of E.concat(T)){if(A===Q||a==HOME||a>EP)continue;const d=(abs(Q,bp)-abs(A,a)+S)%S;if(d>=1&&d<=12&&a+d<=EP)v+=ally(A,P)?-7:5}}
return v}
function score(m){const P=m.pl,pos=G.pl.map(Q=>Q.p.slice()),pi=G.pl.indexOf(P);pos[pi][m.i]=m.to;if(m.cap)pos[G.pl.indexOf(m.cap.pl)][m.cap.i]=HOME;
let s=evalS(P,pos);if(m.cap&&G.r.c20)s+=14;if(m.to==MP&&G.r.c10)s+=7;return s+Math.random()*1.5}
const best=ms=>ms.reduce((a,m)=>(m.sc=score(m),!a||m.sc>a.sc?m:a),null);
function rpos(P,i){const r=Math.max(.3,hr()-.55);let b=[0,0];for(let t=0;t<80;t++){const a=Math.random()*2*PI,d=Math.sqrt(Math.random())*r,q=[Math.cos(a)*d,Math.sin(a)*d];b=q;if(P.ho.every((o,j)=>j==i||!o||Math.hypot(o[0]-q[0],o[1]-q[1])>1.02))break}return b}
function slot(P,p,i,j,n){if(p==HOME){const h=hc(P.k);P.ho=P.ho||[];if(!P.ho[i])P.ho[i]=rpos(P,i);return[h[0]+P.ho[i][0],h[1]+P.ho[i][1]]}
if(p>=MP){const o=[[.78,-.5],[.78,.5],[.45,-.5],[.45,.5]][j%4];return ad(ad([0,0],U(P.k),R0*o[0]),V(P.k),o[1])}
const c=cen(P,p);return n>1?ad(c,odr(P,p),(j?.25:-.25)*CW):c}
function layout(){const g={},M=new Map();G.pl.forEach(P=>{P.ho=P.ho||[];P.p.forEach((p,i)=>{if(p!=HOME)P.ho[i]=null})});G.pl.forEach(P=>P.p.forEach((p,i)=>{const k=p==HOME?'h'+P.k+i:p>=MP?'m'+P.k:keyOf(P,p);(g[k]=g[k]||[]).push([P,i,p])}));for(const k in g)g[k].forEach(([P,i,p],j,a)=>{P.mesh[i].scale.setScalar(1.8);M.set(P.mesh[i],V3(slot(P,p,i,j,a.length)))});return M}
function hl(ms,sel){G.pl.forEach(P=>P.mesh.forEach(m=>m.userData.r.visible=false));MK.children.forEach(m=>m.visible=false);let j=0;ms.forEach(m=>{m.pl.mesh[m.i].userData.r.visible=true;m.mk=null;if(sel===null||(sel&&(m.pl!==sel.pl||m.from!=sel.from)))return;const k=MK.children[j++];if(k){k.position.copy(V3(m.to>=MP?slot(m.pl,MP,0,0,1):cen(m.pl,m.to))).setY(.03);k.material.color.copy(LC(m.pl.c));k.visible=true;m.mk=k.position}})}
const hl0=()=>MK.children.forEach(m=>m.visible=false);
function chips(){$('#chips').innerHTML=G.pl.map(P=>{const n=P.p.filter(x=>x==MP).length;return`<div class="chip${P===TP?' cur':''}" style="--c:${P.c}"><i></i><b>${esc(P.n)}</b>${G.pairs?`<small>${'ABC'[P.team]}</small>`:''}${P.t=='c'?'<small>CPU</small>':''}<span>${[0,1,2,3].map(j=>`<u class="${j<n?'f':''}"></u>`).join('')}</span></div>`}).join('')}
function ui(P){TP=P;document.documentElement.style.setProperty('--pc',P.c);$('#turn b').textContent=P.n;$('#turn span').textContent=P.t=='c'?'Ordenador':G.pairs?'Pareja '+'ABC'[P.team]:'Persona';if(P.t=='h'){tAz=-an(P.k);if(ST.lock==2&&ST.cam&&G.pl.filter(x=>x.t=='h').length>1)bestFit()}chips()}
async function roll(P){
if(P.t=='h'){$('#die').disabled=false;$('#die').classList.add('go');restDice(P);msg('Toca el dado o arrástralo para lanzarlo');await new Promise(r=>waitRoll=r);$('#die').disabled=true;$('#die').classList.remove('go')}else{msg('Pensando…');await W(sl(900*SP()))}
if(!FLK){rollS();await W(sl(300*SP()))}msg('');const ds=await W(throwDice(P,G.r.dd?2:1));ds.forEach((d,i)=>showDie(d,400,i));msg('Sale '+ds.join(' y '));await W(sl(800*SP()));return ds}
async function pick(P,ms){if(P.t=='c'){hl(ms);await W(sl(900*SP()));hl([]);return best(ms)}
if(ms.length==1){await W(sl(400*SP()));return ms[0]}
const g0=ms[0],one=ms.every(m=>m.pl===g0.pl&&m.from==g0.from),sel=one?{pl:g0.pl,from:g0.from}:null;hl(ms,sel);const m=await new Promise(r=>waitPick={ms,r,sel});hl([]);return m}
function tap(cx,cy){if(waitRoll&&DMS.some(D=>{if(!D.visible)return false;const q=scr(D.position);return Math.hypot(q[0]-cx,q[1]-cy)<70})){const r=waitRoll;waitRoll=null;return r()}if(!waitPick)return;const w=waitPick,dst=v=>{const q=v.clone().project(CAM);return Math.hypot((q.x+1)/2*innerWidth-cx,(1-q.y)/2*innerHeight-cy)};let b=null,bd=50;for(const m of w.ms)if(m.mk){const d=dst(m.mk);if(d<bd){bd=d;b=m}}if(b){waitPick=null;return w.r(b)}let pc=null;bd=56;for(const m of w.ms){const d=dst(m.pl.mesh[m.i].position.clone().setY(.4));if(d<bd){bd=d;pc=m}}if(!pc)return;const gr=w.ms.filter(x=>x.pl===pc.pl&&x.from==pc.from);if(gr.length==1){waitPick=null;return w.r(gr[0])}w.sel={pl:pc.pl,from:pc.from};hl(w.ms,w.sel);play('ficha',.3)}
async function doMove(m){const P=m.pl,sp=SP(),M=P.mesh[m.i],f=m.from;P.p[m.i]=m.to;if(m.cap)m.cap.pl.p[m.cap.i]=HOME;
const L=layout(),cm=m.cap&&m.cap.pl.mesh[m.cap.i];
if(f==HOME&&m.to>0&&!m.dg){await W(tween(M,V3(cen(P,0)),330*sp,1.2));tick();for(let q=1;q<m.to;q++){await W(tween(M,V3(cen(P,q)),250*sp,.4));tick()}}
if(f!=HOME&&!m.dg){const st=m.to>f?1:-1;for(let q=f+st;q!=m.to;q+=st){await W(tween(M,V3(cen(P,q)),250*sp,.4));tick()}}
await W(tween(M,L.get(M),330*sp,m.dg?.15:f==HOME&&!m.to?1.2:.4));tick();
const ps=[];if(cm){boom();ps.push(tween(cm,L.get(cm),950*sp,3))}
L.forEach((v,o)=>{if(o!==M&&o!==cm&&o.position.distanceTo(v)>.01)ps.push(tween(o,v,300*sp))});
await W(Promise.all(ps));chips();const b=[];
if(cm){P.cp=(P.cp||0)+1;if(G.r.rc)TP.xr=1}if(m.to==MP)P.mt=(P.mt||0)+1;if(cm){if(G.r.c20){b.push(20);msg(TP.n+' come y cuenta 20');toast('¡Come! +20')}else{msg(TP.n+' come');toast('¡Come!')}}
if(m.to==MP){if(G.r.c10){b.push(10);msg(TP.n+' llega a meta y cuenta 10');toast('¡Meta! +10')}else{msg(TP.n+' llega a meta');toast('¡Meta!')}play('meta')}
await W(sl((b.length?900:250)*sp));return b}
async function bonus(P,q){while(q.length){const v=q.shift();if(winner())return;const C=ctrl(P);let ms=legal(C,v,false);if(ms.some(m=>!m.cm))ms=ms.filter(m=>!m.cm);
if(!ms.length){msg('Ninguna ficha puede contar '+v+': se pierden');toast('No se pueden contar '+v);await W(sl(1600*SP()));continue}
msg('Cuenta '+v+' con una sola ficha'+(P.t=='h'?': elígela':''));const m=await W(pick(P,ms));P.last=m;q.push(...await W(doMove(m)))}}
let UNDO=[];async function turn(P,rs){let six=rs?rs.six:0;P.last=null;ui(P);
if(P.t=='h'){play('turno');if(G.pl.filter(x=>x.t=='h').length>1)toast('Turno de '+P.n)}
for(;;){let ds,rest;if(rs){ds=rs.ds;rest=rs.rest.slice();P.xr=rs.xr;G.se=rs.se;ds.forEach((d,i)=>showDie(d,200,i))}else{P.xr=0;G.se=null;ds=await W(roll(P));G.se=G.r.sal=='a'&&P.fx?'5':G.r.sal;P.fx=1}const two=ds.length==2,dbl=two?ds[0]==ds[1]:ds[0]==6;
if(!rs){if(dbl&&++six==3&&G.r.t6){const l=P.last,M=l&&l.pl.mesh[l.i];if(l&&l.pl.p[l.i]!=HOME&&l.pl.p[l.i]<=EP){l.pl.p[l.i]=HOME;boom();const L=layout();await W(Promise.all([...L].map(([o,v])=>tween(o,v,600*SP(),o===M?3:0))));msg((two?'Tres dobles':'Tres seises')+': la última ficha vuelve a casa')}else msg((two?'Tres dobles':'Tres seises')+': pierdes el turno');toast(two?'¡Tres dobles!':'¡Tres seises!');chips();await W(sl(1200*SP()));return}
rest=ds.slice();
if(two&&SAL()!='a'&&ds[0]+ds[1]==5&&!ds.some(canExit)){const em=exitM(ctrl(P),occ());if(em){msg('Suman 5: ¡sales!');const m=await W(pick(P,[em]));P.last=m;rest=[];await bonus(P,await W(doMove(m)))}}}rs=null;
while(rest.length){if(winner())return;const C=ctrl(P);let ms=[];
rest.forEach((d,di)=>{const v=d==6&&G.r.s7&&!two&&!C.p.includes(HOME)?7:d;legal(C,v,true,d).forEach(m=>{if(!ms.some(x=>x.pl===m.pl&&x.from==m.from&&x.to==m.to))ms.push({...m,di,v})})});
if(rest.length==2){const sg=[];[[0,1],[1,0]].forEach(([a,b])=>legal(C,rest[a],true,rest[a]).forEach(m1=>{if(m1.from==HOME||m1.cap||m1.to>=MP)return;const sv=C.p[m1.i];C.p[m1.i]=m1.to;const l2=legal(C,rest[b],true,rest[b]).filter(m2=>m2.i==m1.i&&m2.from==m1.to);C.p[m1.i]=sv;l2.forEach(m2=>{if(!ms.some(x=>x.pl===C&&x.from==sv&&x.to==m2.to)&&!sg.some(x=>x.from==sv&&x.to==m2.to))sg.push({...m2,from:sv,di:-1,v:rest[0]+rest[1],both:1})})}));ms.push(...sg)}
if(two&&SAL()=='a'&&!(ds[0]==5&&ds[1]==5)){ms=ms.filter(m=>m.from!=HOME);if(rest.length==2){const em=exitM(C,occ(),rest[0]+rest[1]);if(em)ms.push({...em,di:-1,v:rest[0]+rest[1],both:1})}}if((SAL()!='a'||two)&&G.r.so&&ms.some(m=>m.from==HOME))ms=ms.filter(m=>m.from==HOME);if(ms.some(m=>!m.cm))ms=ms.filter(m=>!m.cm);
if(!ms.length){msg(C.p.every(x=>x==HOME||x==MP)?'Necesitas '+exitTxt()+' para salir':'Sin movimientos posibles'+(two?' con '+rest.join(' y '):''));await W(sl(1000*SP()));break}
const sev=ms.some(m=>m.v==7)?' (el 6 cuenta 7)':'';msg(ms.length==1&&ms[0].from==HOME?'¡Sales!':(two?'Quedan: '+rest.join(' y '):'Sacas '+ds[0])+sev+(P.t=='h'&&ms.length>1?': toca una ficha para ver sus jugadas':''));
if(P.t=='h'&&(ms.length>1||G.pl.some(x=>x.t=='h'))){UNDO.push({cur:G.cur,pos:G.pl.map(Q=>Q.p.slice()),st:G.pl.map(Q=>[Q.cp||0,Q.mt||0,Q.fx||0]),ds:ds.slice(),rest:rest.slice(),six,xr:P.xr,se:G.se});if(UNDO.length>10)UNDO.shift();ubtn()}const m=await W(pick(P,ms));P.last=m;if(m.both)rest=[];else rest.splice(m.di,1);await bonus(P,await W(doMove(m)))}
if(winner())return;const rp=dbl&&G.r.r6;if(!rp&&!P.xr)return;msg(rp?(two?'¡Dobles! Vuelve a tirar':'¡Seis! Vuelve a tirar'):'Has comido: vuelve a tirar')}}
function winner(){if(G.pairs){for(const P of G.pl)if(fin(P)&&fin(mate(P)))return[P,mate(P)];return null}const P=G.pl.find(fin);return P?[P]:null}
function save(){try{localStorage.setItem('p3g',JSON.stringify({v:2,cf:G.cf,cur:G.cur,p:G.pl.map(P=>P.p),st:G.pl.map(P=>[P.cp||0,P.mt||0,P.fx||0])}))}catch(e){}}
function loadSave(){try{return JSON.parse(localStorage.getItem('p3g')||'null')}catch(e){return null}}
async function first(){let c=G.pl.map((_,i)=>i);toast('Tirada inicial: empieza el más alto');await W(sl(1200*SP()));while(c.length>1){const sc=[];for(const i of c){ui(G.pl[i]);sc.push((await roll(G.pl[i])).reduce((x,y)=>x+y,0))}const mx=Math.max(...sc);c=c.filter((_,j)=>sc[j]==mx);if(c.length>1){msg('Empate a '+mx+': vuelven a tirar '+c.map(i=>G.pl[i].n).join(', '));await W(sl(1500*SP()))}}G.cur=c[0];toast('Empieza '+G.pl[c[0]].n);msg('Empieza '+G.pl[c[0]].n);await W(sl(1500*SP()))}
const ubtn=()=>{const b=$('#undoB');if(b)b.disabled=!(G&&!G.over&&UNDO.length)};
function undo(){if(!G||G.over||!UNDO.length)return;dieQ=null;FLK=null;const u=UNDO.pop();G={...G};tw=[];waitRoll=waitPick=null;drag=null;hl([]);$('#die').disabled=true;$('#die').classList.remove('go');G.pl.forEach((Q,i)=>{Q.p=u.pos[i].slice();[Q.cp,Q.mt,Q.fx]=u.st[i];Q.ho=[]});G.cur=u.cur;layout().forEach((v,o)=>o.position.copy(v));chips();ubtn();toast('Movimiento deshecho');run(u)}
async function run(rs){try{if(G.ini){G.ini=0;await first()}for(;;){save();await turn(G.pl[G.cur],rs);rs=null;const w=winner();if(w)return end(w);G.cur=(G.cur+1)%G.pl.length}}catch(e){if(e!=='x')console.error(e)}}
function end(w){G.over=1;UNDO=[];ubtn();record(w);fan();hl([]);try{localStorage.removeItem('p3g')}catch(e){}document.documentElement.style.setProperty('--pc',w[0].c);$('#wT').textContent=w.length>1?`¡Ganan ${w[0].n} y ${w[1].n}!`:`¡Gana ${w[0].n}!`;$('#wS').textContent=w.some(P=>P.t=='h')?'Enhorabuena, partida impecable.':'El ordenador se lleva esta. ¿La revancha?';msg('Fin de la partida');$('#win').classList.remove('hide')}
function newGame(sv0){const cf=JSON.parse(JSON.stringify(sv0?sv0.cf:CF));geo(cf.n);board();while(PC.children.length)PC.remove(PC.children[0]);tw=[];waitRoll=waitPick=null;paused=false;
const pl=[];for(let k=0;k<N;k++){const t=cf.s[k];if(t=='x'&&!cf.pr)continue;const P={k,t:t=='x'?'c':t,n:(cf.nm&&cf.nm[k]||'').trim()||CL[k][0],c:COL(k,cf),team:k%(N/2),p:[HOME,HOME,HOME,HOME]};P.mesh=[0,1,2,3].map(i=>{const m=pawn(P.c,cf.pz||'p');PC.add(m);return m});pl.push(P)}
UNDO=[];G={pl,pairs:!!+cf.pr,cur:0,over:0,ini:!sv0,cf,r:{...RD,...(cf.r||{})}};if(sv0){G.cur=sv0.cur%pl.length;pl.forEach((P,j)=>{sv0.p[j]&&(P.p=sv0.p[j].map(x=>!sv0.v&&x==-1?HOME:x));if(sv0.st&&sv0.st[j])[P.cp,P.mt,P.fx]=sv0.st[j]})}else{addNames(pl);if(G.r.f1)pl.forEach(P=>P.p[0]=0)}document.body.classList.toggle('dd',!!G.r.dd);
layout().forEach((v,o)=>o.position.copy(v));const fh=pl.find(P=>P.t=='h')||pl[0];az=tAz=-an(fh.k);if(ST.lock==2)setTimeout(bestFit,60);else if(ST.lock&&ST.view){az=ST.view.az;el=ST.view.el;zf=ST.view.zf;VO.x=ST.view.vx||0;VO.y=ST.view.vy||0;fit()}
['#menu','#win','#rank','#home'].forEach(s=>$(s).classList.add('hide'));document.body.classList.remove('home');msg('');run()}
const SEATT={h:'Persona',c:'Ordenador',x:'Nadie'};
function setupUI(lite){$$('#sN button').forEach(b=>b.classList.toggle('on',+b.dataset.v==CF.n));$$('#sM button').forEach(b=>b.classList.toggle('on',+b.dataset.v==+CF.pr));
$('#seats').innerHTML=CL.slice(0,CF.n).map(([n],k)=>`<button class="seat${CF.s[k]=='x'?' x':''}" data-k="${k}" style="--c:${COL(k)}"><i></i><b>${esc((CF.nm&&CF.nm[k]||'').trim()||n)}</b>${CF.pr?`<small>Pareja ${'ABC'[k%(CF.n/2)]}</small>`:''}<span>${SEATT[CF.s[k]]}</span></button>`).join('');
$$('#sSal button').forEach(b=>b.classList.toggle('on',b.dataset.v==CF.r.sal));$$('#sGn button').forEach(b=>b.classList.toggle('on',+b.dataset.v==(+CF.r.gn||4)));$$('#sDd button').forEach(b=>b.classList.toggle('on',+b.dataset.v==+CF.r.dd));$$('#sPz button').forEach(b=>b.classList.toggle('on',b.dataset.v==(CF.pz||'p')));$$('[data-r]').forEach(b=>b.setAttribute('aria-pressed',!!CF.r[b.dataset.r]));$('#cont').style.display=loadSave()?'':'none';$('#nmH').innerHTML=names().map(n=>`<option value="${esc(n)}">`).join('');$('#err').textContent='';
if(!lite||!$('#cols').children.length||$('#cols').children.length!=CF.n)$('#cols').innerHTML=CL.slice(0,CF.n).map(([n],k)=>`<label class="cp" style="--c:${COL(k)}"><input type="color" data-k="${k}" value="${(CF.col&&CF.col[k])||CL[k][1]}" aria-label="Color de ${n}"><input class="nm" list="nmH" data-n="${k}" maxlength="12" placeholder="${n}" value="${esc(CF.nm&&CF.nm[k]||'')}" aria-label="Nombre de ${n}"></label>`).join('');else $$('#cols .cp').forEach((l,k)=>l.style.setProperty('--c',COL(k)));$('#sat').value=CF.sat||1;
if(!G){if(lite){clearTimeout(setupUI.t);setupUI.t=setTimeout(()=>board(),250);return}while(PC.children.length)PC.remove(PC.children[0]);hl0();geo(CF.n);board()}}
$('#sN').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.n=+b.dataset.v;sv();setupUI()};
$('#sM').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.pr=+b.dataset.v;if(CF.pr)CF.s=CF.s.map(t=>t=='x'?'c':t);sv();setupUI()};
$('#seats').onclick=e=>{const b=e.target.closest('.seat');if(!b)return;const k=+b.dataset.k,o=CF.pr?['h','c']:['h','c','x'];CF.s[k]=o[(o.indexOf(CF.s[k])+1)%o.length];sv();setupUI()};
$('#cols').oninput=e=>{const nn=e.target.dataset.n;if(nn!==undefined){CF.nm=CF.nm||[];CF.nm[+nn]=e.target.value;sv();setupUI(1);return}const k=e.target.dataset.k;if(k===undefined)return;CF.col=CF.col||[];CF.col[+k]=e.target.value;sv();setupUI(1)};
$('#sat').oninput=e=>{CF.sat=+e.target.value;sv();setupUI(1)};
$('#colR').onclick=()=>{CF.col=[];CF.sat=1;sv();$('#cols').innerHTML='';setupUI()};
$('#sDd').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.r.dd=+b.dataset.v;sv();setupUI()};
$('#sPz').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.pz=b.dataset.v;sv();setupUI()};
$('#sGn').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.r.gn=+b.dataset.v;sv();setupUI()};$('#sSal').onclick=e=>{const b=e.target.closest('button');if(!b)return;CF.r.sal=b.dataset.v;sv();setupUI()};
$$('[data-r]').forEach(b=>b.onclick=()=>{const k=b.dataset.r;CF.r[k]=CF.r[k]?0:1;sv();setupUI()});
$('#go').onclick=()=>{if(CF.s.slice(0,CF.n).filter(t=>t!='x').length<2)return $('#err').textContent='Hacen falta al menos 2 jugadores.';newGame()};
$('#cont').onclick=()=>{const s=loadSave();if(s)newGame(s)};
$('#hQ').onclick=()=>$('#go').onclick();$('#hC').onclick=()=>openMenu(1);
$('#die').onclick=()=>{if(waitRoll){const r=waitRoll;waitRoll=null;r()}};
function openMenu(cfg){const g=G&&!G.over;paused=!!g;tgs();setupUI(!!G);$('#mT').textContent=g?'Pausa':'Menú';$('#mRes').style.display=g?'':'none';$('#mNew').style.display=g?'':'none';$('#dP').open=!!cfg||!g;$('#menu').classList.remove('hide');$('#menu').scrollTop=0}
$('#menuB').onclick=()=>openMenu();$('#mX').onclick=()=>{$('#menu').classList.add('hide');paused=false};
$('#mRes').onclick=()=>{$('#menu').classList.add('hide');paused=false};
$('#mNew').onclick=()=>{$('#menu').classList.add('hide');home()};
$('#mRk').onclick=()=>{$('#menu').classList.add('hide');rankUI()};
function home(){G=null;UNDO=[];ubtn();paused=false;waitRoll=waitPick=null;dieQ=null;DMS.forEach(D=>D.visible=false);TP=null;['#menu','#win','#rank'].forEach(s=>$(s).classList.add('hide'));$('#turn b').textContent='Parchís';$('#turn span').textContent='';document.documentElement.style.removeProperty('--pc');$('#chips').innerHTML='';msg('');setupUI();document.body.classList.add('home');$('#home').classList.remove('hide');$('#die').disabled=true;if(ST.lock==2)setTimeout(bestFit,60)}
const RK=()=>{try{return JSON.parse(localStorage.getItem('p3r')||'{}')}catch(e){return{}}},names=()=>{try{return JSON.parse(localStorage.getItem('p3h')||'[]')}catch(e){return[]}};
function addNames(pl){const h=names(),n=CF.nm;pl.forEach(P=>{const v=(n&&n[P.k]||'').trim();if(v){const i=h.indexOf(v);if(i>=0)h.splice(i,1);h.unshift(v)}});try{localStorage.setItem('p3h',JSON.stringify(h.slice(0,30)))}catch(e){}}
function record(w){const r=RK();G.pl.forEach(P=>{const id=(P.t=='c'?'c:':'h:')+P.n,e=r[id]||{n:P.n,c:P.t=='c'?1:0,g:0,w:0,p:0,cp:0,mt:0},win=w.includes(P);e.g++;if(win)e.w++;e.cp+=P.cp||0;e.mt+=P.mt||0;e.p+=(win?10:0)+2*(P.p.filter(x=>x==MP).length)+(P.cp||0);r[id]=e});try{localStorage.setItem('p3r',JSON.stringify(r))}catch(e){}}
let rkBy='w',rkX=0;function rankUI(){const r=Object.values(RK()),f={w:e=>e.w,p:e=>e.p,g:e=>e.g,c:e=>e.cp}[rkBy];r.sort((a,b)=>f(b)-f(a)||b.w-a.w||b.p-a.p);$$('#rkS button').forEach(b=>b.classList.toggle('on',b.dataset.v==rkBy));const col={w:4,p:5,g:3,c:6}[rkBy];
$('#rkT').innerHTML=r.length?`<table><tr><th>#</th><th>Jugador</th><th>PJ</th><th>V</th><th>Pts</th><th>Com</th><th>%</th></tr>${r.map((e,i)=>`<tr><td>${i+1}</td><td>${esc(e.n)}${e.c?'<small>CPU</small>':''}</td>${[e.g,e.w,e.p,e.cp,e.g?Math.round(100*e.w/e.g):0].map((v,j)=>`<td${j+3==col?' class="on"':''}>${v}</td>`).join('')}</tr>`).join('')}</table>`:'<p class="em">Aún no hay partidas terminadas.</p>';rkX=0;$('#rkX').textContent='Borrar clasificación y nombres';$('#rank').classList.remove('hide')}
$('#rkS').onclick=e=>{const b=e.target.closest('button');if(!b)return;rkBy=b.dataset.v;rankUI()};
$('#rkX').onclick=()=>{if(!rkX){rkX=1;$('#rkX').textContent='¿Seguro? Toca otra vez para borrar';return}try{localStorage.setItem('p3r','{}');localStorage.setItem('p3h','[]')}catch(e){}CF.nm=[];sv();toast('Clasificación y nombres borrados');rankUI()};
$('#rkB').onclick=()=>{$('#rank').classList.add('hide');if(G&&G.over)$('#win').classList.remove('hide');else if(G)paused=false};
const sndUI=()=>{$('#vol').value=ST.vol==null?1:ST.vol;$('#sndL').innerHTML=Object.entries(SE).map(([e,[lb,ps]])=>{const cur=(ST.sn&&ST.sn[e])||SD[e];let has=false;try{has=!!localStorage.getItem('p3snd_'+e)}catch(_){}return`<div class="srow"><span>${lb}</span><select data-e="${e}">${Object.entries(ps).map(([k,[n]])=>`<option value="${k}"${cur==k?' selected':''}>${n}${k==SD[e]?' *':''}</option>`).join('')}${has?`<option value="custom"${cur=='custom'?' selected':''}>Mi sonido</option>`:''}<option value="off"${cur=='off'?' selected':''}>Sin sonido</option></select><button class="pb" data-p="${e}">Probar</button><label class="pb up">Subir<input type="file" accept="audio/*" data-f="${e}" hidden></label></div>`}).join('')};
$('#sndL').onchange=e=>{const t=e.target;if(t.dataset.e){ST.sn=ST.sn||{};ST.sn[t.dataset.e]=t.value;sv();play(t.dataset.e,.8)}else if(t.dataset.f&&t.files[0]){const f=t.files[0],ev=t.dataset.f;if(f.size>700000){toast('Máximo 700 KB');return}const rd=new FileReader();rd.onload=()=>{try{localStorage.setItem('p3snd_'+ev,rd.result)}catch(_){toast('No cabe: prueba uno más corto');return}delete CB[ev];Promise.resolve(d2b(rd.result)).then(b=>ac().decodeAudioData(b)).then(x=>{CB[ev]=x;ST.sn=ST.sn||{};ST.sn[ev]='custom';sv();sndUI();play(ev,.8)}).catch(()=>toast('Ese archivo no se puede reproducir'))};rd.readAsDataURL(f)}};
$('#sndL').onclick=e=>{const b=e.target.closest('[data-p]');if(b)play(b.dataset.p,.8)};
$('#vol').oninput=e=>{ST.vol=+e.target.value;if(MG)MG.gain.value=ST.vol;sv()};
$('#vol').onchange=()=>play('ficha');
const tgs=()=>{sndUI();$('#tRc').setAttribute('aria-pressed',ST.rc!==0);$('#tCam').setAttribute('aria-pressed',!!ST.cam);$('#tSnd').setAttribute('aria-pressed',!!ST.snd);};
$('#tRc').onclick=()=>{ST.rc=ST.rc===0?1:0;sv();tgs();if(ST.rc===0&&XE){XE=0;board(1);if(G)layout().forEach((v,o)=>o.position.copy(v))}bestFit()};$('#tCam').onclick=()=>{ST.cam=ST.cam?0:1;sv();tgs()};$('#tSnd').onclick=()=>{ST.snd=ST.snd?0:1;sv();tgs()};
$('#wAg').onclick=()=>newGame();$('#wMn').onclick=()=>{$('#win').classList.add('hide');home();openMenu(1)};$('#wRk').onclick=()=>{$('#win').classList.add('hide');rankUI()};$('#wHm').onclick=()=>home();
let drag=null;const ray=new THREE.Raycaster(),PLN=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const onB=(cx,cy)=>{ray.setFromCamera(new THREE.Vector2(cx/innerWidth*2-1,-(cy/innerHeight)*2+1),CAM);const o=new THREE.Vector3();return ray.ray.intersectPlane(PLN,o)?o:null};
function grab(cx,cy){if(!waitPick)return null;let b=null,bd=48;for(const m of waitPick.ms){const s=scr(m.pl.mesh[m.i].position.clone().setY(.3)),d=Math.hypot(s[0]-cx,s[1]-cy);if(d<bd){bd=d;b=m}}if(!b)return null;const M=b.pl.mesh[b.i];waitPick.sel={pl:b.pl,from:b.from};hl(waitPick.ms,waitPick.sel);return{M,ms:waitPick.ms.filter(x=>x.pl===b.pl&&x.from==b.from),o:M.position.clone(),mv:0}}
const pts=new Map();let s0=null,pd0=1,zf0=1;const pdst=()=>{const a=[...pts.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1};
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1){s0={t:performance.now(),mv:0,h:[],dz:!!waitRoll&&DMS.some(D=>{if(!D.visible)return false;const q=scr(D.position);return Math.hypot(q[0]-e.clientX,q[1]-e.clientY)<75})};drag=grab(e.clientX,e.clientY)}else{if(s0)s0.mv=99;if(drag){tween(drag.M,drag.o,200);drag=null}pd0=pdst();zf0=zf}});
cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
if(drag&&pts.size==1){drag.mv+=Math.abs(dx)+Math.abs(dy);if(drag.mv>6){const p=onB(e.clientX,e.clientY);if(p)drag.M.position.set(p.x,.5,p.z)}return}
if(waitRoll&&pts.size==1&&s0&&s0.dz){s0.mv+=Math.abs(dx)+Math.abs(dy);const p=onB(e.clientX,e.clientY);if(p){const l=Math.hypot(p.x,p.z),m=AP-1.2;if(l>m){p.x*=m/l;p.z*=m/l}const nd=G.r.dd?2:1,t=performance.now(),lp=s0.h[s0.h.length-1];if(lp){const d=Math.max(8,t-lp[2])/1000,ix=(p.x-lp[0])/d,iz=(p.z-lp[1])/d;s0.vx=(s0.vx||0)*.45+ix*.55;s0.vz=(s0.vz||0)*.45+iz*.55}s0.h.push([p.x,p.z,t]);if(s0.h.length>10)s0.h.shift();const rv=new THREE.Vector3().setFromMatrixColumn(CAM.matrixWorld,0).setY(0).normalize();for(let i=0;i<nd;i++){const D=DMS[i],o=nd>1?(i?.8:-.8):0;D.visible=true;D.position.set(p.x+rv.x*o,1.4,p.z+rv.z*o);D.rotation.set(t/300+i,t/420,0)}}return}
if(pts.size==1&&s0){s0.mv+=Math.abs(dx)+Math.abs(dy);if(s0.mv>8&&!ST.lock){az+=dx*.008;el=Math.min(1.45,Math.max(.42,el+dy*.005));lastDrag=performance.now()}}else if(pts.size==2&&!ST.lock){zf=Math.min(1.6,Math.max(.4,zf0*pd0/pdst()));lastDrag=performance.now()}});
const up=e=>{if(!pts.delete(e.pointerId))return;if(drag){const d=drag;drag=null;s0=null;if(d.mv<=6)return tap(e.clientX,e.clientY);let b=null,bd=1.1;for(const m of d.ms){const t=m.mk;if(!t)continue;const dd=Math.hypot(t.x-d.M.position.x,t.z-d.M.position.z);if(dd<bd){bd=dd;b=m}}if(b&&waitPick){const w=waitPick;waitPick=null;w.r({...b,dg:1})}else tween(d.M,d.o,220);return}if(s0&&!pts.size&&waitRoll&&s0.dz&&s0.mv>12){const h=s0.h,S0=s0;s0=null;if(h.length>=2){const z=h[h.length-1],gap=performance.now()-z[2],k=gap>70?Math.exp(-(gap-70)/110):1;let vx=(S0.vx||0)*k*1.15,vz=(S0.vz||0)*k*1.15;const sp=Math.hypot(vx,vz),mx=32;if(sp>mx){vx*=mx/sp;vz*=mx/sp}FLK={pos:[z[0],z[1]],v:[vx,vz]};const r=waitRoll;waitRoll=null;r()}return}
if(s0&&!pts.size){if(s0.mv<=8&&performance.now()-s0.t<700)tap(e.clientX,e.clientY);s0=null}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();if(ST.lock)return;zf=Math.min(1.6,Math.max(.4,zf*(e.deltaY>0?1.08:.93)))},{passive:false});
$('#lockB').onclick=()=>{if(ST.lock){ST.lock=0;VO.x=VO.y=0;CAM.fov=40;el=1.05;zf=1;fit();sv();vbtn();toast('Vista libre')}else{ST.lock=1;saveView();toast('Vista fijada')}};
const bkData=()=>{const o={app:'parchis3d',v:1,fecha:new Date().toISOString(),d:{}};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('p3')&&k!='p3t')o.d[k]=localStorage.getItem(k)}return JSON.stringify(o)};
const bkLoad=t=>{let o;try{o=JSON.parse(t)}catch(e){return toast('Esa copia no es válida')}if(!o||o.app!='parchis3d'||!o.d)return toast('Esa copia no es de Parchís 3D');try{Object.keys(localStorage).filter(k=>k.startsWith('p3')&&k!='p3t').forEach(k=>localStorage.removeItem(k));for(const k in o.d)if(k.startsWith('p3'))localStorage.setItem(k,o.d[k])}catch(e){return toast('No se pudo restaurar: falta espacio')}toast('Copia restaurada');setTimeout(()=>location.reload(),700)};
$('#bkD').onclick=()=>{try{const b=new Blob([bkData()],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='parchis3d-copia-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('Copia descargada')}catch(e){toast('No se pudo descargar: usa Copiar')}};
$('#bkC').onclick=()=>{const t=bkData();const ok=()=>toast('Copia copiada: pégala en una nota o mensaje');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>{$('#bkT').value=t;$('#bkT').select();toast('Selecciona y copia el texto')});else{$('#bkT').value=t;$('#bkT').select();try{document.execCommand('copy');ok()}catch(e){toast('Selecciona y copia el texto')}}};
$('#bkF').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>bkLoad(r.result);r.readAsText(f);e.target.value=''};
$('#bkR').onclick=()=>{const t=$('#bkT').value.trim();if(!t)return toast('Pega primero el texto de la copia');bkLoad(t)};
$('#undoB').onclick=undo;$('#fitB').onclick=()=>{bestFit();toast('Mejor ajuste')};
const land=()=>document.body.classList.toggle('land',innerWidth>innerHeight*1.2);land();addEventListener('resize',()=>{land();if(ST.lock==2)setTimeout(bestFit,80)});
const start=()=>{$('#load').remove();fit();vbtn();home();requestAnimationFrame(loop)};
(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,sl(1500)]):Promise.resolve()).then(start);
})();
