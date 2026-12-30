/* © mitsulab. 案15「金の霞の絵巻」。洛中洛外図のように、金の雲が場面を分ける。巻を送ると、雲が左右へ引いて、切れ間に町がひとつだけ現れる。
   雲＝横に長く、端の丸い、平らな帯をいくつか重ねた形。金は、箔の継ぎ目と紙の目のある、落ち着いた色。町の画は、公開中の写実の画をそのまま読む */
(async()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,SP=matchMedia('(max-width:760px)').matches,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],{min,max,abs}=Math,cl=(x,a=0,b=1)=>min(b,max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const c=document.createElement('canvas');c.id='k15';c.setAttribute('aria-hidden','true');document.body.classList.add('kasumi_');
/* 冒頭が出てから、雲の用意をする（冒頭には雲が出ない）。先に送られたら、すぐに */
await new Promise(r=>{if(location.hash||scrollY>9)return r();addEventListener('scroll',r,{once:true,passive:true});const i=()=>window.requestIdleCallback?requestIdleCallback(r,{timeout:900}):setTimeout(r,300);document.readyState==='complete'?i():addEventListener('load',i,{once:true})});
const gl=c.getContext('webgl2',{antialias:false,alpha:true,powerPreference:'high-performance'});if(!gl){document.body.classList.remove('kasumi_');return}
const BA='https://mitsulab.jp/mitsulab/img/',GA={kawagoe:['ba_kawagoe_pc.webp','ba_kawagoe_sp.webp'],shibuya:['ba_shibuya_pc.webp','ba_shibuya_sp.webp'],omiya:['ba_omiya_pc.webp','ba_omiya_sp.webp'],kochojima:['ba_kochojima_pc.webp','ba_kochojima_sp.webp'],hon:['hon_pc.webp','hon_sp.webp',-.2],kan:['kan_pc.webp','kan_sp.webp',-.2],tsukue:['m/view_san_pc.webp','m/view_san_pc.webp',.19],hare:['hare_pc_2160.avif','hare_sp_900.avif'],machi:['seisaku/machi.webp','seisaku/machi.webp'],yuu:['yuu_pc_2160.avif','yuu_sp_900.avif']};
/* 章の前の切れ間に、ひとつずつ。ゲームの前は、いまの参道（動いている 3D）がそのまま見える */
const MACHI={kaihatsu:'kawagoe',sakuhin:'kochojima',shippitsu:'hon',kenkyu:'kan',seisaku:'machi',ongaku:'shibuya',profile:'hare',workshop:'omiya',member:'tsukue',contact:'yuu'},NB=26;
const vs=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
const fs=`#version 300 es
#define KK ${SP?".030":".050"}
#define SQ ${SP?".0078":".0105"}
precision highp float;uniform vec2 V;uniform float sc;uniform vec4 B[${NB}];uniform vec2 F[3];uniform vec4 S0[2],S1[2];uniform int nb;uniform sampler2D N,T0,T1;out vec4 o;
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*13.7);}
/* 雲の形：横長の帯の和。つなぎ目は、なめらかに */
float kumo(vec2 s){float d=9.;for(int i=0;i<3;i++)d=min(d,max(F[i].x-s.y,s.y-F[i].y));for(int i=0;i<nb;i++){vec4 b=B[i];float dy=s.y-b.z;if(abs(dy)>b.w+.12)continue;float e=length(vec2(max(abs(s.x-b.x)-b.y,0.),dy))-b.w,k=KK,h=max(k-abs(d-e),0.)/k;d=min(d,e)-h*h*k*.25;}return d;}
void main(){vec2 s=vec2(gl_FragCoord.x,V.y-gl_FragCoord.y)/V.y;float w=V.x/V.y,px=1./V.y;float d=kumo(s),a=smoothstep(px*.8,-px*.8,d);
 vec4 k=vec4(0.);
 if(a<1.){/* 切れ間の町 */for(int i=0;i<2;i++){vec4 q=S0[i];if(q.w<=0.||s.y<q.x||s.y>q.y)continue;vec4 r=S1[i];vec2 g=vec2(.5+(s.x-w*.5)/r.x+r.w,.5+(s.y-q.z)/r.y);g=clamp(g,.002,.998);vec3 x=i==0?texture(T0,g).rgb:texture(T1,g).rgb;k=vec4(x,1.)*q.w;}
  /* 雲の影が、町の上に落ちる */float u=kumo(s-vec2(.004,.016));float sh=.34*exp(-max(u,0.)/.026)*step(0.,d)+.12*exp(-max(d,0.)/.10);k=vec4(k.rgb*(1.-sh),max(k.a,sh*.9*(1.-k.a)+k.a));}
 if(a>0.){vec2 P=vec2(s.x,s.y+sc);/* 箔：一枚ずつ少しずれて重なる。重なりだけが、ほんのり濃い。その上に、金の砂子と、紙の目 */
  float n2=texture(N,P*19.+.3).r-.5,n1=texture(N,P*7.).r-.5,nz=texture(N,P*vec2(.9,3.4)).r-.5,n0=texture(N,P*vec2(.16,.33)+.2).r-.5;
  float z=.122,ry=floor(P.y/z);vec2 c0=vec2(P.x/z+h2(vec2(ry,4.))*.9,P.y/z)+vec2(n1,n2)*.018,ci=floor(c0),cf=fract(c0);float t=h2(ci+7.)-.5,t2=h2(ci+31.);
  vec2 ed=cf*z,wd=.0022+.0040*vec2(t2,fract(t2*7.3));float su=max(smoothstep(wd.x,wd.x*.55,ed.x),smoothstep(wd.y,wd.y*.55,ed.y))*smoothstep(-.10,.20,n0*.8+nz*.5+n1*.4+t*.2);
  float ha=.5+.5*sin((P.x*.55+s.y*1.1-sc*.35)*2.4+n0*2.4);/* 送りにつれて、つやが動く */
  vec3 kin=mix(vec3(.780,.655,.430),vec3(.872,.768,.560),.45+.34*ha+n0*.55+t*.13);kin*=1.+n1*.050+n2*.070+nz*.050;kin*=1.-vec3(.050,.058,.075)*su;
  /* 砂子：小さな四角い金の粉 */
  for(int j=0;j<2;j++){float q=j==0?SQ:SQ*1.6;vec2 g=P/q+float(j)*3.7,gi=floor(g),gf=fract(g)-.5;float r0=h2(gi+float(j)*17.);if(r0<.10){float an=r0*62.,ca=cos(an),sa=sin(an);vec2 u=gf+vec2(h2(gi+2.)-.5,h2(gi+5.)-.5)*.5;u=mat2(ca,-sa,sa,ca)*u;float m=smoothstep(.20,.12,max(abs(u.x),abs(u.y)*1.3));kin+=m*(r0<.055?vec3(.085,.078,.060):-vec3(.050,.056,.062))*(j==0?.8:1.);}}
  /* 雲のふち：胡粉で盛った、細い白い線と、その内がわの、もう一本 */
  float ln=.0016+.0007*n1;kin=mix(kin,vec3(.965,.915,.790),.80*smoothstep(ln+px,ln,abs(d+.0030)));kin=mix(kin,vec3(.940,.870,.700),.42*smoothstep(.0008+px,.0008,abs(d+.0125)));kin*=1.-.30*smoothstep(-.0014,0.,d);
  k=mix(k,vec4(kin,1.),a);}
 o=k;}`;
const PX=gl.getExtension('KHR_parallel_shader_compile'),p=gl.createProgram(),XS=[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].map(([t,s])=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x);return x});gl.linkProgram(p);while(PX&&!gl.getProgramParameter(p,PX.COMPLETION_STATUS_KHR))await new Promise(r=>setTimeout(r,16));for(const x of XS)if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));gl.useProgram(p);const U={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;U[n.replace('[0]','')]=gl.getUniformLocation(p,n)}
['N','T0','T1'].forEach((n,i)=>gl.uniform1i(U[n],i));gl.bindVertexArray(gl.createVertexArray());
const tex=(b,w)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,w,0,gl.RED,gl.UNSIGNED_BYTE,b);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);const q=w?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const[a,v]of[[gl.TEXTURE_WRAP_S,q],[gl.TEXTURE_WRAP_T,q],[gl.TEXTURE_MIN_FILTER,w?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,v);if(w)gl.generateMipmap(gl.TEXTURE_2D);return t};
/* ゆらぎの元（自作の雑音。大小二つを重ねる） */
const noi=(()=>{const w=256,A=new Float32Array(w*w);let s=11;for(const[o,k]of[[16,.45],[48,.33],[128,.22]]){const R=new Float32Array(o*o);for(let i=0;i<o*o;i++){s=s*16807%2147483647;R[i]=s/2147483647}const h=x=>x*x*(3-2*x);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const u=x/w*o,v=y/w*o,i=u|0,j=v|0,a=h(u-i),b=h(v-j),q=(m,n)=>R[(n%o)*o+m%o];A[y*w+x]+=k*((q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b)}}return tex(new Uint8Array(A.map(v=>v*255)),w)})();
const E={},yomu=async n=>{if(E[n])return;E[n]={};try{const r=await fetch(BA+GA[n][SP?1:0]);if(!r.ok)throw r.status;const b=await createImageBitmap(await r.blob());E[n]={t:tex(b),a:b.width/b.height,t0:performance.now(),ok:1};ugo=1}catch(e){console.warn(n,e);E[n]=0}};
let W=0,H=0,KU=[],MA=[],ugo=1,P_=null;const top=e=>e.getBoundingClientRect().top+scrollY;
/* 雲の置き方（画面の高さ＝1、頁の上から）。章ごとに、上と下のふちへ、左右から交互に帯を出す */
const hs=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)};
const narabe=()=>{const w=innerWidth;if(!SP||w!==W)H=SP?max(innerHeight,c.offsetHeight):innerHeight;W=w;const r=min(SP?1.6:1.25,devicePixelRatio||1);if(c.width!==(W*r|0)||c.height!==(H*r|0)){c.width=W*r|0;c.height=H*r|0;gl.viewport(0,0,c.width,c.height)}const S=$$('main>.sho:not(.eg_)'),a=W/H,y=S.map(e=>[top(e)/H,(top(e)+e.offsetHeight)/H]);KU=[];MA=[];
 S.forEach((e,i)=>{const yT=y[i][0]-.015,yB=y[i][1]+(SP?.035:.05),g=i%2?1:-1,b=[];KU.push({e,u:y[i][0],z:max(y[i][0],y[i][1]-1),yT,yB,b});
  /* 帯は、すきまなく積む。段ごとに、左右から出る長さがちがう。[どちらから, 長さ（幅＝1）, 高さの中心, 太さの半分, 引く量] */
  const R=SP?.0235:.041,D=SP?.0435:.076,q=j=>.90+.20*hs(i,j),dan=(y,m)=>{(SP?[[.60,.20,.20],[.48,.32,.30],[.66,.0,.24],[.26,.12,.40]]:[[.45,.22,.26],[.56,.08,.16],[.21,.0,.44]]).forEach(([p,o,hi],j)=>{const cy=y+m*(.012+D*j),k=q(j+(m>0?9:0));b.push({sd:g*-m,le:min(.88,p*k),cy,r:R,hi});if(o)b.push({sd:g*m,le:o*k,cy:cy+m*.004,r:R,hi})})};dan(yT,-1);dan(yB,1)});
 /* 切れ間 */S.forEach((e,i)=>{const n=MACHI[e.id];if(n&&i)MA.push({n,y0:y[i-1][1]-.1,y1:y[i][0]+.1,c:(y[i-1][1]+y[i][0])/2})});ugo=1};
/* 切れ間のまん中に来るほど、雲が左右へ引く */
const hiraki=(cy,sc)=>RM?.7:1-ss(.10,.95,abs(cy-sc-.5));
const wa=()=>{requestAnimationFrame(wa);if(document.hidden||!KU.length)return;const sc=scrollY/H,n=performance.now();if(!ugo&&sc===wa.s)return;ugo=0;wa.s=sc;const a=W/H,B=[],F=[];
 for(const k of KU){if(k.yB+.4>sc&&k.yT-.4<sc+1){F.push(k.yT-sc,k.yB-sc);for(const b of k.b){const y=b.cy-sc;if(y<-.15||y>1.15)continue;const l=b.le*(1-b.hi*1.5*hiraki(b.cy,sc))*a,x=b.sd<0?-.3:a+.3;B.push(b.sd<0?(l-.3)/2:a-(l-.3)/2,(l+.3)/2,y,b.r)}}}
 const aru=F.length>0||MA.some(m=>m.y1>sc&&m.y0<sc+1);if(c.v!==aru){c.v=aru;c.style.visibility=aru?'visible':'hidden'}for(const m of MA)if(m.y1>sc-1.2&&m.y0<sc+2.4)yomu(m.n);if(!aru)return;
 while(F.length<6)F.push(9,8);const L=MA.filter(m=>m.y1>sc&&m.y0<sc+1).slice(0,2),S0=new Float32Array(8),S1=new Float32Array(8);
 L.forEach((m,i)=>{const e=E[m.n];gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,e?.ok?e.t:noi);const al=e?.ok?min(1,(n-e.t0)/300):0;if(al<1)ugo=1;/* 町は、雲よりゆっくり動く（奥にある） */const o=m.c-sc-.5,ra=e?.a||1.6,hh=max(1.24,a/ra*1.02),ww=hh*ra;S0.set([m.y0-sc,m.y1-sc,.5+o*.72,al],i*4);S1.set([ww,hh,0,SP&&GA[m.n][2]||0],i*4)});
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noi);gl.uniform2f(U.V,c.width,c.height);gl.uniform1f(U.sc,sc%59);const nb=min(NB,B.length/4);gl.uniform1i(U.nb,nb);const BB=new Float32Array(NB*4);BB.set(B.slice(0,NB*4));gl.uniform4fv(U.B,BB);gl.uniform2fv(U.F,new Float32Array(F.slice(0,6)));gl.uniform4fv(U.S0,S0);gl.uniform4fv(U.S1,S1);gl.drawArrays(gl.TRIANGLES,0,3)};
{const s=$('#sando');s?s.after(c):document.body.prepend(c);let t=0,h0=0;const n=()=>{clearTimeout(t);t=setTimeout(narabe,50)};addEventListener('resize',n);addEventListener('load',narabe);document.fonts?.ready.then(narabe);new ResizeObserver(()=>{const h=$('main').offsetHeight;if(h!==h0){h0=h;narabe()}}).observe($('main'));narabe();
 window.__AN={get Y(){return scrollY/H},get MA(){return MA},KU:()=>KU,modosu:v=>v*H};requestAnimationFrame(wa)}})();
