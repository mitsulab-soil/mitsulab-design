/* © mitsulab. 画面いっぱいの動く画。同じ参道の一枚と奥行きから、人・蜂・木・計算機の受けとり方を描き分ける（どれも模式）。
   切りかえは、押した所から景色の奥へ広がる。右下の四つの窓も、同じ一枚から同じ時に描いている */
(()=>{const R=document.documentElement,M='/mitsulab/img/',c=document.getElementById('e'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=['hito','hachi','ki','kei'];let ima=N.indexOf(R.dataset.me);if(ima<0)ima=0;
const nashi=()=>{R.classList.add('hira');window.KESHIKI={kaeru(m){ima=N.indexOf(m)},hakaru(){},obi(){}}};
const gl=new URLSearchParams(location.search).has('nogl')?null:c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return nashi();
const SP=matchMedia('(max-width:760px)').matches;
const vs=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
const fs=`#version 300 es
precision highp float;precision highp int;
uniform vec2 V;uniform float r,T,X,U,tiny,P;uniform vec4 A,O,J[8],G,Z;uniform vec3 K;uniform ivec2 M;uniform sampler2D C0,D0,C1,D1,F;uniform vec4 W[4];
out vec4 o;const float HO=.502;
uint hu(uint x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
float h(vec2 p){ivec2 i=ivec2(floor(p));return float(hu(uint(i.x)*73856093u^uint(i.y)*19349663u)>>8)/16777216.;}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
/* 景色は二枚を持ち、章が進むと次の場所へうつる。Z＝それぞれの画の縦横の合わせ */
#define Q0(q) ((q)-.5)*Z.xy+.5
#define Q1(q) ((q)-.5)*Z.zw+.5
float dep(vec2 q){return mix(textureLod(D0,Q0(q),0.).r,textureLod(D1,Q1(q),0.).r,X);}
vec3 co(vec2 q,float l){q=clamp(q,.001,.999);return mix(textureLod(C0,Q0(q),l).rgb,textureLod(C1,Q1(q),l).rgb,X);}
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
float oku(float d){return 1./(.075+.925*d);}
float dn(vec2 q){return mix(textureLod(D0,Q0(q),2.6).r,textureLod(D1,Q1(q),2.6).r,X);}
vec2 yose(vec2 s){vec2 q=s;for(int i=0;i<4;i++){float iz=.075+.925*dn(clamp(q,.001,.999));q=vec2(.5,HO)+(s-vec2(.5,HO)-K.xy*iz)*(1.-K.z*(.10+.9*iz));}return q;}
float haha(vec3 a){return smoothstep(.0,.07,a.g-max(a.b,a.r*.86))*smoothstep(.02,.10,a.g);}
float soraf(vec2 q,vec3 c,float d){return max(smoothstep(.075,.035,d),smoothstep(.16,.10,d)*smoothstep(-.02,.08,c.b-c.r)*smoothstep(.34,.5,lu(c)))*smoothstep(HO+.01,HO-.03,q.y);}
/* 舞う葉：どの受けとり方でも、同じ葉が同じ所を飛ぶ。x＝濃さ y＝葉ごとの数 */
vec2 ha(vec2 pc,float hu_){float m=0.,id=0.;for(int i=0;i<3;i++){float f=float(i),sc=2.1+f*1.35;vec2 p=pc*sc+vec2(f*3.1,0.);float cx=floor(p.x),ra=h(vec2(cx,f*13.+2.));float t=T*(.20+.13*ra)+ra*9.;p.y-=t*1.5;float cy=floor(p.y/2.);float rb=h(vec2(cx,cy+f*5.));if(rb<.34)continue;
 vec2 e=vec2(fract(p.x)-.5-.30*sin(t*2.6+rb*6.),mod(p.y,2.)-1.);float an=t*3.+rb*9.;e=mat2(cos(an),sin(an),-sin(an),cos(an))*e;float L=length(e*vec2(1.,1.9+1.2*sin(an*1.3)));float a=smoothstep(.052*hu_,.036*hu_,L);if(a>m){m=a;id=rb;}}return vec2(m,id);}
float ji(int n,vec2 p){if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)return 0.;return texture(F,vec2((float(n)+p.x)/10.,p.y)).r;}
/* 人：目のまん中だけが、はっきり見えて色も濃い。まわりへ行くほど、ぼけて色がうすれる。字の所は、明るく静かに */
vec3 bo(vec2 q,float l){if(l<.35)return co(q,l);vec2 t=exp2(l)*1.2/vec2(textureSize(C0,0));float m=max(l-.7,0.);vec3 a=co(q,m)*2.;for(int i=0;i<8;i++){float n=float(i)*2.39996;a+=co(q+vec2(cos(n),sin(n))*t*(i<4?.62:1.2),m);}return a*.1;}
vec3 hito(vec2 q,vec2 s,float k,float jb){float ti=step(.5,tiny),e=ti>.5?length((s/V-vec2(.5,.44))*vec2(V.x/V.y,1.)):length(s-G.xy)/V.y,RR=ti>.5?.26:G.z;
 float f=smoothstep(RR*.50,RR*2.1,e),kk=k*(1.-G.w*(1.-jb)*(1.-smoothstep(RR*.60,RR*1.40,e)));float k9=smoothstep(.85,1.,k),kb=kk*mix(1.,.58+.42*jb,k9);/* 段では、明るさはどこも同じ。字のまわりだけ、すこし余計にぼける（板に見せない） */float l=max(f*4.7*(1.-.25*k),kb*5.2)*(ti>.5?.5:1.)-(V.x<761.?.9:0.);
 vec3 a=bo(q,max(l,0.));vec2 pc=(q-vec2(.5,HO))*vec2(A.z/A.w,1.);vec2 h_=ha(pc,1.+1.6*f);a=mix(a,mix(vec3(.50,.27,.11),vec3(.66,.44,.17),h_.y)*1.05,h_.x*.85*(1.-kk)*(1.-.55*f));
 a=mix(vec3(lu(a)),a,1.20-.42*f+.50*k*f);a=pow(max(a,0.),vec3(.90));a*=mix(vec3(1.),vec3(1.05,1.0,.95),k);vec3 sh=vec3(.957,.948,.922);a=mix(a,sh,.20*f*(1.-.5*k));return mix(a,mix(sh,a,.50),kk);}
vec3 iro(vec2 q,float l){vec3 a=co(q,l);float d=dep(q),so=soraf(q,a,d);float uv=a.b*mix(.20,1.12,so)*(1.-.6*haha(a))+smoothstep(.55,.9,lu(a))*.10;vec3 k=vec3(a.g*1.16,a.b*.86,uv);k=mix(vec3(lu(k)),k,1.18);k=pow(max(k,0.),vec3(1.12));return k*vec3(1.04,.94,1.20)+vec3(.012,.004,.030);}
/* 蜂：粗います目のかわりに、不ぞろいのまるい点。まん中ほど細かい。赤を失い、紫外を得る */
vec3 hachi(vec2 s,float k){vec2 ce=V*vec2(.5,.52);float cw=tiny>.5?3.2:max(7.,V.y*.0095),Rm=V.y*.75;vec2 p=s-ce;float rr=length(p);vec2 g=p/max(rr,1e-3)*Rm*log(1.+rr/Rm)/cw;vec2 ig=floor(g);float bd=9.;vec2 bc=vec2(0.);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=ig+vec2(x,y);vec2 c=i+.5+.34*(vec2(h(i),h(i+71.))-.5)*2.;float d=dot(g-c,g-c);if(d<bd){bd=d;bc=c;}}
 vec2 pb=bc*cw;float rb=length(pb);vec2 sc=ce+pb/max(rb,1e-3)*Rm*(exp(rb/Rm)-1.);float cs=cw*exp(rb/Rm);vec2 qc=yose((sc-A.xy)/A.zw);float lod=clamp(log2(cs*2160./A.z)-.9,0.,6.);
 vec3 a=iro(qc,lod);float d=dep(qc),so=soraf(qc,co(qc,2.),d);vec2 pc=(qc-vec2(.5,HO))*vec2(A.z/A.w,1.);
 a*=.90+.20*h(bc*3.+floor(T*6.+h(bc)*5.));
 /* 空の偏光：太陽（画の外、右上）を中心とする向き。九十度はなれた所で強い */
 vec2 su=normalize((sc-V*vec2(1.12,-.32)));vec2 ta=vec2(-su.y,su.x);vec2 e=(s-sc);float po=smoothstep(.25,.95,length((sc-V*vec2(1.12,-.32))/V.y)/1.5);float li=smoothstep(1.35,.4,abs(dot(e,su)))*smoothstep(cs*.50,cs*.34,abs(dot(e,ta)));a+=so*li*po*vec3(.34,.30,.16)*(tiny>.5?0.:1.);
 vec2 l=ha(pc,1.7);a=mix(a,mix(vec3(1.,.80,.20),vec3(1.,.96,.72),l.y),l.x);
 float ma=smoothstep(.36,.12,bd);vec3 b=mix(a*.60,a*1.10,ma);return mix(b,b*vec3(.20,.17,.24)+vec3(.050,.028,.075),k);}
/* 木：かたちは見ない。光のくる方と、幹をのぼる水と、足音のふるえ */
vec3 ki(vec2 q,vec2 s,float k){float d=dep(q),z=oku(d);vec2 pc=(q-vec2(.5,HO))*vec2(A.z/A.w,1.);vec3 w=vec3(pc*z,z);float ji_=smoothstep(.30,.42,w.y)*step(HO,q.y);
 vec2 q2=q+.012*vec2(ns(q*5.+T*.06)-.5,ns(q*5.+9.-T*.05)-.5);float L=lu(co(q2,5.6))*.6+lu(co(q2,6.6))*.4;L+=.03*sin(T*.35+q.x*3.);
 vec3 b=mix(vec3(.040,.052,.030),vec3(.80,.60,.30),pow(clamp(L*1.12,0.,1.),1.75));
 float f=L*(tiny>.5?9.:17.)-T*.10,fw=fwidth(f);float se=smoothstep(1.3*fw,.25*fw,abs(fract(f)-.5))*smoothstep(.6,.1,fw);b+=se*vec3(.52,.42,.22)*.42;
 float mi=smoothstep(.115,.20,d)*(1.-smoothstep(.22,.34,w.y));float kan=ns(vec2(q.x*430.,q.y*7.));float y=1.-q.y/HO*.86;float hi=h(vec2(floor(w.x*2.),1.));float n=fract(T*.085+hi);float na=exp(-pow((y-n*1.3+.1)*5.5,2.))+.6*exp(-pow((y-fract(n+.5)*1.3+.1)*7.,2.));
 b=mix(b,b*.42+vec3(.05,.040,.018),mi*.85);b+=mi*vec3(1.,.70,.32)*(.10*kan+na*(.16+.62*kan*kan));
 float wa=0.;for(int i=0;i<3;i++){float g=float(i),t=T*.11+g*.333,c=floor(t);vec2 o2=vec2((h(vec2(c,g))-.5)*2.4,1.6+2.6*h(vec2(c,g+7.)));float l=length((w.xz-o2)*vec2(1.,.8)),x=(l-fract(t)*4.4);wa+=exp(-x*x*3.)*sin(x*22.)*(1.-fract(t));}
 b+=ji_*exp(-z*.10)*(max(wa,0.)*vec3(.95,.72,.36)*.55-max(-wa,0.)*.05);
 vec2 l=ha(pc,1.);b+=l.x*vec3(.16,.12,.05);float v=1.-.35*smoothstep(.3,.95,length((s/V-.5)*vec2(1.,.85))*1.35);b*=v;
 return mix(b,b*.36+vec3(.022,.026,.013),k);}
/* 計算機：明るさを、0 から 99 の数で。枠は、鳥居・灯籠・幹のある所 */
vec3 kei(vec2 s,float k){vec2 cc=tiny>.5?vec2(8.5,5.8):vec2(1.5,1.)*clamp(V.y/64.,11.5,15.);vec2 u=floor(s/cc),f=fract(s/cc);vec2 sc=(u+.5)*cc;vec2 qc=yose((sc-A.xy)/A.zw);vec3 a=co(qc,clamp(log2(cc.x*2160./A.z)-.6,0.,6.));vec2 pc=(qc-vec2(.5,HO))*vec2(A.z/A.w,1.);vec2 l=ha(pc,1.5);a=mix(a,vec3(.22,.12,.05),l.x);
 float y=pow(clamp(lu(a),0.,1.),.92);int n=int(clamp(y*100.,0.,99.));float ink=1.-y;ink=smoothstep(.02,.92,ink);
 vec3 pa=vec3(.918,.902,.862),su=vec3(.095,.088,.078),sh=vec3(.76,.20,.09);float aka=smoothstep(.10,.24,a.r-max(a.g,a.b)*1.12);
 vec2 p=(f-vec2(.10,.13))/vec2(.40,.76);float t=max(ji(n/10,p),ji(n%10,p-vec2(1.,0.)));
 float gyo=T*.055,sy=fract(gyo)*1.25-.1;float so=exp(-pow((s.y/V.y-sy)*V.y/cc.y*.9,2.));
 float al=t*(.10+.95*ink);vec3 b=mix(pa,mix(pa,su,.36),ink*ink);b=mix(b,mix(su,sh,max(aka,so*.8*step(.02,U*0.+.5))),clamp(al,0.,1.));
 b=mix(b,mix(pa,sh,.55),aka*.18);
 if(tiny<.5){vec2 g=smoothstep(.9,.2,min(f,1.-f)*cc);b=mix(b,su,max(g.x,g.y)*.035);
 for(int i=0;i<4;i++){vec4 w=W[i];if(w.z<=0.)continue;vec2 c0=A.xy+w.xy*A.zw+K.xy*A.zw*.2,c1=c0+w.zw*A.zw;vec2 m=(c0+c1)*.5,e=(c1-c0)*.5;vec2 dd=abs(s-m)-e;float ed=max(dd.x,dd.y);float li=smoothstep(1.3,.5,abs(ed));vec2 cn=e-abs(s-m);float co_=smoothstep(2.6,1.6,abs(ed+0.))*step(min(cn.x,cn.y),3.)*step(max(cn.x,cn.y),16.);b=mix(b,sh,max(li*.75,co_));}}
 return mix(b,pa,k*.955);}
vec3 kesiki(int m,vec2 q,vec2 s,float k,float jb){return m==0?hito(q,s,k,jb):m==1?hachi(s,k):m==2?ki(q,s,k):kei(s,k);}
float jibun(vec2 s){vec2 hb=mix(vec2(70.,46.),V.x<761.?vec2(90.,110.):vec2(230.,170.),M.y==0?smoothstep(.9,1.,U):0.);float a=0.;for(int i=0;i<8;i++){vec4 j=J[i];if(j.z<=j.x)continue;vec2 c=(j.xy+j.zw)*.5,e=(j.zw-j.xy)*.5;vec2 d=max(abs(s-c)-e,0.)/hb;a=max(a,exp(-dot(d,d)*2.2));}return a;}
void main(){vec2 s=vec2(gl_FragCoord.x,V.y*r-gl_FragCoord.y)/r;vec2 q=yose((s-A.xy)/A.zw);
 float k0=U,k1=U;float jb=0.;if(tiny<.5){if(U<.98||M.x==0||M.y==0)jb=jibun(s);}float mk=M.x==0?.97:M.x==1?.70:M.x==2?.60:.97,nk=M.y==0?.97:M.y==1?.70:M.y==2?.60:.97;float ja=0.;if(M.x*M.y==0&&U<.98){for(int i=0;i<8;i++){vec4 j=J[i];if(j.z<=j.x)continue;vec2 d=(s-(j.xy+j.zw)*.5)/((j.zw-j.xy)*.5+vec2(90.,48.));float x=dot(d,d);ja=max(ja,exp(-x*x*.9));}}k0=max(k0,M.x==0?ja*.80:jb*mk);k1=max(k1,M.y==0?ja*.80:jb*nk);k1*=1.-P;
 vec3 k;if(M.x==M.y)k=kesiki(M.y,q,s,k1,jb);else{float z=oku(dep(q));float L=length((s-O.xy)/V.y)*1.0+z*.045*(1.-P),ha_=mix(.10,.007,P);/* 章の境の穴：中には、参道ぜんたいが小さく入る。押すと、もとの大きさへ */vec2 s2=mix(O.xy,A.xy+A.zw*vec2(.5,.47),P)+(s-O.xy)*mix(1.,2.3,P),q2=yose((s2-A.xy)/A.zw);float t=O.w-L,f=smoothstep(-ha_,ha_,t);k=f<=0.?kesiki(M.x,q,s,k0,jb):f>=1.?kesiki(M.y,q2,s2,k1,jb*(1.-P)):mix(kesiki(M.x,q,s,k0,jb),kesiki(M.y,q2,s2,k1,jb*(1.-P)),f);k+=vec3(1.,.90,.70)*exp(-pow(t/mix(.05,.006,P),2.))*(M.y==3?.10:.28)*smoothstep(1.7,.9,O.w);}
 if(M.y!=3)k+=(h(gl_FragCoord.xy+fract(T)*97.)-.5)/200.;
 o=vec4(k,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};const p=gl.createProgram(),a_=sh(gl.VERTEX_SHADER,vs),b_=sh(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a_);gl.attachShader(p,b_);gl.linkProgram(p);
const KP=gl.getExtension('KHR_parallel_shader_compile');let u=null;
const tsuku=()=>{if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.error(gl.getShaderInfoLog(b_),gl.getProgramInfoLog(p));c.remove();nashi();return false}u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}gl.useProgram(p);gl.bindVertexArray(gl.createVertexArray());gl.uniform1i(u.C0,0);gl.uniform1i(u.D0,1);gl.uniform1i(u.C1,2);gl.uniform1i(u.D1,3);gl.uniform1i(u.F,4);
 /* 枠：画の中の割合（左, 上, 幅, 高さ）。鳥居・左の灯籠・右の灯籠・右の幹 */
 gl.uniform4fv(u.W,SP?[.255,.392,.475,.150, .80,.405,.075,.125, 0,0,0,0, 0,0,0,0]:[.430,.396,.124,.158, .056,.276,.074,.120, .768,.288,.076,.104, .862,.100,.100,.585]);return true};
const tex=(b,par)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);return t};
/* 数の字 */
let tF=null;const suji=()=>{const k=document.createElement('canvas');k.width=640;k.height=96;const x=k.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,640,96);x.fillStyle='#fff';x.font='92px "Mono5",ui-monospace,Menlo,monospace';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<10;i++){x.save();x.translate(i*64+32,52);x.scale(1.06,1.10);x.fillText(i,0,0);x.restore()}tF=tex(k)};suji();document.fonts?.load('20px Mono5').then(()=>{suji();ugo=1}).catch(()=>{});
const E={},YO={},BA_={omiya:'ba_omiya',kawagoe:'ba_kawagoe',shibuya:'ba_shibuya',kochojima:'ba_kochojima',kan:'kan'};const yomu=async n=>{if(YO[n])return;YO[n]=1;const g=async f=>createImageBitmap(await(await fetch(f)).blob()),k=SP?'sp':'pc';const[a,d]=await Promise.all([BA_[n]?g(M+`${BA_[n]}_${k}.webp`):g(M+`${n}_${SP?'sp_900':'pc_2160'}.avif`).catch(()=>g(M+`${n}_${SP?'sp_600':'pc_1440'}.webp`)),g(M+`oku/${n}_${k}.webp`)]);E[n]={b:a.width/a.height,c:tex(a),d:tex(d)};a.close();d.close();ugo=1};
let bb='hare',ba0='hare',gw_=null,W=0,H=0,r=1,hi=1,ugo=1;const nao=()=>{const w=innerWidth;if(!SP||w!==W||!H)H=SP?Math.max(innerHeight,c.offsetHeight||0):innerHeight;W=w;r=Math.min(SP?2:1.5,devicePixelRatio||1)*hi;c.width=Math.round(W*r);c.height=Math.round(H*r);ugo=1};nao();addEventListener('resize',nao);
let kaete=0,m0=ima,m1=ima,kt=-1e9,ox=0,oy=0,px=0,py=0,qx=0,qy=0,U=0,X=0,vz=0,mt=0,oso=16,haya=0,mae_=0,hi0=1,yame=0,deta=0;
let sy0=0,mt_=-1e9,gx=0,gy=0,gr=.2,gw=0,gi=-1,gt=0;/* 視線：止まっては、つぎへ跳ぶ。指さす物があれば、そこへ */
const MI=SP?[[.492,.455],[.80,.45],[.492,.455],[.30,.22]]:[[.492,.47],[.093,.335],[.492,.47],[.806,.335],[.60,.20]],TOME=[2600,1500,2200,1500,1300];
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mt_=performance.now();px=e.clientX/W-.5;py=e.clientY/H-.5},{passive:true});
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const JB=[...document.querySelectorAll('.tobira h1 span,.tobira .fuku,.tobira .moshiki,.dare,.obi .na,.an,.men')],J=new Float32Array(32);
/* 上の帯の地：いまの景色の、その所だけを写す（字は、景色のうしろへ消える） */
/* 章の境の穴。まん中へ来るほど、ひらく */const ANA=[...document.querySelectorAll('.sasoi .ana')];let ar=0,am=0,r0=0,p0=0,ax=0,ay=0;
const TXT=[...document.querySelectorAll('.sho')].map(s=>[s,[...s.querySelectorAll('.hd,.ji,.tsugi,.hoka,.towa,.kora,.uta,.den,.ryaku,.kai')]]).concat([...document.querySelectorAll('.sasoi')].map(s=>[s,[...s.querySelectorAll('.s_t')]]));
const oc=document.getElementById('obi_'),ob=oc?.getContext('2d');let obw=0,koma=0;
/* 四つの窓 */
const md=document.getElementById('mado'),mx=md.getContext('2d');let mb=0,mw=0,mh=0;const madoN=()=>{const g=md.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);mw=Math.max(4,Math.round(g.width*k));mh=Math.max(4,Math.round(g.height*k));if(md.width!==mw||md.height!==mh){md.width=mw;md.height=mh;mb=-4}};
const ari=(w,h,b)=>{const k=Math.max(w/b,h);return[(w-b*k)/2,(h-k)/2,b*k,k]};
const set=(m,n)=>{gl.uniform2i(u.M,m,n)};
window.KESHIKI={kaeru(m,x,y){const i=N.indexOf(m);if(i===m1)return;m0=m1;const an=ar>.02&&am===i&&Math.hypot(x-ax,y-ay)<ar*H*1.2;r0=an?ar:0;p0=an?1:0;ar=0;m1=i;ox=x??W/2;oy=y??H*.8;kt=performance.now();ugo=1},hakaru(){madoN()},/* 広がりが、そこへ届くまでの残り（ミリ秒） */itsu(x,y){const L=Math.max(0,Math.hypot(x-ox,y-oy)/H+.12-r0);return Math.max(0,(Math.sqrt(1.3225+6.4*L)-1.15)*312.5-(performance.now()-kt))},obi(o){obw=o;ugo=1},get ok(){return deta}};
const wa=n=>{requestAnimationFrame(wa);if(!u){if(KP&&!gl.getProgramParameter(p,KP.COMPLETION_STATUS_KHR))return;if(!tsuku())return}if(document.hidden){mt=0;return}if(!E.hare)return;const dt=mt?Math.min(60,n-mt):16;mt=n;
 const yh=scrollY/H,ds=Math.max(1,R.scrollHeight-H),yu=cl(scrollY/ds);const e=1-Math.exp(-dt/1000*6),tU=ss(.10,m1===3?.55:.80,yh)*(1-.0*yu),tX=1,ba=m1===0?window.BA||'hare':yu>.45?'yuu':'hare';if(!E[ba])yomu(ba).catch(()=>{});else if(ba!==bb){if(X>.5||!E[bb])ba0=E[bb]?bb:ba;bb=ba;X=ba0===bb||still?1:0;if(ba0===bb||still)ba0=bb;ugo=1}for(const q of window.TSUGI||[])if(m1===0&&!YO[q])yomu(q).catch(()=>{});const pU=U,pX=X;U+=(tU-U)*(still?1:e*1.6);X+=(tX-X)*(still?1:1-Math.exp(-dt/(m1===0?260:900)));if(X>.995)X=1;vz+=((.05*ss(0,1,yh)+.14*yu)*(still?0:1)-vz)*e;if(!still){qx+=(px-qx)*.05;qy+=(py-qy)*.05}
 const ra=(n-kt)/1000,rr=still?9:r0+ra*ra*1.6+ra*1.15;if(rr>2.6||still)m0=m1;const kawari=m0!==m1;let pk=kawari?p0*Math.exp(-ra*6.5):0;const ar_=ar;ar=0;if(!kawari&&yh>.5)for(const q of ANA){const g=q.getBoundingClientRect(),y=g.top+g.height/2;if(!g.width||y<-H*.1||y>H*1.1)continue;ax=g.left+g.width/2;ay=y;ar=g.width/2/H*(still?1:.25+.75*ss(.02,.30,Math.min(y/H,1.04-y/H)));am=N.indexOf(q.parentElement.dataset.m);pk=1}if(still&&Math.abs(ar-ar_)>1e-4||still&&ar&&scrollY!==sy0)ugo=1;sy0=scrollY;
 if(still&&!ugo&&mb>=0&&Math.abs(pU-U)<.002&&Math.abs(pX-X)<.002)return;ugo=0;
 /* 読み物の段の景色はゆっくり動くので、二回に一回だけ描く（送りと動画に力をまわす） */if(m0===m1&&U>.97&&mb>=0&&!still&&!ar&&(++koma&1)&&gw_===window.MITE)return;gw_=window.MITE;
 if(kaete){kaete=0;nao()}/* 大きさを替えると画が消えるので、描く直前に */const h=E.hare,y=E[bb]||h,h0=E[ba0]||y,zz=t=>{const k=h.b/t.b;return k<1?[k,1]:[1,1/k]},hame=(a,b)=>{gl.uniform4f(u.Z,...zz(a),...zz(b));[a.c,a.d,b.c,b.d,tF].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)})};hame(h,h);/* 窓は、いつも同じ参道 */
 const Tm=still?31:n/1000%3600+20;gl.uniform1f(u.T,Tm);gl.uniform1f(u.X,X);gl.disable(gl.SCISSOR_TEST);
 /* 視線 */const A=ari(W,H,h.b);{/* 鳥居が題の上に出るよう、すこし寄って、画を上へ */const z=SP?1.13:1.10;A[0]=W/2-(W/2-A[0])*z;A[2]*=z;A[3]*=z;A[1]=Math.min(0,Math.max(H-A[3],H*.33-A[3]*.475));}{const m=yh>.45?window.MITE:null,g=m?.getBoundingClientRect();let x,y,ra_,w_;if(g&&g.width){x=g.left+g.width/2;y=g.top+g.height/2;ra_=Math.min(.56,Math.max(g.width,g.height)/H*.54);w_=.76}else if(n-mt_<3500&&!still){x=(px+.5)*W;y=(py+.5)*H;ra_=.20;w_=0}else{if(n>gt&&!still){gi=(gi+1)%MI.length;gt=n+TOME[gi]}const q=MI[Math.max(0,gi)];x=A[0]+q[0]*A[2];y=A[1]+q[1]*A[3];ra_=SP?.15:.20;w_=0}const k=still||!deta?1:1-Math.exp(-dt/(g?90:60));gx+=(x-gx)*k;gy+=(y-gy)*k;gr+=(ra_-gr)*k;gw+=(w_-gw)*k;gl.uniform4f(u.G,gx,gy,gr,gw)}
 /* 窓を一つ描き、写してから、大きな画を描く */
 if(mw)do{const k=4,i=((mb%k)+k)%k,ta=mh>mw,w1=ta?mw:Math.round(mw/4),h1=ta?Math.round(mh/4):mh,x0=ta?0:i*w1,yy=ta?i*h1:0;if(mb<0||!still){const a=ari(w1,h1,h.b),z=SP?1.0:1.45;const A=[w1/2-(w1/2-a[0])*z,h1/2-(h1/2-a[1])*z,a[2]*z,a[3]*z];A[1]=h1*.42-A[3]*.47;gl.viewport(0,0,w1,h1);gl.uniform2f(u.V,w1/ (md.width/md.offsetWidth||1),h1/(md.width/md.offsetWidth||1));const q=md.width/md.offsetWidth||1;gl.uniform1f(u.r,q);gl.uniform4f(u.A,A[0]/q,A[1]/q,A[2]/q,A[3]/q);gl.uniform3f(u.K,0,0,0);gl.uniform1f(u.U,0);gl.uniform1f(u.P,0);gl.uniform1f(u.tiny,1);gl.uniform4fv(u.J,J0);gl.uniform4f(u.O,0,0,0,9);set(i,i);gl.drawArrays(gl.TRIANGLES,0,3);mx.drawImage(c,0,c.height-h1,w1,h1,x0,yy,w1,h1);if(++mb===0)R.classList.add('mado_')}else break}while(mb<0);
 hame(h0,y);J.fill(0);{let i=0;const oku_=q=>{if(i>7)return;const g=q.getBoundingClientRect();if(!g.width||g.bottom<-60||g.top>H+60)return;J.set([g.left,g.top,g.right,g.bottom],i++*4)};if(U<.98)JB.slice(0,4).forEach(oku_);if(m1===0)for(const[s,L]of TXT){const g=s.getBoundingClientRect();if(g.bottom>-60&&g.top<H+60)L.forEach(oku_)}if(U<.98)JB.slice(4).forEach(oku_)}if(pk&&am===0&&!kawari)gl.uniform4f(u.G,ax,ay,.5,0);gl.uniform1f(u.P,pk);
 gl.viewport(0,0,c.width,c.height);gl.uniform2f(u.V,W,H);gl.uniform1f(u.r,r);gl.uniform4f(u.A,...A);gl.uniform3f(u.K,-qx*.020,-qy*.010,vz);gl.uniform1f(u.U,U);gl.uniform1f(u.tiny,0);gl.uniform4fv(u.J,J);if(ar){gl.uniform4f(u.O,ax,ay,0,ar);set(m1,am)}else{gl.uniform4f(u.O,ox,oy,0,rr);set(kawari?m0:m1,m1)}gl.drawArrays(gl.TRIANGLES,0,3);
 if(ob&&obw){const q=Math.round(84*r);if(oc.width!==c.width||oc.height!==q){oc.width=c.width;oc.height=q}ob.drawImage(c,0,0,c.width,q,0,0,c.width,q)}
 if(!deta){deta=1;R.classList.add('deta');madoN()}
 if(n>4000&&!still){oso=oso*.95+dt*.05;/* おそければ細かさを落とす。落としても速くならなければ（画面の側が 30 枚に決めている時など）、元の細かさへ戻してやめる */if(n-haya>1500&&n-kt>2600){if(mae_){if(oso>mae_*.88){hi=hi0;yame=n+20000}mae_=0;haya=n;kaete=1}else if(oso>21&&hi>.55&&n>yame){mae_=oso;hi0=hi;hi*=.8;haya=n;kaete=1}}}};const J0=new Float32Array(32);
c.addEventListener('webglcontextlost',e=>{e.preventDefault();c.remove();R.classList.add('hira')});
yomu('hare').then(()=>setTimeout(()=>yomu('yuu').catch(()=>{}),2600)).catch(()=>nashi());requestAnimationFrame(wa)})();
