/* © mitsulab. 冒頭・こびっと・最後の段の三つだけ、参道（sando.js）を見せる。ほかの章では休み、machi に渡す。間は、同じ参道どうしが透けて入れかわる */
(()=>{const R=document.documentElement,$=s=>document.querySelector(s),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},NE=new URL('.',document.currentScript.src).href;
const A=$('#towa'),B=$('#kobitto'),C=$('#contact'),U=$('.ushiro');let H=1,yo=0,mae=-1;
const TG=window.TOGO={op:1,basho:0,kai:0,gamen:null,
 /* 光（0 朝 → 1 夕）・影・奥への歩み：統合HP の同じ場所の値 */
 hikari(){if(TG.basho===0){const q=cl(scrollY/H);return[.03*q,.18*q,.05*ss(0,1,q)]}if(TG.basho===2)return[1,.24,.05+.10*OKU2];
  const r=B.getBoundingClientRect(),su=cl((.52-r.top/H)/Math.max(1,r.height/H));return[.12+.10*su,.14+.02*su,.05+.10*OKU1]},
 /* 毎コマ、案6 の側から呼ばれる。返す＝参道の濃さ（1 なら、うしろの machi は描かなくてよい） */
 koma(){H=innerHeight;const y=scrollY,b=B.getBoundingClientRect(),c=C.getBoundingClientRect(),a=1-ss(.34*H,.88*H,y),k=ss(.84*H,.22*H,b.top)*ss(.16*H,.78*H,b.bottom),t=ss(.86*H,.24*H,c.top),L=[a,k,t],o=Math.max(...L);
  if(o>.001)TG.basho=L.indexOf(o);const q=o<.004?0:o>.996?1:o;if(q!==mae){mae=TG.op=q;const g=TG.gamen;if(g){g.style.setProperty('--op',q.toFixed(3));g.style.visibility=q?'':'hidden'}}
  if(!yo&&(q||b.top<H*2.2&&b.bottom>-H||c.top<H*2.4))yomu();return R.classList.contains('deta')?q:0}};
const SP=innerWidth<=760,OKU1=SP?.155:.134,OKU2=SP?.928:.957;
const js=f=>{const s=document.createElement('script');s.src=NE+f;s.async=false;document.head.append(s)};
const yomu=()=>{yo=1;for(const f of TOGO_JS)f.startsWith('kobito.js')?import(NE+f).catch(e=>console.warn(e)):js(f)};
const TOGO_JS=['sando.js?v=dd91600','kobito.js?v=3610b04','hello.js?v=9c2b57b','sasoi.js?v=5d82dcd'];
/* 手が空いたら、近づく前に用意しておく */
TG.koma();if(!yo){U.classList.add('iranai');addEventListener('load',()=>setTimeout(()=>yo||yomu(),3500))}
/* 題の書体は、動き出したあとに（統合HP と同じ） */
{let z=0;const f=()=>{if(z++)return;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@500;600&display=swap';document.head.append(l)};addEventListener('kobito',()=>setTimeout(f,60),{once:true});setTimeout(f,5000)}
})();
