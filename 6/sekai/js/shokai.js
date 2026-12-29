/* © mitsulab. こびっとの紹介。頁の中の一つの段。まん中に大きな一人。うしろは、頁の参道がそのまま見えている。
   大きな子に触れると、触れた所から、その子の世界がひろがる。もう一度触れると、元の参道へ。
   SEKAI.oku(箱, {hajime:'bun', zukan, takasa}) → SEKAI.enter('kou')。頁の送りは止めない */
import { SEKAI, SHU } from './sekai.js?v=32301e9';
import { Kataru } from './kataru.js?v=32301e9';
import { ME } from './ba.js?v=32301e9';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, bo = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; b.onclick = f; return b; }, nap = () => new Promise(r => requestAnimationFrame(r)), RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const K = {}, VD = 'f7c2899', SG = new URL('../shizuka/', import.meta.url).href; let hako, dan, na, hi, sen, ks, kp, kn, kj, fuda, kt, ko = null, N = [], za = {}, yotei = null, dekita = false, takaH = null, mieru = false;
/* 矢で送る順。にた景色が、となりに来ないように */
const JUN = 'bun ame aoi noko kou fumi nae yuu mimi kero akari toki kun megane fuu katari kinoko'.split(' ');

/* 箱の大きさから、置き方をきめる。左右は、まん中にそろえる */
function haichi() { const W = SEKAI.W, H = SEKAI.H, sp = SEKAI.semai, n2 = N.length > 8, su = H - (sp ? 54 : 58), oku = n2 ? (sp ? 46 : 54) : 0, y = su - oku - (sp ? 108 : 126), ue = sp ? 64 : 80;
  za = { sp, W, dan2: n2, cx: W / 2, y, h0: sp ? Math.min(250, (y - ue) * .465) : Math.max(210, Math.min(330, (y - ue) * .57)), my: [su, su - oku], mh: sp ? 46 : 60, haba: sp ? 58 : 84, sl: sp ? Math.min(46, H * .05) : Math.min(84, H * .085) }; za.h = za.h0;
  /* 頁の参道と、ぴったり同じ置き方に */
  const h = takaH?.() || H, c = SEKAI.ba.cam, p = (sp ? .52 : .525), PH = SEKAI.PH0, hy = Math.max(Math.min(p * h, p * PH), h - (1 - p) * PH); SEKAI.zx = SEKAI.zxM = 0; SEKAI.zu = SEKAI.zuM = hy - p * PH - (H - PH) / 2; SEKAI.tatsu = true; SEKAI.mado = [16, ue + 10, W - 16, y - 20];
  dan.style.setProperty('--cx', za.cx + 'px'); dan.style.setProperty('--ay', y + 'px'); }
/* 背の高さ・横はば（粒の数）。立体が出ない時は、書き出してある数 */
let KG = {}; const se = k => { const t = SEKAI.kb?.K[k.k]; return t ? t.hi - t.lo : [KG[k.n]].flat()[0] || 24; }, yoko = k => SEKAI.kb?.K[k.k]?.yo || [KG[k.n]].flat()[1] || 0;
/* 画面の点に、画面の高さ px で立たせる */
const tatsu = (k, X, Y, h) => { const F = SEKAI.Fk(), z = ME * F[2] / (Y - F[1]); return { z, x: (X - F[0]) / F[2] * z, s: h / (se(k) * .0126 * F[2] / z) }; };
/* 七人までは一列。八人からは、手前と奥に、たがいちがいに立つ（矢の順に、左から右へ） */
const seki = i => { const n = N.length - 1, d = n > 7, a = d ? Math.min(za.sp ? 34 : 46, (za.W - (n > 14 ? 44 : 60)) / (n - 1)) : Math.min(za.haba, (za.W - 16) / Math.max(n, 6)); za.a = d ? a * 2 : a; return [za.cx + (i - (n - 1) / 2) * a, za.my[d ? 1 - i % 2 : 0]]; };
/* 小さな子は、すこし低めに。横にひろい子は、矢に重ならない所まで */
const takasa = k => { const h = Math.max(za.h0 * (za.sp ? .92 : .85), za.h0 * Math.min(1, (se(k) / 24) ** .25)), y = yoko(k); return y ? Math.min(h, Math.max((za.sp ? 214 : 440) / y * se(k), se(k) > 20 ? za.h0 * .84 : 0)) : h; };
function naraberu(sugu) { const T = SEKAI.tm || performance.now(); for (const k of SEKAI.kobito) { let m; if (k.n === ko) m = { ...tatsu(k, za.cx, za.y, za.h = takasa(k)), yaw: 0, fu: 1 }; else { const [X, Y] = seki(k.i); m = tatsu(k, X, Y, za.mh); m.s *= se(k) / 24 * (Y < za.my[0] ? .94 : 1); m.yaw = (za.cx - X) / 900; m.fu = 1; k.fx = X; k.fy = Y; }
    k.w = k.n === ko ? 40 : Math.min(26, za.a / 2); if (sugu || RM() || k.z == null) Object.assign(k, m, { b: null }); else k.b = { t: performance.now(), a: { x: k.x, z: k.z, s: k.s, yaw: k.yaw, fu: 1 }, m }; k.x0 = k.i; }
  dan.style.setProperty('--h', za.h + 'px'); dan.style.setProperty('--at', za.y - za.h - (/hachi|koumori/.test(SHU[ko].k) ? 14 : 0) + 'px'); dan.style.setProperty('--sl', za.sl + 'px');
  if (!SEKAI.gl) for (const k of SEKAI.kobito) { /* 立体が出ない時は、体も画で */ const im = k.im ||= (() => { const i = el('img', 'sh-im'); i.alt = ''; i.src = SG + `ko_${k.n}.webp?v=` + VD; dan.insertBefore(i, dan.children[1]); return i; })(), p = (k.n === ko ? za.h / se(k) : za.mh / 24) / 12; im.style.transform = `translate(${(k.n === ko ? za.cx : k.fx) - 240 * p}px,${(k.n === ko ? za.y : k.fy) - 400 * p}px) scale(${p})`; }
  dan.classList.toggle('dan2', N.length > 8); for (const b of fuda.children) { const k = SEKAI.kobito.find(k => k.n === b.dataset.n); b.hidden = b.dataset.n === ko; if (k && k.n !== ko) { b.style.left = k.fx + 'px'; b.style.top = k.fy + 'px'; b.style.width = Math.max(44, Math.min(za.a, 80)) + 'px'; } } }
/* 入れ替わる動き。大きな子は小さな子の所へ、えらんだ子は、まん中へ */
SEKAI.ugokasu = n => { for (const k of SEKAI.kobito) if (k.b) { const t = Math.min(1, (n - k.b.t) / 620), e = 1 - (1 - t) ** 3, { a, m } = k.b; for (const i in m) k[i] = a[i] + (m[i] - a[i]) * e; if (t >= 1) k.b = null; }
  /* 小さく跳ねる */ const k = SEKAI.kobito.find(k => k.n === ko); if (hane) { const t = Math.max(0, (n - hane) / 1000), u = t < .42 ? t / .42 : t < .66 ? (t - .42) / .24 : 0, a = t < .42 ? 1 : .28; k.y = 4 * u * (1 - u) * a * za.h * .13 * k.z / SEKAI.Fk()[2]; if (t > .66) { hane = 0; k.y = 0; } } };

/* 頭の上の線と、ことば。同じ子が続けて話す時は、線は残って、字だけがやわらかく替わる。線と字が出るのは、いちどに一人だけ */
let ht = 0, dare = null; const kugiri = (e, t) => { e.textContent = ''; for (const b of t.split(/(?<=[。？！])/)) { const o = el('span'); for (const s of b.split(/(?<=、|.……)/)) o.append(el('span', '', s)); e.append(o); } }; /* 文の切れ目、読点の順に折る */
const oki = n => { const k = SEKAI.kobito.find(k => k.n === n), t = k.fy - za.mh * Math.min(1.2, se(k) / 24) - (/hachi|koumori/.test(k.k) ? 8 : 0), u = za.dan2 ? Math.min(t, za.my[1] - za.mh - 2) : t; ks.style.cssText = `left:${k.fx}px;top:${t - 5}px;--kl:${t - u + (za.sp ? 12 : 17)}px`; kp.style.translate = ''; const w = kp.offsetWidth / 2, m = 16; kp.style.translate = Math.min(0, za.W - m - k.fx - w) + Math.max(0, m - k.fx + w) + 'px'; };
const dasu = (n, t) => { clearTimeout(ht); const o = n === ko, c = o ? 'sen' : 'ks', e = o ? hi : kj, onaji = dare === n && dan.classList.contains(c), rm = RM(), kaku = () => { kugiri(e, t); if (!o) { kn.textContent = SHU[n].na; oki(n); } else na.textContent = SHU[n].na; void e.offsetWidth; dan.classList.add(c); hi.classList.toggle('on', o); };
  if (onaji) { e.classList.remove('on'); if (!o) kj.style.opacity = 0; ht = setTimeout(() => { kj.style.opacity = ''; kaku(); }, rm ? 0 : 240); } else { const mae = dare; damaru(); ht = setTimeout(kaku, rm || !mae ? 0 : 200); } dare = n; };
const damaru = () => { clearTimeout(ht); dare = null; dan.classList.remove('sen', 'ks'); hi.classList.remove('on'); }, kesu = damaru;
/* 体を向ける：muku(だれ, だれへ)。muku(null, ±1)＝大きな子が、黙ってあたりを見る。muku()＝元へ */
const muku = (a, b) => { if (!SEKAI.gl || RM() || !dekita) return; const X = k => k.n === ko ? za.cx : k.fx, mu = (k, y) => { if (k.b || Math.abs((k.yaw || 0) - y) < .02) return; k.b = { t: performance.now(), a: { yaw: k.yaw || 0 }, m: { yaw: y } }; }, sagasu = n => SEKAI.kobito.find(k => k.n === n); if (a) { const p = sagasu(a), q = sagasu(b); if (p && q) mu(p, (X(q) > X(p) ? 1 : -1) * (a === ko ? .34 : .62)); } else if (b) mu(sagasu(ko), b * .34); else for (const k of SEKAI.kobito) if (k.n) mu(k, k.n === ko ? 0 : (za.cx - k.fx) / 900); };
const hanasu = (naka = SEKAI.ima === ko) => { if (!mieru || !dekita || !K[ko]) return; naka ? kt.sekai(ko, K[ko]) : kt.moto(ko, K[ko]); };

/* えらんだ子が、まん中へ。うしろは、いったん元の参道へ */
let kot = 0; SEKAI.enter = n => { if (!SHU[n] || SEKAI.nakama?.includes(n) === false || n === 'hito') return null; if (!dekita) { yotei = n; return true; } if (n === ko) return true; machi = 0; clearTimeout(nozoki); nozoki = hane = 0; kt.yame(); kesu(); SEKAI.modosu(motoO());
  const a = SEKAI.kobito.find(k => k.n === n), b = SEKAI.kobito.find(k => k.n === ko); [a.i, b.i] = [b.i, a.i]; ko = n; naraberu(); clearTimeout(kot); kotoba(n).then(() => { if (ko === n) kot = setTimeout(() => hanasu(), RM() ? 0 : 380); }); totonoe(); return true; };
SEKAI.leave = () => { machi = 0; if (SEKAI.ima === 'moto') return; SEKAI.modosu(motoO()); hanasu(); };
/* 触れた所を、波のはじまりに */
let tx = 0, ty = 0, machi = 0; const motoO = () => { const F = SEKAI.Fk(), z = ME * F[2] / (za.y - F[1]); return tx || ty ? [(tx - F[0]) / F[2] * z, ME - (ty - F[1]) / F[2] * z, z] : [0, .4, z]; };
/* 大きな子に触れると、その子の世界がひろがる。もう一度で、元の参道へ */
const fureta = (x, y) => { sasotta = true; if (nozoki) { clearTimeout(nozoki); nozoki = 0; if (SEKAI.ima === ko) return hanasu(true); } tx = x; ty = y; if (SEKAI.ima !== 'moto') return SEKAI.leave(); const n = ko, iku = () => { machi = 0; SEKAI.umu(n, motoO()); hanasu(true); }; if (SEKAI.yoi(n) && K[n]) return iku(); machi = n; SEKAI.hikaru(); sona(n).then(s => { if (machi === n && ko === n && s) iku(); }); };
/* 触れると変わる、の合図。最初の独り言のあと、いちどだけ小さく跳ねて、足もとに、その子の世界がふっとのぞいて閉じる */
let hane = 0, nozoki = 0, sasotta = false; const sasou = () => { if (sasotta || !mieru || RM() || !SEKAI.gl || SEKAI.ima !== 'moto' || SEKAI.nami >= 0 || !SEKAI.yoi(ko)) return; sasotta = true; const n = ko; hane = SEKAI.tm || performance.now(); setTimeout(() => { if (!mieru || ko !== n || SEKAI.ima !== 'moto' || SEKAI.nami >= 0) return; tx = ty = 0; SEKAI.umu(n, motoO()); nozoki = setTimeout(() => { nozoki = 0; if (SEKAI.ima === n) SEKAI.modosu(motoO()); }, 600); }, 380); };
const sona = n => Promise.all([SEKAI.sonaeru(n), kotoba(n)]).then(([s]) => s), kotoba = async n => K[n] ||= (await import(`../kotoba/${n}.js?v=32301e9`)).default;
/* 空いた時間に：いまの子ととなりの子は、すぐ出せるように。離れた子は、画をすてて、式だけ残す */
let tb = 0; const shizumaru = async () => { do await new Promise(r => setTimeout(r, 90)); while (SEKAI.yasumi || SEKAI.nami >= 0 || document.hidden); };
async function totonoe() { const me = ++tb, L = N.length, i = N.indexOf(ko), t = [ko]; for (let d = 1; d <= (SEKAI.sp ? 1 : 2); d++) t.push(N[(i + d) % L], N[(i - d + L) % L]); if (!SEKAI.yoi(ko)) await sona(ko); for (const n of t) if (!(SEKAI.yoi(n) && K[n])) { await shizumaru(); if (me !== tb) return; await sona(n); } SEKAI.nokosu(t); for (const n of N) if (!SEKAI.yoi(n)) { await shizumaru(); if (me !== tb) return; await Promise.all([SEKAI.shimau(n), kotoba(n)]).catch(() => 0); } }
const tonari = d => { const L = N; tx = ty = 0; SEKAI.enter(L[(L.indexOf(ko) + d + L.length) % L.length]); };

SEKAI.oku = async (h, { hajime = 'bun', zukan = null, takasa: tk = null } = {}) => { if (hako) return SEKAI; hako = h; takaH = tk; dan = el('div', 'sh'); dan.dataset.dai = 'shiro'; const cv = el('canvas'); cv.setAttribute('aria-hidden', 'true');
  const t = el('div', 'sh-t'); na = el('h2', 'sh-na'); ks = el('div', 'sh-s'); ks.setAttribute('aria-hidden', 'true'); kp = el('p'); kn = el('small'); kj = el('b'); kp.append(kn, kj); ks.append(el('i'), kp); hi = el('p', 'sh-hi'); hi.setAttribute('aria-live', 'polite'); hi.setAttribute('aria-atomic', 'true'); sen = el('i', 'sh-sen'); t.append(na, hi); fuda = el('div', 'sh-ko');
  const ya = (c, x, d) => { const b = bo('sh-ya ' + c, '', () => tonari(d)); b.setAttribute('aria-label', x); b.innerHTML = `<svg viewBox="0 0 24 44" width="24" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d < 0 ? 'M17 9 7 22l10 13' : 'M7 9l10 13L7 35'}"/></svg>`; return b; };
  const o = bo('sh-o', '', e => { const r = hako.getBoundingClientRect(); e.detail ? fureta(e.clientX - r.left, e.clientY - r.top) : fureta(za.cx, za.y - za.h * .5); }); o.setAttribute('aria-label', 'この子の世界をひらく、とじる');
  dan.append(cv, sen, t, ks, o, ya('hd', '前のこびっと', -1), ya('mg', '次のこびっと', 1), fuda); if (zukan) { const a = el('a', 'sh-zu', 'こびっと図鑑'); a.href = zukan; dan.append(a); } hako.append(dan);
  const nakama = document.documentElement.dataset.sekaiNakama?.split(' ') || Object.keys(SHU); N = JUN.filter(n => nakama.includes(n)); SEKAI.hiroge = (W, H, as) => Math.max(takaH?.() || H, W / as) * 1.05; ko = N.includes(yotei || hajime) ? yotei || hajime : N[0]; SEKAI.moto = true; SEKAI.yoranai = true;
  await Promise.all([kotoba(ko), SEKAI.hajime({ canvas: cv, hako: dan, nakama: N, osoku: true, hajime: ko, kobito: N.map(n => ({ n, k: SHU[n].k })) })]);
  if (!SEKAI.gl) await seYomu(); if (!SEKAI.kobito.length) SEKAI.kobito = N.map(n => ({ n, k: SHU[n].k })); kt = SEKAI.kt = new Kataru({ dasu, damaru, muku, nakama: N }); kt.kugiri = () => setTimeout(sasou, 350); let i = 0; for (const n of N) { const k = SEKAI.kobito.find(k => k.n === n); k.i = n === ko ? -1 : i++; }
  for (const n of N) { const b = bo('', '', () => { tx = ty = 0; SEKAI.enter(n); }); for (const e of ['pointerenter', 'pointerdown', 'focus']) b.addEventListener(e, () => dekita && sona(n)); b.dataset.n = n; b.setAttribute('aria-label', SHU[n].na); b.append(el('span', '', SHU[n].na)); fuda.append(b); }
  haichi(); naraberu(true); SEKAI.on('oki', () => { haichi(); naraberu(true); if (dare && dare !== ko) oki(dare); }); await nap(); dekita = true; dan.classList.add('on'); dan.classList.toggle('nogl', !SEKAI.gl); kiku(cv); SEKAI.on('ochita', async () => { const c = SEKAI.cv.cloneNode(); SEKAI.cv.replaceWith(c); SEKAI.cv = c; kiku(c); await seYomu(); dan.classList.add('nogl'); SEKAI.oki(); SEKAI.shizuka(); naraberu(true); });
  /* 段に入ったら話しはじめる。出たら、元の参道へもどしておく */
  new IntersectionObserver(L => { const m = L.at(-1).intersectionRatio > .55; if (m === mieru) return; mieru = m; if (m) hanasu(); else { kt.yame(); kesu(); } }, { threshold: [0, .55, .6] }).observe(hako); SEKAI.on('yasumi', y => { if (y) { machi = 0; SEKAI.modosu(null); } });
  if (yotei && yotei !== ko) SEKAI.enter(yotei); totonoe(); return SEKAI; };
const seYomu = async () => { KG = await fetch(SG + 'ko.json?v=' + VD).then(r => r.json()).catch(() => ({})); };
/* 世界の中の場所に触れたら、そこで受けとったことを話す */
const kiku = cv => { cv.addEventListener('click', e => { const r = hako.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (SEKAI.ima === 'moto' || SEKAI.nami >= 0) return; SEKAI.koko(x, y); SEKAI.hikaru(); SEKAI.sawari(SEKAI.fu); SEKAI.okuru('furu', SEKAI.fu); }); };
/* 字の白と墨は、ひろがりが字の所へ届くころに替える */
let dt = 0; SEKAI.on('kawaru', d => { if (!dan) return; dan.dataset.sekai = d.na; clearTimeout(dt); dt = setTimeout(() => { dan.dataset.dai = d.na === 'moto' || d.dai === 'shiro' ? 'shiro' : 'sumi'; }, SEKAI.nami < 0 || RM() ? 0 : 620); });
export { SEKAI };
