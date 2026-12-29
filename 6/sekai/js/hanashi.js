/* © mitsulab. こびっとと話す欄と、code の欄。
   ことばは、いま触れた場所で、その子の内部モデルが受けとった値から作る。書いた字は、この頁の外へ送らず、残さない。 */
import { SEKAI, SHU, NAMAE } from './sekai.js';
import { RONBUN } from '../model/ronbun.js';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
/* 書かれた字を、話の種類へ。@ は、景色の中のその場所を受けとりに行く */
const KOTOBA = [
  [/鳥居|とりい/, '@鳥居'], [/灯籠|とうろう|灯り|ランプ|あかり/, '@灯籠'], [/落ち葉|おちば|枯れ葉/, '@落ち葉'], [/影|かげ/, '@影'], [/日なた|ひなた/, '@日なた'], [/空|そら|雲/, '@空'], [/石|いし/, '@石'], [/葉|はっぱ/, '@葉'], [/木|幹|枝|けやき|欅/, '@木'], [/道|みち|地面|足もと/, '@道'],
  [/雨|しずく|水/, 'mizu'], [/声|呼ぶ|呼ん/, 'koe'], [/土|根っこ/, 'tsuchi'], [/猫|ねこ/, 'neko'], [/きのこ|キノコ|菌/, 'kinoko'],
  [/だれが通|誰が通|だれか/, 'dareka'], [/となり|隣/, 'tonari'],
  [/ほんとうに|たしか/, 'tashika'], [/どうして|なぜ|なんで|ほんと|本当|根拠|論文|研究/, 'moto'], [/菜の花|花|はな|蜜/, '@花'],
  [/届かな|とどかな|見えな|聞こえな|受けとれな|苦手/, 'nai'], [/届|とど|見え|聞こえ|受けと|感じ|どんな世界/, 'todoku'], [/大事|だいじ|大切|好き|すき|ほしい|探/, 'daiji'], [/目|眼/, 'me'], [/帰|巣|太陽|向き|方角/, 'kaeru'],
  [/赤|朱|紅/, 'aka'], [/音|声|歌|うるさ|静か/, 'oto'], [/匂|にお|香|くさ/, 'nioi'], [/虫|むし|蛾/, 'mushi'], [/すきま|ぶつか|よけ|飛/, 'sukima'], [/ふるえ|振動|ゆれ|風/, 'furue'], [/つなが|関係/, 'tsunagari'], [/数|測/, 'kazu'],
  [/外で|確かめ|試/, 'soto'], [/だれ|誰|名前|何者|あなたは|きみは|君は/, 'dare'], [/うれし|悲し|怖|こわ|さみし|気持|心|意識|楽し|しあわせ|痛/, 'kimochi'], [/何時|いつ|時間|季節|冬|夏|春|秋|今日/, 'toki'], [/モデル|code|コード|プログラム|しくみ|仕組/i, 'code'], [/ありがと|すごい|きれい|おもしろ|いいね/, 'arigato'], [/人|ひと|わたし|私|ぼく/, 'hito'],
];
const BASHO = { 鳥居: g => g === 32, 灯籠: g => g > 32 && g < 40, 落ち葉: g => g === 7, 影: g => g === 1 || g === 2, 日なた: g => g === 1, 空: () => 1, 石: g => g === 5, 葉: g => g === 8, 木: g => g > 15 && g < 32, 道: g => g === 1 };

export class Hanashi {
  /* naka＝頁の中に置いた時。閉じない、景色を動かさない、頁の送りを止めない */
  constructor({ oya = document.body, naka = false } = {}) {
    this.naka = naka; this.K = {}; const r = this.r = el('section', naka ? 'hn hn-naka' : 'hn'); r.hidden = true; r.setAttribute('aria-label', 'こびっとと話す');
    const h = el('header', 'hn-h'); this.h2 = el('h2'); this.tj = el('button', 'hn-x', '人の世界へ帰る'); this.tj.type = 'button'; this.tj.onclick = () => SEKAI.leave(); h.append(this.h2, this.tj);
    this.tsu = el('div', 'hn-t'); this.tsu.setAttribute('aria-hidden', 'true');
    this.log = el('div', 'hn-l'); this.log.setAttribute('role', 'log'); this.log.setAttribute('aria-live', 'polite'); this.log.tabIndex = 0;
    this.toi = el('div', 'hn-q'); const f = this.fo = el('form', 'hn-f'), i = this.i = el('input'); i.type = 'text'; i.maxLength = 60; i.autocomplete = 'off'; i.enterKeyHint = 'send'; i.placeholder = 'ことばで聞く'; i.setAttribute('aria-label', 'ことばで聞く'); f.append(i, el('button', '', '聞く')); f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (t) { i.value = ''; SEKAI.ask(t); } };
    this.co = el('div', 'hn-c'); this.co.hidden = true; this.co.tabIndex = 0;
    this.cb = el('button', 'hn-b', 'code'); this.cb.type = 'button'; this.cb.onclick = () => this.code(this.co.hidden);
    r.append(...(naka ? [] : [this.tsu, h]), this.log, this.toi, f, this.co, this.cb); oya.append(r); if (!naka) { this.yubi(); this.moji(); }
    SEKAI.on('enter', d => this.hiraku(d.na)).on('leave', () => this.tojiru()).on('ask', d => this.kiku(d.bun)).on('furu', b => this.fureta(b)).on('ashi', d => this.ashi(d.kazu)).on('kazu', () => { this.v = this.ima(); this.kakikae(); }); }
  get sp() { return SEKAI.W <= 840; }
  async hiraku(n) { this.n = n; const s = SHU[n]; clearTimeout(this.ot); this.h2.textContent = s.na; this.r.hidden = false; this.r.dataset.n = n; this.log.textContent = this.toi.textContent = ''; this.kx = this.k = null; this.code(false); this.tj.textContent = n === 'hito' ? '閉じる' : '人の世界へ帰る'; requestAnimationFrame(() => this.r.classList.add('on')); if (!this.naka) SEKAI.zuM = this.sp ? -Math.round(SEKAI.H * .31) : 0; this.yoko();
    const k = this.K[n] ||= (await import(`../kotoba/${n}.js`)).default; if (this.n !== n) return; this.k = k; this.tsukatta ||= {}; this.tk = this.tsukatta[n] ||= new Map; this.ks ??= 0; this.mae = null; const o = SEKAI.O || [0, 0, 4], g = SEKAI.ba.cam; SEKAI.fu = SEKAI.ba.koko(g.hx + o[0] / o[2] * g.f / g.as, Math.min(.98, g.hy + 1.542 / o[2] * g.f)); this.v = this.ima(); this.iu(this.erabu('hajime', k.hajime)); this.toiire(); }
  tojiru() { this.n = null; this.r.classList.remove('on'); SEKAI.zuM = SEKAI.zxM = 0; clearTimeout(this.ot); setTimeout(() => { if (!this.n) this.r.hidden = true; }, 430); }
  /* 欄が出た分だけ、景色を左へ寄せる（鳥居を、見えている所のまん中に） */
  yoko() { if (!this.naka) SEKAI.zxM = this.sp ? 0 : -Math.round(Math.min(this.r.classList.contains('code') ? 560 : 400, SEKAI.W * .49) / 2); }
  ima() { const w = SEKAI.yomitoru(SEKAI.fu); w.mae = this.mae; return w; }
  /* 同じ言い方は、つづけて使わない。いちばん前に使った物から */
  erabu(k, L, t) { let i = 0, b = 1e9; L.forEach((f, j) => { const x = this.tk.get(k + j) || 0; if (x < b) { b = x; i = j; } }); this.tk.set(k + i, ++this.ks); return L[i](this.v, t); }
  gyo(na, t, c) { const p = el('p', c); p.append(el('b', '', na), el('span', '', t)); this.log.append(p); while (this.log.children.length > 40) this.log.firstChild.remove(); this.naka ? this.soroeru() : this.log.scrollTop = this.log.scrollHeight; }
  /* いま入る分だけを、話の切れ目から見せる（行の途中で切れないように） */
  soroeru() { const L = [...this.log.children], g = this.log, q = getComputedStyle(g); if (g.hidden) return; g.style.flex = g.style.marginBottom = ''; if (this.sp) { const l = parseFloat(q.lineHeight), n = Math.max(1, Math.floor((g.clientHeight + 1) / l)); g.style.flex = `0 0 ${n * l}px`; g.style.marginBottom = 'auto'; } const h = g.clientHeight - parseFloat(q.paddingTop) - parseFloat(q.paddingBottom), z = L.at(-1); if (!z || !h) return; for (const p of L) p.style.minHeight = ''; const so = p => p.offsetTop - L[0].offsetTop, e = so(z) + z.offsetHeight; let i = L.length - 1; while (i > 0 && e - so(L[i - 1]) <= h + 1) i--; z.style.minHeight = Math.max(0, h - so(z) + so(L[i])) + 'px'; g.scrollTop = so(L[i]); }
  iu(t) { this.gyo(SHU[this.n].na, t); }
  fureta() { if (!this.n || !this.k) return; clearTimeout(this.ot); this.mae = this.v; this.v = this.ima(); if (!(this.k.ashi && SEKAI.tdT && performance.now() - SEKAI.tdT < 300)) this.iu(this.bashoBun()); this.kakikae(); }
  /* 大きなその子に触れた時：ひとこと、話す */
  hitori() { if (this.k) this.iu(this.erabu('hajime', this.k.hajime)); }
  /* クン：足あとを、一つずつたどりながら話す */
  ashi(n) { const L = this.k?.ashi?.[n]; if (!L) return; this.v = this.ima(); this.iu(this.erabu('ashi' + n, L)); this.kakikae(); }
  bashoBun() { const k = this.k, b = k.basho.map(b => [b.w(this.v) - (this.bk === b.k ? .35 : 0), b]).sort((a, b) => b[0] - a[0])[0][1], onaji = this.bk === b.k; this.bk = b.k; this.fk = (this.fk || 0) + 1; const t = this.erabu(b.k, b.b); return this.mae && (onaji || this.fk % 3 === 0) && k.kuraberu ? (k.kuraberu(this.v) || '') + t : t; }
  toiire() { const L = this.k.toi; this.ti = (this.ti || 0) % L.length; this.toi.textContent = ''; for (let i = 0; i < 3; i++) { const j = (this.ti + i) % L.length, q = L[j], b = el('button', '', q[0]); b.type = 'button'; b.onclick = () => { this.ti = j + 1; this.gyo('あなた', q[0], 'hn-a'); this.kotaeru(q[1], q[0]); this.toiire(); }; this.toi.append(b); } this.toi.scrollLeft = 0; if (this.naka) this.soroeru(); }
  kiku(t) { if (!this.k) return; this.gyo('あなた', t, 'hn-a'); const m = [...(this.k.kotoba || []), ...KOTOBA].find(([r, k]) => r.test(t) && (k[0] === '@' || this.k.kotae[k])); this.kotaeru(m ? m[1] : 'wakaranai', t.length > 14 ? t.slice(0, 14) + '…' : t); }
  kotaeru(k, t) { clearTimeout(this.ot); this.ot = setTimeout(() => { if (!this.n) return; if (k[0] === '@') { const p = this.sagasu(k.slice(1)); if (p) { this.mae = this.v; if (k !== '@花' && SEKAI.yoM > 1) SEKAI.chikazuku(false); SEKAI.fu = SEKAI.ba.koko(...p, k === '@花' ? 7 : 1); SEKAI.hikaru(); if (k !== '@花') SEKAI.sawari(SEKAI.fu); this.v = this.ima(); this.kakikae(); return this.iu(this.bashoBun()); } k = 'wakaranai'; } this.iu(this.erabu(k, this.k.kotae[k] || this.k.kotae.wakaranai, t)); }, 260); }
  /* 景色の中で、ことばの指す所をさがす */
  sagasu(n) { if (n === '花') return this.sagasuHana(); const ba = SEKAI.ba; ba.tame(); const { w, h, dt: [, K, M] } = ba, T = BASHO[n], C = [];
    for (let y = 4; y < h - 4; y += 4) for (let x = 4; x < w - 4; x += 4) { const g = M[(y * w + x) * 4], so = K[((y + h) * w * 2 + x) * 4], hi = K[(y * w * 2 + x) * 4], X = SEKAI.ox + SEKAI.zxM + x / w * SEKAI.PW0, Y = (SEKAI.H - SEKAI.PH0) / 2 + SEKAI.zuM + y / h * SEKAI.PH0; if (X < 10 || Y < 60 || (SEKAI.mado ? X > SEKAI.mado[0] || Y > SEKAI.mado[1] : X > SEKAI.W - (this.sp ? 10 : 430) || Y > SEKAI.H * (this.sp ? .52 : .96))) continue; if (n === '空' ? so > 250 : so < 60 && T(g) && (n !== '影' || hi < 45) && (n !== '日なた' || hi > 105)) C.push([x / w, y / h]); }
    return C.length ? C[Math.floor(C.length * (.3 + .4 * Math.random()))] : null; }

  /* 菜の花へ近づき、花のまんなかか花びらをさす */
  sagasuHana() { const ba = SEKAI.ba, J = ba.hanaD(); if (!J) return null; if (SEKAI.yoM === 1) SEKAI.chikazuku(); const b = ba.jb, naka = !(this.nk = !this.nk), [K, H] = J.D; let r = null, m = -1;
    /* 花らしい点を二百ほど拾い、まんなか（紫外を返さない）か、花びら（よく返す）の、いちばんはっきりした所をえらぶ */
    for (let i = 0; i < 9000 && m < 9; i++) { const x = 6 + Math.floor(Math.random() * (J.w - 12)), y = 4 + Math.floor(Math.random() * J.h * .55), q = (y * J.w + x) * 4; if (K[q + 3] < 250 || K[q] < 170 || K[q + 2] > 110 || H[q] < 110) continue; const u = b[0] + (x + .5) / J.w * (b[2] - b[0]), v = b[1] + (y + .5) / J.h * (b[3] - b[1]), a = ba.hanaKoko(u, v, 2); if (a.f < .8 || a.R[0] < .35) continue; const t = naka ? a.R[1] - a.U * 3 : a.U; if (t > m) { m = t; r = [u, v]; } }
    return r; }

  /* ── code ── 動いている class の字そのもの。朱の数は、いま触れた場所の値 */
  code(on) { this.co.hidden = !on; for (const e of [this.log, this.toi, this.fo]) e.hidden = on; this.cb.textContent = on ? '話にもどる' : 'code'; this.cb.lang = on ? 'ja' : 'en'; this.cb.setAttribute('aria-expanded', on); this.r.classList.toggle('code', on); if (this.n) this.yoko(); if (this.naka && !on) this.soroeru(); if (on) this.kakikae(1); }
  kakikae(hajime) { if (this.co.hidden) return; const s = SEKAI.S.find(s => s.n === this.n), src = s.R.src, tr = SEKAI.tadoru(), T = new Map, kz = Object.entries(s.R.kazu), y = this.co.scrollTop, gy = i => src.slice(0, i).split('\n').length - 1;
    const f = v => Array.isArray(v) ? v.map(f).join('  ') : typeof v === 'boolean' ? (v ? 'はい' : 'いいえ') : Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2); tr.L.forEach(l => T.set(gy(l.i), f(l.v)));
    this.co.textContent = ''; const a = el('p', 'hn-n'); a.append(el('b', '', NAMAE), el('span', '', '右の数は、いま触れた場所の値。下線の数は、替えられます。')); this.co.append(a); const pre = el('div', 'hn-p'); let p = 0;
    src.split('\n').forEach((g, n) => { const l = el('div', 'g'), ind = g.match(/^ */)[0].length, body = g.slice(ind), cm = body.indexOf('//'), ma = cm < 0 ? body : body.slice(0, cm), c = el('code'), k = kz.find(([, z]) => z.i >= p && z.i < p + g.length); l.style.setProperty('--i', ind);
      const put = t => t.split(/(\b(?:class|extends|const|return|this|new)\b)/).forEach(x => x && c.append(/^(class|extends|const|return|this|new)$/.test(x) ? el('em', '', x) : x));
      if (k) { const [nm, z] = k, o = z.i - p - ind, b = el('button', 'kz', String(+(+SEKAI.world[nm]).toFixed(3))); b.type = 'button'; b.setAttribute('aria-label', `${nm} の数を替える`); b.onclick = () => { this.kx = this.kx === nm ? null : nm; this.kakikae(); }; put(ma.slice(0, o)); c.append(b); put(ma.slice(o + z.n)); l.classList.toggle('ka', SEKAI.world[nm] !== z.v); } else put(ma);
      if (cm >= 0) c.append(el('i', '', body.slice(cm))); l.append(c); if (T.has(n)) l.append(el('output', '', T.get(n))); if (k && this.kx === k[0]) l.append(this.tsumami(k[0], k[1].v)); pre.append(l); p += g.length + 1; });
    /* 世界は、この行から始まる（hajimeru の中の、その行を出している） */
    const w = el('div', 'g w'), c = el('code'), [x0, x1] = /world\s*=\s*new[^;]+;/.exec(s.hajimeru.toString())[0].split('new'); c.append(x0, el('em', '', 'new'), x1); w.append(c); pre.append(w); this.co.append(pre);
    const b = el('button', 'hn-r', 'この行を、もう一度うごかす'); b.type = 'button'; b.onclick = () => { this.kx = null; SEKAI.umu(this.n, SEKAI.O || [0, 0, 4]); this.v = this.ima(); this.kakikae(); }; this.co.append(b); this.moto(); this.co.scrollTop = hajime ? 0 : y; }
  /* もとにした論文 */
  moto() { const L = SEKAI.S.find(s => s.n === this.n)?.ronbun || RONBUN[this.n]; if (!L) return; const d = el('div', 'hn-m'); d.append(el('h3', '', 'もとにした論文')); for (const r of L) { const p = el('p'), a = el('a', '', r.t); a.href = r.u; a.target = '_blank'; a.rel = 'noopener'; a.lang = 'en'; p.append(el('b', '', r.d), a, el('span', '', `${r.a}（${r.y}）${r.j}`)); d.append(p); } this.co.append(d); }
  tsumami(k, v0) { const d = el('span', 'tm'), i = el('input'), m = el('button', '', 'もとの数'); i.type = 'range'; i.min = 0; i.max = Math.max(v0 * 2, .2); i.step = 'any'; i.value = SEKAI.world[k]; i.setAttribute('aria-label', k); i.oninput = () => { SEKAI.world[k] = +i.value; SEKAI.kazu(SEKAI.S.find(s => s.n === this.n), SEKAI.world); this.atai(); }; i.onchange = () => SEKAI.kaeru(k, +i.value); m.type = 'button'; m.onclick = () => SEKAI.kaeru(k, v0); d.append(i, m); return d; }
  /* 数を動かしている間は、値だけを書きかえる（つまみを離さない） */
  atai() { const s = SEKAI.S.find(s => s.n === this.n), src = s.R.src, G = [...this.co.querySelectorAll('.hn-p .g')], f = v => Array.isArray(v) ? v.map(f).join('  ') : Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2); SEKAI.tadoru().L.forEach(l => { const o = G[src.slice(0, l.i).split('\n').length - 1]?.querySelector('output'); if (o) o.textContent = f(+l.v === l.v ? l.v : l.v); }); const b = this.co.querySelector('.tm')?.parentElement.querySelector('.kz'); if (b) b.textContent = String(+(+SEKAI.world[this.kx]).toFixed(2)); }

  /* スマホ：文字を打つ板が出たら、欄をその上へ。入力欄と、最後のことばが隠れないように */
  moji() { const v = window.visualViewport; if (!v) return; const f = () => { const k = this.sp && this.n && document.activeElement === this.i ? Math.max(0, innerHeight - v.height - v.offsetTop) : 0, on = k > 90; this.r.classList.toggle('utsu', on); this.r.style.bottom = on ? k + 'px' : ''; this.r.style.height = on ? Math.round(Math.min(v.height * .66, 300)) + 'px' : ''; if (this.n && this.sp) SEKAI.zuM = -Math.round(SEKAI.H * (on ? .36 : .31)) + (on ? Math.round(v.offsetTop) : 0); this.log.scrollTop = this.log.scrollHeight; }; v.addEventListener('resize', f); v.addEventListener('scroll', f); this.i.addEventListener('blur', () => setTimeout(f, 60)); this.i.addEventListener('focus', () => setTimeout(f, 60)); }
  /* スマホ：上のつまみを下へ引くと、閉じて人の世界へ */
  yubi() { let y0 = null, d = 0; const s = e => { if (!this.sp) return; y0 = e.clientY; d = 0; e.currentTarget.setPointerCapture(e.pointerId); this.r.style.transition = 'none'; }, m = e => { if (y0 === null) return; d = Math.max(0, e.clientY - y0); this.r.style.transform = `translateY(${d}px)`; }, u = () => { if (y0 === null) return; y0 = null; this.r.style.transition = this.r.style.transform = ''; if (d > 70) SEKAI.leave(); };
    for (const t of [this.tsu, this.h2]) { t.addEventListener('pointerdown', s); t.addEventListener('pointermove', m); t.addEventListener('pointerup', u); t.addEventListener('pointercancel', u); } }
}
