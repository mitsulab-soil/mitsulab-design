/* © mitsulab. 頁の中に入れる舞台。こびっとに触れると、頁の上に同じ参道がひらき、その子の世界へ移る。
   <link rel="stylesheet" href="sekai/css/butai.css"><script type="module" src="sekai/js/butai.js"></script> の二行で動く */
import { SEKAI, SHU } from './sekai.js';
import { Hanashi } from './hanashi.js';
import { ME } from './ba.js';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, SP = () => innerWidth <= 840;
/* 立つ所。触れた子は、頁で立っていた所から始まる。ほかは四人まで（大勢いても、うるさくしない） */
const TATSU = { pc: [['bun', -.7, 3.9, -.2], ['kun', -1.75, 5.0, .5], ['aoi', .55, 4.9, -.35], ['mimi', -2.55, 6.4, .5], ['kou', -.35, 6.6, .1, .95]], sp: [['bun', .05, 4.8, -.2], ['kun', -.62, 5.6, .5], ['aoi', .72, 5.9, -.4], ['mimi', -.95, 7.6, .4], ['kou', .62, 7.2, -.3, .9]] };
const narabi = n => { const L = TATSU[SP() ? 'sp' : 'pc'].map(([n, x, z, yaw, y]) => ({ n, k: SHU[n].k, x, z, yaw, y: y || 0 })); if (SHU[n] && n !== 'hito' && !L.some(k => k.n === n)) { const [a] = L.splice(3, 1); L.push({ ...a, n, k: SHU[n].k, y: 0 }); } return L.filter(k => !SEKAI.S || SEKAI.S.some(s => s.n === k.n)); };

const dan = el('div', 'sk-dan'), cv = el('canvas'), dai = el('p', 'sk-dai', 'Hello (new) world!'); dai.lang = 'en'; cv.setAttribute('aria-hidden', 'true'); dan.append(cv, dai); dan.hidden = true; document.body.append(dan);
let yonda = null, hiraita = false, saki = null, tt = 0;
const E = SEKAI.enter.bind(SEKAI), yobu = () => yonda ||= (async () => { dan.hidden = false; dan.style.visibility = 'hidden'; const nakama = document.documentElement.dataset.sekaiNakama?.split(' ') || Object.keys(SHU).filter(n => TATSU.pc.some(t => t[0] === n) || n === 'hito'); await SEKAI.hajime({ canvas: cv, nakama, kobito: narabi() }); new Hanashi({ oya: dan }); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); if (!hiraita) yasumu(); return SEKAI; })();
const yasumu = () => { SEKAI.yasumi = true; dan.hidden = true; dan.style.visibility = ''; };
const hiraku = () => { clearTimeout(tt); SEKAI.yasumi = false; SEKAI.tm = 0; dan.hidden = false; dan.style.visibility = ''; if (hiraita) return; hiraita = SEKAI.hiraita = true; saki = document.activeElement; SEKAI.dirty = 1; dan.offsetWidth; dan.classList.add('on'); SEKAI.okuru('hiraku', {}); };
const tojiru = () => { if (!hiraita) return; hiraita = SEKAI.hiraita = false; dan.classList.remove('on', 'aki'); saki?.focus?.({ preventScroll: true }); tt = setTimeout(yasumu, 420); SEKAI.okuru('tojiru', {}); };

/* enter(名, {x, y})：x, y は、頁の中でその子が立っている足もと（画面の点）。まだ読んでいなければ、読めしだい始まる */
SEKAI.enter = (n, at) => { if (!SHU[n]) return null; if (!SEKAI.gl && !SEKAI.S || !SEKAI.hayasa) { yobu().then(() => SEKAI.enter(n, at)); return true; } if (!SEKAI.S.some(s => s.n === n)) return null;
  if (!hiraita) { const L = SEKAI.kobito = narabi(n), k = L.find(k => k.n === n), b = (window.__M?.ta || []).find(b => b.k === SHU[n].k) || at; hiraku(); if (b && k) { const F = SEKAI.F(), d = Math.max((b.y - F[1]) / F[2], .06), z = Math.min(ME / d, 9); if (z > .9) { const y = k.y ? Math.min(k.y, .05) : 0; const X = Math.min(Math.max(b.x, SP() ? 40 : 290), innerWidth - (SP() ? 40 : 290)); Object.assign(k, { z, x: (X - F[0]) / F[2] * z, y, yaw: (b.x > innerWidth / 2 ? -.3 : .3) }); } } dan.classList.add('aki'); return E(n); }
  dan.classList.add('aki'); return E(n); };
SEKAI.on('sunda', d => { if (d.na === 'hito') tojiru(); }).on('kawaru', d => { dan.dataset.sekai = d.na; dan.dataset.dai = d.dai; }).on('leave', () => dan.classList.remove('aki'));
cv.addEventListener('pointerdown', e => { cv._d = [e.clientX, e.clientY]; }); cv.addEventListener('pointerup', e => { if (cv._d && Math.hypot(e.clientX - cv._d[0], e.clientY - cv._d[1]) < 10 && SEKAI.ima !== 'hito') SEKAI.fureru(e.clientX, e.clientY); });
cv.addEventListener('pointermove', e => { cv.style.cursor = SEKAI.sawaru(e.clientX, e.clientY) ? 'pointer' : ''; }); dan.addEventListener('wheel', e => { if (e.target === cv) e.preventDefault(); }, { passive: false });
for (const t of ['click', 'pointerdown', 'pointerup', 'pointermove', 'mousemove']) dan.addEventListener(t, e => e.stopPropagation());
addEventListener('keydown', e => { if (e.key === 'Escape' && hiraita) { e.stopPropagation(); SEKAI.leave(); } }, true);
/* こびっとの章が近づいたら、先に読んでおく（触れたら 0.1 秒以内に始まるように） */
const ch = document.querySelector(document.documentElement.dataset.sekaiSho || '#kobitto'); if (ch) new IntersectionObserver((L, o) => { if (L.some(e => e.isIntersecting)) { o.disconnect(); yobu(); } }, { rootMargin: '120% 0px' }).observe(ch); else yobu();
export { SEKAI };
