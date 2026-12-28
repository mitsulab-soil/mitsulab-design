/* © mitsulab. 案6：縦の動きを、街の奥への歩みに変える */
import{Machi,RM}from'./machi.js';
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t;
let W=innerWidth,H=innerHeight,SP=W<=840;
/* 道のり：[段, その段の中の場所, 景色, 目の進み c, 近さ n, ほどけ g, 明るさ e, 影の向き s, 影の強さ sa, ほか] */
const MI=()=>SP?[
 ['towa',0,'sando',0,.0,0,1.04,7,.42],['towa',1,'sando',1.1,1.5,0,1,7,.5],
 ['hajime',0,'sando',1.4,1.8,0,.94,7,.6],['hajime',1,'sando',2.0,2.4,.08,.88,7,.64],
 ['sengen',.15,'sando',2.2,3.4,.60,.60,6,.12],['sengen',.85,'sando',2.5,3.8,.66,.60,6,.12],
 ['kobitto',.1,'sando',2.6,.62,.0,.86,4,.62,.40],['kobitto',.9,'sando',2.9,.62,.0,.86,4,.62,.40],
 ['kaihatsu',.0,'omiya',0,0,0,1,3,.62],['kaihatsu',.25,'omiya',.4,1.3,0,.96,3,.70],['kaihatsu',.34,'omiya',.7,1.6,.05,.96,3,.70],
 ['kaihatsu',.5,'kawagoe',.2,.9,0,1,3,.72],['kaihatsu',.59,'kawagoe',.6,1.4,.05,1,3,.72],
 ['kaihatsu',.75,'shibuya',.3,1.2,0,.98,3,.74],['kaihatsu',.84,'shibuya',.9,1.7,.05,.98,3,.74],
 ['kaihatsu',1,'umi',.1,1.1,0,.98,3,.7],
 ['sakuhin',0,'umi',.5,1.4,.0,.96,3,.66],['sakuhin',1,'umi',2.2,1.6,.04,.82,3,.70],
 ['shippitsu',.0,'umi',2.6,1.5,0,.94,3,.66],['shippitsu',.6,'umi',3.0,1.8,.02,.90,3,.7],['shippitsu2',0,'umi',3.6,3,.86,.66,6,.1],['shippitsu2',1,'umi',4.2,3.6,.9,.62,6,.1],
 ['kenkyu',.02,'umi',4,3.8,.86,.66,3,.36],['kenkyu',1,'umi',5.5,4.4,.9,.64,3,.36],
 ['seisaku',0,'shibuya',.3,2.4,.55,.74,3,.5],['seisaku',.6,'shibuya',.8,2.8,.62,.72,3,.5],['seisaku2',0,'shibuya',1.2,3.2,.88,.60,6,.1],['seisaku2',1,'shibuya',2.0,4,.92,.56,6,.1],
 ['ongaku',.05,'sando',1.2,1.6,0,.82,3,.66],['ongaku',1,'sando',3,2.4,.05,.80,3,.7],
 ['profile',.0,'yoake',0,5,.55,.9,3,.5],['profile',.5,'yoake',.3,.9,0,1.02,3,.6],['profile',.75,'yoake',.5,1.2,.03,1,3,.6],['profile2',0,'yoake',.9,3.0,.9,.62,6,.1],['profile2',1,'yoake',1.6,4,.94,.60,6,.1],
 ['workshop',.02,'yoake',1.7,1.6,0,1,3,.7],['workshop',1,'yoake',2.8,2.1,.03,.96,3,.72],
 ['member',0,'omiya',0,4,.5,.8,3,.6],['member',.5,'omiya',.2,1.1,0,.9,3,.66],['member',.75,'omiya',.4,1.4,.03,.88,3,.66],['member2',0,'omiya',.8,4,.90,.60,6,.1],['member2',1,'omiya',1.2,4,.90,.60,6,.1],
 ['contact',.05,'yoake',.15,.8,.0,1,7,.62],['contact',1,'yoake',.62,1.1,0,1.02,7,.62]]:[
 ['towa',0,'sando',0,0,0,1.05,3,.5],['towa',1,'sando',.8,1.3,0,1,3,.55],
 ['hajime',0,'sando',1.3,1.8,0,.94,1,.58],['hajime',1,'sando',2.0,2.5,.08,.88,1,.62],
 ['sengen',.15,'sando',2.2,3.4,.56,.62,5,.32],['sengen',.85,'sando',2.5,3.8,.62,.62,5,.32],
 ['kobitto',.1,'sando',2.6,.6,0,.92,1,.6,.395],['kobitto',.9,'sando',2.9,.6,0,.92,1,.6,.395],
 ['kaihatsu',0,'omiya',0,0,0,1,1,.5],['kaihatsu',.25,'omiya',.22,1.15,0,1,1,.55],['kaihatsu',.34,'omiya',.45,1.5,.03,1,1,.55],
 ['kaihatsu',.5,'kawagoe',.25,1.0,0,1.02,2,.6],['kaihatsu',.59,'kawagoe',.7,1.5,.05,1.02,2,.6],
 ['kaihatsu',.75,'shibuya',.4,1.3,0,1,1,.7],['kaihatsu',.84,'shibuya',1.0,1.8,.05,1,1,.7],
 ['kaihatsu',1,'umi',.15,1.2,0,1,1,.62],
 ['sakuhin',0,'umi',.5,1.3,0,.98,1,.6],['sakuhin',1,'umi',2.2,1.5,.04,.84,1,.66],
 ['shippitsu',0,'umi',2.6,1.5,0,.96,1,.6],['shippitsu',.6,'umi',3.0,1.8,.02,.92,1,.64],['shippitsu2',0,'umi',3.6,3,.86,.70,6,.1],['shippitsu2',1,'umi',4.2,3.6,.9,.66,6,.1],
 ['kenkyu',.02,'umi',4,3.8,.84,.68,1,.36],['kenkyu',1,'umi',5.5,4.4,.88,.66,1,.36],
 ['seisaku',0,'shibuya',.4,2.4,.55,.8,1,.45],['seisaku',.6,'shibuya',.9,2.8,.62,.78,1,.45],['seisaku2',0,'shibuya',1.4,3.2,.86,.62,6,.1],['seisaku2',1,'shibuya',2.2,4,.90,.58,6,.1],
 ['ongaku',.05,'sando',1.2,1.7,0,.84,3,.6],['ongaku',1,'sando',3,2.4,.05,.82,3,.6],
 ['profile',0,'yoake',0,5,.55,.9,1,.4],['profile',.5,'yoake',.3,.9,0,1.04,1,.55],['profile',.75,'yoake',.5,1.2,.03,1.02,1,.55],['profile2',0,'yoake',.9,3,.88,.64,6,.1],['profile2',1,'yoake',1.6,4,.92,.62,6,.1],
 ['workshop',.02,'yoake',1.7,1.6,0,1,1,.6],['workshop',1,'yoake',2.9,2.1,.03,.96,1,.64],
 ['member',0,'omiya',0,4,.5,.84,1,.5],['member',.5,'omiya',.15,1.1,0,.94,1,.55],['member',.75,'omiya',.3,1.4,.03,.92,1,.55],['member2',0,'omiya',.7,4,.90,.62,6,.1],['member2',1,'omiya',1.1,4,.90,.62,6,.1],
 ['contact',.05,'yoake',.15,.8,0,1,7,.60],['contact',1,'yoake',.62,1.1,0,1.02,7,.60]];
const HO={sando:[.525,.52],yoake:[.525,.52],omiya:[.655,.55],kawagoe:[.625,.63],shibuya:[.6,.585],umi:[.44,.487]};
let K=[],DA=[],KM=[],y=scrollY,my=y,M=null,dp=1;
const cv=$('#machi');
const obi=$('#obi'),obx=obi.getContext('2d',{alpha:false});let NG=[],obiO=false;
const hakaru=()=>{W=R.clientWidth;H=innerHeight;SP=W<=840;const g=id=>{const e=document.getElementById(id),t=e.offsetTop,h=e.offsetHeight,vh=$('.ba').offsetHeight;return[t,Math.max(1,h-vh)]};
 K=MI().map(([id,a,p,c,n,gg,e,s,sa,yy])=>{const[t,h]=g(id);return{at:t+a*h,p,c,n,g:gg,e,s,sa,y:yy||0}}).sort((a,b)=>a.at-b.at);
 DA=$$('.dan').map(e=>{const[t,h]=g(e.id);return{e,t,h,n:parseFloat(getComputedStyle(e).getPropertyValue('--n'))}});
 KM=[];for(const d of DA){if(d.e.classList.contains('koma-d')){const t=$('.tsugi',d.e),L=[$('header',d.e),...$$('.koma',d.e)];if(SP&&t)L.push(t);const n=L.length;L.forEach((e,i)=>KM.push({e,m:$('.mado',e),a:d.t+d.h*(i/(n-1)),r:d.h/(n-1),i,n,id:d.e.id}));if(!SP&&t)KM.push({e:t,a:d.t+d.h,r:d.h/(n-1),i:n-1,n,id:d.e.id})}
  else if(d.e.id!=='towa'){const b=$('.ba',d.e);KM.push({e:b,ms:$$('.mado',b),a:d.t+d.h*.5,r:d.h,ho:.5+.30*H/d.h,i:0,n:1,id:d.e.id})}}
 for(const k of KM)k.tx=k.e.matches('.koma')?$$('.ji,.mi',k.e):k.e.matches('.ba')?$$('header,h2,.hanashi,.tsugi,.jo,#hajime p,.mf',k.e).filter(e=>!e.parentElement.closest('header')||e.matches('.jo')&&k.id==='contact'):[k.e];
 NG=$$('.naga').map(e=>[e.offsetTop,e.offsetTop+e.offsetHeight]);if(M){dp=Math.min(devicePixelRatio||1,SP?2:1.75)*M.sitsu;{const r=$('.hanashi').getBoundingClientRect();kx=r.left+r.width/2-W/2;yk=SP?1:Math.max(1,W/1.6/H);const f=$('.fuku');zk=SP?cl(.56*W/Math.max(60,f.offsetTop-14-.52*H),1,2.2):1}M.oki(W,H,dp);obi.width=cv.width;obi.height=Math.round((SP?84:112)*dp);moji()}};
/* 街角：近づくと大きくなって開き、通りすぎると手前へ抜ける */
const koma=()=>{for(const k of KM){const u=(my-k.a)/k.r,ho=k.ho||.30,o=ss(ho+.17,ho,Math.abs(u))*(k.i===0&&k.n>1&&u<0?ss(-.75,-.35,u):1),on=o>.01;k.o=o;k.u=u;
  if(k.on!==on){k.on=on;k.e.style.visibility=on?'visible':'hidden'}
  if(on){const s=RM||k.id==='contact'?1:1+u*(u<0?.10:.16);const q=o.toFixed(3)+s.toFixed(4);if(k.q!==q){k.q=q;k.e.style.opacity=o;k.e.style.transform=s===1?'none':`scale(${s})`;k.e.style.pointerEvents=o>.5?'auto':'none'}}
  if(k.m)doga(k.m,o>.02)}};
/* 字の場所を、粒に知らせる */
const NA=$$('.naga');const jiba=()=>{const X=M.tx,S=M.ts;let i=0;S.fill(0);const put=(l,t,r,b,s)=>{if(i<5&&s>.01&&b>0&&t<H){X.set([l,t,r,b],i*4);S[i++]=s}};
 for(const e of NA){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H)put(-99,r.top+H*.10,W+99,r.bottom-H*.14,1)}
 for(const k of KM)if(k.on)for(const e of k.tx){const r=e.getBoundingClientRect();if(r.width)put(r.left-8,r.top-4,r.right+8,r.bottom+4,k.o)}};
/* 研究の図：正の形と動き（十二秒で、ほどけて、また形になる） */
const bz=x=>{let a=0,b=1,t=x;for(let i=0;i<14;i++){t=(a+b)/2;const u=1-t;(3*u*u*t*.6+3*u*t*t*.3+t*t*t<x)?a=t:b=t}const u=1-t;return 3*u*t*t+t*t*t},kf=(t,L)=>{for(let i=0;i<L.length-1;i++)if(t<=L[i+1][0]){const[a,p]=L[i],[b,q]=L[i+1];return p===q?p:p+(q-p)*bz((t-a)/(b-a))}return L.at(-1)[1]};
const JI='#f7f1e6',SHU='#f0835c',xx=i=>38+56*i,yy=i=>26+56*i,TA=Math.PI*2;
const ZU=[(g,t)=>{const r=kf(t,[[0,168],[.34,168],[.5,91],[.58,91],[.78,168],[1,168]]),x=xx(0),y=yy(4);g.save();g.beginPath();g.arc(xx(2),yy(2),56,0,TA);g.clip();shima(g,xx(1),yy(1),112,112);g.fillStyle=SHU;g.beginPath();g.arc(x,y,r,0,TA);g.fill();g.restore();g.save();g.beginPath();g.rect(38,26,224,224);g.clip();g.fillStyle=JI;g.beginPath();g.arc(x,y,56,0,TA);g.fill();sen(g);g.beginPath();g.arc(x,y,r,0,TA);g.stroke();g.restore()},
 (g,t)=>{const m=kf(t,[[0,0],[.32,0],[.48,1],[.82,1],[.98,0],[1,0]]);shima(g,xx(0),yy(2),112,112);shima(g,xx(2),yy(0),112,112);g.fillStyle=SHU;g.fillRect(xx(0)+112*m,yy(2)-112*m,112,112);g.fillStyle=JI;g.beginPath();g.moveTo(xx(0),yy(2));g.lineTo(xx(1),yy(0));g.lineTo(xx(2),yy(2));g.fill();g.beginPath();g.arc(xx(3),yy(2),56,0,Math.PI);g.fill()},
 (g,t)=>{const p=(i,j)=>[xx(i)+28,yy(j)+28],A=[p(0,3),p(1,0),p(3,2)],k=kf(t,[[0,1],[.34,1],[.48,0],[.561,0],[.78,1],[1,1]]);if(k>.002){let L=0;const Q=[...A,A[0]];for(let i=0;i<3;i++)L+=Math.hypot(Q[i+1][0]-Q[i][0],Q[i+1][1]-Q[i][1]);sen(g);g.setLineDash([L*k,L*2]);g.beginPath();Q.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(k>.999){g.setLineDash([]);g.closePath()}g.stroke();g.setLineDash([])}const o=(L,c,r)=>{g.fillStyle=c;for(const q of L){g.beginPath();g.arc(...q,r,0,TA);g.fill()}};o([p(0,0),p(2,0),p(3,0),p(0,1),p(3,1),p(2,3),p(3,3)],JI,17);o(A,SHU,20)},
 (g,t)=>{const m=kf(t,[[0,0],[.34,0],[.5,1],[.58,1],[.78,0],[1,0]]),x=xx(1)+28,y=yy(1)+28,a=x-22*m,b=y-18*m;g.fillStyle=JI;g.fillRect(x,y,xx(4)-x,yy(4)-y);sen(g);g.beginPath();g.arc(a,b,77,0,TA);g.stroke();g.save();g.beginPath();g.rect(x,y,xx(4)-x,yy(4)-y);g.clip();g.fillStyle=SHU;g.beginPath();g.arc(a,b,84,0,TA);g.fill();g.restore()}];
const shima=(g,x,y,w,h)=>{g.fillStyle=SHU;for(let i=0;i<h/14|0;i++)g.fillRect(x,y+14*i,w,7)},sen=g=>{g.strokeStyle=JI;g.lineWidth=14;g.lineJoin='round'};
const zug=(k,i,n)=>{const m=k.m;if(!m._cv){m._cv=document.createElement('canvas');m._cv.width=m._cv.height=710}if(!k.on)return;if(!k.z0||n-(k.zn||0)>400)k.z0=n;k.zn=n;const t=RM?0:((n-k.z0)/12000)%1,q=Math.round(t*720);if(m._t===q&&!(t===0))return;m._t=q;const g=m._cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,710,710);g.setTransform(2.5,0,0,2.5,-20,10);g.strokeStyle='rgba(247,241,230,.42)';g.lineWidth=1;g.beginPath();for(let j=0;j<5;j++){g.moveTo(xx(j),26);g.lineTo(xx(j),250);g.moveTo(38,yy(j));g.lineTo(262,yy(j))}g.stroke();ZU[i](g,t)};
/* 動画：画面に入る直前に読み、出たら止める */
const doga=(m,on)=>{const v=$('video',m);if(!v)return;if(on&&!RM){if(!v.src){v.src=SP&&v.dataset.vs||v.dataset.v;v.addEventListener('playing',()=>m.classList.add('on'),{once:true})}if(v.paused&&!v._p){v._p=1;v.play().catch(()=>{}).finally(()=>v._p=0)}}else if(!v.paused)v.pause()};
const IO=new IntersectionObserver(L=>L.forEach(e=>{e.target._mi=e.isIntersecting;junban()}),{rootMargin:'60px'});
/* 静かな章では、動く画はいちどに一つ。順ぐりに動き、指やカーソルを置いた所が先（二つ同時だと、画面ぜんたいが毎秒三十コマに落ちた） */
const ND=$$('.naga .mado');let jb=0,jh=null;const junban=()=>{const V=ND.filter(m=>m._mi),c=V.includes(jh)?jh:V[jb%Math.max(1,V.length)];ND.forEach(m=>m!==c&&doga(m,false));if(c)doga(c,true)};setInterval(()=>{if(!document.hidden&&ND.some(m=>m._mi)){jb++;junban()}},6000);
ND.forEach(m=>{const l=m.closest('li');if(!l)return;l.addEventListener('pointerenter',()=>{jh=m;junban()});l.addEventListener('pointerleave',()=>{jh=null})});ND.forEach(m=>IO.observe(m));
/* いまの景色 */
const ima=()=>{let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;const a=K[i],b=K[i+1],t=cl((my-a.at)/Math.max(1,b.at-a.at));if(a.p===b.p){const o={p:a.p,s:t<.5?a.s:b.s};for(const k of['c','n','g','e','y'])o[k]=lp(a[k],b[k],t);o.sa=a.s===b.s?lp(a.sa,b.sa,t):t<.5?a.sa*(1-t*2):b.sa*(t*2-1);return[o]}
 const e=ss(0,1,t);const A={...a,t,c:a.c+t*2.2,n:lp(a.n,9,e*e),g:lp(a.g,1.15,ss(.05,.92,t)),k:.0,sa:a.sa*(1-e)},B={...b,c:b.c-(1-t)*.0,g:b.g+(1-ss(.1,.95,t))*.34*(1-b.g),sa:b.sa*e,e:lp(a.e,b.e,e)};A.e=lp(a.e,b.e,e);return[A,B]};
const yobi=()=>{const n=[];let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;for(let j=Math.max(0,i-1);j<Math.min(K.length,i+7);j++)if(!n.includes(K[j].p))n.push(K[j].p);return n};
let yo=0;const junbi=()=>{if(yo)return;const n=yobi().find(n=>!M.pl[n]);if(n){yo=1;M.yomu(n,SP,HO[n][SP?1:0]).catch(()=>{delete M.pl[n]}).finally(()=>yo=0)}};
let J=null;const h1=$('.tobira h1');
const moji=()=>{const c=getComputedStyle(h1),px=parseFloat(c.fontSize),ls=parseFloat(c.letterSpacing)||0;M.ji(SP?h1.innerText.trim().split(/\s+/).join('\n'):h1.textContent,"200 PX M",px,SP?1.1:1.2,ls);J={px}};
let modo=0,ura=0,maeo=0,mae=0,oso=0,t0=performance.now(),osoi=0;
const egaku=n=>{const dt=Math.min(50,n-mae);mae=n;y=scrollY;my=RM||Math.abs(y-my)>H*2.2?y:my+(y-my)*(1-Math.exp(-dt/85));if(Math.abs(y-my)<.3)my=y;koma();if(!M||document.hidden)return;
 M.t=RM?6:(n-t0)/1000;const P=M.P;P[2]=SP?92:clP;P[3]+=((yubi>n?1:0)-P[3])*(1-Math.exp(-dt/(yubi>n?120:420)));P[0]+=(px-P[0])*(1-Math.exp(-dt/70));P[1]+=(py-P[1])*(1-Math.exp(-dt/70));if(P[3]<.004)P[3]=0;
 junbi();const L=ima();jiba();{const d=DA.find(d=>d.e.id==='ongaku'),u=(my-d.t)/d.h;M.oto=RM?0:ss(-.18,.02,u)*ss(1.16,1.0,u)}M.hajime();const w=RM?0:1;
 if(L[1]&&M.pl[L[1].p]?.ok){const B=L[1];M.keshiki(B.p,{...B,x:hx,w},1);M.keshiki(L[0].p,{...L[0],x:hx,w},1-ss(.05,.7,L[0].t))}else M.keshiki(L[0].p,{...L[0],x:hx,w},1);
 const q=cl(my/DA[0].h);if(q<.9&&J&&menu.hidden){const r=h1.getBoundingClientRect(),b=r.bottom-(SP?.48:.5)*J.px+J.px*.36,my_=SP?HO.sando[1]*H*2-b:0;const s=1+q*q*1.5;const by=b+(b-H*.5)*(s-1)*.4;M.jikaku(W/2,by,RM?(q>.4?1:0):ss(.16,.8,q),s,SP?my_:by)}
const kh=M.KB&&menu.hidden&&hito(L);if(kh&&kh.length)M.kobito(L[0].p,{...L[0],x:hx},kh);
 if(menu.hidden)for(const k of KM)if(k.on){if(k.m){const z=k.id==='kenkyu';if(z)zug(k,k.i-1,n);const r=k.m.getBoundingClientRect();M.mado(k.m,{x:r.left,y:r.top,w:r.width,h:r.height},{o:RM?1:ss(.0,.9,k.o)*1.02,id:k.i,e:1,he:z?.01:M.oto>.1?5+8*M.oto*Math.max(0,1-(M.t*1.05/1.5%1)*2.6):5})}
  /* 章の扉：近づくと粒から組み上がり、通りすぎるとほどけて散る */
  else if(k.ms&&k.ms.length){const c=k.ms.length;k.ms.forEach((m,i)=>{const d=c>1?i*.10:0,a=RM?1:Math.min(ss(-.74+d,-.12+d,k.u),1-ss(.26+d*.6,.60+d*.6,k.u));if(a<.004)return;const r=m.getBoundingClientRect();M.mado(m,{x:r.left,y:r.top,w:r.width,h:r.height},{o:a*1.02,id:i*3,e:1,he:c>1?3:.01,ce:c>1?0:SP?1.5:2.6})})}}
 {const h=obi.height/dp,ng=NG.some(([a,b])=>my+20>a&&my<b);if(ng!==obiO){obiO=ng;obi.style.opacity=ng?1:0}if(ng)obx.drawImage(cv,0,0,cv.width,obi.height,0,0,obi.width,obi.height);void h}
 if(n-t0>4000&&dt<50){oso=oso*.96+dt*.04;if(oso>21&&n-osoi>1500&&M.sitsu>.66&&ura<2){if(maeo&&oso>maeo*.93)ura++;maeo=oso;/* 細かさを下げても速くならない時は、もとへ戻す */M.sitsu=ura>1?1:M.sitsu*.84;osoi=n;oso=16;hakaru()}else if(oso<17.6&&oso>0&&M.sitsu<1&&n-osoi>9000&&modo<2){modo++;M.sitsu=Math.min(1,M.sitsu*1.19);osoi=n;hakaru()}}};
/* こびっとの立つ所 */
const yob={};const hito=L=>{const n=performance.now(),A=[],te=(k,x)=>(yob[k]||0)>n?1:0;if(L[1])return A;
 const q=my/DA[0].h;if(q<.75){const h=ss(.12,.62,q),B=SP?[['aoi',-.25,1.86,.3],['inu',-.13,1.78,.5],['nae',.27,1.92,-.3]]:[['aoi',-.57,1.5,.35],['inu',-.44,1.42,.5],['nae',.60,1.55,-.3],['hachi',.50,1.6,-.4],['toki',.98,1.95,-.45]];for(const[k,x,z,w]of B)A.push({k,x:x*yk*zk,z:z*yk*zk,yaw:w,y:k==='hachi'?.05:0,te:te(k),h:RM?0:h})}
 const d=DA.find(d=>d.e.id==='kobitto'),u=(my-d.t)/d.h;if(u>-.28&&u<1.25){const c=L[0].c,h=Math.max(ss(.02,-.28,u),ss(1.0,1.25,u)),N=KO.length,sf=cl((W/H/yk-.88)/.72,.6,1);for(let j=N-1;j>=0;j--){const i=(ki+j)%N,s=kz[i]||(kz[i]={x:0,z:3});let x,z;if(j===0){z=SP?.44:.40;x=SP?0:kx*z/(H*1.05)}else{const r=(j-1)%5,g=(j-1)/5|0;x=(r-2)*(SP?.13:.165*sf)+(g&1?.07:-.02)+(SP?0:Math.min(.36,W/H/yk/2.1*.95-.33*sf-.07));z=(SP?1.25:.95)+g*.36+(r*7%5)*.05}s.x+=(x-s.x)*(RM?1:.09);s.z+=(z-s.z)*(RM?1:.09);A.push({k:KO[i].id,x:s.x*yk*(j||SP?1:1/yk),z:c+s.z*yk,yaw:(j?-.35:-.18)*(SP&&!j?0:1),y:(['hachi','koumori','chou'].includes(KO[i].id)?.012:0)+(j===0&&n-kobiHane<700?Math.abs(Math.sin((n-kobiHane)/700*Math.PI*2))*.022:0),te:j===0&&n-kobiHane<2200?1:0,h})}}
 return A};const kz={};let kx=120,yk=1,zk=1;
let px=-999,py=-999,yubi=0,hx=0,hw=0,clP=150;
addEventListener('pointermove',e=>{if(px<-900||yubi<performance.now()-600){if(M){M.P[0]=e.clientX;M.P[1]=e.clientY}}px=e.clientX;py=e.clientY;yubi=performance.now()+(e.pointerType==='mouse'?1400:700);clP=Math.max(120,W*.115)},{passive:true});
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;if(M){M.P[0]=px;M.P[1]=py;M.P[3]=Math.max(M.P[3],.35)}yubi=performance.now()+900},{passive:true});
document.addEventListener('mouseleave',()=>yubi=0);
/* 目次・道のり */
const men=$('.men'),menu=$('#menu');const hiraku=o=>{menu.hidden=!o;men.setAttribute('aria-expanded',o);R.classList.toggle('menu-on',o);R.style.overflow=o?'hidden':'';if(o)$('a',menu).focus({preventScroll:true})};
men.onclick=()=>hiraku(menu.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){hiraku(false);men.focus()}});
const yuku=id=>{const e=document.getElementById(id);if(!e)return;const h=e.classList.contains('naga')?0:e.classList.contains('koma-d')||id==='towa'?0:(e.offsetHeight-$('.ba').offsetHeight)*.5;scrollTo(0,e.offsetTop+h);my=scrollY};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('tobu'))return;e.preventDefault();hiraku(false);const id=a.hash.slice(1);yuku(id);history.replaceState(null,'','#'+id)});
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const k=KM.find(k=>k.n>1&&k.e.contains(e.target));if(k&&(k.o||0)<.6)scrollTo(0,k.a)});
const mo=$$('.mono a');let cur=-1;const ima2=()=>{let c=0;mo.forEach((a,i)=>{if(document.getElementById(a.hash.slice(1)).offsetTop<=scrollY+H*.4)c=i});if(c!==cur){cur=c;mo.forEach((a,i)=>i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
addEventListener('scroll',ima2,{passive:true});
/* こびっと */
const KO=JSON.parse($('#ko').textContent),kl=$$('.kobi li'),kan=kl.map(l=>$('.kan',l).textContent);let ki=0,kn=0;
const erabu=i=>{ki=(i+KO.length)%KO.length;kn=0;kl.forEach((l,j)=>{l.classList.toggle('on',j===ki);$('.kan',l).textContent=kan[j]})};erabu(0);
$('.mae').onclick=()=>erabu(ki-1);$('.ato').onclick=()=>erabu(ki+1);$('.hana').onclick=()=>{const k=KO[ki].koto;$('.kan',kl[ki]).textContent=k[kn++%k.length];kobiHane=performance.now()};let kobiHane=0;
/* はじまり */
const hajimaru=()=>{hakaru();ima2();if(location.hash)yuku(location.hash.slice(1));let kowa=0;const mawaru=n=>{try{egaku(n)}catch(e){if(!kowa++){console.error(e);M=null;R.classList.remove('gl');R.classList.add('nogl')}}requestAnimationFrame(mawaru)};requestAnimationFrame(mawaru);
 let tw=W,th=H;addEventListener('resize',()=>{if(innerWidth!==tw||Math.abs(innerHeight-th)>120){const s=SP;tw=innerWidth;th=innerHeight;hakaru();if(s!==SP&&M){location.reload()}}});if(document.fonts)document.fonts.ready.then(()=>hakaru())};
hajimaru();
try{if(new URLSearchParams(location.search).has('nogl'))throw 0;const m=new Machi(cv);m.kizami=SP?4.2:4.2;await new Promise(r=>setTimeout(r));m.owari();const n0=ima()[0].p;await Promise.all([m.yomu(n0,SP,HO[n0][SP?1:0]),document.fonts.load('200 40px M','Hello world!')]);M=m;window.__M=m;m.kobi().catch(e=>console.warn(e));R.classList.add('gl');hakaru();
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();M=null;R.classList.remove('gl');R.classList.add('nogl')})}catch(e){if(e)console.warn(e);R.classList.add('nogl')}
