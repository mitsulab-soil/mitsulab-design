/* 展示室：縦に送ると、館の中を横へ歩く。文字は HTML、空間は gl.js */
(()=>{
const D=document,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],kan=$('#kan'),cv=$('#ba'),mi=$('#michi'),ro=D.documentElement;
const mq=matchMedia('(max-width:760px)'),rd=matchMedia('(prefers-reduced-motion:reduce)');let sp=mq.matches,shizuka=rd.matches;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ss=t=>(t=cl(t),t*t*(3-2*t)),sm5=t=>(t=cl(t),t*t*t*(t*(t*6-15)+10)),rnd=(s=>()=>{s=s*16807%2147483647;return s/2147483647})(20261228);
let K,E,ST=[],HE=[],vw,vh,vH,S0,f,hy,WX,total,cam={x:0,z:8,sx:0},T=0,t0=performance.now(),now=0,ima=-1,tate=0,dirty=1;
const Y0=1.55;
/* ---- 立つ所 */
const HX=()=>sp?[2.4,5.5,8.6,11.9]:[0,0,0,0],HZ=()=>sp?[.6,1.7,.6,.35]:[.9,.9,.9,.9],HH=2.5;
const hw=()=>sp?K.ZB*innerWidth/2.6*HH/(.56*innerHeight):K.ZB*7.4/6.4;/* 本の前に立つ距離（PC は、二つで画面の幅いっぱい） */
const PX={top:[4.7],towa:[4.3],sengen:[3.2,7],kobitto:0,kaihatsu:[4.05,7.35,13.55,19.75,25.95],sakuhin:[2.9,7.95,14.15,20.35,26.55],shippitsu:[3.2,7.15,14.5],kenkyu:[2.95,6.95,13.25],seisaku:[3.15,7.35,13.95],ongaku:[2.95,7.75,13.2],profile:[4.8],workshop:[2.9,6.95],member:[5.5],contact:[4.1]},PZ={top:[8.6],towa:[7.7],kaihatsu:[6.4,5.2],sakuhin:[7.2,6.1],shippitsu:[6.2,7.26],kenkyu:[6.4,5.5],seisaku:[6.5,5.5],ongaku:[7.2,5.5],profile:[6.2],workshop:[6.5,5.5],member:[6],contact:[7.9]};
const basho=(id,j,r)=>{const P=K.P,w=r.w,Z=K.ZB;
 if(sp){if(id==='shippitsu')return j?[HX()[j-1],HZ()[j-1]+hw()]:[1.7,4.9];const x1=.25+P*1.5+(w-.5-P*r.n)/2;if(id==='kaihatsu')return j?[2.7+3.25*(j-1),4.4]:[2.0,4.9];if(id==='sakuhin'&&!j)return[x1-1.95,4.7];if(id==='seisaku'&&!j)return[x1-2.6,4.7];if(!j&&r.n>2&&id!=='profile'&&id!=='kobitto')return[x1-.12,4.7];const o={top:[w/2,4.5],towa:[w/2,4.5],contact:[w/2,4.5]}[id];return o||[.25+P*(j+.5)+(w-.5-P*r.n)/2,3.4]}
 const x=PX[id],z=PZ[id];return[x?x[j]:id==='kobitto'?.3+P*(j+.5):j?w-3.1:2.9,z?z[Math.min(j,z.length-1)]:Z]};
const HY=s=>{const id=s.r.id;if(sp)return id==='shippitsu'?(s.j?.93*vh-Y0*f/(s.z-HZ()[s.j-1]):.60*vh):vh*(id==='sakuhin'&&s.j?.52:id==='sakuhin'||id==='kaihatsu'?.50:id==='top'?.60:s.z>4.6?.66:.62);return vh*(id==='sakuhin'?.40:id==='kaihatsu'?(s.j?.46:.52):id==='shippitsu'?(s.j?.53:.50):id==='top'?.55:.56)};
/* ---- 観客 [部屋, 立つ所, 名, 右へ m, 手前へ m, 歩く幅, 速さ] */
const KB=()=>sp?[['kobitto',0,'mimi_',-.56,.62],['kobitto',0,'nae_',.0,.86],['kobitto',0,'ame_',.56,.66],['top',0,'nae_u',.72,1.25],['top',0,'inu_u',1.02,1.05],['towa',0,'megane_u',.62,.75],['sengen',0,'ame_u',-.1,.9],['sengen',1,'kinoko_u',.8,.8],['kaihatsu',1,'toki_u',.74,1.9],['sakuhin',2,'yuzu_u',.72,.5],['sakuhin',3,'kaeru_u',-.7,.5],['kenkyu',2,'nae_u',.8,.5],['kenkyu',3,'inu_u',-.75,.5],['seisaku',0,'nae_u',.25,1.1],['sakuhin',0,'inu_u',-.45,1.0],['seisaku',2,'ame_u',.62,.95],['ongaku',1,'mimi_u',.8,.5],['workshop',1,'aoi_u',.75,.5],['workshop',2,'ame_u',-.8,.5],['member',0,'megane_u',.45,.75],['member',0,'inu_u',.8,.6],['contact',0,'nae_u',-.12,.45],['contact',0,'inu_u',.2,.6]]
:[['top',0,'nae_u',2.15,1.9],['top',0,'inu_u',2.55,1.7],['top',0,'toki_a',-1.2,.75,1.1,-.16],['towa',0,'megane_u',.62,.7],['sengen',0,'ame_u',-.55,.3],['sengen',1,'aoi_u',-2.6,.3],['kobitto',0,'ame_a',.9,.3,1.3,.24],['kaihatsu',0,'megane_u',-1.1,1.1],['kaihatsu',1,'toki_u',1.6,.5],['kaihatsu',3,'mimi_u',-1.9,.5],['sakuhin',2,'yuzu_u',-2.75,.5],['sakuhin',3,'kaeru_u',.75,.9],['shippitsu',1,'nae_u',.35,1.9],['shippitsu',2,'inu_u',-.05,1.7],['kenkyu',1,'ame_u',.0,.32],['kenkyu',2,'inu_u',.05,.34],['seisaku',0,'nae_u',1.9,1.2],['seisaku',1,'ame_u',-1.12,.7],['seisaku',1,'kaeru_u',1.13,.8],['seisaku',2,'kinoko_u',.1,.75],['ongaku',0,'mimi_u',1.1,.6],['workshop',0,'inu_u',1.6,.5],['workshop',1,'aoi_u',-1.2,.3],['member',0,'megane_u',-.75,.5],['contact',0,'nae_u',1.0,.5],['contact',0,'ame_u',1.45,.7]];
const KG=Object.fromEntries('nae_u ame_u megane_u aoi_u kinoko_u mimi_u toki_u inu_u yuzu_u kaeru_u nae_a ame_a toki_a'.split(' ').map((n,i)=>[n,[[28,32,8,4],[28,29,8,3.6],[28,32,8,4.4],[28,32,8,4.2],[28,32,8,4.6],[28,32,8,3.8],[28,32,8,5],[30,26,8,2.6],[30,26,8,3.4],[28,23,8,3],[28,32,16,.95],[28,29,16,.66],[28,32,16,1]][i]]));for(const n of['nae','mimi','ame','aoi','megane'])KG[n+'_']=[36,32,6,4.2];const EK=n=>`img/ko/${n.replace(/_$/,'')}.webp`;
let NI=[];const RYU=.0126;
/* ---- 組む */
const sr={};
const tateru=()=>{
 K=KAN(sp);f=K.ZB*(sp?innerWidth/2.6:Math.min(innerHeight/4,innerWidth/6.4));ro.classList.toggle('sp',sp);HE=[];ST=[];
 /* PC の代表の部屋は、一枚の壁にぜんぶ */if(!sp){const h=$('.h-profile'),a=$('.pro0',h);if(a&&$('.pro2',h)){const b=$('.pb',a);$$('.pro1 .pb',h).forEach(e=>b.append(...e.children));const w=D.createElement('div');w.className='ry';w.append(...$('.pro2',h).children);a.append(w);$$('.pro1,.pro2',h).forEach(e=>e.remove())}
  /* 同じ形の物は、二つ三つを一度に見わたす */for(const[c,...L]of[['shippitsu',[1,2],[3,4]],['kenkyu',[1,2],[3,4]],['seisaku',[1,2,3],[4,5]],['workshop',[1,2,3]],['member',[0,1]]]){const S=$$('.h-'+c+'>.st');for(const g of L){const a=S[g[0]];if(!a||a.matches('.gumi'))continue;a.classList.add('gumi','g'+g.length);g.slice(1).forEach(i=>{a.append(...S[i].children);S[i].remove()})}}}
 $$('.heya').forEach((el,i)=>{const r=K.R[i];r.el=el;r.i=i;r.st=$$(':scope>.st',el);r.n=r.st.length;HE.push(r);el.dataset.ji=r.ji;const c=r.kabe.map(v=>Math.round(255*Math.pow(v*.92,1/2.2)));el.style.setProperty('--kabe',`rgb(${c})`)});
 HE.forEach(r=>r.st.forEach((el,j)=>{const[x,z]=basho(r.id,j,r);const s={el,r,j,x:r.x0+x,z,k:el.dataset.k,zp:r.id==='shippitsu'&&j?HZ()[sp?j-1:0]:0};s.mo=$$('.saku',el).map(e=>({s,el:e,r,k:e.dataset.k}));ST.push(s)}));
 ST.forEach((s,i)=>{const p=ST[i-1];const ma=s.r.id==='kaihatsu'&&s.j;s.d=p?(p.r===s.r?(Math.abs(p.x-s.x)<1?.66:ma?.62:sp?.70:.74):sp?.78:.84):0;s.ho=ma?(sp?.34:.36):0;if(p)s.d+=p.ho;s.s=p?p.s+s.d:0});total=ST[ST.length-1].s;
 $$('.nin li').forEach(li=>{if(!$('.ma',li)){li.insertAdjacentHTML('afterbegin','<i class="ma"></i><i class="kb"></i>')}$('.kb',li).style.backgroundImage=`url(img/ko/${li.dataset.ko}.webp)`});
 NI.forEach(k=>k.el.remove());NI=KB().map(([id,j,n,dx,z,ha,sp_])=>{const r=HE.find(q=>q.id===id),s=ST.find(q=>q.r===r&&q.j===j),el=D.createElement('i'),g=KG[n];el.className='kob';el.setAttribute('aria-hidden','true');r.el.append(el);return{el,r,x:s.x+dx,z,g,n,ha:ha||0,v:sp_||0,ph:rnd()*9,on:0}});
 $$('.ikari').forEach(e=>e.remove());HE.forEach(r=>{const a=D.createElement('i');a.className='ikari';a.id=r.id;mi.append(a);r.ik=a;r.s0=ST.find(s=>s.r===r).s;r.st0=ST.findIndex(s=>s.r===r)});
 sizu();E&&hikari();
};
let BO;
const sizu=()=>{const w=innerWidth,h=innerHeight,k=vw!==w||!vh||Math.abs(vh-h)>140||!sp;if(!k)return;vw=ro.clientWidth;vh=h;vH=kan.clientHeight||h;
 S0=sp?vw/2.6:Math.min(vh/4,vw/6.4);f=K.ZB*S0;hy=sp?vh*.62:vh*.56;WX=sp?vw:S0*6.4;const Hx=sp?vh:S0*4;
 kan.style.setProperty('--W',WX+'px');kan.style.setProperty('--H',Hx+'px');kan.style.setProperty('--vh',vh+'px');kan.style.setProperty('--S',S0+'px');
 ST.forEach(s=>{s.hy=HY(s);s.S=f/s.z;s.top=(vh-Hx)/2;s.left=(vw-WX)/2;s.el.style.cssText=`left:${s.left}px;top:${s.top}px;transform-origin:50% ${s.hy-s.top}px`;s.el.style.setProperty('--Sm',s.S+'px');s.el.style.setProperty('--fy',s.hy-s.top+Y0*f/(s.z-.42)+'px');s.el.style.setProperty('--ry',RYU*f/(s.z-.42)+'px');s.el.style.setProperty('--hy',s.hy-s.top+'px');if(s.zp){const b=f/(s.z-s.zp);s.el.style.setProperty('--Sb',b+'px');s.el.style.setProperty('--fb',s.hy-s.top+Y0*b+'px')}});
 mi.style.height=total*vh+vH+'px';HE.forEach(r=>r.ik.style.top=r.s0*vh+'px');
 if(E){const p=Math.min(devicePixelRatio||1,sp?1.75:1.5)*shitsu;cv.width=Math.round(vw*p);cv.height=Math.round(vH*p);E.size(cv.width,cv.height)}
 HE.forEach(r=>r.ok=0);dirty=1;kasa();BO&&honn()};
/* となりと字が重なる所だけ、歩く途中で字をうすくする。ほかは、壁に書いた字としていつも見える */
const kasa=()=>{ST.forEach(s=>{let a=1e9,b=-1e9;$$('.fuda,.hashi>*,table,.pb,.ry,.nin li,.uk,.ga,.zu,.hy,.kyu,.fuku,h1,h2,h3,dl,figure,.iri',s.el).forEach(e=>{if(!e.offsetWidth)return;const h=hako(s,e);a=Math.min(a,h[0]);b=Math.max(b,h[2])});s.ex=[a,b]});ST.forEach((s,i)=>{const q=[ST[i-1],ST[i+1]];s.us=q.map((p,k)=>p&&p.r===s.r?Math.max(0,k?s.ex[1]-p.ex[0]:p.ex[1]-s.ex[0]):0)})};
let shitsu=1;
/* 壁の上の箱 → 部屋の寸法 */
const hako=(s,e)=>{let x=0,y=0,q=e;while(q&&q!==s.el){x+=q.offsetLeft;y+=q.offsetTop;q=q.offsetParent}const w=e.offsetWidth,h=e.offsetHeight,S=f/(s.z-s.zp),X=s.x+(s.left+x-vw/2)/S,Y=Y0+(s.hy-(s.top+y+h))/S;return[X,Y,X+w/S,Y+h/S,s.left+x,s.top+y,w,h]};
/* ---- 目の動き */
let ptr={x:.5,y:.5,t:-9e9,d:0},yure=0,yT=0,yp=0;
const mokuhyo=()=>{const s=cl(scrollY/vh,0,total);let i=ST.findIndex(q=>q.s>s);if(i<0)i=ST.length;i=Math.max(0,i-1);const a=ST[i],b=ST[Math.min(i+1,ST.length-1)],t=b===a?0:cl((s-a.s-a.ho)/(b.d-a.ho)),p=a.ho?cl((s-a.s)/a.ho):0;let e=b===a?0:shizuka?(t>.5?1:0):mix(sm5((t-.16)/.68),t,.035);const L=Math.abs(b.x-a.x);return{x:mix(a.x,b.x,e),h:mix(a.hy,b.hy,e),z:mix(a.z,b.z,e)+(shizuka?0:Math.sin(e*Math.PI)*Math.min(sp?.35:.9,L*.1)),i:t>.5?i+1:i,s,t,p:t>.5?0:p}};
let me=null;
const ugoku=(dt)=>{const m=mokuhyo();if(!me||shizuka||Math.abs(m.x-me.x)>28){me={x:m.x,z:m.z,h:m.h}}else{const k=1-Math.exp(-dt*9.5);me.x+=(m.x-me.x)*k;me.z+=(m.z-me.z)*k;me.h+=(m.h-me.h)*k}hy=me.h;
 /* 冒頭だけ、立つ所そのものが、ゆっくり行き来する */
 const h=ST[0],w=cl(1.1-Math.abs(m.s-h.s)*1.6);let y=0;if(HO&&w>0){const act=now-ptr.t<.4&&!sp||ptr.d;if(shizuka);else if(act){yT=ptr.x>.64?1:ptr.x<.52?0:yT;HO.q=0;if(yT)HO.d=1}else if(HO.q){const c=now-HO.q;yT=c<3.6?1:0;if(c>1.8)HO.d=1;if(c>3.6)HO.q=0}else if(!HO.d){if(now-HO.t>2.3&&now-ptr.t>.8&&w>.9)HO.q=now}else if(now-ptr.t>(sp?2.4:9))yT=0;yp+=cl(yT-yp,-dt/1.2,dt/1.2);yure=sm5(yp);y=yure*w}
 cam.x=me.x+(HO?HO.b*y:0);cam.sx=HO?HO.D0*y:0;if(!sp&&HO)h.el.style.setProperty('--kp',(-y*(HO.D0-HO.b*h.S)).toFixed(1)+'px');if(sp&&HO)h.el.style.setProperty('--ky',(-y*.58*(HO.D0-HO.b*h.S)).toFixed(1)+'px');cam.z=me.z;tate=m.s;if(sp&&HO){/* 色の帯は、壁の中に収める：狭くなったぶん、帯もつまる */const q=$('.iri'),I=HO.I||(q.style.removeProperty('--iw'),HO.I={w:q.offsetWidth,n:$$('.iri i').reduce((a,e)=>a+(+getComputedStyle(e).getPropertyValue('--n')||1),0)}),a=Math.max(8,X(HE[0].x0)+7),W=Math.min(I.w,vw-10-a),c=Math.max(vw/2,a+W/2);q.style.setProperty('--iw',(9-(I.w-W)/I.n).toFixed(2)+'px');q.style.setProperty('--kx',(c-vw/2-y*(HO.D0-HO.b*h.S)).toFixed(1)+'px')}return m};
const X=(x,z=0)=>vw/2+cam.sx+(x-cam.x)*f/(cam.z-z),Yp=(y,z=0)=>hy-(y-Y0)*f/(cam.z-z);
/* ---- HTML をのせる */
const noseru=m=>{const D1=K.D1,kz=cam.z/(cam.z-D1);let nu=0;
 for(const r of HE){let l=r.i?(cam.x<r.x0?cam.x+(r.x0-cam.x)*kz:r.x0):r.x0,q=cam.x>r.x1?cam.x+(r.x1-cam.x)*kz:r.x1;const a=Math.max(0,X(l)),b=Math.min(vw,X(q)),on=b-a>1;if(on){nu++;r.el.style.clipPath=a<=0&&b>=vw?'':`inset(-1px ${Math.max(0,vw-b).toFixed(1)}px -1px ${a.toFixed(1)}px)`}if(on!==r.on){r.on=on;r.el.classList.toggle('on',on)}r.a=a;r.b=b}
 ST.forEach((s,i)=>{if(!s.r.on)return;const k=(f/(cam.z-s.zp))/(f/(s.z-s.zp)),x=X(s.x,s.zp)-vw/2,d=m.s>s.s?Math.max(0,m.s-s.s-s.ho):s.s-m.s;s.el.style.transform=`translate3d(${x.toFixed(2)}px,${(hy-s.hy).toFixed(2)}px,0) scale(${k.toFixed(4)})`;const g=m.s>s.s?1:0,o=s.us[g]>.03?cl(1-(d/((g?ST[i+1]?.d-s.ho:s.d-(ST[i-1]?.ho||0))||1)-.36)/.10):1;if(s.r.id==='kobitto')s.el.style.setProperty('--kx',((s.x-cam.x)*f*(1/(cam.z-.42)-1/cam.z)/k).toFixed(1)+'px');const q=o.toFixed(2);if(q!==s.o){s.o=q;s.el.style.setProperty('--o',q)}});
 for(const k of NI){if(!k.r.on){continue}if(!k.on){k.on=1}const[w,h,N,TT]=k.g,s=RYU*f/(cam.z-k.z);let x=k.x;if(k.v&&!shizuka){const p=(T*Math.abs(k.v)+k.ph)%(k.ha*2);x+=(p-k.ha)*Math.sign(k.v)}const W=w*s,H=h*s,c=shizuka?0:Math.floor((T/TT+k.ph)*N%N);
  k.sx=x;k.el.style.cssText=`width:${W.toFixed(1)}px;height:${H.toFixed(1)}px;background-image:url(${EK(k.n)});background-size:${N*100}% 100%;background-position:${(c/(N-1)*100).toFixed(3)}% 0;transform:translate3d(${(X(x,k.z)-W/2).toFixed(1)}px,${(Yp(0,k.z)-H+s).toFixed(1)}px,0);opacity:${k.v?cl(4*(1-Math.abs((((T*Math.abs(k.v)+k.ph)%(k.ha*2))-k.ha)/k.ha))):1}`}
 if(m.i!==ima){ima=m.i;tsuku()}
 /* 上の帯の字の色は、その後ろの部屋に合わせる */
 const cc=x=>{for(const r of HE)if(r.on&&x>=r.a-2&&x<=r.b+2)return ji(r);return ji(ST[ima].r)};let c0=1e9,c1=-1e9;HE.forEach((r,i)=>{if(!r.on||!ji(r))return;const e=X(r.x0,D1),g=X(r.x1+K.T*2,D1);if(!sp&&r.id==='member'&&g<240)return;/* 天井の低い部屋の上は、次の部屋の壁 */c0=Math.min(c0,i?e:0);c1=Math.max(c1,HE[i+1]?g:vw)});/* 柱の面は、左の部屋の色 */const cp=c1>c0?`inset(0 ${Math.max(0,vw-c1).toFixed(1)}px 0 ${Math.max(0,c0).toFixed(1)}px)`:'inset(0 0 0 100%)';if(cp!==UE.c){UE.c=cp;UE.style.clipPath=cp}$('.an').dataset.l=cc(30)};
const UE=(()=>{const a=$('.ue'),b=a.cloneNode(true);a.dataset.l=a.dataset.r=0;b.dataset.l=b.dataset.r=1;b.className='ue ue2';b.setAttribute('aria-hidden','true');b.inert=true;a.after(b);return b})();
const ji=r=>r.id==='sengen'&&SEN&&SEN.g.E?1:r.ji;
const tsuku=()=>{ST.forEach((s,i)=>{const on=i===ima;s.el.classList.toggle('ima',on);const near=Math.abs(i-ima)<=1;$$('video',s.el).forEach(v=>{if(near&&!v.src){v.src=sp&&v.dataset.vs||v.dataset.v;v.preload='auto'}if(on&&!shizuka){v.play().then(()=>v.classList.add('ugoku')).catch(()=>{})}else v.pause()});if(near||s.r===ST[ima].r)$$('img[loading=lazy]',s.el).forEach(e=>e.loading='eager')});
 const id=ST[ima].r.id;$$('.zumen li').forEach(l=>l.classList.toggle('koko',l.dataset.r===id));D.querySelector('meta[name=theme-color]').content=getComputedStyle(ST[ima].r.el).getPropertyValue('--kabe');T0k=now};
let T0k=0;
/* ==== 空間 ==== */
const hikari=()=>{const i=new Image;i.src=`img/hikari_${sp?'sp':'pc'}.webp`;i.decode().then(()=>{K.HT=i.naturalHeight;if(i.naturalWidth!==Math.ceil(K.L*K.dn))console.warn('光の画と部屋の寸法が合わない（_dev/yaku.py）');E.lm.ire(i,0);const g=E.g;hikaru_=1;dirty=1;hajimeru()}).catch(()=>{});sakuhin()};
let hikaru_=0,HO=null,SEN,TANA,GEN,IT={};
/* 冒頭の字：二つの場所から見た二つの字を、同じかけらで作る */
const moji=(L,fs,yy,w,h,c)=>{const q=D.createElement('canvas');q.width=Math.ceil(w/c);q.height=Math.ceil(h/CH);const x=q.getContext('2d',{willReadFrequently:true});x.scale(1/c,1/CH);x.textBaseline='alphabetic';L(x);const d=x.getImageData(0,0,q.width,q.height).data,o=[];for(let j=0;j<q.height;j++){const r=[];for(let i=0;i<q.width;i++)if(d[(j*q.width+i)*4+3]>120)r.push(i);o.push(r)}return o};
const CH=1.5;
const kumu=()=>{const s=ST[0],h1=$('h1',s.el),L=$$('span',h1),cs=getComputedStyle(h1),fs=parseFloat(cs.fontSize),ls=parseFloat(cs.letterSpacing)||0;const c=Math.max(sp?3.4:4.6,fs/30),ch=sp?1.5:1.5,cz=s.z,b=sp?.78:.95,bf=b*f;
 const y0=s.hy-(sp?vh*.5:S0*2.5),Hh=sp?vh*.62:S0*3;const R=L.map(e=>{const o=hako(s,e);return[o[4],o[5]-y0,o[6],o[7]]});
 const ba=(x,e)=>{x.font=`${cs.fontWeight} ${fs}px ${cs.fontFamily}`;try{x.letterSpacing=cs.letterSpacing}catch(_){}return x.measureText('Hx')};
 const M1=moji(x=>{ba(x);x.fillStyle='#000';R.forEach((r,i)=>{const m=x.measureText('H'),asc=m.fontBoundingBoxAscent,de=m.fontBoundingBoxDescent;const base=r[1]+(r[3]-(asc+de))/2+asc;x.fillText(L[i].textContent,r[0],base)})},fs,0,vw,Hh,c);
 /* もう一方の字：行の高さをそろえる */
 const rows=[];let a=-1;M1.forEach((r,j)=>{if(r.length&&a<0)a=j;if(!r.length&&a>=0){rows.push([a,j]);a=-1}});const G=sp?[rows[0],rows[1]]:[[rows[0][0],rows[rows.length-1][1]]],tx=sp?[['環'],['世','界']]:[['環','世','界']],x0=R[0][0],x1=Math.max(...R.map(r=>r[0]+r[2]));
 const M2=moji(x=>{x.fillStyle='#000';G.forEach((g,i)=>{const H=(g[1]-g[0])*CH,F=H/.90;x.font=`${cs.fontWeight} ${F}px ${cs.fontFamily}`;const m=x.measureText('環');const as=m.actualBoundingBoxAscent,de=m.actualBoundingBoxDescent,k=H/(as+de);x.font=`${cs.fontWeight} ${F*k}px ${cs.fontFamily}`;const W=F*k,n=tx[i].length,wd=x1-x0;tx[i].forEach((t,j)=>{const cx=n===1?vw/2:sp?vw/2+(j-.5)*W*1.12:x0+wd*(.135+.365*j);x.fillText(t,cx-W/2,g[0]*CH+as*k)})})},fs,0,vw,Hh,c);
 const wn=sp?1.35:1.75,wf=sp?4.05:7.35,dmx=bf/wn,dmn=bf/wf,D0=sp?(dmx+dmn)*.5:(dmx+dmn)*.42,lo=(dmn-D0)/c,hi=(dmx-D0)/c;
 let kz=[],ok=[];const out=[];
 M1.forEach((r1,j)=>{const r2=M2[j]||[],s1=new Set(r1),s2=new Set(r2),c1=new Set,c2=new Set,n=[];for(const p of kz){if(s1.has(p.a)&&s2.has(p.b)){p.n++;c1.add(p.a);c2.add(p.b);n.push(p)}else out.push(p)}
  const add=(a,b)=>{n.push({a,b,j,n:1});c1.add(a);c2.add(b)};const pick=(v,x,s,c_)=>{/* 届く所から一つ。まだ覆っていない所を先に */const q=x.filter(u=>{const d=s*(v-u);return d>lo&&d<hi});if(!q.length)return null;const w=q.filter(u=>!c_.has(u));const z=w.length?w:q;/* 隣どうしは、なるべく同じ奥ゆきに */return z[Math.floor(rnd()*z.length)]};
  const k1=r1.filter(a=>!c1.has(a));for(const a_ of k1){const b_=(()=>{let v=pick(a_,r2,1,c2);for(let q=1;q<=(sp?12:6)&&v===null;q++)v=pick(a_,M2[j-q]||[],1,c2)??pick(a_,M2[j+q]||[],1,c2);return v})();if(b_===null){add(a_,a_-(rnd()*.5+.2)*(hi)*.5);c2.delete(b_)}else add(a_,b_)}
  for(const b_ of r2)if(!c2.has(b_)){const a_=pick(b_,r1,-1,c1);if(a_!==null)add(a_,b_)}kz=n});out.push(...kz);
 const I=new Float32Array(out.length*10),fl=[];const xA=s.x;out.sort((a,b)=>a.a-b.a);out.forEach((p,i)=>{const u=p.a*c+c/2,w=bf/(D0+(p.a-p.b)*c),px=xA+(u-vw/2)*w/f,yt=y0+p.j*CH,py=Y0+(s.hy-(yt+p.n*CH/2))*w/f,sx=c*.80*w/f,sy=(p.n*CH+.4)*w/f,z=cz-w,g=.018+rnd()*.03;I.set([px,py,z,sx,sy,sx,g,g,g*1.08,0],i*10);const A=sx*sy;fl.push(px,0,z,.09+sx*2,.09+sx*2,Math.min(.22,sy*.15),0)});
 HO=HO||{t:now};HO.b=b;HO.D0=D0;HO.m=HO.m||E.inst(E.kubo);HO.m.set(I);HO.s=HO.s||E.flat([3,4],7);HO.s.set(new Float32Array(fl));HO.n=out.length;s.el.classList.add('rittai');HO.t=now};
/* ひとつの立体、三つの影 */
const TW={y:0,p:0,yT:0,k:0};
const katamuki=(y,p)=>{const a=Math.cos(y),b=Math.sin(y),c=Math.cos(p),d=Math.sin(p);/* 世界→立体（列ごと） */return[a,d*b,-c*b, 0,c,d, b,-d*a,c*a]};
/* 四つの道具の玉 */
const tama_=()=>{const s=ST.find(q=>q.r.id==='sengen'&&q.j===1),L=[],yy=sp?(()=>{const t=s.top+$('.hashi',s.el).offsetTop-34,u=62;return[Y0+(s.hy-(t+u)/2)/s.S,(t-u)/2/s.S]})():0,q=sp?{x:s.x,y:yy[0]-.04,r:Math.min(.62,yy[1]*.86),w:1.05,h:yy[1]*.92}:{x:s.x-1.75,y:2.25,r:.86,w:1.55,h:1.4};const cz=s.z,put=(x,y,z,o)=>{const w=(cz-z)/cz;L.push({x:s.x+(x-s.x)*w,y:Y0+(y-Y0)*w,z,ky:y,...o})};
 const nn=30;for(let i=0;i<nn;i++){const a=i/nn*6.28318+.314,r=q.r*(.60+.40*Math.abs(Math.cos(a*2.5)));put(q.x+Math.sin(a)*r,q.y+.1+Math.cos(a)*r,.35+rnd()*(sp?1.1:2),{h:1,o:i})}
 for(let i=0;i<7;i++)put(q.x+Math.sin(i/7*6.283)*q.r*.17,q.y+.1+Math.cos(i/7*6.283)*q.r*.17,.35+rnd()*(sp?1:1.8),{h:2,o:i});
 for(let i=0;i<60;i++){let x,y,g=0;do{x=q.x+(rnd()*2-1)*q.w;y=q.y+(rnd()*2-1)*q.h;g++}while(g<30&&L.some(l=>{const w=cz/(cz-l.z);return Math.hypot(s.x+(l.x-s.x)*w-x,Y0+(l.y-Y0)*w-y)<(sp?.085:.13)}));put(x,y,.3+rnd()*(sp?1.3:2.3),{h:0,o:i})}
 if(sp){const a=ST.find(q=>q.r.id==='sengen');L.push({x:a.x+.70,y:1.45,z:.9,h:0,o:0,R:.23})}
 const iro=[[.02,.03,.36],[.55,.02,.03],[.01,.16,.10],[.75,.74,.70],[.20,.02,.26]];L.forEach((l,i)=>{l.c=iro[Math.floor(rnd()*5)];l.r=l.R||(sp?.026:.042)*(.8+rnd()*.5);l.f=rnd()*6.28});SEN={L,s,w:{P:0,M:0,R:0,E:0},g:{P:0,M:0,R:0,E:0},b:E.inst(E.tama),l:E.flat([3,3,4,1],11),k:E.flat([3,4],7),te:-99};
 SEN.d=new Float32Array(L.length*10);SEN.kd=new Float32Array(L.length*7)};
/* 部屋いっぱいに立つ帯：奥ゆきはばらばら。前に立つと、一枚の道になる */
const MACHI=['omiya','kawagoe','shibuya','kochojima'],G='/mitsulab/img/',YB=()=>vh*(sp?.555:.665);
const tana=()=>{const n=sp?15:40;TANA={n,M:MACHI.map((k,i)=>{const s=ST.find(q=>q.k===k),nm=3;return{k,s,nm,m:-1,L:[...Array(n)].map((_,j)=>({w:sp?1.95+((j*7+i*3)%5)*.34:2.35+((j*7+i*3)%9)*.27,a:1.1,v:0,k:0,f:[(j+i)%2,(j+i+1)%2],q:[]}))}}),te:-9,h:-1,lk:-1};TANA.M.forEach(t=>t.op=1)};
const machiGa=k=>E.ga(`${G}ba_${k}_${sp?'sp':'pc'}.webp`);
/* 弦 */
const genn=()=>{const r=HE.find(q=>q.id==='ongaku'),n=sp?16:14;const yk=(x,z)=>ST.some(s=>s.r===r&&$$('.ga',s.el).some(e=>{/* 画の前は、はしの方だけ */const h=hako(s,e),w=(s.z-z)/s.z,k=sp?0:(h[2]-h[0])*.24,a=s.x+(h[0]+k-s.x)*w,b=s.x+(h[2]-k-s.x)*w;return x>a-.06&&x<b+.06}));const cams=[];ST.forEach((a,i)=>{const b=ST[i+1];if(b&&(a.r===r||b.r===r))for(let e=0;e<=1;e+=.1)cams.push([mix(a.x,b.x,e),mix(a.z,b.z,e)])});const ji_=ST.filter(s=>s.r===r).flatMap(s=>$$('.fuda,.hashi>*',s.el).map(e=>hako(s,e))),kaka=(x,z)=>ji_.some(h=>cams.some(([c,d])=>{const w=(d-z)/d,m=sp?.07:.13;return x>c+(h[0]-c)*w-m&&x<c+(h[2]-c)*w+m}));GEN={r,L:[...Array(n)].map((_,i)=>({x:r.x0+.5+(r.w-1)*(i+.5)/n+(rnd()-.5)*.3,z:.55+rnd()*(sp?.7:1.5),a:0,y:.5,t:99,ft:15-i%5*1.7,f:.0035+(i%5)*.0011,iro:i%5<3?[.80,.66,.44]:[.62,.60,.58],n:i})),te:0};{const u=[];for(let i=0;i<1600&&u.length<n;i++){const x=r.x0+(sp?.15:.4)+(r.w-(sp?.3:.8))*rnd(),z=sp?.10+rnd()*.35:.30+rnd()*.9;if(!yk(x,z)&&!kaka(x,z)&&u.every(q=>Math.abs(q[0]-x)>(sp?.10:.42)))u.push([x,z])}u.sort((a,b)=>a[0]-b[0]);GEN.L=GEN.L.slice(0,u.length);GEN.L.forEach((l,i)=>{l.x=u[i][0];l.z=u[i][1]})}};
const sakuhin=()=>{tama_();tana();genn();honn()};
/* 作品の画：動画が動いていれば動画、まだなら静止画 */
/* 頁の上に動画をじかに置くと、画面ぜんたいが 1 秒 30 こまに落ちる。隠した動画から、板へ写す。一こまに写すのは二枚まで */
let utsu=0;
const eizo=(s)=>{const ga=s.ga||(s.ga=$('.ga',s.el));if(!ga)return E.kuro;const v=$('video',ga);if(v&&v.readyState>=2&&!v.paused||s.vt&&v&&v.readyState>=2){s.vt=s.vt||E.tx();if(!s.vt.ok||utsu<2&&Math.abs(v.currentTime-(s.ct??-9))>.03){utsu++;s.ct=v.currentTime;s.vt.ire(v)}return s.vt}const i=$('img',ga);if(i&&i.complete&&i.naturalWidth){if(!s.it){s.it=E.tx();s.it.ire(i)}return s.it}return E.kuro};
const cover=(t,w,h,py=.5)=>{/* 切りぬき：画の uv（下が 0） */const a=t.w/t.h,b=w/h;if(a>b){const k=b/a;return[.5-k/2,0,.5+k/2,1]}const k=a/b,o=(1-k)*(1-py);return[0,o,1,o+k]};
const hakaru=s=>{if(s.r.ok!==1){s.r.ok=1;s.r.st.forEach((e,j)=>{const q=ST.find(z=>z.r===s.r&&z.j===j);q.mo.forEach(o=>{const g=$('.ga',o.el);o.bx=g?hako(q,g):null});if(s.r.id==='kobitto')q.ma=$$('.ma',e).map(m=>hako(q,m))})}};
const MO=r=>ST.filter(s=>s.r===r).flatMap(s=>s.mo);
const egaku=(m)=>{const c=[cam.x,Y0,cam.z,f],s=[vw,vH,hy,cam.sx];E.hajime(c,s);const st=ST[m.i];
 const oi=HE.map(r=>r.on),mn=oi.indexOf(true)-1,mx=oi.lastIndexOf(true)+1;for(const r of HE){if(r.i<mn||r.i>mx)continue;const J={T};const q0=ST.find(s=>s.r===r);hakaru(q0);const cur=ST[m.i].r===r?ST[m.i]:Math.abs(m.i-ST.indexOf(q0))<Math.abs(m.i-ST.indexOf(q0)-r.n+1)?q0:ST[ST.indexOf(q0)+r.n-1];
  const id=r.id;
  if(id==='towa'){const z=sp?.95:1.75;TW.so=[q0.x+(sp?0:1.62),sp?3.55:2.42,z,sp?.34:.5];TW.sm=katamuki(TW.y,TW.p);J.so=TW.so;J.sm=TW.sm}
  if(id==='profile'){J.so=[(sp?1.9:3.0)+Math.sin(T*.021)*(sp?.2:.5),sp?1.75:2.55,0,1]}
  if(id==='sengen')J.yo=SEN.w.E;
  if(id==='kobitto'){const a=ST.filter(s=>s.r===r&&s.ma).flatMap(s=>s.ma.map(b=>[(b[0]+b[2])/2,(b[1]+b[3])/2,(b[2]-b[0])/2,(b[3]-b[1])/2]));const nr=a.map((b,i)=>[Math.abs(b[0]-cam.x),b,i]).sort((p,q)=>p[0]-q[0]).slice(0,16).sort((p,q)=>p[2]-q[2]);J.ma=nr.flatMap(b=>b[1]);const w=sp?2.6:21;J.mp=sp?[.10,.3,1.9,1.19]:[.30,6,w,w/1.6];J.mc=sp?[0,0]:[(r.x0+r.x1)/2+2.6,4.0];if(sp)J.mp[2]=-1.9;J.mt=['asa','hare','yuu'].map(n=>E.ga(`${G}${n}_pc_1440.webp`));J.ok=E.ga(`${G}oku/yuu_pc.webp`);J.mv=[0,KV.h,2,KV.k]}
  if(id==='contact'){const d=r.mado;J.ma=[r.x0+d[0]+d[1]/2,d[2]+d[3]/2-.02,d[1]/2,d[3]/2+.02];const w=sp?6.2:15;J.mp=[.34,sp?3.2:7,w,sp?w*2:w/1.6];J.mc=[r.x0+d[0]+d[1]/2+(sp?0:.25),sp?2.1:3.1];J.mt=[E.ga(`${G}hare_${sp?'sp_600':'pc_1440'}.webp`)]}
  if(id==='workshop'){const L=MO(r).filter(o=>o.bx);J.ma=L.flatMap(s=>{const b=s.bx;return[(b[0]+b[2])/2,(b[1]+b[3])/2,(b[2]-b[0])/2,(b[3]-b[1])/2]});J.mk=1;J.mp=[sp?.42:.36,.6,-1.06,0];J.mc=[.05,.0];/* こびっとが、窓の中に全身で入る切りとり方 */J.mt=L.map(s=>eizo(s))}
  if(id==='sakuhin'||id==='ongaku'){const o=MO(r).filter(o=>o.bx).sort((a,b)=>Math.abs((a.bx[0]+a.bx[2])/2-cam.x)-Math.abs((b.bx[0]+b.bx[2])/2-cam.x)).slice(0,2);if(o.length){J.at=o.map(eizo);J.ar=o.flatMap(q=>q.bx.slice(0,4));J.au=o.flatMap((q,i)=>cover(J.at[i],q.bx[2]-q.bx[0],q.bx[3]-q.bx[1],.3));if(o.length<2){J.ar.push(0,0,1,1);J.au.push(0,0,1,1)}J.aw=id==='ongaku'?[J.at[0].ok,o[1]&&J.at[1].ok||0,.9]:[0,0,.55]}}
  if(id==='kaihatsu'){const q=ST[m.i].r===r&&ST[m.i].k?ST[m.i]:ST.find(s=>s.r===r&&s.k),t=machiGa(q.k),w=sp?1.3:2.7,b=[q.x-w,sp?1.3:1.2,q.x+w,sp?4:3.6];J.at=[t,t];J.ar=[...b,0,0,1,1];J.au=[...cover(t,b[2]-b[0],b[3]-b[1]),0,0,1,1];J.aw=[t.ok?.32:0,0,t.ok?1.3:0]}
  if(id==='sakuhin')J.dr=DR.flat();
  E.heya(r.i,J);
  if(id==='top'&&HO){E.simi(HO.s);chou();E.mono(HO.m)}
  if(id==='sakuhin')maku(r);
  if(id==='towa')E.rittai(TW.so,TW.sm,[.015,.045,.42]);
  if(id==='sengen')tamaE();
  if(id==='kaihatsu')tanaE(m);
  if(id==='seisaku')tsukueE(r,m);
  if(id==='shippitsu')honE();
  if(id==='ongaku'){sudare(r);E.gen(GEN.L,T)}
  kage(r)}
};
const DR=[[0,0,-99,0],[0,0,-99,0],[0,0,-99,0]];let dri=0;const shizuku=(x,z,a=1)=>{DR[dri++%3]=[x,z,T,a]};
let KA;const kage=r=>{KA=KA||E.flat([3,4],7);const L=[];for(const k of NI)if(k.r===r&&k.sx!==undefined)L.push(k.sx,0,k.z-.02,.17,.10,.62,0);if(r.id==='kobitto'&&!sp)for(const s of ST)if(s.r===r&&s.ma)for(const b of s.ma)L.push(s.x+((b[0]+b[2])/2-s.x)*(s.z-.42)/s.z,0,.40,.16,.1,.6,0);if(L.length){KA.set(new Float32Array(L));E.simi(KA)}};
const tamaE=()=>{const S=SEN,d=S.d,k=S.kd,w=S.w,L=S.L,P=[];L.forEach((l,i)=>{const s=.012+.05*w.R,y=l.y+Math.sin(T*.8+l.f)*s*(l.h?1:.5),r=l.r*(l.h===1?1+w.M*.75:l.h===2?1+w.M*1.15:1-w.M*.68),g=l.h===2&&w.M>0?1:0;const c0=[.74,.73,.69],c=c0.map((v,j)=>mix(v,l.c[j],w.P));l.py=y;d.set([l.x,y,l.z,r,r,r,...c,w.E*(l.h===2?.9:l.h?.35:.05)],i*10);const q=l.z*(sp?.07:.24);k.set([l.x-l.z*(sp?.22:.16),(sp&&l.ky?l.ky+y-l.y:y)-q,0,r*1.25+l.z*.03,r*1.25+l.z*.03,.42*(1-w.E*.6)*Math.min(1,r/(.02+l.z*.02)),1],i*7);P.push(l.x,y+r,l.z,l.x,K.R[2].h,l.z,.18,.10,.0,.26*(1-w.E*.5),1)});
 if(w.R>.01){const A=L.filter(l=>l.h===1),B=L.filter(l=>l.h===2),n=A.length,c=mix(.04,.95,w.E),q=(a,b,t)=>{const e=cl(w.R*1.6-t*.6);if(e<=0)return;P.push(a.x,a.py,a.z,mix(a.x,b.x,e),mix(a.py,b.py,e),mix(a.z,b.z,e),c,c*.9,c*.8,.9,1.6)};A.forEach((a,i)=>{q(a,A[(i+1)%n],i/n);if(i%3===0)q(a,B[Math.floor(i/n*7)],i/n)});B.forEach((b,i)=>q(b,B[(i+1)%7],i/7));L.filter(l=>!l.h).forEach((l,i)=>{let b=null,m=9;for(const a of L){if(a===l)continue;const e=Math.hypot(a.x-l.x,a.py-l.py,(a.z-l.z)*.6);if(e<m){m=e;b=a}}if(b)q(l,b,i/60)})}
 S.k.set(k);E.simi(S.k);S.b.set(d,1);E.mono(S.b,w.E,1);S.l.set(new Float32Array(P));E.sen(S.l)};
const tanaE=m=>{const n=TANA.n,yb=YB();for(const t of TANA.M){const s=t.s,dx=Math.abs(cam.x-s.x);if(dx>(sp?5.2:10.5))continue;const z=E.ga(`${G}oku/${t.k}_${sp?'sp':'pc'}.webp`),hy0=s.hy,ne=cl(1.5-dx*(sp?.55:.27)),w0=sp?2.6:3.4;
 for(let j=0;j<n;j++){const l=t.L[j],w=mix(w0,l.w,t.op),Z=s.z-w,cx=s.x+((j+.5)/n-.5)*vw*1.03*w/f,W=vw*1.03/n*w/f*(1.004-.02*t.op),k=Math.round(l.a/Math.PI),a=l.a-k*Math.PI,c=Math.cos(a),q=Math.sin(a),F=l.f[k&1],g=machiGa(t.k),y0=Y0+(hy0-yb)*w/f,y1=Y0+(hy0+6)*w/f,u=g.ok?cover(g,vw,yb+6,sp?.62:t.k==='kawagoe'?.5:.42):[0,0,1,1];
  E.ita([cx-c*W/2,y0,Z+q*W/2],[c*W,0,-q*W],[0,y1-y0,0],[mix(u[0],u[2],j/n),u[1],mix(u[0],u[2],(j+1)/n),u[3]],g.ok?g:null,{uk:F,z,T,ku:1,hi:(.36+.64*Math.pow(c,1.4))*mix(.86,1,ne)*(g.ok?1:.1)})}}};
const mawasu=(l,F,d=0)=>{if(shizuka){l.q=[];l.f[l.k&1]=F}else l.q.push([F,T+d])};
const tanaU=(dt,m)=>{const st=ST[m.i];if(!HE.some(r=>r.id==='kaihatsu'&&r.on))return;const D_=TANA;
 for(const t of D_.M){const s=t.s,here=st===s,d=m.s>s.s?Math.max(0,m.s-s.s-s.ho):s.s-m.s;
  if(here){const st_=Math.min(t.nm-1,Math.floor(m.p*t.nm*.999+.001));if(st_!==t.st){t.st=st_;t.m2=st_;D_.te=T}if(!shizuka&&T-D_.te>5.4){D_.te=T;t.m2=(t.m2+1)%t.nm}if(t.m2!==t.m){const ue=m.s>=(D_.ls||0);t.m=t.m2;t.L.forEach((l,j)=>{l.q=[];mawasu(l,t.m,(ue?j:D_.n-j)*(sp?.026:.013))});kaeru(t)}}else{/* はなれたら、明るい二つに戻しておく */if(t.m>0)t.L.forEach((l,j)=>{l.q=[];mawasu(l,j%2,j*.008)});t.st=-1;t.m2=t.m=-1}
  const hr=shizuka?0:ss((d-.05)*2.4);t.op=hr;const op=shizuka?0:(m.i===HE.find(r=>r.id==='kaihatsu').st0?.62:.86)*ss((d-.12)*2.1);
  for(const l of t.L){if(l.q.length&&T>=l.q[0][1]){const F=l.q.shift()[0];if(l.f[l.k&1]!==F){l.k++;l.f[l.k&1]=F}}const g=l.k*Math.PI+op;if(shizuka){l.a=g;l.v=0}else{l.v+=((g-l.a)*70-l.v*14)*dt;l.a+=l.v*dt}}}
 D_.ls=m.s};
/* 水の上に立つ、丸く曲がった幕。近づくと、巻いた光がひらく。水には、もう一枚が映る */
const maku=r=>{for(const o of MO(r).sort((a,b)=>Math.abs(b.s.x-cam.x)-Math.abs(a.s.x-cam.x))){const b=o.bx;if(!b)continue;const cx=(b[0]+b[2])/2,d=cx-cam.x;if(Math.abs(d)>(sp?4.6:8.5))continue;const Z=o.s.z,sg=sp?.42:.78,z0=.14,h=b[3]-b[1],c=(b[2]-b[0])/2*(Z-z0-sg)/Z,R=(c*c+sg*sg)/2/sg,A=Math.asin(c/R),e=shizuka?1:d<=0?1:.05+.95*ss((sp?2.5-d:5.0-d)/(sp?1.5:2.5)),t=eizo(o),u=cover(t,2*R*A,h,.3),N=20,p=k=>{const a=-A+2*A*k;return[cx+R*Math.sin(a),z0+R*(1-Math.cos(a))]};
 for(const mi_ of[1,0])for(let i=0;i<N;i++){const k0=i/N*e,k1=(i+1)/N*e,a=p(k0),q=p(k1),g=.90+.16*Math.abs((k0+k1)-1),U=mix(u[0],u[2],k0),V=mix(u[0],u[2],k1);if(mi_)E.ita([a[0],-h,a[1]],[q[0]-a[0],0,q[1]-a[1]],[0,h,0],[U,u[3],V,u[1]],t.ok?t:null,{uk:3,T,hi:g*.82});else E.ita([a[0],.0,a[1]],[q[0]-a[0],0,q[1]-a[1]],[0,h,0],[U,u[1],V,u[3]],t.ok?t:null,{hi:t.ok?g*1.04:.3})}
 if(e<.995){const q=p(e);const U=mix(u[0],u[2],e),V=mix(u[0],u[2],Math.min(1,e+.05));for(let j=0;j<6;j++)E.ita([q[0]-.045+j*.015,0,q[1]+.02],[.0152,0,0],[0,h,0],[mix(U,V,j/6),u[1],mix(U,V,(j+1)/6),u[3]],t.ok?t:null,{hi:.20+.5*Math.sin((j+.7)/6.4*Math.PI)})}}};
/* 弦のすだれ：画の一列ずつが一本の弦。ふれるとゆれて、画がほどけ、また戻る */
let MK=[],mt=0;const haji=(o,x,a)=>{MK=MK.filter(q=>T-q.t<6).slice(-3);MK.push({o,x,a,t:T})};
const sudare=r=>{for(const o of MO(r)){const b=o.bx;if(!b||Math.abs((b[0]+b[2])/2-cam.x)>(sp?3.4:7.5))continue;const t=eizo(o),w=b[2]-b[0],y0=sp?b[1]-.10:0,y1=r.h,n=sp?54:94,pl=[];MK.filter(q=>q.o===o).forEach(q=>pl.push(q.x,T-q.t,q.a,0));while(pl.length<16)pl.push(-9,-9,0,0);
 E.ita([b[0],y0,.22],[w,0,0],[0,y1-y0,0],cover(t,w,b[3]-b[1],.3),t.ok?t:null,{uk:4,pl,yr:[(b[1]-y0)/(y1-y0),(b[3]-y0)/(y1-y0),n,Math.max(0,Math.log2(t.h/((b[3]-b[1])*f/cam.z*Math.min(devicePixelRatio,1.5))))]})}};
/* 壁を横切る、蝶の影（影の主は見えない） */
let CH_;const chou=()=>{if(!CH_){const c=D.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.filter='blur(3px)';x.fillStyle='#000';/* 右の羽：前と後ろ */x.beginPath();x.moveTo(8,150);x.bezierCurveTo(40,60,120,8,214,14);x.bezierCurveTo(250,20,236,74,206,108);x.bezierCurveTo(190,128,150,142,120,146);x.bezierCurveTo(168,150,196,176,184,206);x.bezierCurveTo(176,228,150,222,140,236);x.bezierCurveTo(128,252,112,240,104,222);x.bezierCurveTo(80,214,36,196,8,164);x.fill();CH_=E.tx();CH_.ire(c);CH_.do={};const d=D.createElement('canvas');d.width=64;d.height=256;const y=d.getContext('2d');y.filter='blur(2px)';y.beginPath();y.ellipse(32,150,7,62,0,0,7);y.fill();y.lineWidth=2.4;y.beginPath();y.moveTo(30,92);y.quadraticCurveTo(24,50,8,34);y.moveTo(34,92);y.quadraticCurveTo(40,50,56,34);y.stroke();CH_.do=E.tx();CH_.do.ire(d)}
 const s=ST[0],t=shizuka?3:T*.16,x=s.x+(sp?-.60+.30*Math.sin(t*1.3):2.30+.40*Math.sin(t*1.7)),y=(sp?.50:1.32)+(sp?.05:.30)*Math.sin(t*2.9+1)+.03*Math.sin(T*7),r=.30*Math.sin(t*1.7+.8)+.25,S=sp?.40:.62,fl=shizuka?.8:.30+.70*Math.pow(Math.abs(Math.cos(T*3.1+Math.sin(T*.7)*1.6)),1.3),c=Math.cos(r),q=Math.sin(r),al=sp?.50:.52;
 for(const k of[1,-1]){const u=[c*S*fl*k,-q*S*fl*k*.9,0],v=[q*S,c*S,0];E.ita([x-v[0]*.41,y-v[1]*.41,.006],u,v,[0,0,1,1],CH_,{uk:5,al})}const u=[c*S*.25,-q*S*.25,0],v=[q*S,c*S,0];E.ita([x-v[0]*.41-u[0]/2,y-v[1]*.41-u[1]/2,.006],u,v,[0,0,1,1],CH_.do,{uk:5,al})};
const kaeru=t=>$$('.uk button',t.s.el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===t.m));
/* 大きな一枚が、床から壁へ立ちあがる */
const tsukueE=(r,m)=>{for(const o_ of MO(r)){if(!o_.bx)continue;const s=o_.s,B=o_.bx,d=cam.x-(sp?s.x:(B[0]+B[2])/2);if(Math.abs(d)>(sp?4.4:9.5))continue;const e=ss(1.35-Math.abs(d)*(sp?.72:.34))*(sp?cl((m.s-r.s0)*1.25):1),t=eizo(o_),w=sp?2.5:B[2]-B[0],cx=(B[0]+B[2])/2,kr=.665,Lh=(w*t.h/Math.max(1,t.w)||w*1.33)*kr/* 動画の下は、字のために暗いので、上だけを使う */,R=.30,A=R*Math.PI/2,U=mix(.35,Math.min(Lh,A+B[3]-R),e),z0=.03,pos=q=>q<=0?[.012,z0+R-q,1,0]:q<A?[R-R*Math.cos(q/R)+.012,z0+R-R*Math.sin(q/R),Math.cos(q/R),Math.sin(q/R)]:[R+q-A,z0,0,1];
 KA=KA||E.flat([3,4],7);const ze=Math.min(s.z-.7,z0+R+Lh-U);KA.set(new Float32Array([cx,0,(ze+.1)/2,w*.60,ze*.62,.42,0,cx+.05,(U-A)*.5+.3,0,w*.60,Math.max(.1,(U-A)*.62+.2),.30*e,1]));E.simi(KA);
 const N=22,q=[U-Lh,...Array.from({length:N+1},(_,i)=>A*i/N),U].filter(v=>v<=U+1e-6&&v>=U-Lh-1e-6);if(q[q.length-1]<U-1e-4)q.push(U);const fl=[];/* 床の所は、細かく切る */for(let i=0;i<q.length-1;i++){const n=q[i+1]-q[i]>.5?6:1;for(let k=0;k<n;k++)fl.push([mix(q[i],q[i+1],k/n),mix(q[i],q[i+1],(k+1)/n)])}
 for(const[a,b]of fl){const p=pos(a),o=pos(b);if(p[1]>s.z-.75)continue;const hi=t.ok?.90+.10*(p[3]+o[3])/2-.16*Math.pow((p[2]+o[2])*(p[3]+o[3])/2,1.5):.3;E.ita([cx-w/2,p[0],p[1]],[w,0,0],[0,o[0]-p[0],o[1]-p[1]],[0,1-(U-a)/Lh*kr,1,1-(U-b)/Lh*kr],t.ok?t:null,{hi})}}};
/* 人より大きい本。間を歩いてぬける */
const honn=()=>{const L=ST.filter(q=>q.r.id==='shippitsu'&&q.j).flatMap(q=>q.mo);BO=[];
 L.slice(0,3).forEach((o,i)=>{const e=$('.hy',o.el),h=hako(o.s,e);BO.push({s:o.s,x:(h[0]+h[2])/2,y:0,z:o.s.zp,w:HH*.625,h:HH,d:.34,g:$('img',e).getAttribute('src'),se:[[.035,.02,.045],[.004,.035,.03],[.008,.02,.055]][i]})});
 const o=L[3],h=.80,w=h*850/1200,q=hako(o.s,$('.kyu',o.el));$$('.kyu img',o.el).forEach((e,i)=>BO.push({s:o.s,x:(q[0]+q[2])/2+(i%3-1)*(w+.055),y:(2-Math.floor(i/3))*(h+.05),z:o.s.zp,w,h,d:.13,g:e.getAttribute('src'),se:[.5,.45,.38]}))};
const honE=()=>{KA=KA||E.flat([3,4],7);const L=BO.filter(b=>Math.abs(b.x-cam.x)<(sp?6:11)).sort((a,b)=>a.z-b.z),k=[];for(const b of L){if(!b.y)k.push(b.x+.06,0,b.z-b.d/2,b.w*.72,b.d*.5+.26,.62,0);k.push(b.x-.05,b.y+b.h*.47,0,b.w*.62+b.z*.18,b.h*.56,.34/(1+b.z*.9),1)}if(k.length){KA.set(new Float32Array(k));E.simi(KA)}
 for(const b of L){const a=b.y||b.w<1?0:cl((cam.x-b.s.x)*.13,-.42,.42),c=Math.cos(a),n=Math.sin(a),g=E.ga(b.g),W=b.w/2,o=(u,v)=>[b.x+c*u+n*v,b.y,b.z-n*u+c*v],F=(p,q,o_,t,uv)=>{const nx=-(q[2]-p[2]),nz=q[0]-p[0];if(nx*(cam.x-p[0])+nz*(cam.z-p[2])<=0)return;E.ita(p,[q[0]-p[0],0,q[2]-p[2]],[0,b.h,0],uv||[0,0,1,1],t,o_)};
  const fr=o(-W,0),fl=o(W,0),br=o(-W,-b.d),bl=o(W,-b.d);
  F(br,fr,{uk:9,iro:b.se,hi:.9});/* 小口の紙は、少し内へ */const i0=o(W-.03,-.02),i1=o(W-.03,-b.d+.02);F(fl,o(W,-.022),{uk:9,iro:b.se});F(o(W,-b.d+.022),bl,{uk:9,iro:b.se});for(let j=0;j<8;j++){const p=o(W-.03,-.022-(b.d-.044)*j/8),q=o(W-.03,-.022-(b.d-.044)*(j+1)/8);F(p,q,{uk:9,iro:[.50,.46,.39],hi:j%2?.88:1})}
  F(fr,fl,{hi:g.ok?1:.4},g.ok?g:null)}};
/* ---- 音（押した時だけ） */
let ac;const naru=(i)=>{try{ac=ac||new(window.AudioContext||webkitAudioContext);ac.resume();const h=[110,146.83,164.81,196,220,246.94,293.66,329.63,392,440,493.88,587.33,659.25,784][i%14],R=ac.sampleRate,n=R*2.6|0,b=ac.createBuffer(1,n,R),d=b.getChannelData(0),N=Math.round(R/h),q=new Float32Array(N);for(let j=0;j<N;j++)q[j]=(Math.random()*2-1);for(let k=0;k<2;k++)for(let j=1;j<N;j++)q[j]=(q[j]+q[j-1])*.5;let p=0;for(let j=0;j<n;j++){const x=(p+1)%N,v=(q[p]+q[x])*.4985;d[j]=q[p]*Math.min(1,(n-j)/9000);q[p]=v;p=x}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.34;s.connect(g).connect(ac.destination);s.start()}catch(_){}};
const hajiku=(l,y,a=.055)=>{l.a=a;l.y=cl(y,.12,.88);l.t=0};
/* ---- 手 */
let px=-1,py=-1;
const te=e=>{const x=e.clientX,y=e.clientY,o=px;ptr.x=x/vw;ptr.y=y/vh;ptr.t=now;const s=ST[ima];if(!s||!E){px=x;py=y;return}const id=s.r.id;
 if(id==='kaihatsu'&&s.j&&y<YB()&&(!sp||ptr.d)){const t=TANA.M[s.j-1],i=Math.floor(x/vw*TANA.n),j=o<0?i:Math.floor(o/vw*TANA.n);if(i!==TANA.h||o<0)for(let k=Math.min(i,j);k<=Math.max(i,j);k++){const l=t.L[k];if(l&&!l.q.length&&Math.abs(l.k*Math.PI-l.a)<.6){mawasu(l,(l.f[l.k&1]+1)%t.nm);TANA.te=T}}TANA.h=i}
 if(id==='ongaku'&&o>=0&&s.mo[0]?.bx){const b=s.mo[0].bx,l=X(b[0],.22),w=X(b[2],.22)-l,q=(x-l)/w;if(q>-.02&&q<1.02&&Math.abs(x-(te.mx??-99))>w*.05){te.mx=x;haji(s.mo[0],q,cl(Math.abs(x-o)/w*.6,.012,.034)*Math.sign(x-o||1))}}
 if(id==='ongaku'&&o>=0)for(const l of GEN.L){const q=X(l.x,l.z);if((o-q)*(x-q)<0)hajiku(l,1-(y/vh),Math.min(.085,.03+Math.abs(x-o)*.0012))}
 if(id==='sakuhin'&&y>Yp(0)){const w=Y0*f/(y-hy),z=cam.z-w,X_=cam.x+(x-vw/2)*w/f;if(z>.05&&(!te.p||Math.hypot(te.p[0]-X_,te.p[1]-z)>.45)){te.p=[X_,z];shizuku(X_,z,.8)}}
 if(id==='towa'&&(ptr.d||!sp)){TW.te=now;TW.h=(x/vw-.5)}
 px=x;py=y};
addEventListener('pointermove',te,{passive:true});addEventListener('pointerdown',e=>{px=-1;ptr.d=1;te(e);const s=ST[ima];if(!s||!E)return;if(s.r.id==='ongaku'&&!e.target.closest('a,button')){const B=s.mo[0]?.bx;if(B){const l=X(B[0],.22),w=X(B[2],.22)-l,q=(e.clientX-l)/w;if(q>0&&q<1){haji(s.mo[0],q,.034);naru(Math.floor(q*14))}}let b=null,m=70;for(const l of GEN.L){const d=Math.abs(X(l.x,l.z)-e.clientX);if(d<m){m=d;b=l}}if(b){hajiku(b,1-e.clientY/vh,.085);naru(b.n)}}if(s.r.id==='towa'&&!e.target.closest('a,button')){TW.k++;TW.te=-9}},{passive:true});addEventListener('pointerup',()=>{ptr.d=0;if(sp)px=-1});addEventListener('pointercancel',()=>{ptr.d=0;px=-1});
$$('.shiki button').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.w;SEN&&(SEN.te=now,SEN.g[k]=SEN.g[k]?0:1,mei(SEN.g))}));
const KV={h:0,k:0,H:0,K:0},osu=l=>{const on=l&&!l.classList.contains('on');$$('.nin li').forEach(e=>{const o=on&&e===l;e.classList.toggle('on',o);e.setAttribute('aria-pressed',o)});$('.h-kobitto').classList.toggle('era',!!on);KV.H=on&&l.dataset.ko==='hachi'?1:0;KV.K=on&&l.dataset.ko==='koumori'?1:0};
$$('.nin li').forEach(l=>{l.addEventListener('click',()=>osu(l));l.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();osu(l)}})});
$$('.iri i').forEach(e=>e.addEventListener('click',()=>mb.click()));
$$('.uk button').forEach(b=>b.addEventListener('click',()=>{const t=TANA&&TANA.M.find(q=>q.s.el.contains(b));if(t){t.m2=+b.dataset.m;TANA.te=T+6}}));
$$('.yo [data-w]').forEach(b=>{b.addEventListener('pointerenter',()=>{if(SEN&&!sp){SEN.te=now;SEN.g={P:0,M:0,R:0,E:0,[b.dataset.w]:1};mei(SEN.g)}})});
const mei=g=>{$('.h-sengen').classList.toggle('kurai',!!g.E&&!!E);mei_(g)};
const mei_=g=>$$('[data-w]').forEach(b=>{b.classList.toggle('on',!!g[b.dataset.w]);b.matches('button')&&b.setAttribute('aria-pressed',!!g[b.dataset.w])});
/* ---- 毎こま */
let pt=0,oso=0,yoi=0,ue_=1;const komaka=k=>{shitsu=k;oso=yoi=0;const p=Math.min(devicePixelRatio||1,sp?1.75:1.5)*shitsu;cv.width=Math.round(vw*p);cv.height=Math.round(vH*p);E.size(cv.width,cv.height)};
const koma=t=>{requestAnimationFrame(koma);if(D.hidden)return;t/=1000;const dt=Math.min(.05,t-pt||.016);if(zu.open){pt=t;return}now=t;if(!shizuka)T+=dt;
 /* 重い時は、画の細かさを下げる */if(E&&hikaru_&&t-pt>.026&&t-pt<.2){oso++}else oso=Math.max(0,oso-.35);yoi=t-pt<.019?yoi+1:Math.max(0,yoi-6);if(oso>24&&shitsu>.62){if(shitsu===ue_)ue_-=.001;komaka(shitsu*.84)}else if(yoi>300&&shitsu<.99&&ue_>.996)komaka(Math.min(1,shitsu/.84));pt=t;
 const m=ugoku(dt),id=ST[m.i].r.id;
 if(E&&hikaru_){utsu=0;
  if(id==='towa'){const c=Math.PI/4;if(shizuka){TW.y=c;TW.p=0}else{if(TW.te&&now-TW.te<1.6&&TW.h!==undefined){const g=c+TW.k*Math.PI/2+TW.h*1.5;TW.y+=(g-TW.y)*(1-Math.exp(-dt*6))}else{if(!TW.t||now-TW.t>4.6){TW.t=now;TW.k++}const g=c+TW.k*Math.PI/2;TW.y+=(g-TW.y)*(1-Math.exp(-dt*2.6))}TW.p*=.95}}
  if(id==='sengen'){if(!shizuka&&now-SEN.te>9){const c=Math.floor(((now-T0k)/3.6))%5,g={P:0,M:0,R:0,E:0};'PMRE'.split('').forEach((k,i)=>g[k]=c>0&&i<c?1:0);if(JSON.stringify(g)!==JSON.stringify(SEN.g)){SEN.g=g;mei(g)}}for(const k in SEN.w)SEN.w[k]+=(SEN.g[k]-SEN.w[k])*(1-Math.exp(-dt*(shizuka?99:4.2)))}
  tanaU(dt,m);{const q=shizuka?1:1-Math.exp(-dt*11);KV.h+=(KV.H-KV.h)*q;KV.k+=(KV.K-KV.k)*q;if(id!=='kobitto'&&(KV.H||KV.K||$('.nin .on')))osu(null)}
  if(id==='sakuhin'&&T-(te.t||0)>3.2){te.t=T;shizuku(cam.x+(rnd()-.5)*(sp?1.6:4),.5+rnd()*1.6,.6)}
  for(const l of GEN.L)l.t+=dt;if(id==='ongaku'&&!shizuka&&T-GEN.te>.95){GEN.te=T;if(T-mt>2.9){mt=T;const o=ST[m.i].mo[0];o&&haji(o,.1+rnd()*.8,.016+rnd()*.012)}const v=GEN.L.filter(l=>Math.abs(l.x-cam.x)<(sp?1.6:4)&&l.t>1.4);if(v.length)hajiku(v[rnd()*v.length|0],.2+rnd()*.6,.028+rnd()*.03)}
 }
 noseru(m);if(E&&hikaru_)egaku(m)};
/* ---- はじめ */
let hj=0;const hajimeru=()=>{if(hj||!hikaru_)return;D.fonts.ready.then(()=>{if(hj)return;const F=$('h1');Promise.all([D.fonts.load(getComputedStyle(F).fontWeight+' 40px '+getComputedStyle(F).fontFamily,'Hello world!環世界')]).then(()=>{hj=1;kumu();requestAnimationFrame(()=>ro.classList.add('gl'))})})};
const zu=$('#zu'),mb=$('.men');
const iku=(id,h=1)=>{const r=HE.find(q=>q.id===id);if(!r)return;const y=Math.round(r.s0*vh);if(Math.abs(y-scrollY)>vh*2.2||shizuka){scrollTo({top:y,behavior:'instant'});me=null}else scrollTo({top:y,behavior:'smooth'});if(h)history.replaceState(null,'','#'+id)};
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();if(zu.open)zu.close();iku(a.hash.slice(1))}});
mb.addEventListener('click',()=>{zu.showModal();mb.setAttribute('aria-expanded','true')});zu.addEventListener('close',()=>mb.setAttribute('aria-expanded','false'));zu.addEventListener('click',e=>{if(e.target===zu||e.target.closest('.toji'))zu.close()});
/* 札へ順に移る（Tab）と、その前まで歩く */
D.addEventListener('focusin',e=>{const s=ST.find(q=>q.el.contains(e.target));if(s&&e.target.matches(':focus-visible')&&Math.abs(tate-s.s)>.3){scrollTo({top:Math.round(s.s*vh),behavior:'instant'})}});
addEventListener('keydown',e=>{if(zu.open||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const d={ArrowRight:1,ArrowDown:1,PageDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1}[e.key]||(e.key===' '&&!e.target.closest('a,button')?(e.shiftKey?-1:1):0);if(!d)return;e.preventDefault();const c=scrollY/vh;let i=ST.reduce((a,s,k)=>Math.abs(s.s-c)<Math.abs(ST[a].s-c)?k:a,0);i=cl(i+d,0,ST.length-1);scrollTo({top:Math.round(ST[i].s*vh),behavior:shizuka?'instant':'smooth'})});
/* 指や車輪が止まって、読める所の手前で止まっていたら、近い方へ静かに寄せる。送っている間・ほかの操作の間は、何もしない */
/* 寄せるのは、送った向きの先が近い時だけ。後ろへは戻さない */
let yt=0,yo_=0,yb=0,y0_=scrollY,yl=scrollY,yd=0;const yame=()=>{clearTimeout(yt);if(yo_){cancelAnimationFrame(yo_);yo_=0;y0_=yl=scrollY;yd=0}};
const yose=()=>{if(shizuka||yb||zu.open)return;const a=scrollY,c=a/vh,n=a-y0_;y0_=a;if(Math.abs(n)<2||Math.sign(n)!==yd)return;let g=null,m=9;for(const s of ST){if(c>=s.s-.002&&c<=s.s+s.ho+.002)return;const t=yd>0?s.s:s.s+s.ho,d=(t-c)*yd;if(d>0&&d<m){m=d;g=t}}if(g===null||m>.2)return;const b=Math.round(g*vh),t0=performance.now(),L=560+m*900;const k=t=>{const e=cl((t-t0)/L);scrollTo({top:mix(a,b,ss(e)),behavior:'instant'});yo_=e<1?requestAnimationFrame(k):0;if(e>=1)y0_=yl=scrollY};yo_=requestAnimationFrame(k)};
addEventListener('touchstart',()=>{yb=1;yame();y0_=yl=scrollY;yd=0},{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,e=>{yb=e.touches.length;yame();yt=setTimeout(yose,220)},{passive:true});addEventListener('wheel',yame,{passive:true});addEventListener('pointerdown',yame,{passive:true});addEventListener('keydown',yame);
addEventListener('scroll',()=>{if(yo_)return;const q=scrollY-yl;if(q){yd=Math.sign(q);yl=scrollY}clearTimeout(yt);yt=setTimeout(yose,sp?170:300)},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(mq.matches!==sp){const id=ST[ima]?.r.id;if(id)history.replaceState(null,'','#'+id);location.reload()}else{const w=vw,p=scrollY/vh;sizu();if(w!==vw&&HO)kumu();if(w!==vw){scrollTo(0,p*vh);me=null}}},120)});
rd.addEventListener('change',()=>{shizuka=rd.matches});
E=window.EKAKI(cv,KAN(sp));if(!E)ro.classList.add('nogl');
tateru();if(location.hash)iku(location.hash.slice(1),0);else scrollTo(0,0);
window.__KAN={ST,get HE(){return HE},get cam(){return cam},go:i=>{scrollTo({top:Math.round(ST[i].s*vh),behavior:'instant'});me=null},get T(){return T},get gen(){return GEN&&GEN.L},X,get shitsu(){return shitsu},get ho(){return HO&&HO.n}};
requestAnimationFrame(koma);
})();
