/* © mitsulab. 案11「となりを歩く」。頁を送ると、ひとりのこびっとが、画面の下のはしを、送った分だけ歩く。
   描くのは kobito.js の台（__KB.dai）、景色を変えるのは sando.js（SANDO.hello）、ことばは __KO と紹介の文。どれも統合版の物をそのまま使う */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement,sando=$('#sando'),KO=window.__KO||[];
if(R.classList.contains('hira')||!sando||!KO.length)return;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,SPq=matchMedia('(max-width:760px)'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
/* 章ごとの歩き手と、一言（番号＝その子の独り言の何番目・kan＝紹介の文）。つづく章が同じ子なら、一続きに歩く */
const DORI=[['towa','inu'],['sengen','inu'],/* 宣言は、だまって一緒に読む */['kobitto','inu'],/* ここは大勢の独り言と会話の章。歩き手は、だまって聞いている */['kaihatsu','inu',6],['sakuhin','mimi',0],['shippitsu','nae',8],['kenkyu','megane',0],['seisaku','kinoko',1],['ongaku','yuzu',0],['profile','inu',8],['workshop','inu',0],['member','kaeru',2],['contact','inu',1]].map(([i,k,t])=>({e:document.getElementById(i),k,t})).filter(s=>s.e&&KO.some(q=>q.id===s.k));
/* 子ごと：背（粒）・いちばん速い足（px/秒）・歩く幅・立ち止まった時のしぐさ［動き, 秒, 体の向き, 見上げる角度, 顔の向き］ */
const KORA={
 inu:{se:18,v:600,yaru:[['tatsu',1.5,.75,13,-.35],['suwaru',4.6,.62,10,.1],['suwaru',3.4,.5,16,-.4],['kagu',2.6,1.1,0,0],['tatsu',2.4,.6,14,-.3]]},
 mimi:{se:27,v:420,yaru:[['tatsu',1.8,.6,10,-.3],['bonyari',4.2,.45,6,.35],['tatsu',3,.35,12,.1]]},
 nae:{se:21,v:360,yaru:[['tatsu',1.6,.6,12,-.3],['nozoku',3.6,.7,0,.2],['tatsu',3.4,.3,16,.2]]},
 megane:{se:27,v:420,yaru:[['tatsu',1.5,.6,8,-.3],['nozoku',4,.7,6,.2],['tatsu',3,.35,12,.1]]},
 kinoko:{se:15,v:260,yaru:[['tatsu',3.6,.5,8,-.3],['tatsu',3,.35,12,.3]]},
 yuzu:{se:18,v:560,yaru:[['tatsu',1.4,.8,10,-.4],['suwaru',5.6,.6,6,.35],['suwaru',3.4,.55,12,-.4]]},
 kaeru:{se:12,v:420,hop:1,yaru:[['tatsu',3.6,.6,10,-.3],['tatsu',3.2,.4,16,.3]]}};
/* ── 場所 */
const M=document.createElement('div');M.id='michi_';M.innerHTML='<canvas class="jimen" aria-hidden="true"></canvas><div class="fusegu"></div><p class="hito_" aria-hidden="true"></p>';document.body.append(M);
const JM=$('.jimen',M),jx=JM.getContext('2d'),FU=$('.fusegu',M),KT=$('.hito_',M);
/* 景色が変わっている間、字の後ろの木陰を保つための、見えない目印（sando.js が読む） */
const KG=document.createElement('div');KG.className='kawari kage_';KG.setAttribute('aria-hidden','true');KG.innerHTML='<i class="kn"></i>'.repeat(4);document.body.append(KG);
let W=0,H=0,MH=0,g=4.2,yuka=12,sp=false,Y=[],maxS=1,suB=1e9,suT=1e9;
const hakaru=()=>{W=R.clientWidth;H=innerHeight;sp=SPq.matches;g=sp?3.1:4.2;yuka=sp?8:12;MH=M.clientHeight;const y0=scrollY;Y=DORI.map(s=>s.e.getBoundingClientRect().top+y0);const s=$('#sue'),r=s?.getBoundingClientRect();suT=r?r.top+y0:1e9;suB=r?r.bottom+y0:1e9;maxS=Math.max(1,R.scrollHeight-H);const k=sando.width/Math.max(1,W);JM.width=Math.round(W*k);JM.height=Math.round(MH*k);utsusu_=performance.now()+400};
let utsusu_=0;
/* いまの章と、歩いて行く先 */
const SPAN=[];for(const[i,s]of DORI.entries()){const l=SPAN.at(-1);if(l&&l.k===s.k)l.b=i;else SPAN.push({k:s.k,a:i,b:i})}
const LINE=()=>H*.56,ima=()=>{const y=scrollY+LINE();let i=0;for(let j=1;j<DORI.length;j++)if(Y[j]<y)i=j;return i};
const saki=n=>{const s=SPAN[n],K=KORA[s.k],a=n?Y[s.a]:LINE(),b=n<SPAN.length-1?Y[s.b+1]:Math.min(maxS,suB-H,Y[s.b]-20)+LINE(),p=clamp((scrollY+LINE()-a)/Math.max(1,b-a),0,1),m=sp?.15:.09,x0=n===SPAN.length-1?.45:n?m:sp?.30:.36,x1=n===SPAN.length-1?.79:1-m;return W*lerp(x0,x1,p)};
let KB,BIT=.303/24;const D0=[];/* 台は三つ：いま歩く子・去っていく子・控え */
const tsukuru=()=>{
 class Aruki extends KB.Hito{
  constructor(k){super(k,BIT,[{t:0,p:[0,0],yaw:0}]);this.K=KORA[k];this.px=0;this.tx=0;this.v=0;this.muki=1;this.mv=0;this.t0=0;this.up=0;this.uw=0;this.ph=0;this.vm=1;this.hopy=0;this.kara=0;this.te=-9;
   const yo=this.ko.kind==='yotsu';this.A=this.ko.P.filter(p=>p.ashi).map(p=>({p,L:Math.max(1.6,p.p[1]),o:this.K.hop?0:yo?(/FL|BR/.test(p.n)?0:.5):p.n==='legL'?0:.5,fx:0,f0:0,sw:0}));this.S=.57*Math.min(...this.A.map(a=>a.L));this.yaw=1.4}
  step(t,dt){this.tt=t;if(this.kara>0){this.kara--;this.sugata(dt,'tatsu',t,.6,10,-.3);return}
   const dx=this.tx-this.px,ad=Math.abs(dx);if(!this.mv&&ad>g*2.4)this.mv=1;if(this.mv&&ad<.5){this.mv=0;this.v=0;this.t0=t}
   if(this.mv)this.muki=Math.sign(dx)||1;
   const want=this.muki*(Math.PI/2-.13),er=Math.atan2(Math.sin(want-this.yaw),Math.cos(want-this.yaw)),mawari=this.mv&&Math.abs(er)>.75,vT=this.mv&&!mawari?clamp(ad*5.5,16,this.K.v*this.vm):0,ac=this.K.v*5*dt;
   this.v+=clamp(vT-this.v,-ac*1.6,ac);if(mawari)this.v=0;const d=this.mv&&!mawari?Math.min(this.v*dt,ad):0;this.px+=this.muki*d;
   if(this.mv){this.yaw+=er*Math.min(1,dt*10);this.uw=0;const vg=this.v/g;this.ko.pose(dt,'aruku',t,this.ph,0);this.ashi(d/g,vg,mawari?dt*2.2:0)}
   else{let s=t-this.t0;const Q=this.K.yaru,all=Q.reduce((a,q)=>a+q[1],0);s=s<Q[0][1]?s:Q[0][1]+(s-Q[0][1])%(all-Q[0][1]);let q=Q[0];for(const x of Q){q=x;if(s<x[1])break;s-=x[1]}
    const te=t-this.te<2.3;this.sugata(dt,te?'tefuri':q[0],te?t-this.te:t,te?.35:q[2],te?4:q[3],te?0:q[4])}}
  /* 立ち止まった姿：ぐあいよく足をそろえてから、しぐさへ */
  sugata(dt,a,t,yaw,up,look){const w=this.muki*yaw,er=Math.atan2(Math.sin(w-this.yaw),Math.cos(w-this.yaw));this.yaw+=er*Math.min(1,dt*6);this.uw=up;this.ko.pose(dt,a,t,this.ph,this.muki*look);const nokori=Math.max(...this.A.map(q=>Math.abs(q.fx)));this.hopy*=Math.exp(-dt*18);
   for(const q of this.A){if(nokori>.04){q.fx*=Math.exp(-dt*13);this.oku(q,q.fx,Math.min(.45,Math.abs(q.fx)*.5))}else{q.fx=0;q.sw=0;q.p.y=undefined}}if(nokori>.04)this.ko.mz=this.hopy;this.up+=(this.uw-this.up)*Math.min(1,dt*5)}
  oku(q,fx,ue){const th=Math.asin(clamp(fx/q.L,-.8,.8));q.p.r[0]=-th;q.p.r[1]=q.p.r[2]=0;q.p.y=q.L*Math.cos(th)+(q.p.p[1]-q.L)+ue}
  /* 歩く：着いている足は、体が進んだ分だけ、きっちり後ろへ残る（地面をすべらない）。速い時は歩幅でなく、宙にいる間をのばす */
  ashi(d,vg,mae){const h=this.K.hop,S=mae?this.S*.35:this.S,C=Math.max(h?6.5:4*S,vg/(h?3.4:5)),du=2*S/C;this.ph=(this.ph+d/C+mae)%1;const han=h?1:.5,u=((this.ph%han)-du)/(han-du);this.C=C;
   const ue=u>0&&han-du>.03?Math.sin(u*Math.PI)*Math.min(h?3.4:2,(han-du)*(h?4.5:5.5)):0;this.hopy=ue;
   for(const q of this.A){const f=(this.ph+q.o)%1;/* 歩幅いっぱいまで残った足は、すべらせずに早めに上げる */if(f<du&&!(q.sw&&f>=q.fe)&&(q.sw||q.fx-d>-this.S*1.12)){q.sw=0;q.fx-=d;this.oku(q,q.fx,0)}else{if(!q.sw){q.sw=1;q.f0=q.fx;q.fe=f}const s=clamp((f-q.fe)/Math.max(.05,1-q.fe),0,1);q.fx=lerp(q.f0,mae?0:S,ss(s));this.oku(q,q.fx,Math.sin(s*Math.PI)*(mae?.6:.9))}}
   this.ko.mz=ue;this.up+=(0-this.up)*.12}
  katati(){const q=this.ko.Q.head,s=q.r[0];q.r[0]=s-this.up*Math.PI/180;const l=super.katati();q.r[0]=s;return l}}
 const dai=()=>{const e=document.createElement('div');e.className='ko1';e.style.cssText='width:10px;height:10px;opacity:0;visibility:hidden';M.append(e);const o={e,w:null,k:null,iru:0,saru:0};
  o.d=KB.dai(e,'left:0;top:0;width:100%;height:100%',(w,h)=>{if(o.w)o.w.kara=still?0:40;/* 冒頭と同じ見おろしの角度で、足もとを画面の下のはしに */const f=.98*Math.max(W/(sp?.5:1.6),H),hy=.508*H,fY=H-yuka,Dz=f*BIT/g;return{cam:[w/2,hy-(H-h),f,(fY-hy)*Dz/f],Z:Dz,mx:0,al:.9,ex:1.02,mi:1,hiro:.05,L:o.w?[o.w]:[{step(){},katati:()=>[]}]}});o.d.on=false;
  const b=document.createElement('button');b.type='button';b.className='fureru_';b.onclick=()=>fureru(o);e.append(b);o.b=b;return o};
 for(let i=0;i<3;i++)D0.push(dai());return Aruki};
let Aruki,A=null,span=-1,machi=0,machiT=0;
const okeru=(o)=>{o.w=null;o.k=null;o.iru=o.saru=0;o.d.on=false;o.e.style.visibility='hidden';o.e.style.opacity=0};
const deru=(n,mae)=>{const k=SPAN[n].k;let o=D0.find(q=>q.w&&q.k===k);if(!o){o=D0.find(q=>!q.w)||D0.filter(q=>q!==A).sort((a,b)=>a.iru-b.iru)[0];if(o.w)okeru(o);const w=new Aruki(k),se=KORA[k].se;o.w=w;o.k=k;const cw=Math.ceil((se*3+16)*g),ch=Math.min(MH,Math.ceil((se+11)*g+yuka));o.cw=cw;o.e.style.width=cw+'px';o.e.style.height=ch+'px';
  const z=KO.findIndex(q=>q.id===k);o.i=z;o.b.setAttribute('aria-label',KO[z].na+(KO[z].m?'の世界を見る':'に話しかける'));o.b.style.width=Math.max(48,Math.round(19*g))+'px';o.b.style.height=Math.max(48,Math.round((se+1)*g))+'px';
  w.px=span<0||still?saki(n):mae?-14*g:W+14*g;w.muki=mae?1:-1;w.yaw=w.muki*1.4;if(span<0)w.yaw=.7;o.d.nao()}
 o.saru=0;o.iru=performance.now();o.w.vm=1;o.b.tabIndex=0;o.d.on=!still;o.e.style.visibility='visible';o.e.style.opacity=1;
 /* 歩き手は一人。替わる時だけ、すれちがう */for(const q of D0)if(q!==o&&q!==A&&q.w)okeru(q);if(A&&A!==o){/* 近いほうのはしへ帰る */A.saru=A.w.px>W/2?1:-1;A.saruT=performance.now();A.w.vm=1.6;A.b.tabIndex=-1;if(still)okeru(A)}A=o;span=n;M.style.setProperty('--lane',Math.round((KORA[k].se+3)*g+yuka)+'px');osuru();KT.classList.remove('on');R.classList.remove('hanasu_');koto=null};
/* ── 足もとの道にかかっている間のボタンの行は、まるごと待つ（半分だけ見えない） */
let io=null;const osuru=()=>{io?.disconnect();const la=parseInt(M.style.getPropertyValue('--lane'))+22;io=new IntersectionObserver(E=>{for(const e of E){const r=e.boundingClientRect;e.target.classList.toggle('mada_',!e.isIntersecting&&r.bottom>H-la-2&&suB-scrollY>H+4)}},{rootMargin:`400px 0px ${-la}px 0px`,threshold:1});$$('main .tsugi,main .s8-go,main .sousa').forEach(e=>io.observe(e))};
/* ── 一言：章に着いて、落ちついた時に、一度だけ */
const itta=new Set;let koto=null,kotoI=-1,kotoT=0,sy=0,ugoT=0,kotoB=0;
const bun=(k,t)=>{const i=KO.findIndex(q=>q.id===k);if(t==='kan')return $(`#kobitachi article[data-i="${i}"] .kan`)?.textContent||'';return KO[i].koto[t]||KO[i].koto[0]};
const iu=(t,n=4600)=>{if(!A||!t)return;KT.style.cssText='';KT.textContent=t;const w=A.w;
 /* 最後の章は、まわりに大勢いるので、みんなの頭の上に。細い線を、頭まで下ろす */
 if(span===SPAN.length-1&&w.px>W*.6){KT.className='hito_ ue';koto={ue:1,w:KT.offsetWidth,h:KT.offsetHeight};oku_();void KT.offsetWidth;KT.classList.add('on');R.classList.add('hanasu_');kotoT=performance.now()+n;return}
 const x=w.px,te=9.5*g+(sp?20:34),mg=sp?14:28,R1=W-mg-(x+te),L1=x-te-mg,migi=R1>=L1||KT.offsetWidth<R1&&w.muki>0;const h=migi?R1:L1;if(KT.offsetWidth>h){KT.style.whiteSpace='normal';const w1=KT.offsetWidth;/* 折る時は、「、」や「。」のあとで */const ku=t.split(/(?<=[、。？…])(?![、。？…」])/),fs=parseFloat(getComputedStyle(KT).fontSize)*1.06;if(ku.every(q=>q.length*fs<h)){KT.style.setProperty('word-break','keep-all','important');KT.textContent=ku.join('\u200b')}else KT.style.setProperty('word-break','auto-phrase','important');KT.style.lineHeight=1.42;for(let q=Math.min(h,w1/2+16);;q+=10){KT.style.width=Math.min(q,h)+'px';if(KT.offsetHeight<56||q>=h)break}}
 KT.className='hito_ '+(migi?'migi':'hidari');koto={migi,te,w:KT.offsetWidth,h:KT.offsetHeight};oku_();void KT.offsetWidth;KT.classList.add('on');R.classList.add('hanasu_');kotoT=performance.now()+n};
const oku_=()=>{if(!koto||!A)return;const w=A.w;if(koto.ue){const x=clamp(w.px-koto.w/2,14,W-koto.w-14),a=yuka+(KORA[A.k].se+2)*g,b=Math.max(a+16,sp?146:140);KT.style.setProperty('--tx',(w.px-x).toFixed(1)+'px');KT.style.setProperty('--tl',(b-a-3).toFixed(1)+'px');KT.style.transform=`translate(${x.toFixed(1)}px,${(-b).toFixed(1)}px)`;return}const x=koto.migi?w.px+koto.te:w.px-koto.te-koto.w,atama=yuka+KORA[A.k].se*g*(KORA[A.k].se>24?.72:.66),b=clamp(atama-koto.h+(koto.h>30?koto.h*.62:12),6,200);if(x<4||x+koto.w>W-4){KT.classList.remove('on')}KT.style.transform=`translate(${x.toFixed(1)}px,${(-b).toFixed(1)}px)`};
/* ほかの子の独り言・会話が出ている間は、だまっている。こちらが話す間は、向こうを休ませる（css） */
const hoka=()=>$$('.koe1.on,.kaiwa.on,.kaiwa_.on').some(e=>{const r=e.getBoundingClientRect();return e.textContent&&r.bottom>0&&r.top<H&&r.width});
/* ── ふれる：その子の受けとり方で、景色が一度変わる。しばらくすると、元の景色へ */
const T=$('#tobira');let kae=0,kaeru_=0;if(T){const d=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'offsetHeight').get;Object.defineProperty(T,'offsetHeight',{configurable:true,get(){return d.call(this)+(kae?1e7:0)}})}
const modoru=()=>{if(!kae)return;clearTimeout(kaeru_);const p=A?.w.px??W/2;SANDO.modoru(p,H-yuka-20);/* 声の輪が通りすぎるまで、冒頭の外でも保つ */kaeru_=setTimeout(()=>{kae=0},still?50:2600);utsusu_=performance.now()+3200;KG.classList.remove('on')};
const kageoku=()=>{const L=$$('main .sho>header,main .hoka,main .tsugi,main .bun,main .jt,main .s8-tb,main .towa,main #sengen>*,main .yoko').map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.bottom>0&&r.top<H).slice(0,4);[...KG.children].forEach((e,i)=>{const r=L[i];e.style.cssText=r?`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`:'width:0;height:0'})};
const fureru=o=>{if(o!==A)return;const k=KO[o.i],w=o.w,n=performance.now();if(!still)w.te=w.tt;if(!k.m){iu(k.koto[(kotoB++*1+(DORI[ima()].t===0?1:0))%k.koto.length],3600);return}
 const HE=window.__HELLO;if(HE&&scrollY<H*.3)return HE.hello(o.i,w.px,H-yuka-20);
 if(kae&&SANDO.ima){modoru();return}clearTimeout(kaeru_);kae=1;kageoku();KG.classList.add('on');SANDO.hello(k.m,w.px,H-yuka-20);iu(k.a,6200);utsusu_=n+9e3;kaeru_=setTimeout(modoru,6800)};
/* ── 毎こま */
let ofs=-1,al=-1,mv=0,yS=-1;addEventListener('pointermove',()=>{mv=performance.now()},{passive:true});
const jimen=(a,o)=>{if(a!==al){al=a;JM.style.opacity=a;FU.style.pointerEvents=a>.6?'auto':'none'}if(a<=0)return;const n=performance.now();if(n>utsusu_&&n-mv>1600&&n-ugoT>900)return;const k=sando.height/Math.max(1,sando.offsetHeight);jx.drawImage(sando,0,(H-MH-o)*k,sando.width,MH*k,0,0,JM.width,JM.height)};
const koma=n=>{if(still?0:requestAnimationFrame(koma),!Aruki||document.hidden)return;const y=scrollY;if(y!==yS){yS=y;ugoT=n}
 /* 着く所（最後の子たちの地面）まで来たら、そこに立ち止まる */
 const o=Math.max(0,H-(suB-y));if(o!==ofs){ofs=o;M.style.transform=o?`translateY(${-o}px)`:'';}
 const la=(KORA[A?.k]?.se||18)*g+yuka+26;jimen(+(clamp((y-50)/80,0,1)*clamp((suT-y-(H-la-40))/70,0,1)).toFixed(3),o);
 /* 歩き手の交代：章に落ちついてから */
 const i=ima(),ns=SPAN.findIndex(s=>i>=s.a&&i<=s.b);if(ns!==span){if(machi!==ns){machi=ns;machiT=n}if(span<0||still||n-machiT>140){const mae=ns>span;if(kae)modoru();deru(ns,mae)}}else machi=ns;
 for(const q of D0){if(!q.w)continue;const w=q.w;if(q===A){w.tx=saki(span);if(still)w.px=w.tx=Math.round(W*(sp?.2:.16))}else{w.tx=q.saru>0?W+16*g:-16*g;if(w.px>W+13*g||w.px<-13*g||n-q.saruT>1500){okeru(q);continue}if(n-q.saruT>950)q.e.style.opacity=0}q.e.style.transform=`translate3d(${(w.px-q.cw/2).toFixed(2)}px,0,0)`}
 /* 一言 */
 if(koto){oku_();if(n>kotoT||!kae&&kotoI>=0&&kotoI!==i){kotoT=Math.min(kotoT,n);kotoI=-1;KT.classList.remove('on');if(n>kotoT+500){koto=null;R.classList.remove('hanasu_')}}}
 else if(!kae&&!hoka()&&A&&DORI[i].t!=null&&!itta.has(i)&&n-ugoT>260&&span===ns&&(still||!A.w.mv&&A.w.tt-A.w.t0>.35)){itta.add(i);kotoI=i;iu(bun(DORI[i].k,DORI[i].t),still?6e4:4600)}
 if(kae)kageoku();
 /* 紹介の番でクンが前に大きく出ている間は、足もとの同じ子は消える（同じ子は一人だけ） */
 if(A&&A.k==='inu'&&kun){const r=KT_?.getBoundingClientRect(),m=r&&r.top<H*.6&&r.bottom>H*.45&&KOBI.i===kunI;A.e.style.opacity=m?0:1;A.b.style.pointerEvents=m?'none':'auto';if(m)KT.classList.remove('on')}};
let kun=null,kunI=-1;const KT_=$('#kobitachi');
/* 冒頭のクンは、歩き手その人。奥の同じ子は出さない */
{let uchi=null;const hazusu=X=>{for(const l of[X.cam.L,X.K]){const i=l.findIndex(q=>q.k==='inu');if(i>=0)l.splice(i,1)}};try{Object.defineProperty(window,'__FIT',{configurable:true,get:()=>X=>{uchi?.(X);hazusu(X)},set:f=>{uchi=f}})}catch{}}
const hajime=()=>{if(Aruki||!window.__KB)return;KB=window.__KB;hakaru();if(window.__D0?.L.some(q=>q.k==='inu'))window.__D0.nao();
 kunI=JSON.parse(KT_?.dataset.k||'[]').indexOf('inu');kun=window.KOBI?.at(JSON.parse(KT_?.dataset.k||'[]').indexOf('inu'))||null;if(kun){const f=kun.katati.bind(kun);kun.katati=()=>Math.abs(kun.d)<.98?f():[];/* 奥に出ていないクンには、会話をふらない */const mi=KOBI.mieru,ki=JSON.parse(KT_.dataset.k).indexOf('inu');if(mi)KOBI.mieru=a=>mi.call(KOBI,a).filter(q=>q.i!==ki||Math.abs(q.d)<.98);const yo=$('.yoko',KT_);if(KT_.getBoundingClientRect().top>H*.4&&yo){const kn=JSON.parse(KT_.dataset.k).indexOf('inu'),n=KO.length,J=[...Array(n).keys()].filter(j=>Math.abs(j-kn)>3),j=J[Math.random()*J.length|0];yo.scrollTo({left:j*yo.clientWidth,behavior:'instant'})}}
 Aruki=tsukuru();koma(performance.now());
 let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{const w0=W;hakaru();if(A&&w0!==W){const n=span;for(const q of D0)if(q.w)okeru(q);A=null;span=-1;deru(n,1)}if(still)koma(performance.now())},120)});
 new ResizeObserver(()=>hakaru()).observe($('main'));if(still)addEventListener('scroll',()=>koma(performance.now()),{passive:true})};
if(window.__KB)hajime();else addEventListener('kobito',hajime,{once:true});
window.__TONARI={get a(){return A},D0,hakaru,saki,get koto(){return koto}}})();
