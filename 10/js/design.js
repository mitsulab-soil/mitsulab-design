/* © mitsulab. 案10：番号の切り替わりと、四すみの印。どれも小さく、正確に */
(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 札にふれると、左の章の番号に枝番がつく */
for(const s of $$('main section')){const no=s.querySelector('.no');if(!no)continue;$$('.fudas>li:not(.masu),.hondana>li',s).forEach((li,i)=>{const on=()=>no.style.setProperty('--n',i+1),off=()=>no.style.setProperty('--n',0);li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')on()});li.addEventListener('pointerleave',off);li.addEventListener('focusin',on);li.addEventListener('focusout',off)})}
/* 指の画面では、まん中へ来た札の印が寄る */
if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(L=>L.forEach(e=>e.target.classList.toggle('mi',e.isIntersecting)),{rootMargin:'-46% 0px -46% 0px'});$$('.fudas>li:not(.masu),.hondana>li').forEach(e=>io.observe(e))}
/* 章の横線は、はじめて見えた時に、縦の線から右へ一度だけ引かれる */
if(!still){const io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('mada');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('main .sho>header').forEach(h=>{if(h.getBoundingClientRect().top>innerHeight){h.classList.add('mada');io.observe(h)}})}
})();
