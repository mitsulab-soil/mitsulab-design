/* © mitsulab. 案6：縦の動きを、街の奥への歩みに変える */
import{Machi,RM}from'./machi.js?v=f38a077';
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t;
let W=innerWidth,H=innerHeight,SP=W<=840;
/* 道のり：[段, その段の中の場所, 景色, 目の進み c, n と g は使わない, 明るさ e, 影の向き s, 影の強さ sa, ほか {y:目の高さ,bk:ぼけ,me:蜂の色}]。目はあまり寄らない（寄りすぎると面が裂ける） */
const MI=()=>{const S=SP,L=S?3:1,T=S?7:3,r=(p,c,e=1,k)=>[p,c,e,S?3:1,S?.62:.5,k];return[
 ['towa',0,'sando',0,0,0,S?1.04:1.05,T,S?.42:.5],['towa',1,'sando',.05,0,0,1,T,.5],
 ['sengen',.12,'sando',.14,0,0,.86,3,.10,{bk:.5}],['sengen',.9,'sando',.17,0,0,.86,3,.10,{bk:.5}],
 /* 見え方 v：0 人 1 ブン 2 コウ 3 碧（hito の景色だけ。時間で動く） */
 ['kobitto',0,'hito',.02,0,0,.86,S?4:1,.46],['kobitto',1,'hito',.04,0,0,.86,S?4:1,.46],
 ['hachi',.02,'hito',.05,0,0,.86,S?4:1,.40],['hachi',1,'hito',.10,0,0,.86,S?4:1,.40],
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
const HO={kawagoeasa:[.625,.63],hito:[.515,.508],kiri:[.525,.52],umiasa:[.44,.487],asahi:[.525,.52],omiyaasa:[.655,.55],shibuyaasa:[.6,.585],sando:[.525,.52],yoake:[.525,.52],omiya:[.655,.55],kawagoe:[.625,.63],shibuya:[.6,.585],umi:[.44,.487],yose:[.58,.55],oto:[.52,.5],kaikyo:[.5,.5],kan:[.6,.6],tsuchi:[.5,.45],michi:[.55,.62],mori:[.6,.62]};
let ST=0,BE=1,K=[],DA=[],KM=[],FU=[],HE=[],y=scrollY,my=y,M=null,dp=1;
const cv=$('#machi');
const obi=$('#obi'),obx=obi.getContext('2d',{alpha:false});let NG=[],obiO=false;
/* スマホ：こびっとの章は、文の画面 → 触れる画面 */let wk=-1;const h1p=$$('.hito1 p');const wake=()=>{const d=DA.find(d=>d.e.id==='kobitto');if(!SP||!M||!d){if(wk>=0){wk=-1;h1p.forEach(p=>{p.style.opacity='';p.o=1})}return}const u=Math.max(0,(my-d.t)/d.h);if(u===wk)return;wk=u;const A=RM?(u<.38?1:0):1-ss(.27,.38,u),B=RM?1-A:ss(.38,.50,u);h1p.forEach((p,i)=>{p.o=i<2?A:B;p.style.opacity=p.o})};
const hakaru=()=>{W=R.clientWidth;H=cv.clientHeight||innerHeight;SP=W<=840;const g=id=>{const e=document.getElementById(id),t=e.offsetTop,h=e.offsetHeight,vh=$('.ba').offsetHeight;return[t,Math.max(1,h-vh)]};
 K=MI().map(([id,a,p,c,n,gg,e,s,sa,k={}])=>{const[t,h]=g(id);return{at:t+a*h,p,c,n,g:gg,e,s,sa,y:k.y||0,bk:k.bk||0,v:k.v||0,ha:k.ha||0,hk:k.hk||0,b:[.24,.40,.60]}}).sort((a,b)=>a.at-b.at);ST=g('hachi')[0]+1;BE=H*(SP?.42:.38);
 DA=$$('.dan').map(e=>{const[t,h]=g(e.id);return{e,t,h}});
 KM=[];for(const d of DA){if(d.e.id==='hachi')$$('.ha',d.e).forEach((e,i)=>{const fr=ST+BE*i,to=i<3?fr+BE:d.t+d.h+H*.10;KM.push({e,a:(fr+to)/2,fr,to,ha:i+1,i:1,n:5,id:'hachi'})});
  else if(d.e.id!=='towa')KM.push({e:$('.ba',d.e),a:d.t+d.h*.5,r:Math.max(d.h,H*.2),ho:.5+.22*H/Math.max(d.h,H*.2),hk:.16*H/Math.max(d.h,H*.2),i:0,n:1,id:d.e.id})}
 for(let i=0;i<DA.length-1;i++){const a=DA[i].e,b=DA[i+1].e;if(a.nextElementSibling!==b)continue;const X=b.id==='hachi'?ST:DA[i+1].t-H*.34;for(const k of KM){if(k.id===a.id)k.hi=X;if(k.id===b.id&&k.i===0)k.lo=X}}/* 境：前の章の字が消えきってから、次を出す */
 for(const k of KM){const s=k.e.parentElement?.nextElementSibling;if(k.e.matches('.ba')&&s?.matches('.naga'))k.nx=s.offsetTop+(SP?0:24)}
 FU=$$('.sho .mado').map(e=>{const r=e.getBoundingClientRect();return{e,t:r.top+scrollY,h:r.height}});HE=$$('.naga h2>span').map(e=>{const r=e.parentElement.getBoundingClientRect();return{e,t:r.top+scrollY}});
 for(const k of KM)k.tx=k.e.matches('.kae')?[$('.aik',k.e),k.e.lastElementChild]:k.e.matches('.ba')?$$('header,h2,.hito1 p,.hanashi,.tsugi,.jo,#hajime p,.mf',k.e).filter(e=>!e.parentElement.closest('header')||e.matches('.jo')&&k.id==='contact'):[k.e];
 NG=$$('.naga').map(e=>[e.offsetTop,e.offsetTop+e.offsetHeight]);if(M){dp=Math.min(devicePixelRatio||1,SP?2:1.5)*M.sitsu;{const r=$('.hanashi').getBoundingClientRect();kx=r.left+r.width/2-W/2;yk=SP?1:Math.max(1,W/1.6/H);zb=SP?cl(.53/Math.max(.08,$('.hanashi').offsetTop/H-.53)/2.42,.95,1.6):1;/* こびっとは、話しかける所のすぐ上に立つ */const f={offsetTop:$('.fuku').offsetTop-75};zk=SP?cl(.56*W/Math.max(60,f.offsetTop-30-.52*H),1,2.2):1}M.ob=SP?68:92;M.oki(W,H,dp);obi.width=cv.width;obi.height=Math.round((SP?84:112)*dp)}};
/* 街角：近づくと大きくなって開き、通りすぎると手前へ抜ける */
const ld=$$('#towa .ba>*').filter(e=>!e.matches('h1')&&!e.querySelector('h1'));let ldo=1,sawa=0,hi1o=1;const hi1=$('.hito1');const koma=()=>{for(const k of KM)if(k.fr!==undefined){const u=(my-k.fr)/(k.to-k.fr),v=k.ha,g=v>3?1:sawa?0:VT.c===v?(VT.n<0?1:1-ss(0,.22,VT.w)):VT.n===v?ss(.42,.85,VT.w):0;let o=v>3?ss(0,.24,u)*(1-ss(.90,1,u)):1;o*=RM?(u>=0&&u<1?1:0):g;const on=o>.01;k.o=o;k.u=u;if(k.on!==on){k.on=on;k.e.style.visibility=on?'visible':'hidden'}k.e.style.opacity=on?o:0;k.e.style.pointerEvents='none';if(on&&v>0&&v<4){const a=(RM||VT.n<0?1:ss(.70,1,VT.w)).toFixed(2);if(k.a2!==a){k.a2=a;k.e.lastElementChild.style.opacity=a}}/* 見え方の一行のあとに、受けとること */if(on&&v>3)k.e.lastElementChild.style.opacity=nk.toFixed(2)}/* 触れて世界が変わっているあいだは、章の文をしまう */{const v=VT.n>0?1-ss(0,.25,VT.w):VT.c?(VT.n<0?0:ss(.5,1,VT.w)):1;if(v!==hi1o){hi1o=v;hi1.style.opacity=v}}{const o=1-ss(.30,.56,my/H);if(ldo!==o){ldo=o;ld.forEach(e=>{e.style.opacity=o;if(e.matches('.iri'))e.style.visibility=o<.05?'hidden':''})}}for(const k of KM){if(k.fr!==undefined)continue;const u=(my-k.a)/k.r,ho=k.ho||.36,o=ss(ho+(k.hk||.13),ho,Math.abs(u))*(k.i===0&&k.n>1&&u<0?ss(-.75,-.35,u):1)*(k.nx?ss(H*.90,H*1.08,k.nx-my):1)*(k.hi?1-ss(k.hi-H*.25,k.hi,my):1)*(k.lo?ss(k.lo,k.lo+H*.25,my):1),on=o>.01;k.o=o;k.u=u;
  if(k.on!==on){k.on=on;k.e.style.visibility=on?'visible':'hidden';if(!on){k.e.style.opacity=0;k.q=''}}
  if(on){const s=RM||k.id==='contact'?1:1+cl(u,-2,2)*(u<0?.10:SP?0:.07);const q=o.toFixed(3)+s.toFixed(4);if(k.q!==q){k.q=q;k.e.style.opacity=o;k.e.style.transform=s===1?'none':`scale(${s})`;k.e.style.pointerEvents=o>.5?'auto':'none'}}}/* 札の画は、送りにあわせて、上から粒でひらく。ひらききったら、縁は静か */
 if(!RM&&M)for(const f of FU){const p=cl((y+H-f.t-Math.min(f.h,H)*.06)/(H*.32)),i=Math.floor(p*24);if(f.i!==i){f.i=i;f.e.classList.toggle('ake',i<24);if(i<24)f.e.style.setProperty('--k',i/23*100+'%')}}
 if(!RM)for(const h of HE){const p=ss(0,1,(y+H-h.t-H*.04)/(H*.36));if(h.p!==p){h.p=p;h.e.style.transform=p<1?`translateY(${((1-p)*.9).toFixed(3)}em)`:'';h.e.style.opacity=p}}};
/* 字の場所を、粒に知らせる */
const NA=$$('.naga');const jiba=()=>{const X=M.tx,S=M.ts,Y=M.ty;let i=0;S.fill(0);Y.fill(0);const put=(l,t,r,b,s,y=s)=>{if(i<6&&s>.01&&b>0&&t<H){X.set([l,t,r,b],i*4);Y[i]=y;S[i++]=s}};
 put(-99,-90,W+99,SP?8:16,.6,.85);/* 上の帯 */if(moh)put(W-190,H*.2,W+99,H*.8,.8,.95);else if(!SP&&cur>=0){const r=$('span',mo[cur]).getBoundingClientRect();if(r.width)put(r.left-2,r.top-6,r.right+2,r.bottom+6,.7,.40)}
 for(const e of NA){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H)put(-99,r.top+H*.10,W+99,r.bottom-H*.14,1,SP?.80:.62)}
 for(const k of KM)if(k.on)for(const e of k.tx){const r=e.getBoundingClientRect();if(r.width)put(r.left-8,r.top-4,r.right+8,r.bottom+4,k.o*(e.o??1),k.o*(e.o??1)*(k.id==='sengen'?.95:k.id==='contact'?.74:k.id==='hajime'?.8:k.id==='hachi'?.70:1))}};
/* 動画：画面に入る直前に読み、出たら止める */
const doga=(m,on)=>{const v=$('video',m);if(!v)return;if(on&&!RM){if(!v.src){v.src=SP&&v.dataset.vs||v.dataset.v;v.addEventListener('playing',()=>m.classList.add('on'),{once:true})}if(v.paused&&!v._p){v._p=1;v.play().catch(()=>{}).finally(()=>v._p=0)}}else if(!v.paused)v.pause()};
const IO=new IntersectionObserver(L=>L.forEach(e=>{e.target._mi=e.isIntersecting;junban()}),{rootMargin:'60px'});
/* 静かな章では、動く画はいちどに一つ。順ぐりに動き、指やカーソルを置いた所が先（二つ同時だと、画面ぜんたいが毎秒三十コマに落ちた） */
const ND=$$('.naga .mado');let jb=0,jh=null;let ugo=0;const junban=()=>{if(ugo)return;const V=ND.filter(m=>m._mi),c=V.includes(jh)?jh:V[jb%Math.max(1,V.length)];ND.forEach(m=>m!==c&&doga(m,false));if(c)doga(c,true)};setInterval(()=>{if(!document.hidden&&ND.some(m=>m._mi)){jb++;junban()}},6000);
ND.forEach(m=>{const l=m.closest('li');l.addEventListener('pointerenter',()=>{jh=m;junban()});l.addEventListener('pointerleave',()=>{jh=null})});ND.forEach(m=>IO.observe(m));/* 送っている間は動画を休ませ、止まったら続きから。送りをなめらかに保つ */addEventListener('scroll',()=>{if(!ugo)ND.forEach(m=>doga(m,false));clearTimeout(ugo);ugo=setTimeout(()=>{ugo=0;junban()},180)},{passive:true});
/* 見え方の替わり目：送りが境をこえたら（押したら）、すぐ足もとから波が立ち、一秒半で奥まで通る。c いま n つぎ w 進み */
const VT={c:0,n:-1,w:0},VE=[1,1.14,1.14,1.18];let tk=0,nk=0;
const mien=(n,dt)=>{const e=document.getElementById('hachi'),z=e.offsetTop+e.offsetHeight;let g=my<ST?0:my<ST+BE?1:my<ST+BE*2?2:my<ST+BE*3?3:0;if(vT>n){g=vK;sawa=1}else if(!VT.c&&VT.n<0)sawa=0;/* 触れて変わった世界か、送って変わった世界か */
 if(RM||my>z){VT.c=g;VT.n=-1;VT.w=0}else{if(VT.n<0&&g!==VT.c){VT.n=g;VT.w=0}if(VT.n>=0){VT.w+=dt/(g!==VT.n?700:1500);if(VT.w>=1){VT.c=VT.n;VT.n=-1;VT.w=0}}}
 /* 帰りの題：人の目に戻りきってから組み上がる */const k=KM.find(k=>k.ha===4),i=k&&k.u>-.02&&k.u<.92&&!g;tk=RM?(i?1:0):cl(tk+(i&&(VT.n<0||VT.w>.45)?dt/800:-dt/350));nk=RM?tk:cl(nk+(tk>.85&&VT.n<0?dt/1100:-dt/350))};
/* いまの景色 */
const ima=()=>{const L=ima0();for(const o of L){o.zm=(o.zm||1.05)+o.c*.45;o.c*=.45}return L};/* 奥への歩みは、半分を寄りで。物のふちが伸びない */
const ima0=()=>{let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;const a=K[i],b=K[i+1],t=cl((my-a.at)/Math.max(1,b.at-a.at));if(a.p===b.p){const o={p:a.p,b:a.b,s:t<.5?a.s:b.s};for(const k of['c','n','g','e','y','bk','ha','hk'])o[k]=lp(a[k],b[k],t);o.va=a.v;o.vb=b.v;o.wv=a.v===b.v?-1:t;if(a.p==='hito'){o.va=VT.c;o.vb=VT.n<0?VT.c:VT.n;o.wv=VT.n<0?-1:VT.w;o.e*=lp(VE[o.va],VE[o.vb],cl(VT.w));}o.sa=a.s===b.s?lp(a.sa,b.sa,t):t<.5?a.sa*(1-t*2):b.sa*(t*2-1);return[o]}
 const e=t,A={...a,va:a.v,t:cl(e),c:a.c+t*.04},B={...b,va:b.v,t:0,c:b.c-(1-t)*.04};if(e<=0)return[A];if(e>=1)return[B];A.wi=e;B.wb=e;{const ha=HO[a.p][SP?1:0],hb=HO[b.p][SP?1:0];/* 地平をそろえたまま、奥へ進む */A.hy=lp(ha,hb,ss(0,1,e));B.hy=lp(ha,hb,ss(.0,1,e));A.zm=1.05+.14*e*e;B.zm=1.05+.10*(1-e)*(1-e)}return[A,B]};
const yobi=()=>{const n=[];let i=0;while(i<K.length-2&&my>=K[i+1].at)i++;for(let j=Math.max(0,i-1);j<Math.min(K.length,i+7);j++)if(!n.includes(K[j].p))n.push(K[j].p);;if(my>DA[0].t&&my<DA[3].t+DA[3].h+H&&!n.includes('hito'))n.push('hito');return n};
let yo=0;const junbi=()=>{if(yo)return;{const k=Object.keys(M.pl).filter(p=>M.pl[p].ok);if(k.length>8){const Y=yobi();const p=k.find(p=>!Y.includes(p));if(p)M.hanasu(p)}}const n=yobi().find(n=>!M.pl[n]);if(n){yo=1;M.yomu(n,SP,HO[n][SP?1:0]).catch(()=>{delete M.pl[n]}).finally(()=>yo=0)}};
const h1=$('.tobira h1');
let hiO=false,hiM=false,moh=0,vT=0,vK=0,modo=0,ura=0,maeo=0,mae=0,oso=0,t0=performance.now(),osoi=0;
let hk=0,sumi=null;/* 大きさを変えるのは描く前に（描いた後だと、一コマ黒くなる） */const egaku=n=>{if(hk){hk=0;hakaru()}const dt=Math.min(50,n-mae);mae=n;y=scrollY;my=RM||Math.abs(y-my)>H*2.2?y:my+(y-my)*(1-Math.exp(-dt/85));if(Math.abs(y-my)<.3)my=y;koma();wake();if(!M||document.hidden||window.SEKAI?.hiraita&&SEKAI.ima!=='hito'&&SEKAI.nami<0)return;
 M.t=RM?6:(n-t0)/1000;
 mien(n,dt);junbi();const L=ima();if((KM.find(k=>k.id==='kobitto')?.o||0)<.05)vT=0;
 motsu(n,L[0],L.length);jiba();M.hajime();{/* 白い章の境が届いた所から、字を墨に：右の目盛りは画面のまん中、上の帯はいちばん上 */const e=L[1]?(L[0].hk>.5?1-L[1].wb:L[1].hk>.5?L[1].wb:0):+(L[0].hk>.5),h=L[1]&&L[0].hk>.5?e>.12:e>.88,m=e>.5;if(h!==hiO){hiO=h;R.classList.toggle('hi-on',h)}if(m!==hiM){hiM=m;R.classList.toggle('hi-mo',m)}}const w=0;
 if(L[1]&&M.pl[L[1].p]?.ok){const B=L[1];M.keshiki(B.p,{...B,x:hx,w},1);M.keshiki(L[0].p,{...L[0],x:hx,w},0)}else{if(M.pl[L[0].p]?.ok)sumi={...L[0],wi:-9};else if(sumi&&M.pl[sumi.p]?.ok)L[0]={...sumi,wi:-9};/* 届くまでは、前の景色のまま */M.keshiki(L[0].p,{...L[0],x:hx,w},1)}
 bokko(n,L[0],L.length);
const kh=M.KB&&menu.hidden&&hito(L);if(kh&&kh.length)M.kobito(L[0].p,{...L[0],x:hx},kh);
 {const h=obi.height/dp,ng=my>H*.04&&menu.hidden;if(ng!==obiO){obiO=ng;obi.style.opacity=ng?1:0}if(ng)obx.drawImage(cv,0,0,cv.width,obi.height,0,0,obi.width,obi.height);void h}
 if(n-t0>4000&&dt<50){oso=oso*.96+dt*.04;if(oso>21&&n-osoi>1500&&M.sitsu>.66&&ura<2){if(maeo&&oso>maeo*.93)ura++;maeo=oso;/* 細かさを下げても速くならない時は、もとへ戻す */M.sitsu=ura>1?1:M.sitsu*.84;osoi=n;oso=16;hk=1}else if(oso<17.6&&oso>0&&M.sitsu<1&&n-osoi>9000&&modo<2){modo++;M.sitsu=Math.min(1,M.sitsu*1.19);osoi=n;hk=1}}};
/* 冒頭と帰りの題 */
/* 内部モデル（別の部品）とのつなぎ：window.SEKAI.enter(名, 触れた場所) があれば、触れた子の世界へ。無ければ、いまの見え方の切り替えで動く */
const NAE={ブン:'bun',ナエ:'nae',コウ:'kou',メガネ:'megane',ケロ:'kero',ミミ:'mimi',トキ:'toki',碧:'aoi',クン:'kun',フウ:'fuu',キノコ:'kinoko',アカリ:'akari',ゆー:'yuu',アメ:'ame',ノコ:'noko'};
const sekai=(i,x,y)=>{if(!window.SEKAI?.enter)return false;const b=(M?.ta||[]).find(b=>b.k===KO[i].id);return!!SEKAI.enter(NAE[KO[i].na]||KO[i].id,{x:x??b?.x??W/2,y:y??b?.y??H*.7})};
const mt=$('.mt');
let h1o=-1,mto=-1;/* 題は、ふつうの字のまま、しずかに現れて消える */
const bokko=()=>{const q=cl(my/(H*.80)),a=RM?(q>.4?0:1):1-ss(.42,.86,q),b=ss(0,1,tk);if(a!==h1o){h1o=a;h1.style.opacity=a}if(b!==mto){mto=b;mt.style.opacity=b}};
/* 没入のあいだ：応える手ざわり。影の点と、その影を作っている木を組で持つ */
let ito=[],itA=0,hiA=0,imm=null,itN=0;const erabuIto=(q,n)=>{const T=q.ito.t,L=[];let s=7;for(let i=0;i<400&&L.length<3;i++){s=(s*73+41)%9973;const t=T[s%T.length];if(L.every(l=>Math.hypot(l[0]-t[0],(l[1]-t[1])*.8)>.05&&Math.abs(l[5]-t[5])>.06))L.push(t)}L.sort((a,b)=>a[2]-b[2]);ito=L.map((k,i)=>({k,t:n+i*700}))};
const motsu=(n,o,l)=>{const i=l<2&&my>ST-2&&my<ST+BE*3&&menu.hidden;if(imm!==i){imm=i;R.classList.toggle('imm',i)}const q=M.pl.hito;
 o.hi=0;if(i){hiA+=((yubi>n?1:.0)-hiA)*(yubi>n?.09:.02);o.hi=o.va===1||o.vb===1?hiA:0}
 const v3=o.p==='hito'&&(o.va===3&&(o.wv<0?1:1-ss(0,.25,o.wv))||o.vb===3&&o.wv>.8&&ss(.8,1,o.wv)||0);itA=v3;const A=M.it||(M.it=new Float32Array(36));A.fill(0);if(v3>0&&q?.ito){if(!ito.length||n-itN>4000)erabuIto(q,n);itN=n;ito.forEach((l,j)=>{const g=RM?1:cl((n-l.t)/1200),s=ss(0,1,g);if(j<9&&s){A[j*4]=l.k[5];A[j*4+1]=SP?60:26;A[j*4+3]=s*v3;const G=M.kg||(M.kg=new Float32Array(36)),hz=.515;G[j*4]=l.k[0];G[j*4+1]=l.k[1];G[j*4+2]=l.k[5];G[j*4+3]=hz+(1-hz)/l.k[7]}})}
 if(M.fu&&(n-M.fut)/1000>2.4)M.fu=null;if(M.fu)M.fu[2]=(n-M.fut)/1000};
/* 触れた所から：コウは声が出る、碧はいちばん近い影と、その影の木が明るむ。 */
let saigo=0;const fureru=(x,y_,n,osu)=>{if(!M||!menu.hidden)return;const o=ima()[0],q=M.pl.hito;if(o.p!=='hito'||!q?.ok)return;const mo=o.wv<0?o.va:o.wv>.5?o.vb:o.va;if(!imm)return;
 if(mo===2&&(osu||n-(M.fut||0)>1100)){const F=M.waku(q,{...o,x:hx});M.fu=[.5+(x-W/2)/F[0]/F[3],F[2]+(y_-F[1])/F[0],0];M.fut=n}
 if(mo===3&&q.ito&&(osu||n-saigo>170)){let b=null,bd=osu?H*.30:Math.max(46,H*.07);for(const k of q.ito.k){if(k.length<6)continue;const p=M.utsuru('hito',{...o,x:hx},k[0],k[1],k[2]),d=Math.hypot(p[0]-x,(p[1]-y_)*1.5)-(k.length>5?H*.012:0);if(d<bd){bd=d;b=k}}if(b&&!ito.some(l=>l.k===b)){saigo=n;ito.push({k:b,t:n-60});if(ito.length>4)ito.shift()}}};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')fureru(e.clientX,e.clientY,performance.now(),0)},{passive:true});addEventListener('pointerdown',e=>{if(!e.target.closest?.('a,button,nav'))fureru(e.clientX,e.clientY,performance.now(),1)},{passive:true});
/* こびっとの立つ所 */
const hns=$('.hanashi'),yob={};const hito=L=>{const n=performance.now(),A=[],te=k=>(yob[k]||0)>n?1:0;if(!['sando','asahi','hito'].includes(L[0].p))return A;
 const q=my/(H*.66);if(q<.75){const h=ss(.12,.62,q),B=SP?[['aoi',-.25,1.86,.3],['inu',-.13,1.78,.5],['nae',.27,1.92,-.3]]:[['aoi',-.57,1.5,.35],['inu',-.44,1.42,.5],['nae',.60,1.55,-.3],['hachi',.50,1.6,-.4],['toki',.98,1.95,-.45]];for(const[k,x,z,w]of B)A.push({k,x:x*yk*zk,z:z*yk*zk,yaw:w,y:k==='hachi'?.05:0,te:te(k),h:RM?0:h})}
 const d=DA.find(d=>d.e.id==='kobitto'),u=(my-d.t)/d.h;if(u>-.6&&my<ST+H*.2&&L[0].p==='hito'){const c=L[0].c,h=RM?(my<ST&&(!SP||u>.38)?0:1):Math.max(SP?ss(.52,.38,u):ss(.02,-.40,u),ss(ST-H*.16,ST+H*.04,my)),N=KO.length,sf=cl((W/H/yk-.88)/.72,.6,1);{const o=ss(.55,.12,h);hns.style.opacity=o;hns.style.visibility=o<.05?'hidden':''}for(let j=N-1;j>=0;j--){const i=(ki+j)%N,s=kz[i]||(kz[i]={x:0,z:3});let x,z;const kb=SP?zb:1;if(j===0){z=(SP?2.42:1.22)*kb;x=SP?0:-.33}else{const r=(j-1)>>1,g=j&1?1:-1;if(SP){const q=(j-1)%5,w=(j-1)/5|0;z=(2.62+w*.62+(q*7%5)*.05)*kb;x=(q-2)*.092*z+(w&1?.11:-.05)}else{z=1.72+(r%3)*.30+(g>0?.12:0);x=g*(.37+r*.052)*z}}s.x+=(x-s.x)*(RM?1:.09);s.z+=(z-s.z)*(RM?1:.09);A.push({k:KO[i].id,x:s.x*yk,z:c+s.z*yk,yaw:(j?-.35:-.18)*(SP&&!j?0:1),y:(['hachi','koumori','chou'].includes(KO[i].id)?.012:0)+(j===0&&n-kobiHane<700?Math.abs(Math.sin((n-kobiHane)/700*Math.PI*2))*(SP?.010:.022):0),te:j===0&&n-kobiHane<2200?1:0,h})}const f=KO[ki].id==='hachi';hn+=((f?1:0)-hn)*(RM?1:.12);if(hn>.02){const z=SP?2.40*zb:1.20,x0=SP?.135*zb:-.23;A.push({k:vT>n&&vK===1?'hanau':'hana',x:x0*yk,z:c+z*yk,yaw:-.12,te:0,h:Math.max(h,1-hn)})}}
 {const d=DA.find(d=>d.e.id==='contact'),v=(my-d.t)/H;if(v>-.30&&L[0].p==='asahi'){const c=L[0].c,N=KO.length,h=ss(.20,-.02,v);for(let i=N-1;i>=0;i--){const r=i>>1,g=i&1?1:-1,k=KO[i].id,z=SP?1.72+(i>>2)*.5+(i%2)*.12:1.34+r*.30+(g>0?.10:0),x=SP?((i%4)-1.5+((i>>2)&1?.26:-.26))*.108*z:g*(.70+r*.10+(r&1)*.10);A.push({k,x:x*yk,z:c+z*yk,yaw:SP?(i%4-1.5)*-.16:-g*.42,y:['hachi','koumori','chou'].includes(k)?.03:0,te:te(k)||((n/900|0)+i*5)%7<2?1:0,h:RM?0:Math.max(0,Math.min(1,h*1.3-r*.03))})}}}
 return A};const kz={};let hn=0;let kx=120,yk=1,zk=1,zb=1;
let px=-999,py=-999,yubi=0,hx=0,hw=0;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;yubi=performance.now()+(e.pointerType==='mouse'?1400:700)},{passive:true});
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;yubi=performance.now()+900},{passive:true});
document.addEventListener('mouseleave',()=>yubi=0);
/* 目次・道のり */
const men=$('.men'),menu=$('#menu');const hiraku=o=>{menu.hidden=!o;$('.men span').textContent=o?'とじる':'メニュー';men.setAttribute('aria-expanded',o);R.classList.toggle('menu-on',o);R.style.overflow=o?'hidden':'';if(o)$('a',menu).focus({preventScroll:true})};
men.onclick=()=>hiraku(menu.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){hiraku(false);men.focus()}});
const yuku=id=>{const e=document.getElementById(id);if(!e)return;const h=e.classList.contains('naga')||id==='towa'?0:id==='hachi'?ST+H*.12-e.offsetTop:(e.offsetHeight-$('.ba').offsetHeight)*.5;scrollTo(0,e.offsetTop+h);my=scrollY};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('tobu'))return;e.preventDefault();hiraku(false);const id=a.hash.slice(1);yuku(id);history.replaceState(null,'','#'+id)});
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const k=KM.find(k=>k.n>1&&k.e.contains(e.target));if(k&&(k.o||0)<.6)scrollTo(0,k.a)});
window.__K=()=>K;const NAG=new Set($$('.naga').map(e=>'#'+e.id));const mo=$$('.mono a');let cur=-1;const ima2=()=>{let c=0;mo.forEach((a,i)=>{if(document.getElementById(a.hash.slice(1)).offsetTop<=scrollY+H*(NAG.has(a.hash)?.76:.4))c=i});if(c!==cur){cur=c;mo.forEach((a,i)=>i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
addEventListener('scroll',ima2,{passive:true});
/* こびっと */
const KO=JSON.parse($('#ko').textContent),kl=$$('.kobi li'),kan=kl.map(l=>$('.kan',l).textContent);let ki=0,kn=0;
const erabu=i=>{vT=0;ki=(i+KO.length)%KO.length;kn=0;kl.forEach((l,j)=>{l.classList.toggle('on',j===ki);$('.kan',l).textContent=kan[j]})};erabu(0);
$('.mae').onclick=()=>erabu(ki-1);$('.ato').onclick=()=>erabu(ki+1);$('.hana').onclick=()=>{if(sekai(ki))return;const k=KO[ki].koto;const c=$('.kan',kl[ki]);c.textContent=k[kn++%k.length];if(KO[ki].a)c.append(Object.assign(document.createElement('small'),{textContent:KO[ki].a}));const n=kobiHane=performance.now();{const v={hachi:1,koumori:2,aoi:3}[KO[ki].id];if(v){vK=v;vT=n+5600}}};
/* こびっと本人を押しても、話す・手をふる */
const sawaru=e=>M&&menu.hidden&&!e.target.closest?.('a,button,nav,video')?(M.ta||[]).filter(b=>b.k!=='hana'&&b.k!=='hanau'&&Math.abs(e.clientX-b.x)<Math.max(24,b.w)&&Math.abs(e.clientY-b.y+b.h/2)<Math.max(26,b.h/2+6)).sort((a,b)=>Math.hypot(e.clientX-a.x,e.clientY-a.y+a.h/2)-Math.hypot(e.clientX-b.x,e.clientY-b.y+b.h/2))[0]:0;
document.addEventListener('click',e=>{const b=sawaru(e);if(!b)return;const i=KO.findIndex(k=>k.id===b.k),k=KM.find(k=>k.id==='kobitto');if(k.o>.4&&hns.style.visibility!=='hidden'){if(i!==ki)erabu(i);$('.hana').click()}else if(!sekai(i,e.clientX,e.clientY)){yob[b.k]=performance.now()+1800}});
addEventListener('mousemove',e=>{R.style.cursor=sawaru(e)?'pointer':''},{passive:true});$('.mono').addEventListener('mouseenter',()=>moh=1);$('.mono').addEventListener('mouseleave',()=>moh=0);let kobiHane=0;
/* はじまり */
const hajimaru=()=>{hakaru();ima2();if(location.hash)yuku(location.hash.slice(1));let kowa=0;const mawaru=n=>{try{egaku(n)}catch(e){if(!kowa++){console.error(e);M=null;R.classList.remove('gl');R.classList.add('nogl')}}requestAnimationFrame(mawaru)};requestAnimationFrame(mawaru);
 let tw=W,th=H;const yb=matchMedia('(pointer:coarse)').matches;addEventListener('resize',()=>{if(innerWidth!==tw||!yb&&Math.abs(innerHeight-th)>120){const s=SP;tw=innerWidth;th=innerHeight;hakaru();if(s!==SP&&M){location.reload()}}});if(document.fonts)document.fonts.ready.then(()=>hakaru())};
hajimaru();
try{if(new URLSearchParams(location.search).has('nogl'))throw 0;const m=new Machi(cv);m.kizami=SP?4.2:4.2;await new Promise(r=>setTimeout(r));m.owari();const n0=ima()[0].p;await Promise.all([m.yomu(n0,SP,HO[n0][SP?1:0]),document.fonts.load('200 40px M','Hello world!')]);M=m;window.__M=m;m.kobi().catch(e=>console.warn(e));R.classList.add('gl');hakaru();setTimeout(()=>{const f=()=>{if(M?.pl.hito?.ok)M.yomuSo('hito',SP).catch(e=>console.warn(e));else if(M)setTimeout(f,900)};f()},120);setTimeout(()=>import('./fuda.js').then(f=>f.fuda($$('.mado[data-mi]'),RM)).catch(e=>console.warn(e)),900);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();M=null;R.classList.remove('gl');R.classList.add('nogl')})}catch(e){if(e)console.warn(e);R.classList.add('nogl')}
