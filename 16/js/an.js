/* © mitsulab. 案16「積み木の絵巻」。章の前で、その章の中身が、10cm ほどの積み木（8粒＝1byte）で、ひとりでに組み上がる。札が来る前に、ほどけて、足もとに小さな物だけが残る。
   形は、公開中の町と同じ部品（tsumiki16.mjs で、見える面だけにした物） */
(()=>{const AN=2.5,HAYA=matchMedia("(max-width:760px)").matches?.68:1,AI=()=>AN,ato=()=>awase();
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,SP=matchMedia('(max-width:760px)').matches,$$=(s,e=document)=>[...e.querySelectorAll(s)],$=s=>document.querySelector(s);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* 章を画面に止めて見せる、縦の送り。Y＝巻のどこにいるか（画面の高さ＝1。0＝前半の終わりが画面の下の端）、TOM＝送りと Y の対応、SOKO＝章の中身が見える所の下の端 */
const SHO=$$('main>.sho:not(.eg_)'),nag=document.createElement('div');let W=0,H=0,P0=0,KU=[],TOM=[],Y=0,vy=0;const SOKO=SP?.715:.735;
const narabe=()=>{KU=[];let y=0,u=0;TOM=[[-9,-9],[0,0]];const HY=typeof HAYA==='number'?HAYA:1,mae=(v,r=.7*HY)=>{if(v<=TOM.at(-1)[1])return;y+=(v-TOM.at(-1)[1])*r;TOM.push([y,v])},tome=h=>{y+=h;TOM.push([y,TOM.at(-1)[1]])};mae(1,1);
 SHO.forEach((e,i)=>{const ai=AI(i,e);u+=ai;if(i===0||ai>2){mae(u-1-(ai-2)/2);tome(.3)}/* 景色だけの所 */mae(u);tome(SP?.22:.36);const t=e.getBoundingClientRect().top,u0=u,k={e,u,z:u,B:[]};
  /* 一つずつ見せる物：題・札・表・ボタン */
  k.B=$$('.maki>header,.fudas>li,.hondana .ga,.hondana span.li,.iyb,.ashi,.maki>figure,.bun,.nenpu,.s8-tb,.musu',e).filter(b=>b.offsetHeight).map(b=>{const r=b.getBoundingClientRect();return{b,t:(r.top-t)/H,s:(r.bottom-t)/H,o:-1}});
  if(SP)for(const b of k.B)if(b.b.matches('.fudas>li,.hondana .ga')){u=Math.max(u,u0+b.t-.05);mae(u);tome(.24*HY)}
  /* 画面に入りきらない分は、そのまま下へ読む */
  const s=Math.max(...k.B.map(b=>b.s))+.01;k.h=s;if(u0+s-SOKO>u){u=u0+s-SOKO;mae(u,1);tome(.3)}k.z=u;KU.push(k)});nag.style.height=(y+.25)*H+'px';P0=nag.getBoundingClientRect().top+scrollY};
const susu=y=>{for(let i=1;i<TOM.length;i++){const[a,p]=TOM[i-1],[b,q]=TOM[i];if(y<=b){const t=(y-a)/Math.max(.001,b-a);return i<3||q-p>1.7?p+(q-p)*t:p+(q-p)*(t*t*(3-2*t)*.55+t*.45)}}return TOM.at(-1)[1]};
const modosu=v=>{let r=TOM.at(-1)[0];for(let j=1;j<TOM.length;j++)if(v<=TOM[j][1]+.001){const[a,p]=TOM[j-1],[b,q]=TOM[j];r=a+(b-a)*(q>p?(v-p)/(q-p):.3);break}return P0-H+r*H};
const okuru=dt=>{const m=susu((scrollY-P0+H)/H),y0=Y;Y+=(m-Y)*(1-Math.exp(-dt/80));if(Math.abs(m-Y)<.0005||Math.abs(m-Y)>4)Y=m;vy+=((Y-y0)/dt*1000-vy)*.2;for(const k of KU){const y=k.u-Y,o=y>SOKO||y<-k.h-.03;if(o!==k.o){k.o=o;k.e.classList.toggle('saru_',o)}if(o){if(k.y!==99){k.y=99;k.e.style.transform='translate3d(-9999px,0,0)'}continue}if(k.y===y)continue;k.y=y;k.e.style.transform=`translate3d(0,${(y*H).toFixed(1)}px,0)`;
 /* 下の端では、切れ目を見せずに、うすく現れる */
 k.e.style.clipPath=y+k.h>SOKO?`inset(-300px 0 calc(100% - ${((SOKO-y)*H).toFixed(1)}px) 0)`:'none';for(const b of k.B){const q=y+b.s-SOKO,h=b.s-b.t,g=b.b.matches('.hondana span.li,.bun,.nenpu,.s8-tb,.iyb')||SP&&h>SOKO*.6&&b.b.matches('.maki>header');if(g){const m=q>0?`linear-gradient(#000 ${((h-q)*H-46).toFixed()}px,#0000 ${((h-q)*H-4).toFixed()}px)`:'';if(m!==b.m)b.b.style.maskImage=b.m=m;continue}const a=h>SOKO*.8?1-ss(SOKO-.12,SOKO,y+b.t):1-ss(.01,Math.min(h,.32),q);if(Math.abs(a-b.o)>.004){b.o=a;b.b.style.opacity=a>.995?'':a.toFixed(3);b.b.classList.toggle('kie_',a<.5)}}}};
const nao=()=>{const w=innerWidth;if(!SP||w!==W)H=innerHeight;W=w;for(const k of KU){k.y=null;k.o=null;k.e.style.transform='none';k.e.style.clipPath='none';k.e.classList.remove('saru_')}narabe();ato?.()};
const tobu_=h=>{const k=KU.find(k=>'#'+k.e.id===h);if(!k)return false;scrollTo({top:modosu(k.u)+2,behavior:'instant'});return true};
const hajime=()=>{document.body.classList.add('tate_');SHO[0].before(nag);let W0=0,t=0;const n=()=>{clearTimeout(t);t=setTimeout(nao,60)};addEventListener('resize',n);document.fonts?.ready.then(n);addEventListener('load',()=>{nao();tobu_(location.hash)});nao();
 /* 前半の高さや、章の中身の高さが変わったら、合わせなおす */
 const ro=new ResizeObserver(()=>{const q=$('#towa').offsetHeight+($('.eg_')?.offsetHeight||0)+KU.reduce((s,k)=>s+k.e.offsetHeight,0);if(Math.abs(q-W0)>2){W0=q;n()}});[$('#towa'),$('.eg_'),...SHO].forEach(e=>e&&ro.observe(e));
 addEventListener('hashchange',()=>tobu_(location.hash));document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="#"]');if(a&&!e.metaKey&&!e.ctrlKey&&(a.pathname===location.pathname||a.pathname==='/')&&tobu_(a.hash)){e.preventDefault();history.replaceState(null,'',a.hash)}});
 $('main').addEventListener('focusin',e=>{const k=KU.find(k=>k.e.contains(e.target));if(!k||!e.target.matches(':focus-visible'))return;const b=k.B.find(b=>b.b.contains(e.target));if(!b)return;const w=SP&&b.b.matches('.fudas>li,.hondana .ga')?cl(k.u+b.t-.05,k.u,k.z):cl(k.u+b.s-SOKO,k.u,k.z);if(Y>w+.02||Y<w-.02)scrollTo({top:modosu(w)+2,behavior:'instant'})})};
const{PI,sin,cos,abs,min,max,hypot}=Math,c=document.createElement('canvas');c.id='k16';c.setAttribute('aria-hidden','true');const gl=!RM&&c.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'});if(!gl)return;
const TS=.3030303/24,BAI=SP?1.32:1.6,G=TS*BAI/4,DZ=SP?4:3.3,CAM=SP?1.5:1.2,HO=.502,FO=1.0625,TSU=new URL('../tsu/',document.currentScript.src).href;
const nl=(x,y,z)=>{const l=hypot(x,y,z);return[x/l,y/l,z/l]},SUN=nl(1.5,1,1.19),LX=nl(SUN[2],0,-SUN[0]),LY=[SUN[1]*LX[2]-SUN[2]*LX[1],SUN[2]*LX[0]-SUN[0]*LX[2],SUN[0]*LX[1]-SUN[1]*LX[0]],HH=SP?1.75:2.75,KG=SP?1024:1536;
const vs=`#version 300 es
precision highp float;precision highp int;layout(location=1)in vec3 a;layout(location=2)in vec2 wh;layout(location=3)in vec3 ce;layout(location=4)in vec2 da;layout(location=5)in vec4 ct;layout(location=6)in vec4 fl;
uniform vec4 C;/* 1/横縦比, 地平, 焦点, 目の高さ */uniform vec2 pg;uniform int m;uniform vec3 X,Y,L;uniform float hh;out vec3 vc,vn,vw,vq;out float hk;
void main(){int e=int[6](0,1,2,0,2,3)[gl_VertexID];int d=int(da.x+.5),ax=d/2,u=(ax+1)%3,v=(ax+2)%3;vec3 p=a,n=vec3(0.);n[ax]=(d&1)==1?-1.:1.;if(e==1||e==2)p[u]+=wh.x;if(e>1)p[v]+=wh.y;
 float P=mix(pg.x,pg.y,fl.y),s=clamp((P*1.34-ct.w)/.34,0.,1.);if(s<=0.||(s>=1.&&fl.w>.5)){gl_Position=vec4(2.,2.,2.,1.);return;}
 s=s*s*(3.-2.*s);float o=1.-s,an=(fl.z-.5)*1.5*o,ca=cos(an),sa=sin(an),k=smoothstep(0.,.55,s);vq=p*.25;vec3 q=(p-ce)*k;q.xz=mat2(ca,-sa,sa,ca)*q.xz;n.xz=mat2(ca,-sa,sa,ca)*n.xz;q=(q+ce)*${G.toFixed(7)};q.y+=o*o*(.22+.5*fl.z);q.x+=(fract(fl.z*7.3)-.5)*.5*o*o;q.z-=${DZ.toFixed(2)};
 int A=(int(da.y+.5)>>(e*2))&3;float ao=A==3?1.:A==2?.91:A==1?.78:.6;hk=fl.x;vc=pow(ct.rgb,vec3(2.2))*mix(ao,1.,hk);vn=n;vw=q;
 if(m==1){vec3 r=q-vec3(0.,${(SP?.75:.62).toFixed(2)},-${DZ.toFixed(2)});gl_Position=vec4(dot(X,r)/hh,dot(Y,r)/hh,-dot(L,r)/6.,1.);return;}
 float z=-q.z;gl_Position=vec4(q.x*C.z*2.*C.x,((q.y-C.w)*C.z+(.5-C.y)*z)*2.,(z-1.)/12.*2.*z-z,z);}`;
const YK=`#version 300 es
precision highp float;uniform vec4 C;out vec3 vw;void main(){vec2 g=vec2(gl_VertexID&1,gl_VertexID>>1);vw=vec3(mix(-3.4,3.4,g.x),0.,mix(-1.6,-7.,g.y));float z=-vw.z;gl_Position=vec4(vw.x*C.z*2.*C.x,((.001-C.w)*C.z+(.5-C.y)*z)*2.,0.,z);}`;
const KAGE=`uniform sampler2D T;uniform vec3 X,Y,L;uniform float hh;vec3 iti(vec3 w){vec3 r=w-vec3(0.,${(SP?.75:.62).toFixed(2)},-${DZ.toFixed(2)});return vec3(dot(X,r)/hh,dot(Y,r)/hh,-dot(L,r)/6.)*.5+.5;}
const vec2 E[12]=vec2[](vec2(-.33,-.41),vec2(-.84,-.07),vec2(-.70,.46),vec2(-.20,.62),vec2(.96,-.19),vec2(.47,-.48),vec2(.52,.77),vec2(.19,-.89),vec2(.51,.06),vec2(.90,.41),vec2(-.32,-.93),vec2(.02,.1));`;
const fs=`#version 300 es
precision highp float;precision highp sampler2D;in vec3 vc,vn,vw,vq;in float hk;uniform float al,ex;out vec4 o;${KAGE}
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 N=normalize(vn);float d=max(dot(N,L),0.);if(d>0.){vec3 q=iti(vw+N*.008);float a=0.;for(int i=0;i<8;i++)a+=step(q.z-.0011,textureLod(T,q.xy+E[i]*.0034/hh,0.).r);d*=a/8.;}
 float y=N.y*.5+.5,ne=smoothstep(-.01,.14,vw.y)*.45+.55,g=ns(vq*.9)*.5+ns(vq*2.3)*.5;vec3 k=mix(vec3(dot(vc,vec3(.3,.6,.1))),vc,.84)*mix(1.05,.86,smoothstep(.3,.75,g));
 vec3 v=k*(vec3(1.22,.95,.66)*d+(vec3(.23,.29,.39)*(.45+.55*y)+vec3(.09,.07,.05)*(1.-y))*ne);v=mix(v,k*1.25,hk*.45);v=mix(v,vec3(.17,.18,.19),smoothstep(3.2,7.,-vw.z)*.30);o=vec4(pow(v*ex,vec3(.4545)),1.)*al;}`;
const yf=`#version 300 es
precision highp float;precision highp sampler2D;in vec3 vw;uniform float al;out vec4 o;${KAGE}
void main(){vec3 q=iti(vw);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>1.)discard;float n=0.,d=0.;for(int i=0;i<12;i++){float z=textureLod(T,q.xy+E[i]*.03/hh,0.).r;if(z<q.z-.0006){n++;d+=q.z-z;}}if(n<.5)discard;d=d/n*12.;float R=clamp(d*.028,.003,.035)/hh,a=0.;for(int i=0;i<12;i++)a+=step(textureLod(T,q.xy+E[i]*R,0.).r,q.z-.0006);a=a/12.*.66*al*(1.+.3*exp(-d/.08));o=vec4(vec3(.035,.055,.10)*a,a);}`;
const pg=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}gl.useProgram(p);u.X&&gl.uniform3fv(u.X,LX);u.Y&&gl.uniform3fv(u.Y,LY);u.L&&gl.uniform3fv(u.L,SUN);u.hh&&gl.uniform1f(u.hh,HH);u.T&&gl.uniform1i(u.T,0);return{p,u}};
const A_=pg(vs,fs),B_=pg(vs,`#version 300 es
precision mediump float;void main(){}`),D_=pg(YK,yf);
const ta=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,ta);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,KG,KG);for(const[a,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,v);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,ta,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
/* ── 章ごとの積み木。近い章だけを読み、遠い章は捨てる */
const KE=[];/* {id, m:景色だけの所の Y, u, z, va, n, n0, yo} */
const yomu=async k=>{if(k.yo)return;k.yo=1;try{const r=await fetch(TSU+k.id+(SP?'_s':'')+'.gz?v=2');if(!r.ok)throw r.status;const b=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=b.length/24,A=new Uint8Array(b.length);for(let j=0;j<24;j++)for(let i=0,q=j,o=j*n;i<n;i++,q+=24)A[q]=b[o+i];let n0=0;while(n0<n&&A[n0*24+21]===0)n0++;
 /* 低い物が、画面のどこにあるか（こびっとが、すきまに立つため）。1こま＝奥行き1に対して 0.01 */
 {const q=new DataView(A.buffer),m=k.fu=new Uint8Array(200);for(let i=n0;i<n;i++){const o=i*24,z=DZ-q.getInt16(o+4,true)*G;if(q.getInt16(o+2,true)*G>.05&&z<4.2){const j=Math.round(q.getInt16(o,true)*G/z*100)+100;if(j>=0&&j<200)m[j]=1}}k.tk=null}
 k.b=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,k.b);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);k.V=[0,n0].map(s=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,k.b);for(const[l,q,t,no,o]of[[1,3,gl.SHORT,0,0],[2,2,gl.UNSIGNED_BYTE,0,6],[3,3,gl.SHORT,0,8],[4,2,gl.UNSIGNED_BYTE,0,14],[5,4,gl.UNSIGNED_BYTE,1,16],[6,4,gl.UNSIGNED_BYTE,1,20]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,q,t,!!no,24,o+s*24);gl.vertexAttribDivisor(l,1)}return v});gl.bindVertexArray(null);k.n0=n0;k.n=n;my=-1}catch(e){console.warn(k.id,e);k.yo=0}};
const suteru=k=>{if(!k.V)return;k.V.forEach(v=>gl.deleteVertexArray(v));gl.deleteBuffer(k.b);k.V=null;k.yo=0};
const awase=()=>{const r=min(SP?1.7:1.4,devicePixelRatio||1);if(c.width!==(W*r|0)||c.height!==(H*r|0)){c.width=W*r|0;c.height=H*r|0}KU.forEach((k,i)=>{const e=KE[i]||={id:k.e.id};e.m=k.u-1-(AN-2)/2;e.u=k.u;e.z=k.z;e.h=k.h});my=-1};
let KI=-1,p1=0,p2=0,al=0;
const tatsu=dt=>{let i=KE.findIndex((k,i)=>Y<(KE[i+1]?.m??1e9)-.52);if(i<0)i=0;const k=KE[i];if(!k)return;if(i!==KI){KI=i;p1=p2=0;KE.forEach((q,j)=>{if(abs(j-i)>1)suteru(q)})}if(Y>-1){yomu(k);if(k.V&&KE[i+1])yomu(KE[i+1])}
 /* 組み上がる（景色だけの所の手前）→ ほどける（題が来る前に、上から）。小さな物は、札の足もとに残る */
 const m=k.m,o=nag.getBoundingClientRect().bottom>-H*.1,q1=k.V?ss(m-.52,m-.08,Y)*(1-cl((Y-m-.10)/.40)):0,q2=k.V?cl((Y-m+.35)/.4)*(1-cl((Y-k.z-.35)/.35)):0,e=1-Math.exp(-dt/70);p1+=(q1-p1)*e;p2+=(q2-p2)*e;if(abs(p1-q1)<.0008)p1=q1;if(abs(p2-q2)<.0008)p2=q2;al=o?1:0;
 const key=i+'|'+p1.toFixed(4)+'|'+p2.toFixed(4)+al;if(key===my)return;my=key;const aru=al&&k.V&&(p1>0||p2>0);if(!aru){if(c.v!==0){c.v=0;c.style.visibility='hidden'}return}if(c.v!==1){c.v=1;c.style.visibility='visible'}
 const all=()=>{if(p1>0){gl.bindVertexArray(k.V[0]);gl.drawArraysInstanced(gl.TRIANGLES,0,6,k.n0)}if(p2>0&&k.n>k.n0){gl.bindVertexArray(k.V[1]);gl.drawArraysInstanced(gl.TRIANGLES,0,6,k.n-k.n0)}};
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,KG,KG);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(B_.p);gl.uniform2f(B_.u.pg,p1,p2);gl.uniform1i(B_.u.m,1);all();
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,ta);gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const C=[H/W,HO,FO,CAM];
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.useProgram(D_.p);gl.uniform4fv(D_.u.C,C);gl.uniform1f(D_.u.al,1);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.useProgram(A_.p);gl.uniform4fv(A_.u.C,C);gl.uniform2f(A_.u.pg,p1,p2);gl.uniform1i(A_.u.m,0);gl.uniform1f(A_.u.al,1);gl.uniform1f(A_.u.ex,1.04);all();gl.bindVertexArray(null)};
/* ── こびっと：組み上がる物を見上げ、札のそばに立つ。章が変わると、少し歩いて場所を変える。触れると、はねて返事をする */
let ko=null,bx=null,koe=null,ALL=[],T=0,kw=null,kt=-9,hi=0,FL=900;
const kobito=()=>{const K=window.__KB;if(!K||bx)return;bx=document.createElement('div');bx.id='ko16';koe=document.createElement('p');koe.className='koe1';koe.setAttribute('aria-hidden','true');bx.append(koe);document.body.append(bx);
 const ID=(SP?['mimi','inu','noki']:['dote','katari','inu','mimi','kaeru','nae']).filter(q=>K.aru(q)),BA=SP?[-.50,.06,.50]:[-1.82,-1.12,-.38,.30,1.10,1.80],DD=SP?[3.46,3.36,3.5]:[2.90,2.98,2.86,2.94,2.88,3.0];
 /* 立つ場所：低い物と、ほかの子に重ならず、画面の端で切れない所のうち、もとの並びにいちばん近い所 */
 const tachi=n=>{const k=KE[KI]||{},ky=W+'/'+H+'/'+!!k.fu;if(!k.tk||k.ky!==ky){k.ky=ky;const L=W/H/2/FO-(SP?.047:.062),N=ID.length,hb=SP?3:4,ma=SP?.10:.115,R=[];for(let i=0;i<N;i++){const g=cl(BA[i]/DD[i]*(SP?1:min(1.1,W/H/1.6))+(((KI+1)*(i+2)*.377)%1-.5)*(SP?.04:.13),-L,L),a=i?R[i-1]+ma:-L,b=L-(N-1-i)*ma;let m=1e9,r=cl(g,a,b);for(let x=a;x<=b+.001;x+=.01){let o=0;if(k.fu)for(let j=-hb;j<=hb;j++)o+=k.fu[Math.round(x*100)+100+j]||0;const c=abs(x-g)+o*(SP?.05:.06);if(c<m){m=c;r=x}}R.push(r)}k.tk=R}return k.tk[n]};
 class Hito extends K.Hito{constructor(k,n){super(k,K.BIT,[{t:0,p:[0,0],a:'tatsu',yaw:0}]);this.id_=k;this.n=n;this.r=(n*.618)%1;this.px=BA[n];this.D=DD[n];this.ha=-9;this.kn=-1}
  step(t,dt){T=t;const d=tachi(this.n)*this.D-this.px,h=t-this.ha;let a,y,tt=t;if(abs(d)>.02&&!(h>=0&&h<1.7)){const v=min(abs(d)*2.2+.06,.62);this.px+=Math.sign(d)*min(abs(d),v*dt);a='aruku';y=d<0?-1.3:1.3;this.ph+=dt*1.6}
   else{const s=((t/6+this.r*5|0)+this.n)%4,mi=-this.px*.28;[a,y]=p1>.15?[['bonyari',PI*.97],['nozoku',PI*.86],['tatsu',PI*.8],['tefuri',mi]][s]:[['tatsu',mi],['tefuri',mi],['bonyari',PI*.9],['nozoku',mi*1.3]][s];if(h>=0&&h<1.7){a=h<.95?'tobu':'tefuri';y=0;tt=h}}
   let e=y-this.yaw;e=((e+PI)%(PI*2)+PI*2)%(PI*2)-PI;this.yaw+=e*min(1,dt*(h<1.7?16:5));this.x=this.px;this.z=-this.D;this.y=0;this.ko.pose(dt,a,tt,this.ph||0,0)}
  oku(){return{x:W/2+FL*this.x/this.D,y:H*HO+FL*CAM/this.D,h:.303*FL/this.D}}}
 ALL=ID.map((k,n)=>new Hito(k,n));ko=K.dai(bx,'left:0;top:0;width:100%;height:100%',(w,h)=>{FL=h*FO;return{cam:[w/2,h*HO,FL,CAM],Z:0,al:.7,ex:1.03,mi:1,hiro:.3,L:ALL}});ko.L=ALL};
const kotoba=h=>(window.__KO||[]).find(q=>q.id===h.id_)?.koto,iu=h=>{const t=kotoba(h);h.ha=T;if(!t?.length)return;kw=h;kt=T;koe.textContent=t[++h.kn%t.length];koe.classList.add('on')};
const ataru=e=>{if(!ko||bx.o!==1||e.target.closest?.('a,button,summary,input,.mt-soko'))return null;for(const h of ALL){const o=h.oku();if(abs(e.clientX-o.x)<max(24,o.h*.42)&&e.clientY<o.y+8&&e.clientY>o.y-max(48,o.h*1.1))return h}return null};
addEventListener('click',e=>{const h=ataru(e);if(h)iu(h)});let yu=false;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const u=!!ataru(e);if(u!==yu){yu=u;document.documentElement.style.cursor=u?'pointer':''}},{passive:true});
let mt=0,my=-1;const wa=n=>{requestAnimationFrame(wa);if(document.hidden)return;const dt=min(60,n-mt)||16;mt=n;okuru(dt);tatsu(dt);if(!bx)return;const o=al&&Y>.2?1:0,op=ss(.3,.7,Y);if(o!==bx.o){bx.o=o;bx.style.visibility=o?'visible':'hidden';ko.L=o?ALL:[]}if(op!==bx.a){bx.a=op;ko.c.style.opacity=op}if(!o)return;
 if(!kw&&p1<.05&&abs(vy)<.01&&T-hi>4){hi=T;const q=ALL.filter(kotoba);if(q.length)iu(q[T*7%q.length|0])}
 if(kw){const p=kw.oku(),q=koe.offsetWidth,x=cl(p.x-q/2,14,W-q-14);koe.style.setProperty('--l',(p.x-x)+'px');koe.style.transform=`translate(${x}px,${p.y-p.h*1.16-koe.offsetHeight}px)`;if(T-kt>3.6||abs(vy)>.08&&T-kt>.3){koe.classList.remove('on');kw=null;hi=T}}};
window.__AN={get Y(){return Y},get TOM(){return TOM},get P(){return[KI,p1,p2]},KE,KU:()=>KU,ALL:()=>ALL,modosu,koe:()=>[koe?.className,koe?.textContent]};
const sd=$('#sando');sd?sd.after(c):document.body.append(c);hajime();window.__KB?kobito():addEventListener('kobito',kobito,{once:true});requestAnimationFrame(wa)})();
