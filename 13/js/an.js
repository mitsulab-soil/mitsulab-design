/* © mitsulab. 案13「こびっと大勢の絵巻」。送ると、みんなが二、三人ずつの連れで、右から左へ歩いて、つぎの章へ渡る。章では、札を見上げたり、振り返ったり、話したりする。触れると、はねて返事をする */
(()=>{const AI=(i,e)=>i===0||e.querySelector('.hondana')?2.25:1.5,ato=null;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,SP=matchMedia('(max-width:760px)').matches,$$=(s,e=document)=>[...e.querySelectorAll(s)],$=s=>document.querySelector(s);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* 章を画面に止めて見せる、縦の送り。Y＝巻のどこにいるか（画面の高さ＝1。0＝前半の終わりが画面の下の端）、TOM＝送りと Y の対応、SOKO＝章の中身が見える所の下の端 */
const SHO=$$('main>.sho:not(.eg_)'),nag=document.createElement('div');let W=0,H=0,P0=0,KU=[],TOM=[],Y=0,vy=0;const SOKO=SP?.715:.735;
const narabe=()=>{KU=[];let y=0,u=0;TOM=[[-9,-9],[0,0]];const mae=(v,r=.7)=>{if(v<=TOM.at(-1)[1])return;y+=(v-TOM.at(-1)[1])*r;TOM.push([y,v])},tome=h=>{y+=h;TOM.push([y,TOM.at(-1)[1]])};mae(1,1);
 SHO.forEach((e,i)=>{const ai=AI(i,e);u+=ai;if(i===0||ai>2){mae(u-1-(ai-2)/2);tome(.3)}/* 景色だけの所 */mae(u);tome(SP?.22:.36);const t=e.getBoundingClientRect().top,u0=u,k={e,u,z:u,B:[]};
  /* 一つずつ見せる物：題・札・表・ボタン */
  k.B=$$('.maki>header,.fudas>li,.hondana .ga,.hondana span.li,.iyb,.ashi,.maki>figure,.bun,.nenpu,.s8-tb,.musu',e).filter(b=>b.offsetHeight).map(b=>{const r=b.getBoundingClientRect();return{b,t:(r.top-t)/H,s:(r.bottom-t)/H,o:-1}});
  if(SP)for(const b of k.B)if(b.b.matches('.fudas>li,.hondana .ga')){u=Math.max(u,u0+b.t-.05);mae(u);tome(.24)}
  /* 画面に入りきらない分は、そのまま下へ読む */
  const s=Math.max(...k.B.map(b=>b.s))+.01;k.h=s;if(u0+s-SOKO>u){u=u0+s-SOKO;mae(u,1);tome(.3)}k.z=u;KU.push(k)});nag.style.height=(y+.25)*H+'px';P0=nag.getBoundingClientRect().top+scrollY};
const susu=y=>{for(let i=1;i<TOM.length;i++){const[a,p]=TOM[i-1],[b,q]=TOM[i];if(y<=b){const t=(y-a)/Math.max(.001,b-a);return i<3||q-p>1.7?p+(q-p)*t:p+(q-p)*(t*t*(3-2*t)*.55+t*.45)}}return TOM.at(-1)[1]};
const modosu=v=>{let r=TOM.at(-1)[0];for(let j=1;j<TOM.length;j++)if(v<=TOM[j][1]+.001){const[a,p]=TOM[j-1],[b,q]=TOM[j];r=a+(b-a)*(q>p?(v-p)/(q-p):.3);break}return P0-H+r*H};
const okuru=dt=>{const m=susu((scrollY-P0+H)/H),y0=Y;Y+=(m-Y)*(1-Math.exp(-dt/80));if(Math.abs(m-Y)<.0005||Math.abs(m-Y)>4)Y=m;vy+=((Y-y0)/dt*1000-vy)*.2;for(const k of KU){const y=k.u-Y,o=y>SOKO||y<-k.h-.03;if(o!==k.o){k.o=o;k.e.classList.toggle('saru_',o)}if(o){if(k.y!==99){k.y=99;k.e.style.transform='translate3d(-9999px,0,0)'}continue}if(k.y===y)continue;k.y=y;k.e.style.transform=`translate3d(0,${(y*H).toFixed(1)}px,0)`;
 /* 下の端では、切れ目を見せずに、うすく現れる */
 k.e.style.clipPath=y+k.h>SOKO?`inset(-300px 0 calc(100% - ${((SOKO-y)*H).toFixed(1)}px) 0)`:'none';for(const b of k.B){const q=y+b.s-SOKO,h=b.s-b.t,g=b.b.matches('.hondana span.li,.bun,.nenpu,.s8-tb,.iyb');if(g){const m=q>0?`linear-gradient(#000 ${((h-q)*H-46).toFixed()}px,#0000 ${((h-q)*H-4).toFixed()}px)`:'';if(m!==b.m)b.b.style.maskImage=b.m=m;continue}const a=h>SOKO*.8?1-ss(SOKO-.12,SOKO,y+b.t):1-ss(.01,Math.min(h,.32),q);if(Math.abs(a-b.o)>.004){b.o=a;b.b.style.opacity=a>.995?'':a.toFixed(3);b.b.classList.toggle('kie_',a<.5)}}}};
const nao=()=>{const w=innerWidth;if(!SP||w!==W)H=innerHeight;W=w;for(const k of KU){k.y=null;k.o=null;k.e.style.transform='none';k.e.style.clipPath='none';k.e.classList.remove('saru_')}narabe();ato?.()};
const tobu_=h=>{const k=KU.find(k=>'#'+k.e.id===h);if(!k)return false;scrollTo({top:modosu(k.u)+2,behavior:'instant'});return true};
const hajime=()=>{document.body.classList.add('tate_');SHO[0].before(nag);let W0=0,t=0;const n=()=>{clearTimeout(t);t=setTimeout(nao,60)};addEventListener('resize',n);document.fonts?.ready.then(n);addEventListener('load',()=>{nao();tobu_(location.hash)});nao();
 /* 前半の高さや、章の中身の高さが変わったら、合わせなおす */
 const ro=new ResizeObserver(()=>{const q=$('#towa').offsetHeight+($('.eg_')?.offsetHeight||0)+KU.reduce((s,k)=>s+k.e.offsetHeight,0);if(Math.abs(q-W0)>2){W0=q;n()}});[$('#towa'),$('.eg_'),...SHO].forEach(e=>e&&ro.observe(e));
 addEventListener('hashchange',()=>tobu_(location.hash));document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="#"]');if(a&&!e.metaKey&&!e.ctrlKey&&(a.pathname===location.pathname||a.pathname==='/')&&tobu_(a.hash)){e.preventDefault();history.replaceState(null,'',a.hash)}});
 $('main').addEventListener('focusin',e=>{const k=KU.find(k=>k.e.contains(e.target));if(!k||!e.target.matches(':focus-visible'))return;const b=k.B.find(b=>b.b.contains(e.target));if(!b)return;const w=SP&&b.b.matches('.fudas>li,.hondana .ga')?cl(k.u+b.t-.05,k.u,k.z):cl(k.u+b.s-SOKO,k.u,k.z);if(Y>w+.02||Y<w-.02)scrollTo({top:modosu(w)+2,behavior:'instant'})})};
if(RM)return;
let ko=null,box=null,koe=null,ALL=[],S=0,ARU=0,HB=0,FL=900,T=0,kw=null,kt=-9;const CAM=SP?1.08:1,{PI,sin,abs,min,max}=Math;
/* S＝いくつ目の章にいるか（あいだは、歩いている）、ARU＝歩いた道のり（画面の幅＝1）、HB＝章を見せているあいだは、手前の道に寄る */
const shou=()=>{let s=KU.length,a=0,h=0;for(let i=0;i<KU.length;i++){const p=i?KU[i-1].z:.3,k=KU[i],d=k.u-p;a+=cl((Y-p)/d)*min(d,2)*.95+cl(Y-k.u,0,k.z-k.u)*.45;h=max(h,ss(k.u-1.05,k.u-.55,Y)*(1-ss(k.z+.35,k.z+.8,Y)))}for(let i=0;i<KU.length;i++){const p=i?KU[i-1].z:.3,k=KU[i];if(Y<k.u){s=i+cl((Y-p)/(k.u-p));break}if(Y<=k.z){s=i+1;break}}S=s;ARU=a;HB=h};
/* 連れ：いつも、となりどうしで歩く */
const TURE=[['mimi','inu'],['fumi','katari','kaeru'],['dote','toki'],['nae','shigara','kinoko'],['yuzu','megane'],['noki','aoi','hachi'],['ame','kame'],['akari','niwa','hata'],['kaze','gt'],['chou','vc']];
/* 立ち止まった時のしぐさ：[動き, 向き（0＝こちら、π＝札のほう）] */
const SIGU={miru:['bonyari',PI*1.02],nozo:['nozoku',2.75],furi:['tatsu',-.35],te:['tefuri',.1],yomu:['yomu',.45],suwa:['suwaru',.3],oto:['tatsu',PI*.8]};
const RETSU=[['miru','furi','nozo'],['hana','hana','miru'],['suwa','miru','te'],['furi','nozo','miru'],['yomu','miru','hana'],['nozo','te','oto']];
const kobito=()=>{const K=window.__KB;if(!K||ko)return;box=document.createElement('div');box.id='ko13';koe=document.createElement('p');koe.className='koe1';koe.setAttribute('aria-hidden','true');box.append(koe);document.body.append(box);
 const G=TURE.map(t=>t.filter(q=>K.aru(q))).filter(t=>t.length),LO=SP?4.1:1.74,L=LO,NG=G.length;
 class Hitori extends K.Hito{constructor(k,g,j,n,m){super(k,K.BIT,[{t:0,p:[0,0],a:'tatsu',yaw:0}]);this.id_=k;this.g=g;this.j=j;this.m=m;this.n=n;this.fl=k==='hachi'||k==='chou';const r=this.r=(n*.6180339)%1,r2=(n*.7548777)%1,w=SP?.17:.056;
   this.h0=(g+.5)/NG*L+(j-(m-1)/2)*w+(r-.5)*w*.16;/* 列の中の場所 */const o=(g*3%NG)/(NG-1);/* 0＝手前 1＝奥 */
   this.Dy=(SP?2.24:2.2)+(j%2?.26:.0)+o*.1+r2*.05;this.Do=2.35+o*1.75+(j%2?.42:0)+r2*.15;this.D=this.Do;this.ok=1.3+1.5*((g*.618)%1)+r*.25;this.p=null;this.ha=-9;this.kn=-1;this.vv=0;this.mu=(j%2?-1:1)}
  step(t,dt){T=t;const m=this.h0-ARU+(S<1?0:0);if(this.p===null||abs(m-this.p)>3)this.p=m;const d0=(m-this.p)*(1-Math.exp(-dt*this.ok));this.p+=d0;const D0=this.D,Dm=this.Do+(this.Dy-this.Do)*HB;this.D+=(Dm-this.D)*(1-Math.exp(-dt*3));
   let q=this.p+.62;/* はじめは、右の外に */if(q<.5-L+.5)q=((q+L/2)%L+L)%L-L/2;this.q=q;const w=W/FL,D=this.D,v=d0*w*D/max(dt,.001);this.vv+=(v-this.vv)*.25;const vz=(D-D0)/max(dt,.001);this.z=-D;this.x=q*w*D;this.y=this.fl?.30-.24*HB+.04*sin(t*2.3+this.n):0;
   let a,y,hv=abs(this.vv);if(hv>.045){a=hv>1.25?'hashiru':'aruku';y=this.vv<0?-1.3:1.3;/* 連れを、ときどき振り返りながら歩く */if(hv<.7&&this.j===0&&sin(t*.9+this.g*2)>.72)y*=.35;this.ph+=dt*(1.35+min(1.7,hv*.75));this.tm=t}
   else{const e=t-(this.tm||0)+this.r*3,s=RETSU[(this.g+(t/9+this.g*.37|0))%RETSU.length][this.j%3];[a,y]=s==='hana'?[(t/2.4+this.j|0)%2?'tefuri':'tatsu',this.j<this.m/2?1.05:-1.05]:SIGU[s];if(e<1.1+this.r)[a,y]=['tatsu',-.9]}
   if(this.fl)a='kakeru';const h=t-this.ha;let tt=t;if(h>=0&&h<1.7){a=h<.95?'tobu':'tefuri';y=0;tt=h}let d=y-this.yaw;d=((d+PI)%(PI*2)+PI*2)%(PI*2)-PI;this.yaw+=d*min(1,dt*(h<1.7?16:6));this.ko.pose(dt,a,tt,this.ph,0)}
  oku(){const D=this.D;return{x:W/2+FL*this.x/D,y:H*.502+FL*(CAM-this.y)/D,h:.303*FL/D}}}
 let n=0;ALL=G.flatMap((t,g)=>t.map((k,j)=>new Hitori(k,g,j,n++,t.length)));ko=K.dai(box,'left:0;top:0;width:100%;height:100%',(w,h)=>{FL=h*1.0625;return{cam:[w/2,h*.502,FL,CAM],Z:0,al:.72,ex:1.03,mi:1,hiro:.3,L:ALL}});ko.L=ALL};
const kotoba=h=>(window.__KO||[]).find(q=>q.id===h.id_)?.koto;
const iu=h=>{const t=kotoba(h);h.ha=T;if(!t?.length){kw=null;koe.classList.remove('on');return}kw=h;kt=T;koe.textContent=t[++h.kn%t.length];koe.classList.add('on')};
/* 触れた子を見つける（札やリンクの上は、札が先） */
const ataru=e=>{if(!ko||box.o!==1||e.target.closest?.('a,button,summary,input,.mt-soko'))return null;let r=null,d=1e9;for(const h of ALL){const o=h.oku();if(abs(e.clientX-o.x)<max(24,o.h*.42)&&e.clientY<o.y+8&&e.clientY>o.y-max(48,o.h*1.1)&&h.D<d){d=h.D;r=h}}return r};
addEventListener('click',e=>{const h=ataru(e);if(h)iu(h)});let yu=false;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const u=!!ataru(e);if(u!==yu){yu=u;document.documentElement.style.cursor=u?'pointer':''}},{passive:true});
let mt=0,hi=0;const wa=n=>{requestAnimationFrame(wa);if(document.hidden)return;const dt=min(60,n-mt)||16;mt=n;okuru(dt);shou();if(!ko)return;const o=S>.02&&nag.getBoundingClientRect().bottom>-H*.2?1:0;if(o!==box.o){box.o=o;box.style.visibility=o?'visible':'hidden';ko.L=o?ALL:[]}if(!o)return;
 /* 止まって見ているあいだは、だれかが、ひとりごとを言う */
 if(!kw&&S>=1&&abs(vy)<.01&&T-hi>5){hi=T;const c=ALL.filter(h=>{const p=h.oku();return p.x>W*.1&&p.x<W*.9&&kotoba(h)});if(c.length)iu(c[T*7%c.length|0])}
 if(kw){const p=kw.oku(),q=koe.offsetWidth,x=cl(p.x-q/2,14,W-q-14);koe.style.setProperty('--l',(p.x-x)+'px');koe.style.transform=`translate(${x}px,${p.y-p.h*1.16-koe.offsetHeight}px)`;if(T-kt>3.6||p.x<0||p.x>W||abs(vy)>.08&&T-kt>.3){koe.classList.remove('on');kw=null;hi=T}}};
window.__AN={get Y(){return Y},get S(){return S},get TOM(){return TOM},KU:()=>KU,ALL:()=>ALL,modosu,koe:()=>[koe?.className,koe?.textContent]};
hajime();window.__KB?kobito():addEventListener('kobito',kobito,{once:true});requestAnimationFrame(wa)})();
