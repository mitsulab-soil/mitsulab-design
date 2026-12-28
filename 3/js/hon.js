/* 案3 静かな一冊　© mitsulab */
(()=>{const $=(q,e=document)=>e.querySelector(q),A=(q,e=document)=>[...e.querySelectorAll(q)],R=matchMedia('(prefers-reduced-motion:reduce)').matches,SP=matchMedia('(max-width:760px)'),HV=matchMedia('(hover:hover)');
const cho=A('.cho'),ik=A('main>.ikari');
/* 紙の重なり */
let Y=[],vh=innerHeight;const hakaru=()=>{vh=innerHeight;cho.forEach(c=>c.style.setProperty('--h',c.offsetHeight+'px'));{const c=$('.c-seisaku');c.style.setProperty('--mt',oy($('.s-map .ga'))+'px')}A('.tomeru').forEach(c=>c.style.setProperty('--hh',$('.hashira',c).offsetHeight+$('.han',c).offsetHeight+'px'));let y=0;Y=cho.map(c=>{const t=y;y+=c.offsetHeight;return t});
 A('.no').forEach(n=>{const k=n.dataset.for,i=ik.findIndex(e=>e.id===k),e=i<0&&$(`main [data-k="${k}"]:not(.ko)`);n.textContent=PG(i<0?ichi(e,.5):Y[i])});ita();sukuru()};
/* 駒 e が画面の上から f の所に来る送り（一枚の紙の中に収める） */
/* 紙の頭から e までの長さ（中身が止まって見えている間も、変わらない） */
const oy=e=>{const c=e.closest('.cho'),h=e.closest('.han'),t=e.getBoundingClientRect().top;return h?t-h.getBoundingClientRect().top+$('.hashira',c).offsetHeight:t-c.getBoundingClientRect().top};
const ichi=(e,f)=>{const c=e.closest('.cho'),i=cho.indexOf(c),y=oy(e)+(f===.5?Math.min(e.offsetHeight||e.getBoundingClientRect().height,vh)/2:0)-vh*f;return Y[i]+Math.max(0,Math.min(y,c.offsetHeight-vh-($('.ma',c)?.offsetHeight||0)))};
const PG=y=>Math.max(1,Math.round(y/vh)+1),non=$('.non'),tsu=A('.tsume a'),TO={shu:'#f3f1e6',sumi:'#e9eae0'};let ima=-1,pg=-1,mj='';
let ty=[],tj=[];const ita=()=>{ty=tsu.map(a=>{const r=a.getBoundingClientRect();return r.top+r.height/2})};
const sukuru=()=>{const s=scrollY,i=Y.findLastIndex(y=>y<=s+vh*.5),c=cho[i],p=PG(s);if(i!==ima){ima=i;tsu.forEach(a=>a.classList.toggle('ima',a.dataset.c===c.dataset.c))}
 if(p!==pg){pg=p;non.textContent=i>0?p:''}
 const d=q=>{const k=Y.findLastIndex(y=>y<=s+q),e=cho[k].classList;return e.contains('shu')?TO.shu:e.contains('sumi')?TO.sumi:''},ga_=q=>!SP.matches&&!R&&cho[Y.findLastIndex(y=>y<=s+q)].classList.contains('mekuri')?'#fff':'';
 /* 右の目次の字は、一つずつ、その下にある紙の色に合わせる */
 if(!SP.matches)ty.forEach((q,i)=>{const v=d(q);if(v!==tj[i]){tj[i]=v;tsu[i].style.setProperty('--tj',v||'var(--sumi)');tsu[i].classList.toggle('sh_',v===TO.shu)}});
 const a=d(vh*.5),b=ga_(vh-20)||d(vh-20),t=ga_(28)||d(28);if(a+b+t!==mj){mj=a+b+t;non.style.setProperty('--tj',b||'var(--sumi)');$('.an').style.setProperty('--tj',b||'var(--sumi)');non.style.setProperty('--tj',b==='#fff'?'var(--sumi)':b||'var(--sumi)');$('.men').style.setProperty('--tj',t||'var(--sumi)');$('.men').classList.toggle('sh_',t===TO.shu)}};
addEventListener('scroll',sukuru,{passive:true});let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(hakaru,120)});
new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(hakaru,60)}).observe($('main'));
/* 行き先へ：近い所は送る、遠い所はすぐ */
const iku=(id,h=1)=>{let i=ik.findIndex(e=>e.id===id);const el=i<0&&id&&document.getElementById(id);if(el&&el.dataset.k)i=cho.indexOf(el.closest('.cho'));if(i<0)return 0;const y=el?ichi(el,.14):Y[i],n=Math.abs(y-scrollY)<vh*2.2&&!R;scrollTo({top:y,behavior:n?'smooth':'instant'});if(h)history.pushState(null,'','#'+id);const c=cho[i];c.tabIndex=-1;c.focus({preventScroll:true});return 1};
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;if(iku(a.hash.slice(1))){e.preventDefault();if(mado.open)mado.close()}});
addEventListener('popstate',()=>iku(location.hash.slice(1)||'top',0));
/* 重なった紙の下にいる所へ Tab で戻った時 */
addEventListener('focusin',e=>{if(R)return;const c=e.target.closest?.('.cho');if(!c||e.target===c||!e.target.matches(':focus-visible'))return;const i=cho.indexOf(c),r=e.target.getBoundingClientRect(),cr=c.getBoundingClientRect(),y=Y[i]+r.top-cr.top;if(y<scrollY+60||y+r.height>scrollY+vh-20)scrollTo({top:Math.max(Y[i],Math.min(y-vh*.35,Y[i]+Math.max(0,c.offsetHeight-vh))),behavior:'instant'})});
const mado=$('#mado'),men=$('.men');men.onclick=()=>{mado.showModal();men.setAttribute('aria-expanded','true')};$('.toji').onclick=()=>mado.close();mado.onclose=()=>men.setAttribute('aria-expanded','false');
/* 動画：画面に入る前に読み、出たら止める */
const yomu=v=>{if(!v.src)v.src=SP.matches&&v.dataset.vs||v.dataset.v},mieru=v=>{yomu(v);v.play().then(()=>v.classList.add('on')).catch(()=>{})},tome=v=>{v.pause()},MI=new Set(),kakure=v=>Y[cho.indexOf(v.closest('.cho'))+1]<=scrollY;
/* 上の紙にすっかり隠れた動画は止め、見えたら続ける */
let ue=-1;const kakusu=()=>{const u=Y.findLastIndex(y=>y<=scrollY);if(u===ue||R)return;ue=u;[...MI,...(hk&&mm?A('.zg video',hk):[])].forEach(v=>kakure(v)?tome(v):mieru(v))};addEventListener('scroll',kakusu,{passive:true});
if(!R){const o1=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){yomu(e.target);e.target.preload='auto';o1.unobserve(e.target)}}),{rootMargin:'60% 0px'}),o2=new IntersectionObserver(E=>E.forEach(e=>{e.isIntersecting?MI.add(e.target):MI.delete(e.target);e.isIntersecting&&!kakure(e.target)?mieru(e.target):tome(e.target)}),{threshold:.15});A('.ga video').forEach(v=>{o1.observe(v);o2.observe(v)})}
/* 罫と図版 */
const o3=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o3.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});A('.zu').forEach(e=>o3.observe(e));
const o3b=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){A('.sen',e.target).forEach(s=>s.classList.add('in'));e.target.matches('.sen')&&e.target.classList.add('in');o3b.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});A('.sen').forEach(e=>o3b.observe(e.closest('.san,.ku,.cho_ li,.oku,header')||e.parentElement));
/* こびっと */
const o4=new IntersectionObserver(E=>E.forEach(e=>{const k=e.target;if(e.isIntersecting&&!k.style.backgroundImage)k.style.backgroundImage=`url(${k.dataset.b})`;k.classList.toggle('on',e.isIntersecting)}),{rootMargin:'100px'});A('.kob').forEach(e=>o4.observe(e));
/* 目次：行は動かさず、指した行の画と説明を決まった所に出す */
const ga=e=>A('img[data-src]',e).forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')}),akeru=e=>{ga(e);if(!R&&mm)A('.zg video',e).forEach(v=>mieru(v))};let mm=0;
const KO=A('.ko');let hk=null;const hiraku=e=>{if(e===hk)return;if(hk){hk.classList.remove('ima');A('.zg video',hk).forEach(tome)}hk=e;if(e){e.classList.add('ima');akeru(e)}};
$('.moku').addEventListener('pointerover',e=>{if(e.pointerType==='touch'||SP.matches)return;const k=e.target.closest('.ko');if(k)hiraku(k)});
KO.forEach(e=>{const g=$('.g',e);let t=0;g.addEventListener('focus',()=>{if(!SP.matches&&g.matches(':focus-visible'))hiraku(e)});$('.dl',e)?.addEventListener('focus',()=>hiraku(e));
 /* 指で押す画面：一度目で開き、もう一度で行く */
 g.addEventListener('pointerdown',v=>t=v.pointerType==='touch'||SP.matches);g.addEventListener('click',v=>{if(!t)return;t=0;if(!SP.matches){if(hk!==e){v.preventDefault();hiraku(e)}return}v.preventDefault();const gn=e.closest('.gun'),sh=e.classList.contains('sh'),y0=g.getBoundingClientRect().top;if(hk===e||sh&&gn.classList.contains('aki')){hiraku(null);if(sh){gn.classList.remove('aki');g.setAttribute('aria-expanded','false')}return}A('.gun.aki').forEach(x=>{if(x!==gn){x.classList.remove('aki');$('.g',x).setAttribute('aria-expanded','false')}});gn.classList.add('aki');$('.g',gn).setAttribute('aria-expanded','true');hiraku(e);setTimeout(()=>{const r=e.lastChild.getBoundingClientRect(),y1=g.getBoundingClientRect().top;if(y1<60){scrollBy({top:y1-Math.max(70,Math.min(y0,vh*.4)),behavior:R?'instant':'smooth'});return}if(r.bottom>vh)scrollBy({top:Math.min(r.bottom-vh+24,g.getBoundingClientRect().top-70),behavior:R?'instant':'smooth'})},R?0:460)})});
new IntersectionObserver(E=>{mm=E.at(-1).isIntersecting;if(hk&&!R)A('.zg video',hk).forEach(v=>mm?mieru(v):tome(v))}).observe($('.moku'));
/* こびっと：触れるとふり向く */
A('.hiro li').forEach(e=>e.addEventListener('click',()=>{if(!HV.matches)e.classList.toggle('mu')}));
/* 大宮：読み進めると頁がめくれ、同じ場所が別の受けとり方にかわる */
if(!R)A('.mekuri').forEach(mk=>{mk.classList.add('ugoku');const m=A('.mai',mk),it=$('.ita',mk),ur=$('.ura',mk),n=m.length-1,mi=cho.indexOf(mk);let mae=-1;
 const u=()=>(mk.offsetHeight-vh)/(n+.35),meku=()=>{const q=Math.max(0,Math.min(n,(scrollY-Y[mi])/u()));if(q===mae)return;mae=q;const w=it.clientWidth;let o=-1;
  for(let i=0;i<n;i++){let x=Math.max(0,Math.min(1,(q-i-.22)/.74));x=x*x*(3-2*x);m[i].style.setProperty('--x',x*100+'%');m[i].style.visibility=x>=1?'hidden':'';if(x>0&&x<1)o=i+x}
  if(o<0){ur.style.transform='scaleX(0)';it.style.setProperty('--ko',0);return}const x=o%1,f=Math.min(x,(1-x)*1.4)*.36;ur.style.transform=`translateX(${x*w}px) scaleX(${f})`;it.style.setProperty('--ko',Math.min(1,Math.sin(Math.PI*x)*1.6));it.style.setProperty('--kx',(x+f)*w-80)};
 addEventListener('scroll',meku,{passive:true});new ResizeObserver(()=>setTimeout(()=>{mae=-1;meku()},80)).observe(it);
 it.addEventListener('click',()=>{const q=(scrollY-Y[mi])/u(),i=Math.floor(q+.05)+1;scrollTo({top:i>n?Y[mi+1]:Y[mi]+i*u(),behavior:'smooth'})})});
/* 川越・渋谷・胡蝶島：指すとめくれ、離すと戻る。押すとめくれた側で止まり、もう一度押すと戻る */
A('.futa').forEach(b=>{const m=$('.fm',b),u=$('.ura',b),h=b.closest('.hen');let x=0,to=0,id=0,la=0,tm=0;
 /* 裏の画は、画面に入る前に読んで開いておく */
 new IntersectionObserver((E,o)=>{if(E.some(e=>e.isIntersecting)){o.disconnect();A('img',b).forEach(i=>{i.loading='eager';i.decode().catch(()=>{})})}},{rootMargin:'120% 0px'}).observe(b);
 const e=n=>{const d=Math.min(40,n-la)/620;la=n;x=to>x?Math.min(to,x+d):Math.max(to,x-d);const s=x*x*(3-2*x),w=b.clientWidth,f=Math.min(s,(1-s)*1.4)*.36;m.style.clipPath=`inset(0 0 0 ${s*100}%)`;u.style.transform=`translateX(${s*w}px) scaleX(${f})`;id=x===to?0:requestAnimationFrame(e)},
 go=v=>{to=v;b.setAttribute('aria-pressed',!!tm);h.classList.toggle('betsu',!!v);if(R){x=v;m.style.clipPath=v?'inset(0 0 0 100%)':'none';return}if(!id){la=performance.now();id=requestAnimationFrame(e)}};
 b.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse')go(1)});b.addEventListener('pointerleave',v=>{if(v.pointerType==='mouse')go(tm)});
 b.addEventListener('click',()=>{tm=tm?0:1;go(tm)})});
/* 世界のつくりかた：四つの項を替えると、紙の上の世界が替わる */
{const c=$('.c-sengen'),osu={},fu={},K=[...'PMRE'],e=()=>{for(const k of K){c.classList.toggle('w'+k,!!(osu[k]||fu[k]))}c.classList.toggle('w',K.some(k=>c.classList.contains('w'+k)));A('.shiki button').forEach(b=>b.setAttribute('aria-pressed',c.classList.contains('w'+b.dataset.p)))};
 A('.c-sengen [data-p]').forEach(b=>{const k=b.dataset.p;b.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse'){fu[k]=1;e()}});b.addEventListener('pointerleave',()=>{fu[k]=0;e()});b.addEventListener('click',()=>{osu[k]=!osu[k];if(!osu[k])fu[k]=0;e()})})}
hakaru();document.fonts.ready.then(()=>{hakaru();if(location.hash)iku(location.hash.slice(1),0)});
if(!SP.matches)hiraku($('.ko[data-k=omiya]'))
addEventListener('load',()=>{const L=A('img[data-src]');const f=()=>{L.splice(0,4).forEach(m=>{if(m.dataset.src){m.src=m.dataset.src;m.removeAttribute('data-src')}});if(L.length)setTimeout(f,160)};setTimeout(f,500)});
/* 冒頭：紙の上に立つ、細い字。光がゆっくり回り、影が動く */
const hikari=async()=>{const k=$('.kao'),c=$('#hikari'),h=$('h1',k);await document.fonts.load('200 100px Sp','Helo wrd!');
 const gl=c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return;
 const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}',
 FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D m,l,k;uniform vec2 r,b;uniform vec3 s;uniform float t,u,q,w,z;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){vec2 p=vec2(v.x,1.-v.y);float a=texture(m,p).r;
 /* 影：光のほうへたどり、どこかで字に当たれば暗い。遠いほどぼける */
 vec2 d=vec2(cos(s.x),sin(s.x))*s.y/r;float sh=0.,j=h(gl_FragCoord.xy);const int N=40;
 for(int i=0;i<N;i++){float f=(float(i)+j)/float(N);float b=f*q;float x=textureLod(m,p+d*f,b).r;x=smoothstep(.02,mix(.55,.30,f),x);sh=max(sh,x*(1.-.62*f));}
 /* 別の受けとり方：同じ光で、字の足もとから、ちがうものの影がのびる */
 float s2=0.;for(int i=0;i<2;i++){float y=(p.y-(i==0?b.x:b.y))*r.y,e=y/(-sin(s.x)*s.z);if(e<0.||e>z)continue;vec2 c=vec2(p.x*r.x+e*s.z*cos(s.x),(i==0?b.x:b.y)*r.y-e)/r;float g=e/z;s2=max(s2,smoothstep(mix(.42,.10,g),mix(.58,.62,g),textureLod(k,c,log2(1.+z*.024*g)).r)*(1.-.40*g));}
 float ww=smoothstep(0.,.3,w*1.3-p.x);sh=mix(sh,s2,ww);
 /* 木もれ日：葉のすきまを通った光は、まるい */
 vec2 g=p*r/r.y;float k1=texture(l,g*.42+vec2(.012*sin(t*.31),.008*sin(t*.23+1.))+s.x*.02).r,k2=texture(l,g.yx*.31+vec2(.017*sin(t*.19+2.),.010*sin(t*.27))+.37).r;
 float ko=smoothstep(.10,.95,k1*.62+k2*.55);
 vec3 kami=vec3(.878,.886,.838);float n=h(floor(gl_FragCoord.xy/u))-.5;kami+=n*.016;
 vec3 hi=vec3(1.035,1.02,.985),ka=vec3(.80,.835,.825);
 vec3 L=mix(ka,hi,mix(.60,1.,ko));L=mix(L,ka*vec3(.76,.83,.845),sh*mix(mix(.45,.80,ww),.92,ko));
 vec3 e=kami*L;
 /* 字の面：朱。光のほうのふちが、わずかに明るい */
 float ed=texture(m,p-normalize(d*r)/r*1.4*u).r;vec3 sj=vec3(.735,.205,.085)*mix(.90,1.10,ko);sj+=vec3(.16,.10,.07)*clamp(a-ed,0.,1.)*0.8;
 o=vec4(mix(e,sj,a),1.);}`;
 const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(x));return}gl.attachShader(P,x)}gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(P,n),tm=gl.createTexture(),tl=gl.createTexture(),tk=gl.createTexture(),kg=new Image();kg.src='img/kage.webp';await kg.decode();let bs=[0,-9];
 {const x=document.createElement('canvas');x.width=x.height=512;const g=x.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,512);let z=7;const rn=()=>(z=z*16807%2147483647)/2147483647;g.globalCompositeOperation='lighter';
  const cl=[...Array(15)].map(()=>[rn()*512,rn()*512,30+rn()*80]);for(let i=0;i<520;i++){const[a,b,s]=cl[i%15],q=rn()*6.283,w=Math.sqrt(rn())*s,X=a+Math.cos(q)*w,Y=b+Math.sin(q)*w,R=9+rn()*15,A=.10+rn()*.2;for(const dx of[-512,0,512])for(const dy of[-512,0,512]){if(X+dx<-R||X+dx>512+R||Y+dy<-R||Y+dy>512+R)continue;const f=g.createRadialGradient(X+dx,Y+dy,R*.55,X+dx,Y+dy,R);f.addColorStop(0,`rgba(255,255,255,${A})`);f.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=f;g.fillRect(X+dx-R,Y+dy-R,R*2,R*2)}}
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tl);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,x);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
 /* 影絵：こびっとは同じ粒の形のまま。鳥居と杉は、参道の並び */
 const KK=['kame','chou','koumori','inu','kinoko','nae','hachi'],kage=(g,n,x,y,f,i)=>{const j=KK.indexOf(n);if(j>=0){const t=f*.027,w=t*48,h=t*33;g.drawImage(kg,j*192,0,192,132,x-w*.42,y-h*.905-(n==='hachi'?f*.3:0),w,h);return}
  if(n==='torii'){const w=f*.40,h=f*.80;g.beginPath();g.moveTo(x-w*1.22,y-h*1.03);g.quadraticCurveTo(x,y-h*.92,x+w*1.22,y-h*1.03);g.lineTo(x+w*1.14,y-h*.90);g.quadraticCurveTo(x,y-h*.80,x-w*1.14,y-h*.90);g.fill();g.fillRect(x-w*.98,y-h*.71,w*1.96,h*.07);g.fillRect(x-f*.018,y-h*.86,f*.036,h*.16);for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*w*.72-f*.027,y-h*.86);g.lineTo(x+s*w*.72+f*.027,y-h*.86);g.lineTo(x+s*w*.80+f*.033,y);g.lineTo(x+s*w*.80-f*.033,y);g.fill()}return}
  /* けやき：冬の枝。幹から扇のようにひらく */
  let z=n.charCodeAt(2)*977+13;const rn=()=>(z=z*16807%2147483647)/2147483647,H0=f*({k1:.80,k2:.88,k3:.78,k4:.86}[n.slice(-2)]);g.lineCap='round';
  const e=(x,y,a,l,w,d)=>{const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l,m=(rn()-.5)*l*.16;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+m,(y+y2)/2,x2,y2);g.stroke();if(d>=6)return;const k=d<1?3:2;for(let i=0;i<k;i++){const s=k>2?i-1:i?1:-1;e(x2,y2,a*.92+s*(d<1?.30:.15+.24*rn())+(rn()-.5)*.14,l*(d<1?.80:.72+.16*rn()),Math.max(w*(d<1?.56:.62),f*.0042),d+1)}};
  e(x,y,(rn()-.5)*.06,H0*.225,f*.036,0)};
 let W,H,D,fs,karui=1,ms=0,kz=0;const kaku=()=>{D=Math.min(devicePixelRatio||1,2,Math.sqrt(4e6/(k.clientWidth*k.clientHeight)))*karui;W=Math.round(k.clientWidth*D);H=Math.round(k.clientHeight*D);c.width=W;c.height=H;const x=document.createElement('canvas');x.width=W;x.height=H;const g=x.getContext('2d'),kr=k.getBoundingClientRect(),st=getComputedStyle(h);fs=parseFloat(st.fontSize);g.scale(D,D);g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font=`200 ${fs}px Sp`;g.letterSpacing=st.letterSpacing;g.textBaseline='alphabetic';
  const X2=document.createElement('canvas');X2.width=W;X2.height=H;const g2=X2.getContext('2d');g2.fillStyle='#000';g2.fillRect(0,0,W,H);g2.globalCompositeOperation='lighter';g2.scale(D,D);g2.fillStyle=g2.strokeStyle='#fff';bs=[];const q=document.createRange();for(const s of A('span',h)){const e=s.firstChild;q.selectNodeContents(e);const b=q.getBoundingClientRect(),mt=g.measureText('H'),as=mt.fontBoundingBoxAscent,de=mt.fontBoundingBoxDescent;const by=b.top-kr.top+(b.height-(as+de))/2+as;g.fillText(e.data,b.left-kr.left,by);if(!bs.some(v=>Math.abs(v-by/k.clientHeight)<.01))bs.push(by/k.clientHeight);for(let i=0;i<e.length;i++){q.setStart(e,i);q.setEnd(e,i+1);const r=q.getBoundingClientRect();const n=(s===h.firstElementChild?'torii - ki.k1 ki.k2 -':'inu - ki.k3 ki.k4 - nae').split(' ')[i];if(n!=='-')kage(g2,n,(r.left+r.right)/2-kr.left,by,fs,i)}}if(bs.length<2)bs.push(-9);
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tk);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,X2);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U('k'),2);gl.uniform2f(U('b'),bs[0],bs[1]);gl.uniform1f(U('z'),fs*D*.88);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tm);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,x);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.viewport(0,0,W,H);gl.uniform1i(U('m'),0);gl.uniform1i(U('l'),1);gl.uniform2f(U('r'),W,H);gl.uniform1f(U('u'),D)};
 let mx=0,sx=0;k.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')mx=e.clientX/innerWidth-.5});
 const egaku=t=>{sx+=(mx-sx)*.05;const a=-Math.PI/2+Math.sin(t*.085-.75)*.95+sx*.7,len=fs*D*(.62+.34*Math.abs(Math.sin(t*.085-.75)));const T=t%26,wt=R||t<0?1:T<1.2?0:T<3.6?(T-1.2)/2.4:T<20?1:T<22.4?1-(T-20)/2.4:0;gl.uniform1f(U('w'),wt);gl.uniform3f(U('s'),a,len,fs*D*0+1.28);gl.uniform1f(U('t'),t);gl.uniform1f(U('q'),Math.log2(fs*D*.16));gl.drawArrays(gl.TRIANGLES,0,3)};
 kaku();egaku(0);c.classList.add('on');k.classList.add('gl');let on=1,t0=performance.now(),id=0,last=0;const mawaru=n=>{id=0;if(!on||document.hidden)return;if(n-last>30){const g=n-last;last=n;if(g<400&&kz<40&&karui===1){ms+=g;if(++kz===40&&ms/40>70){karui=.55;kaku()}}egaku((n-t0)/1000)}id=requestAnimationFrame(mawaru)};
 if(!R){const go=()=>{if(!id&&on)id=requestAnimationFrame(mawaru)};addEventListener('scroll',()=>{const o=scrollY<vh;if(o!==!!on){on=o;go()}},{passive:true});document.addEventListener('visibilitychange',go);go()}
 let z;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(()=>{kaku();egaku((performance.now()-t0)/1000)},60)})};
hikari().catch(e=>console.warn(e));
})();
