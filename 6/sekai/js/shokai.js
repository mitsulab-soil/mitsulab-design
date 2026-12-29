/* © mitsulab. こびっとの紹介。頁の中の一つの段。まん中に大きな一人、まわりがその子の世界、横に、ことばと code。
   SEKAI.oku(箱, {hajime:'bun'}) → SEKAI.enter('kou')。箱の大きさから測る。頁の送りは止めない */
import { SEKAI, SHU } from './sekai.js';
import { Hanashi } from './hanashi.js';
import { ME } from './ba.js';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, bo = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; b.onclick = f; return b; }, nap = () => new Promise(r => requestAnimationFrame(r)), RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const enter0 = SEKAI.enter.bind(SEKAI), K = {}; let hako, dan, na, hi, fuda, hn, ko = null, N = [], za = {}, yotei = null, dekita = false;

/* 箱の大きさから、置き方をきめる */
function haichi() { const W = SEKAI.W, H = SEKAI.H, sp = SEKAI.sp, kr = hn.r.getBoundingClientRect(), hr = hako.getBoundingClientRect(), kx = kr.left - hr.left, ky = kr.top - hr.top, ko_ = N.length - 1, dan2 = ko_ > 8;
  const co = sp && hn.r.classList.contains('code'); /* スマホの code：紙が高くなる分、一人は上へ。小さな子は、紙のうしろへ */
  const z = za = co ? { cx: W / 2, y: ky - 34, h: Math.min(200, ky - 64 - 92 - 34), my: [ky + 90, ky + 90], mh: 46, haba: Math.min(62, (W - 20) / 8) } : sp ? { cx: W / 2, y: ky - (dan2 ? 116 : 92), h: Math.min(200, ky - 64 - 96 - (dan2 ? 116 : 92)), my: [ky - 20, ky - 66], mh: 46, haba: Math.min(62, (W - 20) / 8) } : { cx: Math.max(kx / 2 + 60, Math.min(kx * .63, W * .42)), y: H * (dan2 ? .80 : .82), h: Math.max(240, Math.min(290, H * .32)), my: [H - 40, H - 104], mh: 60, haba: 82 };
  SEKAI.tatsu = true; SEKAI.yp = sp ? [.27, .36] : [z.cx * .5 / W, .5]; z.sp = sp; z.kx = kx; z.ky = ky; SEKAI.mado = sp ? [W - 10, ky - 10] : [kx - 14, H - 20];
  z.co = co; const s0 = (SEKAI.PW0 - W) / 2; SEKAI.zx = SEKAI.zxM = sp ? 0 : -Math.round(Math.min(s0, W / 2 - z.cx)); SEKAI.zu = SEKAI.zuM = Math.round(sp ? -H * .16 : -(SEKAI.PH0 - H) / 2 * .8);
  dan.style.setProperty('--cx', z.cx + 'px'); dan.style.setProperty('--ay', z.y + 'px'); z.h0 = z.h; }
/* 背の高さ（粒の数）。立体が出ない時は、書き出してある数 */
let KG = {}; const se = k => { const t = SEKAI.kb?.K[k.k]; return t ? t.hi - t.lo : KG[k.n] || 24; }, SG = new URL('../shizuka/', import.meta.url).href;
/* 画面の点に、画面の高さ px で立たせる */
const tatsu = (k, X, Y, h) => { const F = SEKAI.Fk(), z = ME * F[2] / (Y - F[1]); return { z, x: (X - F[0]) / F[2] * z, s: h / (se(k) * .0126 * F[2] / z) }; };
/* 粒の大きさは、小さな子どうしでそろえる（大人 24 粒を、mh とする） */
const midashi = () => { dan.style.setProperty('--ty', SEKAI.H - (za.y - za.h) + (za.sp ? 12 : 24) + (/hachi|koumori/.test(SHU[ko].k) ? 12 : 0) + 'px'); dan.style.setProperty('--h', za.h + 'px'); };
const seki = i => { const n = N.length - 1, d = i < 8 ? 0 : 1, c = d ? n - 8 : Math.min(8, n), j = i - d * 8, a = Math.min(za.haba, za.sp ? (SEKAI.W - 16) / Math.max(c, 6) : 1e3); return [za.cx + (j - (c - 1) / 2) * a, za.my[n > 8 ? 1 - d : 0] ]; };
/* 小さな子は、すこし低めに。粒ばかりが大きくならないように */
const takasa = k => Math.max(za.h0 * (za.sp ? .92 : .85), za.h0 * Math.min(1, (se(k) / 24) ** .25));
function naraberu(sugu) { const T = SEKAI.tm || performance.now(); for (const k of SEKAI.kobito) { let m; if (k.n === ko) m = { ...tatsu(k, za.cx, za.y, za.h = takasa(k)), yaw: za.sp ? 0 : .12, fu: 1 }; else { const [X, Y] = seki(k.i); m = tatsu(k, X, Y, za.mh); m.s *= se(k) / 24; m.yaw = (za.cx - X) / 900; m.fu = 1; k.fx = X; k.fy = Y; }
    k.w = k.n === ko ? 40 : Math.min(26, za.haba / 2); if (sugu || RM() || k.z == null) Object.assign(k, m, { b: null }); else k.b = { t: performance.now(), a: { x: k.x, z: k.z, s: k.s, yaw: k.yaw, fu: 1 }, m }; k.x0 = k.i; }
  midashi(); if (!SEKAI.gl) for (const k of SEKAI.kobito) { /* 立体が出ない時は、体も画で */ const im = k.im ||= (() => { const i = el('img', 'sh-im'); i.alt = ''; i.src = SG + `ko_${k.n}.webp`; dan.insertBefore(i, dan.children[1]); return i; })(), p = (k.n === ko ? za.h / se(k) : za.mh / 24) / 12; im.style.transform = `translate(${(k.n === ko ? za.cx : k.fx) - 240 * p}px,${(k.n === ko ? za.y : k.fy) - 400 * p}px) scale(${p})`; }
  for (const b of fuda.children) { const k = SEKAI.kobito.find(k => k.n === b.dataset.n); b.hidden = b.dataset.n === ko || za.co; if (k && k.n !== ko) { b.style.left = k.fx + 'px'; b.style.top = k.fy + 'px'; b.style.width = Math.max(44, Math.min(za.haba, 80)) + 'px'; } } }
/* 入れ替わる動き。大きな子は小さな子の所へ、えらんだ子は、まん中へ */
SEKAI.ugokasu = n => { for (const k of SEKAI.kobito) if (k.b) { const t = Math.min(1, (n - k.b.t) / 620), e = 1 - (1 - t) ** 3, { a, m } = k.b; for (const i in m) k[i] = a[i] + (m[i] - a[i]) * e; if (t >= 1) k.b = null; } };
const ichigen = n => { na.textContent = n === 'hito' ? '人の目では' : SHU[n].na; const t = K[n]?.hitokoto || ''; hi.textContent = ''; for (const s of t.split(/(?<=[、。])/)) hi.append(el('span', '', s)); dan.classList.toggle('hito', n === 'hito'); hito.textContent = n === 'hito' ? SHU[ko].na + 'の世界へ' : '人の目で見る'; };
let hito;

SEKAI.enter = n => { if (!SHU[n]) return null; if (!dekita) { yotei = n; return true; } if (!SEKAI.S.some(s => s.n === n)) return null; if (SEKAI.yoM > 1) SEKAI.chikazuku(false); const mae = ko;
  if (n !== 'hito' && n !== ko) { const a = SEKAI.kobito.find(k => k.n === n), b = SEKAI.kobito.find(k => k.n === ko); [a.i, b.i] = [b.i, a.i]; ko = n; naraberu(); }
  if (n === SEKAI.ima && mae === ko) return SEKAI.world; const p = tatsu({}, za.cx, za.y, 100); ichigen(n); SEKAI.umu(n, [p.x, 0, p.z]); SEKAI.okuru('enter', { na: n }); return SEKAI.world; };
SEKAI.leave = () => SEKAI.enter('hito');
const tonari = d => { const L = N; SEKAI.enter(L[(L.indexOf(ko) + d + L.length) % L.length]); };

SEKAI.oku = async (h, { hajime = 'bun', zukan = null } = {}) => { if (hako) return SEKAI; hako = h; dan = el('div', 'sh'); const cv = el('canvas'); cv.setAttribute('aria-hidden', 'true');
  const t = el('div', 'sh-t'); na = el('h2', 'sh-na'); hi = el('p', 'sh-hi'); t.append(na, hi); t.setAttribute('aria-live', 'polite'); fuda = el('div', 'sh-ko'); hito = bo('sh-b sh-hito', '人の目で見る', () => SEKAI.enter(SEKAI.ima === 'hito' ? ko : 'hito'));
  const ya = (c, x, d) => { const b = bo('sh-ya ' + c, '', () => tonari(d)); b.setAttribute('aria-label', x); b.innerHTML = `<svg viewBox="0 0 24 44" width="24" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d < 0 ? 'M17 9 7 22l10 13' : 'M7 9l10 13L7 35'}"/></svg>`; return b; };
  dan.append(cv, t, ya('hd', '前のこびっと', -1), ya('mg', '次のこびっと', 1), fuda, hito); if (zukan) { const a = el('a', 'sh-b sh-zu', 'こびっと図鑑'); a.href = zukan; dan.append(a); } hako.append(dan);
  const nakama = document.documentElement.dataset.sekaiNakama?.split(' ') || Object.keys(SHU); SEKAI.hiroge = h.clientWidth > 840 ? 1.16 : 1;
  await SEKAI.hajime({ canvas: cv, hako: dan, nakama, kobito: nakama.filter(n => n !== 'hito').map(n => ({ n, k: SHU[n].k })) });
  if (!SEKAI.gl) KG = await (await fetch(SG + 'ko.json')).json().catch(() => ({})); N = SEKAI.S.map(s => s.n).filter(n => n !== 'hito'); await Promise.all(SEKAI.S.map(async s => { K[s.n] = (await import(`../kotoba/${s.n}.js`)).default; })); if (!SEKAI.kobito.length) SEKAI.kobito = N.map(n => ({ n, k: SHU[n].k }));
  hn = new Hanashi({ oya: dan, naka: true }); Object.assign(hn.K, K); SEKAI.hanashi = hn; hn.r.hidden = false; kami(); hn.cb.addEventListener('click', () => { kami(); if (SEKAI.sp) { haichi(); naraberu(); } }); ko = N.includes(yotei || hajime) ? yotei || hajime : N[0]; let i = 0; for (const n of N) { const k = SEKAI.kobito.find(k => k.n === n); k.i = n === ko ? -1 : i++; }
  for (const n of N) { const b = bo('', '', () => SEKAI.enter(n)); b.dataset.n = n; b.setAttribute('aria-label', SHU[n].na); b.append(el('span', '', SHU[n].na)); fuda.append(b); }
  haichi(); naraberu(true); SEKAI.on('oki', () => { SEKAI.hiroge = SEKAI.sp ? 1 : 1.16; kami(); haichi(); naraberu(true); }); ichigen(ko); dan.dataset.dai = 'sumi'; SEKAI.umu(ko, null); await nap(); SEKAI.okuru('enter', { na: ko }); dekita = true; dan.classList.add('on'); dan.classList.toggle('nogl', !SEKAI.gl);
  cv.addEventListener('click', e => { const [x, y] = ten(e), k = SEKAI.sawaru(x, y); if (k?.n === ko && SEKAI.yo < 1.5) return hn.hitori(); SEKAI.fureru(x, y); }); cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') cv.style.cursor = SEKAI.sawaru(...ten(e)) ? 'pointer' : ''; });
  if (yotei && yotei !== ko) SEKAI.enter(yotei); return SEKAI; };
const ten = e => { const r = hako.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
SEKAI.on('kawaru', d => { if (dan) { dan.dataset.sekai = d.na; dan.dataset.dai = d.dai === 'shiro' ? 'shiro' : 'sumi'; } }); /* 景色の上の字は墨。暗い世界の子だけ dai='shiro' */
/* 紙のふち。まっすぐにしない */
function kami() { const r = hn.r; hn.soroeru(); const w = r.offsetWidth, h = r.offsetHeight, sp = SEKAI.sp, P = []; let s = 7; const u = () => ((s = s * 16807 % 2147483647) / 2147483647 - .5), f = (n, g) => { let a = 0; for (let i = 0; i <= n; i++) { a = a * .7 + u() * 1.5; P.push(g(i / n, a)); } }; f(Math.round(w / 14), (t, a) => [t * w, 2 + a]); if (sp) P.push([w, h + 3], [0, h + 3]); else { f(Math.round(h / 14), (t, a) => [w - 2 + a, t * h]); f(Math.round(w / 14), (t, a) => [w - t * w, h - 2 + a]); f(Math.round(h / 14), (t, a) => [2 + a, h - t * h]); } r.style.clipPath = `polygon(${P.map(p => p.map(v => v.toFixed(1) + 'px').join(' ')).join()})`; }
export { SEKAI };
