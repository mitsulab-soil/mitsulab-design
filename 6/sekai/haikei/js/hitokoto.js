/* © mitsulab. 触れた時の一言。その章で、その子が受けとった物を、一文だけ。字だけで、こびっとの近くに二、三秒。 */
const K = {
  bun: { '': '空のもようで、帰り道がわかる。', kaihatsu: '朱い門が、暗くしずんで見える。', ongaku: '赤いのれんが、暗い布に見える。' },
  kou: { '': '声が返ってきた所だけ、形になる。', kaihatsu: '欄干から、声がすぐ返ってきた。', shippitsu: '海からは、声がほとんど返ってこない。', seisaku: 'ビルの壁から、声がまっすぐ返ってきた。' },
  mimi: { '': '一本の木の中だけを、ふるえがのぼる。' },
  kun: { '': 'さっき通った人が、まだここにいる。' },
  aoi: { '': '影をさかのぼると、どの木のものか、わかる。' },
};
let e = null, t = 0;
export const kotoba = (n, s) => K[n]?.[s] || K[n]?.[''] || '';
/* 墨の字は、明るい世界が届いてから出す（osoku ミリ秒）。白い字は、すぐ */
export function hitokoto(n, sho, x, y, sp, sumi, osoku = 0) {
  clearTimeout(t); if (e) { const o = e; e = null; o.style.opacity = 0; setTimeout(() => o.remove(), 450); } const k = n && kotoba(n, sho); if (!k) return;
  e = document.createElement('p'); e.className = 'hkt'; e.setAttribute('role', 'status'); e.textContent = k; e.style.cssText = `position:fixed;z-index:6;margin:0;left:0;top:0;pointer-events:none;width:max-content;text-wrap:balance;word-break:auto-phrase;font:400 ${sp ? 15 : 17}px/1.5 M,"Hiragino Mincho ProN","Yu Mincho",serif;letter-spacing:.04em;opacity:0;transition:opacity .28s`; e.style.color = sumi ? '#23232e' : '#fffdf6'; e.style.textShadow = sumi ? '0 0 3px rgba(255,252,244,.95),0 0 9px rgba(255,252,244,.9)' : '0 1px 2px rgba(20,18,16,.8),0 0 7px rgba(20,18,16,.6)'; document.body.append(e);
  /* 場所：前書きと札の、左右の線の中。こびっとの右・左・上のうち、前書きにも札の字にも重ならない所。入らなければ二行に */
  const S = document.getElementById(sho), f = S?.querySelector(`.fko[data-ko="${n}"]`)?.getBoundingClientRect() || { left: x - 28, right: x + 28, top: y - 60, bottom: y }, H = [S?.querySelector('.fudas'), S?.querySelector('header')].filter(Boolean).map(q => { const c = [...q.children].map(a => a.getBoundingClientRect()).filter(a => a.width); return c.length ? [Math.min(...c.map(a => a.left)), Math.max(...c.map(a => a.right))] : [0, innerWidth]; }), m = sp ? 14 : 22, L = Math.max(m, ...H.map(h => h[0])), R = Math.min(innerWidth - m, ...H.map(h => h[1])), hd = S?.querySelector('header')?.getBoundingClientRect(), fd = (S?.querySelector(`.fd:has(.fko[data-ko="${n}"]) .fuda`) || S?.querySelector('.fudas .fuda'))?.getBoundingClientRect(), T = [...(S?.querySelectorAll('h2,.jo,.fuda,.fko') || [])].map(q => q.getBoundingClientRect());
  let best = null; for (const [i, mw, X] of [[0, R - f.right - 6, () => f.right + 6], [1, f.left - 6 - L, w => f.left - 6 - w], [2, R - L, w => Math.max(L, Math.min(R - w, (f.left + f.right) / 2 - w / 2))]]) { if (mw < 90) continue; e.style.maxWidth = mw + 'px'; const w = e.offsetWidth, h = e.offsetHeight, l = X(w), ue = i === 2 ? f.top - h - 2 : Math.min(f.bottom - h * .5, (fd ? fd.top : f.bottom) - h - 5), P = [ue, i === 2 ? ue - 8 : ue - 6]; for (const o of P) { const s = (o < 58 ? 1e5 : 0) + T.reduce((s, q) => s + Math.max(0, Math.min(l + w, q.right) - Math.max(l, q.left)) * Math.max(0, Math.min(o + h, q.bottom) - Math.max(o, q.top)), 0) + i * 3 + (h > 32 ? 8 : 0); if (!best || s < best[0]) best = [s, l, o, mw]; } }
  if (!best) return; e.style.maxWidth = best[3] + 'px'; e.style.transform = `translate(${Math.round(best[1])}px,${Math.round(best[2])}px)`; const y0 = scrollY, o = e; e.offsetWidth; const d = sumi ? osoku : 0; if (d) e.style.transitionDelay = d + 'ms'; e.style.opacity = 1; if (d) setTimeout(() => o.style.transitionDelay = '0s', d + 40); const s = () => { if (o !== e) return removeEventListener('scroll', s); o.style.top = y0 - scrollY + 'px'; }; addEventListener('scroll', s, { passive: true }); t = setTimeout(() => hitokoto(null), 2900 + d);
}
