/* © mitsulab. 案4「こびっとの町」：先に撮った画と奥行きから、道を歩く景色をその場で描く。字と動画は HTML のまま、町の板に張りつく */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],O=JSON.parse($('#oki').textContent),{D,H,U,P}=O,N=P.length,TAU=Math.PI*2;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,RD=Math.PI/180;
const html=document.documentElement,cv=$('#gl'),BA=$$('.basho');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){html.className='hira';throw new Error('WebGL2 が使えないので、ふつうの頁で出します')}
let W=0,HT=0,DP=1,sp=false,hoso=false,s=1,F=0,top_=0,sita=0,ST=[],LG=[],LEN=0;
/* ── 描く ── */
const VS=`#version 300 es
precision highp float;uniform highp usampler2D uz;uniform mat4 M;uniform vec2 T;out vec3 p;out float g;
float Z(int x,int y){return 65535.*.3/float(max(texelFetch(uz,clamp(ivec2(x,y),ivec2(0),ivec2(320,180)),0).r,1u));}
void main(){int i=gl_VertexID,x=i%321,y=i/321;float z=Z(x,y),a=Z(x-1,y),b=Z(x+1,y),c=Z(x,y-1),d=Z(x,y+1);float n=min(z,min(min(a,b),min(c,d))),m=max(z,max(max(a,b),max(c,d)));g=step(.28,(m-n)/n)*step(m,200.);/* 奥行きがとぶ所 */p=vec3((float(x)/160.-1.)*T.x,(1.-float(y)/90.)*T.y,-1.)*z;gl_Position=M*vec4(p,1.);}`,
FS=`#version 300 es
precision highp float;uniform sampler2D t;uniform vec2 T;uniform vec3 a;uniform float bo,lo;in vec3 p;in float g;out vec4 o;
void main(){if(a.z>.5&&g>.75)discard;vec2 q=p.xy/-p.z/T;vec2 u=q*vec2(.5,-.5)+.5;vec3 c=g>.45?textureLod(t,u,lo+mix(0.,4.5,bo*min(1.,(g-.45)*4.))).rgb:textureLod(t,u,lo).rgb;float e=mix(1.,smoothstep(0.,.10,min(min(u.x,1.-u.x),min(u.y*.7,(1.-u.y)*.9))),a.y);o=vec4(c,a.x*e);}`;
const pg=gl.createProgram();for(const[k,q]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,q);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(pg,h)}gl.linkProgram(pg);gl.useProgram(pg);
const L=Object.fromEntries(['M','T','a','t','uz','bo','lo'].map(k=>[k,gl.getUniformLocation(pg,k)]));gl.uniform1i(L.t,0);gl.uniform1i(L.uz,1);
const ix=new Uint32Array(320*180*6);for(let y=0,o=0;y<180;y++)for(let x=0;x<320;x++){const a=y*321+x;ix.set([a,a+321,a+1,a+1,a+321,a+322],o);o+=6}
gl.bindVertexArray(gl.createVertexArray());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);const TX=Math.tan(39*RD),TY=TX*9/16;gl.uniform2f(L.T,TX,TY);const an=gl.getExtension('EXT_texture_filter_anisotropic');
/* 画のない所：その場所の空と地面の色で、なめらかに塗る */
const p2=gl.createProgram();for(const[k,q]of[[gl.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.,.9999,1.);}`],[gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec3 c[4];uniform vec2 y;out vec4 o;void main(){float e=(gl_FragCoord.y-y.x)/y.y;o=vec4(e<0.?mix(c[1],c[0],smoothstep(0.,-.05,e)):e<.25?mix(c[1],c[2],e*4.):mix(c[2],c[3],min(1.,(e-.25)*2.8)),1.);}`]]){const h=gl.createShader(k);gl.shaderSource(h,q);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p2,h)}gl.linkProgram(p2);const L2={c:gl.getUniformLocation(p2,'c'),y:gl.getUniformLocation(p2,'y')},sora=(i,t)=>{const a=O.SO[i],b=O.SO[i+1]||a;gl.useProgram(p2);gl.uniform3fv(L2.c,a.map((v,k)=>mix(v,b[k],t)/255));gl.uniform2f(L2.y,(HT-top_)*DP,F*DP);gl.drawArrays(gl.TRIANGLES,0,3);gl.useProgram(pg)};
const E={};/* 画：k＝名 q＝いま持っている細かさ 0なし 1小 2大 */
const nuru=(e,b)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);an&&gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);if(e.t)gl.deleteTexture(e.t);e.t=t;e.w=b.width;b.close?.();ugoku()};
/* 画を渡すのは、一コマに一枚だけ（動きを止めない） */
let NR=Promise.resolve();const hima=()=>NR=NR.then(()=>new Promise(r=>{let a=0;const f=()=>{if(!a){a=1;r()}};requestAnimationFrame(f);setTimeout(f,60)}));
const toru=async(k,q)=>{const e=E[k]??={q:0,m:0};if(e.m>=q)return;const mae=e.m;e.m=q;try{
 const z=mae?null:fetch(`img/${k}.z`).then(async r=>{if(!r.ok)throw r.status;const b=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=321*181,d=new Uint16Array(n);for(let i=0,p=0;i<n;i++){const v=b[i]<<8|b[n+i];d[i]=p=i%321?p+v&65535:v}const t=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,2);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16UI,321,181,0,gl.RED_INTEGER,gl.UNSIGNED_SHORT,d);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);e.z=t});z?.catch(()=>{});
 const r=await fetch(`img/${k}${q<2?'_k':'AS'.includes(k[0])&&(sp||W*DP<1200)?'_s':''}.webp`);if(!r.ok)throw r.status;const b=await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'});await z;await hima();if(e.q<q&&e.m){e.q=q;nuru(e,b)}else b.close()}catch(x){e.m=mae;console.warn(k,x)}};
const suteru=k=>{const e=E[k];if(!e||e.q<2)return;gl.deleteTexture(e.t);e.t=null;e.q=e.m=0;gl.deleteTexture(e.z);e.z=null;toru(k,1)};
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
/* 世界：x 東・y 北・z 上。カメラの右＝(cos h,-sin h,0)、前＝(sin h,cos h,0) */
const tori=(v,h)=>{const c=Math.cos(h),n=Math.sin(h);return[c,-n,0,0, 0,0,1,0, -n,-c,0,0, v[0],v[1],H,1]},miru=(v,h)=>{const c=Math.cos(h),n=Math.sin(h);return[c,0,-n,0, -n,0,-c,0, 0,1,0,0, -(v[0]*c-v[1]*n),-H,v[0]*n+v[1]*c,1]};
const sha=()=>{const n=.12,f=400;return[2*F/W,0,0,0, 0,2*F/HT,0,0, 1-2*cx_/W,1-2*top_/HT?-(1-2*top_/HT):0,-(f+n)/(f-n),-1, 0,0,-2*f*n/(f-n),0]};
const kaku=(k,v,h,a,hu,VP,nu=0)=>{const e=E[k];if(!e?.t||!e.z||a<=.003)return false;gl.clear(gl.DEPTH_BUFFER_BIT);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,e.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,e.z);gl.uniformMatrix4fv(L.M,false,mul(VP,tori(v,h)));gl.uniform3f(L.a,a,hu,nu);gl.uniform1f(L.bo,cl((Math.hypot(v[0]-cam.v[0],v[1]-cam.v[1])-.15)/1.2));gl.uniform1f(L.lo,Math.max(0,Math.log2(e.w/(2*TX)/(F*DP))-.35));gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0);return true};
/* 画面の倍率：場所ごと（スマホは、板一枚がちょうど入る大きさに）。歩く間はなめらかに移る */
let SS=[];const sukesi=(i,m)=>{const a=SS[i],b=SS[i+1]||a,z=mix(a[1],b[1],m);s=a[0]*Math.pow(b[0]/a[0],m);F=s*U*D;sita=z;top_=HT-(H-sita)*s*U};
/* ── 立ちどまる所を決める：画面に入る柱間だけを一組に ── */
const hakaru=()=>{W=html.clientWidth;HT=innerHeight;DP=Math.min(devicePixelRatio||1,sp?2:2);sp=W<=760;cv.width=Math.round(W*DP);cv.height=Math.round(HT*DP);html.classList.toggle('sp',sp);
 const s0=Math.min(Math.max(.9,Math.min(HT/(6.1*U),W/(10.7*U)),W/(13.3*U)),HT/(4.75*U));SS=P.map(b=>{const s=sp?Math.min(W/((b.hw||2.16)*U),HT/((b.ht||4.95)*U)):s0,T=HT/(s*U),z=-cl((T-4.5)*(b.ht?.34:.62),.12,sp?b.ht?.6:.72:1.0);return[s,sp&&b.sz||z]});sukesi(0,0);
 hoso=sp||W/(s0*U)<10.3;const hold=HT*(sp?.34:.42),tr=HT*(sp?.5:.55),leg=HT*(sp?1.15:1.35);ST=[];LG=[];let y=0;
 P.forEach((b,i)=>{const s=SS[i][0],w=W/(s*U)-(sp?0:.1);b.I={...b.ita,...b.ji,...((i?sp:hoso)?b.sp:0)};let g=[],q=[...b.bay];let L0=q[0][0]-q[0][1]/2,L1=q.at(-1)[0]+q.at(-1)[1]/2;for(const k in b.I){if(/^n\d/.test(k))continue;const[,x,,w,,y]=b.I[k],f=D/(D+y);L0=Math.min(L0,(x-w/2)*f-.03);L1=Math.max(L1,(x+w/2)*f+.03)}
  if(L1-L0<=w)g=[cl(0,L1-w/2,L0+w/2)];else if(sp)g=q.map(a=>{/* その柱間の板が、画面のまん中に来る所（手前に出た板のずれも入れて） */let l=1e9,r=-1e9;for(const k in b.I){if(/^n\d/.test(k))continue;const[,x,,w,,y]=b.I[k];if(Math.abs(x-a[0])<a[1]/2){const f=D/(D+y);l=Math.min(l,(x-w/2)*f);r=Math.max(r,(x+w/2)*f)}}return l<r?(l+r)/2:a[0]*(1+.42/D)});else{let j=0;while(j<q.length){let e=j;const a=q[j][0]-q[j][1]/2;while(e+1<q.length&&q[e+1][0]+q[e+1][1]/2-a<=w)e++;g.push(a+w/2);if(e===q.length-1){g[g.length-1]=Math.min(a+w/2,L1-w/2);break}j=Math.max(j+1,e+1)}if(g.length>1)g[0]=L0+w/2}
  if(!sp&&g.length>1){g[0]-=.06;g[g.length-1]+=.06}
  if(i===0)g=[0];g=g.map(x=>cl(x,-6.88+W/(2*s*U),6.88-W/(2*s*U))*(W/(s*U)<13.7?1:0)).map(x=>Math.abs(x)<.05?0:x);
  g.forEach((x,j)=>{ST.push({i,j,x,y,e:y+hold,n:g.length});y+=hold;if(j<g.length-1){LG.push({a:ST.length-1,y,e:y+tr,k:1});y+=tr}else if(i<N-1){LG.push({a:ST.length-1,y,e:y+leg,k:0});y+=leg}})});
 LEN=y;$('#nobi').style.height=LEN+HT+'px';oku()};
/* ── 板を置く ── */
const IT=BA.map((b,i)=>$$('.ita',b).map(e=>({e,k:e.dataset.k})));
const oku=()=>{IT.forEach((l,i)=>l.forEach(o=>{const r=P[i].I[o.k];if(!r){console.warn('板がない',o.k);return}const[t,x,z,w,h,y]=r;o.w=Math.round(w*U);o.h=Math.round(h*U);o.O=[x-w/2,y-.012,z+h];o.sx=w/o.w;o.sz=h/o.h;o.x0=x-w/2;o.x1=x+w/2;const c=o.e.style;c.width=o.w+'px';c.height=o.h+'px'}));koOku();mae=''};
const iti=y=>{y=cl(y,0,LEN);for(let n=0;n<ST.length;n++){const a=ST[n];if(y<=a.e)return{i:a.i,n,x:a.x,t:0};const g=LG[n];if(!g)break;if(y<=g.e){const t=(y-g.y)/(g.e-g.y),b=ST[n+1];return g.k?{i:a.i,n:t<.5?n:n+1,x:mix(a.x,b.x,ss(0,1,t)),t:0,tr:t}:{i:a.i,n:t<.5?n:n+1,x:a.x,x2:b.x,t}}}const a=ST.at(-1);return{i:a.i,n:ST.length-1,x:a.x,t:0}};
const zahyo=(b,x)=>{const h=b.h*RD;return[b.v[0]+Math.cos(h)*x,b.v[1]-Math.sin(h)*x]};
let cx_=0,mae='',ima=-1,cam=null,nown=-1;
const egaku=y=>{const q=iti(y),b=P[q.i],n=P[q.i+1],h0=b.h*RD;let v=b.v,h=h0,t=q.t,m=0,ox=q.x;
 if(t&&n){const h1=n.h*RD,a=b.v,c=n.v;if(still){t=t<.5?0:1;v=t?c:a;h=t?h1:h0;ox=t?q.x2:q.x;q.t=t}else{m=ss(.06,1,t);m=mix(m,(t-.0)/1,.25);v=[mix(a[0],c[0],m),mix(a[1],c[1],m)];h=mix(h0,h1,ss(0,.62,t));ox=mix(q.x,q.x2,ss(0,.62,t))}}
 sukesi(q.i,ss(.2,.9,t));cx_=W/2-ox*F/D;cam={v,h,q,m,ox};const pr=sha(),VP=mul(pr,miru(v,h));gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.62,.70,.76,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const i=q.i,A=i?'A'+i:hoso?'S0':'A0';sora(i,ss(.1,.5,t));
 let ok=false;if(!t){if(i)ok=kaku(i>1?'B'+(i-1):hoso?'S0':'A0',P[i-1].v,h0,1,0,VP);ok=kaku(A,b.v,h0,1,0,VP)||ok}
 else{/* 道の上で撮った五枚のうち、前後の二枚をつなぐ。うしろの一枚で埋め、前の一枚を重ね、うしろの一枚を薄くしていく */
  const l=MI(i,b,n),g=l.filter(o=>E[o.k]?.t),x=cam.m;let a=0;while(a<g.length-2&&x>=g[a+1].m)a++;const p=g[a],w=g[a+1];
  if(p){ok=kaku(p.k,p.v,p.h,1,0,VP);if(w){const f=cl((x-p.m)/(w.m-p.m));kaku(w.k,w.v,w.h,1,0,VP,1);kaku(p.k,p.v,p.h,1-ss(.3,.72,f),0,VP,1);if(f>.72)kaku(w.k,w.v,w.h,ss(.72,.98,f),1-ss(.9,1,f),VP)}}
  if(i&&t<.42)ok=kaku(A,b.v,h0,ok?1-ss(.14,.4,t):1,ss(.02,.16,t),VP,ok?ss(.02,.1,t):0)||ok}
 /* 板 */
 const X=[Math.cos(h),-Math.sin(h)],f=[Math.sin(h),Math.cos(h)];
 for(let j=0;j<N;j++){const on=j===i&&t<.75?1-ss(.45,.7,t):j===i+1&&t>.3?ss(j===1?.62:.36,j===1?.8:.56,t):0,z=BA[j];if(!on){if(z.dataset.on){delete z.dataset.on;z.style.visibility='hidden'}continue}if(!z.dataset.on){z.dataset.on=1;z.style.visibility='visible'}const oo=on>.995?'':on.toFixed(3);if(z.style.opacity!==oo)z.style.opacity=oo;
  const c=P[j],hc=c.h*RD,cc=Math.cos(hc),sc=Math.sin(hc),fx=c.v[0]+sc*D,fy=c.v[1]+cc*D,hira=Math.abs(h-hc)<1e-5;
  for(const o of IT[j]){if(!o.w)continue;const wx=fx+cc*o.O[0]+sc*o.O[1]-v[0],wy=fy-sc*o.O[0]+cc*o.O[1]-v[1],x=wx*X[0]+wy*X[1],d=wx*f[0]+wy*f[1],z0=o.O[2]-H;
   if(hira){if(d<.3){o.e.style.transform='translate(-9999px)';continue}const k=F/d,sx=k*o.sx,px=Math.round((cx_+x*k)*DP)/DP,py=Math.round((top_-z0*k)*DP)/DP;o.e.style.transform=`matrix(${sx},0,0,${k*o.sz},${px},${py})`;o.R=[px,py,px+o.w*sx,py+o.h*k*o.sz]}
   else{const ex=[cc*X[0]-sc*X[1],cc*f[0]-sc*f[1]],d1=d+ex[1]*o.w*o.sx;if(d<.35||d1<.35){o.e.style.transform='translate(-9999px)';o.R=null;continue}const ax=(F*ex[0]*o.sx+cx_*ex[1]*o.sx)/d,ay=top_*ex[1]*o.sx/d,aw=ex[1]*o.sx/d,by=F*o.sz/d,cx=(F*x+cx_*d)/d,cy=(-F*z0+top_*d)/d;o.e.style.transform=`matrix3d(${ax},${ay},0,${aw},0,${by},0,0,0,0,1,0,${cx},${cy},0,1)`;const x2=cx_+F*(x+ex[0]*o.w*o.sx)/d1;o.R=[Math.min(cx,x2),0,Math.max(cx,x2),HT]}}}
 if(q.n!==nown){nown=q.n;tsuku(q)}return ok};
const MI=(i,b,n)=>{const h0=b.h*RD,h1=n.h*RD,v=f=>[mix(b.v[0],n.v[0],f),mix(b.v[1],n.v[1],f)];return[{k:i?'B'+i:hoso?'S0':'A0',m:0,v:b.v,h:h1},{k:'C'+i,m:.3,v:v(.3),h:mix(h0,h1,.8)},{k:'D'+i,m:.63,v:v(.63),h:h1},{k:'A'+(i+1),m:1,v:n.v,h:h1}]};
/* ── 着いた所のしたく：画を先に、動画は見えている所だけ ── */
const tsuku=q=>{const i=ST[q.n].i,A=k=>k?'A'+k:hoso?'S0':'A0';toru(A(i),2);if(i<N-1){i&&toru('B'+i,2);toru('C'+i,2);toru('D'+i,2);toru(A(i+1),2);if(i+1<N-1){toru('C'+(i+1),1);toru('B'+(i+1),1)}}if(i>0){toru(A(i-1),1);for(const k of'BCD')(i>1||k!=='B')&&toru(k+(i-1),i>1&&k==='B'?2:1)}for(const k in E){const n=+k.slice(1);if(Math.abs(n-i)>2)suteru(k)}
 if(i!==ima){ima=i;$$('#chizu a').forEach((a,j)=>j===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));history.replaceState(null,'','#'+P[i].id)}
 const n=q.n+1<ST.length;$('#tsugi').hidden=!n;$('#tsugi span').textContent='つぎへ'};
const douga=()=>{const q=cam?.q;if(!q)return;IT.forEach((l,i)=>{for(const o of l){const v=o.v??=$('video',o.e)||0;if(!v)continue;const on=!still&&(i===q.i&&q.t<.4||i===q.i+1&&q.t>.7)&&o.R&&o.R[2]>8&&o.R[0]<W-8&&!document.hidden;if(on){if(!v.src){v.src=sp?v.dataset.vs:v.dataset.v;v.addEventListener('playing',()=>v.classList.add('on'),{once:true})}if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()}})};
/* ── 動かす ── */
let Y=scrollY,ma=Y,raf=0,un=0;const ugoku=()=>{if(!raf)raf=requestAnimationFrame(koma)};let tm=0;
const koma=t=>{raf=0;const dt=Math.min(.05,(t-tm)/1000||.016);tm=t;if(AN){AN.t+=dt;const k=ss(0,AN.T,AN.t);ma=Y=mix(AN.a,AN.b,k);scrollTo(0,Y);if(k>=1)AN=null;egaku(ma);try{tomo(dt,1)}catch(e){console.error(e)}ugoku();return}Y=cl(scrollY,0,LEN);const d=Y-ma;ma=still||Math.abs(d)<.4?Y:ma+d*(1-Math.exp(-dt*(Math.abs(d)>HT*3?6:13)));egaku(ma);un=Math.abs(Y-ma);try{tomo(dt,un)}catch(e){console.error(e)};if(un>.01)ugoku()};
addEventListener('scroll',ugoku,{passive:true});let rz=0,ow=0,oh=0;addEventListener('resize',()=>{if(html.clientWidth===ow&&Math.abs(innerHeight-oh)<140&&sp)return;ow=html.clientWidth;oh=innerHeight;const i=ima,j=nown;hakaru();ma=Y=scrollY;nown=-1;const a=ST.find(a=>a.i===i);if(a)scrollTo(0,a.y+2);ugoku()});setInterval(douga,220);
const iku=(i,j=0,tobu)=>{const a=ST.find(a=>a.i===i&&a.j===j)||ST.find(a=>a.i===i);if(!a)return;const y=a.y+(a.e-a.y)*.4;if(tobu||still){AN=null;scrollTo(0,y);ma=Y=y}else suberu(y);ugoku()};
/* すべるように歩く。遠い時は、手前の道からはじめる */
let AN=null;const suberu=y=>{const L=HT*(sp?1.15:1.35)*.72;if(Math.abs(y-ma)>L*2.6){ma=Y=y-Math.sign(y-ma)*L;if(ma<0)ma=0;scrollTo(0,ma)}const d=Math.abs(y-ma);AN={a:ma,b:y,t:0,T:cl(.45+d/HT*.85,.5,1.9)};ugoku()};for(const k of['wheel','touchstart','pointerdown'])addEventListener(k,()=>{AN=null},{passive:true});
$('#tsugi').addEventListener('click',ev=>{const n=Math.min(ST.length-1,nown+1),a=ST[n];iku(a.i,a.j);if(!ev.detail)setTimeout(()=>/* キーボードの時は、着いた板へ */{const o=IT[a.i].find(o=>o.R&&o.R[0]>=-2&&o.R[2]<=W+2&&!o.e.matches('.m,.noren'));if(o){o.e.tabIndex=-1;o.e.focus({preventScroll:true})}},still?120:1950)});
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;const i=P.findIndex(b=>'#'+b.id===a.getAttribute('href'));if(i<0)return;e.preventDefault();const chi=!cz.hidden;if(chi&&!still)hasiru(i);else{chizuS(false);iku(i,0,!chi&&Math.abs(i-ima)>1&&still)}const h=$('h1,h2',BA[i]);if(h){h.tabIndex=-1;setTimeout(()=>h.focus({preventScroll:true}),chi?1300:60)}});
addEventListener('focusin',e=>{const b=e.target.closest?.('.basho');if(!b||e.target.matches('h1,h2,.ita'))return;const i=+b.dataset.i,o=IT[i].find(o=>o.e.contains(e.target));if(!o)return;b.scrollLeft=b.scrollTop=0;const m=(o.x0+o.x1)/2,l=ST.filter(a=>a.i===i),a=l.reduce((p,c)=>Math.abs(c.x-m)<Math.abs(p.x-m)?c:p);if(ST[nown]!==a||cam.q.t)iku(i,a.j,true)});
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='Escape')chizuS(false);const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const a=ST[cl(nown+d,0,ST.length-1)];e.preventDefault();iku(a.i,a.j)}});
/* 地図の上を、クンが道にそって走り、着いたら地図を閉じて、その場所へ歩く */
const kun=$('#kun'),KX=()=>P.map((b,i)=>O.CH[sp?1:0][i]);let KP=0,kr=0;const okuK=()=>{const X=KX(),i=Math.min(N-2,KP|0),f=KP-i,a=X[i],b=X[i+1];kun.style.left=mix(a[0],b[0],f)+'%';kun.style.top=mix(a[1],b[1],f)+'%'};
const hasiru=i=>{cancelAnimationFrame(kr);const a=KP,T=cl(260+Math.abs(i-a)*95,300,1150);let t0=0;kun.classList.toggle('mae',i>=a);kun.classList.add('go');const f=t=>{t0||=t;const k=ss(0,1,(t-t0)/T);KP=mix(a,i,k);okuK();if(k<1)kr=requestAnimationFrame(f);else{kun.classList.remove('go');chizuS(false);iku(i)}};kr=requestAnimationFrame(f)};
const cz=$('#chizu'),hi=$('#hiraku'),chizuS=v=>{if(cz.hidden!==v)return;cz.hidden=!v;hi.setAttribute('aria-expanded',v);if(v){KP=Math.max(0,ima);okuK();$('#chizu a[aria-current]')?.focus({preventScroll:true})}};hi.addEventListener('click',()=>chizuS(cz.hidden));$('#tojiru').addEventListener('click',()=>{chizuS(false);hi.focus()});cz.addEventListener('click',e=>{if(e.target===cz)chizuS(false)});
/* ── こびっと：場所ごとの子と、いっしょに歩く二人 ── */
let KB=null,TM=null;const KO={};let koOku=()=>{},tomo=()=>{};const G=4;/* 1粒の大きさ（板の px）。全員おなじ */
addEventListener('kobito',()=>{KB=window.__KB;ko_()});
const TOB={hachi:1,koumori:1,chou:1},SU=.0205;
/* 住む子：場所の中の位置 [だれ, 右m, 手前m, 高さm, 向き, しぐさ, 歩く先の右m] */
const SUMU={hello:()=>hoso?[['nae',.3,.8,0,.05,'tefuri'],['kaeru',1.0,.9,0,-.3,'haneru']]:[['aoi',-2.0,.7,0,.35,'tefuri'],['nae',-1.35,.2,0,.1,'tatsu'],['kaeru',.75,.2,0,-.2,'haneru'],['mimi',-3.0,.3,0,.5,'yomu'],['megane',-1.27,.1,4.37,.2,'suwaru']],
 sengen:()=>[['toki',-1.05,.7,0,-2.4,'tatsu'],['megane',2.95,.75,0,-2.2,'nozoku']],
 kaihatsu:()=>[['megane',-3.1,.95,0,2.6,'nozoku'],['inu',.9,1.05,0,-.4,'suwaru'],['hachi',2.0,.8,1.75,-.3,'kakeru']],
 sakuhin:()=>[['mimi',-1.2,1.0,0,2.9,'tatsu'],['chou',1.1,.9,.5,.2,'kakeru'],['kaze',3.0,1.1,0,-2.7,'nozoku']],
 shippitsu:()=>[['nae',1.35,.95,0,-.1,'yomu'],['toki',-2.7,.9,0,2.7,'nozoku'],['kinoko',2.95,1.1,0,-.3,'suwaru']],
 kenkyu:()=>[['koumori',-1.05,.8,.35,.2,'kakeru'],['aoi',1.05,1.05,0,-2.8,'nozoku'],['kame',3.1,1.0,0,-.4,'tatsu']],
 seisaku:()=>[['aoi',-2.3,1.1,0,.2,'tefuri'],['inu',0,1.1,0,1.4,'aruku',2.2],['yuzu',4.4,1.0,0,-.3,'suwaru'],['megane',-4.4,1.2,0,2.7,'nozoku']],
 ongaku:()=>[['gt',3.05,.35,.46,-.15,'hiku'],['vc',4.15,.35,.46,-.3,'hiku'],['kaeru',-2.3,1.5,0,2.6,'haneru'],['mimi',.4,1.6,0,2.9,'tatsu'],['kinoko',2.2,1.7,0,2.8,'suwaru']],
 profile:()=>[['kinoko',-2.4,.95,0,.2,'suwaru'],['kame',.2,1.1,0,1.4,'aruku',2.4],['nae',3.75,1.0,0,-.3,'tefuri']],
 workshop:()=>[['mimi',-2.5,1.5,0,.3,'tatsu'],['hachi',0,1.5,.6,0,'kakeru'],['kaeru',2.5,1.5,0,-.3,'haneru']],
 member:()=>[['kaze',-1.15,1.0,0,-2.6,'nozoku'],['yuzu',2.75,1.0,0,-.4,'suwaru']],contact:()=>[['aoi',-1.15,.9,0,.3,'tefuri'],['nae',1.05,.9,0,-.25,'tefuri'],['yuzu',3.1,1.0,0,-.4,'suwaru']]};
const RA2=(h,v,b,x,z)=>{const k=b.h*RD,c=Math.cos(k),n=Math.sin(k),wx=b.v[0]+n*(D-z)+c*x-v[0],wy=b.v[1]+c*(D-z)-n*x-v[1],C=Math.cos(h),S=Math.sin(h);return[wx*C-wy*S,wx*S+wy*C]};
const ko_=()=>{const{Hito}=KB,cs=$('#tomo');let vy=0,yoko=0;
 class Sumu extends Hito{constructor(i,[k,x,z,y,yaw,a,x2]){super(k,SU,x2===undefined?[{t:0,p:[x,z],yaw,a:TOB[k]?'kakeru':a}]:[{t:0,p:[x,z],yaw:1.4,a:'tatsu'},{t:1.6,to:[x2,z],v:.34,a:'aruku',ato:'tatsu'},{t:10,a:'tefuri',yaw:0},{t:13,to:[x,z],v:.34,a:'aruku',ato:'tatsu',ma:9}],{y});this.b=P[i];this.y0=y;this.i0=i}
  step(t,dt){super.step(t+this.ph0,dt);if(TOB[this.k])this.y=this.y0+.06*Math.sin(t*2.1+this.ph0)}get ph0(){return this._p??=Math.random()*3}
  katati(){if(!cam)return[];const[X,d]=RA2(cam.h,cam.v,this.b,this.x,this.z);if(d<2.2||Math.abs(X*F/d+cx_-W/2)>W*.5+140)return[];const s=[this.x,this.z,this.yaw];this.x=X;this.z=-d;this.yaw+=-(this.b.h*RD-cam.h);const l=super.katati();this.gx=cx_+F*X/d;this.gy=top_+F*(H-this.y)/d;this.gh=F/d*SU*27;[this.x,this.z,this.yaw]=s;return l}}
 /* いっしょに歩く子：画面の下の同じ所にいて、道を進むあいだは歩き、着いたらこちらを見る */
 class Tomo extends Hito{constructor(k,fx,dd,a){super(k,SU,[{t:0,p:[0,0]}]);this.fx=fx;this.dd=dd;this.at=a;this.ac=''}
  step(t,dt){const d=D*H/(H-sita)+this.dd,go=Math.abs(vy)>.03;this.x=(this.fx*W+W/2-cx_)/F*d;this.z=-d;let a=go?(Math.abs(vy)>1.6?'hashiru':'aruku'):t-this.t0<2.4?this.at:'tatsu';const w=go?(yoko?(vy*yoko>0?1.45:-1.45):(vy>0?Math.PI-.25*Math.sign(this.fx):0)):(this.fx<0?.25:-.25);if(go)this.t0=t;this.t0??=t;if(a!==this.ac){this.ac=a;this.ta=t}if(TOB[this.k])a='kakeru';let y=w-this.yaw;y=Math.atan2(Math.sin(y),Math.cos(y));this.yaw+=y*Math.min(1,dt*7);this.ph+=dt*Math.min(2.6,Math.abs(vy)*1.5);this.tt=t;this.ko.pose(dt,a,t-this.ta,this.ph,a==='tatsu'?.35:0)}}
 const TO=sp?[new Tomo('akari',-.36,.12,'tefuri')]:[new Tomo('akari',-.055,.22,'tefuri'),new Tomo('ame',.03,.5,'tefuri')];const SA={};
 const saki=i=>SA[i]??=(P[i].id==='kobitto'?hiroba(i):(SUMU[P[i].id]?.(sp)||[])).filter(q=>q instanceof Hito||KB.aru(q[0])||console.warn('いない',q[0])).map(q=>q instanceof Hito?q:new Sumu(i,q));
 const hiroba=i=>O.JU.map((k,n0)=>{const T=TO.find(q=>q.k===k);if(T){T.n=n0;return null}const n=n0-O.JU.slice(0,n0).filter(a=>TO.some(q=>q.k===a)).length,[c,r]=n<6?[n,0]:n<11?[n-6,1]:[n-11,2],x=sp?1.9+(c-[2.5,2.5,1.75][r])*[.41,.37,.37][r]:[-.4,-.55,1.25][r]+c*[.9,.82,.8][r],[z,y]=(sp?[[.1,.66],[1.0,.34],[1.62,0]]:[[.35,.66],[1.12,.34],[1.95,0]])[r];const q=new Sumu(i,[k,x,z,y+(TOB[k]?.3:0),-.1*(x-1.9),['tatsu','tefuri','yomu','suwaru'][n%4]]);q.n=n0;return q}).filter(Boolean);
 const L=()=>{if(!cam)return TO;const q=cam.q,l=[...TO];if(q.t<.62)l.push(...saki(q.i));if(q.t>.24&&q.i+1<N)l.push(...saki(q.i+1));return l};
 const y0=()=>0;const dk=KB.dai(cs,'left:0;top:0;width:100%;height:100%',(w,h)=>({cam:[cx_,top_-HT*y0(),F,H],Z:0,al:.62,ex:1.12,mi:1,hiro:.12,L:L()}));
 tomo=(dt,un)=>{if(!cam)return;const q=cam.q,p=tomo.p||cam.v,dx=cam.v[0]-p[0],dy=cam.v[1]-p[1],o0=tomo.o??cam.ox,yk=cam.ox-o0;tomo.p=cam.v;tomo.o=cam.ox;const f=dx*Math.sin(cam.h)+dy*Math.cos(cam.h),r=dx*Math.cos(cam.h)-dy*Math.sin(cam.h)+yk;yoko=Math.abs(r)>Math.abs(f)*1.4?1:0;const n=(yoko?r:f)/Math.max(dt,.008);vy+=(n-vy)*.35;clearTimeout(tomo.t);tomo.t=setTimeout(()=>{vy=0},90);
  const l0=O.HI[q.i],l1=O.HI[q.i+1]||l0,lt=ss(.2,.8,q.t),a=mix(l0[0],l1[0],lt)*RD-cam.h,e=mix(l0[1],l1[1],lt)*RD;dk.sun=[Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e)];dk.L=L();dk.cam=[cx_,top_-HT*y0(),F,H];if(still){clearTimeout(tomo.n);tomo.n=setTimeout(()=>dk.nao(),40)}oshi()};
 const HB=$$('button.hito'),oshi=()=>{const on=cam.q.i===2&&cam.q.t<.3&&SA[2];for(const q of on?[...SA[2],...TO]:[]){if(q instanceof Tomo){const d=-q.z;q.gx=cx_+F*q.x/d;q.gy=top_+F*H/d;q.gh=F/d*SU*27}const b=HB[q.n];if(!b||q.gx===undefined)continue;const h=Math.max(46,q.gh*.95),w=Math.max(46,h*.74);b.style.cssText=`width:${w}px;height:${h}px;transform:translate(${q.gx-w/2}px,${q.gy-h}px)`}};setInterval(()=>cam&&cam.q.i===2&&oshi(),200);
 const iu=n=>{const[a,b]=O.KOTO[n],k=$('.koe');$('b',k).textContent=a;$('p',k).textContent=b;const q=[...(SA[2]||[]),...TO].find(q=>q.n===n);if(q instanceof Tomo){q.t0=undefined;q.ac='';ugoku()}else if(q)q.yobu=performance.now();HB.forEach((h,i)=>h.classList.toggle('ima',i===n));iu.n=n};HB.forEach((h,n)=>h.addEventListener('click',()=>iu(n)));$('#hanasu').addEventListener('click',()=>iu(((iu.n??0)+1)%16));
 cs.classList.add('on');ugoku()};
/* ── 字を板に合わせる（板からはみ出さない大きさに） ── */
const awase=()=>{for(const l of IT)for(const o of l){if(!o.h||o.e.matches('.m,.noren'))continue;const e=o.e;let z=e.matches('.t:not(.koe),.sen')?sp?1.34:1.22:sp?1.14:1.1;do{z-=.02;e.style.setProperty('--z',z.toFixed(2))}while(z>.74&&(e.scrollHeight>o.h+1||e.scrollWidth>o.w+1));if(z<=.75)console.warn('字が板に入らない',P[IT.indexOf(l)].id,o.k)}};
/* ── はじめ ── */
hakaru();const h0=P.findIndex(b=>'#'+b.id===location.hash);if('scrollRestoration'in history)history.scrollRestoration='manual';if(h0>0)iku(h0,0,true);else scrollTo(0,0);ma=Y=scrollY;egaku(ma);awase();document.fonts.ready.then(()=>{awase();ugoku()});ow=html.clientWidth;oh=innerHeight;
const matu=()=>new Promise(r=>{const t=setInterval(()=>{if(E[ima?'A'+ima:hoso?'S0':'A0']?.t){clearInterval(t);r()}},30)});matu().then(()=>{html.classList.add('aita');ugoku();import('/mitsulab/js/kobito.js?v=4').catch(e=>console.warn(e));for(let k=1;k<N;k++)setTimeout(()=>{toru('A'+k,1)},500+k*160)});
window.__M={iku,ST,P,IT,E,get ima(){return[ima,nown]},cam:()=>cam};
