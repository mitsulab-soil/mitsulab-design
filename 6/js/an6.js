/* © mitsulab. 案6：縦の動きを、街の奥への歩みに変える */
import{Machi,RM}from'./machi.js';
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t;
let W=innerWidth,H=innerHeight,SP=W<=840;
/* 道のり：[段, その段の中の場所, 景色, 目の進み c, 近さ n, ほどけ g, 明るさ e, 影の向き s, 影の強さ sa, ほか {y:目の高さ,bk:ぼけ,me:蜂の色}]。目はあまり寄らない（寄りすぎると面が裂ける） */
const MA=(id,L)=>{const n=L.length-1,o=[];L.forEach((x,i)=>{const[p,c,e,s,sa,k]=x,a=i/n,h=.24/n;o.push([id,Math.max(0,a-h),p,c,.5,0,e,s,sa,k]);o.push([id,Math.min(1,a+h),p,c+.12,.62,0,e,s,sa,k])});return o};
const SM=(id,p,c,e,bk)=>[[id,0,p,c,.3,.0,e,6,.1,{bk}],[id,1,p,c+.12,.3,.0,e,6,.1,{bk}]];
const MI=()=>{const S=SP,L=S?3:1,T=S?7:3,r=(p,c,e=1,k)=>[p,c,e,S?3:1,S?.62:.5,k];return[
 ['towa',0,'sando',0,0,0,S?1.04:1.05,T,S?.42:.5],['towa',1,'sando',.05,0,0,1,T,.5],
 ['hajime',0,'sando',.06,0,0,.98,L,.46],['hajime',1,'sando',.08,0,0,.98,L,.46],
 ...[[0,0],[.05,0],[.27,1],[.37,1],[.57,2],[.67,2],[.86,3],[.96,3]].map(([a,v])=>['hachi',a,'sando',.08+a*.05,0,0,1.06,3,.26,{v}]),
 ['sengen',.12,'sando',.14,0,0,.86,3,.10,{bk:.5}],['sengen',.9,'sando',.17,0,0,.86,3,.10,{bk:.5}],
 ['kobitto',.06,'sando',.20,0,0,S?.90:.94,S?4:1,.56,{y:S?.40:.395}],['kobitto',.94,'sando',.24,0,0,S?.90:.94,S?4:1,.56,{y:S?.40:.395}],
 ...MA('kaihatsu',[r('omiya',0),r('omiya',.10),['kawagoe',.06,1.02,S?3:2,S?.7:.55],r('shibuya',.06),r('umi',.02),]),
 ...MA('sakuhin',[r('umi',.18,.94),r('yose',.02,.95),r('oto',.02,.98),r('kaikyo',.02,1.02),r('kan',.02,1.36),]),
 ['shippitsu',0,'umiasa',.10,.5,0,1.14,L,.12],['shippitsu',1,'umiasa',.22,.6,0,1.14,L,.12],...SM('shippitsu2','umiasa',.3,S?1.05:1.2,4.0).map(x=>(x[9].ha=S?.5:.12,x)),
 ...MA('kenkyu',[0,.06,.12,.18,.24,].map(c=>r('tsuchi',c,1.42))),
 ['seisaku',0,'shibuyaasa',.05,1.1,0,1.04,L,.40],['seisaku',1,'shibuyaasa',.2,1.2,0,1.02,L,.40],...SM('seisaku2','shibuyaasa',.24,1.0,4.0),
 ...MA('ongaku',[r('mori',0,1.0),r('mori',.05,1.0),r('mori',.12,1.0)]),
 ['profile',0,'yoake',0,.4,0,1.06,L,.35,{bk:.4}],['profile',.16,'yoake',.05,.4,0,.92,6,.1,{bk:3.6}],['profile',1,'yoake',.18,.4,0,.96,6,.1,{bk:3.6}],
 ...MA('workshop',[r('michi',0,1.04),r('michi',.06,1.02,{v:1}),r('michi',.12,1.04),r('michi',.18,1.04)]),
 ['member',0,'omiyaasa',0,.4,0,1.10,L,.3,{bk:.4}],['member',.2,'omiyaasa',.05,.4,0,.86,6,.1,{bk:3.6}],['member',1,'omiyaasa',.18,.4,0,.90,6,.1,{bk:3.6}],
 ['contact',0,'asahi',.0,.3,0,.84,7,.42],['contact',1,'asahi',.10,.3,0,1.22,7,.22]]};
const HO={umiasa:[.44,.487],asahi:[.525,.52],omiyaasa:[.655,.55],shibuyaasa:[.6,.585],sando:[.525,.52],yoake:[.525,.52],omiya:[.655,.55],kawagoe:[.625,.63],shibuya:[.6,.585],umi:[.44,.487],yose:[.58,.55],oto:[.52,.5],kaikyo:[.5,.5],kan:[.6,.6],tsuchi:[.5,.45],michi:[.55,.62],mori:[.6,.62]};
let K=[],DA=[],KM=[],y=scrollY,my=y,M=null,dp=1;
const cv=$('#machi');
const obi=$('#obi'),obx=obi.getContext('2d',{alpha:false});let NG=[],obiO=false;
const hakaru=()=>{W=R.clientWidth;H=innerHeight;SP=W<=840;const g=id=>{const e=document.getElementById(id),t=e.offsetTop,h=e.offsetHeight,vh=$('.ba').offsetHeight;return[t,Math.max(1,h-vh)]};
 K=MI().map(([id,a,p,c,n,gg,e,s,sa,k={}])=>{const[t,h]=g(id);return{at:t+a*h,p,c,n,g:gg,e,s,sa,y:k.y||0,bk:k.bk||0,v:k.v||0,ha:k.ha||0,b:[.24,.40,.60]}}).sort((a,b)=>a.at-b.at);
 DA=$$('.dan').map(e=>{const[t,h]=g(e.id);return{e,t,h,n:parseFloat(getComputedStyle(e).getPropertyValue('--n'))}});
 KM=[];for(const d of DA){if(d.e.classList.contains('koma-d')){const t=$('.tsugi',d.e),L=[$('header',d.e),...$$('.koma',d.e)];if(SP&&t)L.push(t);const n=L.length;L.forEach((e,i)=>KM.push({e,m:$('.mado',e),a:d.t+d.h*(i/(n-1)),r:d.h/(n-1),i,n,id:d.e.id}));if(!SP&&t)KM.push({e:t,a:d.t+d.h,r:d.h/(n-1),i:n-1,n,id:d.e.id})}
  else if(d.e.id==='hachi')$$('.ha',d.e).forEach((e,i)=>KM.push({e,a:d.t+d.h*[.32,.62,.91][i],r:d.h*.30,ho:.24,hk:.10,i,n:3,id:'hachi'}));
  else if(d.e.id!=='towa'){const b=$('.ba',d.e);KM.push({e:b,ms:$$('.mado',b),a:d.t+d.h*.5,r:d.h,ho:.5+.22*H/d.h,hk:.16*H/d.h,i:0,n:1,id:d.e.id})}}
 for(const k of KM){const s=k.e.parentElement?.nextElementSibling;if(k.e.matches('.ba')&&s?.matches('.naga'))k.nx=s.offsetTop+(SP?0:24)}/* 次の本文が入る前に、扉の字を消す */
 for(const d of DA){const b=d.e.nextElementSibling;if(d.e.matches('.koma-d')&&b?.matches('.naga'))for(const k of KM)if(k.id===d.e.id)k.hi=b.offsetTop-H*.72}
 for(let i=0;i<DA.length-1;i++){const a=DA[i].e,b=DA[i+1].e;if(a.nextElementSibling!==b)continue;const X=DA[i+1].t-H*.34;for(const k of KM){if(k.id===a.id)k.hi=X;if(k.id===b.id&&k.i===0)k.lo=X}}/* 境：前の章の字が消えきってから、次を出す */
 for(const k of KM)k.tx=k.e.matches('.koma')?$$('.ji,.mi',k.e):k.e.matches('.ba')?$$('header,h2,.hanashi,.tsugi,.jo,#hajime p,.mf',k.e).filter(e=>!e.parentElement.closest('header')||e.matches('.jo')&&k.id==='contact'):[k.e];
 NG=$$('.naga').map(e=>[e.offsetTop,e.offsetTop+e.offsetHeight]);if(M){dp=Math.min(devicePixelRatio||1,SP?2:1.5)*M.sitsu;{const r=$('.hanashi').getBoundingClientRect();kx=r.left+r.width/2-W/2;yk=SP?1:Math.max(1,W/1.6/H);const f=$('.shin');zk=SP?cl(.56*W/Math.max(60,f.offsetTop-30-.52*H),1,2.2):1}M.ob=SP?68:92;M.oki(W,H,dp);obi.width=cv.width;obi.height=Math.round((SP?84:112)*dp);moji()}};
/* 街角：近づくと大きくなって開き、通りすぎると手前へ抜ける */
const ld=$$('#towa .ba>*').filter(e=>!e.matches('h1')&&!e.querySelector('h1'));let ldo=1;const koma=()=>{{const o=1-ss(.30,.56,my/H);if(ldo!==o){ldo=o;ld.forEach(e=>{e.style.opacity=o;if(e.matches('.iri'))e.style.visibility=o<.05?'hidden':''})}}for(const k of KM){const u=(my-k.a)/k.r,ho=k.ho||.36,o=ss(ho+(k.hk||.13),ho,Math.abs(u))*(k.i===0&&k.n>1&&u<0?ss(-.75,-.35,u):1)*(k.nx?ss(H*.90,H*1.08,k.nx-my):1)*(k.hi?1-ss(k.hi-H*.25,k.hi,my):1)*(k.lo?ss(k.lo,k.lo+H*.25,my):1),on=o>.01;k.o=o;k.u=u;
  if(k.on!==on){k.on=on;k.e.style.visibility=on?'visible':'hidden'}
  if(on){const s=RM||k.id==='contact'?1:1+u*(u<0?.10:SP?0:.07);const q=o.toFixed(3)+s.toFixed(4);if(k.q!==q){k.q=q;k.e.style.opacity=o;k.e.style.transform=s===1?'none':`scale(${s})`;k.e.style.pointerEvents=o>.5?'auto':'none'}}
  if(k.m)doga(k.m,o>.02)}};
/* 字の場所を、粒に知らせる */
const NA=$$('.naga');const jiba=()=>{const X=M.tx,S=M.ts,Y=M.ty;let i=0;S.fill(0);Y.fill(0);const put=(l,t,r,b,s,y=s)=>{if(i<6&&s>.01&&b>0&&t<H){X.set([l,t,r,b],i*4);Y[i]=y;S[i++]=s}};
 put(-99,-90,W+99,SP?8:16,.6,.85);/* 上の帯 */if(moh)put(W-190,H*.2,W+99,H*.8,.8,.95);else if(!SP&&cur>=0){const r=$('span',mo[cur]).getBoundingClientRect();if(r.width)put(r.left-2,r.top-6,r.right+2,r.bottom+6,.7,.9)}
 for(const e of NA){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H)put(-99,r.top+H*.10,W+99,r.bottom-H*.14,1,ima().some(b=>/asa|michi/.test(b.p))?SP?.95:.8:.5)}
 for(const k of KM)if(k.on)for(const e of k.tx){const r=e.getBoundingClientRect();if(r.width)put(r.left-8,r.top-4,r.right+8,r.bottom+4,k.o,k.o*(k.id==='sengen'?.95-.12*sik:k.id==='contact'?.74:k.id==='hajime'||k.id==='hachi'?.8:1))}};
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
const ima=()=>{let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;const a=K[i],b=K[i+1],t=cl((my-a.at)/Math.max(1,b.at-a.at));if(a.p===b.p){const o={p:a.p,b:a.b,s:t<.5?a.s:b.s};for(const k of['c','n','g','e','y','bk','ha'])o[k]=lp(a[k],b[k],t);o.va=a.v;o.vb=b.v;o.wv=a.v===b.v?-1:t;o.sa=a.s===b.s?lp(a.sa,b.sa,t):t<.5?a.sa*(1-t*2):b.sa*(t*2-1);return[o]}
 const e=(t-.30)/.42,A={...a,va:a.v,t:cl(e),c:a.c+t*.12},B={...b,va:b.v,t:0,c:b.c-(1-t)*.10};if(e<=0)return[A];if(e>=1)return[B];A.wi=lp(-.16,1.62,e*e*(1.6-.6*e));return[A,B]};
const yobi=()=>{const n=[];let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;for(let j=Math.max(0,i-1);j<Math.min(K.length,i+7);j++)if(!n.includes(K[j].p))n.push(K[j].p);if(K[i].at>DA[3].t-H*2&&K[i].at<DA[4].t)n.push('asahi');return n};
let yo=0;const junbi=()=>{if(yo)return;{const k=Object.keys(M.pl).filter(p=>M.pl[p].ok);if(k.length>8){const Y=yobi();const p=k.find(p=>!Y.includes(p));if(p)M.hanasu(p)}}const n=yobi().find(n=>!M.pl[n]);if(n){yo=1;M.yomu(n,SP,HO[n][SP?1:0]).catch(()=>{delete M.pl[n]}).finally(()=>yo=0)}};
let J=null;const h1=$('.tobira h1');
const moji=()=>{const c=getComputedStyle(h1),px=parseFloat(c.fontSize),ls=parseFloat(c.letterSpacing)||0;M.ji(SP?h1.innerText.trim().split(/\s+/).join('\n'):h1.textContent,"200 PX M",px,SP?1.1:1.2,ls);J={px}};
/* 参道の画の中の、鳥居と灯籠の場所（画素）：[種類, 左, 上, 右, 下] */
const IMI=[[[0,826,474,1070,516],[0,843,526,1050,545],[0,875,510,896,664],[0,998,510,1019,664],[0,938,510,954,530],[0,864,640,904,664],[0,991,640,1029,664],[1,118,358,248,454],[2,78,305,279,376],[3,163,452,206,768],[1,1482,370,1602,466],[2,1460,318,1634,391],[3,1520,464,1560,770],[1,683,530,703,570],[1,1152,526,1190,568],[2,1148,512,1198,530]],[[0,262,718,594,768],[0,286,790,572,810],[0,332,762,353,978],[0,503,762,524,978],[0,420,765,436,792],[0,316,944,366,976],[0,491,944,541,976],[1,712,792,764,843],[2,706,766,778,800],[3,728,842,752,985],[1,66,794,90,845],[2,60,782,92,800]]];
let siki='',siT=0,sik=0;const SV={P:0,M:0,R:0,E:0},SB=$$('.shiki button'),osu=i=>{siki=i;siT=performance.now();for(const b of SB){const o=b.dataset.k===i;b.setAttribute('aria-pressed',o);if(o)$('.kina').textContent=b.getAttribute('aria-label')}$('.kina').classList.toggle('on',!!i)};SB.forEach(b=>b.onclick=()=>osu(siki===b.dataset.k?'':b.dataset.k));
let moh=0,vT=0,vK=0,modo=0,ura=0,maeo=0,mae=0,oso=0,t0=performance.now(),osoi=0;
let hk=0,sumi=null;/* 大きさを変えるのは描く前に（描いた後だと、一コマ黒くなる） */const egaku=n=>{if(hk){hk=0;hakaru()}const dt=Math.min(50,n-mae);mae=n;y=scrollY;my=RM||Math.abs(y-my)>H*2.2?y:my+(y-my)*(1-Math.exp(-dt/85));if(Math.abs(y-my)<.3)my=y;koma();if(!M||document.hidden)return;
 M.t=RM?6:(n-t0)/1000;const P=M.P;P[2]=SP?92:clP;P[3]+=((yubi>n?1:0)-P[3])*(1-Math.exp(-dt/(yubi>n?120:420)));P[0]+=(px-P[0])*(1-Math.exp(-dt/70));P[1]+=(py-P[1])*(1-Math.exp(-dt/70));if(P[3]<.004)P[3]=0;
 junbi();const L=ima();if(vT>n&&L.length<2&&my>document.getElementById('kobitto').offsetTop-H*.3){const x=1-(vT-n)/6400,o=L[0];if(x<.24)Object.assign(o,{va:0,vb:vK,wv:.06+x/.255});else if(x<.78)Object.assign(o,{va:vK,wv:-1});else Object.assign(o,{va:vK,vb:0,wv:(x-.78)/.22})}if((KM.find(k=>k.id==='kobitto')?.o||0)<.05)vT=0;{let s=0;for(const k of KM)if(k.m&&k.on)s=Math.max(s,k.o*(k.id==='kenkyu'?.86:1));if(s>.01)for(const o of L){o.is=s;o.n*=1-.85*s;o.bk=Math.max(o.bk,3*s);o.sa*=1-.6*s}}
 {const k=KM.find(k=>k.id==='sengen');if(siki&&(k.o<.05))osu('');let v=0;for(const i in SV){const g=siki===i?1:0;SV[i]=RM?g:cl(Math.max(SV[i],g*.06)+(g?dt/1100:-dt/420)*1,0,1);v=Math.max(v,ss(0,.5,SV[i]))}if(v>0&&k.o>.01&&!L[1]){const a=L[0];a.bk*=1-.86*v;a.e=lp(a.e,.98,v);a.sa*=1-v;if(SV.P)Object.assign(a,SV.P>=1?{va:1,wv:-1}:{va:siki==='P'?0:1,vb:siki==='P'?1:0,wv:siki==='P'?SV.P:1-SV.P});if(SV.M&&a.p==='sando'){a.im=ss(0,.5,SV.M);if(M.mbS!==SP){M.mbS=SP;const B=IMI[SP?1:0];M.mb=new Float32Array(72);M.mt=new Float32Array(18);B.forEach((b,i)=>{M.mb.set(b.slice(1).map((v,j)=>v/(SP?[900,1800]:[1920,1200])[j&1]),i*4);M.mt[i]=b[0]})}}if(SV.E>0&&M.pl.asahi?.ok){const b={...a,p:'asahi',e:.94,va:0,wv:-1};if(SV.E>=1)L[0]=b;else{const e=.06+.94*SV.E;a.wi=lp(-.16,1.62,e*e*(1.6-.6*e));L[1]=b}}}sik=v}
 jiba();{const d=DA.find(d=>d.e.id==='ongaku'),u=(my-d.t)/d.h;M.oto=RM?0:ss(-.18,.02,u)*ss(1.16,1.0,u)}M.hajime();const w=0;
 if(L[1]&&M.pl[L[1].p]?.ok){const B=L[1];M.keshiki(B.p,{...B,x:hx,w},1);M.keshiki(L[0].p,{...L[0],x:hx,w},1)}else{if(M.pl[L[0].p]?.ok)sumi=L[0];else if(sumi&&M.pl[sumi.p]?.ok)L[0]={...sumi,wi:-9};/* 届くまでは、前の景色のまま */M.keshiki(L[0].p,{...L[0],x:hx,w},1)}
 const q=cl(my/(H*.80));if(q<.97&&J&&menu.hidden){const r=h1.getBoundingClientRect(),b=r.bottom-(SP?.48:.5)*J.px+J.px*.36,my_=SP?HO.sando[1]*H*2-b:0;const s=1+q*q*.12;const by=b+0;M.jikaku(W/2,by,RM?(q>.4?1:0):ss(.50,.96,q),s,SP?my_:by)}
const kh=M.KB&&menu.hidden&&hito(L);if(kh&&kh.length)M.kobito(L[0].p,{...L[0],x:hx},kh);
 if(menu.hidden)for(const k of KM)if(k.on){if(k.m){const z=k.id==='kenkyu';if(z)zug(k,k.i-1,n);if(!RM&&k.o<.24)continue;const r=k.m.getBoundingClientRect();M.mado(k.m,{x:r.left,y:r.top,w:r.width,h:r.height},{o:RM?1:ss(.22,.9,k.o)*1.02,id:k.i,e:1,he:z?.01:M.oto>.1?5+8*M.oto*Math.max(0,1-(M.t*1.05/1.5%1)*2.6):5})}
  /* 章の扉：近づくと粒から組み上がり、通りすぎるとほどけて散る */
  else if(k.ms&&k.ms.length){const c=k.ms.length;k.ms.forEach((m,i)=>{const d=c>1?i*.10:0,a=RM?1:Math.min(ss(-.74+d,-.12+d,k.u),1-ss(.26+d*.6,.60+d*.6,k.u));if(a<.004)return;const r=m.getBoundingClientRect();M.mado(m,{x:r.left,y:r.top,w:r.width,h:r.height},{o:a*1.02,id:i*3,e:1,he:c>1?3:.01,ce:c>1?0:SP?1.5:2.6})})}}
 {const h=obi.height/dp,ng=my>H*.04&&menu.hidden;if(ng!==obiO){obiO=ng;obi.style.opacity=ng?1:0}if(ng)obx.drawImage(cv,0,0,cv.width,obi.height,0,0,obi.width,obi.height);void h}
 if(n-t0>4000&&dt<50){oso=oso*.96+dt*.04;if(oso>21&&n-osoi>1500&&M.sitsu>.66&&ura<2){if(maeo&&oso>maeo*.93)ura++;maeo=oso;/* 細かさを下げても速くならない時は、もとへ戻す */M.sitsu=ura>1?1:M.sitsu*.84;osoi=n;oso=16;hk=1}else if(oso<17.6&&oso>0&&M.sitsu<1&&n-osoi>9000&&modo<2){modo++;M.sitsu=Math.min(1,M.sitsu*1.19);osoi=n;hk=1}}};
/* こびっとの立つ所 */
const hns=$('.hanashi'),yob={};const hito=L=>{const n=performance.now(),A=[],te=k=>(yob[k]||0)>n?1:0;if(L[0].p!=='sando'&&L[0].p!=='asahi')return A;if(SV.R>0&&my<DA[4].t-H*.35){const c=L[0].c,N=KO.length,h=1-ss(0,.6,SV.R);for(let i=N-1;i>=0;i--){const z=SP?1.35+(i>>1)*.24:1.5+(i%3)*.26,x=SP?((i?.088:.128)+(i&1)*.090+((i>>1)&1)*.03)*z:((i-7.5)*.098+(i%3-1)*.02)*z;A.push({k:KO[i].id,x:x*yk,z:c+z*yk,yaw:(i&1?-.5:.5),y:['hachi','koumori','chou'].includes(KO[i].id)?.03:0,te:((n/700|0)+i)%3===0?1:0,h})}}
 const q=my/(H*.66);if(q<.75){const h=ss(.12,.62,q),B=SP?[['aoi',-.25,1.86,.3],['inu',-.13,1.78,.5],['nae',.27,1.92,-.3]]:[['aoi',-.57,1.5,.35],['inu',-.44,1.42,.5],['nae',.60,1.55,-.3],['hachi',.50,1.6,-.4],['toki',.98,1.95,-.45]];for(const[k,x,z,w]of B)A.push({k,x:x*yk*zk,z:z*yk*zk,yaw:w,y:k==='hachi'?.05:0,te:te(k),h:RM?0:h})}
 const d=DA.find(d=>d.e.id==='kobitto'),u=(my-d.t)/d.h;if(u>-.28&&u<1.25&&L[0].p==='sando'){const c=L[0].c,h=Math.max(ss(.02,-.28,u),L[1]?ss(.0,.30,L[0].t):0),N=KO.length,sf=cl((W/H/yk-.88)/.72,.6,1);{const o=ss(.55,.12,h);hns.style.opacity=o;hns.style.visibility=o<.05?'hidden':''}for(let j=N-1;j>=0;j--){const i=(ki+j)%N,s=kz[i]||(kz[i]={x:0,z:3});let x,z;if(j===0){z=(SP?.46:.40)*(KO[i].id==='koumori'?1.12:1);x=SP?0:kx*z/(H*1.05)}else{const r=(j-1)%5,g=(j-1)/5|0;x=(r-2)*(SP?.13:.150*sf)+(g&1?.07:-.02)+(SP?0:Math.min(.385,W/H/yk/2.1*.95-.30*sf-.07));z=(SP?1.25:.95)+g*.36+(r*7%5)*.05}s.x+=(x-s.x)*(RM?1:.09);s.z+=(z-s.z)*(RM?1:.09);A.push({k:KO[i].id,x:s.x*yk*(j||SP?1:1/yk),z:c+s.z*yk,yaw:(j?-.35:-.18)*(SP&&!j?0:1),y:(['hachi','koumori','chou'].includes(KO[i].id)?.012:0)+(j===0&&n-kobiHane<700?Math.abs(Math.sin((n-kobiHane)/700*Math.PI*2))*(SP?.010:.022):0),te:j===0&&n-kobiHane<2200?1:0,h})}const f=KO[ki].id==='hachi';hn+=((f?1:0)-hn)*(RM?1:.12);if(hn>.02){const z=SP?.47:.43,x0=SP?.052:kx*z/(H*1.05)/yk+.056;A.push({k:vT>n&&vK===1?'hanau':'hana',x:x0*yk,z:c+z*yk,yaw:-.12,te:0,h:Math.max(h,1-hn)})}}
 {const d=DA.find(d=>d.e.id==='contact'),v=(my-d.t)/H;if(v>-.30&&L[0].p==='asahi'){const c=L[0].c,N=KO.length,h=ss(.20,-.02,v);for(let i=N-1;i>=0;i--){const r=i>>1,g=i&1?1:-1,k=KO[i].id,z=SP?1.72+(i>>2)*.5+(i%2)*.12:1.34+r*.30+(g>0?.10:0),x=SP?((i%4)-1.5+((i>>2)&1?.26:-.26))*.108*z:g*(.70+r*.10+(r&1)*.10);A.push({k,x:x*yk,z:c+z*yk,yaw:SP?(i%4-1.5)*-.16:-g*.42,y:['hachi','koumori','chou'].includes(k)?.03:0,te:te(k)||((n/900|0)+i*5)%7<2?1:0,h:RM?0:Math.max(0,Math.min(1,h*1.3-r*.03))})}}}
 return A};const kz={};let hn=0;let kx=120,yk=1,zk=1;
let px=-999,py=-999,yubi=0,hx=0,hw=0,clP=150;
addEventListener('pointermove',e=>{if(px<-900||yubi<performance.now()-600){if(M){M.P[0]=e.clientX;M.P[1]=e.clientY}}px=e.clientX;py=e.clientY;yubi=performance.now()+(e.pointerType==='mouse'?1400:700);clP=Math.max(120,W*.115)},{passive:true});
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;if(M){M.P[0]=px;M.P[1]=py;M.P[3]=Math.max(M.P[3],.35)}yubi=performance.now()+900},{passive:true});
document.addEventListener('mouseleave',()=>yubi=0);
/* 目次・道のり */
const men=$('.men'),menu=$('#menu');const hiraku=o=>{menu.hidden=!o;$('.men span').textContent=o?'とじる':'メニュー';men.setAttribute('aria-expanded',o);R.classList.toggle('menu-on',o);R.style.overflow=o?'hidden':'';if(o)$('a',menu).focus({preventScroll:true})};
men.onclick=()=>hiraku(menu.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){hiraku(false);men.focus()}});
const yuku=id=>{const e=document.getElementById(id);if(!e)return;const h=e.classList.contains('naga')?0:e.classList.contains('koma-d')||id==='towa'?0:(e.offsetHeight-$('.ba').offsetHeight)*.5;scrollTo(0,e.offsetTop+h);my=scrollY};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('tobu'))return;e.preventDefault();hiraku(false);const id=a.hash.slice(1);yuku(id);history.replaceState(null,'','#'+id)});
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const k=KM.find(k=>k.n>1&&k.e.contains(e.target));if(k&&(k.o||0)<.6)scrollTo(0,k.a)});
window.__K=()=>K;const NAG=new Set($$('.naga').map(e=>'#'+e.id));const mo=$$('.mono a');let cur=-1;const ima2=()=>{let c=0;mo.forEach((a,i)=>{if(document.getElementById(a.hash.slice(1)).offsetTop<=scrollY+H*(NAG.has(a.hash)?.76:.4))c=i});if(c!==cur){cur=c;mo.forEach((a,i)=>i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
addEventListener('scroll',ima2,{passive:true});
/* こびっと */
const KO=JSON.parse($('#ko').textContent),kl=$$('.kobi li'),kan=kl.map(l=>$('.kan',l).textContent);let ki=0,kn=0;
const erabu=i=>{vT=0;ki=(i+KO.length)%KO.length;kn=0;kl.forEach((l,j)=>{l.classList.toggle('on',j===ki);$('.kan',l).textContent=kan[j]})};erabu(0);
$('.mae').onclick=()=>erabu(ki-1);$('.ato').onclick=()=>erabu(ki+1);$('.hana').onclick=()=>{const k=KO[ki].koto;const c=$('.kan',kl[ki]);c.textContent=k[kn++%k.length];if(KO[ki].a)c.append(Object.assign(document.createElement('small'),{textContent:KO[ki].a}));const n=kobiHane=performance.now();{const v={hachi:1,koumori:2,aoi:3}[KO[ki].id];if(v){vK=v;vT=n+6400}}};
/* こびっと本人を押しても、話す・手をふる */
const sawaru=e=>M&&menu.hidden&&!e.target.closest?.('a,button,nav,video')?(M.ta||[]).filter(b=>b.k!=='hana'&&b.k!=='hanau'&&Math.abs(e.clientX-b.x)<Math.max(20,b.w)&&e.clientY<b.y+8&&e.clientY>b.y-Math.max(40,b.h)).sort((a,b)=>b.w-a.w)[0]:0;
document.addEventListener('click',e=>{const b=sawaru(e);if(!b)return;const i=KO.findIndex(k=>k.id===b.k),k=KM.find(k=>k.id==='kobitto');if(k.o>.4&&hns.style.visibility!=='hidden'){if(i!==ki)erabu(i);$('.hana').click()}else yob[b.k]=performance.now()+1800});
addEventListener('mousemove',e=>{R.style.cursor=sawaru(e)?'pointer':''},{passive:true});$('.mono').addEventListener('mouseenter',()=>moh=1);$('.mono').addEventListener('mouseleave',()=>moh=0);let kobiHane=0;
/* はじまり */
const hajimaru=()=>{hakaru();ima2();if(location.hash)yuku(location.hash.slice(1));let kowa=0;const mawaru=n=>{try{egaku(n)}catch(e){if(!kowa++){console.error(e);M=null;R.classList.remove('gl');R.classList.add('nogl')}}requestAnimationFrame(mawaru)};requestAnimationFrame(mawaru);
 let tw=W,th=H;addEventListener('resize',()=>{if(innerWidth!==tw||Math.abs(innerHeight-th)>120){const s=SP;tw=innerWidth;th=innerHeight;hakaru();if(s!==SP&&M){location.reload()}}});if(document.fonts)document.fonts.ready.then(()=>hakaru())};
hajimaru();
try{if(new URLSearchParams(location.search).has('nogl'))throw 0;const m=new Machi(cv);m.kizami=SP?4.2:4.2;await new Promise(r=>setTimeout(r));m.owari();const n0=ima()[0].p;await Promise.all([m.yomu(n0,SP,HO[n0][SP?1:0]),document.fonts.load('200 40px M','Hello world!')]);M=m;window.__M=m;m.kobi().catch(e=>console.warn(e));R.classList.add('gl');hakaru();
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();M=null;R.classList.remove('gl');R.classList.add('nogl')})}catch(e){if(e)console.warn(e);R.classList.add('nogl');SB.forEach(b=>b.disabled=true)}
