/* © mitsulab. 案8：夕方の光。冒頭から次の章へ歩くあいだに、すこしずつ深くなる */
(()=>{const y=document.createElement('div');y.className='yuu8';y.setAttribute('aria-hidden','true');document.body.prepend(y);const c=document.getElementById('sando');if(c)c.after(y);
let t=0;const f=()=>{t=0;y.style.setProperty('--yu',(.25+.4*Math.min(1,scrollY/(innerHeight*.9))).toFixed(3))};addEventListener('scroll',()=>{t||=requestAnimationFrame(f)},{passive:true});f()})();
