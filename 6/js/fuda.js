/* © mitsulab. 札の画を指す・触れると、触れた所から、ほかの見え方へ裏返る。輪郭は動かない。画面に出す面は、いちどに一枚だけ */
const FS=`#version 300 es
precision highp float;uniform sampler2D uC;uniform vec4 uR;/* 切り取り */uniform vec2 uS,uP;uniform float uF,uM;in vec2 v;out vec4 o;const vec3 W=vec3(.3,.6,.1);
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 uv(vec2 a){return uR.xy+a*uR.zw;}vec3 g(vec2 a,float l){return textureLod(uC,uv(a),l).rgb;}
vec3 mi(vec2 a){vec3 c=g(a,0.);float L=dot(c,W);/* 色は細かなざらつきを均してから移し、明暗と質感は元の画のまま */vec3 b0=g(a,2.6);float la=L/max(dot(b0,W),.03);c=b0;
 if(uM<1.5){vec3 l=pow(c,vec3(2.));float so=smoothstep(.02,.12,c.b-c.r*.93)*smoothstep(.42,.62,L)*smoothstep(.62,.40,a.y);vec3 e=pow(g(vec2(.5),8.),vec3(2.)),k=vec3(l.g*1.22,l.b*1.16,mix(l.b*.12,l.b*1.5+.05,so)),n=vec3(e.g*1.22,e.b*1.16,e.b*.12);k*=mix(vec3(1.),clamp(dot(n,vec3(.36,.38,.26))/max(n,vec3(.004)),.5,3.5),vec3(.55,.5,.6)*(1.-so));k=sqrt(k);k=mix(vec3(dot(k,vec3(.4,.4,.2))),k,mix(.62,.9,so));return max(k*mix(1.,la,mix(1.,.6,so)),0.);}
 vec3 l=pow(g(a,.6),vec3(2.2));float y=l.r*.34+l.g*.66;return pow(mix(vec3((y+l.b)*.5),vec3(y,y*.97,l.b*1.08),1.25),vec3(.4545));}
void main(){vec2 px=v*uS,q=floor(px/3.),f=abs(fract(px/3.)-.5),a=(q+.5)*3./uS;vec3 c=g(a,2.);float t=(uF-length((a-uP)*vec2(uS.x/uS.y,1.))/1.25-(dot(g(a,4.),W)-.5)*.16)/.09+(h1(q)-.5)*.9;
 if(t<=0.){o=vec4(0.);return;}if(t>=1.){o=vec4(mi(v),1.);return;}float w=sin(t*3.1416);vec3 k=t<.5?c:mi(a);k*=1.+.42*w*(t<.5?-.5:1.);k+=vec3(1.,.86,.68)*.1*w*w;o=vec4(mix(c*.42,k,step(max(f.x,f.y),.5-.17*w)),1.);}`;
const VS=`#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}`;
export function fuda(L,RM){
 const cv=document.createElement('canvas');cv.className='mie';cv.setAttribute('aria-hidden','true');const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
 const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(p));return}gl.useProgram(p);
 const u={};for(const n of['uC','uR','uS','uP','uF','uM'])u[n]=gl.getUniformLocation(p,n);
 const tx=(im,i)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);if(im){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D)}for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
 tx(0,0);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(u.uC,0);
 let m=null,on=0,F=0,ma=0,now=-9,raf=0,X=.5,Y=.9,src=null;
 const kaku=n=>{raf=0;if(!m)return;const dt=Math.min(50,n-ma);ma=n;F=RM?(on?2:0):Math.max(0,Math.min(2,F+(on?dt/620:-dt/300)));if(F<=0&&!on){cv.remove();m=null;return}
  const v=m.querySelector('video'),i=m.querySelector('img'),ok=v&&v.readyState>1&&m.classList.contains('on'),s=ok?v:i.complete&&i.naturalWidth?i:0;if(s){const t=ok?v.currentTime:-1;if(src!==s||now!==t){src=s;now=t;try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);gl.generateMipmap(gl.TEXTURE_2D)}catch(e){}}
   const w=m.clientWidth,h=m.clientHeight,dp=Math.min(devicePixelRatio||1,2),cw=Math.round(w*dp),ch=Math.round(h*dp);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}gl.viewport(0,0,cw,ch);
   const va=ok?v.videoWidth/v.videoHeight:i.naturalWidth/i.naturalHeight,ka=w/h,op=getComputedStyle(i).objectPosition.split(' ').map(x=>parseFloat(x)/100);gl.uniform4f(u.uR,...(va>ka?[(1-ka/va)*op[0],0,ka/va,1]:[0,(1-va/ka)*op[1],1,va/ka]));
   gl.uniform2f(u.uS,w,h);gl.uniform2f(u.uP,X,Y);gl.uniform1f(u.uF,F);gl.uniform1f(u.uM,+m.dataset.mi);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  raf=requestAnimationFrame(kaku)};
 const hiraku=(e,x,y)=>{if(m!==e){m=e;F=0;src=null;e.append(cv)}on=1;const r=e.getBoundingClientRect();if(F<=.02){X=(x-r.left)/r.width;Y=(y-r.top)/r.height;F=.10}ma=performance.now();if(!raf)raf=requestAnimationFrame(kaku)},tojiru=e=>{if(m===e)on=0};
 for(const e of L){const l=e.closest('li');l.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse')hiraku(e,v.clientX,v.clientY)});l.addEventListener('pointerleave',v=>{if(v.pointerType==='mouse')tojiru(e)});
  l.addEventListener('focusin',v=>{if(v.target.matches(':focus-visible')){const r=e.getBoundingClientRect();hiraku(e,r.left+r.width/2,r.bottom)}});l.addEventListener('focusout',()=>tojiru(e));
  /* 指：触れた所から裏返り、離して少しすると戻る */let k=0;l.addEventListener('pointerdown',v=>{if(v.pointerType!=='mouse'){clearTimeout(k);hiraku(e,v.clientX,v.clientY)}},{passive:true});for(const n of['pointerup','pointercancel'])l.addEventListener(n,v=>{if(v.pointerType!=='mouse'){clearTimeout(k);k=setTimeout(()=>tojiru(e),2600)}},{passive:true})}
 window.__F={get F(){return F}}}
