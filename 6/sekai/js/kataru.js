/* © mitsulab. こびっとの独り言と会話。
   独り言は kotoba/hitorigoto.js（元の参道で／その子の世界で）と、内部モデルがいま受けとった値から選ぶ kotoba/名前.js。会話は kotoba/kaiwa.js。
   しゃべり通しにしない：ひとこと → 黙って見ている → ひとこと → 黙る → 会話 → 黙る … */
import { SEKAI } from './sekai.js?v=32301e9';
import H1 from '../kotoba/hitorigoto.js?v=32301e9';
import H2 from '../kotoba/hitorigoto_b.js?v=32301e9';
import H3 from '../kotoba/hitorigoto_c.js?v=32301e9';
import K1 from '../kotoba/kaiwa.js?v=32301e9';
import K2 from '../kotoba/kaiwa_b.js?v=32301e9';
import K3 from '../kotoba/kaiwa_c.js?v=32301e9';
const HI = { ...H1, ...H2, ...H3 }, KA = [...K1, ...K2, ...K3];
const BASHO = { 空: () => 1, 木: g => g > 15 && g < 32, 道: g => g === 1, 鳥居: g => g === 32, 影: g => g === 1 || g === 2, 日なた: g => g === 1, 落ち葉: g => g === 7, 石: g => g === 5, 灯籠: g => g > 32 && g < 40, 葉: g => g === 8 };
export class Kataru {
  /* dasu(だれ, ことば)＝線と字を出す、damaru()＝引く、muku(だれ, だれへ)＝体を向ける */
  constructor({ dasu, damaru, muku, nakama }) { Object.assign(this, { dasu, damaru, muku, nakama }); this.T = new Map; this.ks = 0; this.i = 0; this.km = 0;
    SEKAI.on('furu', () => { if (!this.k || !this.naka) return; const m = this.v; this.v = this.ima(); this.v.mae = m; if (this.k.ashi && SEKAI.tdT && performance.now() - SEKAI.tdT < 300) { this.L = []; return; } this.muku(); this.iu(this.basho(true)); })
      .on('ashi', d => { const L = this.k?.ashi?.[d.kazu]; if (!L || !this.naka) return; this.v = this.ima(); const t = this.erabu('ashi' + d.kazu, L); d.kazu === 1 ? this.iu(t) : (this.L.push(...this.kiru(t)), this.ma && this.tsugi()); }); }
  ima() { return SEKAI.yomitoru(SEKAI.fu); }
  mada(k) { return this.T.get(k) || 0; }
  /* 同じ言い方は、つづけて使わない。いちばん前に使った物から（同じ古さなら、並びの順） */
  erabu(k, L) { let i = 0, b = 1e9; k = this.n + k; L.forEach((f, j) => { const x = this.mada(k + j); if (x < b) { b = x; i = j; } }); this.T.set(k + i, ++this.ks); return typeof L[i] === 'string' ? L[i] : L[i](this.v); }
  /* 二行に入る長さに、文の切れ目で分ける */
  /* 二行に入る長さに分ける。gyou＝読点のまとまりごとに詰めた時の行の数、wari＝読点で、まん中に近い所から分ける */
  gyou(s, M) { const tsume = (A, na) => { let g = 1, c = 0; for (const b of A) { const l = b.length; if (c + l <= M) c += l; else { g += (c ? 1 : 0) + na(b) - 1; c = l > M ? M : l; } } return g; }; return tsume(s.split(/(?<=[。？！])/), b => b.length <= M ? 1 : tsume(b.split(/(?<=、)/), q => Math.ceil(q.length / M))); }
  wari(s, M, n) { if (this.gyou(s, M) <= n) return [s]; const T = [...s.matchAll(/、(?!$)/g)].map(m => m.index + 1), c = i => (this.gyou(s.slice(0, i), M) > n) + (this.gyou(s.slice(i), M) > n), t = T.sort((a, b) => c(a) - c(b) || Math.abs(a - s.length / 2) - Math.abs(b - s.length / 2))[0]; return t ? [...this.wari(s.slice(0, t), M, n), ...this.wari(s.slice(t), M, n)] : [s]; }
  kiru(t) { const O = [], M = SEKAI.semai ? 16 : 22; for (const s of t.split(/(?<=[。？！])(?!$)/).map(s => s.trim()).filter(Boolean).flatMap(s => this.wari(s, M, 2))) { const z = O.at(-1); if (z && this.gyou(z + s, M) <= 2) O[O.length - 1] = z + s; else O.push(s); } return O; }
  nagasa(t) { return Math.min(5200, Math.max(2700, 1700 + t.length * 105)); }
  mato(ms, f) { clearTimeout(this.t); this.t = setTimeout(f, ms); }
  iu(t) { this.L = this.kiru(t); this.ma = 0; this.tsugi(); }
  /* 言いのこしがあれば続け、無ければ黙って見ている */
  tsugi() { const t = this.L.shift(); if (t) { this.ma = 0; this.dasu(this.n, t); return this.mato(this.nagasa(t), () => this.tsugi()); } this.shizuka(); }
  shizuka(ms = 3200 + Math.random() * 3000) { this.ma = 1; this.damaru(); this.kugiri?.(); this.muku(null, Math.random() < .5 ? -1 : 1); this.mato(ms, () => this.hajimeru()); }
  hajimeru() { this.muku(); const j = ++this.j; if (j % 3 === 2 && this.kaiwa()) return; this.iu(this.naka ? j % 2 ? this.erabu('naka', HI[this.n]?.naka || this.k.hajime) : this.jibun() : this.erabu('moto', HI[this.n]?.moto || [this.k.moto || this.k.hitokoto])); }
  /* 会話：大きな子の入った組を多めに。四回に一回は、足もとの二人だけで */
  kaiwa(i0) { const B = KA.map((c, i) => ({ ...c, i, a: c.L.some(l => l[0] === this.n) })).filter(c => c.d !== (this.naka ? 'm' : 'n') && c.L.every(l => this.nakama.includes(l[0]))); if (!B.length) return false; const ho = ++this.km % 4 !== 0, C = B.filter(c => c.a === ho), c = (C.length ? C : B).sort((a, b) => this.mada('ka' + a.i) - this.mada('ka' + b.i) || (a.i * 7 + this.km) % 31 - (b.i * 7 + this.km) % 31).find((c, j, A) => i0 == null || c.i === i0 || j === A.length - 1); this.T.set('ka' + c.i, ++this.ks); const [a, b] = [...new Set(c.L.map(l => l[0]))]; this.muku(a, b); this.muku(b, a); this.ma = 0; let i = 0; const L = c.L.flatMap(([n, t]) => (n === this.n ? this.kiru(t) : SEKAI.semai ? this.wari(t, 20, 1) : [t]).map(s => [n, s])), f = () => { const l = L[i++]; if (!l) return this.shizuka(4200 + Math.random() * 2500); this.dasu(...l); this.mato(this.nagasa(l[1]) - 300, f); }; f(); return true; }
  /* 元の参道で。入れ替わったら、まずひとこと */
  moto(n, k) { this.yame(); this.n = n; this.k = k; this.naka = 0; this.j = 0; this.iu(this.erabu('moto', HI[n]?.moto || [k.moto || k.hitokoto])); }
  /* その子の世界で */
  sekai(n, k) { this.yame(); this.n = n; this.k = k; this.naka = 1; this.j = 0; this.bk = null; const o = SEKAI.O || [0, 0, 4], g = SEKAI.ba.cam; SEKAI.fu = SEKAI.ba.koko(g.hx + o[0] / o[2] * g.f / g.as, Math.min(.98, g.hy + 1.542 / o[2] * g.f)); this.v = this.ima(); this.iu(this.erabu('hajime', k.hajime)); }
  yame() { clearTimeout(this.t); this.n = this.k = this.v = null; this.L = []; this.ma = 0; this.muku(); }
  /* 触れられなくても、景色の中の場所を、つぎつぎに受けとって話す */
  jibun() { const N = Object.keys(BASHO); for (let j = 0; j < N.length; j++) { const p = this.sagasu(N[this.i++ % N.length]); if (!p) continue; const f = SEKAI.fu, b = SEKAI.ba.koko(...p, 1); SEKAI.fu = b; this.v = this.ima(); if (this.tsuyoi().k === this.bk) { SEKAI.fu = f; continue; } SEKAI.hikaru(); SEKAI.sawari(b); this.v = this.ima(); return this.basho(); } return this.erabu('hajime', this.k.hajime); }
  tsuyoi() { return this.k.basho.map(b => [b.w({ ...this.v, mae: this.v.mae || this.v }), b]).sort((a, b) => b[0] - a[0])[0][1]; }
  basho(furu) { const v = this.v, b = this.tsuyoi(), o = this.bk === b.k; this.bk = b.k; const t = this.erabu(b.k, b.b); return furu && o && v.mae && this.k.kuraberu ? (this.k.kuraberu(v) || '') + t : t; }
  /* 景色の中で、ことばの指す所をさがす */
  sagasu(n) { const ba = SEKAI.ba; ba.tame(); const { w, h, dt: [, K, M] } = ba, T = BASHO[n], C = [], [x0, y0, x1, y1] = SEKAI.mado; for (let y = 4; y < h - 4; y += 4) for (let x = 4; x < w - 4; x += 4) { const g = M[(y * w + x) * 4], so = K[((y + h) * w * 2 + x) * 4], hi = K[(y * w * 2 + x) * 4], X = SEKAI.ox + SEKAI.zx + x / w * SEKAI.PW0, Y = SEKAI.oy + SEKAI.zu + y / h * SEKAI.PH0; if (X < x0 || Y < y0 || X > x1 || Y > y1) continue; if (n === '空' ? so > 250 : so < 60 && T(g) && (n !== '影' || hi < 45) && (n !== '日なた' || hi > 105)) C.push([x / w, y / h]); } return C.length ? C[Math.floor(C.length * Math.random())] : null; }
}
