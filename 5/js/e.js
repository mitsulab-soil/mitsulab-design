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
uniform vec2 V;uniform float r,T,X,U,tiny,P;uniform vec4 A,O,J[8],G,Z;uniform vec3 K;uniform ivec2 M;uniform sampler2D C0,D0,C1,D1,F;uniform vec4 W[4];uniform ivec4 Q,QO;uniform vec4 OQ;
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
 float f=smoothstep(RR*.50,RR*2.1,e),kk=k*(1.-G.w*(1.-jb)*(1.-smoothstep(RR*.60,RR*1.40,e)));float k9=smoothstep(.85,1.,k),kb=kk*mix(1.,.62+.62*jb,k9);/* 段では、明るさはどこも同じ。字のまわりだけ、すこし余計にぼける（板に見せない） */float l=max(f*4.7*(1.-.25*k),kb*5.2)*(ti>.5?.5:1.)-(V.x<761.?.9:0.);
 vec3 a=bo(q,max(l,0.));vec2 pc=(q-vec2(.5,HO))*vec2(A.z/A.w,1.);vec2 h_=ha(pc,1.+1.6*f);a=mix(a,mix(vec3(.50,.27,.11),vec3(.66,.44,.17),h_.y)*1.05,h_.x*.85*(1.-kk)*(1.-.55*f));
 a=mix(vec3(lu(a)),a,1.20-.42*f+.50*k*f);a=pow(max(a,0.),vec3(.90));a*=mix(vec3(1.),vec3(1.05,1.0,.95),k);vec3 sh=vec3(.957,.948,.922);a=mix(a,sh,.20*f*(1.-.5*k));return mix(a,mix(sh,a,mix(.58,.38,jb*k9)),kk);}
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
vec3 ki(vec2 q,vec2 s,float k,float jb_){float d=dep(q),z=oku(d);vec2 pc=(q-vec2(.5,HO))*vec2(A.z/A.w,1.);vec3 w=vec3(pc*z,z);float ji_=smoothstep(.30,.42,w.y)*step(HO,q.y);
 vec2 q2=q+.012*vec2(ns(q*5.+T*.06)-.5,ns(q*5.+9.-T*.05)-.5);float L=lu(co(q2,5.6))*.6+lu(co(q2,6.6))*.4;L+=.03*sin(T*.35+q.x*3.);float Lf=lu(co(q,tiny>.5?3.6:2.0));
 vec3 b=mix(vec3(.040,.052,.030),vec3(.80,.60,.30),pow(clamp((L*.42+Lf*.58)*1.10,0.,1.),1.62));
 float f=L*(tiny>.5?5.:7.)-T*.08,fw=fwidth(f);float se=smoothstep(1.3*fw,.25*fw,abs(fract(f)-.5))*smoothstep(.6,.1,fw);b+=se*vec3(.52,.42,.22)*.13;
 float mi=smoothstep(.115,.20,d)*(1.-smoothstep(.22,.34,w.y));float y=1.-q.y/HO*.86;float wx=w.x*3.2+.25*ns(vec2(q.y*9.,3.)),hi=h(vec2(floor(wx),1.)),fx=abs(fract(wx)-.5)*2.,n1=fract(T*.13+hi)*1.6-.3,n2=1.3-fract(T*.10+hi*1.7+.4)*1.6;/* 風のゆれは上から、足音は下から。どちらへも伝わる */float e1=exp(-pow((y-n1)*4.6,2.)),e2=exp(-pow((y-n2)*4.6,2.));float yy=y*52.+fx*fx*2.6+hi*20.;float na=(e1*pow(.5+.5*sin(yy-T*6.5),3.)+e2*pow(.5+.5*sin(yy+T*6.),3.))*smoothstep(1.,.35,fx);float kan=ns(vec2((q.x+.0016*(e1*sin(y*78.-T*7.5)+e2*sin(y*78.+T*7.)))*430.,q.y*7.));
 b=mix(b,b*.42+vec3(.05,.040,.018),mi*.85);b+=mi*vec3(1.,.72,.34)*(.12*kan+na*(.42+.75*kan));
 float wa=0.;for(int i=0;i<3;i++){float g=float(i),t=T*.11+g*.333,c=floor(t);vec2 o2=vec2((h(vec2(c,g))-.5)*2.4,1.6+2.6*h(vec2(c,g+7.)));float l=length((w.xz-o2)*vec2(1.,.8)),x=(l-fract(t)*4.4);wa+=exp(-x*x*3.)*sin(x*22.)*(1.-fract(t));}
 b+=ji_*exp(-z*.10)*(max(wa,0.)*vec3(.95,.72,.36)*.55-max(-wa,0.)*.05);
 vec2 l=ha(pc,1.);b+=l.x*vec3(.16,.12,.05);float v=1.-.35*smoothstep(.3,.95,length((s/V-.5)*vec2(1.,.85))*1.35);b*=v;
 return mix(b,b*mix(.50,.34,jb_)+vec3(.022,.026,.013),k);}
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
vec3 kesiki(int m,vec2 q,vec2 s,float k,float jb){return m==0?hito(q,s,k,jb):m==1?hachi(s,k):m==2?ki(q,s,k,jb):kei(s,k);}
/* 宣言の式：押した項だけ、ほかの目に替える。P＝木立ちの受けとり方、M＝鳥居と灯籠、R＝それらを結ぶ線、E＝空と地面。元の目の明るさにそろえて、字を読めるままに */
vec3 usu(int m,int own,vec2 q,vec2 s,float k,float jb){if(m==own)return kesiki(m,q,s,k,jb);vec3 c=kesiki(m,q,s,0.,0.);return own==0?mix(vec3(.957,.948,.922),c,mix(.60,.26,jb)):own==3?mix(vec3(.918,.902,.862),c,mix(.55,.24,jb)):c*mix(.62,.24,jb)+vec3(.02);}
float ln=1.;float yumi(vec2 s,vec2 a,vec2 b,float h_,out float t){float w=b.x-a.x;t=(s.x-a.x)/w;if(t<0.||t>1.)return 1e3;float y=mix(a.y,b.y,t)-h_*4.*t*(1.-t),l=(b.y-a.y-h_*4.*(1.-2.*t))/w;ln=sqrt(1.+l*l);return abs(s.y-y)/ln;}
vec3 musubu(vec3 c,int m,int own,vec2 s,float jb){vec2 a=A.xy+(W[1].xy+W[1].zw*.5)*A.zw,b=A.xy+(W[0].xy+W[0].zw*.5)*A.zw,e=W[2].z>0.?A.xy+(W[2].xy+W[2].zw*.5)*A.zw:A.xy+vec2(.16,.40)*A.zw;bool ak=own==0||own==3;float al=1.-.62*jb;
 for(int i=0;i<3;i++){vec2 p=i==1?b:a,r_=i==0?b:e;if(p.x>r_.x){vec2 x=p;p=r_;r_=x;}float w=r_.x-p.x,t,hh=min(V.y*(i==2?.24:.10),w*.40);
  if(m==1){float d=yumi(s,p,r_,hh,t);if(d<30.){float u_=t*w/17.,g=length(vec2((fract(u_)-.5)*17.*ln,d)),z=2.2+2.6*t;c=mix(c,mod(floor(u_),2.)<.5?(ak?vec3(.90,.56,.02):vec3(1.,.85,.29)):vec3(.72,.40,.96),smoothstep(z+.8,z-.4,g)*al);float g2=length(vec2((t-fract(T*.22+float(i)*.3))*w*ln,d));c=mix(c,vec3(1.,.97,.80),smoothstep(6.5,4.5,g2));}}
  else if(m==2){for(int j=0;j<5;j++){float o_=float(j)-2.,d=yumi(s,p,r_,hh*(1.+o_*.13),t);float pu=exp(-pow((t-fract(T*.16+float(j)*.23+float(i)*.4))*9.,2.));c=mix(c,ak?vec3(.52,.33,.10):vec3(.90,.68,.36),smoothstep(1.5+pu*1.6,.4,d)*(.55+.45*pu)*al);}}
  else if(m==3){float d=yumi(s,p,r_,0.,t);float tk=step(abs(fract(t*w/26.)-.5)*26.,.7)*step(d,5.);float kd=min(max(abs(s.x-p.x),abs(s.y-p.y)),max(abs(s.x-r_.x),abs(s.y-r_.y)));c=mix(c,ak?vec3(.72,.18,.08):vec3(1.,.42,.26),max(max(smoothstep(1.5,.6,d),tk),step(abs(kd-9.),1.))*al);}
  else{float d=yumi(s,p,r_,hh*.8,t);c=mix(c,ak?vec3(.74,.22,.09):vec3(1.,.50,.32),(smoothstep(1.9,.7,d)*.8+.10*exp(-d*d*.012))*al);}}
 return c;}
vec3 kumi(vec2 q,vec2 s,float k,float jb){int own=M.y;ivec4 n=length(s-OQ.xy)/V.y<OQ.w?Q:QO;float d=dep(q),z=oku(d);vec3 c0=co(q,1.5);float eM=max(soraf(q,c0,d),smoothstep(.26,.40,(q.y-HO)*z)*step(HO,q.y)),mM=0.;
 for(int i=0;i<3;i++){vec4 w=W[i];if(w.z<=0.)continue;vec2 e=(q-w.xy-w.zw*.5)/(w.zw*vec2(.80,.92));mM=max(mM,smoothstep(1.,.45,length(e)));}
 vec3 c=usu(n.x,own,q,s,k,jb);if(eM>.004&&n.w!=n.x)c=mix(c,usu(n.w,own,q,s,k,jb),eM);if(mM>.004)c=mix(c,usu(n.y,own,q,s,k,jb),mM);return n.z==own?c:musubu(c,n.z,own,s,jb);}
float jibun(vec2 s){vec2 hb=mix(vec2(70.,46.),V.x<761.?vec2(90.,110.):vec2(230.,170.),M.y<3?smoothstep(.9,1.,U):0.);float a=0.;for(int i=0;i<8;i++){vec4 j=J[i];if(j.z<=j.x)continue;vec2 c=(j.xy+j.zw)*.5,e=(j.zw-j.xy)*.5;vec2 d=max(abs(s-c)-e,0.)/hb;a=max(a,exp(-dot(d,d)*2.2));}return a;}
void main(){vec2 s=vec2(gl_FragCoord.x,V.y*r-gl_FragCoord.y)/r;vec2 q=yose((s-A.xy)/A.zw);
 float k0=U,k1=U;float jb=0.;if(tiny<.5){if(U<.98||M.x<3||M.y<3)jb=jibun(s);}float mk=M.x==0?.97:M.x==1?.70:M.x==2?.60:.97,nk=M.y==0?.97:M.y==1?.70:M.y==2?.60:.97;float ja=0.;if(M.x*M.y==0&&U<.98){for(int i=0;i<8;i++){vec4 j=J[i];if(j.z<=j.x)continue;vec2 d=(s-(j.xy+j.zw)*.5)/((j.zw-j.xy)*.5+vec2(90.,48.));float x=dot(d,d);ja=max(ja,exp(-x*x*.9));}}k0=max(k0,M.x==0?ja*.80:jb*mk);k1=max(k1,M.y==0?ja*.80:jb*nk);/* 蜂：空の紫と葉の橙は残し、文のうしろだけ落とす */if(M.x==1)k0=max(min(k0,.40),jb*k0);if(M.y==1)k1=max(min(k1,.40),jb*k1);k1*=1.-P;
 vec3 k;if(M.x==M.y)k=OQ.z>.5&&tiny<.5?kumi(q,s,k1,jb):kesiki(M.y,q,s,k1,jb);else{float z=oku(dep(q));float L=length((s-O.xy)/V.y)*1.0+z*.045*(1.-P),ha_=mix(.10,.007,P);/* 章の境の穴：中には、参道ぜんたいが小さく入る。押すと、もとの大きさへ */vec2 s2=mix(O.xy,A.xy+A.zw*vec2(.5,.47),P)+(s-O.xy)*mix(1.,2.3,P),q2=yose((s2-A.xy)/A.zw);float t=O.w-L,f=smoothstep(-ha_,ha_,t);k=f<=0.?kesiki(M.x,q,s,k0,jb):f>=1.?kesiki(M.y,q2,s2,k1,jb*(1.-P)):mix(kesiki(M.x,q,s,k0,jb),kesiki(M.y,q2,s2,k1,jb*(1.-P)),f);k+=vec3(1.,.90,.70)*exp(-pow(t/mix(.05,.006,P),2.))*(M.y==3?.10:.28)*smoothstep(1.7,.9,O.w);}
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
const E={},YO={},BA_={omiya:'ba_omiya',kawagoe:'ba_kawagoe',shibuya:'ba_shibuya',kochojima:'ba_kochojima',kan:'kan'};/* 奥行きの、あらい写し。広がりが字の所へ届く時を知るため */const fuka=d=>{try{const k=document.createElement('canvas');k.width=48;k.height=48;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(d,0,0,48,48);const v=x.getImageData(0,0,48,48).data;return Uint8Array.from({length:2304},(_,i)=>v[i*4])}catch(e){return null}};const yomu=async n=>{if(YO[n])return;YO[n]=1;const g=async f=>createImageBitmap(await(await fetch(f)).blob()),k=SP?'sp':'pc';const[a,d]=await Promise.all([BA_[n]?g(M+`${BA_[n]}_${k}.webp`):g(M+`${n}_${SP?'sp_900':'pc_2160'}.avif`).catch(()=>g(M+`${n}_${SP?'sp_600':'pc_1440'}.webp`)),g(M+`oku/${n}_${k}.webp`)]);E[n]={b:a.width/a.height,c:tex(a),d:tex(d),z:fuka(d)};a.close();d.close();ugo=1};
let bb='hare',ba0='hare',gw_=null,W=0,H=0,r=1,hi=1,ugo=1;const nao=()=>{const w=innerWidth;if(!SP||w!==W||!H)H=SP?Math.max(innerHeight,c.offsetHeight||0):innerHeight;W=w;r=Math.min(SP?2:1.5,devicePixelRatio||1)*hi;c.width=Math.round(W*r);c.height=Math.round(H*r);ugo=1};nao();addEventListener('resize',nao);
let kaete=0,m0=ima,m1=ima,kt=-1e9,ox=0,oy=0,px=0,py=0,qx=0,qy=0,U=0,X=0,vz=0,mt=0,oso=16,haya=0,mae_=0,hi0=1,yame=0,deta=0;
let sy0=0,mt_=-1e9,gx=0,gy=0,gr=.2,gw=0,gi=-1,gt=0;/* 視線：止まっては、つぎへ跳ぶ。指さす物があれば、そこへ */
const MI=SP?[[.492,.455],[.80,.45],[.492,.455],[.30,.22]]:[[.492,.47],[.093,.335],[.492,.47],[.806,.335],[.60,.20]],TOME=[2600,1500,2200,1500,1300];
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mt_=performance.now();px=e.clientX/W-.5;py=e.clientY/H-.5},{passive:true});
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const JB=[...document.querySelectorAll('.tobira h1 span,.tobira .fuku,.tobira .moshiki,.dare,.obi .na,.an,.men')],J=new Float32Array(32);
/* 上の帯の地：いまの景色の、その所だけを写す（字は、景色のうしろへ消える） */
/* 章の境の穴。まん中へ来るほど、ひらく */const ANA=[...document.querySelectorAll('.sasoi .ana')];let ar=0,am=0,r0=0,p0=0,ax=0,ay=0;/* 式の四つの項 */let q0=[0,0,0,0],q1=null,qx_=0,qy_=0,qt=-1e9,A_=null;
const DR=document.querySelector('#me .dare'),TXT=[...document.querySelectorAll('.sho')].map(s=>[s,[...s.querySelectorAll('.hd,.ji,.tsugi,.hoka,.towa,.kora,.uta,.den p,.ryaku,.kai,figcaption')]]).concat([...document.querySelectorAll('.sasoi')].map(s=>[s,[...s.querySelectorAll('.s_t')]]));
/* 箱でなく、字そのもののある所（箱の左上からのずれで覚えておく） */const KJ=new Map,jika=e=>{const g=e.getBoundingClientRect(),y=KJ.get(e),t=performance.now();if(!y||y.w!==g.width||y.m!==m1||t-y.t>2500){let a=1e9,b=-1e9,c=1e9,d=-1e9;const w=document.createTreeWalker(e,4),n=document.createRange();while(w.nextNode()){if(!w.currentNode.data.trim())continue;n.selectNodeContents(w.currentNode);const q=n.getBoundingClientRect();if(!q.width)continue;a=Math.min(a,q.left);b=Math.max(b,q.right);c=Math.min(c,q.top);d=Math.max(d,q.bottom)}KJ.set(e,a>b?{w:g.width,m:m1,t,a:0,b:g.width,c:0,d:g.height}:{w:g.width,m:m1,t,a:a-g.left,b:b-g.left,c:c-g.top,d:d-g.top})}const z=KJ.get(e);return{left:g.left+z.a,right:g.left+z.b,top:g.top+z.c,bottom:g.top+z.d,width:g.width&&z.b-z.a}};
const oc=document.getElementById('obi_'),ob=oc?.getContext('2d');let obw=0,koma=0;
/* 四つの窓 */
const md=document.getElementById('mado'),mx=md.getContext('2d');let mb=0,mw=0,mh=0;const madoN=()=>{const g=md.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);mw=Math.max(4,Math.round(g.width*k));mh=Math.max(4,Math.round(g.height*k));if(md.width!==mw||md.height!==mh){md.width=mw;md.height=mh;mb=-4}};
const ari=(w,h,b)=>{const k=Math.max(w/b,h);return[(w-b*k)/2,(h-k)/2,b*k,k]};
const set=(m,n)=>{gl.uniform2i(u.M,m,n)};
window.KESHIKI={kaeru(m,x,y){const i=N.indexOf(m);if(i===m1)return;m0=m1;const an=ar>.02&&am===i&&Math.hypot(x-ax,y-ay)<ar*H*1.2;r0=an?ar:0;p0=an?1:0;ar=0;m1=i;q1=null;ox=x??W/2;oy=y??H*.8;kt=performance.now();ugo=1},hakaru(){madoN()},/* 広がりが、そこへ届くまでの残り（ミリ秒） */itsu(x,y){let z=2.6;const f=E[bb]?.z;if(f&&A_){const i=cl(Math.floor((x-A_[0])/A_[2]*48),0,47),j=cl(Math.floor((y-A_[1])/A_[3]*48),0,47);z=1/(.075+.925*f[j*48+i]/255)}const L=Math.max(0,Math.hypot(x-ox,y-oy)/H+z*.045-r0);return Math.max(0,(Math.sqrt(1.3225+6.4*L)-1.15)*312.5-(performance.now()-kt))},obi(o){obw=o;ugo=1},/* 式の項を替える。null で、もとへ */kou(a,x,y){const n=[m1,m1,m1,m1];if(!a&&!q1)return;q0=q1||n;q1=a?a.map(k=>N.indexOf(k)):n;qx_=x??W/2;qy_=y??H/2;qt=performance.now();ugo=1},get ok(){return deta}};
/* 字のない所をさがす（灯籠・鳥居・木を先に。なければ、章と章のあいだ） */let ak=null,at_=0;const TJ=[...document.querySelectorAll('.sho h2,.sho .hd p,.towa p,.uta p>span,.uta .shiki,.kora li,.den,.ryaku,.kai,.hito figure,.tsugi,.chii,.sasoi button,.m,.soko p')],KA=SP?[[.80,.45],[.492,.455],[.22,.42]]:[[.093,.335],[.806,.335],[.03,.30],[.17,.40],[.88,.42],[.492,.47]];
const aita=A=>{const t=performance.now();if(ak&&t-at_<140)return ak.r;at_=t;const L=[];for(const e of TJ){let g=e.getBoundingClientRect();if(g.bottom<-40||g.top>H+40||!g.width)continue;if(!e.matches('.m,.kora li,.hito figure'))g=jika(e);L.push(g)}L.push({left:0,right:W,top:-99,bottom:SP?20:70});if(SP)L.push({left:0,right:W,top:H-64,bottom:H});else L.push({left:W-96,right:W,top:H*.2,bottom:H*.8});
 const hiro=(x,y)=>{let d=1e9;for(const g of L){d=Math.min(d,Math.hypot(Math.max(g.left-x,x-g.right,0),Math.max(g.top-y,y-g.bottom,0)))}return d},mn=SP?58:H*.10;let r=null;const pr=ak?.p;if(pr){const d=hiro(pr[0],pr[1]);if(d>mn*.8)r=[...pr,d]}
 if(!r)for(const k of KA){const x=A[0]+k[0]*A[2],y=A[1]+k[1]*A[3];if(x<0||x>W||y<0||y>H)continue;const d=hiro(x,y);if(d>mn){r=[x,y,d];break}}
 if(!r){let b=mn;for(let j=1;j<10;j++)for(let i=1;i<(SP?6:12);i++){const x=W*i/(SP?6:12),y=H*j/10,d=hiro(x,y);if(d>b){b=d;r=[x,y,d]}}}
 ak={p:r&&[r[0],r[1]],r:r&&[r[0],r[1],Math.min(SP?.17:.24,Math.max(.09,r[2]/H*.95))]};return ak.r};
const wa=n=>{requestAnimationFrame(wa);if(!u){if(KP&&!gl.getProgramParameter(p,KP.COMPLETION_STATUS_KHR))return;if(!tsuku())return}if(document.hidden){mt=0;return}if(!E.hare)return;const dt=mt?Math.min(60,n-mt):16;mt=n;
 const yh=scrollY/H,ds=Math.max(1,R.scrollHeight-H),yu=cl(scrollY/ds);const e=1-Math.exp(-dt/1000*6),tU=ss(.10,m1===3?.55:.80,yh)*(1-.0*yu),tX=1,ba=m1===0?window.BA||'hare':yu>.45?'yuu':'hare';if(!E[ba])yomu(ba).catch(()=>{});else if(ba!==bb){if(X>.5||!E[bb])ba0=E[bb]?bb:ba;bb=ba;X=ba0===bb||still?1:0;if(ba0===bb||still)ba0=bb;ugo=1}for(const q of window.TSUGI||[])if(m1===0&&!YO[q])yomu(q).catch(()=>{});const pU=U,pX=X;U+=(tU-U)*(still?1:e*1.6);X+=(tX-X)*(still?1:1-Math.exp(-dt/(m1===0?260:900)));if(X>.995)X=1;vz+=((.05*ss(0,1,yh)+.14*yu)*(still?0:1)-vz)*e;if(!still){qx+=(px-qx)*.05;qy+=(py-qy)*.05}
 const ra=(n-kt)/1000,rr=still?9:r0+ra*ra*1.6+ra*1.15;if(rr>2.6||still)m0=m1;const kawari=m0!==m1;let pk=kawari?p0*Math.exp(-ra*6.5):0;const ar_=ar;ar=0;if(!kawari&&yh>.5)for(const q of ANA){const g=q.getBoundingClientRect(),y=g.top+g.height/2;if(!g.width||y<-H*.1||y>H*1.1)continue;ax=g.left+g.width/2;ay=y;ar=g.width/2/H*(still?1:.25+.75*ss(.02,.30,Math.min(y/H,1.04-y/H)));am=N.indexOf(q.parentElement.dataset.m);pk=1}if(still&&Math.abs(ar-ar_)>1e-4||still&&ar&&scrollY!==sy0)ugo=1;sy0=scrollY;
 if(still&&!ugo&&mb>=0&&Math.abs(pU-U)<.002&&Math.abs(pX-X)<.002)return;ugo=0;
 /* 読み物の段の景色はゆっくり動くので、二回に一回だけ描く（送りと動画に力をまわす） */if(m0===m1&&U>.97&&mb>=0&&!still&&!ar&&n-qt>1500&&(++koma&1)&&gw_===window.MITE)return;gw_=window.MITE;
 if(kaete){kaete=0;nao()}/* 大きさを替えると画が消えるので、描く直前に */const h=E.hare,y=E[bb]||h,h0=E[ba0]||y,zz=t=>{const k=h.b/t.b;return k<1?[k,1]:[1,1/k]},hame=(a,b)=>{gl.uniform4f(u.Z,...zz(a),...zz(b));[a.c,a.d,b.c,b.d,tF].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)})};hame(h,h);/* 窓は、いつも同じ参道 */
 const Tm=still?31:n/1000%3600+20;gl.uniform1f(u.T,Tm);gl.uniform1f(u.X,X);gl.disable(gl.SCISSOR_TEST);
 /* 視線 */const A=ari(W,H,h.b);{/* 鳥居が題の上に出るよう、すこし寄って、画を上へ */const z=SP?1.13:1.10;A[0]=W/2-(W/2-A[0])*z;A[2]*=z;A[3]*=z;A[1]=Math.min(0,Math.max(H-A[3],H*.33-A[3]*.475));}{const m=yh>.45?window.MITE:null,g=m?.getBoundingClientRect();let x,y,ra_,w_;if(g&&g.width){x=g.left+g.width/2;y=g.top+g.height/2;ra_=Math.min(.56,Math.max(g.width,g.height)/H*.54);w_=.76}else if(n-mt_<3500&&!still){x=(px+.5)*W;y=(py+.5)*H;ra_=.20;w_=0}else{if(n>gt&&!still){gi=(gi+1)%MI.length;gt=n+TOME[gi]}const q=MI[Math.max(0,gi)];x=A[0]+q[0]*A[2];y=A[1]+q[1]*A[3];ra_=SP?.15:.20;w_=0}if(m1===0&&yh>.45&&!g){const a=aita(A);if(a){[x,y,ra_]=a;w_=.92}}const k=still||!deta?1:1-Math.exp(-dt/(g?90:60));gx+=(x-gx)*k;gy+=(y-gy)*k;gr+=(ra_-gr)*k;gw+=(w_-gw)*k;gl.uniform4f(u.G,gx,gy,gr,gw)}
 /* 窓を一つ描き、写してから、大きな画を描く */
 if(mw)do{const k=4,i=((mb%k)+k)%k,ta=mh>mw,w1=ta?mw:Math.round(mw/4),h1=ta?Math.round(mh/4):mh,x0=ta?0:i*w1,yy=ta?i*h1:0;if(mb<0||!still){const a=ari(w1,h1,h.b),z=SP?1.0:1.45;const A=[w1/2-(w1/2-a[0])*z,h1/2-(h1/2-a[1])*z,a[2]*z,a[3]*z];A[1]=h1*.42-A[3]*.47;gl.viewport(0,0,w1,h1);gl.uniform2f(u.V,w1/ (md.width/md.offsetWidth||1),h1/(md.width/md.offsetWidth||1));const q=md.width/md.offsetWidth||1;gl.uniform1f(u.r,q);gl.uniform4f(u.A,A[0]/q,A[1]/q,A[2]/q,A[3]/q);gl.uniform3f(u.K,0,0,0);gl.uniform1f(u.U,0);gl.uniform1f(u.P,0);gl.uniform1f(u.tiny,1);gl.uniform4fv(u.J,J0);gl.uniform4f(u.O,0,0,0,9);set(i,i);gl.drawArrays(gl.TRIANGLES,0,3);mx.drawImage(c,0,c.height-h1,w1,h1,x0,yy,w1,h1);if(++mb===0)R.classList.add('mado_')}else break}while(mb<0);
 hame(h0,y);J.fill(0);{let i=0;const oku_=q=>{if(i>7)return;let g=q.getBoundingClientRect();if(!g.width||g.bottom<-60||g.top>H+60)return;if(q.closest('.sho'))g=jika(q);if(!g.width)return;J.set([g.left,g.top,g.right,g.bottom],i++*4)};if(U<.98)JB.slice(0,4).forEach(oku_);else if(m1<3&&!SP&&DR)oku_(DR);if(m1<3)for(const[s,L]of TXT){const g=s.getBoundingClientRect();if(g.bottom>-60&&g.top<H+60)L.forEach(oku_)}if(U<.98)JB.slice(4).forEach(oku_)}if(pk&&am===0&&!kawari)gl.uniform4f(u.G,ax,ay,.5,0);gl.uniform1f(u.P,pk);
 gl.viewport(0,0,c.width,c.height);gl.uniform2f(u.V,W,H);gl.uniform1f(u.r,r);A_=A;{if(q1&&(kawari||!deta))qt=n;/* 景色の準備や切りかえのあいだに押された項は、済んでから広がる */const t=(n-qt)/1000,rq=still?9:t*t*1.6+t*1.15;if(q1&&rq>2.6&&q1.every(v=>v===m1))q1=null;gl.uniform4f(u.OQ,qx_,qy_,q1&&!kawari?1:0,rq);if(q1){gl.uniform4i(u.Q,...q1);gl.uniform4i(u.QO,...q0)}}gl.uniform4f(u.A,...A);gl.uniform3f(u.K,-qx*.020,-qy*.010,vz);gl.uniform1f(u.U,U);gl.uniform1f(u.tiny,0);gl.uniform4fv(u.J,J);if(ar){gl.uniform4f(u.O,ax,ay,0,ar);set(m1,am)}else{gl.uniform4f(u.O,ox,oy,0,rr);set(kawari?m0:m1,m1)}gl.drawArrays(gl.TRIANGLES,0,3);
 if(ob&&obw){const q=Math.round(84*r);if(oc.width!==c.width||oc.height!==q){oc.width=c.width;oc.height=q}ob.drawImage(c,0,0,c.width,q,0,0,c.width,q)}
 if(!deta){deta=1;R.classList.add('deta');madoN()}
 if(n>4000&&!still){oso=oso*.95+dt*.05;/* おそければ細かさを落とす。落としても速くならなければ（画面の側が 30 枚に決めている時など）、元の細かさへ戻してやめる */if(n-haya>1500&&n-kt>2600){if(mae_){if(oso>mae_*.88){hi=hi0;yame=n+20000}mae_=0;haya=n;kaete=1}else if(oso>21&&hi>.55&&n>yame){mae_=oso;hi0=hi;hi*=.8;haya=n;kaete=1}}}};const J0=new Float32Array(32);
c.addEventListener('webglcontextlost',e=>{e.preventDefault();c.remove();R.classList.add('hira')});
yomu('hare').then(()=>setTimeout(()=>yomu('yuu').catch(()=>{}),2600)).catch(()=>nashi());requestAnimationFrame(wa)})();
