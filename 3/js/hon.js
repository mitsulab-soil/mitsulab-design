/* 案3 静かな一冊　© mitsulab */
(()=>{const $=(q,e=document)=>e.querySelector(q),A=(q,e=document)=>[...e.querySelectorAll(q)],R=matchMedia('(prefers-reduced-motion:reduce)').matches,SP=matchMedia('(max-width:760px)'),HV=matchMedia('(hover:hover)');
const cho=A('.cho'),ik=A('main>.ikari');
/* 紙の重なり */
let Y=[],vh=innerHeight;const hakaru=()=>{vh=innerHeight;cho.forEach(c=>c.style.setProperty('--h',c.offsetHeight+'px'));let y=0;Y=cho.map(c=>{const t=y;y+=c.offsetHeight;return t});
 A('.no').forEach(n=>{const i=cho.findIndex(c=>c.dataset.c===n.dataset.for);n.textContent=PG(Y[i])});sukuru()};
const PG=y=>Math.max(1,Math.round(y/vh)+1),non=$('.non'),tsu=A('.tsume a'),TO={shu:'#f3f1e6',sumi:'#e9eae0'};let ima=-1,pg=-1,mj='';
const sukuru=()=>{const s=scrollY,i=Y.findLastIndex(y=>y<=s+vh*.5),c=cho[i],p=PG(s);if(i!==ima){ima=i;tsu.forEach(a=>a.classList.toggle('ima',a.dataset.c===c.dataset.c))}
 if(p!==pg){pg=p;non.textContent=i>0?p:''}
 const d=q=>{const k=Y.findLastIndex(y=>y<=s+q),e=cho[k].classList;return e.contains('shu')?TO.shu:e.contains('sumi')?TO.sumi:''};
 const a=d(vh*.5),b=d(vh-20),t=d(28);if(a+b+t!==mj){mj=a+b+t;$('.tsume').style.setProperty('--tj',a||'var(--sumi)');$('.tsume').classList.toggle('sh_',a===TO.shu);non.style.setProperty('--tj',b||'var(--sumi)');$('.an').style.setProperty('--tj',b||'var(--sumi)');$('.men').style.setProperty('--tj',t||'var(--sumi)')}};
addEventListener('scroll',sukuru,{passive:true});let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{hakaru();hirakiNaoshi()},120)});
new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(hakaru,60)}).observe($('main'));
/* 行き先へ：近い所は送る、遠い所はすぐ */
const iku=(id,h=1)=>{const i=ik.findIndex(e=>e.id===id);if(i<0)return 0;const y=Y[i],n=Math.abs(y-scrollY)<vh*2.2&&!R;scrollTo({top:y,behavior:n?'smooth':'instant'});if(h)history.pushState(null,'','#'+id);const c=cho[i];c.tabIndex=-1;c.focus({preventScroll:true});return 1};
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;if(iku(a.hash.slice(1))){e.preventDefault();if(mado.open)mado.close()}});
addEventListener('popstate',()=>iku(location.hash.slice(1)||'top',0));
/* 重なった紙の下にいる所へ Tab で戻った時 */
addEventListener('focusin',e=>{if(R)return;const c=e.target.closest?.('.cho');if(!c||e.target===c||!e.target.matches(':focus-visible'))return;const i=cho.indexOf(c),r=e.target.getBoundingClientRect(),cr=c.getBoundingClientRect(),y=Y[i]+r.top-cr.top;if(y<scrollY+60||y+r.height>scrollY+vh-20)scrollTo({top:Math.max(Y[i],Math.min(y-vh*.35,Y[i]+Math.max(0,c.offsetHeight-vh))),behavior:'instant'})});
const mado=$('#mado'),men=$('.men');men.onclick=()=>{mado.showModal();men.setAttribute('aria-expanded','true')};$('.toji').onclick=()=>mado.close();mado.onclose=()=>men.setAttribute('aria-expanded','false');
/* 動画：画面に入る前に読み、出たら止める */
const yomu=v=>{if(!v.src)v.src=SP.matches&&v.dataset.vs||v.dataset.v},mieru=v=>{yomu(v);v.play().then(()=>v.classList.add('on')).catch(()=>{})},tome=v=>{v.pause()},MI=new Set(),kakure=v=>Y[cho.indexOf(v.closest('.cho'))+1]<=scrollY;
/* 上の紙にすっかり隠れた動画は止め、見えたら続ける */
let ue=-1;const kakusu=()=>{const u=Y.findLastIndex(y=>y<=scrollY);if(u===ue||R)return;ue=u;[...MI,...A('.ko.ima .zg video')].forEach(v=>kakure(v)?tome(v):mieru(v))};addEventListener('scroll',kakusu,{passive:true});
if(!R){const o1=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){yomu(e.target);e.target.preload='auto';o1.unobserve(e.target)}}),{rootMargin:'60% 0px'}),o2=new IntersectionObserver(E=>E.forEach(e=>{e.isIntersecting?MI.add(e.target):MI.delete(e.target);e.isIntersecting&&!kakure(e.target)?mieru(e.target):tome(e.target)}),{threshold:.15});A('.ga video').forEach(v=>{o1.observe(v);o2.observe(v)})}
/* 罫と図版 */
const o3=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o3.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});A('.zu').forEach(e=>o3.observe(e));
const o3b=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){A('.sen',e.target).forEach(s=>s.classList.add('in'));e.target.matches('.sen')&&e.target.classList.add('in');o3b.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});A('.sen').forEach(e=>o3b.observe(e.closest('.san,.ku,.cho_ li,.oku,header')||e.parentElement));
/* こびっと */
const o4=new IntersectionObserver(E=>E.forEach(e=>{const k=e.target;if(e.isIntersecting&&!k.style.backgroundImage)k.style.backgroundImage=`url(${k.dataset.b})`;k.classList.toggle('on',e.isIntersecting)}),{rootMargin:'100px'});A('.kob').forEach(e=>o4.observe(e));
/* 開く並び。指の位置は、閉じている時の等間隔で読む（開いた分だけ左右がつまるので、指はいつも開いた項目の上にある） */
const HI=[];
const hiraki=(box,el,migi,oku)=>{let i=-1;const n=el.length,w=()=>box.clientWidth;
 const oku_=j=>{oku(j,w(),n);if(j===i)return;const m=i;i=j;el.forEach((e,k)=>e.classList.toggle('ima',k===j));if(m>=0)A('.zg video',el[m]).forEach(v=>tome(v));if(j>=0)akeru(el[j])};
 box.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||SP.matches)return;const r=box.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,k=Math.max(0,Math.min(n-1,Math.floor((migi?1-x:x)*n)));if(k!==i)oku_(k)});
 el.forEach((e,k)=>{e.addEventListener('focusin',()=>{if(!SP.matches&&e.querySelector(':focus-visible')||e.matches(':focus-visible'))oku_(k)})});
 const o={set:oku_,naoshi:()=>oku_(i),get i(){return i}};HI.push(o);return o};
const hirakiNaoshi=()=>HI.forEach(h=>h.naoshi());
const ga=e=>A('img[data-src]',e).forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});
const akeru=e=>{ga(e);if(!R)A('.zg video',e).forEach(v=>mieru(v))};
A('.dan').forEach((d,q)=>{const el=A('.ko',d);const h=hiraki(d,el,1,(j,W,n)=>{if(SP.matches){el.forEach(e=>e.style.cssText='');return}d.style.setProperty('--dh',d.clientHeight+'px');const P=parseFloat(getComputedStyle(d).getPropertyValue('--P')),w0=W/n,wi=j<0?w0:Math.min(56,w0),w1=j<0?w0:(W-P-wi)/(n-1);let x=0;el.forEach((e,k)=>{const w=k===j?wi:w1;e.style.setProperty('--w',w+'px');e.style.transform=`translateX(${-x}px)`;x+=w+(k===j?P:0)})});
 h.set(-1);d.h=h;
 /* 指で押す画面：一度目で開き、もう一度で行く */
 el.forEach((e,k)=>{let t=0;const g=$('.g',e);g.addEventListener('pointerdown',v=>t=v.pointerType==='touch'||SP.matches);g.addEventListener('click',v=>{if(!t)return;v.preventDefault();if(SP.matches){const a=e.classList.contains('ima');A('.ko.ima').forEach(o=>{o.classList.remove('ima');A('video',o).forEach(tome)});if(!a){e.classList.add('ima');akeru(e)}else return;setTimeout(()=>{const r=e.lastChild.getBoundingClientRect();if(r.bottom>vh)scrollBy({top:Math.min(r.bottom-vh+24,g.getBoundingClientRect().top-70),behavior:R?'instant':'smooth'})},R?0:460)}else if(h.i===k)g.href.startsWith(location.href.split('#')[0]+'#')?iku(g.hash.slice(1)):location.href=g.href;else h.set(k)})})});
A('.hira').forEach(d=>{const el=A('.hi',d);const h=hiraki(d,el,0,(j,W,n)=>{if(SP.matches){el.forEach(e=>e.style.cssText='');return}if(j<0)j=0;const g=20,O=Math.min(560,W*.44),w1=(W-O-g*(n-1))/(n-1);d.style.setProperty('--W',O+'px');let x=0;el.forEach((e,k)=>{const w=k===j?O:w1;e.style.setProperty('--w',w+'px');e.style.setProperty('--tx',x+'px');x+=w+g})});h.set(0);
 el.forEach((e,k)=>{let t=0;e.addEventListener('pointerdown',v=>t=v.pointerType==='touch');e.addEventListener('click',v=>{if(t&&!SP.matches&&h.i!==k){v.preventDefault();h.set(k)}})})});
hakaru();document.fonts.ready.then(()=>{hakaru();if(location.hash)iku(location.hash.slice(1),0)});
if(!SP.matches){const d=$('.dan'),i=A('.ko',d).findIndex(e=>e.dataset.k==='omiya');if(d.h.i<0)d.h.set(i)}
addEventListener('load',()=>{const L=A('img[data-src]');const f=()=>{L.splice(0,4).forEach(m=>{if(m.dataset.src){m.src=m.dataset.src;m.removeAttribute('data-src')}});if(L.length)setTimeout(f,160)};setTimeout(f,500)});
/* 冒頭：紙の上に立つ、細い字。光がゆっくり回り、影が動く */
const hikari=async()=>{const k=$('.kao'),c=$('#hikari'),h=$('h1',k);await document.fonts.load('200 100px Sp','Helo wrd!');
 const gl=c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return;
 const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}',
 FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D m,l;uniform vec2 r;uniform vec3 s;uniform float t,u,q;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){vec2 p=vec2(v.x,1.-v.y);float a=texture(m,p).r;
 /* 影：光のほうへたどり、どこかで字に当たれば暗い。遠いほどぼける */
 vec2 d=vec2(cos(s.x),sin(s.x))*s.y/r;float sh=0.,j=h(gl_FragCoord.xy);const int N=40;
 for(int i=0;i<N;i++){float f=(float(i)+j)/float(N);float b=f*q;float x=textureLod(m,p+d*f,b).r;x=smoothstep(.02,mix(.55,.30,f),x);sh=max(sh,x*(1.-.62*f));}
 /* 木もれ日：葉のすきまを通った光は、まるい */
 vec2 g=p*r/r.y;float k1=texture(l,g*.42+vec2(.012*sin(t*.31),.008*sin(t*.23+1.))+s.x*.02).r,k2=texture(l,g.yx*.31+vec2(.017*sin(t*.19+2.),.010*sin(t*.27))+.37).r;
 float ko=smoothstep(.10,.95,k1*.62+k2*.55);
 vec3 kami=vec3(.878,.886,.838);float n=h(floor(gl_FragCoord.xy/u))-.5;kami+=n*.016;
 vec3 hi=vec3(1.035,1.02,.985),ka=vec3(.80,.835,.825);
 vec3 L=mix(ka,hi,mix(.60,1.,ko));L=mix(L,ka*vec3(.80,.86,.87),sh*mix(.45,.86,ko));
 vec3 e=kami*L;
 /* 字の面：朱。光のほうのふちが、わずかに明るい */
 float ed=texture(m,p-normalize(d*r)/r*1.4*u).r;vec3 sj=vec3(.735,.205,.085)*mix(.90,1.10,ko);sj+=vec3(.16,.10,.07)*clamp(a-ed,0.,1.)*0.8;
 o=vec4(mix(e,sj,a),1.);}`;
 const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(x));return}gl.attachShader(P,x)}gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(P,n),tm=gl.createTexture(),tl=gl.createTexture();
 {const x=document.createElement('canvas');x.width=x.height=512;const g=x.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,512);let z=7;const rn=()=>(z=z*16807%2147483647)/2147483647;g.globalCompositeOperation='lighter';
  const cl=[...Array(15)].map(()=>[rn()*512,rn()*512,30+rn()*80]);for(let i=0;i<520;i++){const[a,b,s]=cl[i%15],q=rn()*6.283,w=Math.sqrt(rn())*s,X=a+Math.cos(q)*w,Y=b+Math.sin(q)*w,R=9+rn()*15,A=.10+rn()*.2;for(const dx of[-512,0,512])for(const dy of[-512,0,512]){if(X+dx<-R||X+dx>512+R||Y+dy<-R||Y+dy>512+R)continue;const f=g.createRadialGradient(X+dx,Y+dy,R*.55,X+dx,Y+dy,R);f.addColorStop(0,`rgba(255,255,255,${A})`);f.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=f;g.fillRect(X+dx-R,Y+dy-R,R*2,R*2)}}
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tl);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,x);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
 let W,H,D,fs,karui=1,ms=0,kz=0;const kaku=()=>{D=Math.min(devicePixelRatio||1,2,Math.sqrt(4e6/(k.clientWidth*k.clientHeight)))*karui;W=Math.round(k.clientWidth*D);H=Math.round(k.clientHeight*D);c.width=W;c.height=H;const x=document.createElement('canvas');x.width=W;x.height=H;const g=x.getContext('2d'),kr=k.getBoundingClientRect(),st=getComputedStyle(h);fs=parseFloat(st.fontSize);g.scale(D,D);g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font=`200 ${fs}px Sp`;g.letterSpacing=st.letterSpacing;g.textBaseline='alphabetic';
  const q=document.createRange();for(const s of A('span',h)){const e=s.firstChild;q.selectNodeContents(e);const b=q.getBoundingClientRect(),mt=g.measureText('H'),as=mt.fontBoundingBoxAscent,de=mt.fontBoundingBoxDescent;g.fillText(e.data,b.left-kr.left,b.top-kr.top+(b.height-(as+de))/2+as)}
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tm);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,x);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.viewport(0,0,W,H);gl.uniform1i(U('m'),0);gl.uniform1i(U('l'),1);gl.uniform2f(U('r'),W,H);gl.uniform1f(U('u'),D)};
 let mx=0,sx=0;k.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')mx=e.clientX/innerWidth-.5});
 const egaku=t=>{sx+=(mx-sx)*.05;const a=-Math.PI/2+Math.sin(t*.085-.75)*.95+sx*.7,len=fs*D*(.62+.34*Math.abs(Math.sin(t*.085-.75)));gl.uniform3f(U('s'),a,len,0);gl.uniform1f(U('t'),t);gl.uniform1f(U('q'),Math.log2(fs*D*.16));gl.drawArrays(gl.TRIANGLES,0,3)};
 kaku();egaku(0);c.classList.add('on');k.classList.add('gl');let on=1,t0=performance.now(),id=0,last=0;const mawaru=n=>{id=0;if(!on||document.hidden)return;if(n-last>30){const g=n-last;last=n;if(g<400&&kz<40&&karui===1){ms+=g;if(++kz===40&&ms/40>70){karui=.55;kaku()}}egaku((n-t0)/1000)}id=requestAnimationFrame(mawaru)};
 if(!R){const go=()=>{if(!id&&on)id=requestAnimationFrame(mawaru)};addEventListener('scroll',()=>{const o=scrollY<vh;if(o!==!!on){on=o;go()}},{passive:true});document.addEventListener('visibilitychange',go);go()}
 let z;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(()=>{kaku();egaku((performance.now()-t0)/1000)},60)})};
hikari().catch(e=>console.warn(e));
})();
