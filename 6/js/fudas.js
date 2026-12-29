/* © mitsulab. 札：現れ方・動画・ふちのこびっと。背景の見え方（SEKAI）とは切り離してあり、札の中は変わらない */
const $$=(s,e=document)=>[...e.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,SP=innerWidth<=840;
/* 静かに浮かぶ。スマホの横に送る並びは、まとめて一度に */
if(!RM){
 const io=new IntersectionObserver(L=>L.forEach(({target:e,isIntersecting:s})=>{if(!s)return;io.unobserve(e);for(const l of e.matches('.fudas')?e.children:[e]){l.classList.add('deta_');l.offsetWidth;l.classList.remove('mae_')}}),{rootMargin:'0px 0px -12%'});
 for(const u of $$('.fudas')){if(u.getBoundingClientRect().top<innerHeight)continue;const L=[...u.children];L.forEach(l=>l.classList.add('mae_'));if(SP)io.observe(u);else L.forEach(l=>io.observe(l))}
}
/* 動画：見えている札は全部動く。送っている間は休み、止まったら続きから */
let okuri=0;
const G=$$('.fga').filter(g=>g.querySelector('video')),yomu=(g,on)=>{
 const v=g.querySelector('video');if(!on){if(!v.paused)v.pause();return}
 if(!v.src){v.src=SP&&v.dataset.vs||v.dataset.v;v.addEventListener('playing',()=>g.classList.add('on'),{once:true})}
 if(v.paused&&!v._p){v._p=1;v.play().catch(()=>{}).finally(()=>{v._p=0;if(!g._m||okuri)v.pause()})}};
if(!RM){
 const ugoku=()=>G.forEach(g=>yomu(g,g._m&&!okuri&&!document.hidden)),io=new IntersectionObserver(L=>{L.forEach(e=>e.target._m=e.isIntersecting);ugoku()},{threshold:.15});
 G.forEach(g=>io.observe(g));document.addEventListener('visibilitychange',ugoku);
 addEventListener('scroll',()=>{if(!okuri)G.forEach(g=>yomu(g,0));clearTimeout(okuri);okuri=setTimeout(()=>{okuri=0;ugoku()},160)},{passive:true});
}
/* こびっと：触れると、背景だけがその子の受けとり方に。呼び口（SEKAI.haikei）が無い間は、何も起きない */
const ko=new IntersectionObserver(L=>L.forEach(({target:e,isIntersecting:s})=>{const i=e.firstElementChild;if(s&&!i.style.backgroundImage)i.style.backgroundImage=`url(${e.dataset.b})`;e.classList.toggle('iru_',s)}),{rootMargin:'200px'});
for(const e of $$('.fko')){ko.observe(e);e.addEventListener('click',()=>{const r=e.getBoundingClientRect();window.SEKAI?.haikei?.(e.dataset.ko,{x:r.left+r.width/2,y:r.bottom,sho:e.closest('section').id})})}
