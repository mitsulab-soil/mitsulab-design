/* © mitsulab. 溶け合う街：写実の画と奥行きの画を一枚の景色に起こし、近づいた所から細かな立方の粒にほどく。
   画のます目と粒は一対一。遠くのますは一つずつ粒になって浮き、近くて大きく見えるますは、面のまま、ごく細かな粒にすれて消える。 */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D uC,uD,uM;uniform vec2 uS,uGr;uniform vec4 uF;/* PH, 地平のy, 地平(0..1), 縦横比 */uniform vec3 uK;/* 目の場所 */
uniform vec4 uH;/* 近さ N, 全体 G, 残す粒 K, 波 */uniform vec4 uP;/* 指 x,y,r,強さ */uniform float uT,uDp;uniform vec4 uTx[6];uniform float uTs[6];/* 読む字の場所と強さ */uniform float uOt;/* 音 */uniform float uTy[6];/* 字の後ろを暗くする強さ */uniform float uKa;/* かわいた地面 */uniform float uWi,uIs;/* 境の広がり, 一色へ */uniform float uBk,uOb;/* 面のぼけ, 上の帯の高さ */uniform sampler2D uN;uniform float uVa,uVb,uWv;/* いまの見え方, つぎの見え方（0 写実 1 蜂 2 こだま 3 数）, 波の進み（0より下＝波なし） */
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h3(vec2 p){return vec3(h1(p+3.1),h1(p+17.7),h1(p+41.3));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float zz(float r){return 1./max(r*r*1.35,.021);}
vec3 wo(vec2 u,float z){return vec3((u.x-.5)*uF.w*z,(u.y-uF.z)*z,z)-uK;}
vec2 sc(vec3 p){return vec2(uS.x*.5+p.x/p.z*uF.x,uF.y+p.y/p.z*uF.x);}
/* 字のまわりは静かに：0＝字の上 */
float shizu(vec2 s){float m=0.,y=(ns(s*.035)-.5)*46.;for(int i=0;i<6;i++){if(uTs[i]<.01)break;vec4 b=uTx[i];vec2 d=max(b.xy-s,s-b.zw);m=max(m,uTs[i]*(1.-smoothstep(0.,130.,length(max(d,0.))+y)));}return 1.-m;}
float gY=-1.;float yom(vec2 s){if(gY>=0.)return gY;float m=0.;for(int i=0;i<6;i++){if(uTs[i]<.01)break;vec4 b=uTx[i];vec2 d=max(b.xy-s,s-b.zw);float x=length(max(d,0.));m=max(m,uTy[i]*(1.-smoothstep(-20.,mix(210.,mix(uS.x*.24,210.,step(uS.x,840.)),max(uIs,uKa*.6)),x)));}gY=m;return m;}
/* 章の境：次の景色が、道の奥からひらく。境の細い帯だけが粒になる */
float wf(vec2 s){vec2 d=(s-vec2(uS.x*.5,uS.y*.54))/(uS*.5);return length(d)+(ns(s*.011+3.)-.5)*.20+(ns(s*.045)-.5)*.06;}
/* 画の一ますが、画面で何px か */
float ceru(float z){return uF.x/uGr.y*min(z/max(z-uK.z,.10),12.);}
vec3 hachi(vec3 c,float dr,vec2 u){float so=smoothstep(.30,.14,dr)*(1.-smoothstep(uF.z-.02,uF.z+.05,u.y));so*=smoothstep(.34,.50,dot(c,vec3(.3,.6,.1)));vec3 l=pow(c,vec3(2.));float uv=mix(l.b*.10,max(l.b,l.r*.5)*1.35+.03,so);vec3 k=vec3(l.g*1.22,l.b*1.16,uv*1.08);{vec3 v=textureLod(uC,vec2(.5,.62),7.).rgb;v*=v;vec3 a=vec3(v.g*1.22,v.b*1.16,v.b*.108);float n=dot(a,vec3(.36,.38,.26));k*=mix(vec3(1.),clamp(n/max(a,vec3(.002)),.4,5.),vec3(.62,.50,.70)*(1.-so));}k=sqrt(k);float Y=dot(k,vec3(.4,.4,.2));return max(mix(vec3(Y),k,mix(1.45,1.,so)),0.)*mix(1.02,1.04,so);}
/* 奥行きを 0（足もと）..1（空）に */
float dn(float z){return clamp(log(z*1.35)*.2413,0.,1.);}
/* 波の届く順：足もとの道から奥へ。物の中では、根もとから梢へのぼる。空はさいご */
float nami(vec2 u,vec4 e){float z=zz(e.r),d=dn(z),t=max((1.-uF.z)-(u.y-uF.z)*z,0.),so=smoothstep(.80,.97,d);
 float f=d*.74+min(t*.052,.34)*(1.-so)*(1.-.9*step(.3,e.g))+so*(.20+.26*clamp((uF.z-u.y)/uF.z,0.,1.))+(ns(u*vec2(uF.w,1.)*9.)-.5)*.05;
 if(uS.x<=840.)f=mix(f,(1.-sc(wo(u,z)).y/uS.y)*1.12,.55);return f;}
float mae_(){return mix(-.10,1.30,uWv);}
/* 声の返り：面のこまかさと、ふちだけが返る。近いものは早く、遠いものは遅れて。空からは返らない */
vec3 koe(vec2 u,vec4 e,float z){vec3 W=vec3(.3,.6,.1);float a=dot(textureLod(uC,u,.4).rgb,W),b=dot(textureLod(uC,u,3.6).rgb,W),d=dn(z);
 float s=clamp(abs(a-b)*4.6,0.,1.)*.95+e.b*.30+max(a-b,0.)*1.4+.07;float T=fract(uT*.30)*1.5,q=smoothstep(T+.03,T-.05,d)*exp(min(d-T,0.)*3.4);
 s*=(1.-smoothstep(.86,.97,d))*mix(1.25,1.05,d)*(.66+.75*q)+step(.5,1.-e.g)*(1.-smoothstep(.86,.97,d))*smoothstep(.55,.8,d)*(1.-a)*.22;return mix(vec3(1.,.95,.86),vec3(1.,.80,.62),d)*(1.-exp(-s*2.1))*1.02+vec3(.036,.034,.050);}
/* 数：明るさを 00 から 99 で。輪郭は、うすく残す */
vec3 kazu(vec2 u,vec4 e){bool p=uS.x<=840.;vec2 G=floor(uF.x*vec2(uF.w,1.)/(p?vec2(15.,10.5):vec2(18.,12.5))),c=floor(u*G),f=u*G-c;vec3 W=vec3(.3,.6,.1),k=textureLod(uC,(c+.5)/G,3.4).rgb,o=textureLod(uC,u,.3).rgb;float L=dot(k,W),C=smoothstep(.10,.80,L),n=floor(clamp(L*1.12,0.,.999)*100.);
 float g=textureLod(uN,(vec2(mod(n,10.),floor(n*.1+.001))+mix(vec2(.03),vec2(.97),f))*.1,max(log2(64.*G.x/(uF.x*uF.w*uDp)),0.)).r;
 return o*(.68+.10*C)+k*g*(.34+.62*C);}
vec3 mi(float m,vec2 u,vec4 e,float z,vec3 c){if(m<.5)return c;if(m<1.5)return hachi(c,e.r,u);if(m<2.5)return koe(u,e,z);return kazu(u,e);}
/* 音の輪が、地をわたる */
float oto(vec3 p){if(uOt<.01)return 0.;vec2 a=p.xz-vec2(-.55,1.9),b=p.xz-vec2(.75,2.7);float A=length(a),B=length(b),x=fract((uT*1.05-A)/1.5),y=fract((uT*1.05-B)/1.9+.37);
 return uOt*max(smoothstep(0.,.10,x)*(1.-smoothstep(.10,.42,x))*exp(-A*.34),smoothstep(0.,.08,y)*(1.-smoothstep(.08,.34,y))*exp(-B*.42)*.8);}
/* ほどけ具合 0..1 */
float hod(vec2 c,vec3 p,float ed,vec4 r,out float hn){
 float Z=p.z,z0=Z+uK.z,h=0.;vec2 s=sc(p);float si=shizu(s);
 float n=Z+(r.x-.5)*uH.x*.75*si+(ns(c*.045)-.5)*uH.x*.9;hn=smoothstep(uH.x,uH.x*.42,n)*step(.001,uH.x);
 float o=mix(r.y,clamp(1.-1./(1.+Z*.35),0.,1.),.45)*.75;h=max(h,smoothstep(o,o+.3,uH.y*1.08));
 hn=max(hn,ed*smoothstep(.10,.75,uK.z/max(Z,.2))*.8*si);
 float d=length(s-uP.xy)/uP.z;float q=uP.w*(1.-smoothstep(.12,1.,d));h=max(h,smoothstep(r.y*.62,r.y*.62+.4,q*1.02)*.62*si);
 float wa=abs(fract(uT*.045)*46.-3.-Z);h=max(h,uH.w*(1.-smoothstep(0.,1.1+Z*.12,wa))*smoothstep(.30,1.,r.x)*.17*si);h=max(h,oto(p)*.55*step(.22,r.z)*si);
 if(uWi>-1.)h=max(h,1.-smoothstep(0.,.12,wf(s)-uWi+(r.y-.5)*.06));
 float w=smoothstep(4.6,7.5,ceru(z0));hn=max(hn,h*w);return h*(1.-w);}
/* ぬれた地面。水たまりには、同じ景色が粒の並びで映る */
vec3 iro(vec2 u,vec4 d,float z,float bk){
 vec3 c=textureLod(uC,u,bk).rgb;if(d.g>.02&&bk<2.){float g_=smoothstep(3.,11.,ceru(z));if(g_>.01){vec2 q=vec2((u.x-.5)*uF.w*z,z);c*=1.+g_*d.g*((ns(q*46.)-.5)*.34+(ns(q*140.)-.5)*.34+(ns(q*390.)-.5)*.30);}}if(d.g<.02||uKa>.5)return c;
 vec2 w=vec2((u.x-.5)*uF.w*z,z);float m=ns(w*vec2(1.7,.62)+3.7)*.62+ns(w*vec2(4.6,1.5))*.38;
 float pd=smoothstep(.46,.60,m),g=clamp((u.y-uF.z)/(1.-uF.z),0.,1.);
 float a=ns(vec2(w.x*9.,z*7.-uT*.35))-.5,b=ns(vec2(w.x*5.+uT*.22,z*4.))-.5;
 vec2 rp=vec2(a,b)*mix(.006,.022,g);
 vec2 mu=vec2(u.x,g)+rp*(1.-.6*pd);
 vec2 cel=uGr*vec2(1.,1.-uF.z);vec2 q=(floor(mu*cel)+.5)/cel,f=abs(fract(mu*cel)-.5);
 float bit=mix(.5,1.-smoothstep(.30,.46,max(f.x,f.y)),(1.-smoothstep(3.6,6.,ceru(z)))*(1.-smoothstep(.5,2.,bk))),fl=.86+.28*h1(floor(q*cel)+floor(uT*.6+h1(floor(q*cel))*4.));
 vec3 sm=textureLod(uM,mu,2.2).rgb,sh=mix(texture(uM,mu).rgb,texture(uM,q).rgb*fl*(.76+.40*bit),.8);
 float fr=mix(.62,.34,g);
 vec3 dry=mix(c*.80,sm,.20),wet=mix(c*.42,sh*1.12,fr+.24);
 return mix(c,mix(dry,wet,pd),d.g);}
`;
const FC=`uniform vec4 uE;/* 明るさ, 影の向き, 影の強さ, 霞 */uniform vec3 uB;
vec3 shi(vec3 c,vec2 s){vec2 q=s/uS;float a=0.;int k=int(uE.y+.5);
 if(k==1)a=smoothstep(.72,.05,q.x);else if(k==2)a=smoothstep(.28,.95,q.x);else if(k==3)a=smoothstep(.38,.92,q.y);else if(k==4)a=smoothstep(.62,.08,q.y);
 else if(k==5)a=1.-smoothstep(.10,.62,length((q-.5)*vec2(1.,.9)));else if(k==6)a=1.;else if(k==7)a=max(smoothstep(.42,.86,q.y),.55*smoothstep(.4,.05,q.y));
 if(uIs>.002){vec3 W=vec3(.3,.6,.1),av=textureLod(uC,mix(vec2(.5),q,.6),8.).rgb;c=mix(c,av*mix(1.,clamp(dot(c,W)/max(dot(av,W),.03),.4,1.8),.16),uIs*.93);}
 c=mix(c,uB,uE.w);return c*uE.x*(1.-uE.z*a)*(1.-.58*yom(s));}`;
const FI=`/* 意味を持つ所：鳥居と灯籠だけがそのまま明るく、灯籠に灯りがともる。ほかは静かに沈む。uMb＝画の中の場所 uMt＝0 鳥居 1 灯りの紙 2 笠 3 柱 */
uniform float uIm;uniform vec4 uMb[18];uniform float uMt[18];
vec3 imi(vec3 o,vec2 u,vec2 s){float n=0.,yy=yom(s);vec3 W=vec3(.3,.6,.1),c=textureLod(uC,u,0.).rgb;float L=dot(c,W),m=0.,p=0.,h=0.;
 for(int i=0;i<18;i++){vec4 b=uMb[i];if(b.z<=0.)break;float t=uMt[i];vec2 d=max(b.xy-u,u-b.zw)*vec2(uF.w,1.);float x=max(d.x,d.y),k=1.-smoothstep(-.0008,.0012,x);
  if(t<.5)n=max(n,k*max(smoothstep(1.37,1.43,c.r/max(c.g,.02))*smoothstep(.60,.50,L),smoothstep(.34,.26,L)));else if(t<1.5){m=max(m,k);p=max(p,k*smoothstep(.42,.62,L));h+=exp(-length(max(d,0.))*(9.+.12/(b.w-b.y)))*min(1.,(b.w-b.y)*14.);}else if(t<2.5)m=max(m,k*smoothstep(.30,.20,L));else m=max(m,k);}
 vec3 q=mix(vec3(dot(o,W)),o,.45)*.27+vec3(1.,.55,.24)*L*h*.34;q=mix(q,max(o,c*.62)*1.12,m);q=mix(q,c*vec3(1.16,.68,.54)*(1.-.30*yy),n);q=mix(q,vec3(1.,.80,.50)*(.55+.62*L)*(1.-.42*yy),p);return mix(o,q,uIm);}
`;
const VM=V+`layout(location=0)in vec2 a;out vec2 v;void main(){vec4 d=textureLod(uD,a,0.);float z=zz(d.r);vec3 p=wo(a,z);v=a;vec2 s=sc(p);
 float Z=p.z;gl_Position=vec4((s.x/uS.x*2.-1.)*Z,(1.-s.y/uS.y*2.)*Z,(Z*1.0007-.06),Z);if(Z<.03)gl_Position=vec4(0.,0.,-Z-1.,Z);}`;
const FM=V+FC+FI+`in vec2 v;out vec4 o;void main(){vec2 s=vec2(gl_FragCoord.x,uS.y*uDp-gl_FragCoord.y)/uDp;if(uWi>-1.&&wf(s)<uWi)discard;vec2 c=floor(v*uGr),u=(c+.5)/uGr;vec4 d=textureLod(uD,u,0.);float z=zz(d.r);vec4 r=vec4(h3(c),h1(c+71.));
 float hn;float h=hod(c,wo(u,z),d.b,r,hn);if(h>.02)discard;/* 引きのばされた所は、細かな粒にすれて消える */vec2 jx=dFdx(v)*uGr,jy=dFdy(v)*uGr;float J=abs(jx.x*jy.y-jx.y*jy.x),ex=uF.x*uDp/uGr.y*z/max(z-uK.z,.12);if(d.g<.5)hn=max(hn,1.-smoothstep(.16,.62,J*ex*ex));
 float cp=ceru(z),k=exp2(floor(log2(max(cp*uDp/1.7,1.))));if(hn>.01&&hn>h1(floor(v*uGr*k)+3.)*.97+.015)discard;
 vec4 e=texture(uD,v);float ze=zz(e.r),bk=max(uBk,hn*3.4)+1.6*yom(s)*(1.-e.g);
 vec3 co=iro(v,e,ze,bk);
 if(uWv<0.)co=mi(uVa,v,e,ze,co);else{/* 境の細い帯だけが、こまかなビットになって、裏返る */
  vec2 g=uGr*exp2(floor(log2(max(cp/3.,1.)))),q=floor(v*g),f=abs(fract(v*g)-.5);vec2 cu=(q+.5)/g;vec4 ec=textureLod(uD,cu,0.);
  float t=(mae_()-nami(cu,ec))/.085+(h1(q+5.)-.5)*.9;if(t<=0.)co=mi(uVa,v,e,ze,co);else if(t>=1.)co=mi(uVb,v,e,ze,co);
  else{float zc=zz(ec.r);vec3 kc=textureLod(uC,cu,1.5).rgb,A=mi(uVa,cu,ec,zc,kc),B=mi(uVb,cu,ec,zc,kc);float w=sin(t*3.1416);
   vec3 ku=t<.5?A:B;ku*=1.+.42*w*(t<.5?-.5:1.);ku+=vec3(1.,.86,.68)*.10*w*w;co=mix(mix(A,B,t)*.42,ku,step(max(f.x,f.y),.5-.17*w));}}
 vec3 oc=shi(co,s);
 if(uIm>.002)oc=imi(oc,v,s);o=vec4(oc,1.);}`;
const VP=V+FC+FI+`uniform float uNx;flat out vec3 c0;flat out mat3 R;flat out vec2 q;
void main(){float i=float(gl_VertexID);vec2 c=vec2(mod(i,uGr.x),floor(i/uGr.x)),u=(c+.5)/uGr;vec4 d=textureLod(uD,u,0.);float z=zz(d.r);vec3 p=wo(u,z);vec4 r=vec4(h3(c),h1(c+71.));
 float hn;float h=hod(c,p,d.b,r,hn);gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=1.;if(p.z<.12)return;float ko=0.;if(h<=.02){if(hn<.06||r.w>.42)return;ko=1.;h=hn;}
 float e=h*h*(3.-2.*h),t=uT*.25;vec3 w=vec3(ns(c*.021+vec2(t*.4,0.))-.5,ns(c*.019+vec2(7.,t*.3))-.56,ns(c*.023+vec2(0.,t*.35+9.))-.5);
 vec3 D=(w*1.5+(r.xyz-.5)*.42)*vec3(1.,.85,1.2);float ot=oto(p);p+=D*e*min(p.z,7.)*.42*(1.-.85*step(.03,ot)*step(uH.y,.3));p.y-=ot*(.05+.16*r.x*r.x)*step(.02,h);
 float k=step(r.w,uH.z),s=(1.-.10*smoothstep(0.,.06,h)-.24*smoothstep(.10,.40,h))*mix(1.-smoothstep(.55,.98,h),mix(1.,.52,smoothstep(.4,1.,h)),k);
 float px=uF.x/uGr.y*min(z/max(z-uK.z,.12),5.)*s;{vec2 g_=sc(p);px*=mix(1.,shizu(g_),smoothstep(.02,.12,h));}if(ko>.5)px=min(px*.5,1.5+2.2*r.x)*smoothstep(.06,.30,hn)*(1.-smoothstep(.70,1.,hn));if(px<.25)return;
 vec3 an=(r.xyz-.5)*6.*e+uT*(r.zxy-.5)*.55*e;vec3 S=sin(an),C=cos(an);
 R=mat3(C.y*C.z,C.y*S.z,-S.y,S.x*S.y*C.z-C.x*S.z,S.x*S.y*S.z+C.x*C.z,S.x*C.y,C.x*S.y*C.z+S.x*S.z,C.x*S.y*S.z-S.x*C.z,C.x*C.y);
 vec2 g=sc(p);vec3 cq=iro(u,vec4(d.r,d.g*(1.-e),d.b,1.),z,0.);cq=mi(uWv>=0.&&nami(u,d)<mae_()?uVb:uVa,u,d,z,cq);c0=shi(cq,g)*(1.+.12*e)*mix(1.,1.75,smoothstep(.6,1.,uH.y)); if(uIm>.002)c0=imi(c0,u,g);q=vec2(px*uDp,e);
 gl_Position=vec4(g.x/uS.x*2.-1.,1.-g.y/uS.y*2.,1.0007-.06/p.z,1.);gl_PointSize=min(px*uDp*mix(1.,1.74,step(.05,e)),120.);}`;
const CUBE=`vec3 cube(vec2 g,mat3 R,vec3 c,float e){/* 粒ひとつを、光を受ける小さな立方として描く */
 float H=e<.05?.5:.5/1.74;vec3 o=vec3(g.x-.5,.5-g.y,1.)*R,d=vec3(0.,0.,-1.)*R;vec3 iv=1./(abs(d)+1e-5)*sign(d+1e-6),a=(-H*sign(iv)-o)*iv,b=(H*sign(iv)-o)*iv;float n=max(max(a.x,a.y),a.z),f=min(min(b.x,b.y),b.z);if(n>f)discard;
 vec3 N=n==a.x?vec3(-sign(d.x),0,0):n==a.y?vec3(0,-sign(d.y),0):vec3(0,0,-sign(d.z));N=R*N;
 float l=max(dot(N,normalize(vec3(-.45,.55,.70))),0.);vec3 L=vec3(1.12,1.0,.90)*l*.86+vec3(.40,.44,.52)*(.6+.4*N.y);return c*mix(vec3(1.),L*1.12,smoothstep(.02,.25,e));}`;
const FP=`#version 300 es
precision highp float;flat in vec3 c0;flat in mat3 R;flat in vec2 q;out vec4 o;${CUBE}
void main(){if(q.x<2.2){o=vec4(c0,1.);return;}o=vec4(cube(gl_PointCoord,R,c0,q.y),1.);}`;
const VQ=`#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;v=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
/* うしろの、ぼけた空気 */
const FB=V+FC+`uniform float uIm;uniform float uAl;in vec2 v;out vec4 o;void main(){vec2 s=vec2(v.x,1.-v.y)*uS;if(uWi>-1.&&wf(s)<uWi+.03)discard;vec2 u=vec2(.5+(s.x-uS.x*.5)/uF.x/uF.w,uF.z+(s.y-uF.y)/uF.x);u=clamp(u,vec2(.03),vec2(.97));
 vec3 g_=vec3(-1.);{float de=(s.y-uF.y)/uF.x;if(de>.001&&uKa<.5){float Z=(1.-uF.z-uK.y)/de,w=Z+uK.z;if(w<1.03){float m=2.-w,X=(s.x-uS.x*.5)/uF.x*Z+uK.x;vec2 k=vec2(.5+X/(uF.w*m),uF.z+(1.-uF.z)/m);k.x=abs(k.x);k.x=1.-abs(1.-k.x);vec2 q=vec2(X,w);g_=textureLod(uC,k,.8).rgb*.62*(1.+(ns(q*46.)-.5)*.30+(ns(q*140.)-.5)*.34+(ns(q*390.)-.5)*.34);}}}
 vec3 c=textureLod(uC,u,5.).rgb*.42+textureLod(uC,u,6.).rgb*.34+textureLod(uC,mix(u,vec2(.5,uF.z),.35),6.).rgb*.24;c*=.86+.02*h1(s);if(g_.x>=0.)c=g_;{float x=uWv<0.?0.:smoothstep(.1,.9,uWv+(u.y-.5)*.3);float r=u.y<uF.z?.05:.5;vec3 A=uVa<.5?c:uVa<1.5?hachi(c,r,u):uVa<2.5?vec3(.03,.029,.045):c*.4,B=uVb<.5?c:uVb<1.5?hachi(c,r,u):uVb<2.5?vec3(.03,.029,.045):c*.4;c=mix(A,B,x);}o=vec4(shi(c,s)*(1.-.73*uIm)+(h1(s+uT)-.5)/200.,1.)*uAl;}`;
/* 窓：動画を粒から組む。uR＝画面の四角 uO＝組み上がり 0..1 */
const WH=`float wh(vec2 c,vec4 r,vec2 gr,vec4 O){float od=mix(r.x,ns(c*.06+O.w),.6);float h=1.-smoothstep(od*.68,od*.68+.32,O.x);vec2 b=min(c,gr-1.-c);float ed=min(b.x,b.y);return max(h,(1.-smoothstep(0.,O.z,ed))*step(.38,r.y)*.55);}`;
const VR=V+WH+`uniform vec4 uR;out vec2 v;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);v=p;vec2 s=uR.xy+p*uR.zw;gl_Position=vec4(s.x/uS.x*2.-1.,1.-s.y/uS.y*2.,0.,1.);}`;
const FR=V+WH+`uniform vec4 uO,uCr;in vec2 v;out vec4 o;void main(){vec2 c=min(floor(v*uGr),uGr-1.);vec4 r=vec4(h3(c+5.),h1(c+77.));if(wh(c,r,uGr,uO)>.02)discard;o=texture(uC,uCr.xy+v*uCr.zw);float y=uS.y-gl_FragCoord.y/uDp;o.a*=smoothstep(uOb*.62,uOb*1.05,y);}`;
const VW=V+FC+WH+`uniform vec4 uR;uniform vec4 uO;/* 組み上がり, 映り込み, 隅の欠け, 時 */uniform vec4 uCr;flat out vec3 c0;flat out mat3 R;flat out vec3 q;
void main(){float i=float(gl_VertexID);vec2 c=vec2(mod(i,uGr.x),floor(i/uGr.x)),u=(c+.5)/uGr;vec4 r=vec4(h3(c+5.),h1(c+77.));
 float h=wh(c,r,uGr,uO);float fl=uO.y;if(fl<.5&&h<=.02){gl_Position=vec4(9.);gl_PointSize=1.;return;}
 vec2 s=uR.xy+u*uR.zw,g=uR.zw/uGr;float e=h*h*(3.-2.*h);vec3 w=vec3(ns(c*.03+uT*.09)-.5,ns(c*.027+7.-uT*.07)-.6,0.);
 s+=(w.xy*1.5+(r.xy-.5)*.7)*e*vec2(min(uR.z,420.))*.30;if(fl>.5){float B=uR.y+uR.w;float dy=B-s.y;s.y=B+dy*.62+3.;s.x+=(ns(vec2(s.y*.05,uT*.5))-.5)*(6.+dy*.05);}
 vec2 tu=uCr.xy+u*uCr.zw;vec4 kk=texture(uC,tu);vec3 k=kk.rgb;float a=kk.a;if(fl>.5){float t=clamp((s.y-uR.y-uR.w)/(uR.w*.42),0.,1.);a*=(1.-t)*(1.-t)*.5*step(.35,r.z);}
 a*=smoothstep(uOb*.62,uOb*1.05,s.y);float px=min(g.x,g.y)*(1.-.30*smoothstep(0.,.3,h))*(1.-smoothstep(.72,1.,h));if(fl>.5)px*=.8;
 vec3 an=(r.xyz-.5)*6.*e+uT*(r.zxy-.5)*.5*e,S=sin(an),C=cos(an);R=mat3(C.y*C.z,C.y*S.z,-S.y,S.x*S.y*C.z-C.x*S.z,S.x*S.y*S.z+C.x*C.z,S.x*C.y,C.x*S.y*C.z+S.x*S.z,C.x*S.y*S.z-S.x*C.z,C.x*C.y);
 c0=k;q=vec3(px*uDp,e,a);gl_Position=vec4(s.x/uS.x*2.-1.,1.-s.y/uS.y*2.,0.,1.);gl_PointSize=px*uDp*mix(1.08,1.74,step(.05,e));if(px<.3||a<.02)gl_Position=vec4(9.);}`;
const FW=`#version 300 es
precision highp float;flat in vec3 c0;flat in mat3 R;flat in vec3 q;out vec4 o;${CUBE}
void main(){vec3 c=q.y<.03||q.x<2.2?c0:cube(gl_PointCoord,R,c0,q.y);o=vec4(c*q.z,q.z);}`;
/* 字：参道に立つ、粒の字 */
const VJ=V+FC+`layout(location=0)in vec3 a_;uniform vec4 uJ;/* 中心x, 足もとy, ひと粒px, ほどけ */uniform vec4 uJf;flat out vec3 c0;flat out mat3 R;flat out vec3 q;
void main(){vec2 a=a_.xy,c=a;vec4 r=vec4(h3(c+9.),h1(c+31.));vec2 s=uJ.xy+a*uJ.z;float d=length(s-uP.xy)/uP.z;float o=mix(r.x,ns(c*.03),.5);
 float h=smoothstep(o*.7,o*.7+.3,uJ.w);h=max(h,smoothstep(r.y*.6,r.y*.6+.4,uP.w*(1.-smoothstep(.0,.9,d)))*.6);float e=h*h*(3.-2.*h);
 vec2 w=vec2(ns(c*.035+uT*.1)-.5,ns(c*.03+5.-uT*.08)-.62);s+=(w*1.5+(r.xy-.5)*.6)*e*22.;
 float al=mix(a_.z,step(.35,a_.z),smoothstep(.0,.12,h));if(uJf.x>.5){float dy=uJf.z-s.y;s.y=uJf.z+dy*uJf.w+2.;s.x+=(ns(vec2(s.y*.09,uT*.7))-.5)*(3.+dy*.06);dy-=uJf.z-uJ.y;al*=.50*(1.-smoothstep(0.,uJf.y*(uS.x>840.?.62:1.),dy))*step(.18,r.z)*(uJf.z>uJ.y+9.?.62:1.);}
 al*=smoothstep(uOb*.62,uOb*1.05,s.y);float px=uJ.z*mix(1.,1.+1.6*step(.55,r.w),smoothstep(0.,.35,h))*(1.-smoothstep(.70,1.,h));vec3 an=(r.xyz-.5)*6.*e+uT*(r.zxy-.5)*.5*e,S=sin(an),C=cos(an);
 R=mat3(C.y*C.z,C.y*S.z,-S.y,S.x*S.y*C.z-C.x*S.z,S.x*S.y*S.z+C.x*C.z,S.x*C.y,C.x*S.y*C.z+S.x*S.z,C.x*S.y*S.z-S.x*C.z,C.x*C.y);
 float g=clamp(-a.y*uJ.z/uJf.y,0.,1.);c0=mix(vec3(.98,.84,.74),vec3(1.,.975,.93),smoothstep(0.,.55,g))*(.95+.09*r.x);q=vec3(px*uDp,e,al);
 gl_Position=vec4(s.x/uS.x*2.-1.,1.-s.y/uS.y*2.,0.,1.);gl_PointSize=px*uDp*mix(1.06,1.74,step(.05,e));if(px<.3)gl_Position=vec4(9.);}`;
const VK=V+FC+`layout(location=0)in vec3 a;layout(location=1)in vec4 c;uniform vec4 uBo[30],uZ,uY;out vec4 c0;out vec3 no;
const vec3 Q[6]=vec3[6](vec3(0,0,1),vec3(1,0,1),vec3(1,1,1),vec3(0,0,1),vec3(1,1,1),vec3(0,1,1));
void main(){int f=gl_VertexID/6,b=int(c.a+.5)*3;vec3 p=Q[gl_VertexID%6],n=vec3(0,0,1);if(f==1){p=vec3(1.-p.x,p.y,1.-p.z);n=-n;}else if(f==2){p=vec3(p.z,p.y,1.-p.x);n=vec3(1,0,0);}else if(f==3){p=vec3(1.-p.z,p.y,p.x);n=vec3(-1,0,0);}else if(f==4){p=vec3(p.x,p.z,1.-p.y);n=vec3(0,1,0);}else if(f==5){p=vec3(p.x,1.-p.z,p.y);n=vec3(0,-1,0);}
 vec4 r=vec4(h3(a.xy*1.7+a.z*31.),h1(a.yz+a.x*7.));float o=mix(r.x,(a.y+2.)/28.,.55),h=smoothstep(o*.62,o*.62+.38,uY.w),e=h*h*(3.-2.*h);p=(p-.5)*(1.-smoothstep(.7,1.,h))+.5;
 vec4 q=vec4(a+p,1.);vec3 w=vec3(dot(uBo[b],q),dot(uBo[b+1],q),dot(uBo[b+2],q)),m=vec3(dot(uBo[b].xyz,n),dot(uBo[b+1].xyz,n),dot(uBo[b+2].xyz,n));w+=((r.xyz-.5)*30.+vec3(0,14,0))*e;
 w=vec3(w.x*uY.x+w.z*uY.y,w.y,w.z*uY.x-w.x*uY.y);m=vec3(m.x*uY.x+m.z*uY.y,m.y,m.z*uY.x-m.x*uY.y);float gy=1.-uF.z;float yy=w.y*uZ.w+uZ.y;if(uY.z>.5)yy=-yy;vec3 P=vec3(uZ.x+w.x*uZ.w,gy-yy,uZ.z-w.z*uZ.w)-uK;vec2 s=sc(P);if(uY.z>.5)s.x+=(ns(vec2(s.y*.12,uT*.8))-.5)*5.;
 float al=uY.z>.5?.30*(1.-smoothstep(0.,22.,w.y))*shizu(s):1.;c0=vec4(c.rgb/255.,al);no=m;gl_Position=vec4((s.x/uS.x*2.-1.)*P.z,(1.-s.y/uS.y*2.)*P.z,(P.z*1.0007-.06),P.z);}`;
const FK=`#version 300 es
precision highp float;in vec4 c0;in vec3 no;out vec4 o;void main(){vec3 N=normalize(no);float l=max(dot(N,normalize(vec3(-.5,.62,.60))),0.);vec3 L=vec3(1.10,.94,.80)*l*.86+vec3(.36,.38,.48)*(.62+.38*N.y);o=vec4(c0.rgb*L*1.12*c0.a,c0.a);}`;
const VG=V+FC+`uniform vec4 uZ;out vec2 v;void main(){vec2 p=vec2[6](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1))[gl_VertexID];v=p;vec3 P=vec3(uZ.x+p.x*uZ.w,uZ.y,uZ.z+p.y*uZ.w*.8)-uK;P.z=max(P.z,.05);vec2 s=sc(P);gl_Position=vec4(s.x/uS.x*2.-1.,1.-s.y/uS.y*2.,0.,1.);}`;
const FG=`#version 300 es
precision highp float;in vec2 v;uniform float uA;out vec4 o;void main(){float a=1.-smoothstep(.1,1.,length(v));a*=a*uA;o=vec4(vec3(.05,.05,.09)*a,a);}`;
/* 朝と昼の景色は、同じ向きの夕方の奥行きの紙を使う */const OKU={umiasa:'umi',asahi:'sando',omiyaasa:'omiya',shibuyaasa:'shibuya'};
export class Machi{
 constructor(cv){this.cv=cv;const gl=this.gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw 0;
  this.pl={};this.t=0;this.wi=new Map;const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return[x,s]};
  const pr=(v,f)=>{const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,v),b=sh(gl.FRAGMENT_SHADER,f);gl.attachShader(p,a[0]);gl.attachShader(p,b[0]);gl.linkProgram(p);return{p,a,b}};
  this.q={k:pr(VK,FK),g:pr(VG,FG),m:pr(VM,FM),p:pr(VP,FP),b:pr(VQ,FB),w:pr(VW,FW),r:pr(VR,FR),j:pr(VJ,FW)};
  const nul=gl.createVertexArray();this.nul=nul;gl.bindTexture(gl.TEXTURE_2D,this.kuro=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  this.P=[-999,-999,150,0];this.tx=new Float32Array(24);this.ts=new Float32Array(6);this.ty=new Float32Array(6);this.dp=1;this.sitsu=1}
 owari(){const gl=this.gl;for(const k in this.q){const q=this.q[k];if(!gl.getProgramParameter(q.p,gl.LINK_STATUS)){throw new Error(k+': '+gl.getShaderInfoLog(q.a[0])+gl.getShaderInfoLog(q.b[0])+gl.getProgramInfoLog(q.p))}
   q.u={};const n=gl.getProgramParameter(q.p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const u=gl.getActiveUniform(q.p,i).name;q.u[u]=gl.getUniformLocation(q.p,u)}gl.useProgram(q.p);if(q.u.uC)gl.uniform1i(q.u.uC,0);if(q.u.uD)gl.uniform1i(q.u.uD,1);if(q.u.uM)gl.uniform1i(q.u.uM,2);if(q.u.uN)gl.uniform1i(q.u.uN,3)}this.suji()}
 /* 00 から 99 の字の紙 */
 suji(){const gl=this.gl,c=document.createElement('canvas');c.width=640;c.height=440;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,640,440);x.fillStyle='#fff';x.font='500 40px "Helvetica Neue",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<100;i++)x.fillText(String(i).padStart(2,'0'),i%10*64+32,(i/10|0)*44+24);gl.activeTexture(gl.TEXTURE3);this.tex(c,{mip:1});gl.activeTexture(gl.TEXTURE0)}

 tex(im,o={}){const gl=this.gl,t=o.t||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  if(!o.t){if(o.mip)gl.generateMipmap(gl.TEXTURE_2D);const f=o.near?gl.NEAREST:gl.LINEAR;for(const[a,v]of[[gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,v)}return t}
 async yomu(n,sp,HO){const k=n+(sp?'_sp':'_pc');if(this.pl[n])return this.pl[n].machi;const q=this.pl[n]={ok:0,HO,ka:OKU[n]?1:0},ko=(OKU[n]||n)+(sp?'_sp':'_pc');
  q.machi=(async()=>{const g=async e=>createImageBitmap(await(await fetch(`img/${e?ko:k}${e}.webp`)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
   const[c,d,m]=await Promise.all([g(''),g('_oku'),g('_mizu')]);const ma=()=>new Promise(r=>document.hidden?setTimeout(r):requestAnimationFrame(()=>setTimeout(r)));/* 一こまに一つずつ送る */q.as=c.width/c.height;q.c=this.tex(c,{mip:1});await ma();q.d=this.tex(d);await ma();q.m=this.tex(m,{mip:1});await ma();
   const f=Math.max(1,this.kizami/4.2);let nx,ny;if(q.as>1){nx=Math.round(480/f/2)*2;ny=Math.round(nx/q.as)}else{ny=Math.round(400/f/2)*2;nx=Math.round(ny*q.as)}q.gr=[nx,ny];q.me=this.ami(nx,ny);[c,d,m].forEach(x=>x.close());q.ok=1;q.t0=performance.now()})();return q.machi}
 hanasu(n){const q=this.pl[n],gl=this.gl;if(q?.ok){for(const k of['c','d','m'])gl.deleteTexture(q[k]);delete this.pl[n]}}
 ami(nx,ny){const gl=this.gl,k=nx+'x'+ny;this.am=this.am||{};if(this.am[k])return this.am[k];const v=new Float32Array((nx+1)*(ny+1)*2),I=new Uint32Array(nx*ny*6);let a=0,b=0;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[a++]=i/nx;v[a++]=j/ny}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=j*(nx+1)+i;I[b++]=p;I[b++]=p+1;I[b++]=p+nx+1;I[b++]=p+1;I[b++]=p+nx+2;I[b++]=p+nx+1}
  const o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.bindVertexArray(null);return this.am[k]={o,n:I.length}}
 oki(W,H,dp){this.W=W;this.H=H;this.dp=dp;const w=Math.round(W*dp),h=Math.round(H*dp);if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}}
 waku(q,o){const{W,H}=this,as=q.as,PH=Math.max(H,W/as)*(o.zm||1.05);let hy=(o.hy??q.HO)*H;hy=Math.min(hy,q.HO*PH);hy=Math.max(hy,H-(1-q.HO)*PH);return[PH,hy,q.HO,as]}
 soroe(k,q,F,o){const gl=this.gl,p=this.q[k],u=p.u,{W,H}=this;gl.useProgram(p.p);const f=(n,...v)=>u[n]&&gl['uniform'+v.length+'f'](u[n],...v);
  f('uS',W,H);f('uGr',...q.gr);f('uF',...F);f('uK',o.x||0,o.y||0,o.c||0);f('uH',o.n||0,o.g||0,o.k??.02,o.w||0);f('uP',...this.P);f('uT',this.t);f('uDp',this.dp);f('uE',o.e??1,o.s||0,o.sa??.6,o.ha||0);f('uB',...(o.b||[.5,.42,.42]));f('uOt',this.oto||0);f('uVa',o.va||0);f('uVb',o.vb||0);f('uWv',o.wv??-1);f('uWi',o.wi??-9);f('uIm',o.im||0);if(o.im&&u['uMb[0]']){gl.uniform4fv(u['uMb[0]'],this.mb);gl.uniform1fv(u['uMt[0]'],this.mt)}f('uIs',o.is||0);f('uKa',q.ka||0);f('uBk',o.bk||0);f('uOb',this.ob||80);if(u['uTy[0]'])gl.uniform1fv(u['uTy[0]'],this.ty);if(u['uTx[0]']){gl.uniform4fv(u['uTx[0]'],this.tx);gl.uniform1fv(u['uTs[0]'],this.ts)}
  if(q.c){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,q.m);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,q.d);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,q.c)}return p}
 hajime(){this.ta=[];const gl=this.gl;gl.viewport(0,0,this.cv.width,this.cv.height);gl.clearColor(.13,.13,.16,1);gl.disable(gl.BLEND);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
 /* 景色を一枚。ushiro＝うしろの空気も描く */
 keshiki(n,o,ushiro){const q=this.pl[n],gl=this.gl;if(!q?.ok)return 0;const F=this.waku(q,o);
  if(ushiro>.004){gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(this.nul);const p=this.soroe('b',q,F,o);gl.uniform1f(p.u.uAl,ushiro);if(ushiro<1){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.BLEND)}
  gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
  if((o.g||0)<1.06){this.soroe('m',q,F,o);gl.bindVertexArray(q.me.o);gl.drawElements(gl.TRIANGLES,q.me.n,gl.UNSIGNED_INT,0)}
  if(o.n||o.g||this.P[3]>.01||this.oto>.01||o.w||(o.wi??-9)>-1){this.soroe('p',q,F,o);gl.bindVertexArray(this.nul);gl.drawArrays(gl.POINTS,0,q.gr[0]*q.gr[1])}return F}
 /* 動画の窓 */
 mado(el,r,o){const gl=this.gl;let w=this.wi.get(el);if(!w)this.wi.set(el,w={});const cz=el._cv;const v=el.querySelector('video'),i=cz||el.querySelector('img'),ok=v&&v.readyState>1&&!v.dataset.dame;const s=ok?v:cz?cz:i&&i.complete&&i.naturalWidth?i:0;if(!s)return;
  /* 静止画は、裏でほどいてから送る（その場でほどくと、画面が止まる） */let mz=1,sb=s;if(s===i&&!cz&&w.s!==s){if(!w.bm){if(!w.q){w.q=1;fetch(i.currentSrc||i.src).then(r=>r.blob()).then(b=>createImageBitmap(b,{colorSpaceConversion:'none'})).then(b=>w.bm=b,()=>w.bm=i)}if(!w.t)return;mz=0}else sb=w.bm}
  const now=ok?v.currentTime+1e-4:cz?el._t:-1;if(mz&&(!w.t||w.now!==now||w.s!==s)){if(!w.t||w.s!==s){if(w.t)gl.deleteTexture(w.t);w.t=this.tex(sb,{mip:!ok&&!cz});if(w.bm){w.bm.close?.();w.bm=w.q=0}}else this.tex(s,{t:w.t});w.now=now;w.s=s}
  const vw=ok?v.videoWidth:i.naturalWidth||i.width,vh=ok?v.videoHeight:i.naturalHeight||i.height,ka=r.w/r.h,va=vw/vh,op=(el.dataset.op||'50 50').split(' ').map(x=>x/100),cr=va>ka?[(1-ka/va)*op[0],0,ka/va,1]:[0,(1-va/ka)*op[1],1,va/ka];
  const ce=o.ce||(this.W<700?2.0:2.3),gr=[Math.max(8,Math.round(r.w/ce)),Math.max(8,Math.round(r.h/ce))];
  const he=o.he??5;const p=this.soroe('w',{gr},[1,0,0,1],o),u=p.u;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,w.t);gl.uniform4f(u.uR,r.x,r.y,r.w,r.h);gl.uniform4f(u.uCr,...cr);gl.bindVertexArray(this.nul);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  if(o.utsu!==0){gl.uniform4f(u.uO,o.o,1,he,o.id||0);gl.drawArrays(gl.POINTS,0,gr[0]*gr[1])}gl.uniform4f(u.uO,o.o,0,he,o.id||0);gl.drawArrays(gl.POINTS,0,gr[0]*gr[1]);
  if(o.o>.05){const p=this.soroe('r',{gr},[1,0,0,1],o),u=p.u;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,w.t);gl.uniform4f(u.uR,r.x,r.y,r.w,r.h);gl.uniform4f(u.uCr,...cr);gl.uniform4f(u.uO,o.o,0,he,o.id||0);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.BLEND)}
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
 /* L＝[{k,x,z,yaw,te:手をふる 0/1,y,h:ほどけ}] */
 kobito(n,o,L){const q=this.pl[n],gl=this.gl;if(!q?.ok||!this.KB)return;const F=this.waku(q,o),u=.004*(1-q.HO)/.475,mv=(k,f0,f1,t)=>{const h=this.KB[k],A=new Float32Array(h.b*12),a=f0*h.b*12,b=f1*h.b*12;for(let i=0;i<A.length;i++)A[i]=(h.M[a+i]*(1-t)+h.M[b+i]*t)/(i%4===3?500:16000);return A};
  gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const p=this.q.k,U=p.u;
  const G=this.soroe('g',q,F,o);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(this.nul);for(const b of L){gl.uniform4f(G.u.uZ,b.x,1-q.HO,b.z,u*(b.k==='kame'||b.k==='kaeru'?15:13)*(1-.4*Math.min(1,(b.y||0)/.05)));gl.uniform1f(G.u.uA,.62*(1-(b.h||0)));gl.drawArrays(gl.TRIANGLES,0,6)}gl.enable(gl.DEPTH_TEST);
  this.soroe('k',q,F,o);this.ta=[];for(const b of L){const z=b.z-(o.c||0),s=F[0]/z;if(z>.12&&!(b.h>.4))this.ta.push({k:b.k,x:this.W/2+(b.x-(o.x||0))*s,y:F[1]+(1-F[2]-(b.y||0)-(o.y||0))*s,w:9*u*s,h:28*u*s})}
  for(const f of q.ka?[0]:[1,0]){for(const b of L){const h=this.KB[b.k];if(b.z-(o.c||0)<.12)continue;let t=this.t+b.k.length*.37+b.x*3;const fly=b.k==='hachi'||b.k==='koumori'||b.k==='chou',T=fly?(b.k==='hachi'?.066:.4833):2;let A;if(b.te){t=(t%.526)/.526*12;A=mv(b.k,8+(t|0),8+((t|0)+1)%12,t%1)}else{t=(t%T)/T*8;A=mv(b.k,t|0,((t|0)+1)%8,t%1)}
   gl.uniform4fv(U['uBo[0]'],A);gl.uniform4f(U.uZ,b.x,(b.y||0)+(fly?.02+.006*Math.sin(this.t*2+b.x*9):0),b.z,u);gl.uniform4f(U.uY,Math.cos(b.yaw||0),Math.sin(b.yaw||0),f,b.h||0);gl.bindVertexArray(h.v);gl.drawArraysInstanced(gl.TRIANGLES,0,36,h.n)}if(f)gl.clear(gl.DEPTH_BUFFER_BIT)}gl.disable(gl.BLEND);gl.bindVertexArray(null)}
 /* 題の字を、粒の並びに読む */
 ji(txt,font,px,ce,ls){const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),S=4,fs=px*S;x.font=font.replace('PX',fs+'px');if(ls)x.letterSpacing=ls*S+'px';const L=txt.split('\n'),N=L.length-1,lh=.96*fs,w=Math.ceil(Math.max(...L.map(t=>x.measureText(t).width)))+20*S,h=Math.ceil(fs*1.4+N*lh);c.width=w;c.height=h;x.font=font.replace('PX',fs+'px');if(ls)x.letterSpacing=ls*S+'px';x.textBaseline='alphabetic';x.fillStyle='#fff';const b=Math.round(fs*1.02+N*lh);x.textAlign='center';L.forEach((t,i)=>x.fillText(t,w/2,b-(N-i)*lh));
  const d=x.getImageData(0,0,w,h).data,A=[],st=ce*S;let ue=0;for(let j=0;j*st<h;j++)for(let i=0;i*st<w;i++){let s=0;for(let k=0;k<16;k++){const X=Math.min(w-1,(i*st+st*(.125+.25*(k&3)))|0),Y=Math.min(h-1,(j*st+st*(.125+.25*(k>>2)))|0);s+=d[(Y*w+X)*4+3]}s/=4080;if(s>.06){A.push(i-w/st/2,j-b/st,s);ue=Math.max(ue,b/st-j)}}
  const gl=this.gl,o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);return this.J={o,n:A.length/3,ce,ue:ue*ce,w:w/S-20}}
 jikaku(x,y,h,k=1,my=y){const J=this.J,gl=this.gl;if(!J)return;const p=this.soroe('j',{gr:[1,1]},[1,0,0,1],{});gl.bindVertexArray(J.o);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(p.u.uJ,x,y,J.ce*k,h);for(const f of[1,0]){gl.uniform4f(p.u.uJf,f,my>y+9?J.ue*k*.62:J.ue*k,my,my>y+9?1:.9);gl.drawArrays(gl.POINTS,0,J.n)}gl.disable(gl.BLEND)}
}
export{RM};
