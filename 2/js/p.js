/* 案2 あそび場のポスターの動き。落ちる・ぶつかる計算だけ matter.js（MIT）。ほかは自作。© mitsulab */
(()=>{'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=(a,b,c)=>Math.max(a,Math.min(b,c)),rnd=(a,b)=>a+Math.random()*(b-a);
const sp=matchMedia('(max-width:760px)'),sizuka=matchMedia('(prefers-reduced-motion:reduce)'),C=MOJI.C;
/* 見えている章だけ動かす */
const Miru=new Map,kai=(el,f)=>{Miru.set(el,f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('iru',e.isIntersecting);const f=Miru.get(e.target);f&&f(e.isIntersecting)}),{rootMargin:'8% 0px'});
/* 毎こま：動いている間だけ回す */
const W=new Set;let raf=0,ima=0;const mawasu=t=>{const d=R(.001,.034,(t-ima)/1000||.016);ima=t;for(const f of W)if(f(d,t)===false)W.delete(f);raf=W.size?requestAnimationFrame(mawasu):0};
const ugoke=f=>{W.add(f);if(!raf){ima=performance.now();raf=requestAnimationFrame(mawasu)}};
/* つかむ：縦になぞると画面が進み、横に動かすとつかめる。動かさずに離すと「押す」 */
function tsukamu(el,{hajime,ugoku,hanasu,osu,koko}){let p=null;
 el.addEventListener('pointerdown',e=>{if(e.button||p||(koko&&!koko(e)))return;p={id:e.pointerId,x:e.clientX,y:e.clientY,on:0,H:[[e.timeStamp,e.clientX,e.clientY]],t:e.target,e}});
 addEventListener('pointermove',e=>{if(!p||e.pointerId!=p.id)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.on){if(e.pointerType=='mouse'?Math.hypot(dx,dy)<4:Math.abs(dx)<7)return;p.on=1;try{el.setPointerCapture(p.id)}catch(_){}document.documentElement.classList.add('tsukamu');if(hajime&&hajime(p,e)===false){p.on=0;p=null;return}}p.H.push([e.timeStamp,e.clientX,e.clientY]);p.H.length>6&&p.H.shift();ugoku&&ugoku(dx,dy,e,p)});
 const owari=(e,k)=>{if(!p||e.pointerId!=p.id)return;const q=p;p=null;document.documentElement.classList.remove('tsukamu');if(q.on){const a=q.H[0],b=q.H[q.H.length-1],t=Math.max(16,b[0]-a[0]),n=e.timeStamp-b[0]>90?0:1;el.addEventListener('click',tomeru,{capture:true,once:true});setTimeout(()=>el.removeEventListener('click',tomeru,true),60);hanasu&&hanasu((b[1]-a[1])/t*n,(b[2]-a[2])/t*n,q)}else if(!k&&osu)osu(e,q)};
 addEventListener('pointerup',e=>owari(e));addEventListener('pointercancel',e=>owari(e,1));el.addEventListener('dragstart',e=>e.preventDefault());}
const tomeru=e=>{e.preventDefault();e.stopPropagation()};
const kagi=(el,f)=>el.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f(e)}});

/* 動画：近づいたら読み、見えている間だけ流す */
/* Chrome は動画を二本ならべると頁ぜんぶが 30 コマになるので、画布に写して流す。ほかはそのまま */
const nuno=!!navigator.userAgentData&&'requestVideoFrameCallback'in HTMLVideoElement.prototype;
const hajimeru=v=>{v.src=sp.matches?v.dataset.vs:v.dataset.v;if(!nuno){v.addEventListener('playing',()=>v.classList.add('ok'),{once:true});return}
 const c=document.createElement('canvas'),x=c.getContext('2d',{alpha:false});v.style.display='none';c.className='nu';v.after(c);const f=()=>{if(c.width!=v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight}x.drawImage(v,0,0);c.classList.add('ok');v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)};
const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=$('video',e.target);if(e.isIntersecting){if(sizuka.matches)return;if(!v.src)hajimeru(v);v.play().catch(()=>{})}else v.src&&v.pause()}),{rootMargin:'2% 0px'});
$$('video[data-v]').forEach(v=>vo.observe(v.parentElement));

/* 誘い：章に入った時に一度だけ、駒がことりと動いて戻る */
const sasoi=(el,f,ma=650)=>{if(sizuka.matches)return;new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();setTimeout(f,ma)}}),{threshold:.35}).observe(el)};

/* ───── 字の駒：積む・くずす・投げる ───── */
let yomi;const matter=()=>yomi||(yomi=new Promise((a,b)=>{const s=document.createElement('script');s.src='js/matter.min.js';s.onload=()=>a(window.Matter);s.onerror=b;document.head.append(s)}));
class Tsumi{
 constructor(el,oki,modoru){Object.assign(this,{el,oki,modoru,run:0,yure:0});this.kumu();
  tsukamu(el,{koko:e=>e.target.closest('.moji'),
   hajime:(p,e)=>{const q=this.K.find(k=>k.el==p.t.closest('.moji'));if(!q||!window.Matter)return false;this.okiru();const m=this.pt(e),b=q.b;this.te=Matter.Constraint.create({pointA:m,bodyB:b,pointB:{x:m.x-b.position.x,y:m.y-b.position.y},stiffness:.16,damping:.12,length:0});Matter.Composite.add(this.E.world,this.te);q.el.parentNode.append(q.el)},
   ugoku:(x,y,e)=>{if(this.te)this.te.pointA=this.pt(e);this.yure=0},
   hanasu:()=>{if(this.te){const b=this.te.bodyB,v=b.velocity,s=Math.hypot(v.x,v.y),m=38;if(s>m)Matter.Body.setVelocity(b,{x:v.x*m/s,y:v.y*m/s});Matter.Composite.remove(this.E.world,this.te);this.te=null}},
   osu:(e,p)=>{const q=this.K.find(k=>k.el==p.t.closest('.moji'));q&&this.hane([q])}});
  kagi(el,()=>this.hane(this.K))}
 pt(e){const r=this.el.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
 kumu(){const w=this.el.clientWidth,h=this.el.clientHeight;this.w=w;this.h=h;this.K=(this.modoru&&!this.w0&&window.TOP)||MOJI.NARABE(this.el,this.oki(w,h));this.w0=w;this.E=null;this.run=0;W.delete(this.f)}
 // 物理の世界は、はじめてさわった時に作る
 tsukuru(){const M=Matter,E=this.E=M.Engine.create({positionIterations:10,velocityIterations:8,enableSleeping:false});E.gravity.scale=.0021;const w=this.w,h=this.h,T=600,o={isStatic:true,friction:.9};M.Composite.add(E.world,[M.Bodies.rectangle(w/2,h+T/2,w*4,T,o),M.Bodies.rectangle(-T/2,h/2-2000,T,h+6000,o),M.Bodies.rectangle(w+T/2,h/2-2000,T,h+6000,o),...(this.modoru?[M.Bodies.rectangle(w/2,-this.el.offsetTop-T/2,w*4,T,o)]:[])]);
  for(const q of this.K){const{c,x,y,w:a,h:b}=q,P={friction:.55,frictionStatic:.8,restitution:.12,density:.0012,slop:.03},rc=(X,Y,w,h,r)=>M.Bodies.rectangle(x+X+w/2,y+Y+h/2,w,h,r?{chamfer:{radius:Math.min(r,w/2-1,h/2-1),quality:8}}:{});let k;
   const[s]=MOJI.SUN(c,a,b);if(c=='o'||c=='e')k=M.Bodies.rectangle(x+a/2,y+b/2,a,b,{...P,chamfer:{radius:Math.min(a,b)/2-1,quality:10}});
   else if(c=='d')k=M.Body.create({...P,parts:[rc(a-s,0,s,b),rc(0,b*.27,a-s*.5,b*.73,a*.4)]});
   else if(c=='r'){const z=Math.min(a-s,b*.46);k=M.Body.create({...P,parts:[rc(0,0,s,b),rc(s*.6,0,a-s*.6,z,z*.4)]})}
   else k=M.Bodies.rectangle(x+a/2,y+b/2,a,b,P);
   q.b=k;q.ox=k.position.x-x;q.oy=k.position.y-y;q.hx=k.position.x;q.hy=k.position.y;M.Composite.add(E.world,k)}
  this.f=d=>this.koma(d)}
 okiru(){if(!this.E)this.tsukuru();this.kaeri=0;this.yure=0;if(!this.run){this.run=1;this.ac=0;ugoke(this.f)}}
 koma(d){const M=Matter;if(this.kaeri){this.kaeri+=d;let n=0;this.K.forEach((q,i)=>{const t=R(0,1,(this.kaeri-1e-6-i*.045)/.62),u=1-Math.pow(1-t,3.2),b=q.b;if(t<1)n++;const a=q.fa*(1-u),l=Math.sin(t*Math.PI)*-Math.min(90,this.h*.16);M.Body.setAngle(b,a);M.Body.setPosition(b,{x:q.fx+(q.hx-q.fx)*u,y:q.fy+(q.hy-q.fy)*u+l*(1-t*.3)});});this.egaku();if(!n){for(const q of this.K){M.Body.setVelocity(q.b,{x:0,y:0});M.Body.setAngularVelocity(q.b,0)}this.kaeri=0;this.run=0;return false}return}
  this.ac+=d;while(this.ac>1/120){M.Engine.update(this.E,1000/120);this.ac-=1/120}
  let v=0;for(const{b}of this.K){v=Math.max(v,Math.hypot(b.velocity.x,b.velocity.y)+Math.abs(b.angularVelocity)*40);if(b.position.y>this.h+300||b.position.y<-5000)M.Body.setPosition(b,{x:this.w/2,y:-200})}
  this.egaku();if(this.te){this.yure=0;return}this.yure+=d;
  if(this.modoru&&this.yure>3.2){const sotto=this.K.every(q=>Math.hypot(q.b.position.x-q.hx,q.b.position.y-q.hy)<3&&Math.abs(q.b.angle)<.02);for(const q of this.K){q.fx=q.b.position.x;q.fy=q.b.position.y;q.fa=q.b.angle-Math.round(q.b.angle/(2*Math.PI))*2*Math.PI}this.kaeri=1e-6;if(sotto)this.kaeri=.0001}
  else if(!this.modoru&&v<.35&&this.yure>1.5){this.run=0;return false}}
 egaku(){for(const q of this.K){const b=q.b;q.el.style.transform=`translate(${b.position.x.toFixed(2)}px,${b.position.y.toFixed(2)}px) rotate(${b.angle.toFixed(4)}rad) translate(${(-q.ox).toFixed(2)}px,${(-q.oy).toFixed(2)}px)`}this.noru&&this.noru()}
 hane(L){if(!window.Matter)return;this.okiru();for(const q of L){const s=q.w*q.h>3e4?1:1.1;Matter.Body.setVelocity(q.b,{x:rnd(-4,4),y:-rnd(13,18)*s*Math.min(1,.55+this.h/1400)});Matter.Body.setAngularVelocity(q.b,rnd(-.07,.07))}}
}
const top=$('#top .tsumi'),okiT=(w,h)=>MOJI.OKI(w,h,parseFloat(getComputedStyle(top).getPropertyValue('--m0')),0);
const T1=new Tsumi(top,okiT,1);
/* 駒に腰かける・のぞく子 */
{const F=[['suwaru_yuzu',0,.83,.857,25,28,4],['suwaru_aoi',9,.83,.706,26,34,3.2],['nozoku_koumori',4,.5,.98,18,17,3.6]].map(([n,i,x,fy,w,h,t])=>{const e=document.createElement('i');e.className='ko noru';e.setAttribute('aria-hidden','true');e.style.cssText=`--w:${w};--h:${h};--n:24;--t:${t}s;left:0;top:0`;e.innerHTML=`<img src="img/ko/${n}.webp" width="${w*144}" height="${h*6}" alt="">`;top.append(e);if(n[0]=='n')e.style.zIndex=0;return{e,i,x,fy,w,h}});
 const L=()=>T1.K0||(T1.K0=T1.K.slice());T1.noru=()=>{const p=sp.matches?2:3;for(const q of F){const k=L()[q.i];let x,y;if(k.b&&T1.run){const b=k.b.bounds;x=k.b.position.x+(q.x-.5)*k.w*Math.cos(k.b.angle);y=b.min.y}else{x=k.x+k.w*q.x;y=k.y}q.e.style.transform=`translate(${(x-q.w*p/2).toFixed(1)}px,${(y-q.h*p*q.fy).toFixed(1)}px)`}};T1.noru();T1.F=F}
/* 開いて少しすると、一字がことりと傾いて戻る。さわられるまで、ときどき */
if(!sizuka.matches){let k=0,f=0;const J=[1,6,10,4,0,9];addEventListener('pointerdown',()=>f=1,{once:true});const ookiku=()=>{const e=(T1.K0||T1.K)[1].el.firstElementChild;e.style.transformBox='fill-box';e.style.transformOrigin='50% 100%';e.animate([{transform:'none',easing:'ease-out'},{transform:'scale(1.06,.9)',offset:.12,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:sp.matches?'translateY(-15%) rotate(-9deg)':'translateY(-34%) rotate(-16deg)',offset:.4,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'scale(1.07,.9)',offset:.62,easing:'ease-out'},{transform:sp.matches?'translateY(-3%) rotate(2deg)':'translateY(-7%) rotate(4deg)',offset:.77,easing:'ease-in'},{transform:'none',offset:.9},{transform:'none'}],{duration:1150});(T1.K0||T1.K).forEach((q,i)=>i==1||q.el.firstElementChild.animate([{transform:'none'},{transform:`translateY(${i==0||i==2||i==6?-3.5:-1.6}%)`},{transform:'none'}],{duration:240,delay:700+Math.abs(i%5-1)*30,easing:'ease-out'}))};
 const g=()=>{if(f||T1.run)return;const r=top.getBoundingClientRect();if(!k&&!document.hidden&&r.bottom>200){k=1;ookiku();setTimeout(g,3800);return}if(!document.hidden&&r.bottom>200){const i=J[k++%6],q=T1.F&&(T1.K0||T1.K)[i],e=q.el.firstElementChild,m=i%2?1:-1;e.style.transformBox='fill-box';e.style.transformOrigin=m>0?'100% 100%':'0 100%';e.animate([{transform:'none'},{transform:`rotate(${m*7}deg)`,offset:.34,easing:'cubic-bezier(.6,0,.9,.6)'},{transform:'none',offset:.62,easing:'ease-out'},{transform:`rotate(${m*1.6}deg)`,offset:.76,easing:'ease-in'},{transform:'none',offset:.9},{transform:'none'}],{duration:760,easing:'cubic-bezier(.2,.8,.4,1)'})}setTimeout(g,k<2?1500:3600)};setTimeout(g,1100)}
kai($('#top'),()=>{});
/* 終わりの山：字が降ってきて、積もる */
const tc=$('#contact .tsumi');const okiC=(w,h)=>{const m=sp.matches,Z=[],H=m?w*.33:h*.44;let i=0;for(const[c,b,k]of[['H',1,'mi'],['e',.95,'pi'],['l',.36,'su'],['l',.36,'ka'],['o',.95,'mi'],['w',1.2,'pi'],['o',.95,'su'],['r',.7,'ka'],['l',.36,'mi'],['d',.95,'pi'],['!',.4,'su']]){const a=H*b*.86;Z.push([c,m?rnd(0,w-a):w*(.03+.94*i/11),-H*(m?1.25:1.1)*(m?i+1:1+(i*7%4))-40,a,H,k]);i++}return Z};
let T2;kai($('#contact'),on=>{if(on&&!T2){T2=new Tsumi(tc,okiC,0);matter().then(()=>{T2.okiru();for(const q of T2.K){Matter.Body.setAngularVelocity(q.b,rnd(-.05,.05))}if(sizuka.matches){for(let i=0;i<900;i++)Matter.Engine.update(T2.E,1000/120);T2.egaku();W.delete(T2.f);T2.run=0}})}});
addEventListener('load',()=>setTimeout(matter,60));top.addEventListener('pointerenter',matter,{once:true});

/* ───── 丸が、わかれる ───── */
{const wa=$('.wa'),se=$('#towa'),
 // おなじ花を、だれが受けとるか：人＝花びらの色、蜂＝蜜へのしるし、木＝ふるえ、計算機＝ます目の明るさ、コウモリ＝返ってくる声
 HB=(s,o=0)=>[0,1,2,3,4].map(i=>`<ellipse cx="0" cy="${-37*s}" rx="${27*s-o}" ry="${35*s-o}" transform="rotate(${i*72})"/>`).join(''),HANA_=(x,y,s=1)=>{let v=0;for(let i=0;i<5;i++){const t=i*72*Math.PI/180,X=x*Math.cos(t)+y*Math.sin(t),Y=-x*Math.sin(t)+y*Math.cos(t);v=Math.max(v,1-(X/(27*s))**2-((Y+37*s)/(35*s))**2)}return v},
 HANA=[['人','pi','su',C=>`<g fill="${C.da}">${HB(1)}</g><circle r="19" fill="${C.ka}"/><circle r="9" fill="${C.su}"/>`],
 ['蜂','ka','su',C=>`<g fill="${C.pi}">${HB(1)}</g><g fill="${C.su}">${HB(.6)}</g><g stroke="${C.ka}" stroke-width="3.4" stroke-linecap="round">${[...Array(15)].map((_,i)=>`<path d="M0 -20V-${i%3?31:38}" transform="rotate(${i*24-24})"/>`).join('')}</g><circle r="15" fill="${C.da}"/>`],
 ['計算機','su','ka',C=>{let t='';for(let y=-72;y<72;y+=12)for(let x=-72;x<72;x+=12){const r=Math.hypot(x+6,y+6),v=r<18?1:HANA_(x+6,y+6)*.8;if(v>.02){const a=4+7*Math.min(1,v*1.25);t+=`<rect x="${x+6-a/2}" y="${y+6-a/2}" width="${a}" height="${a}" fill="${r<18?C.da:C.ka}"/>`}}return t}],
 ['木','da','su',C=>{let t='';for(let y=-92.4;y<=59;y+=8.4){let p='';for(let x=-108;x<=108;x+=2){const v=Math.max(0,HANA_(x,y,1.02)),a=v>0?2+7*v:0;p+=(p?'L':'M')+x+' '+(y+Math.sin(x*.62)*a*.62).toFixed(1)}t+=`<path d="${p}"/>`}return`<g fill="none" stroke="${C.su}" stroke-width="3" stroke-linejoin="round">${t}</g>`}],
 ['コウモリ','mi','ka',C=>`<g fill="none" stroke="${C.ka}" stroke-width="3">${[1.12,.9,.68].map((s,i)=>`<g opacity="${1-i*.06}" stroke-dasharray="${i?'2 7':'none'}" stroke-linecap="round" stroke-width="${i?4.5:3}">${HB(s)}</g>`).join('')}</g><circle r="7" fill="${C.pi}"/>`]];
 let Q=[],B,n=0,te=null;const waku=()=>{const w=wa.clientWidth,h=wa.clientHeight;B=sp.matches?{x:0,y:44,w,h:h-44}:{x:0,y:0,w:w-Math.min(400,w*.3)-Math.max(40,w*.06),h:h-w*.137-Math.max(70,w*.055)};if(!sp.matches){B.h=Math.max(B.h,300);if(w/h>2){B.x=w*.6;B.w=w*.39;B.y=h*.33;B.h=h*.65}}};
 const maku=(x,y,r,i)=>{const e=document.createElement('i');e.className='maru';const[na,c,j,z]=HANA[i%5];e.style.background=C[c];e.innerHTML=`<svg viewBox="-100 -100 200 200" aria-hidden="true"><g transform="translate(0 -14) scale(.94)">${z(C)}</g></svg><b style="color:${C[j]}">${na}</b>`;wa.append(e);const q={e,x,y,vx:0,vy:0,r,m:r,k:0,a:0,va:0,b:e.lastChild};q.r=r*.2;e.q=q;Q.push(q);return q};
 const hajime=()=>{waku();Q.forEach(q=>q.e.remove());Q=[];n=0;maku(B.x+B.w*.5,B.y+B.h*.52,Math.min(B.w,B.h)*.46,0).r=Math.min(B.w,B.h)*.46};
 const wakeru=(q,ax=1,ay=0)=>{if(Q.length>=16){hajime();const z=Q[0];z.r*=.3;ugoke(f);return}const m=q.m*.735,l=Math.hypot(ax,ay)||1;ax/=l;ay/=l;const z=maku(q.x+ax*m*.5,q.y+ay*m*.5,m,++n);z.r=m*.8;q.m=m;z.vx=ax*420;z.vy=ay*420;q.vx=-ax*420;q.vy=-ay*420;q.va=-1.6;z.va=1.6;ugoke(f)};
 const f=d=>{let v=0;for(const q of Q){if(te&&te.q==q){q.vx=(te.x-q.x)*14;q.vy=(te.y-q.y)*14}q.r+=(q.m-q.r)*Math.min(1,d*11);const g=Math.exp(-d*1.5);q.vx*=g;q.vy*=g;q.va*=g;const s=Math.hypot(q.vx,q.vy);if(s>1600){q.vx*=1600/s;q.vy*=1600/s}q.x+=q.vx*d;q.y+=q.vy*d;q.va-=q.a*9*d;q.va*=Math.exp(-d*1.6);q.a+=q.va*d+(q.vx*d)/q.r*.12;const x0=B.x+q.r*.98,x1=B.x+B.w-q.r*.98,y0=B.y+q.r*.98,y1=B.y+B.h-q.r*.98;if(q.x<x0){q.x=x0;q.vx=Math.abs(q.vx)*.7}if(q.x>x1){q.x=x1;q.vx=-Math.abs(q.vx)*.7}if(q.y<y0){q.y=y0;q.vy=Math.abs(q.vy)*.7}if(q.y>y1){q.y=y1;q.vy=-Math.abs(q.vy)*.7}v=Math.max(v,Math.hypot(q.vx,q.vy),Math.abs(q.m-q.r)*8,Math.abs(q.a)*60,Math.abs(q.va)*20)}
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const a=Q[i],b=Q[j],x=b.x-a.x,y=b.y-a.y,l=Math.hypot(x,y)||1,o=a.r+b.r-l;if(o>0){const u=x/l,w=y/l,s=a.m*a.m+b.m*b.m,p=o*.5;a.x-=u*p*b.m*b.m/s;a.y-=w*p*b.m*b.m/s;b.x+=u*p*a.m*a.m/s;b.y+=w*p*a.m*a.m/s;const k=(b.vx-a.vx)*u+(b.vy-a.vy)*w;if(k<0){const z=-1.7*k/s;a.vx-=z*b.m*b.m*u;a.vy-=z*b.m*b.m*w;b.vx+=z*a.m*a.m*u;b.vy+=z*a.m*a.m*w}}}
  for(const q of Q)q.e.style.transform=`translate(${(q.x-240).toFixed(1)}px,${(q.y-240).toFixed(1)}px) rotate(${q.a.toFixed(3)}rad) scale(${(q.r/240).toFixed(4)})`;for(const q of Q)if(q.s!=(q.r<44))q.b.style.visibility=(q.s=q.r<44)?'hidden':'';return te||v>3?undefined:false};
 hajime();ugoke(f);let mita=0;kai(se,on=>{if(on&&!mita){mita=1;if(sizuka.matches){[0,1,2].forEach(()=>wakeru(Q[Q.length-1],1,.6));return}setTimeout(()=>wakeru(Q[0],1,.35),700);setTimeout(()=>wakeru(Q[1],-.2,1),1250)}});
 const xy=e=>{const r=wa.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 tsukamu(wa,{koko:e=>e.target.q,hajime:(p,e)=>{const[x,y]=xy(e);te={q:p.t.q,x,y};wa.append(p.t);ugoke(f)},ugoku:(a,b,e)=>{[te.x,te.y]=xy(e)},hanasu:()=>{te=null},osu:(e,p)=>{const[x,y]=xy(e),q=p.t.q;wakeru(q,x-q.x||1,y-q.y)}});
 kagi(wa,()=>wakeru(Q.reduce((a,b)=>b.m>a.m?b:a),rnd(-1,1),rnd(-1,1)));se._r=()=>{const k=Q.length;hajime();for(let i=1;i<Math.min(k,4);i++)wakeru(Q[0],rnd(-1,1),1);ugoke(f)}}

/* ───── ひとつの絵を、四つの道具で替える：P＝見える色、M＝意味、R＝結ぶ線、E＝まわり ───── */
{const se=$('#sengen'),G=$('.gara'),KE=$('.ke',G),sv=$('.e_',G),LI=$('.sen',sv),NS='http://www.w3.org/2000/svg',S={P:0,M:0,R:0,E:0},DA=$('.dare',G);
 const el=(n,a,o)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);o&&o.append(e);return e};
 const NA=['花','木','石','川'],
 // 意味の絵印（まん中 0,0・±46）。一＝ヒラリ（蜜・卵をうむ葉・ひなた・水飲み場）、二＝トキ（咲く月・年輪・化石・流れる時）、三＝クン（匂い・足あと・行った方・とぎれる所）。[形, 線の太さ（0＝塗り）]
 IMI=[0,[['M0 -46C22 -16 34 0 34 14A34 32 0 0 1 -34 14C-34 0 -22 -16 0 -46z',0],['M-42 42C-54 -14 -10 -48 46 -44C50 10 14 54 -30 34L10 -8L-34 28z',0],['M-19 0A19 19 0 1 1 19 0A19 19 0 1 1 -19 0zM-5 -46h10v16h-10zM-5 30h10v16h-10zM-46 -5h16v10h-16zM30 -5h16v10h-16zM-36 -29l7 -7l11 11l-7 7zM29 -36l7 7l-11 11l-7 -7zM-29 36l-7 -7l11 -11l7 7zM36 29l-7 7l-11 -11l7 -7z',0],['M-52 -22C-40 -6 -34 2 -34 12A18 18 0 0 1 -70 12C-70 2 -64 -6 -52 -22zM0 -40C16 -18 24 -4 24 8A24 24 0 0 1 -24 8C-24 -4 -16 -18 0 -40zM52 -22C64 -6 70 2 70 12A18 18 0 0 1 34 12C34 2 40 -6 52 -22z',0]],
 [['M10 -46A46 46 0 1 0 44 24A38 38 0 1 1 10 -46z',0],['M-44 0A44 44 0 1 1 44 0A44 44 0 1 1 -44 0zM-28 2A28 27 0 1 1 28 2A28 27 0 1 1 -28 2zM-13 3A13 12 0 1 1 13 3A13 12 0 1 1 -13 3zM0 4v.1',8],['M2 2C4 -6 -10 -8 -13 2C-17 18 10 24 20 8C32 -14 6 -34 -16 -28C-44 -20 -46 16 -26 32C-6 46 26 44 42 24',9],['M-36 -46H36V-36C36 -16 12 -10 8 0C12 10 36 16 36 36V46H-36V36C-36 16 -12 10 -8 0C-12 -10 -36 -16 -36 -36z',0]],
 [['M-26 42C-44 20 -8 6 -26 -16C-34 -28 -26 -38 -20 -44M4 42C-14 20 22 6 4 -16C-4 -28 4 -38 10 -44M34 42C16 20 52 6 34 -16C26 -28 34 -38 40 -44',9],['M0 0C16 0 32 20 30 34C26 46 12 40 0 40C-12 40 -26 46 -30 34C-32 20 -16 0 0 0zM-34 -8m-10 0a10 14 0 1 0 20 0a10 14 0 1 0 -20 0zM-13 -28m-10 0a10 15 0 1 0 20 0a10 15 0 1 0 -20 0zM13 -28m-10 0a10 15 0 1 0 20 0a10 15 0 1 0 -20 0zM34 -8m-10 0a10 14 0 1 0 20 0a10 14 0 1 0 -20 0z',0],['M-46 -12H6V-38L46 0L6 38V12H-46z',0],['M-34 -34L34 34M34 -34L-34 34',15]]],
 // 字と絵印の置き方：丸・三角・門・川 [字の小ささ, 字の x,y, 絵印の x,y, 絵印の大きさ]（幅 a・高さ b の割合）
 OKI=[[.6,0,-.5,0,.3,.0098],[.64,0,-.06,0,.6,.0063],[.6,0,-.44,0,.36,.0098],[1,0,0,0,.12,.0105]],IRO=[['da','mi','ka','ka'],['ka','da','mi','da'],['ka','ka','ka','ka'],['da','mi','ka','ka']],MUSU=[[],[[0,1],[1,2]],[[0,1],[1,2],[0,2]],[[0,3],[1,3],[2,3]]];
 let w,h,B=[],sawa=0;
 // 形：0 丸・1 三角・2 上の丸い門・3 波の帯
 const kata=(i,a,b)=>i==0?`M${-a} 0A${a} ${a} 0 1 1 ${a} 0A${a} ${a} 0 1 1 ${-a} 0z`:i==1?`M0 ${-b}L${a} ${b}H${-a}z`:i==2?`M${-a} ${b}V${a-b}A${a} ${a} 0 0 1 ${a} ${a-b}V${b}z`:(()=>{const n=6,d=a*2/n;let t=`M${-a} ${-b*.45}`;for(let k=0;k<n;k++)t+=`q${d/2} ${k%2?b*.95:-b*.95} ${d} 0`;t+=`V${b*1.0}`;for(let k=0;k<n;k++)t+=`q${-d/2} ${k%2?b*.95:-b*.95} ${-d} 0`;return t+'z'})();
 const moyo=(i,a,b,k)=>{let t='';const A=Math.max(a,b)*1.1;if(k==1){if(i==0)return[.78,.52,.26].map(r=>`M${-a*r} 0A${a*r} ${a*r} 0 1 1 ${a*r} 0A${a*r} ${a*r} 0 1 1 ${-a*r} 0z`).join('');const g=A/(i==3?7:4.5);for(let y=-A;y<A;y+=g*2)t+=i==2?`M${-A} ${y}h${2*A}v${g}h${-2*A}z`:`M${y-A} ${A}l${2*A} ${-2*A}h${g}l${-2*A} ${2*A}z`;return t}
  const g=Math.max(11,A/(i==3?16:6.5));for(let y=-A,n=0;y<A;y+=g,n++)t+=i%2?`M${-A} ${y}h${2*A}v${g*(i==1?.5:.28)}h${-2*A}z`:'';if(i%2)return t;for(let y=-A,n=0;y<A;y+=g,n++)for(let x=-A+(n%2)*g/2;x<A;x+=g){const r=g*(i?.2:.3);t+=`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`}return t};
 const haikei=(n)=>{const V=el('svg',{viewBox:`0 0 ${w} ${h}`,width:w,height:h}),r=(x,y,W,H,f)=>el('rect',{x,y,width:W,height:H,fill:C[f]},V),g=h*.86;r(0,0,w,h,n==1?'su':'pi');let q=7;const z=()=>(q=(q*16807)%2147483647)/2147483647;
  if(n==1){for(let i=0;i<(w>500?70:46);i++){const s=1.5+z()*z()*6;el('circle',{cx:z()*w,cy:z()*g,r:s,fill:C.ka},V)}r(0,g,w,h,'mi')}
  if(n==2){const d=w>500?30:19;for(let y=-1;y<h/d/2.6+1;y++)for(let x=-2;x<w/d+4;x++){const X=x*d+(y%2)*d/2+z()*6,Y=y*d*2.6+z()*d;el('path',{d:`M${X} ${Y}l${-d*.42} ${d*1.5}`,stroke:C.su,'stroke-width':w>500?4:3,'stroke-linecap':'round'},V)}r(0,g,w,h,'su')}
  if(n==3){let x=-6,i=0;while(x<w){const W=w*(.11+z()*.1),H=h*(.34+z()*.46);r(x,g-H,W,H+9,i%3==1?'mi':'su');const u=Math.max(9,w*.021);for(let Y=g-H+u;Y<g-u;Y+=u*2)for(let X=x+u*.8;X<x+W-u;X+=u*1.8)z()>.3&&r(X,Y,u*.9,u,i%3==1?'ka':'pi');x+=W+3;i++}r(0,g,w,h,'su')}
  if(n==0)r(0,g,w,h,'su');return V};
 const mawari=(anim)=>{const d=document.createElement('div');d.append(haikei(S.E));KE.append(d);const mae=[...KE.children].slice(0,-1);if(!anim||sizuka.matches){mae.forEach(e=>e.remove());return}d.animate([{clipPath:'circle(4% at 88% 100%)'},{clipPath:'circle(150% at 88% 100%)'}],{duration:620,easing:'cubic-bezier(.3,.1,.2,1)'}).onfinish=()=>mae.forEach(e=>e.remove())};
 const iro=()=>B.forEach((q,i)=>{const c=IRO[S.P][i];q.men.style.fill=C[c];q.y1.style.opacity=S.P==1||S.P==3&&i>1?1:.004;q.y2.style.opacity=S.P==2?1:.004;q.y1.style.fill=C[S.P==3?['da','ka','pi','mi'][i]:['da','ka','da','ka'][i]];q.ji.style.fill=q.im.style.color=C[c=='mi'?'ka':'su'];q.ji.style.stroke=q.im.style.stroke=C[c]});
 const haneru=(q,i,K,o={})=>{if(!sizuka.matches)q.naka.animate(K,{duration:420,delay:i*55,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'backwards',...o})};
 const okinaoshi=(q,n)=>{const m=q.m,[s,x,y,X,Y,k]=OKI[n],I=q.im;q.g.dataset.m=m;q.ji.setAttribute('transform',m?`translate(${x*q.a} ${y*q.b}) scale(${s})`:'');I.replaceChildren();if(!m)return;if(n==3)q.ji.setAttribute('transform',`translate(${-q.b} 0)`);const[d,W]=IMI[m][n],z=k*(n==3?q.b*1.15:n==1?q.b:q.a);I.setAttribute('transform',`translate(${n==3?q.b*.98:X*q.a} ${Y*q.b}) scale(${z.toFixed(3)})`);if(W){el('path',{d,fill:'none','stroke-width':W+15,'stroke-linecap':'round','stroke-linejoin':'round'},I);el('path',{d,fill:'none',style:'stroke:currentColor','stroke-width':W,'stroke-linecap':'round','stroke-linejoin':'round'},I)}else el('path',{d,fill:'currentColor','stroke-width':15,'stroke-linejoin':'round','paint-order':'stroke'},I)};
 const nazuke=(q,i,m,n=B.indexOf(q))=>{q.m=m;const f=()=>okinaoshi(q,n);if(sizuka.matches)return f();q.jg.animate([{transform:'scaleY(1)'},{transform:'scaleY(0)'}],{duration:90,delay:i*60,fill:'backwards',easing:'ease-in'}).onfinish=()=>{f();q.jg.animate([{transform:'scaleY(0)'},{transform:'scaleY(1.25)',offset:.5},{transform:'none'}],{duration:330,easing:'ease-out'})}};
 const senhiku=()=>{for(const l of LI.children){const a=B[l.a],b=B[l.b],x=b.x-a.x,y=(l.b==3?b.y:b.y)-a.y,X=l.b==3?a.x+x*.35:b.x;for(const e of l.children)if(e.tagName=='line'){e.setAttribute('x1',a.x);e.setAttribute('y1',a.y);e.setAttribute('x2',X);e.setAttribute('y2',b.y)}l.lastChild.setAttribute('cx',a.x+(X-a.x)*l.t);l.lastChild.setAttribute('cy',a.y+y*l.t)}};
 const musubu=anim=>{LI.replaceChildren();const k=w>500?1:.55;MUSU[S.R].forEach(([a,b],i)=>{const g=el('g',{},LI);g.a=a;g.b=b;g.t=.5;for(const[c,W]of[['su',24],['ka',12]]){const l=el('line',{stroke:C[c],'stroke-width':W*k,'stroke-linecap':'round',pathLength:1},g);if(anim&&!sizuka.matches){l.style.strokeDasharray='1 1';l.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:340,delay:i*70,fill:'backwards',easing:'ease-out'}).onfinish=()=>l.style.strokeDasharray=''}}el('circle',{r:13*k,fill:C.da,stroke:C.su,'stroke-width':5*k},g)});senhiku();if(anim){const N=new Set(MUSU[S.R].flat());[...N].forEach(i=>haneru(B[i],i,[{transform:'none'},{transform:'scale(1.09)'},{transform:'none'}]));if(!sizuka.matches&&N.size){nami=1.9;ugoke(f)}}};
 let nami=0;
 const f=d=>{let u=0;for(const q of B){if(!q.te){q.vx+=((q.tx-q.x)*130-q.vx*15)*d;q.vy+=((q.ty-q.y)*130-q.vy*15)*d;q.x+=q.vx*d;q.y+=q.vy*d;if(Math.hypot(q.vx,q.vy)>2||Math.hypot(q.tx-q.x,q.ty-q.y)>.4)u=1;else{q.x=q.tx;q.y=q.ty}}else u=1;q.g.setAttribute('transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`)}
  if(nami>0){nami-=d;u=1;[...LI.children].forEach((l,i)=>l.t=.5+.32*Math.sin((1.9-Math.max(0,nami))*6.6+i)*Math.min(1,Math.max(0,nami)))}senhiku();return u?undefined:false};
 const kumu=()=>{const r=KE.getBoundingClientRect();w=Math.round(r.width);h=Math.round(r.height);sv.setAttribute('viewBox',`0 0 ${w} ${h}`);const t=w<h*1.05,s=Math.min(w,h);const Z=t?[[.3,.24,w*.235,w*.235],[.765,.46,w*.195,w*.2],[.23,.63,w*.14,Math.min(w*.18,h*.125)],[.5,.865,w*.53,h*.066]]:[[.19,.34,w*.158,w*.158],[.52,.47,w*.142,h*.225],[.845,.32,w*.112,h*.205],[.5,.855,w*.53,h*.09]];
  const o=$('.mono_',sv);o.replaceChildren();B=Z.map(([x,y,a,b],i)=>{const g=el('g',{class:'mono',tabindex:-1},o),naka=el('g',{class:'naka'},g),d=kata(i,a,b),c=el('clipPath',{id:'kt'+i},naka);el('path',{d},c);const men=el('path',{d,class:'men'},naka),y1=el('path',{d:moyo(i,a,b,1),class:'yo','fill-rule':'evenodd','clip-path':`url(#kt${i})`},naka),y2=el('path',{d:moyo(i,a,b,2),class:'yo','clip-path':`url(#kt${i})`,fill:C.su},naka),jg=el('g',{class:'naka'},naka),z=i==3?b*1.9:i==1?a*.78:i==2?a*1.15:a*1.02,ji=el('text',{'text-anchor':'middle','font-size':z,y:z*.36+(i==1?b*.36:i==3?b*.28:0),'stroke-width':z*.2},jg);const im=el('g',{class:'im'},jg);ji.textContent=NA[i];return{g,naka,men,y1,y2,jg,ji,im,x:x*w,y:y*h,tx:x*w,ty:y*h,vx:0,vy:0,a,b,m:S.M}});
  B.forEach((q,i)=>{q.g.setAttribute('transform',`translate(${q.x} ${q.y})`);okinaoshi(q,i)});iro();musubu(0);mawari(0)};
 const shirushi=K=>$$(`[data-k=${K}]`,se).forEach(b=>{b.style.setProperty('--n',S[K]);$$('.ten i',b).forEach((e,i)=>e.classList.toggle('on',i==S[K]-1));if(!sizuka.matches&&b.closest('.dai4,.siki'))b.firstElementChild.animate([{transform:'none'},{transform:'scale(1.35) rotate(-8deg)'},{transform:'none'}],{duration:380,easing:'cubic-bezier(.3,1.5,.5,1)'})});
 const HI=$$('.hito_',DA),dare=K=>{const n=K+S[K];DA.className=n=='E3'?'dare':'dare iru_ t'+K;for(const p of HI){const o=p.dataset.d==n;if(o==p.classList.contains('on'))continue;p.classList.toggle('on',o);if(o&&!sizuka.matches){p.firstElementChild.animate([{transform:'translateY(70%)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,1.5,.5,1)'})}}};
 const kaeru=K=>{S[K]=S[K]%3+1;dare(K);if(K=='P'){iro();B.forEach((q,i)=>haneru(q,i,[{transform:'scale(.9)'},{transform:'none'}]))}if(K=='M')B.forEach((q,i)=>nazuke(q,i,S.M));if(K=='R')musubu(1);if(K=='E')mawari(1);shirushi(K)};
 kumu();new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();HI.forEach(p=>p.firstElementChild.decode().catch(()=>{}));if(!sizuka.matches){const Z=[{transform:'none'},{transform:'scale(1.001)'}];setTimeout(()=>[...B.map(q=>q.naka),...B.map(q=>q.jg),...HI.map(p=>p.firstElementChild),...$$('.dai4 b',G)].forEach(e=>e.animate(Z,60)),200)}}}),{rootMargin:'100% 0px'}).observe(G);$$('[data-k]',se).forEach(b=>b.addEventListener('click',()=>{sawa=1;kaeru(b.dataset.k)}));
 // はじめて見えたら、四つを一度ずつやってみせる
 sasoi(G,()=>[...'PMRE'].forEach((K,i)=>setTimeout(()=>sawa||kaeru(K),i*2700)),500);
 // 物はつかめる。結んであると、つられて動く。押すと、その物の意味だけ替わる
 let te=0;tsukamu(sv,{koko:e=>e.target.closest('.mono')&&(sawa=1),hajime:(p,e)=>{te=B.find(q=>q.g==p.t.closest('.mono'));if(!te)return false;te.te=1;te.x0=te.x;te.y0=te.y;B.forEach(q=>{q.hx=q.tx;q.hy=q.ty});ugoke(f)},ugoku:(dx,dy)=>{te.x=R(0,w,te.x0+dx);te.y=R(0,h,te.y0+dy);const i=B.indexOf(te);for(const[a,b]of MUSU[S.R]){const o=a==i?B[b]:b==i?B[a]:0;if(o&&o!=B[3]){o.tx=R(0,w,o.hx+(te.x-te.x0)*.4);o.ty=R(0,h,o.hy+(te.y-te.y0)*.4)}}},hanasu:()=>{B.forEach(q=>{if(q!=te){q.tx=q.hx;q.ty=q.hy}});te.te=0;te.tx=R(te.a*.6,w-te.a*.6,te.x);te.ty=R(te.b*.6,h-te.b*.6,te.y);if(te==B[3]){te.tx=te.x0;te.ty=te.y0}te.vx=te.vy=0;te=0;ugoke(f)},osu:(e,p)=>{const q=B.find(q=>q.g==p.t.closest('.mono'));if(q)nazuke(q,0,(q.m+1)%4)}});
 se._r=()=>{const r=KE.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>90)kumu()}}

/* ───── こびっとの扉 ───── */
{const D=$$('.tobira'),hira=b=>{const v=b.getAttribute('aria-pressed')!='true';if(v&&sp.matches)D.forEach(e=>e==b||e.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',v)};D.forEach(b=>b.addEventListener('click',()=>hira(b)));let i=-1;$('.hana').addEventListener('click',()=>{const A=D.filter(b=>b.getAttribute('aria-pressed')!='true');if(!A.length){D.forEach((b,i)=>setTimeout(()=>b.setAttribute('aria-pressed','false'),i*35));return}const b=A[Math.random()*A.length|0];hira(b);const r=b.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)b.scrollIntoView({block:'center',behavior:'smooth'})});sasoi($('.to'),()=>D[1].animate([{transform:'none'},{transform:'rotateY(48deg)',easing:'cubic-bezier(.5,0,.2,1)'},{transform:'none'}],{duration:760,easing:'cubic-bezier(.3,1.3,.5,1)'}))}

/* ───── 引き戸 ───── */
{const H=$('.hikido'),D=$$('.do',H);const hiro=k=>D.forEach((d,i)=>{d.classList.toggle('hiroi',i==k)});
 D.forEach((d,i)=>{d.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&!sp.matches&&hiro(i));d.addEventListener('focusin',()=>hiro(i));
});
 // 町の絵：板が一枚ずつ返って、別の目の見え方になる
 const N=7,K=$$('.kaeshi',H),tate=b=>{const e=$('.e2',b);if(e.t)return;e.t=1;const m=$('img',e),B=new Image;B.src=m.dataset.b;m.loading='eager';Promise.all([m.decode(),B.decode()]).then(()=>{const F=document.createDocumentFragment();for(let i=0;i<N;i++){const s=document.createElement('span');s.className='mai';s.style.setProperty('--i',i);for(const u of[m.src,B.src]){const f=document.createElement('span'),g=new Image;g.src=u;g.alt='';f.append(g);s.append(f)}F.append(s)}e.style.setProperty('--n',N);e.append(F);requestAnimationFrame(()=>requestAnimationFrame(()=>m.remove()))}).catch(()=>{e.t=0})},kae=(b,v)=>{tate(b);b.setAttribute('aria-pressed',v)},ima_=b=>b.getAttribute('aria-pressed')=='true';let sawa=0;
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);tate(e.target)}}),{rootMargin:'90% 0px'});K.forEach((b,i)=>{o.observe(b);b.addEventListener('click',()=>{sawa=1;b.s=1;kae(b,!ima_(b))});b.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'){sawa=b.s=1;kae(b,true)}});b.addEventListener('pointerleave',e=>e.pointerType=='mouse'&&kae(b,false));
  sasoi(b,()=>{if(b.s||(sawa&&!sp.matches))return;kae(b,true);setTimeout(()=>b.s||kae(b,false),1700)},sp.matches?350:500+i*260)});
 H.addEventListener('pointerleave',()=>hiro(-1))}

/* ───── ぶらさがる四つ：振り子 ───── */
{const se=$('#sakuhin'),P=$$('.himo').map((e,i)=>({e,k:$('.kata',e),a:0,v:0,l:1,te:0,i}));let on=0,sy=scrollY;
 const f=d=>{let u=0;for(const p of P){if(p.te){p.v=(p.m-p.a)*16}else p.v+=(-9.6*(1+p.i*.09)*Math.sin(p.a)-p.v*3.1)*d;p.a=R(-1,1,p.a+p.v*d);p.e.style.transform=`rotate(${p.a.toFixed(4)}rad)`;if(p.te||Math.abs(p.v)>.004||Math.abs(p.a)>.004)u=1}return u&&on?undefined:false};
 P.forEach(p=>{const nagasa=()=>{const r=p.e.getBoundingClientRect(),o=parseFloat(getComputedStyle(p.e).transformOrigin.split(' ')[1]);return p.e.offsetHeight-p.k.offsetHeight/2-o};let a0,L;tsukamu(p.k,{hajime:()=>{L=nagasa();a0=p.a;p.te=1;p.m=p.a;ugoke(f)},ugoku:dx=>{p.m=a0-dx/L},hanasu:vx=>{p.te=0;p.v=R(-4,4,-vx*1000/L);ugoke(f)}});p.k.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'&&!p.te&&Math.abs(p.v)<.3){const r=p.k.getBoundingClientRect();p.v+=e.clientX<r.left+r.width/2?-.5:.5;ugoke(f)}})});
 kai(se,v=>{on=v;if(v&&!sizuka.matches){P.forEach((p,i)=>p.v+=(i%2?-1:1)*(.2-.02*i));ugoke(f)}});
 addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(on&&!sizuka.matches){P.forEach((p,i)=>p.v+=R(-60,60,d)*(i%2?-1:1)*.0006);ugoke(f)}},{passive:true})}

/* ───── 本：手にとって回す ───── */
$$('.satsu').forEach((b,i)=>{b.parentElement.querySelector('.kaesu').addEventListener('click',()=>b.click());let r=0,v=0,m=0,r0=0;const s=()=>b.style.setProperty('--r',r.toFixed(2)+'deg'),f=d=>{v+=((m-r)*70-v*10.5)*d;r+=v*d;s();if(Math.abs(v)<.4&&Math.abs(m-r)<.2){r=m;s();return false}},ur=()=>b.setAttribute('aria-pressed',(Math.round(m/180)&1)?'true':'false');
 tsukamu(b,{hajime:()=>{r0=r;W.delete(f)},ugoku:dx=>{r=r0+dx/b.offsetWidth*165;s()},hanasu:vx=>{v=R(-900,900,vx*1000/b.offsetWidth*165);m=Math.round((r+v*.16)/180)*180;ur();ugoke(f)}});
 b.addEventListener('click',()=>{m=Math.round(m/180)*180+180;ur();ugoke(f)});b.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'&&Math.abs(v)<1&&Math.abs(m-r)<1){v=150;ugoke(f)}});
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting&&!sizuka.matches){o.disconnect();setTimeout(()=>{if(!m){v=-260-30*i;ugoke(f)}},260+i*170)}}),{threshold:.45}).observe(b)});

/* ───── 研究：小さな図形を、大きな枠へはめる ───── */
{const w=$('.waku'),z=$('.zu',w),L=$$('#kenkyu li[data-i]');let n=-1;const J=['pi','da','ka','su'],V=[['da','su'],['ka','su'],['da','mi'],['da','ka']];
 const hame=(i,tobu)=>{if(i==n)return;n=i;const s=$('svg',L[i]),r=s.getBoundingClientRect(),c=s.cloneNode(true);z.replaceChildren(c);w.style.background=C[J[i]];w.style.setProperty('--iro',C[V[i][0]]);w.style.setProperty('--sumi',C[V[i][1]]);$('h2',w).style.color=C[{pi:'su',da:'su',ka:'mi',su:'pi'}[J[i]]];L.forEach((l,j)=>j==i?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));
  if(sizuka.matches)return;const q=c.getBoundingClientRect();if(tobu&&!sp.matches){w.style.overflow='visible';w.style.zIndex=5;c.animate([{transform:`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${r.width/q.width})`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.25,1.2,.4,1)'}).onfinish=()=>{w.style.overflow='';w.style.zIndex=''}}else c.animate([{transform:'scale(.72) rotate(-14deg)'},{transform:'none'}],{duration:380,easing:'cubic-bezier(.25,1.5,.4,1)'})};
 hame(0);L.forEach((l,i)=>{const b=$('.chi',l);b.addEventListener('click',()=>hame(i,1));l.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&hame(i,1));l.addEventListener('focusin',()=>hame(i,1))});
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)hame(+e.target.dataset.i)}),{rootMargin:sp.matches?'-56% 0px -36%':'-34% 0px -56%'});L.forEach(l=>o.observe(l))}

/* ───── 制作：駒を押すと大きい所へ。空いた所のとなりは、すべらせられる ───── */
{const B=$('.ban'),K=$$('.koma',B),A=$('.ana',B);let n,P,G,dai=0;
 const oku=()=>{K.forEach((e,i)=>{e.classList.toggle('oki',i==dai);e.style.setProperty('--s',i==dai?2:1);e.style.setProperty('--c',P[i][0]);e.style.setProperty('--r',P[i][1]);$('.osu',e).setAttribute('aria-label',$('h3',e).textContent+(i==dai?'の駒を、小さくする':'の駒を、大きい所へ'))});A.style.setProperty('--c',G[0]);A.style.setProperty('--r',G[1])};
 const sho=()=>{const m=sp.matches?2:3;if(m==n)return;n=m;dai=0;P=n==3?[[0,0],[2,0],[2,1],[0,2],[2,2]]:[[0,0],[0,1],[1,1],[0,2],[1,2]];G=[1,2];oku()};sho();B._r=sho;
 const ue=(...L)=>K.forEach((e,i)=>e.style.zIndex=L.includes(i)?6-L.indexOf(i):'');
 const osu=i=>{if(i==dai)i=(dai+1)%5;const o=dai,p=P[i];ue(i,o);dai=i;if(n==3){P[o]=G;G=p}else P[o]=p;P[i]=[0,0];oku()};
 const tonari=i=>n==3&&i!=dai&&Math.abs(P[i][0]-G[0])+Math.abs(P[i][1]-G[1])==1,yose=i=>{const p=P[i];P[i]=G;G=p;ue(i);oku()};
 K.forEach((e,i)=>{const b=$('.osu',e);b.addEventListener('click',()=>osu(i));let t=null,q=0;tsukamu(b,{hajime:()=>{ue(i);t=tonari(i)?[G[0]-P[i][0],G[1]-P[i][1]]:[0,0];q=0;e.getAnimations().forEach(a=>a.finish())},ugoku:(dx,dy)=>{const w=e.offsetWidth,h=e.offsetHeight,[u,v]=t;q=u?R(-.03,1,dx*u/w):v?R(-.03,1,dy*v/h):0;e.style.transform=`translate(${u?u*q*w:R(-12,12,dx*.1)}px,${v?v*q*h:R(-12,12,dy*.1)}px)`},hanasu:(vx,vy)=>{const m=e.style.transform;const s=vx*t[0]+vy*t[1],iku=(t[0]||t[1])&&(q>.33||q>.05&&s>.5);const w=e.offsetWidth,h=e.offsetHeight,x=t[0]*w,y=t[1]*h;e.style.transform='';if(iku){e.style.transition='none';yose(i);e.offsetWidth;e.style.transition='';e.animate([{transform:`translate(${x*(q-1)}px,${y*(q-1)}px)`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.4,.5,1)'})}else e.animate([{transform:m},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.6,.5,1)'})}})});
 sasoi(B,()=>{const i=K.findIndex((_,i)=>tonari(i)),e=K[i<0?1:i],t=i<0?[-.5,0]:[G[0]-P[i][0],G[1]-P[i][1]];e.style.zIndex=4;e.animate([{transform:'none'},{transform:`translate(${t[0]*26}px,${t[1]*26}px)`,easing:'cubic-bezier(.5,0,.2,1)'},{transform:'none'}],{duration:620,easing:'cubic-bezier(.3,1.4,.5,1)'})})}

/* ───── 十の三角：はじくと跳ねて、弦が鳴る ───── */
{const D=[196,220,261.6,293.7,329.6,392,440,523.3,587.3,659.3],NA=[.98,.9,.82,.74,.66,.58,.52,.45,.39,.33],B=$$('.ken button'),buf=[];
 // 弦の音を計算で作り、短い WAV にしておく（押した時に待たせない）
 const oto=i=>{if(buf[i])return buf[i];const sr=32000,N=Math.round(sr/D[i]),l=sr*1.7|0,d=new DataView(new ArrayBuffer(44+l*2)),z=new Float32Array(N),T=(p,s)=>[...s].forEach((c,j)=>d.setUint8(p+j,c.charCodeAt(0)));T(0,'RIFF');d.setUint32(4,36+l*2,true);T(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,sr,true);d.setUint32(28,sr*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);T(36,'data');d.setUint32(40,l*2,true);
  let y=0;for(let j=0;j<N;j++){y+=(Math.random()*2-1-y)*.42;z[j]=y}for(let j=0,p=0;j<l;j++){const q=(p+1)%N;d.setInt16(44+j*2,R(-1,1,z[p]*.6*Math.min(1,(l-j)/7000))*32767,true);z[p]=(z[p]*.52+z[q]*.48)*.9968;p=q}
  const a=new Audio(URL.createObjectURL(new Blob([d],{type:'audio/wav'})));a.preload='auto';return buf[i]=a};
 const naru=i=>{const a=oto(i);a.currentTime=0;a.play().catch(()=>{})};
 const S=B.map((b,i)=>{const s=$('svg',b);s.style.setProperty('--l',NA[i]);let y=0,v=0,q=0,qv=0;const f=d=>{v+=2600*d;y+=v*d;if(y>0){y=0;if(v>120){qv+=v*.012;v*=-.42}else v=0}qv+=(-q*420-qv*16)*d;q+=qv*d;s.style.transform=`translateY(${y.toFixed(1)}px) scale(${(1+q*.35).toFixed(3)},${(1-q*.5).toFixed(3)})`;if(!v&&!y&&Math.abs(q)<.002&&Math.abs(qv)<.02){s.style.transform='';return false}};return p=>{v=-p;y=Math.min(y,-.1);ugoke(f)}});
 let naze=0;B.forEach((b,i)=>{const n=()=>{S[i](sp.matches?520:760);naru(i)};b.addEventListener('pointerdown',n);b.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();n()}})});
 $('.ken').addEventListener('pointermove',e=>{if(!e.buttons)return;const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.ken button');if(t&&t!=naze){naze&&(naru(B.indexOf(t)),S[B.indexOf(t)](620));naze=t}});addEventListener('pointerup',()=>naze=0);
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!sizuka.matches)S.forEach((s,i)=>setTimeout(()=>s(420),i*70));if(e.isIntersecting){D.forEach((_,i)=>setTimeout(()=>oto(i),900+i*40));}}),{threshold:.6}).observe($('.ken'))}

/* スマホ：長い文は、最初の段だけ。押すと続きがひらく */
$$('.tsuzuki').forEach(b=>b.addEventListener('click',()=>{b.parentElement.classList.add('hiraita');b.setAttribute('aria-expanded','true');const n=b.parentElement.querySelectorAll('p,dl>div')[1];n.tabIndex=-1;n.focus({preventScroll:true})}));

/* 略歴の帯 */
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('mi_ta');o.disconnect()}}),{threshold:.2}).observe($('.ryaku'));

/* ───── のぞく穴 ───── */
{const B=$('.kabe'),A=$$('.ana_',B);let w,h;const S=[(x,y,r)=>`circle(${r}px at ${x}px ${y}px)`,(x,y,r)=>`path("M${x-r} ${y+r*1.05}V${y-r*.1}A${r} ${r} 0 0 1 ${x+r} ${y-r*.1}V${y+r*1.05}z")`,(x,y,r)=>`path("M${x} ${y-r*1.3}L${x+r*1.3} ${y}L${x} ${y+r*1.3}L${x-r*1.3} ${y}z")`];
 const Q=A.map((e,i)=>({e,i,vx:0,vy:0}));const s=q=>{q.e.style.clipPath=S[q.i](+q.x.toFixed(1),+q.y.toFixed(1),+q.r.toFixed(1));const r=q.r*(q.i==2?1.3:1.05),V=q.r*(q.i==2?3.3:2.9),H=V*4/3,g=q.g||(q.g=q.e.firstElementChild);if(q.V!=V){q.V=V;g.style.width=V+'px';g.style.height=H+'px'}g.style.transform=`translate(${(q.x-r-R(0,1,(q.x-r)/(w-2*r))*(V-2*r)).toFixed(1)}px,${(q.y-H*(.5+R(-.5,.5,q.y/h-.5)*.24)).toFixed(1)}px)`};
 const oku=()=>{w=B.clientWidth;h=B.clientHeight;const m=sp.matches,Z=m?[[.31,.23,.255],[.7,.52,.24],[.3,.8,.175]]:[[.19,.5,.165],[.52,.54,.172],[.83,.49,.128]];Q.forEach((q,i)=>{q.x=Z[i][0]*w;q.y=Z[i][1]*h;q.r=Z[i][2]*w;s(q)})};oku();B._r=()=>{if(Math.abs(B.clientWidth-w)>1)oku()};
 const f=d=>{let u=0;for(const q of Q){if(q.te)continue;const g=Math.exp(-d*2.6);q.vx*=g;q.vy*=g;q.x+=q.vx*d;q.y+=q.vy*d;const a=q.r*.8;if(q.x<a&&q.vx<0||q.x>w-a&&q.vx>0)q.vx*=-.7;if(q.y<a&&q.vy<0||q.y>h-a&&q.vy>0)q.vy*=-.7;q.x=R(a,w-a,q.x);q.y=R(a,h-a,q.y);if(Math.hypot(q.vx,q.vy)>4){u=1;s(q)}}return u?undefined:false};
 Q.forEach(q=>{let x0,y0;tsukamu(q.e,{hajime:()=>{x0=q.x;y0=q.y;q.te=1;B.append(q.e)},ugoku:(dx,dy)=>{q.x=R(0,w,x0+dx);q.y=R(0,h,y0+dy);s(q)},hanasu:(vx,vy)=>{q.te=0;q.vx=R(-2400,2400,vx*1000);q.vy=R(-2400,2400,vy*1000);ugoke(f)}})});
 sasoi(B,()=>{Q.forEach((q,i)=>{q.vy=[-260,240,-220][i];q.vx=[90,0,-90][i]});ugoke(f)},400);
 $$('.mitsu article').forEach((a,i)=>a.addEventListener('pointerenter',e=>{if(e.pointerType!='mouse')return;const q=Q[i];q.vy=-320;ugoke(f)}))}

/* ◯ */
$$('.mk').forEach(t=>t.addEventListener('pointerenter',()=>{const i=t.cellIndex;$$('.hyo tr').forEach((r,n)=>{const c=r.cells[i];if(!c.matches('.mk')||c.matches('.mk0'))return;setTimeout(()=>{c.classList.add('oto');setTimeout(()=>c.classList.remove('oto'),170)},Math.abs(n-t.parentNode.rowIndex)*45)})}));

/* 目次 */
{const b=$('.hiraku'),m=$('#menu'),s=v=>{m.hidden=!v;b.setAttribute('aria-expanded',v);document.documentElement.style.overflow=v?'hidden':'';$('main').inert=v};b.addEventListener('click',()=>s(m.hidden));m.addEventListener('click',e=>{const a=e.target.closest('a');if(a){s(0)}});addEventListener('keydown',e=>{if(e.key=='Escape'&&!m.hidden){s(0);b.focus()}});$$('li',m).forEach((l,i)=>l.style.animationDelay=i*14+'ms')}

$$('section').forEach(s=>io.observe(s));
/* 幅が変わった時だけ組み直す（スマホの帯の出入りでは動かさない） */
let W0=innerWidth,H0=innerHeight,tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{const yoko=innerWidth!=W0,tate=Math.abs(innerHeight-H0)>140;if(!yoko&&!tate)return;W0=innerWidth;H0=innerHeight;T1.F.forEach(q=>q.e.remove());T1.K0=0;T1.kumu();T1.F.forEach(q=>top.append(q.e));T1.noru();if(T2&&yoko){T2.kumu();matter().then(()=>T2.okiru())}$('#towa')._r();$('#sengen')._r();$('.ban')._r();$('.kabe')._r()},120)});
})();
