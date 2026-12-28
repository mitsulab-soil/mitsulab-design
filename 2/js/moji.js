/* 「Hello world!」の字の形。幅と高さを変えても太さがつぶれないよう、ひと文字ずつ計算で描く。© mitsulab */
(()=>{
const C={pi:'#f7b6c8',da:'#ff4316',mi:'#00573b',su:'#121110',ka:'#f5f2ec'},f=n=>Math.round(n*10)/10;
// 角丸の四角（逆回りにすると穴になる）
const maru=(x,y,w,h,r,a)=>{r=Math.min(r,w/2,h/2);return a?`M${f(x+r)} ${f(y)}A${f(r)} ${f(r)} 0 0 0 ${f(x)} ${f(y+r)}V${f(y+h-r)}A${f(r)} ${f(r)} 0 0 0 ${f(x+r)} ${f(y+h)}H${f(x+w-r)}A${f(r)} ${f(r)} 0 0 0 ${f(x+w)} ${f(y+h-r)}V${f(y+r)}A${f(r)} ${f(r)} 0 0 0 ${f(x+w-r)} ${f(y)}z`
 :`M${f(x+r)} ${f(y)}H${f(x+w-r)}A${f(r)} ${f(r)} 0 0 1 ${f(x+w)} ${f(y+r)}V${f(y+h-r)}A${f(r)} ${f(r)} 0 0 1 ${f(x+w-r)} ${f(y+h)}H${f(x+r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y+h-r)}V${f(y+r)}A${f(r)} ${f(r)} 0 0 1 ${f(x+r)} ${f(y)}z`};
const KATA={
 H(w,h,s,t){const a=(h-t)/2;return`M0 0H${s}V${a}H${w-s}V0H${w}V${h}H${w-s}V${a+t}H${s}V${h}H0z`},
 l(w,h){return`M0 0H${w}V${h}H0z`},
 e(w,h,s,t){const g=Math.max(5,h*.05),y=h*.53,i=w-2*s,k=y-t,r=Math.min(w,h)/2,Y=y+t*.62,X=q=>q<r?w-r+Math.sqrt(r*r-(r-q)**2):q>h-r?w-r+Math.sqrt(Math.max(0,r*r-(q-h+r)**2)):w,D=Math.max(r,Math.min(h-r,Y));return `M${f(X(Y))} ${f(Y)}${D>Y?`A${r} ${r} 0 0 0 ${w} ${r}`:`V${f(r)}`}A${f(r)} ${f(r)} 0 0 0 ${f(w-r)} 0H${f(r)}A${f(r)} ${f(r)} 0 0 0 0 ${f(r)}V${f(h-r)}A${f(r)} ${f(r)} 0 0 0 ${f(r)} ${f(h)}H${f(w-r)}A${f(r)} ${f(r)} 0 0 0 ${f(X(Y+g))} ${f(Y+g)}H${f(s)}V${f(Y)}z`+maru(s,t,i,k,Math.min(i/2,k/2))},
 o(w,h,s,t){return maru(0,0,w,h,1e3)+maru(s,t,w-2*s,h-2*t,1e3,1)},
 w(w,h,s){const r=Math.min(w/4,h*.5),g=(w-s*3)/2,b=h-s*.95,q=g/2;return`M0 0H${s}V${b-q}A${q} ${q} 0 0 0 ${s+g} ${b-q}V0H${2*s+g}V${b-q}A${q} ${q} 0 0 0 ${w-s} ${b-q}V0H${w}V${h-r}A${r} ${r} 0 0 1 ${w-r} ${h}H${w/2+r}A${r} ${r} 0 0 1 ${w/2} ${h-r*.55}A${r} ${r} 0 0 1 ${w/2-r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h-r}z`},
 r(w,h,s){const k=w-s,R=Math.min(k,h*.46);return`M0 0H${w-R}A${R} ${R} 0 0 1 ${w} ${R}H${s}V${h}H0z`},
 d(w,h,s,t){const y=h*.27,R=Math.min((w)/2,(h-y)/2);return`M${w-s} 0H${w}V${h}H${R}A${R} ${R} 0 0 1 0 ${h-R}V${y+R}A${R} ${R} 0 0 1 ${R} ${y}H${w-s}z`+maru(s,y+t*.92,w-2*s,h-y-t*1.84,1e3,1)},
 '!'(w,h){const g=Math.max(5,h*.04),k=Math.min(w,h*.3);return`M0 0H${w}L${w*.82} ${h-k-g}H${w*.18}z`+maru((w-k)/2,h-k,k,k,1e3)}
};
const DAN=[[['H',1.1,'mi'],['e',1,'da'],['l',.37,'su'],['l',.37,'ka'],['o',1.06,'mi']],[['w',1.3,'da'],['o',1,'su'],['r',.68,'mi'],['l',.37,'ka'],['d',1,'da'],['!',.4,'su']]];
/* 置き方：画面の幅いっぱいに、二段。返すのは [字, x, y, 幅, 高さ, 色] */
function OKI(W,H,m,su){const g=Math.max(4,W*.006),h=(H-g)/2,Z=[];DAN.forEach((d,j)=>{const S=d.reduce((a,q)=>a+q[1],0),k=(W-2*m-g*(d.length-1))/S;let x=m;for(const[c,b,i]of d){Z.push([c,x,j*(h+g),b*k,h,i]);x+=b*k+g}});return Z}
const SUN=(c,w,h)=>[Math.min(w*(c=='w'?.25:c=='r'?.5:.345),h*.36),Math.min(h*.27,w*.42)];
function KAKU(c,w,h){const s=Math.min(w*(c=='w'?.25:c=='r'?.5:.345),h*.36),t=Math.min(h*.27,w*.42);return KATA[c](w,h,s,t)}
function NARABE(el,Z){el.innerHTML='';return Z.map(([c,x,y,w,h,i])=>{const q=document.createElementNS('http://www.w3.org/2000/svg','svg');q.setAttribute('width',f(w));q.setAttribute('height',f(h));q.setAttribute('viewBox',`0 0 ${f(w)} ${f(h)}`);q.setAttribute('class','moji');q.setAttribute('aria-hidden','true');q.innerHTML=`<path d="${KAKU(c,w,h)}" fill="${C[i]}"/>`;q.style.transform=`translate(${f(x)}px,${f(y)}px)`;el.append(q);return{el:q,c,x,y,w,h}})}
window.MOJI={SUN,C,OKI,NARABE,KAKU};
const e=document.querySelector('#top .tsumi'),r=()=>{const a=e.clientWidth,b=e.clientHeight;window.TOP=NARABE(e,OKI(a,b,parseFloat(getComputedStyle(e).getPropertyValue('--m0'))||a*.03))};r();
})();
