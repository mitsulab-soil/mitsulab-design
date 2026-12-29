/* © mitsulab. 案6：縦の動きを、街の奥への歩みに変える */
import{Machi,RM}from'./machi.js?v=f38a077';
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t;
let W=innerWidth,H=innerHeight,SP=W<=840;
/* 道のり：[段, その段の中の場所, 景色, 目の進み c, n と g は使わない, 明るさ e, 影の向き s, 影の強さ sa, ほか {y:目の高さ,bk:ぼけ,me:蜂の色}]。目はあまり寄らない（寄りすぎると面が裂ける） */
const MI=()=>{const S=SP,AK=S?.60:.60,L=S?3:1,T=S?7:3,r=(p,c,e=1,k)=>[p,c,e,S?3:1,S?.62:.5,k];return[
 ['towa',0,'sando',0,0,0,S?1.04:1.05,T,S?.42:.5],['towa',1,'sando',.05,0,0,1,T,.5],
 /* 文の一画面：字のまわりだけを暗くせず、画ぜんたいの明るさで読めるように */['sengen',0,'sando',.12,0,0,AK,3,.10,{bk:.35}],['kobitto',0,'sando',.17,0,0,AK,3,.10,{bk:.35}],
 /* 紹介の画面が全部を覆っているあいだに、つぎの景色へ */['kobitto',1,'omiya',-.02,0,0,.96,L,.2],
 /* 札の章：画のうしろの景色は、形の分かる明るさのまま。y＝字の所だけ落ち着かせる強さは jiba で */
 ['kaihatsu',0,'omiya',0,0,0,.96,L,.2],['kaihatsu',.40,'omiya',.04,0,0,.96,L,.2],['kaihatsu',.72,'omiya',.07,0,0,.96,L,.2,{v:1}],['kaihatsu',1,'omiya',.09,0,0,.96,L,.2,{v:1}],
 ['sakuhin',0,'kaikyo',.02,0,0,1,L,.2],['sakuhin',1,'kaikyo',.12,0,0,1,L,.2],
 ['shippitsu',0,'umiasa',.02,0,0,1.02,L,.2],['shippitsu',1,'umiasa',.12,0,0,1.02,L,.2],
 ['kenkyu',0,'kiri',.02,0,0,1.04,L,0,{hk:1}],['kenkyu',1,'kiri',.09,0,0,1.04,L,0,{hk:1}],
 ['seisaku',0,'shibuyaasa',.02,0,0,.98,L,.2],['seisaku',1,'shibuyaasa',.12,0,0,.98,L,.2],
 ['ongaku',0,'kawagoeasa',0,0,0,1,L,.2],['ongaku',1,'kawagoeasa',.06,0,0,1,L,.2],
 ['profile',0,'yoake',.02,0,0,.98,L,.2],['profile',1,'yoake',.10,0,0,.98,L,.2],
 ['workshop',0,'michi',.02,0,0,.94,L,.2],['workshop',1,'michi',.10,0,0,.94,L,.2],
 ['member',0,'omiyaasa',.02,0,0,.92,L,.2],['member',1,'omiyaasa',.09,0,0,.92,L,.2],
 ['contact',0,'asahi',.0,0,0,.84,7,.42],['contact',1,'asahi',.10,0,0,1.22,7,.22]]};
const HO={kawagoeasa:[.625,.63],kiri:[.525,.52],umiasa:[.44,.487],asahi:[.525,.52],omiyaasa:[.655,.55],shibuyaasa:[.6,.585],sando:[.525,.52],yoake:[.525,.52],omiya:[.655,.55],kawagoe:[.625,.63],shibuya:[.6,.585],umi:[.44,.487],yose:[.58,.55],oto:[.52,.5],kaikyo:[.5,.5],kan:[.6,.6],tsuchi:[.5,.45],michi:[.55,.62],mori:[.6,.62]};
let K=[],DA=[],KM=[],FU=[],HE=[],y=scrollY,my=y,M=null,dp=1;
const cv=$('#machi');
const obi=$('#obi'),obx=obi.getContext('2d',{alpha:false});let NG=[],obiO=false;
const hakaru=()=>{W=R.clientWidth;H=cv.clientHeight||innerHeight;SP=W<=840;const g=id=>{const e=document.getElementById(id),t=e.offsetTop,h=e.offsetHeight,vh=$('.ba').offsetHeight;return[t,Math.max(1,h-vh)]};
 K=MI().map(([id,a,p,c,n,gg,e,s,sa,k={}])=>{const[t,h]=g(id);return{at:t+a*h,p,c,n,g:gg,e,s,sa,y:k.y||0,bk:k.bk||0,v:k.v||0,ha:k.ha||0,hk:k.hk||0,b:[.24,.40,.60]}}).sort((a,b)=>a.at-b.at);
 DA=$$('.dan').map(e=>{const[t,h]=g(e.id);return{e,t,h}});
 KM=[];for(const d of DA){if(d.e.id!=='towa')KM.push({e:$('.ba',d.e),a:d.t+d.h*.5,r:Math.max(d.h,H*.2),ho:.5+.22*H/Math.max(d.h,H*.2),hk:.16*H/Math.max(d.h,H*.2),i:0,n:1,id:d.e.id})}
 for(let i=0;i<DA.length-1;i++){const a=DA[i].e,b=DA[i+1].e;if(a.nextElementSibling!==b)continue;const X=DA[i+1].t-H*.34;for(const k of KM){if(k.id===a.id)k.hi=X;if(k.id===b.id&&k.i===0)k.lo=X}}/* 境：前の章の字が消えきってから、次を出す */
 for(const k of KM){const s=k.e.parentElement?.nextElementSibling;if(k.e.matches('.ba')&&s?.matches('.naga'))k.nx=s.offsetTop+(SP?0:24)}
 FU=$$('.sho .mado').map(e=>{const r=e.getBoundingClientRect();return{e,t:r.top+scrollY,h:r.height}});HE=$$('.naga h2>span').map(e=>{const r=e.parentElement.getBoundingClientRect();return{e,t:r.top+scrollY}});
 for(const k of KM)k.tx=k.e.matches('.ba')?$$('header,h2,.tsugi,.jo',k.e).filter(e=>!e.parentElement.closest('header')||e.matches('.jo')&&k.id==='contact'):[k.e];
 /* 縦の短いスマホ（帯の出ている時をふくむ）：文を句ごとに折らず、続けて流して一画面に。開いた時の高さで決め、途中では変えない */R.classList.toggle('hiku',SP&&$('#kobitto').offsetHeight<790);
 NG=$$('.naga').map(e=>[e.offsetTop,e.offsetTop+e.offsetHeight]);if(M){dp=Math.min(devicePixelRatio||1,SP?2:1.5)*M.sitsu;{yk=SP?1:Math.max(1,W/1.6/H);const f={offsetTop:$('.fuku').offsetTop-75};zk=SP?cl(.56*W/Math.max(60,f.offsetTop-30-.52*H),1,2.2):1}M.ob=SP?68:92;M.oki(W,H,dp);obi.width=cv.width;obi.height=Math.round((SP?84:112)*dp)}};
/* 街角：近づくと大きくなって開き、通りすぎると手前へ抜ける */
const ld=$$('#towa .ba>*').filter(e=>!e.matches('h1')&&!e.querySelector('h1'));let ldo=1;const koma=()=>{{const o=1-ss(.02,.15,my/H);if(ldo!==o){ldo=o;ld.forEach(e=>{e.style.opacity=o;if(e.matches('.iri'))e.style.visibility=o<.05?'hidden':''})}}for(const k of KM){const u=(my-k.a)/k.r,ho=k.ho||.36,o=ss(ho+(k.hk||.13),ho,Math.abs(u))*(k.i===0&&k.n>1&&u<0?ss(-.75,-.35,u):1)*(k.nx?ss(H*.90,H*1.08,k.nx-my):1)*(k.hi?1-ss(k.hi-H*.25,k.hi,my):1)*(k.lo?ss(k.lo,k.lo+H*.25,my):1),on=o>.01;k.o=o;k.u=u;
  if(k.on!==on){k.on=on;k.e.style.visibility=on?'visible':'hidden';if(!on){k.e.style.opacity=0;k.q=''}}
  if(on){const s=RM||k.id==='contact'?1:1+cl(u,-2,2)*(u<0?.10:SP?0:.07);const q=o.toFixed(3)+s.toFixed(4);if(k.q!==q){k.q=q;k.e.style.opacity=o;k.e.style.transform=s===1?'none':`scale(${s})`;k.e.style.pointerEvents=o>.5?'auto':'none'}}}/* 札の画は、送りにあわせて、上から粒でひらく。ひらききったら、縁は静か */
 if(!RM&&M)for(const f of FU){const p=cl((y+H-f.t-Math.min(f.h,H)*.06)/(H*.32)),i=Math.floor(p*24);if(f.i!==i){f.i=i;f.e.classList.toggle('ake',i<24);if(i<24)f.e.style.setProperty('--k',i/23*100+'%')}}
 if(!RM)for(const h of HE){const p=ss(0,1,(y+H-h.t-H*.04)/(H*.36));if(h.p!==p){h.p=p;h.e.style.transform=p<1?`translateY(${((1-p)*.9).toFixed(3)}em)`:'';h.e.style.opacity=p}}};
/* 字の場所を、粒に知らせる */
const NA=$$('.naga');const jiba=()=>{const X=M.tx,S=M.ts,Y=M.ty;let i=0;S.fill(0);Y.fill(0);const put=(l,t,r,b,s,y=s)=>{if(i<6&&s>.01&&b>0&&t<H){X.set([l,t,r,b],i*4);Y[i]=y;S[i++]=s}};
 put(-99,-90,W+99,SP?8:16,.6,.85);/* 上の帯 */if(moh)put(W-190,H*.2,W+99,H*.8,.8,.95);else if(!SP&&cur>=0){const r=$('span',mo[cur]).getBoundingClientRect();if(r.width)put(r.left-2,r.top-6,r.right+2,r.bottom+6,.7,.40)}
 for(const e of NA){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H){const h=window.HAIKEI?.tsuyo||0;/* その子の世界が出ている間は、暗くするのを字のまわりだけにして、世界を明るく見せる */put(-99,r.top+H*.10,W+99,r.bottom-H*.14,1,(SP?.80:.62)*(1-h*.72));if(h>.01)for(const q of e.querySelectorAll(':scope>h2,:scope>p,:scope>header>*,.atama>*')){const b=q.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<H)put(b.left-6,b.top-6,b.right+6,b.bottom+6,h,h*.9)}}}
 for(const k of KM)if(k.on)for(const e of k.tx){const r=e.getBoundingClientRect();if(r.width)put(r.left-8,r.top-4,r.right+8,r.bottom+4,k.o*(e.o??1),k.o*(e.o??1)*(k.id==='contact'?.74:1))}};
/* 動画：画面に入る直前に読み、出たら止める */
const doga=(m,on)=>{const v=$('video',m);if(!v)return;if(on&&!RM){if(!v.src){v.src=SP&&v.dataset.vs||v.dataset.v;v.addEventListener('playing',()=>m.classList.add('on'),{once:true})}if(v.paused&&!v._p){v._p=1;v.play().catch(()=>{}).finally(()=>v._p=0)}}else if(!v.paused)v.pause()};
const IO=new IntersectionObserver(L=>L.forEach(e=>{e.target._mi=e.isIntersecting;junban()}),{rootMargin:'60px'});
/* 静かな章では、動く画はいちどに一つ。順ぐりに動き、指やカーソルを置いた所が先（二つ同時だと、画面ぜんたいが毎秒三十コマに落ちた） */
const ND=$$('.naga .mado');let jb=0,jh=null;let ugo=0;const junban=()=>{if(ugo)return;const V=ND.filter(m=>m._mi),c=V.includes(jh)?jh:V[jb%Math.max(1,V.length)];ND.forEach(m=>m!==c&&doga(m,false));if(c)doga(c,true)};setInterval(()=>{if(!document.hidden&&ND.some(m=>m._mi)){jb++;junban()}},6000);
ND.forEach(m=>{const l=m.closest('li');l.addEventListener('pointerenter',()=>{jh=m;junban()});l.addEventListener('pointerleave',()=>{jh=null})});ND.forEach(m=>IO.observe(m));/* 送っている間は動画を休ませ、止まったら続きから。送りをなめらかに保つ */addEventListener('scroll',()=>{if(!ugo)ND.forEach(m=>doga(m,false));clearTimeout(ugo);ugo=setTimeout(()=>{ugo=0;junban()},180)},{passive:true});
/* いまの景色 */
const ima=()=>{const L=ima0();for(const o of L){o.zm=(o.zm||1.05)+o.c*.45;o.c*=.45}return L};/* 奥への歩みは、半分を寄りで。物のふちが伸びない */
const ima0=()=>{let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;const a=K[i],b=K[i+1],t=cl((my-a.at)/Math.max(1,b.at-a.at));if(a.p===b.p){const o={p:a.p,b:a.b,s:t<.5?a.s:b.s};for(const k of['c','n','g','e','y','bk','ha','hk'])o[k]=lp(a[k],b[k],t);o.va=a.v;o.vb=b.v;o.wv=a.v===b.v?-1:t;o.sa=a.s===b.s?lp(a.sa,b.sa,t):t<.5?a.sa*(1-t*2):b.sa*(t*2-1);return[o]}
 const e=t,A={...a,va:a.v,t:cl(e),c:a.c+t*.04},B={...b,va:b.v,t:0,c:b.c-(1-t)*.04};if(e<=0)return[A];if(e>=1)return[B];A.wi=e;B.wb=e;{const ha=HO[a.p][SP?1:0],hb=HO[b.p][SP?1:0];/* 地平をそろえたまま、奥へ進む */A.hy=lp(ha,hb,ss(0,1,e));B.hy=lp(ha,hb,ss(.0,1,e));A.zm=1.05+.14*e*e;B.zm=1.05+.10*(1-e)*(1-e)}return[A,B]};
const yobi=()=>{const n=[];let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;for(let j=Math.max(0,i-1);j<Math.min(K.length,i+7);j++)if(!n.includes(K[j].p))n.push(K[j].p);return n};
let yo=0;const junbi=()=>{if(yo)return;{const k=Object.keys(M.pl).filter(p=>M.pl[p].ok);if(k.length>8){const Y=yobi();const p=k.find(p=>!Y.includes(p));if(p)M.hanasu(p)}}const n=yobi().find(n=>!M.pl[n]);if(n){yo=1;M.yomu(n,SP,HO[n][SP?1:0]).catch(()=>{delete M.pl[n]}).finally(()=>yo=0)}};
const h1=$('.tobira h1');
let hiO=false,hiM=false,moh=0,modo=0,ura=0,maeo=0,mae=0,oso=0,t0=performance.now(),osoi=0;
let hk=0,sumi=null;/* 大きさを変えるのは描く前に（描いた後だと、一コマ黒くなる） */const egaku=n=>{if(hk){hk=0;hakaru()}const dt=Math.min(50,n-mae);mae=n;y=scrollY;my=RM||Math.abs(y-my)>H*2.2?y:my+(y-my)*(1-Math.exp(-dt/85));if(Math.abs(y-my)<.3)my=y;koma();if(!shokai()||!M||document.hidden)return;
 M.t=RM?6:(n-t0)/1000;
 junbi();const L=ima();window.HAIKEI?.koma(M,L,n);jiba();M.hajime();{/* 白い章の境が届いた所から、字を墨に：右の目盛りは画面のまん中、上の帯はいちばん上 */const e=L[1]?(L[0].hk>.5?1-L[1].wb:L[1].hk>.5?L[1].wb:0):+(L[0].hk>.5),h=L[1]&&L[0].hk>.5?e>.12:e>.88,m=e>.5||skS;if(h!==hiO){hiO=h;R.classList.toggle('hi-on',h)}if(m!==hiM){hiM=m;R.classList.toggle('hi-mo',m)}}const w=0;
 if(L[1]&&M.pl[L[1].p]?.ok){const B=L[1];M.keshiki(B.p,{...B,x:hx,w},1);M.keshiki(L[0].p,{...L[0],x:hx,w},0)}else{if(M.pl[L[0].p]?.ok)sumi={...L[0],wi:-9};else if(sumi&&M.pl[sumi.p]?.ok)L[0]={...sumi,wi:-9};/* 届くまでは、前の景色のまま */M.keshiki(L[0].p,{...L[0],x:hx,w},1)}
 bokko(n,L[0],L.length);
const kh=M.KB&&menu.hidden&&hito(L);if(kh&&kh.length)M.kobito(L[0].p,{...L[0],x:hx},kh);
 {const h=obi.height/dp,/* 紹介の画面の上では、すっと引く */ng=my>H*.04&&menu.hidden?Math.max(cl(skT/H*4,0,1),cl((.92-skB/H)*4.5,0,1)):0;if(ng!==obiO){obiO=ng;obi.style.opacity=ng.toFixed(3)}if(ng>0)obx.drawImage(cv,0,0,cv.width,obi.height,0,0,obi.width,obi.height);void h}
 if(n-t0>4000&&dt<50){oso=oso*.96+dt*.04;if(oso>21&&n-osoi>1500&&M.sitsu>.66&&ura<2){if(maeo&&oso>maeo*.93)ura++;maeo=oso;/* 細かさを下げても速くならない時は、もとへ戻す */M.sitsu=ura>1?1:M.sitsu*.84;osoi=n;oso=16;hk=1}else if(oso<17.6&&oso>0&&M.sitsu<1&&n-osoi>9000&&modo<2){modo++;M.sitsu=Math.min(1,M.sitsu*1.19);osoi=n;hk=1}}};
/* 紹介の画面（一画面ぶん。中身は sekai/ の部品）：境は、送っているあいだだけ、光がにじむように。全部を覆っているあいだは、こちらの景色を描かない（二つ同時に描かない） */
const skE=$('#shokai');let skT=1e5,skB=1e5,skM='',skY=null,skO=0,skS=false;const shokai=()=>{const r=skE.getBoundingClientRect(),h=innerHeight,z=h*.24,a=Math.round(cl(r.top,0,z)),b=Math.round(cl(h-r.bottom,0,z)),q=r.bottom<=0||r.top>=h?'':a+' '+b;skT=r.top;skB=r.bottom;if(q!==skM){skM=q;const g=a||b?`linear-gradient(transparent,#000 ${a}px,#000 calc(100% - ${b}px),transparent)`:'none';skE.style.webkitMaskImage=g;skE.style.maskImage=g}
 const y=r.bottom<=-h*.1||r.top>=h*1.1;if(skO>1&&y!==skY){skY=y;SEKAI.yasumi=y}if(!skO&&window.SEKAI?.oku&&(r.top<h*1.6||performance.now()-t0>1800)){skO=1;SEKAI.oku(skE,{hajime:'bun',zukan:skE.dataset.zukan}).then(()=>{skO=2;skE.classList.add('dekita')}).catch(e=>console.warn('紹介の画面が開けない',e))}/* 明るい世界（ブンと人の目のほか）の上では、右の目盛りを墨に */skS=r.top<h*.4&&r.bottom>h*.6&&skE.firstElementChild?.nextElementSibling?.dataset.dai==='sumi'&&window.SEKAI?.ima!=='bun';const oou=M&&!a&&!b&&r.top<=0&&r.bottom>=h;if(oou&&hiM!==skS){hiM=skS;R.classList.toggle('hi-mo',skS)}if(oou&&obiO){obiO=0;obi.style.opacity=0}return!oou};
/* 冒頭の題 */
/* 内部モデル（別の部品）とのつなぎ：冒頭のこびっとに触れると、紹介の画面へ進み、その子が出る（window.SEKAI.enter(名)） */
const NAE={ブン:'bun',ナエ:'nae',コウ:'kou',メガネ:'megane',ケロ:'kero',ミミ:'mimi',トキ:'toki',碧:'aoi',クン:'kun',フウ:'fuu',キノコ:'kinoko',アカリ:'akari',ゆー:'yuu',アメ:'ame',ノコ:'noko'};
const sekai=i=>{const k=NAE[KO[i].na]||KO[i].id;scrollTo({top:$('#kobitto').offsetTop,behavior:RM?'auto':'smooth'});window.SEKAI?.enter?.(k);return true};
let h1o=-1;/* 題は、ふつうの字のまま、しずかに現れて消える */
const bokko=()=>{const q=cl(my/(H*.80)),a=RM?(q>.4?0:1):1-ss(.18,.54,q);if(a!==h1o){h1o=a;h1.style.opacity=a}};
/* こびっとの立つ所 */
const yob={};const hito=L=>{const n=performance.now(),A=[],te=k=>(yob[k]||0)>n?1:0;if(!['sando','asahi'].includes(L[0].p))return A;
 const q=my/(H*.66);if(q<.75){const h=ss(.12,.62,q),B=SP?[['aoi',-.25,1.86,.3],['inu',-.13,1.78,.5],['nae',.27,1.92,-.3]]:[['aoi',-.57,1.5,.35],['inu',-.44,1.42,.5],['nae',.60,1.55,-.3],['hachi',.50,1.6,-.4],['toki',.98,1.95,-.45]];for(const[k,x,z,w]of B)A.push({k,x:x*yk*zk,z:z*yk*zk,yaw:w,y:k==='hachi'?.05:0,te:te(k),h:RM?0:h})}
 {const d=DA.find(d=>d.e.id==='contact'),v=(my-d.t)/H;if(v>-.30&&L[0].p==='asahi'){const c=L[0].c,N=KO.length,h=ss(.20,-.02,v);for(let i=N-1;i>=0;i--){const r=i>>1,g=i&1?1:-1,k=KO[i].id,z=SP?1.72+(i>>2)*.5+(i%2)*.12:1.34+r*.30+(g>0?.10:0),x=SP?((i%4)-1.5+((i>>2)&1?.26:-.26))*.108*z:g*(.70+r*.10+(r&1)*.10);A.push({k,x:x*yk,z:c+z*yk,yaw:SP?(i%4-1.5)*-.16:-g*.42,y:['hachi','koumori','chou'].includes(k)?.03:0,te:te(k)||((n/900|0)+i*5)%7<2?1:0,h:RM?0:Math.max(0,Math.min(1,h*1.3-r*.03))})}}}
 return A};let yk=1,zk=1;
let px=-999,py=-999,yubi=0,hx=0,hw=0;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;yubi=performance.now()+(e.pointerType==='mouse'?1400:700)},{passive:true});
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;yubi=performance.now()+900},{passive:true});
document.addEventListener('mouseleave',()=>yubi=0);
/* 目次・道のり */
const men=$('.men'),menu=$('#menu');const hiraku=o=>{menu.hidden=!o;$('.men span').textContent=o?'とじる':'メニュー';men.setAttribute('aria-expanded',o);R.classList.toggle('menu-on',o);R.style.overflow=o?'hidden':'';if(o)$('a',menu).focus({preventScroll:true})};
men.onclick=()=>hiraku(menu.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){hiraku(false);men.focus()}});
const yuku=id=>{const e=document.getElementById(id);if(!e)return;const h=e.classList.contains('naga')||id==='towa'?0:id==='contact'?(e.offsetHeight-$('.ba').offsetHeight)*.5:0;scrollTo(0,e.offsetTop+h);my=scrollY};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('tobu'))return;e.preventDefault();hiraku(false);const id=a.hash.slice(1);yuku(id);history.replaceState(null,'','#'+id)});
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const k=KM.find(k=>k.n>1&&k.e.contains(e.target));if(k&&(k.o||0)<.6)scrollTo(0,k.a)});
window.__K=()=>K;const NAG=new Set($$('.naga').map(e=>'#'+e.id));const mo=$$('.mono a');let cur=-1;const ima2=()=>{let c=0;mo.forEach((a,i)=>{if(document.getElementById(a.hash.slice(1)).offsetTop<=scrollY+H*(NAG.has(a.hash)?.76:.4))c=i});if(c!==cur){cur=c;mo.forEach((a,i)=>i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
addEventListener('scroll',ima2,{passive:true});
/* こびっと */
const KO=JSON.parse($('#ko').textContent);
/* こびっとに触れると：冒頭では紹介の画面へ、おわりでは手をふる */
const sawaru=e=>M&&menu.hidden&&!e.target.closest?.('a,button,nav,video')?(M.ta||[]).filter(b=>Math.abs(e.clientX-b.x)<Math.max(24,b.w)&&Math.abs(e.clientY-b.y+b.h/2)<Math.max(26,b.h/2+6)).sort((a,b)=>Math.hypot(e.clientX-a.x,e.clientY-a.y+a.h/2)-Math.hypot(e.clientX-b.x,e.clientY-b.y+b.h/2))[0]:0;
document.addEventListener('click',e=>{const b=sawaru(e);if(!b)return;if(my<H)sekai(KO.findIndex(k=>k.id===b.k));else yob[b.k]=performance.now()+1800});
addEventListener('mousemove',e=>{R.style.cursor=sawaru(e)?'pointer':''},{passive:true});$('.mono').addEventListener('mouseenter',()=>moh=1);$('.mono').addEventListener('mouseleave',()=>moh=0);
/* はじまり */
const hajimaru=()=>{hakaru();ima2();if(location.hash)yuku(location.hash.slice(1));let kowa=0;const mawaru=n=>{try{egaku(n)}catch(e){if(!kowa++){console.error(e);M=null;R.classList.remove('gl');R.classList.add('nogl')}}requestAnimationFrame(mawaru)};requestAnimationFrame(mawaru);
 let tw=W,th=H;const yb=matchMedia('(pointer:coarse)').matches;addEventListener('resize',()=>{if(innerWidth!==tw||!yb&&Math.abs(innerHeight-th)>120){const s=SP;tw=innerWidth;th=innerHeight;hakaru();if(s!==SP&&M){location.reload()}}});if(document.fonts)document.fonts.ready.then(()=>hakaru())};
hajimaru();
try{if(new URLSearchParams(location.search).has('nogl'))throw 0;const m=new Machi(cv);m.kizami=SP?4.2:4.2;await new Promise(r=>setTimeout(r));m.owari();const n0=ima()[0].p;await Promise.all([m.yomu(n0,SP,HO[n0][SP?1:0]),document.fonts.load('200 40px M','Hello world!')]);M=m;window.__M=m;m.kobi().catch(e=>console.warn(e));R.classList.add('gl');hakaru();setTimeout(()=>import('./fuda.js').then(f=>f.fuda($$('.mado[data-mi]'),RM)).catch(e=>console.warn(e)),900);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();M=null;R.classList.remove('gl');R.classList.add('nogl')})}catch(e){if(e)console.warn(e);R.classList.add('nogl')}
