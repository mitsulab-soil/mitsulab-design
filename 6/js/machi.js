/* © mitsulab. 溶け合う街：写実の画と奥行きの画を、一枚の景色に起こす。見え方は、足もとから奥へ、光がにじむように替わる。粒は、こびっとの体だけに使う。 */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D uC,uD,uM;uniform vec2 uS,uGr;uniform vec4 uF;/* PH, 地平のy, 地平(0..1), 縦横比 */uniform vec3 uK;/* 目の場所 */
uniform float uT,uDp;uniform vec4 uTx[6];uniform float uTs[6];/* 読む字の場所と強さ */uniform float uTy[6];/* 字の後ろを暗くする強さ */uniform float uKa;/* かわいた地面 */uniform float uWi,uWb,uIs,uHk;/* 場所の替わり（前の景色, つぎの景色）, 一色へ, 白い紙のような明るさへ */uniform float uBk,uOb;/* 面のぼけ, 上の帯の高さ */uniform sampler2D uHa,uKo,uMe;/* 同じ構図の、蜂・声の画と、影・木の面 */uniform vec3 uSo;/* 届いているか */uniform vec3 uFu;/* 声を出した所と、たった秒 */uniform float uHi;/* 空の明るい向き */uniform vec4 uIt[9],uKg[9];/* 影を落としている木 x と強さ、影の点と木の根もと */uniform float uRm;uniform float uVa,uVb,uWv;/* いまの見え方, つぎの見え方（0 写実 1 蜂 2 こだま 3 数）, 波の進み（0より下＝波なし） */
uniform sampler2D uS1,uS2;uniform vec4 uOr;uniform vec2 uIro;/* 焼き紙（その子の世界）と、触れた所 x,y,使うか、重ね方 */vec3 kami(float m,vec2 u,float l){return m<5.5?textureLod(uS1,u,l).rgb:textureLod(uS2,u,l).rgb;}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h3(vec2 p){return vec3(h1(p+3.1),h1(p+17.7),h1(p+41.3));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float zz(float r){return 1./max(r*r*1.35,.021);}
vec3 wo(vec2 u,float z){return vec3((u.x-.5)*uF.w*z,(u.y-uF.z)*z,z)-uK;}
vec2 sc(vec3 p){return vec2(uS.x*.5+p.x/p.z*uF.x,uF.y+p.y/p.z*uF.x);}
/* 字のまわりは静かに：0＝字の上 */
float shizu(vec2 s){float m=0.,y=(ns(s*.035)-.5)*46.;for(int i=0;i<6;i++){if(uTs[i]<.01)break;vec4 b=uTx[i];vec2 d=max(b.xy-s,s-b.zw);m=max(m,uTs[i]*(1.-smoothstep(0.,130.,length(max(d,0.))+y)));}return 1.-m;}
float gY=-1.;float yom(vec2 s){if(gY>=0.)return gY;float m=0.;for(int i=0;i<6;i++){if(uTs[i]<.01)break;vec4 b=uTx[i];vec2 d=max(b.xy-s,s-b.zw);float x=length(max(d,0.));m=max(m,uTy[i]*(1.-smoothstep(-20.,mix(210.,mix(uS.x*.24,210.,step(uS.x,840.)),max(uIs,uKa*.6)),x)));}gY=m;return m;}
vec3 hachi(vec3 c,float dr,vec2 u){float so=smoothstep(.30,.14,dr)*(1.-smoothstep(uF.z-.02,uF.z+.05,u.y));so*=smoothstep(.34,.50,dot(c,vec3(.3,.6,.1)));vec3 l=pow(c,vec3(2.));float uv=mix(l.b*.10,max(l.b,l.r*.5)*1.35+.03,so);vec3 k=vec3(l.g*1.22,l.b*1.16,uv*1.08);{vec3 v=textureLod(uC,vec2(.5,.62),7.).rgb;v*=v;vec3 a=vec3(v.g*1.22,v.b*1.16,v.b*.108);float n=dot(a,vec3(.36,.38,.26));k*=mix(vec3(1.),clamp(n/max(a,vec3(.002)),.4,5.),vec3(.62,.50,.70)*(1.-so));}k=sqrt(k);float Y=dot(k,vec3(.4,.4,.2));return max(mix(vec3(Y),k,mix(1.45,1.,so)),0.)*mix(1.02,1.04,so);}
/* 奥行きを 0（足もと）..1（空）に */
float dn(float z){return clamp(log(z*1.35)*.2413,0.,1.);}
/* 波の届く順：足もとの道から奥へ。物の中では、根もとから梢へのぼる。空はさいご */
float nami(vec2 u,vec4 e){float z=zz(e.r),d=dn(z),t=max((1.-uF.z)-(u.y-uF.z)*z,0.),so=smoothstep(.80,.97,d);
 float f=d*.74+min(t*.052,.34)*(1.-so)*(1.-.9*step(.3,e.g))+so*(.20+.26*clamp((uF.z-u.y)/uF.z,0.,1.))+(ns(u*vec2(uF.w,1.)*9.)-.5)*.05;
 if(uS.x<=840.)f=mix(f,(1.-sc(wo(u,z)).y/uS.y)*1.12,.55);return f;}
float mae_(){return mix(-.02,1.50,uWv);}
/* 声の返り：面のこまかさと、ふちだけが返る。近いものは早く、遠いものは遅れて。空からは返らない */
vec3 koe(vec2 u,vec4 e,float z){vec3 W=vec3(.3,.6,.1);float a=dot(textureLod(uC,u,.4).rgb,W),b=dot(textureLod(uC,u,3.6).rgb,W),d=dn(z);
 float s=clamp(abs(a-b)*4.6,0.,1.)*.95+e.b*.30+max(a-b,0.)*1.4+.07;float T=fract(uT*.30)*1.5,q=smoothstep(T+.03,T-.05,d)*exp(min(d-T,0.)*3.4);
 s*=(1.-smoothstep(.86,.97,d))*mix(1.25,1.05,d)*(.66+.75*q)+step(.5,1.-e.g)*(1.-smoothstep(.86,.97,d))*smoothstep(.55,.8,d)*(1.-a)*.22;return mix(vec3(1.,.95,.86),vec3(1.,.80,.62),d)*(1.-exp(-s*2.1))*1.02+vec3(.036,.034,.050);}
/* 声の返り：近い物から順に明るくなり、消えきる前に次の返りが来る。触れた所へ出した声は、そこだけ強く返る */
vec3 kaeri(vec2 u,vec4 e,float z,float l){float d=dn(z);vec3 k=textureLod(uKo,u,l).rgb;if(uRm>.5)return k;float T=fract(uT*.30)*1.55-.05,p=smoothstep(T+.03,T-.05,d)*exp(min(d-T,0.)*2.5),g=(uS.x<=840.?.95:.56)+(uS.x<=840.?.70:.80)*p;
 if(uFu.z>=0.){vec2 s=(u-uFu.xy)*vec2(uF.w,1.);float r=uFu.z*.80,w=exp(-dot(s,s)*7.);g+=1.7*w*smoothstep(r+.03,r-.05,d)*exp(min(d-r,0.)*2.6);}k=k*g;k=mix(k,.46+.34*(1.-exp((.46-k)/.34)),step(.46,k));return k+vec3(.010,.010,.014);}/* 返りの明るい所も、白く飛ばさない */
/* つながり：景色を静かに落とし、影と、その影を落としている木だけが、写実のまま明るむ */
vec3 tsuna(vec2 u,vec3 c,float l){float L=dot(c,vec3(.3,.6,.1));vec3 o=c*.46+L*vec3(.080,.082,.086);if(uSo.z<.5)return o;vec3 m=textureLod(uMe,u,l).rgb;float g=0.,h=0.;for(int i=0;i<9;i++){if(uIt[i].w<=0.)continue;float x=(u.x-uIt[i].x)*uF.w;g+=uIt[i].w*exp(-x*x*uIt[i].y);vec2 K=vec2(uF.w,1.),a=uKg[i].xy*K,b=uKg[i].zw*K-a,p=u*K-a;float t=clamp(dot(p,b)/max(dot(b,b),1e-5),-.25,1.),r=mix(.075,.030,clamp(t,0.,1.));p-=b*t;h+=uIt[i].w*exp(-dot(p,p)/(r*r));}h=clamp(h,0.,1.)*step(uF.z,u.y)*(1.-m.g);
 return mix(o,c*(1.14+.30*h),max(m.g*clamp(g,0.,1.),h*mix(.80,1.,m.r)));}
float iromi(vec3 p){float a=max(p.r,max(p.g,p.b));return(a-min(p.r,min(p.g,p.b)))/max(a,.02);}
/* その子の世界の重ね方。写真の明るい・暗いは残し、受けとる所にだけ色を出す。k：0 ブン（色ごと）1 コウ 2 クン 3 碧 4 ミミ */
vec3 nuru(float m,vec2 u,float l,vec3 c){float k=m<5.5?uIro.x:uIro.y;vec3 p=kami(m,u,l);if(k<.5)return p;
 const vec3 W=vec3(.3,.59,.11);p=max(p,vec3(.01));float L=dot(c,W),P=dot(p,W),a=max(p.r,max(p.g,p.b)),ch=iromi(p),fu=abs(P-dot(kami(m,u,l+3.),W));vec3 h=p/P;
 /* コウ：声の返る面だけ、近い所は赤い土、遠い所は青。ふちは強く返る。近い地面の色の境は、ぼかす */
 if(k<1.5){vec3 q=kami(m,u,l+5.);float w=mix(smoothstep(.09,.30,ch),smoothstep(.10,.34,iromi(q))*.8,smoothstep(-.02,.08,q.r-q.b));vec3 b=mix(c,vec3(L)*vec3(.93,.98,1.07),.82)*.86;return b*mix(vec3(1.),h*1.32,w)+h*w*(fu*.8+.03*P);}
 /* クン：地面の匂いの筋だけ */
 if(k<2.5){float w=smoothstep(.045,.20,iromi(kami(m,u,l+1.)));vec3 b=mix(c,vec3(L)*vec3(1.02,1.,.96),.5),n=p/a;return b*mix(vec3(1.),n*n*sqrt(n)*1.03,w);}
 /* 碧：木と、その影が、おなじ色。日なたの幹はうすく、影と輪郭は濃く。あいだに、明るさのおなじ所をつなぐ数の線。ミミ：たどる一本だけ */
 if(k<3.5){float g=2.6+l,y=dot(textureLod(uC,u,g).rgb,W),q=y*16.,v=abs(dot(textureLod(uC,u+vec2(1./1500.,0.),g).rgb,W)*16.-q)+abs(dot(textureLod(uC,u+vec2(0.,1./900.),g).rgb,W)*16.-q),n=(1.-smoothstep(.6,1.5,abs(fract(q)-.5)/max(v,1e-3)))*smoothstep(.02,.06,v),w=smoothstep(.05,.13,ch);
  vec3 j=pow(h,vec3(2.2));j=min(j/dot(j,W),vec3(2.4));vec3 b=mix(c,vec3(L)*vec3(.98,1.,1.02),.70)*.94;return b*mix(vec3(1.),j*1.12,w*mix(.72,.34,smoothstep(.18,.35,y)))+j*w*(min(fu,.13)*1.5+.016+.047*n);}
 float w=smoothstep(.09,.30,ch);vec3 r=mix(c,vec3(L)*vec3(.98,1.,1.02),.70)*.94;r=r*mix(vec3(1.),h*1.3,w)+h*w*(fu*.6+.02);
 return r;}
/* 触れた子の足もとから、近い物が先、遠い物と空があと。境は、光がにじむように広い */
float hiro(vec2 s,float d){return smoothstep(0.,.34,mix(-.02,1.30,uWv)-(length((s-uOr.xy)*vec2(1.,1.12))/length(uS)*.60+d*.28+(ns(s/uS.y*3.6)-.5)*.07));}
vec3 mi(float m,vec2 u,vec4 e,float z,vec3 c,float l){if(m>4.5)return nuru(m,u,l*.38,c);/* 形が分かるように、字の後ろのぼけは浅く */if(m<.5)return c;
 if(m<1.5){if(uSo.x<.5)return hachi(c,e.r,u);vec3 k=textureLod(uHa,u,l).rgb;float so=uSo.z>.5?textureLod(uMe,u,l).b:0.;return k*(1.+so*uHi*(-.34+1.05*smoothstep(.30,1.,u.x)));}
 if(m<2.5)return uSo.y<.5?koe(u,e,z):kaeri(u,e,z,l);if(m<3.5)return tsuna(u,c,l);return c;}
/* 場所の替わり目：足もとから上へ、広くやわらかい境。章の境といっしょに動くので、字はいつも、その章の景色の上にある */
float tsugi(vec2 s,float e){if(uRm>.5)return e;return smoothstep(-.17,.17,s.y/uS.y-1.17+1.34*e+(ns(vec2(s.x/uS.x*2.4,e*1.5))-.5)*.10);}
/* ぬれた地面。水たまりには、同じ景色がゆれて映る */
vec3 iro(vec2 u,vec4 d,float z,float bk){
 vec3 c=textureLod(uC,u,bk).rgb;if(d.g<.02||uKa>.5)return c;
 vec2 w=vec2((u.x-.5)*uF.w*z,z);float m=ns(w*vec2(1.7,.62)+3.7)*.62+ns(w*vec2(4.6,1.5))*.38;
 float pd=smoothstep(.46,.60,m),g=clamp((u.y-uF.z)/(1.-uF.z),0.,1.);
 float a=ns(vec2(w.x*9.,z*7.-uT*.35))-.5,b=ns(vec2(w.x*5.+uT*.22,z*4.))-.5;
 vec2 rp=vec2(a,b)*mix(.006,.022,g);
 vec2 mu=vec2(u.x,g)+rp*(1.-.6*pd);
 vec3 sm=textureLod(uM,mu,2.2).rgb,sh=texture(uM,mu).rgb*.98;
 float fr=mix(.62,.34,g);
 vec3 dry=mix(c*.80,sm,.20),wet=mix(c*.42,sh*1.12,fr+.24);
 return mix(c,mix(dry,wet,pd),d.g);}
`;
const FC=`uniform vec4 uE;/* 明るさ, 影の向き, 影の強さ, 霞 */uniform vec3 uB;
vec3 shi(vec3 c,vec2 s){vec2 q=s/uS;float a=0.;int k=int(uE.y+.5);
 if(k==1)a=smoothstep(.72,.05,q.x);else if(k==2)a=smoothstep(.28,.95,q.x);else if(k==3)a=smoothstep(.38,.92,q.y);else if(k==4)a=smoothstep(.62,.08,q.y);
 else if(k==5)a=1.-smoothstep(.10,.62,length((q-.5)*vec2(1.,.9)));else if(k==6)a=1.;else if(k==7)a=max(smoothstep(.42,.86,q.y),.55*smoothstep(.4,.05,q.y));
 if(uIs>.002){vec3 W=vec3(.3,.6,.1),av=textureLod(uC,mix(vec2(.5),q,.6),8.).rgb;c=mix(c,av*mix(1.,clamp(dot(c,W)/max(dot(av,W),.03),.4,1.8),.16),uIs*.93);}
 c=mix(c,uB,uE.w);vec3 r=c*uE.x*(1.-uE.z*a)*(1.-.58*yom(s)*(1.-min(1.,uHk*2.)));return uHk<.01?r:mix(r,mix(c*uE.x,vec3(.965,.957,.94),.30+.44*yom(s)),uHk);}`;
const VM=V+`layout(location=0)in vec2 a;out vec3 va;void main(){vec4 d=textureLod(uD,a,0.);float z=zz(d.r);vec3 p=wo(a,z);vec2 s=sc(p);
 float Z=p.z;va=vec3(a,1.)*Z;gl_Position=vec4((s.x/uS.x*2.-1.)*Z,(1.-s.y/uS.y*2.)*Z,(Z*1.0007-.06),Z);if(Z<.03)gl_Position=vec4(0.,0.,-Z-1.,Z);}`;
/* うしろの、ぼけた空気 */
const KU=`vec3 kuki(vec2 s){vec2 u=vec2(.5+(s.x-uS.x*.5)/uF.x/uF.w,uF.z+(s.y-uF.y)/uF.x);u=clamp(u,vec2(.03),vec2(.97));
 vec3 g_=vec3(-1.);{float de=(s.y-uF.y)/uF.x;if(de>.001&&uKa<.5){float Z=(1.-uF.z-uK.y)/de,w=Z+uK.z;if(w<1.03){float m=2.-w,X=(s.x-uS.x*.5)/uF.x*Z+uK.x;vec2 k=vec2(.5+X/(uF.w*m),uF.z+(1.-uF.z)/m);k.x=abs(k.x);k.x=1.-abs(1.-k.x);g_=textureLod(uC,k,1.2).rgb*.62;}}}
 vec3 c=textureLod(uC,u,5.).rgb*.42+textureLod(uC,u,6.).rgb*.34+textureLod(uC,mix(u,vec2(.5,uF.z),.35),6.).rgb*.24;c*=.87;if(g_.x>=0.)c=g_;{float x=uWv<0.?0.:uOr.w>.5?hiro(s,u.y<uF.z?1.:.4):smoothstep(.1,.9,uWv+(u.y-.5)*.3);float r=u.y<uF.z?.05:.5;vec3 h_=uSo.x>.5?textureLod(uHa,u,4.).rgb:hachi(c,r,u);vec3 A=uVa>4.5?nuru(uVa,u,4.,c):uVa<.5||uVa>3.5?c:uVa<1.5?h_:uVa<2.5?vec3(.02,.02,.026):c*.5,B=uVb>4.5?nuru(uVb,u,4.,c):uVb<.5||uVb>3.5?c:uVb<1.5?h_:uVb<2.5?vec3(.02,.02,.026):c*.5;c=mix(A,B,x);}return shi(c,s);}
`;
const FM=V+FC+KU+`uniform float uPz;in vec3 va;out vec4 o;void main(){if(uPz>.5){o=vec4(0.);return;}vec2 v=va.xy/va.z;/* 画は、紙の上のまっすぐな目盛りで読む（奥行きの段で、ふちがぎざつかない） */vec2 s=vec2(gl_FragCoord.x,uS.y*uDp-gl_FragCoord.y)/uDp;vec4 e=textureLod(uD,v,0.);float z=zz(e.r);
 float al=1.,w=0.;if(uWi>-1.){al=1.-tsugi(s,uWi);w=4.*al*(1.-al);}else if(uWb>-1.){float t=tsugi(s,uWb);w=4.*t*(1.-t);}if(uRm>.5)w=0.;
 float t=0.;if(uWv>=0.)t=uRm>.5?uWv:uOr.w>.5?hiro(s,dn(zz(textureLod(uD,v,4.5).r))):smoothstep(-.02,.20,mae_()-nami(v,textureLod(uD,v,4.)));float q=uRm>.5?0.:4.*t*(1.-t);
 float bk=uBk+1.6*yom(s)*(1.-e.g)+3.2*w+1.1*q;vec3 c=iro(v,e,z,bk),co=t<.001?mi(uVa,v,e,z,c,bk):t>.999?mi(uVb,v,e,z,c,bk):mix(mi(uVa,v,e,z,c,bk),mi(uVb,v,e,z,c,bk),t);
 co=co*(1.+.10*q+.10*w)+vec3(1.,.86,.68)*.045*q;vec3 r=shi(co,s);o=vec4(r,al);}`;
const VQ=`#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;v=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FB=V+FC+KU+`uniform float uAl;in vec2 v;out vec4 o;void main(){vec2 s=vec2(v.x,1.-v.y)*uS;o=vec4(kuki(s)+(h1(s+uT)-.5)/200.,1.)*uAl;}`;
const VK=V+FC+`layout(location=0)in vec3 a;layout(location=1)in vec4 c;uniform vec4 uBo[30],uZ,uY;out vec4 c0;out vec3 no;
const vec3 Q[6]=vec3[6](vec3(0,0,1),vec3(1,0,1),vec3(1,1,1),vec3(0,0,1),vec3(1,1,1),vec3(0,1,1));
void main(){int f=gl_VertexID/6,b=int(c.a+.5)*3;vec3 p=Q[gl_VertexID%6],n=vec3(0,0,1);if(f==1){p=vec3(1.-p.x,p.y,1.-p.z);n=-n;}else if(f==2){p=vec3(p.z,p.y,1.-p.x);n=vec3(1,0,0);}else if(f==3){p=vec3(1.-p.z,p.y,p.x);n=vec3(-1,0,0);}else if(f==4){p=vec3(p.x,p.z,1.-p.y);n=vec3(0,1,0);}else if(f==5){p=vec3(p.x,1.-p.z,p.y);n=vec3(0,-1,0);}
 float h=uY.w;
 vec4 q=vec4(a+p,1.);vec3 w=vec3(dot(uBo[b],q),dot(uBo[b+1],q),dot(uBo[b+2],q)),m=vec3(dot(uBo[b].xyz,n),dot(uBo[b+1].xyz,n),dot(uBo[b+2].xyz,n));
 w=vec3(w.x*uY.x+w.z*uY.y,w.y,w.z*uY.x-w.x*uY.y);m=vec3(m.x*uY.x+m.z*uY.y,m.y,m.z*uY.x-m.x*uY.y);float gy=1.-uF.z;float yy=w.y*uZ.w+uZ.y;if(uY.z>.5)yy=-yy;vec3 P=vec3(uZ.x+w.x*uZ.w,gy-yy,uZ.z-w.z*uZ.w)-uK;vec2 s=sc(P);if(uY.z>.5)s.x+=(ns(vec2(s.y*.12,uT*.8))-.5)*5.;
 float al=uY.z>.5?.30*(1.-smoothstep(0.,22.,w.y))*shizu(s):1.;al*=1.-h;c0=vec4(c.rgb/255.,al);no=m;gl_Position=vec4((s.x/uS.x*2.-1.)*P.z,(1.-s.y/uS.y*2.)*P.z,(P.z*1.0007-.06),P.z);}`;
const FK=`#version 300 es
precision highp float;in vec4 c0;in vec3 no;out vec4 o;void main(){vec3 N=normalize(no);float l=max(dot(N,normalize(vec3(-.5,.62,.60))),0.);vec3 L=vec3(1.10,.94,.80)*l*.86+vec3(.36,.38,.48)*(.62+.38*N.y);o=vec4(c0.rgb*L*1.12*c0.a,c0.a);}`;
const VG=V+FC+`uniform vec4 uZ;out vec2 v;void main(){vec2 p=vec2[6](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1))[gl_VertexID];v=p;vec3 P=vec3(uZ.x+p.x*uZ.w,uZ.y,uZ.z+p.y*uZ.w*.8)-uK;P.z=max(P.z,.05);vec2 s=sc(P);gl_Position=vec4(s.x/uS.x*2.-1.,1.-s.y/uS.y*2.,0.,1.);}`;
const FG=`#version 300 es
precision highp float;in vec2 v;uniform float uA;out vec4 o;void main(){float a=1.-smoothstep(.1,1.,length(v));a*=a*uA;o=vec4(vec3(.05,.05,.09)*a,a);}`;
/* 朝と昼の景色は、同じ向きの夕方の奥行きの紙を使う */const OKU={kawagoeasa:'kawagoe',umiasa:'umi',asahi:'sando',omiyaasa:'omiya',shibuyaasa:'shibuya',kiri:'sando'};
export class Machi{
 constructor(cv){this.cv=cv;const gl=this.gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw 0;
  this.pl={};this.t=0;this.wi=new Map;const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return[x,s]};
  const pr=(v,f)=>{const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,v),b=sh(gl.FRAGMENT_SHADER,f);gl.attachShader(p,a[0]);gl.attachShader(p,b[0]);gl.linkProgram(p);return{p,a,b}};
  this.q={k:pr(VK,FK),g:pr(VG,FG),m:pr(VM,FM),b:pr(VQ,FB)};
  const nul=gl.createVertexArray();this.nul=nul;gl.bindTexture(gl.TEXTURE_2D,this.kuro=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  this.tx=new Float32Array(24);this.ts=new Float32Array(6);this.ty=new Float32Array(6);this.dp=1;this.sitsu=1}
 owari(){const gl=this.gl;for(const k in this.q){const q=this.q[k];if(!gl.getProgramParameter(q.p,gl.LINK_STATUS)){throw new Error(k+': '+gl.getShaderInfoLog(q.a[0])+gl.getShaderInfoLog(q.b[0])+gl.getProgramInfoLog(q.p))}
   q.u={};const n=gl.getProgramParameter(q.p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const u=gl.getActiveUniform(q.p,i).name;q.u[u]=gl.getUniformLocation(q.p,u)}gl.useProgram(q.p);if(q.u.uC)gl.uniform1i(q.u.uC,0);if(q.u.uD)gl.uniform1i(q.u.uD,1);if(q.u.uM)gl.uniform1i(q.u.uM,2);['uHa','uKo','uMe','uS1','uS2'].forEach((n,i)=>q.u[n]&&gl.uniform1i(q.u[n],3+i))}}
 tex(im,o={}){const gl=this.gl,t=o.t||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  if(!o.t){if(o.mip)gl.generateMipmap(gl.TEXTURE_2D);const f=o.near?gl.NEAREST:gl.LINEAR;for(const[a,v]of[[gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,v)}return t}
 async yomu(n,sp,HO){const k=n+(sp?'_sp':'_pc');if(this.pl[n])return this.pl[n].machi;const q=this.pl[n]={ok:0,HO,ka:OKU[n]?1:0},ko=(OKU[n]||n)+(sp?'_sp':'_pc');
  q.machi=(async()=>{const g=async e=>createImageBitmap(await(await fetch(`img/${e?ko:k}${e}.webp`)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
   const nm=n==='hito';if(nm)q.ka=1;const[c,d,m]=await Promise.all([g(''),g('_oku'),nm?createImageBitmap(new ImageData(1,1)):g('_mizu')]);const ma=()=>new Promise(r=>document.hidden?setTimeout(r):requestAnimationFrame(()=>setTimeout(r)));/* 一こまに一つずつ送る */q.as=c.width/c.height;q.c=this.tex(c,{mip:1});await ma();q.d=this.tex(d,{mip:1});await ma();q.m=this.tex(m,{mip:1});await ma();
   const f=Math.max(1,this.kizami/4.2);let nx,ny;if(q.as>1){nx=Math.round(480/f/2)*2;ny=Math.round(nx/q.as)}else{ny=Math.round(400/f/2)*2;nx=Math.round(ny*q.as)}q.gr=[nx,ny];q.me=this.ami(nx,ny);[c,d,m].forEach(x=>x.close());q.ok=1;q.t0=performance.now()})();return q.machi}
 async yomuSo(n,sp){const q=this.pl[n],k=n+(sp?'_sp_':'_pc_');if(!q||q.so)return;q.so={};for(const s of['hachi','men','koe']){const b=await createImageBitmap(await(await fetch(`img/${k}${s}.webp`)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));if(this.pl[n]!==q)return b.close();q.so[s]=this.tex(b,{mip:1});b.close()}q.ito=await(await fetch(`img/${k}ito.json`)).json()}
 hanasu(n){const q=this.pl[n],gl=this.gl;if(q?.ok){for(const k of['c','d','m'])gl.deleteTexture(q[k]);for(const k in q.so||{})gl.deleteTexture(q.so[k]);delete this.pl[n]}}
 ami(nx,ny){const gl=this.gl,k=nx+'x'+ny;this.am=this.am||{};if(this.am[k])return this.am[k];const v=new Float32Array((nx+1)*(ny+1)*2),I=new Uint32Array(nx*ny*6);let a=0,b=0;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[a++]=i/nx;v[a++]=j/ny}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=j*(nx+1)+i;I[b++]=p;I[b++]=p+1;I[b++]=p+nx+1;I[b++]=p+1;I[b++]=p+nx+2;I[b++]=p+nx+1}
  const o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.bindVertexArray(null);return this.am[k]={o,n:I.length}}
 oki(W,H,dp){this.W=W;this.H=H;this.dp=dp;const w=Math.round(W*dp),h=Math.round(H*dp);if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}}
 waku(q,o){const{W,H}=this,as=q.as,PH=Math.max(H,W/as)*(o.zm||1.05);let hy=(o.hy??q.HO)*H;hy=Math.min(hy,q.HO*PH);hy=Math.max(hy,H-(1-q.HO)*PH);return[PH,hy,q.HO,as]}
 soroe(k,q,F,o){const gl=this.gl,p=this.q[k],u=p.u,{W,H}=this;gl.useProgram(p.p);const f=(n,...v)=>u[n]&&gl['uniform'+v.length+'f'](u[n],...v);
  f('uS',W,H);f('uGr',...q.gr);f('uF',...F);f('uK',o.x||0,o.y||0,o.c||0);f('uT',this.t);f('uDp',this.dp);f('uE',o.e??1,o.s||0,o.sa??.6,o.ha||0);f('uB',...(o.b||[.5,.42,.42]));f('uVa',o.va||0);f('uVb',o.vb||0);f('uWv',o.wv??-1);f('uWi',o.wi??-9);f('uWb',o.wb??-9);f('uIs',o.is||0);f('uHk',o.hk||0);f('uRm',RM?1:0);f('uHi',o.hi||0);f('uFu',...(this.fu||[0,0,-1]));if(u['uIt[0]'])gl.uniform4fv(u['uIt[0]'],this.it||(this.it=new Float32Array(36)));if(u['uKg[0]'])gl.uniform4fv(u['uKg[0]'],this.kg||(this.kg=new Float32Array(36)));if(u.uSo){const s=q.so||{};f('uSo',s.hachi?1:0,s.koe?1:0,s.men?1:0);[s.hachi,s.koe,s.men].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE3+i);gl.bindTexture(gl.TEXTURE_2D,t||this.kuro)})}f('uKa',q.ka||0);f('uOr',...(o.or||[0,0,0,0]));f('uIro',...(this.iro||[0,0]));if(u.uS1||u.uS2)for(let i=0;i<2;i++){gl.activeTexture(gl.TEXTURE6+i);gl.bindTexture(gl.TEXTURE_2D,this.kami?.[i]||this.kuro)}f('uBk',o.bk||0);f('uOb',this.ob||80);if(u['uTy[0]'])gl.uniform1fv(u['uTy[0]'],this.ty);if(u['uTx[0]']){gl.uniform4fv(u['uTx[0]'],this.tx);gl.uniform1fv(u['uTs[0]'],this.ts)}
  if(q.c){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,q.m);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,q.d);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,q.c)}return p}
 hajime(){this.ta=[];const gl=this.gl;gl.viewport(0,0,this.cv.width,this.cv.height);gl.clearColor(.13,.13,.16,1);gl.disable(gl.BLEND);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
 /* 景色を一枚。ushiro＝うしろの空気も描く */
 keshiki(n,o,ushiro){const q=this.pl[n],gl=this.gl;if(!q?.ok)return 0;const F=this.waku(q,o);
  if(ushiro>.004){gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(this.nul);const p=this.soroe('b',q,F,o);gl.uniform1f(p.u.uAl,ushiro);if(ushiro<1){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.BLEND)}
  gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
  const me=()=>gl.drawElements(gl.TRIANGLES,q.me.n,gl.UNSIGNED_INT,0),p=this.soroe('m',q,F,o);gl.bindVertexArray(q.me.o);
  if(o.wi>-1){/* 前の景色を、足もとから溶かす：先に奥行きだけを置き、いちばん手前の面だけを、うすく重ねる */gl.uniform1f(p.u.uPz,1);gl.colorMask(false,false,false,false);me();gl.colorMask(true,true,true,true);gl.uniform1f(p.u.uPz,0);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);me();gl.disable(gl.BLEND);gl.depthFunc(gl.LESS)}
  else{gl.uniform1f(p.u.uPz,0);me()}return F}
 /* 画の中の場所が、画面のどこに写るか */
 utsuru(n,o,u,v,z){const q=this.pl[n];const F=this.waku(q,o);return[this.W/2+((u-.5)*F[3]*z-(o.x||0))/(z-(o.c||0))*F[0],F[1]+((v-F[2])*z-(o.y||0))/(z-(o.c||0))*F[0]]}
 /* こびっと：同じ粒でできた十六人 */
 async kobi(){let b=await(await fetch('js/kobi.bin?v=1')).arrayBuffer();const h=new Uint8Array(b,0,2);if(h[0]===31&&h[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const[a,n]=new Uint32Array(b,0,2),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,a))),gl=this.gl;const M=new Int16Array(b.slice(8+a+n)),bu=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bu);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(b,8+a,n),gl.STATIC_DRAW);
  for(const h of H){h.M=M.subarray(h.m,h.m+h.b*240);h.v=gl.createVertexArray();gl.bindVertexArray(h.v);gl.bindBuffer(gl.ARRAY_BUFFER,bu);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.BYTE,false,8,h.o*8);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,false,8,h.o*8+4);gl.vertexAttribDivisor(0,1);gl.vertexAttribDivisor(1,1)}gl.bindVertexArray(null);this.KB=Object.fromEntries(H.map(h=>[h.k,h]));this.hana()}
 /* 花を一輪。同じ粒で。hana＝人の目の色、hanau＝蜂の目に移した色（花びらの先は紫外を返し、中心は返さない） */
 hana(){const gl=this.gl;for(const[k,sa,mo,na,ku]of[['hana',[252,206,64],[246,184,40],[176,98,30],[86,128,66]],['hanau',[222,176,250],[206,150,240],[70,44,30],[120,116,70]]]){const V=[],p=(x,y,z,c)=>V.push([x,y,z,...c]);
  for(let y=0;y<11;y++)p(y<5?0:0,y,-1,ku);for(const[x,y]of[[1,3],[2,4],[3,4],[-1,5],[-2,6],[-3,6],[2,3],[-2,5]])p(x,y,-1,ku);
  for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const r=Math.hypot(x,y),a=Math.atan2(y,x),b=Math.abs(((a/(Math.PI/4)+.5)%1+1)%1-.5)*2;if(r<2.3)p(x,y+15,1,na);else if(r<3.4)p(x,y+15,0,k==='hana'?mo:na.map(v=>v*1.5));else if(r<6.3&&b<1.05-(r-3.4)*.17)p(x,y+15,0,(x+y)&1?sa:mo)}
  const B=new ArrayBuffer(V.length*8),i8=new Int8Array(B),u8=new Uint8Array(B);V.forEach((v,i)=>{i8[i*8]=v[0];i8[i*8+1]=v[1];i8[i*8+2]=v[2];u8[i*8+4]=v[3];u8[i*8+5]=v[4];u8[i*8+6]=v[5];u8[i*8+7]=0});
  const M=new Int16Array(240);for(let f=0;f<20;f++)M[f*12]=M[f*12+5]=M[f*12+10]=16000;const h={k,b:1,n:V.length,M,v:gl.createVertexArray()};gl.bindVertexArray(h.v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,B,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.BYTE,false,8,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,false,8,4);gl.vertexAttribDivisor(0,1);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);this.KB[k]=h}}
 /* L＝[{k,x,z,yaw,te:手をふる 0/1,y,h:うすさ}] */
 kobito(n,o,L){const q=this.pl[n],gl=this.gl;if(!q?.ok||!this.KB)return;const F=this.waku(q,o),u=.004*(1-q.HO)/.475,mv=(k,f0,f1,t)=>{const h=this.KB[k],A=new Float32Array(h.b*12),a=f0*h.b*12,b=f1*h.b*12;for(let i=0;i<A.length;i++)A[i]=(h.M[a+i]*(1-t)+h.M[b+i]*t)/(i%4===3?500:16000);return A};
  gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const p=this.q.k,U=p.u;
  const G=this.soroe('g',q,F,o);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(this.nul);for(const b of L){gl.uniform4f(G.u.uZ,b.x,1-q.HO,b.z,u*(b.k==='kame'||b.k==='kaeru'?15:13)*(1-.4*Math.min(1,(b.y||0)/.05)));gl.uniform1f(G.u.uA,.62*(1-(b.h||0)));gl.drawArrays(gl.TRIANGLES,0,6)}gl.enable(gl.DEPTH_TEST);
  this.soroe('k',q,F,o);this.ta=[];for(const b of L){const z=b.z-(o.c||0),s=F[0]/z;if(z>.12&&!(b.h>.4))this.ta.push({k:b.k,x:this.W/2+(b.x-(o.x||0))*s,y:F[1]+(1-F[2]-(b.y||0)-(o.y||0))*s,w:9*u*s,h:28*u*s})}
  for(const f of q.ka?[0]:[1,0]){for(const b of L){const h=this.KB[b.k];if(b.z-(o.c||0)<.12||b.h>.997)continue;let t=this.t+b.k.length*.37+b.x*3;const fly=b.k==='hachi'||b.k==='koumori'||b.k==='chou',T=fly?(b.k==='hachi'?.066:.4833):2;let A;if(b.te){t=(t%.526)/.526*12;A=mv(b.k,8+(t|0),8+((t|0)+1)%12,t%1)}else{t=(t%T)/T*8;A=mv(b.k,t|0,((t|0)+1)%8,t%1)}
   gl.uniform4fv(U['uBo[0]'],A);gl.uniform4f(U.uZ,b.x,(b.y||0)+(fly?.02+.006*Math.sin(this.t*2+b.x*9):0),b.z,u);gl.uniform4f(U.uY,Math.cos(b.yaw||0),Math.sin(b.yaw||0),f,b.h||0);gl.bindVertexArray(h.v);const ka=()=>gl.drawArraysInstanced(gl.TRIANGLES,0,36,h.n);if(b.h>.003&&!f){gl.colorMask(false,false,false,false);ka();gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);ka();gl.depthFunc(gl.LESS)}else ka()}if(f)gl.clear(gl.DEPTH_BUFFER_BIT)}gl.disable(gl.BLEND);gl.bindVertexArray(null)}
}
export{RM};
