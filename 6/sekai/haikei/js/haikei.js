/* © mitsulab. 札のまわりのこびっとに触れると、背景だけが、その子の内部モデルの世界になる。
   モデル（model/名前.js）は、参道の頁と同じ物をそのまま読む。ここにあるのは、章ごとの場を渡して、画の形の紙（焼き紙）に描き、
   街を描く部品（machi.js）へ渡すところだけ。札・動画・字・こびっとには触れない。
   呼び口：SEKAI.haikei('bun', {x, y, sho:'ongaku'})　もう一度、または SEKAI.haikei(null) で、人の景色へ戻る */
import { GLBA, RYO, HI, mushi } from '../../js/ba.js';
import { yomu, gpu } from '../../js/kumi.js';
import { BA } from './ba_hyo.js';
import { hitokoto } from './hitokoto.js';
const NE = new URL('../../', import.meta.url).href, F = { hito: 'Hito', bun: 'Bun', kou: 'Kou', aoi: 'Aoi', mimi: 'Mimi', kun: 'Kun', nae: 'Nae', megane: 'Megane', kero: 'Kero', toki: 'Toki', fuu: 'Fuu', kinoko: 'Kinoko', akari: 'Akari', yuu: 'Yuu', ame: 'Ame', noko: 'Noko', fumi: 'Fumi', katari: 'Katari' };
const RM = matchMedia('(prefers-reduced-motion:reduce)'), cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, koma1 = () => new Promise(r => document.hidden ? setTimeout(r, 30) : requestAnimationFrame(() => setTimeout(r)));
const VS = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
/* 画面で出せる明るさに収める式は、参道の頁（js/sekai.js の osame）と同じ */
const OSAME = `vec3 osame(vec3 x){x=max(x,0.)*.92;float l=dot(x,vec3(.2126,.7152,.0722));vec3 f=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);float g=l*(2.51*l+.03)/(l*(2.43*l+.59)+.14);x=clamp(mix(f,x*g/max(l,1e-4),.35),0.,1.);return mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(.0031,x));}`;
const NA = ['kaesu', 'hikari', 'mono', 'tsunagi', 'katachi'], TA = [0, 1, 2, 6, 7];

/* 重ね方：0＝色ごと替える（ブン）。ほかは、写真の明暗を残して、受けとる所にだけ色を出す（machi.js の nuru） */
const KASANE = { bun: 0, kou: 1, kun: 2, aoi: 3, mimi: 4 };
class Haikei {
  constructor() { this.P = {}; this.B = {}; this.S = [null, null]; this.cur = 0; this.tr = null; this.mu = null; this.dekinai = new Set; }
  /* ── 用意：章が近づいたら、場の画とその章の子の式を、一つずつ先に済ませる ── */
  ko(sho) { return [...document.querySelectorAll(`#${sho} .fko`)].map(e => e.dataset.ko).filter(n => F[n]); }
  async youi(p, kos) { if (this.isogi) return; this.isogi = 1; try { const b = this.B[p] || await this.ba(p); if (b) for (const n of kos) { if (!this.P[n] && !this.dekinai.has(n)) await this.shiki(n); if (this.P[n] && !this.P[n].C.ugoku && !this.mu && !this.tr && b.saki !== n && !this.S[0]?.tsukau) { b.saki = n; } } } catch (e) { console.warn('背景の場が読めない', p, e.message); this.B[p] = { dame: 1 }; } finally { this.isogi = 0; } }
  async ba(p) { const h = BA[p]; if (!h) return null; const gl = this.gl, d = this.sp ? 'sp' : 'pc', b = { p, h, c: h[d], tx: [] };
    for (let i = 0; i < 5; i++) { const im = await createImageBitmap(await (await fetch(`${NE}haikei/ba/${p}_${d}_${NA[i]}.webp?v=${h.v || 1}`)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); await koma1(); b.tx[i] = this.tex(im, i < 2 ? 2 : i === 4 ? 1 : 0); im.close(); }
    this.B[p] = b; return b; }
  tex(im, k) { const gl = this.gl, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); im.data ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, im.data) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); if (k > 1) gl.generateMipmap(gl.TEXTURE_2D);
    for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, k > 1 ? gl.LINEAR_MIPMAP_LINEAR : k ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, k ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); return t; }
  /* その子のモデルを読み、GPU の式にする。まだ書かれていない子は、とばす */
  async shiki(n) { const gl = this.gl; try { const m = await import(`${NE}model/${F[n]}.js`), C = m[F[n]], R = yomu(C.toString()), ryo = { ...RYO, ...m.ryo }, g = gpu(R, 0, q => { if (!ryo[q]) throw new Error(`場に「${q}」は無い`); return '(' + ryo[q][0] + ')'; }), kz = Object.values(R.kazu).map(k => k.v), ku = new Float32Array(16); m.ku?.(ku, this.sp);
      const fs = `#version 300 es
precision highp float;precision highp sampler2D;uniform vec2 uRs;uniform float uAk,uN[${Math.max(1, kz.length)}];out vec4 o;
${GLBA}
${m.glsl || ''}
${OSAME}
vec3 w_(){
${g}}
void main(){vec2 u=gl_FragCoord.xy/uRs;yomi(u);gKo=true;gT=uT;gFk=uFk;o=vec4(osame(w_()*uAk),1.);}`;
      const p = gl.createProgram(), s = [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].map(([t, x]) => { const h = gl.createShader(t); gl.shaderSource(h, x); gl.compileShader(h); gl.attachShader(p, h); return h; }); gl.linkProgram(p); const E = gl.getExtension('KHR_parallel_shader_compile'); if (E) while (!gl.isContextLost() && !gl.getProgramParameter(p, E.COMPLETION_STATUS_KHR)) await koma1();
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(s[1]) + gl.getProgramInfoLog(p)); this.P[n] = { n, na: Object.keys(R.kazu), p, C, m, kz: new Float32Array(kz), ku, U: new Proxy({}, { get: (o, k) => k in o ? o[k] : o[k] = gl.getUniformLocation(p, k) }) };
    } catch (e) { this.dekinai.add(n); console.warn(n + ' の世界は、まだ描けない：' + e.message.slice(0, 300)); } }
  /* ── 焼き紙 ── */
  kami(i, w, h) { const gl = this.gl, s = this.S[i]; if (s && s.w === w && s.h === h) return s; if (s) { gl.deleteTexture(s.t); gl.deleteFramebuffer(s.f); } const t = gl.createTexture(), f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log2(Math.max(w, h))), gl.RGBA8, w, h); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return this.S[i] = { t, f, w, h }; }
  yaku(s, n) { const gl = this.gl, b = this.B[s.ba], q = this.P[s.ko], U = q.U, c = b.c, T = RM.matches ? s.T || 2.4 : (n - s.t0) / 1000; gl.bindFramebuffer(gl.FRAMEBUFFER, s.f); gl.viewport(0, 0, s.w, s.h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.colorMask(true, true, true, true); gl.useProgram(q.p);
    ['uK', 'uH', 'uM', 'uTs', 'uKt'].forEach((k, i) => { if (U[k] === null) return; gl.uniform1i(U[k], TA[i]); gl.activeTexture(gl.TEXTURE0 + TA[i]); gl.bindTexture(gl.TEXTURE_2D, b.tx[i]); }); ['uJ1', 'uJ2', 'uKoB', 'uKo2B', 'uKoA', 'uKo2A'].forEach((k, i) => { if (U[k] === null) return; gl.uniform1i(U[k], 8 + i); gl.activeTexture(gl.TEXTURE8 + i); gl.bindTexture(gl.TEXTURE_2D, this.kara ||= this.tex({ data: new Uint8Array(4) }, 0)); });
    gl.uniform2f(U.uRs, s.w, s.h); gl.uniform1f(U.uAk, b.h.ak?.[s.ko] ?? 1); gl.uniform1fv(U['uN[0]'], this.kazu(q, b.h)); gl.uniform4f(U.uC, c.f, c.hx ?? .5, c.hy, c.as); gl.uniform4f(U.uJb, 0, 0, -1, -1); gl.uniform2f(U.uJz, 5, 1); gl.uniform3fv(U.uHi, b.h.hi || HI); gl.uniform1f(U.uT, T); gl.uniform1f(U.uTa, T); gl.uniform4f(U.uFu, 0, 0, 5, 0); const fk = c.fk || [-1, 0, 5]; gl.uniform4f(U.uFk, fk[0], fk[0] < 0 ? 0 : Math.max(0, T - .7), fk[1], fk[2]); gl.uniform4f(U.uHm, 0, 0, 0, 0); gl.uniform1f(U.uHs, 0); gl.uniform4f(U.uTd, 0, 0, 0, 1); gl.uniform4fv(U['uKuB[0]'], q.ku); gl.uniform4fv(U['uKuA[0]'], q.ku); gl.uniform3fv(U['uMs[0]'], [0, 1, 2].flatMap(i => mushi(i, T)));
    gl.bindVertexArray(this.M.nul); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, s.t); gl.generateMipmap(gl.TEXTURE_2D); s.n = n; }
  /* 見せ方のために決めた数（空気で弱まる分など、天気で変わる仮の数）だけは、章の広さに合わせて替えられる。研究で分かっている数は替えない */
  kazu(q, h) { const k = h.kz?.[q.n]; if (!k) return q.kz; const a = q.kz.slice(); for (const [m, v] of Object.entries(k)) { const i = q.na.indexOf(m); if (i >= 0) a[i] = v; } return a; }
  /* ── 呼び口 ── */
  haikei(na, at) { if (at?.sho && na && !(na in F)) return false; if (!na || (this.mu && this.mu.ko === na && (!at?.sho || at.sho === this.mu.sho))) return this.modoru(at); const sho = at?.sho || this.sho(), p = BA.sho[sho]; if (!p || !this.M || this.dekinai.has(na)) return false; const x = at?.x ?? innerWidth / 2, y = at?.y ?? innerHeight * .8, k = { ko: na, sho, ba: p, x, y };
    this.mu = k; this.shirushi(); if (this.B[p]?.tx && this.P[na]) this.hajimeru(k); else { this.matsu = k; this.kos = [na]; hitokoto(null); } return true; }
  modoru(at) { this.matsu = null; const m = this.mu; this.mu = null; this.shirushi(); hitokoto(null); if (m && (this.cur || this.tr)) this.utsuru(0, at?.x ?? m.x, at?.y ?? m.y); return !!m; }
  shirushi() { document.querySelectorAll('.fko[aria-pressed]').forEach(e => e.removeAttribute('aria-pressed')); if (this.mu) document.querySelectorAll(`#${this.mu.sho} .fko[data-ko="${this.mu.ko}"]`).forEach(e => e.setAttribute('aria-pressed', 'true')); }
  hajimeru(k) { this.matsu = null; hitokoto(k.ko, k.sho, k.x, k.y, this.sp, this.sumi(k), RM.matches ? 240 : 380); const n = performance.now(), i = this.tr ? (this.w(n) > .5 ? this.tr.b : this.tr.a) === 5 ? 1 : 0 : this.cur === 5 ? 1 : 0, u = this.P[k.ko].C.ugoku, as = this.B[k.ba].c.as, w = this.sp ? (u ? 560 : 750) : (u ? 1200 : 1600), s = this.kami(i, w, Math.round(w / as)); Object.assign(s, { ko: k.ko, ba: k.ba, u, t0: n }); this.yaku(s, n); if (this.tr) this.cur = this.w(n) > .5 ? this.tr.b : this.tr.a; this.tr = null; this.utsuru(5 + i, k.x, k.y); }
  w(n) { return this.tr ? cl((n - this.tr.t0) / this.tr.d) : 0; }
  utsuru(b, x, y) { const n = performance.now(), d = RM.matches ? 420 : b ? 1500 : 1200; if (this.tr) { const t = this.tr, w = this.w(n); if (b === t.a) { this.tr = { a: t.b, b: t.a, x: t.x, y: t.y, d: t.d, t0: n - (1 - w) * t.d, gyaku: !t.gyaku }; return; } if (b === t.b) return; this.cur = w > .5 ? t.b : t.a; } if (b === this.cur) { this.tr = null; return; } this.tr = { a: this.cur, b, x, y, d, t0: n - 16 }; }
  sho() { let r = null, m = 0; for (const s of Object.keys(BA.sho)) { const e = document.getElementById(s); if (!e) continue; const q = e.getBoundingClientRect(), v = Math.min(q.bottom, innerHeight) - Math.max(q.top, 0); if (v > m) { m = v; r = s; } } return r; }
  /* ── 毎コマ（an6.js から、景色を描く前に呼ばれる）。L＝これから描く景色 ── */
  koma(M, L, n) { if (this.M !== M) { this.M = M; this.gl = M.gl; this.sp = innerWidth <= 840; } if (n - (this.mita || 0) > 400) { this.mita = n; this.chikai(L); }
    if (this.matsu) { const k = this.matsu; if (this.B[k.ba]?.dame || this.dekinai.has(k.ko)) { this.matsu = null; this.mu = null; this.shirushi(); } else if (this.B[k.ba]?.tx && this.P[k.ko]) this.hajimeru(k); else if (!this.isogi) this.youi(k.ba, [k.ko]); }
    { const t = this.tr, w = t ? this.utsuri(t, this.w(n)) : 0; this.tsuyo = t ? (t.a ? 1 - w : 0) + (t.b ? w : 0) : this.cur ? 1 : 0; const v = t ? t.b || t.a : this.cur; this.moji = this.tsuyo; if (KASANE[this.S[v - 5]?.ko]) { this.tsuyo = 0; this.moji *= .85; } /* 写真の明暗を残す世界では、章の暗さは元のまま。字のまわりだけ、少し足す */ } if (!this.cur && !this.tr) { M.kami = null; this.ji(); return; } const p = (this.S[(this.tr ? this.tr.b || this.tr.a : this.cur) - 5] || {}).ba, i = L.findIndex(o => o.p === p), o = L[i];
    if (!o) { this.ji(); this.tsuyo = this.moji = 0; this.cur = 0; this.tr = null; M.kami = null; if (this.mu && !this.matsu) { this.mu = null; this.shirushi(); hitokoto(null); } return; } /* 章を離れたら、人の景色へ */
    if (this.mu && !this.matsu && L.length > 1 && (i ? L[1].wb < .55 : L[0].wi > .45)) this.modoru();
    if (this.tr && n - this.tr.t0 >= this.tr.d) { this.cur = this.tr.b; this.tr = null; }
    const kono = v => { const s = this.S[v - 5]; if (s && s.u && !RM.matches && s.n !== n) this.yaku(s, n); }; if (this.tr) { this.tr.a && kono(this.tr.a); this.tr.b && kono(this.tr.b); } else if (this.cur) kono(this.cur); else { M.kami = null; return; }
    { const t = this.tr, w = this.w(n), k = v => v ? +this.sumi(this.S[v - 5]) : null, A = k(t ? t.a : this.cur), B = t ? k(t.b) : A, m0 = o.hk || 0, q = v => v === null ? m0 : v ? this.akarui(p) ? m0 : .55 : 0, x = t ? this.utsuri(t, w) : 1; o.hk = q(A) + (q(B) - q(A)) * (t ? x : 1); this.ji(p, t && x < .5 ? A : B); }
    M.kami = [this.S[0]?.t, this.S[1]?.t]; M.iro = [0, 1].map(i => KASANE[this.S[i]?.ko] || 0); const moto = o.wv >= 0 ? (o.wv > .5 ? o.vb : o.va) : o.va; if (this.tr) { const x = this.w(n), t = this.tr; o.va = t.a || moto; o.vb = t.b || moto; o.wv = RM.matches ? x : t.gyaku ? 1 - this.e(1 - x) : this.e(x); if (t.gyaku) { [o.va, o.vb] = [o.vb, o.va]; o.wv = 1 - o.wv; } o.or = [t.x, t.y, 0, 1]; } else { o.va = o.vb = this.cur; o.wv = -1; } }
  /* 題と前書きの字は、その章の元の色のまま。背景がとても明るくなる所だけ、章の表（ji）で墨に。札の字は変えない */
  sumi(s) { const j = BA[s.ba].ji?.[s.ko]; return j ? j === 'sumi' : this.akarui(s.ba); }
  akarui(p) { return !!document.getElementById(Object.keys(BA.sho).find(k => BA.sho[k] === p))?.classList.contains('hi'); }
  ji(p, v) { const i = p && v !== null ? Object.keys(BA.sho).find(k => BA.sho[k] === p) : null, k = i ? i + v : ''; if (this.jiK === k) return; this.jiK = k; this.jiE?.forEach(([e, h]) => e.classList.remove('hi', 'hi-x')); this.jiE = null; if (!i) return; const S = document.getElementById(i), moto = S.classList.contains('hi'); if (moto === !!v) return; const soto = [...S.querySelectorAll('.fuda .fj')].filter(e => { const g = e.parentNode.querySelector('.fga'); return g && e.getBoundingClientRect().top > g.getBoundingClientRect().bottom - 4; }); /* 札の外（背景の上）に置いた字だけは、背景に合わせる */ this.jiE = [...S.children].filter(e => !e.matches('.fudas,.ba')).concat(soto).map(e => { e.style.transition = 'color .25s,text-shadow .25s'; e.classList.add(v ? 'hi' : 'hi-x'); return [e]; }); }
  e(x) { return .12 + .88 * (1 - Math.pow(1 - x, 1.6)); }   /* 広がり：出だしを速く。触れて 0.1 秒で、子のまわりが変わり始める */
  utsuri(t, w) { return t.gyaku ? 1 - this.todoku(1 - w) : this.todoku(w); }
  todoku(w) { return RM.matches ? cl((w - .1) / .6) : cl((this.e(w) - .42) / .28); }   /* 題と前書きの所まで、世界が届いたか。もやと字の色は、これに合わせる */
  chikai(L) { const Y = []; for (const [s, p] of Object.entries(BA.sho)) { const e = document.getElementById(s); if (!e) continue; const q = e.getBoundingClientRect(); if (q.top < innerHeight * 2 && q.bottom > -innerHeight * .8) Y.push([Math.abs(q.top), p, this.ko(s)]); } Y.sort((a, b) => a[0] - b[0]); const nokosu = new Set(Y.map(y => y[1])); if (this.mu) nokosu.add(this.mu.ba); for (const p in this.B) if (!nokosu.has(p) && this.B[p].tx && !this.S.some(s => s && s.ba === p && (this.cur || this.tr))) { this.B[p].tx.forEach(t => this.gl.deleteTexture(t)); delete this.B[p]; }
    if (this.isogi) return; for (const [, p, k] of Y) if (k.length && !this.B[p]?.dame && (!this.B[p] || k.some(n => !this.P[n] && !this.dekinai.has(n)))) { this.youi(p, k); return; } }
}
const H = window.HAIKEI = new Haikei; (window.SEKAI ||= {}).haikei = (n, at) => H.haikei(n, at); addEventListener('keydown', e => { if (e.key === 'Escape' && H.mu) H.modoru(); });
export { H };
