/* © mitsulab. 案12「立体の絵巻」。頁を送ると、写実の参道を、人の目の高さで歩いていく。
   木・灯籠・塀の一つずつを、景色の距離のとおりに輪郭で切りぬいて、ほんとうの場所に立てた（描くのは、四角が三十まいほど）。
   札と題は、頁の字と動画のまま、同じカメラで道ばたに立つ。二の鳥居をくぐった先が、コンタクト */
(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,SP=matchMedia('(max-width:760px)').matches,$$=(s,e=document)=>[...e.querySelectorAll(s)],$=s=>document.querySelector(s);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},{min,max,abs,PI,sin,cos,exp,atan2}=Math;
const c=document.createElement('canvas');c.id='k12';c.setAttribute('aria-hidden','true');const gl=!RM&&c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return;/* 動きを減らす設定・古い機械では、ふつうの縦の頁のまま */
const IMG=new URL('../img/',document.currentScript.src).href,FO=1.0625,HO=.502,ME=1.55;
/* ── 景色 */
const vs=`#version 300 es
layout(location=0)in vec2 g;uniform vec3 P[4];uniform vec4 A;uniform float c;uniform vec4 uw;out vec2 q;out float Z;out float sy;
void main(){vec3 w=mix(mix(P[0],P[1],g.x),mix(P[3],P[2],g.x),g.y);q=uw.xy+g*uw.zw;Z=w.z-c;float y=(w.y-${ME})*${FO};gl_Position=vec4(w.x*${FO}*2./A.x,y*2.+(${HO}-.5)*-2.*Z+0.,Z*.998-.4,Z);sy=.5;}`;
const fs=`#version 300 es
precision highp float;in vec2 q;in float Z;uniform sampler2D C;uniform int m;uniform vec3 iro,kiri;uniform vec4 kg;uniform vec2 V;uniform float al;uniform vec3 S[6];out vec4 o;
void main(){float sy=gl_FragCoord.y/V.y;vec4 k;
if(m==1){float e=(sy-(1.-${HO}))/${FO};e=max(e,0.);vec3 s=mix(S[0],S[1],clamp(e/.0875,0.,1.));s=mix(s,S[2],clamp((e-.0875)/.0888,0.,1.));s=mix(s,S[3],clamp((e-.176)/.11,0.,1.));s=mix(s,S[4],clamp((e-.287)/.16,0.,1.));s=mix(s,S[5],clamp((e-.445)/.23,0.,1.));s=mix(vec3(.45,.48,.45),s,smoothstep(.0,.05,e));if(sy<1.-${HO})s=vec3(.60,.55,.47);k=vec4(s,1.);}
else if(m==2){float x=fract(q.x),g=.86+.14*sin(x*31.+sin(q.y*9.)*1.6);k=vec4(vec3(.40,.31,.225)*g*mix(1.15,.62,smoothstep(.15,.95,x))*mix(1.,.72,smoothstep(.9,1.,q.y)),1.)*al;}
else if(m==3){vec2 e=min(q,1.-q);float a=.46*smoothstep(0.,.08,e.x)*smoothstep(0.,.05,e.y)*al;k=vec4(vec3(.05,.06,.09)*a,a);}
else{k=texture(C,q);k.rgb=mix(k.rgb,kiri*k.a,clamp((Z-16.)/230.,0.,.30));k*=al;}
k.rgb*=iro;float d=kg.x*smoothstep(kg.y-.16,kg.y+.10,sy);k.rgb*=1.-d;o=k;}`;
const pg=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return{p,u}};
const K1=pg(vs,fs),u=K1.u;gl.bindVertexArray(gl.createVertexArray());gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const AF=gl.getExtension('EXT_texture_filter_anisotropic'),tex=(b,an)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);for(const[a,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,v);gl.generateMipmap(gl.TEXTURE_2D);AF&&an&&gl.texParameterf(gl.TEXTURE_2D,AF.TEXTURE_MAX_ANISOTROPY_EXT,an);b.close?.();return t};
const Q=[];/* 描く物。{n:画, z:並べる順, P:四すみ, uw, mi:見える遠さ, ya:いつもこちらを向く} */
let SORA=null,yomi=0,machi=[];const PRE=SP?'s/':'';
/* 近い物から読み、GPU へは一こまに一まいだけ渡す（送りがつかえない） */
const TX=new Map(),want=n=>{let t=TX.get(n);if(!t){TX.set(n,t={n,t:null,k:0});machi.push(t)}return t},kumi=()=>{while(yomi<6&&machi.length){let j=0;for(let i=1;i<machi.length;i++)if((machi[i].pr??9e9)<(machi[j].pr??9e9))j=i;const t=machi.splice(j,1)[0];yomi++;fetch(IMG+PRE+t.n+'.avif').then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'premultiply'})).then(b=>{t.b=b;UP.push(t)}).catch(e=>console.warn(t.n,e)).finally(()=>{yomi--;kumi()})}},UP=[];
const tateru=M=>{SORA=new Float32Array(M.sora.flat().map(v=>v/255));
 Q.push({n:'oku',z:400,mi:999,P:[-1,1,1,-1].map((s,i)=>[s*1.5*68.4,(i<2?.42:-.08)*68.4+ME,160]),uw:[0,0,1,1]});
 Q.push({n:'jiw',z:300,mi:999,j:1,P:[[-34,0,112],[34,0,112],[34,0,-4],[-34,0,-4]],uw:[0,0,1,1]});
 for(let k=4;k>=0;k--){const a=-4+k*24;Q.push({n:'ji'+k,z:290-k,mi:46,z0:a,z1:a+24,j:1,P:[[-6,.002,a+24],[6,.002,a+24],[6,.002,a],[-6,.002,a]],uw:[0,0,1,1]})}
 for(let k=0;k<10;k++){const a=19.2+k*3;Q.push({n:'kabe',z:a+2.9,z0:a,z1:a+3,mi:70,P:[[-5.85,3.1,a],[-5.85,3.1,a+3],[-5.85,0,a+3],[-5.85,0,a]],uw:[k/10,0,.1,1]})}
 for(const m of M.mono)Q.push({n:''+m.n,z:m.z,z0:m.z,z1:m.z,mi:m.k==='ura'?96:62,m,uw:[0,0,1,1]});Q.sort((a,b)=>b.z-a.z)};
/* ── 道のり。一つの「立て場」に、頁の要素をいくつか（PC は章ごと、スマホは一つずつ） */
const SHO=$$('main>.sho:not(.eg_)'),nag=document.createElement('div');nag.id='nagasa';
let W=0,H=0,P0=0,f=0,hy=0,ST=[],TOM=[],C=-2,IMA=null;const ZS=4,HON='.maki>header,.fudas>li,.hondana>li,.iyb,.ashi,.maki>figure,.bun,.nenpu,.s8-tb,.musu';
const narabe=()=>{ST=[];TOM=[[-9,-2],[0,-2],[1,0]];let y=1;const ps=(h,v)=>{y+=h;TOM.push([y,v??TOM.at(-1)[1]])},s=f/ZS;ps(.12);
 SHO.forEach((e,i)=>{const top=e.getBoundingClientRect().top,B=$$(HON,e).filter(b=>b.offsetHeight).map(b=>{const r=b.getBoundingClientRect();return{b,e,l:r.left,t:r.top-top,w:r.width,h:r.height,fu:b.matches('.fudas>li,.hondana>li'),hd:b.matches('header')}});
  const T=[];if(SP)for(const b of B){/* 「くわしく」は、入るなら、前の札といっしょに */const g=T.at(-1);if(g&&b.b.matches('.iyb,.ashi,.musu')&&b.t+b.h-g[0].t<H*.80-70&&b.t>=g[0].t+g[0].h-4)g.push(b);else T.push([b])}else{const a=B.filter(b=>!b.b.matches('.nenpu')),n=B.filter(b=>b.b.matches('.nenpu'));if(n.length){const as=a.filter(b=>b.b.matches('.ashi'));const u=max(...n.map(b=>b.t+b.h));for(const b of as)b.t0=b.t,b.t=u+26;T.push(a.filter(b=>!as.includes(b)),[...n,...as])}else{/* 画面の左に出る札は、つぎの立て場に */const s=B.filter(b=>b.fu&&b.l<0);T.push(B.filter(b=>!s.includes(b)));if(s.length){const x0=min(...s.map(b=>b.l)),x1=max(...s.map(b=>b.l+b.w));for(const b of s)b.dx=W/2-(x0+x1)/2;T.push(s)}/* 札の左の余白を、題の右の余白とそろえる */
   const k=T.at(s.length?-2:-1).filter(b=>b.fu),hd=B.find(b=>b.hd);if(k.length&&hd){const mg=W-(hd.b.querySelector('h2')||hd.b).getBoundingClientRect().right,q=1/(1-.028),x0=min(...k.map(b=>W/2+(b.l-W/2)*q-b.w*.02)),x1=max(...k.map(b=>b.l+b.w));const rg=document.createRange();rg.selectNodeContents(hd.b);const d=min(mg-x0,rg.getBoundingClientRect().left-24-x1);if(d>0)for(const b of k)b.dx=d}}}
  T.forEach((G,j)=>{const t0=min(...G.map(b=>b.t)),t1=max(...G.map(b=>b.t+b.h)),h=t1-t0,mado=H*(SP?.80:.86),ue=SP?70:e.id==='shippitsu'&&H<800?72:min(max(46,H*.075),96),pan=max(0,h-(mado-ue));
   const d=pan?ue-t0:!SP&&G[0].b.matches('.nenpu')?max(ue,H*.95-h)-t0:/* 略歴は、鳥居の朱の下の、地面の上に */SP?ue+(mado-ue-h)*.42-t0:ue+max(0,(mado-ue-h)*.36)-t0;ST.push({e,i,j,B:G,d,pan,h,n:T.length})})});
 /* 立て場の場所：章のあいだは広く、同じ章の中は近く。鳥居（76.6 m）の先で終わる */
 const hiro=ST.map((t,k)=>k?(t.j?(SP?.62:.55):1):0),su=hiro.reduce((a,b)=>a+b,0),C1=3.2,C2=82,ta=(C2-C1)/su;let w=C1;ST.forEach((t,k)=>{w+=hiro[k]*ta;t.c=w;t.w=w+ZS;t.ta=ta;t.m=SP?max(1,15/(ta*.62)):1});
 ST.forEach((t,k)=>{const d=t.c-TOM.at(-1)[1];ps(d*(SP?max(.09,.25/(ta*.62)):.115),t.c);t.y0=y;const h=SP?(t.B[0].fu?.25:.22):.62;ps(h/2);if(t.pan){t.p0=y;ps(t.pan/H*1.05);t.p1=y;ps(.12)}else ps(h/2);t.y1=y});
 ST.forEach((t,k)=>{t.o=0;/* 同じ章の二つ目は、一つ目が通りすぎてから見せる（字と札を重ねない） */if(t.j&&!SP)t.mae=ST[k-1]});
 for(const t of ST)for(const b of t.B){b.dx=b.dx||0;b.cx=b.l+b.dx+b.w/2;b.cy=b.t+t.d+b.h/2;/* 札は、真ん中から離れるほど手前に出て、内を向く */const q=(b.cx-W/2)/(W/2);b.ya=!SP&&b.fu?-q*.20:0;b.dz=!SP&&b.fu?-(q*q)*.10:0;b.dy=b.t0===undefined?0:b.t-b.t0;b.b.style.transformOrigin=`${(W/2-b.l).toFixed(1)}px ${(hy-b.t+b.dy).toFixed(1)}px`;b.on=null}
 nag.style.height=(y+.55)*H+'px';P0=nag.getBoundingClientRect().top+scrollY};
const oku1=y=>{for(let i=1;i<TOM.length;i++){const[a,p]=TOM[i-1],[b,q]=TOM[i];if(y<=b){const t=(y-a)/max(.001,b-a);return i<3?p+(q-p)*t:p+(q-p)*(t*t*(3-2*t)*.6+t*.4)}}return TOM.at(-1)[1]};
const modosu=k=>P0+(k-1)*H+2,ima=()=>(scrollY-P0)/H+1;
let ugo=1,mc=null,my=0,ko=null,box=null,mt=0,vy=0,Yy=null;
const nao=()=>{const w=innerWidth;if(!SP||w!==W)H=SP?max(innerHeight,c.offsetHeight||0):innerHeight;W=w;const r=min(SP?1.5:1.25,devicePixelRatio||1);if(c.width!==(W*r|0)||c.height!==(H*r|0)){c.width=W*r|0;c.height=H*r|0}c.r=r;f=FO*H;hy=HO*H;for(const t of ST)for(const b of t.B){b.b.style.transform='none';b.b.style.opacity=''}for(const e of SHO)e.classList.remove('saru_');narabe();ugo=1};
/* 立て場の要素を、同じカメラの見え方で置く */
const oku=(t,Y)=>{const Zt=ZS+(t.w-ZS-C)*t.m,o0=t.B[0].fu&&SP,TO=SP?ZS+7:ZS+t.ta*.86;const ari=Zt>1.1&&Zt<TO;if(!ari){if(t.on!==0){t.on=0;for(const b of t.B){b.b.style.transform='translate(-9999px,0)';b.b.style.opacity=0;b.b.classList.add('kie_')}}t.o=0;return 0}
 const pan=t.pan?t.pan*cl((Y-t.p0)/(t.p1-t.p0)):0,s=f/ZS;let mx=0;for(const b of t.B){const Zc=Zt+b.dz,o=(t.mae?1-ss(.02,.5,t.mae.o||0):1)*(SP?ss(2.35,3.5,Zc):ss(1.6,3.1,Zc))*(SP?ss(ZS+3.6,ZS+.8,Zc):ss(TO,TO-2.6,Zc)),x=b.cx-W/2;let tr=`perspective(${f.toFixed(1)}px) translate3d(${b.dx.toFixed(1)}px,${(t.d-pan+b.dy).toFixed(1)}px,${(f-Zc*s).toFixed(1)}px)`;if(b.ya)tr+=` translateX(${x.toFixed(1)}px) rotateY(${b.ya.toFixed(3)}rad) translateX(${(-x).toFixed(1)}px)`;b.b.style.transform=abs(Zc-ZS)<.004&&!b.ya?`translate3d(${b.dx.toFixed(1)}px,${(t.d-pan+b.dy).toFixed(1)}px,0)`:tr;b.b.style.opacity=o>.995?'':o.toFixed(3);const k=o<.5;if(k!==b.k){b.k=k;b.b.classList.toggle('kie_',k)}mx=max(mx,o)}t.on=1;t.o=mx;return mx};
/* ── 描く */
const shi=(P,uw)=>{gl.uniform3fv(u.P,P.flat());gl.uniform4fv(u.uw,uw);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
let KA=0,KY=.3;
const egaku=()=>{gl.viewport(0,0,c.width,c.height);gl.useProgram(K1.p);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 /* 朝から夕方へ。影の向きは変わらないので、色だけを、すこし */
 const t=cl((C-34)/48),L=(a,b)=>a+(b-a)*t;gl.uniform4f(u.A,W/H,0,0,0);gl.uniform2f(u.V,c.width,c.height);gl.uniform1f(u.c,C);gl.uniform3f(u.iro,L(1.16,1.24),L(1.14,1.04),L(1.10,.80));gl.uniform3f(u.kiri,.70,.77,.86);gl.uniform4f(u.kg,KA,KY,0,0);gl.uniform1f(u.al,1);gl.uniform1i(u.C,0);gl.activeTexture(gl.TEXTURE0);
 gl.uniform1i(u.m,1);gl.uniform3fv(u.S,SORA);shi([[-900,900,C+90],[900,900,C+90],[900,-900,C+90],[-900,-900,C+90]],[0,0,1,1]);gl.uniform1i(u.m,0);const ta=W/H/2/FO;
 for(const q of Q){const zn=q.z1===undefined?0:q.z1-C;if(q.z1!==undefined&&(zn<(q.m?.7:.5)||(q.z0-C)>q.mi))continue;const m=q.m;if(m){/* 画面の外なら、描かない */const e=(m.x>0?m.x+m.s0:-m.x-m.s1)/zn;if(e>ta*1.02)continue}
  const x=TX.get(q.n);if(!x?.t)continue;gl.bindTexture(gl.TEXTURE_2D,x.t);let P=q.P,al=min(1,(performance.now()-x.k)/350);if(al<1)ugo=1;if(m){const a=atan2(m.x,m.z-C),r=[cos(a),-sin(a)],p=(s,h)=>[m.x+r[0]*s,h,max(m.z+r[1]*s,C+.45)];P=[p(m.s0,m.h1),p(m.s1,m.h1),p(m.s1,m.h0),p(m.s0,m.h0)];if(zn>q.mi-9)al*=(q.mi-zn)/9}gl.uniform1f(u.al,al);shi(P,q.uw)}
 ashi()};
/* 札の脚（木の杭）と、地面の影 */
const ashi=()=>{if(SP)return;const s=f/ZS;for(const t of ST){if(!t.on||t.o<.02)continue;for(const b of t.B){if(!b.fu)continue;const g=b.ga||=b.b.querySelector('.ga')||b.b,gh=g.offsetHeight,x=(b.cx-W/2)/s,hw=b.w/s/2,z=t.w+b.dz,yb=ME+(hy-(b.t+t.d+gh))/s,yt=yb+gh/s*.1;gl.uniform1f(u.al,t.o);const co=cos(b.ya),si=-sin(b.ya),p=(a,h,d=0)=>[x+a*co,h,z+a*si+d],k=.022,sk=b.b.matches('.hondana>li')?-.024:.03;/* 本は、下の説明の字にかからないよう、杭をすきまに立てる */
 /* 影は、日と同じ向きに、右奥へ */const kg=(a,h)=>[x+a*co-h*.75,.004,z+a*si+h*.55];gl.uniform1i(u.m,3);const ytop=yb+gh/s;shi([kg(-hw,ytop),kg(hw,ytop),kg(hw,yb),kg(-hw,yb)],[0,0,1,1]);for(const e of[-1,1]){const a=e*(hw-sk);shi([kg(a-k,yb),kg(a+k,yb),kg(a+k,0),kg(a-k,0)],[0,0,1,1]);}gl.uniform1i(u.m,2);for(const e of[-1,1]){const a=e*(hw-sk);shi([p(a-k,yt),p(a+k,yt),p(a+k*1.08,0),p(a-k*1.08,0)],[e,0,1,1])}}}gl.uniform1i(u.m,0);gl.uniform1f(u.al,1)};
/* 先の物を読む・通りすぎた物を捨てる */
let yk=-99;const saki=()=>{if(abs(C-yk)<1.5)return;yk=C;for(const q of Q){const a=q.z1===undefined?0:q.z0-C,b=q.z1===undefined?0:q.z1-C;if(b>-4&&a<(q.mi>90?q.mi:q.mi+4)){const t=want(q.n);t.pr=min(t.pr??9e9,q.z1===undefined?-1:q.j?a:a+(q.m?.k==='ura'?14:0))}else if(b<-14){const t=TX.get(q.n);if(t?.t&&!Q.some(p=>p.n===q.n&&p.z1-C>-14)){gl.deleteTexture(t.t);TX.delete(q.n)}}}kumi()};
/* ── こびっと：札のそばに、二、三人ずつ。触れると、はねて返事をする */
let ALL=[],koe=null,kw=null,kt=-9,T=0,hi=0,rk=null;
const kobito=()=>{const K=window.__KB;if(!K||ko||!ST.length)return;box=document.createElement('div');box.id='ko12';koe=document.createElement('p');koe.className='koe1';koe.setAttribute('aria-hidden','true');box.append(koe);document.body.append(box);
 class Hito extends K.Hito{constructor(k,x,z,n){super(k,K.BIT,[{t:0,p:[0,0],a:'tatsu',yaw:0}]);this.id_=k;this.wx=x;this.wz=z;this.n=n;this.r=(n*.618)%1;this.ha=-9;this.kn=-1;this.fl=k==='hachi'||k==='chou'||k==='koumori'}
  step(t,dt){T=t;const D=this.wz-C;this.x=this.wx;this.z=-this.wz;this.y=this.fl?.42+.05*sin(t*2.2+this.n):0;/* 近づくと、こちらに気づく。ふだんは札を見あげたり、手をふったり */
   const s=((t/5.5+this.r*7|0)+this.n)%5,mi=atan2(-this.wx,D);let[a,y]=D>ZS+3.4?['tatsu',PI+mi*.3]:s===0?['miageru',PI*.86]:s===1?['tefuri',mi]:s===2?['nozoku',mi*1.2]:s===3?['tatsu',mi-.5*(this.n%2?1:-1)]:['tatsu',mi];if(a==='miageru')a='bonyari';if(this.fl)a='kakeru';const h=t-this.ha;let tt=t;if(h>=0&&h<1.7){a=h<.95?'tobu':'tefuri';y=mi;tt=h}let d=y-this.yaw;d=((d+PI)%(PI*2)+PI*2)%(PI*2)-PI;this.yaw+=d*min(1,dt*5);this.ko.pose(dt,a,tt,this.ph||0,0)}
  oku(){const D=max(.3,this.wz-C);return{x:W/2+f*this.x/D,y:hy+f*(ME-this.y)/D,h:.303*f/D,D}}}
 oki.K=Hito;oki();
 ko=K.dai(box,'left:0;top:0;width:100%;height:100%',()=>({cam:[W/2,hy,f,ME],Z:-C,al:.75,ex:1.06,mi:1,hiro:.3,L:[]}));ko.saki=()=>{ko.cam=[W/2,hy,f,ME];ko.Z=-C;let al=1;if(SP){/* スマホは、札の下の地面に出る三人だけ（字のうしろに重ねない） */let g=-1,b=9;for(let i=0;i<ALL.length;i+=3){const d=ALL[i].kz-C;if(d>1.3&&d<ZS+1.3&&abs(d-ZS)<b){b=abs(d-ZS);g=i}}ko.L=g<0?[]:ALL.slice(g,g+3);if(g>=0){const d=ALL[g].kz-C;al=ss(ZS+1.3,ZS+.6,d)*ss(1.3,2.1,d)}}else ko.L=ALL.filter(q=>{const d=q.wz-C;return d>1.5&&d<ZS+9});if(al!==ko.a_){ko.a_=al;ko.c.style.opacity=al}box.style.visibility=ko.L.length?'visible':'hidden'}};
const ID='mimi inu katari fumi kaeru toki nae hachi aoi megane yuzu kaze akari kame kinoko dote ame noki shigara niwa hata'.split(' ');
const oki=()=>{const K=window.__KB,Hito=oki.K;if(!Hito)return;const id=ID.filter(q=>K.aru(q)),mae=ALL;ALL=[];let n=0;const L=[];
 for(let i=0;i<SHO.length;i++){const t=SP?ST.filter(t=>t.i===i):[ST.find(t=>t.i===i)];if(SP){/* スマホは道がせまく見える。章ごとに三人、足もとへ */const c0=t[0].c;for(let k=0;k<t.length;k+=3){const w=t[k].c+ZS;[[-.62,.1],[.12,-.35],[.66,.25]].forEach(([x,z])=>L.push([x,w+z,w]))}}
  else{const w=t[0].w;[[-2.35,.35],[-1.85,-.15],[-.72,.0],[.42,.3],[.95,-.1],[2.05,.2]].forEach(([x,z],k)=>{/* 札の下の字に重なる子は、すきまへずらす。すきまが無ければ、そこには立たない */const Z=w+z+((i*3+k)%4)*.09,D=Z-t[0].c,X=x*(W/H/1.6),y=hy+f*ME/D,h=.33*f/D,wd=.16*f/D,ok=v=>{const s=W/2+f*v/D;return!t[0].B.some(b=>s+wd>b.l+b.dx&&s-wd<b.l+b.dx+b.w&&y>b.t+t[0].d&&y-h<b.t+t[0].d+(b.b.matches('.ashi')?min(b.h,64):b.h)&&(!b.b.matches('.ashi')||s>W*.5))};const v=[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6].find(e=>ok(X+e)&&abs(f*(X+e)/D)<W/2-20);L.push([v===undefined?999:X+v,Z])})}}
 L.forEach(([x,z,w],k)=>{const o=mae[k];if(o){o.wx=x;o.wz=z;ALL.push(o)}else ALL.push(new Hito(id[n%id.length],x,z,k));ALL[k].kz=w;n++})};
/* いま前にある札の、画面での箱。ひとりごとは、ここに重なる時は言わない */
const jama=(x0,y0,x1,y1)=>ST.some(t=>t.o>.2&&t.B.some(b=>{const s=ZS/max(1,ZS+(t.w-ZS-C)*t.m),pan=t.pan?t.pan*cl((Yy-t.p0)/(t.p1-t.p0)):0,l=W/2+(b.l+b.dx-W/2)*s,r=W/2+(b.l+b.dx+b.w-W/2)*s,u=hy+(b.t+t.d-pan-hy)*s,d=hy+(b.t+b.h+t.d-pan-hy)*s;return r>x0&&l<x1&&d>y0&&u<y1}));
const kotoba=h=>(window.__KO||[]).find(q=>q.id===h.id_)?.koto,iu=h=>{const t=kotoba(h);h.ha=T;if(!t?.length)return;kw=h;kt=T;koe.textContent=t[++h.kn%t.length];koe.classList.add('on')};
const ataru=e=>{if(!ko||box.style.visibility==='hidden'||e.target.closest?.('a,button,summary,input,.mt-soko'))return null;let r=null,d=1e9;for(const h of ko.L){const o=h.oku?.();if(o&&abs(e.clientX-o.x)<max(24,o.h*.42)&&e.clientY<o.y+8&&e.clientY>o.y-max(48,o.h*1.1)&&o.D<d){d=o.D;r=h}}return r};
addEventListener('click',e=>{const h=ataru(e);if(h)iu(h)});let yb=false;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const v=!!ataru(e);if(v!==yb){yb=v;document.documentElement.style.cursor=v?'pointer':''}},{passive:true});
/* ── 一こま */
const wa=n=>{requestAnimationFrame(wa);if(document.hidden)return;const dt=min(60,n-mt)||16;mt=n;const m=ima();if(Yy===null||abs(m-Yy)>3)Yy=m;const y0=Yy;Yy+=(m-Yy)*(1-exp(-dt/85));if(abs(m-Yy)<.0004)Yy=m;vy+=((Yy-y0)/dt*1000-vy)*.2;C=oku1(Yy);
 if(UP.length){const t=UP.shift();t.t=tex(t.b,/^ji/.test(t.n)?8:0);t.b=null;t.k=n;ugo=1}
 const o=ss(.10,.80,Yy)*(nag.getBoundingClientRect().bottom>-H*.05?1:0);if(o!==c.o){c.o=o;c.style.opacity=o;c.style.visibility=o?'visible':'hidden'}if(SORA)saki();ko?.saki();
 if(kw){const p=kw.oku(),q=koe.offsetWidth,x=cl(p.x-q/2,14,W-q-14);koe.style.setProperty('--l',(p.x-x)+'px');koe.style.transform=`translate(${x}px,${p.y-p.h*1.16-koe.offsetHeight}px)`;if(T-kt>3.6||p.D<1.6||p.D>ZS+4||abs(vy)>.12&&T-kt>.3){koe.classList.remove('on');kw=null;hi=T}}else if(ko&&o>.9&&abs(vy)<.01&&T-hi>5){hi=T;const q=ALL.filter(h=>{const p=h.oku();return h.wz-C>2.6&&h.wz-C<ZS+1.4&&p.x>W*.08&&p.x<W*.92&&kotoba(h)&&!jama(max(0,p.x-150),p.y-p.h*1.16-(SP?92:66),min(W,p.x+150),p.y-p.h*1.16)});if(q.length)iu(q[T*7%q.length|0])}
 if(Yy===mc&&!ugo)return;mc=Yy;ugo=0;let ka=0;const E=new Set;for(const t of ST){const v=oku(t,Yy);if(v>.01)E.add(t.e);ka=max(ka,v*(t.bun??=t.B.some(b=>b.b.matches('.bun,.nenpu,.s8-tb'))?1.28:1))}for(const e of SHO){const v=!E.has(e);if(v!==e.s_){e.s_=v;e.classList.toggle('saru_',v)}}
 KA=ka*(SP?.44:.38);KY=SP?.30:.34;if(o&&SORA)egaku()};
const tobu=h=>{const t=ST.find(t=>'#'+t.e.id===h);if(!t)return false;scrollTo({top:modosu(t.y0+.1),behavior:'instant'});return true};
const hajime=M=>{tateru(M);const sd=$('#sando');sd?sd.after(c):document.body.prepend(c);document.body.classList.add('tatsu');SHO[0].before(nag);let W0=0,t=0;const n=()=>{clearTimeout(t);t=setTimeout(()=>{nao();oki()},60)};addEventListener('resize',n);document.fonts?.ready.then(n);addEventListener('load',()=>{nao();oki();tobu(location.hash)});nao();
 const ro=new ResizeObserver(()=>{const q=$('#towa').offsetHeight+($('.eg_')?.offsetHeight||0)+SHO.reduce((s,e)=>s+e.offsetHeight,0);if(abs(q-W0)>2){W0=q;n()}});[$('#towa'),$('.eg_'),...SHO].forEach(e=>e&&ro.observe(e));
 addEventListener('hashchange',()=>tobu(location.hash));document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="#"]');if(a&&!e.metaKey&&!e.ctrlKey&&(a.pathname===location.pathname||a.pathname==='/')&&tobu(a.hash)){e.preventDefault();history.replaceState(null,'',a.hash)}});
 $('main').addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const t=ST.find(t=>t.B.some(b=>b.b.contains(e.target)));if(t&&(Yy<t.y0-.05||Yy>t.y1+.05))scrollTo({top:modosu((t.y0+t.y1)/2),behavior:'instant'})});
 window.__AN={get C(){return C},get Y(){return Yy},get TOM(){return TOM},ST:()=>ST,ALL:()=>ALL,TX,Q,KU:()=>SHO.map(e=>{const a=ST.filter(t=>t.e===e);return{e,u:a[0].y0+.12,z:a.at(-1).y0+.12}}),modosu,koe:()=>[koe?.className,koe?.textContent]};
 window.__KB?kobito():addEventListener('kobito',kobito,{once:true});requestAnimationFrame(wa)};
fetch(IMG+'mono.json?v=1').then(r=>r.json()).then(hajime).catch(e=>console.warn(e))})();
