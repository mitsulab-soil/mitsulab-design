/* 展示室の絵を描く所（WebGL2・外の部品なし）。部屋は、焼いた光（img/hikari_*.webp）に、床の映りこみ・窓の奥ゆき・作品の影を足す */
window.EKAKI=(cv,K)=>{
const g=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return null;
const F=v=>v.toFixed(4),MAX=16;
const VC=`uniform vec4 ca;uniform vec4 sc;/* ca＝目の x y z・焦点  sc＝画面の幅・高さ・目の高さの行・横ずれ */
vec4 utsusu(vec3 p){float w=ca.z-p.z;return vec4((p.x-ca.x)*2.*ca.w/sc.x+2.*sc.w/sc.x*w,(p.y-ca.y)*2.*ca.w/sc.y+(1.-2.*sc.z/sc.y)*w,w*1.0288-.4057,w);}`;
const H=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
`;
const TON=`vec3 dasu(vec3 c,vec2 f){c*=1.62;c=c/(1.+c*.30)*1.06;c=pow(clamp(c,0.,1.),vec3(1./2.2));return c+(fract(52.9829189*fract(dot(f,vec2(.06711056,.00583715))))-.5)/255.;}`;
const sh=(t,s)=>{const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);return q};
const pr=(v,f)=>{const p=g.createProgram(),a=sh(g.VERTEX_SHADER,H+VC+v),b=sh(g.FRAGMENT_SHADER,H+f);g.attachShader(p,a);g.attachShader(p,b);g.linkProgram(p);const U={};let ok=0;
 return{use(){if(!ok){ok=1;if(!g.getProgramParameter(p,g.LINK_STATUS))console.error(g.getShaderInfoLog(a),g.getShaderInfoLog(b),g.getProgramInfoLog(p))}g.useProgram(p);return this},u(k){return k in U?U[k]:U[k]=g.getUniformLocation(p,k)},f(k,...v){g['uniform'+v.length+'f'](this.u(k),...v);return this},i(k,v){g.uniform1i(this.u(k),v);return this},v(k,n,a){g['uniform'+n+'fv'](this.u(k),a);return this},p}};
/* ---- 部屋 */
const heya=pr(`uniform vec3 O,Ua,Va;out vec3 P;void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);P=O+Ua*a.x+Va*a.y;gl_Position=utsusu(P);}`,`
uniform vec4 ca;uniform sampler2D LM,A0,A1,M0,M1,M2;uniform vec4 lt;/* W HT hB hF */uniform float dn;uniform int m,k,wi,lay,nm,mk;uniform vec3 kabe,yuka,ten;uniform vec2 xr;uniform float tsuya,T,kage_,yo;
uniform vec4 ar[2],au[2];uniform vec3 aw;/* 映りこむ作品 二つ：濃さ・濃さ・あかり */uniform vec4 ma[${MAX}];uniform vec4 mp;/* 窓：厚み・画の奥ゆき・画の幅・画の高さ */uniform vec2 mc;uniform vec4 dr[3];uniform vec4 so;uniform mat3 sm;uniform float sr;
in vec3 P;out vec4 o;
uniform float HH;uniform vec2 lz;const float ZF=${F(K.ZF)},D1=${F(K.D1)};
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return no(p)*.5+no(p*2.03+7.1)*.27+no(p*4.1+3.7)*.15+no(p*8.3)*.08;}
vec3 ld(vec2 t){vec3 a=texture(LM,t/lt.xy).rgb;return a*a*2.5;}
vec3 lk(float x,float y){return ld(vec2(clamp(x,xr.x+.07,xr.y-.07)*dn,clamp(y*dn,.6,lt.z-.6)));}
vec3 lf(float x,float z){return ld(vec2(clamp(x,xr.x+.07,xr.y-.07)*dn,lt.z+clamp(z*dn,.6,lt.w-.6)));}
vec3 lc(float x,float z){return ld(vec2(clamp(x,xr.x+.07,xr.y-.07)*dn,lt.z+lt.w+clamp(z*dn,.6,lt.w-.6)));}
vec3 lp(float z,float y){return ld(vec2(float(wi)*(floor(D1*dn+.5)+2.)+clamp(z*dn,.6,D1*dn-.6),lt.z+2.*lt.w+clamp(y*dn,.6,lt.z-.6)));}
vec3 li(vec3 c){c=pow(c,vec3(2.2));return c/(1.72-c*.516)*1.06;}
vec4 rc(vec2 q,int i,float lod){vec4 a=i==0?ar[0]:ar[1],u=i==0?au[0]:au[1];vec2 t=(q-a.xy)/(a.zw-a.xy);float e=.004+lod*.012;vec2 s=smoothstep(vec2(-e),vec2(e),t)*smoothstep(vec2(-e),vec2(e),1.-t);vec2 v=mix(u.xy,u.zw,clamp(t,0.,1.));v.y=1.-v.y;return vec4(i==0?textureLod(A0,v,lod).rgb:textureLod(A1,v,lod).rgb,s.x*s.y);}
vec3 hikaru(vec2 q){/* 天井の光る面 */float a=.9;float m0=min(a,(xr.y-xr.x)*.14);vec2 c=vec2((xr.x+xr.y)*.5,lz.x),h=vec2((xr.y-xr.x)*.5-m0,lz.y);vec2 d=h-abs(q-c);float i=smoothstep(0.,.03,min(d.x,d.y));vec2 w=abs(fract((q-c)/vec2(1.12,1.2))-.5);float r=1.-.22*max(smoothstep(.485,.497,w.x),smoothstep(.485,.497,w.y));return vec3(1.55,1.52,1.46)*i*r;}
vec3 suji(vec2 q){float i=smoothstep(.0,.02,.27-abs(q.y-.95))*step(xr.x+.1,q.x)*step(q.x,xr.y-.1);return vec3(2.6)*i;}
vec3 tenj(vec2 q){vec3 c=ten*lc(q.x,q.y);return c+(lay==1?hikaru(q)*mix(1.,.12,yo):suji(q)*mix(1.,.1,yo));}
/* 立体の影：平行な光のすじを、立体の中で追う */
float rit(vec3 p){vec3 q=sm*(p-so.xyz)/so.w;float y=q.y/1.4142;return min(min(1.-abs(y),1.-length(vec2(q.x,q.z))),sqrt(max(0.,1.-q.x*q.x))*(1.-y)*.5-abs(q.z)+.0);}
float kag(vec3 p,vec3 l,float b){vec3 c=so.xyz-p;float s=dot(c,l);if(length(c-l*s)>so.w*1.8)return 0.;float r=-1.;for(int i=0;i<28;i++){float t=s+(float(i)/27.-.5)*3.5*so.w;r=max(r,rit(p+l*t));}return smoothstep(-b,0.,r);}
vec3 kabeiro(vec3 p){vec3 c=kabe*lk(p.x,p.y);return c;}
bool katachi(vec2 q,vec4 r,out float e){vec2 d=abs(q-r.xy);if(mk==1){vec2 n=(q-r.xy)/r.zw;float l=length(n)+1e-5;e=(1.-l)*l/length(n/r.zw);return l<1.;}e=min(r.z-d.x,r.w-d.y);return e>0.;}
uniform sampler2D OK;uniform vec4 mv;/* ブンの窓の番号・濃さ、コウの窓の番号・濃さ */
float ml(vec2 q){return dot(textureLod(M2,q,1.).rgb,vec3(.33));}
vec3 hachi(vec3 c){vec3 k=pow(c,vec3(1.25));c=vec3(k.g*.52+k.b*.05,k.g*.30+k.b*.62,k.r*.18+k.g*.26+k.b*.86);c=mix(vec3(dot(c,vec3(.33))),c,1.35);return clamp(c*1.22,0.,1.);}
vec3 koum(vec2 t,vec3 z){vec2 e=vec2(.0011,.0018);float d=textureLod(OK,t,0.).r,l=ml(t),g=length(vec2(ml(t+vec2(e.x,0.))-ml(t-vec2(e.x,0.)),ml(t+vec2(0.,e.y))-ml(t-vec2(0.,e.y))))/(.22+l),li=smoothstep(.05,.32,g),p=fract(T*.16)*1.5,f=1.-d;float w=exp(-pow((p-f)*9.,2.))*step(f,p+.3)+.38*exp(-max(0.,p-f)*3.2)*step(f,p);vec3 c=vec3(1.,.93,.80)*(.12+.55*l*(.45+d)+w*(.24+.6*l)*(.40+d)*1.2+li*(.62+.40*w));return c/(1.+c*.22);}
vec3 mado(vec3 p,vec3 v,int i,vec4 r,vec3 L,float px){/* 目の線が、厚みの面にあたる所を式で出す（ふちがなめらか） */vec2 g=v.xy/-v.z,d=p.xy-r.xy,n;g+=vec2(1e-6);float s0,e;
 if(mk==1){vec2 a=g/r.zw,b=d/r.zw;float A=dot(a,a),B=dot(a,b),C=min(dot(b,b)-1.,0.);s0=(-B+sqrt(max(0.,B*B-A*C)))/A;n=-normalize((d+g*s0)/(r.zw*r.zw)+1e-6);}else{vec2 t=(sign(g)*r.zw-d)/g;s0=min(t.x,t.y);n=t.x<t.y?vec2(-sign(g.x),0):vec2(0,-sign(g.y));}
 float t=clamp(s0/mp.x,0.,1.);vec3 me=kabe*L*(.62+.33*n.y+.12*n.x)*(1.-.35*t)+vec3(.05,.05,.045)*t;katachi(p.xy+g*mp.x,r,e);
 vec2 w=p.xy+g*mp.y,c=mp.z>0.?mc:r.xy+vec2(0.,mc.y),s=mp.w==0.?vec2(1.,1.3333)*max(r.z*2.,r.w*1.5)*-mp.z:vec2(abs(mp.z),mp.w);if(mp.w==0.)c=r.xy-vec2(i==0?mc.x*s.x:0.,mc.y*s.x);vec2 u=(w-c)/s+.5;u.y=1.-u.y;u=clamp(1.-abs(1.-abs(u)),.002,.998);/* 画の外は、折り返して続ける */vec2 k=px*(1.+mp.y/ca.z)/s,dx=vec2(k.x,0.),dy=vec2(0.,k.y);int j=mk==2?0:i%3;vec3 z=j==0?textureGrad(M0,u,dx,dy).rgb:j==1?textureGrad(M1,u,dx,dy).rgb:textureGrad(M2,u,dx,dy).rgb;if(mv.y>.003&&i==int(mv.x))z=mix(z,hachi(z),mv.y);if(mv.w>.003&&i==int(mv.z))z=mix(z,koum(u,z),mv.w);return mix(me,li(z),smoothstep(-px*.8,px*.8,e));}
void main(){float px=fwidth(P.x)+1e-5;vec3 c,v=normalize(P-vec3(ca.xyz));vec2 q;
if(m==0){vec3 L=lk(P.x,P.y);float n=fb(P.xy*vec2(1.7,1.9))-.5,s=no(P.xy*vec2(150.,170.))-.5;c=kabe*L*(1.+n*.012+s*.012);
 c*=1.-.5*exp(-P.y/.012);
 if(k==1){vec3 a=normalize(vec3(.7071,.0,.7071)),b=vec3(-a.x,0.,a.z);float s1=kag(P,a,.045),s2=kag(P,b,.045);c*=(1.-.60*s1)*(1.-.60*s2);}
 if(k==10){/* 木もれ日 */vec2 w=P.xy-vec2(xr.x+so.x,so.y);w.x+=w.y*.42;float kr=${K.sp?'2.75':'4.75'};w.x=mod(w.x+kr*.5,kr)-kr*.5;vec2 b=abs(w)-vec2(1.15,1.35);float f=1.-smoothstep(-.05,.09,max(b.x,b.y));vec2 g2=abs(fract(w/vec2(.77,.9)+.5)-.5)*vec2(.77,.9);f*=smoothstep(.012,.075,min(abs(abs(w.x)-.0),9.))*smoothstep(.012,.07,abs(w.y+.3));vec2 y=w*1.55+vec2(sin(T*.33+w.y*.9)*.13,cos(T*.27+w.x*.8)*.09);float l=fb(y+vec2(T*.018,0.))*.62+fb(y*2.6+vec2(sin(T*.5)*.12,4.))*.38;float ha=smoothstep(.40,.60,l+.09*w.y/1.35);c+=kabe*f*mix(.10,1.,ha)*vec3(.62,.545,.42);}
 for(int i=0;i<nm;i++){float e;if(abs(P.x-ma[i].x)>ma[i].z+.1)continue;bool n2=katachi(P.xy,ma[i],e);if(e>-px)c=mix(c,mado(P,v,i,ma[i],L,px),smoothstep(-px*.8,px*.8,e));else c*=1.-.10*exp(e*14.);}
}else if(m==1){vec3 L=lf(P.x,P.z);vec3 n=vec3(0,1,0);float wt=k==5?1.:0.;float r=fb(P.xz*vec2(1.3,1.5))-.5;
 if(wt>0.){vec2 G=vec2(0);for(int i=0;i<5;i++){float a=float(i)*2.4+.4,fq=2.2+float(i)*1.9;vec2 d=vec2(cos(a),sin(a));G+=d*cos(dot(P.xz,d)*fq+T*(.5+.22*float(i))+sin(P.x*.7))*.0042;}
  for(int i=0;i<3;i++){float t=T-dr[i].z;if(t<0.||t>7.)continue;vec2 d=P.xz-dr[i].xy;float l=length(d)+1e-3,a=l-t*.62;G+=d/l*sin(a*17.)*exp(-a*a*5.5)*exp(-t*.55)*.085*dr[i].w;}
  n=normalize(vec3(-G.x,1.,-G.y));}
 vec3 R=reflect(v,n);if(R.z>-.02)R.z=-.02;float t=-P.z/R.z;vec3 h=P+R*t;vec3 s;float gl=wt>0.?.0:1.;
 if(h.y<HH){s=k==5?kabe*lk(h.x,h.y)*1.0:kabeiro(h);float lod=wt>0.?.6:1.8+min(t,5.)*.62;for(int i=0;i<2;i++){float w=i==0?aw.x:aw.y;if(w>0.){vec4 z=rc(h.xy,i,lod);s=mix(s,li(z.rgb),z.a*w);}}
  for(int i=0;i<nm;i++){float e;katachi(h.xy,ma[i],e);s=mix(s,vec3(.55,.56,.55),smoothstep(-.12,.10,e)*.8);}
 }else{float t2=(HH-P.y)/R.y;h=P+R*t2;s=tenj(h.xz);}
 if(abs(h.x-(xr.x+xr.y)*.5)>(xr.y-xr.x)*.5)s*=.6;
 float fr=.035+.965*pow(1.-max(0.,dot(-v,n)),5.);float w=wt>0.?clamp(fr*1.6+.55,0.,1.):clamp((fr*1.15+.05)*tsuya*2.2,0.,.9);
 vec3 al=yuka*(1.+r*(yuka.r-yuka.b>.3?.05:.20)+(no(P.xz*vec2(90.,110.))-.5)*.05);
 if(aw.z>0.){vec4 a=ar[0];vec2 cc=(a.xy+a.zw)*.5;float d2=(P.x-cc.x)*(P.x-cc.x)*.35+P.z*P.z*.55+.6;vec2 uv=mix(au[0].xy,au[0].zw,.5);uv.y=1.-uv.y;L+=li(textureLod(A0,uv,7.).rgb)*aw.z*P.z/(d2*sqrt(d2))*1.5;}
 c=al*L*(1.-w*.55*step(.5,wt))+s*w;
 c*=1.-.42*exp(-P.z/.05)*(1.-wt);c*=1.-.3*exp(-min(P.x-xr.x,xr.y-P.x)/.05)*step(P.z,D1);
 if(k==1)c*=1.-.55*kag(P,vec3(0,1,0),.05);
}else if(m==2)c=tenj(P.xz);
else if(m==3){c=kabe*lp(P.z,P.y);c*=1.+(fb(P.zy*1.8)-.5)*.03;c*=1.-.45*exp(-P.y/.012);}
else if(m==4){/* 壁の小口と、まぐさ */c=mix(kabe,ten,.5)*lp(D1,P.y)*.8;}
else c=kabe*lc(P.x,clamp(P.z,0.,ZF))*.5;
if(yo>0.){c=mix(c,c*vec3(.115,.10,.25)+vec3(.95,.34,.03)*${K.sp?'.11':'.16'}*kabe.r*smoothstep(.62,0.,max(0.,P.y-.05-P.z*.1)/1.25+.12*fb(P.xy*2.))*(m==0?1.:.12),yo);}
o=vec4(dasu_(c),1);}`.replace('void main(){float px',TON+'\nvec3 dasu_(vec3 c){return dasu(c,gl_FragCoord.xy);}\nvoid main(){float px'));
/* ---- 箱と玉（たくさん） */
const mono=pr(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec3 ip;layout(location=3)in vec3 is;layout(location=4)in vec4 ic;out vec3 N,V;out vec4 C;out float Y;void main(){vec3 p=ip+a*is;N=n;C=ic;V=p-vec3(ca.xyz);Y=a.y;gl_Position=utsusu(p);}`,`uniform float yo,tama;in vec3 N,V;in vec4 C;in float Y;out vec4 o;${TON}void main(){vec3 n=normalize(N),v=normalize(V);float u=n.y*.5+.5;vec3 l=mix(vec3(.30,.29,.285),vec3(1.12,1.10,1.06),u*u)+vec3(.12)*max(0.,n.z);l*=mix(1.,.28,yo);vec3 c=C.rgb*l;vec3 r=reflect(v,n);float f=.03+.5*pow(1.-max(0.,dot(-v,n)),5.);c+=f*mix(.2,1.5,smoothstep(.2,.9,r.y))*(1.-yo*.8);if(tama>0.)c+=smoothstep(.985,.995,dot(r,normalize(vec3(-.25,.85,.45))))*.5*(1.-yo*.6);c+=C.rgb*C.a*1.3;o=vec4(dasu(c,gl_FragCoord.xy),1);}`);
/* ---- 立体（丸・四角・三角） */
const ritt=pr(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;uniform mat3 sm;uniform vec4 so;out vec3 N,V;void main(){vec3 p=so.xyz+transpose(sm)*(a*vec3(1.,1.4142,1.)*so.w);N=transpose(sm)*n;V=p-vec3(ca.xyz);gl_Position=utsusu(p);}`,`uniform vec3 iro;in vec3 N,V;out vec4 o;${TON}void main(){vec3 n=normalize(N),v=normalize(V);if(dot(n,v)>0.)n=-n;float a=max(0.,dot(n,vec3(.7071,0,.7071))),b=max(0.,dot(n,vec3(-.7071,0,.7071)));vec3 c=iro*(.20+.10*n.y+.72*a+.40*b+.8*max(0.,n.y));vec3 r=reflect(v,n);c+=(.02+.4*pow(1.-max(0.,dot(-v,n)),5.))*mix(.25,1.3,smoothstep(.3,1.,r.y));o=vec4(dasu(c,gl_FragCoord.xy),1);}`);
/* ---- 影のしみ（床・壁に、かけ算で） */
const simi=pr(`layout(location=0)in vec3 ip;layout(location=1)in vec4 is;/* 横 縦 濃さ 0床1壁 */out vec2 q;out float d;void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q=a;d=is.z;vec3 p=ip+(is.w<.5?vec3(a.x*is.x,.004,a.y*is.y):vec3(a.x*is.x,a.y*is.y,.004));gl_Position=utsusu(p);}`,`in vec2 q;in float d;out vec4 o;void main(){float r=dot(q,q);float a=exp(-r*3.2)*smoothstep(1.,.6,r)*d;o=vec4(vec3(1.-a),1);}`);
/* ---- 線 */
const sen=pr(`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec4 c;layout(location=3)in float w;out vec4 C;out float e;void main(){float t=float(gl_VertexID&1),s=float(gl_VertexID>>1)*2.-1.;vec4 A=utsusu(a),B=utsusu(b);vec2 d=normalize((B.xy/B.w-A.xy/A.w)*sc.xy+1e-5),n=vec2(-d.y,d.x);vec4 p=t<.5?A:B;p.xy+=n*s*(w+1.)/sc.xy*p.w;C=c;e=s*(w+1.)*.5;C.a*=1.;gl_Position=p;}`,`in vec4 C;in float e;out vec4 o;void main(){o=vec4(C.rgb,C.a*smoothstep(1.,0.,abs(e)-.35*max(.6,abs(dFdx(e))+abs(dFdy(e)))));}`);
/* ---- 画を貼った面（板・細い帯） */
const ita=pr(`uniform vec3 O,Ua,Va;uniform vec4 uv;out vec2 t,s;out vec3 P;out float ty;void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);s=a;t=vec2(mix(uv.x,uv.z,a.x),1.-mix(uv.y,uv.w,a.y));P=O+Ua*a.x+Va*a.y;gl_Position=utsusu(P);ty=gl_Position.y/gl_Position.w;}`,`uniform sampler2D A,Z;uniform vec2 wa;in float ty;uniform int uk;uniform float hi,al,T,by,ku;uniform vec3 iro;in vec2 t,s;in vec3 P;out vec4 o;${TON}
uniform vec4 pl[4];uniform vec4 yr;/* 画の下・画の上（面の中の高さ）・弦の数・画の幅の画素 */uniform vec4 uv4;
float lu(vec2 q){return dot(textureLod(A,q,1.).rgb,vec3(.33));}float len(vec2 q,float k){vec2 e=wa*k;return length(vec2(lu(q+vec2(e.x,0.))-lu(q-vec2(e.x,0.)),lu(q+vec2(0.,e.y))-lu(q-vec2(0.,e.y))))/(.22+lu(q));}
vec4 ito(){/* 弦のすだれ：画の一列ずつが、一本の弦。はじくと、となりへ伝わる */
 float N=yr.z,w=.37,aa=fwidth(s.x)*N*.8+.02;vec3 c=vec3(0);float al_=0.;float v=clamp((s.y-yr.x)/(yr.y-yr.x),0.,1.),so=max(yr.x-s.y,s.y-yr.y);
 for(int i=-3;i<=3;i++){float n=floor(s.x*N)+float(i);if(n<0.||n>=N)continue;float cx=(n+.5)/N,d=0.;for(int j=0;j<4;j++){float dn=abs(cx-pl[j].x)*N,a=pl[j].y-dn*.014;if(a>0.&&a<6.)d+=pl[j].z*exp(-dn*.075)*exp(-a*1.25)*sin(3.14159*s.y)*cos(a*(17.+mod(n,5.)*1.1));}
  float e=abs(s.x-cx-d)*N,k=smoothstep(w+aa,w-aa,e);if(k<=0.)continue;vec3 z=textureLod(A,vec2(mix(uv4.x,uv4.z,cx),1.-mix(uv4.y,uv4.w,v)),yr.w+(so>0.?3.5:0.)).rgb;
  if(so>0.)z=z*.75*exp(-so*7.)+vec3(.30,.235,.15)*(.30+.35*exp(-so*3.));z*=1.-.30*e*e/(w*w);c=mix(c,z*1.16,k);al_=max(al_,k);}
 return vec4(c*mix(1.,.30,smoothstep(.76,.88,ty)),al_);/* 上の帯の字の後ろは暗く */}
void main(){if(uk==4){o=ito();return;}if(uk==5){o=vec4(vec3(1.-al*texture(A,t,1.).a),1.);return;}
 vec3 c;float a_=al;if(uk==9)c=pow(iro*hi,vec3(1./2.2));else{vec2 t_=t;if(uk==3){float f=1.-s.y;t_.x+=(sin(P.y*19.+T*1.5+P.x*2.1)*.0075+sin(P.y*43.-T*2.3+P.x*5.)*.0032)*(.3+f*1.6);t_.y+=sin(P.y*31.+T*1.9)*.004*f;a_*=mix(.62,.16,f);}c=texture(A,t_,uk==3?1.6:by).rgb;
 if(uk==1){/* 蜂の色（模式）：赤を外し、青と紫外の側へずらす */float r=c.r,g=c.g,b=c.b;vec3 k=pow(c,vec3(1.25));c=vec3(k.g*.52+k.b*.05,k.g*.30+k.b*.62,k.r*.18+k.g*.26+k.b*.86);c=mix(vec3(dot(c,vec3(.33))),c,1.35);c=clamp(c*1.22,0.,1.);}
 if(uk==2){/* 声のはね返り（模式）：近い物から順に、返ってくる */float d=texture(Z,t).r;vec2 e=vec2(.0022,.0036);float ed=abs(texture(Z,t+vec2(e.x,0)).r-texture(Z,t-vec2(e.x,0)).r)+abs(texture(Z,t+vec2(0,e.y)).r-texture(Z,t-vec2(0,e.y)).r);float far=1.-d,p=fract(T*.16)*1.5;float w=exp(-pow((p-far)*9.,2.))*step(far,p+.3)+.38*exp(-max(0.,p-far)*3.2)*step(far,p);float tx=dot(c,vec3(.33)),li=smoothstep(.10,.55,max(len(t,1.),len(t,2.6)*.72));/* 画の線（屋根・窓・道のふち）も足して、町の形が読めるように */c=vec3(1.,.93,.80)*(.05+.26*tx*(.45+d)+w*(.18+.42*tx)*(.40+d)*1.2+li*(.40+.34*w)+min(ed*7.,.9)*(.55+w*.6));c=c/(1.+c*.22);}
 c*=hi*mix(1.,mix(.10,1.,smoothstep(0.,.17,1.-s.y)),ku);}
 o=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,a_);}`);
/* ---- 弦 */
const gen=pr(`uniform vec4 gx;/* x z 幅 */out vec2 q;out float ty;void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);q=vec2((a.x*2.-1.)*gx.z,a.y);gl_Position=utsusu(vec3(gx.x+q.x,a.y*${F(K.R[9].h)},gx.y));ty=gl_Position.y/gl_Position.w;}`,`uniform vec4 gx,ga;uniform vec3 iro;uniform float T,ft;in vec2 q;in float ty;out vec4 o;void main(){/* ga＝ふるえの大きさ・はじいた高さ・たってからの秒・高さ */float y=q.y,t=ga.z,s=0.,e=0.;for(int n=1;n<8;n++){float f=float(n),a=ga.x*2.2*sin(f*3.14159*ga.y)/(f*f)*exp(-t*(.55+.16*f*f*.35));float m=a*sin(f*3.14159*y);s+=m*cos(t*f*ft);e+=m*m;}
 float w=fwidth(q.x)*.75+gx.w,env=sqrt(e)*1.25;float l=exp(-pow((q.x-s)/w,2.));float b=smoothstep(env+w*1.5,env*.72,abs(q.x))*env/(env+w*3.)*.42;float edge=exp(-pow((abs(q.x)-env)/(w*1.8),2.))*smoothstep(0.,w*2.,env)*.45;float i=l*.95+b+edge;float sh=.55+.45*smoothstep(0.,.5,y);o=vec4(iro*i*sh*mix(1.,.22,smoothstep(.76,.88,ty)),1);}`);
/* ---- 形 */
const vb=(a,l)=>{const v=g.createVertexArray();g.bindVertexArray(v);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.STATIC_DRAW);l();return[v,b]};
const kubo=(()=>{const o=[];for(const[n,u,v]of[[[0,0,1],[1,0,0],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]]])for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(...[0,1,2].map(i=>(n[i]+u[i]*a+v[i]*b)*.5),...n);return o})();
const tama=(()=>{const o=[],A=20,B=12,p=(i,j)=>{const a=i/A*6.28318,b=j/B*3.14159;return[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)]};for(let i=0;i<A;i++)for(let j=0;j<B;j++)for(const[x,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const q=p(i+x,j+y);o.push(...q,...q)}return o})();
const inst=(m)=>{const at=()=>{g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.FLOAT,false,24,12)};const[v]=vb(m,at),b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);[[2,3,0],[3,3,12],[4,4,24]].forEach(([i,n,o])=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,40,o);g.vertexAttribDivisor(i,1)});g.bindVertexArray(null);return{v,b,n:m.length/6,N:0,set(d,dy){g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,dy?g.DYNAMIC_DRAW:g.STATIC_DRAW);this.N=d.length/10}}};
const flat=(L,st)=>{const v=g.createVertexArray(),b=g.createBuffer();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,b);let o=0;L.forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,st*4,o);g.vertexAttribDivisor(i,1);o+=n*4});g.bindVertexArray(null);return{v,b,N:0,set(d){g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);this.N=d.length/st}}};
const rm=(()=>{const o=[],N=96,pt=(a,y)=>[Math.cos(a),y,Math.sin(a)*(1-y)/2],nr=(a,y)=>{const e=.002,p=pt(a,y),q=pt(a+e,y),r=pt(a,y-e),u=q.map((v,i)=>v-p[i]),w=r.map((v,i)=>v-p[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);return n[0]*p[0]+n[2]*p[2]<0?n.map(v=>-v):n};
 for(let i=0;i<N;i++)for(let j=0;j<10;j++){const a=i/N*6.28318,b=(i+1)/N*6.28318,y0=-1+j*.1998,y1=y0+.1998;for(const[u,y]of[[a,y0],[b,y0],[b,y1],[a,y0],[b,y1],[a,y1]])o.push(...pt(u,y),...nr(u,Math.min(y,.99)))}for(let i=0;i<N;i++){const a=i/N*6.28318,b=(i+1)/N*6.28318;for(const u of[null,a,b])o.push(...(u===null?[0,-1,0]:pt(u,-1)),0,-1,0)}
 const[v]=vb(o,()=>{g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.FLOAT,false,24,12)});return[v,o.length/6]})();
const kara=g.createVertexArray(),P0=new Array(16).fill(-9);
/* ---- 画 */
const an=g.getExtension('EXT_texture_filter_anisotropic');
const tx=(iro=[128,128,128])=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([...iro,255]));return{t,w:1,h:1,ok:0,ire(e,mip=1){g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,e);this.w=e.videoWidth||e.naturalWidth||e.width;this.h=e.videoHeight||e.naturalHeight||e.height;if(mip)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(mip&&an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);this.ok=1}}};
const cache={};
const ga=(u,mip=1,iro)=>{if(!u)return kuro;if(cache[u])return cache[u];const o=cache[u]=tx(iro);const i=new Image;i.decoding='async';i.src=u;(i.decode?i.decode():new Promise((r,j)=>{i.onload=r;i.onerror=j})).then(()=>{o.ire(i,mip);o.img=i;tsugi&&tsugi()}).catch(()=>{});return o};
let tsugi=null;const kuro=tx([20,20,20]),lm=tx([90,90,90]);
let C,Sc;const mise=p=>p.use().v('ca',4,C).v('sc',4,Sc);
const bind=(i,t)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,(t||kuro).t)};
const W=Math.ceil(K.L*K.dn),hB=Math.round(K.H*K.dn),hF=Math.round(K.ZF*K.dn);
return{g,ga,tx,kuro,lm,cache,on(f){tsugi=f},inst,flat,kubo,tama,
size(w,h){if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h)},
hajime(c,s){C=c;Sc=s;g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.BLEND);g.depthMask(true);g.clearColor(.1,.1,.1,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)},
/* 一部屋。J＝{k, yo, ar, au, at, aw, ma, mk, mp, mc, mt, dr, so, sm} */
heya(i,J){const r=K.R[i],p=mise(heya),q=(m,O,U,V,w=0)=>{p.i('m',m).i('wi',w).v('O',3,O).v('Ua',3,U).v('Va',3,V);g.drawArrays(g.TRIANGLE_STRIP,0,4)};g.bindVertexArray(kara);
 bind(0,lm);bind(1,J.at&&J.at[0]);bind(2,J.at&&J.at[1]);bind(3,J.mt&&J.mt[0]);bind(4,J.mt&&J.mt[1]);bind(5,J.mt&&J.mt[2]);bind(6,J.ok);p.v('mv',4,J.mv||[-1,0,-1,0]);['LM','A0','A1','M0','M1','M2','OK'].forEach((n,i)=>p.i(n,i));
 p.f('lt',W,K.HT||hB*2+hF*2,hB,hF).f('dn',K.dn).i('k',i).i('lay',r.hi[0]==='lay'?1:0).v('kabe',3,r.kabe).v('yuka',3,r.yuka).v('ten',3,r.ten).f('xr',r.x0,r.x1).f('tsuya',r.tsuya).f('T',J.T).f('yo',J.yo||0).f('HH',r.h).f('lz',r.hi[3]||0,r.hi[4]||0);
 const n=Math.min(MAX,(J.ma||[]).length/4);p.i('nm',n).i('mk',J.mk||0);if(n)p.v('ma',4,J.ma).v('mp',4,J.mp).v('mc',2,J.mc);
 p.v('ar',4,J.ar||[0,0,1,1,0,0,1,1]).v('au',4,J.au||[0,0,1,1,0,0,1,1]).v('aw',3,J.aw||[0,0,0]).v('dr',4,J.dr||new Array(12).fill(-99)).v('so',4,J.so||[0,-9,0,.1]);g.uniformMatrix3fv(p.u('sm'),false,J.sm||[1,0,0,0,1,0,0,0,1]);
 const w=r.x1-r.x0,H=r.h,D=K.D1,Z=K.ZF,T2=K.T*2,L=K.LI[i]||0,L0=K.LI[i-1]||0;
 q(0,[r.x0,0,0],[w,0,0],[0,H,0]);q(1,[r.x0-(i?T2:0),0,Z],[w+(i?T2:0),0,0],[0,0,-Z]);q(2,[r.x0,H,0],[w,0,0],[0,0,Z]);
 const zl=i?D:Z,zr=i<K.R.length-1?D:Z;q(3,[r.x1,0,0],[0,0,zr],[0,H,0],i*2);q(3,[r.x0,0,zl],[0,0,-zl],[0,H,0],i*2+1);
 if(i<K.R.length-1){q(4,[r.x1,0,D],[T2,0,0],[0,L,0],i*2);q(5,[r.x1,L,D],[0,0,Z-D],[0,H-L,0]);q(5,[r.x1,L,D],[T2,0,0],[0,0,Z-D])}if(i)q(5,[r.x0,L0,Z],[0,0,D-Z],[0,H-L0,0])},
simi(b){if(!b.N)return;mise(simi);g.enable(g.BLEND);g.blendFunc(g.DST_COLOR,g.ZERO);g.depthMask(false);g.bindVertexArray(b.v);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,b.N);g.depthMask(true);g.disable(g.BLEND)},
mono(b,yo=0,tm=0){if(!b.N)return;mise(mono).f('yo',yo).f('tama',tm);g.bindVertexArray(b.v);g.drawArraysInstanced(g.TRIANGLES,0,b.n,b.N)},
rittai(so,sm,iro){const p=mise(ritt).v('so',4,so).v('iro',3,iro);g.uniformMatrix3fv(p.u('sm'),false,sm);g.bindVertexArray(rm[0]);g.drawArrays(g.TRIANGLES,0,rm[1])},
sen(b){if(!b.N)return;mise(sen);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);g.bindVertexArray(b.v);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,b.N);g.depthMask(true);g.disable(g.BLEND)},
ita(O,U,V,uv,t,o={}){const p=mise(ita);bind(0,t);bind(1,o.z);p.i('A',0).i('Z',1).f('wa',1.4/((t||kuro).w||1),1.4/((t||kuro).h||1)).v('pl',4,o.pl||P0).v('yr',4,o.yr||[0,1,1,0]).v('uv4',4,uv).i('uk',o.uk||0).f('hi',o.hi??1).f('al',o.al??1).f('T',o.T||0).f('by',o.by??-.4).f('ku',o.ku||0).v('iro',3,o.iro||[1,1,1]).v('uv',4,uv).v('O',3,O).v('Ua',3,U).v('Va',3,V);g.bindVertexArray(kara);const m=o.uk===5,q=m||o.uk===3||o.uk===4||o.al<1;if(q){g.enable(g.BLEND);m?g.blendFunc(g.DST_COLOR,g.ZERO):g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);if(o.uk===3)g.disable(g.DEPTH_TEST)}g.drawArrays(g.TRIANGLE_STRIP,0,4);if(q){g.disable(g.BLEND);g.depthMask(true);g.enable(g.DEPTH_TEST)}},
gen(L,T){const p=mise(gen).f('T',T);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.depthMask(false);g.bindVertexArray(kara);for(const s of L){p.f('gx',s.x,s.z,.2,s.f).f('ga',s.a,s.y,s.t,1).v('iro',3,s.iro).f('ft',s.ft);g.drawArrays(g.TRIANGLE_STRIP,0,4)}g.depthMask(true);g.disable(g.BLEND)}}};
