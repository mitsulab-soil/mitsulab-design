/* © mitsulab. 内部モデルを、景色にする。
   SEKAI.hajime({canvas, …}) → SEKAI.enter('bun', {x, y}) → SEKAI.leave()。使い方は 使い方.md */
import { Ba, GLBA, RYO, HI, ME, rui, RUI, ASHI, mushi } from './ba.js';
import { yomu, gpu, uketoru, tadoru } from './kumi.js';
import * as FN from './kotowari.js';
import { Kobi } from './kobi.js';

export const NAMAE = '内部モデル';     // 画面に出す名前は、ここだけ
const NE = new URL('..', import.meta.url).href, RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const SHU = { hito: { na: '人', f: 'Hito' }, bun: { na: 'ブン', f: 'Bun', k: 'hachi' }, kou: { na: 'コウ', f: 'Kou', k: 'koumori' }, aoi: { na: '碧', f: 'Aoi', k: 'aoi' }, mimi: { na: 'ミミ', f: 'Mimi', k: 'mimi' }, kun: { na: 'クン', f: 'Kun', k: 'inu' },
  nae: { na: 'ナエ', f: 'Nae', k: 'nae' }, megane: { na: 'メガネ', f: 'Megane', k: 'megane' }, kero: { na: 'ケロ', f: 'Kero', k: 'kaeru' }, toki: { na: 'トキ', f: 'Toki', k: 'toki' }, fuu: { na: 'フウ', f: 'Fuu', k: 'kaze' },
  kinoko: { na: 'キノコ', f: 'Kinoko', k: 'kinoko' }, akari: { na: 'アカリ', f: 'Akari', k: 'akari' }, yuu: { na: 'ゆー', f: 'Yuu', k: 'yuzu' }, ame: { na: 'アメ', f: 'Ame', k: 'ame' }, noko: { na: 'ノコ', f: 'Noko', k: 'kame' },
  fumi: { na: 'フミ', f: 'Fumi', k: 'fumi' }, katari: { na: 'カタリ', f: 'Katari', k: 'katari' } };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nap = n => new Promise(r => setTimeout(r, n));

const VS = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const GLSL = [];   // 子ごとに足した計算（model/名前.js の glsl）
const kumitate = (S, NN) => `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 uS;uniform float uDp;uniform vec4 uW;/* 画の左,上,幅,高さ */uniform vec4 uO;/* 波のはじまり x,y,z と進み（0より下＝波なし） */uniform int uA,uB;uniform float uN[${NN}],uRm,uFt;uniform vec2 uFs;out vec4 o;
${GLBA}
${GLSL.join('\n')}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
${S.map(s => `vec3 w_${s.R.na}(){\n${s.gl}}\n`).join('')}
/* 画面で出せる明るさに収める（どの世界にも同じ） */
vec3 osame(vec3 x){x=max(x,0.)*.92;float l=dot(x,vec3(.2126,.7152,.0722));vec3 f=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);float g=l*(2.51*l+.03)/(l*(2.43*l+.59)+.14);x=clamp(mix(f,x*g/max(l,1e-4),.35),0.,1.);return mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(.0031,x));}
vec3 sekai(int i){gKo=i==uB;gT=gKo?uT:uTa;gFk=gKo?uFk:uFkA;vec3 c=vec3(0);${S.map((s, i) => `${i ? 'else ' : ''}if(i==${i})c=w_${s.R.na}();`).join('')}return osame(c);}
/* 波の届く順。足もとから、道と幹をつたって奥へ。空はさいご */
float jun(vec3 p){float d=log2(1.+length((p-uO.xyz)*vec3(1.,.8,1.))*1.4)*.145;return min(d,.92)*(1.-.0*gS)+gS*.16+(ns(p.xz*.55+p.y*.4)-.5)*.05;}
void main(){vec2 s=vec2(gl_FragCoord.x,uS.y*uDp-gl_FragCoord.y)/uDp,u=(s-uW.xy)/uW.zw;yomi(u);
 if(uO.w<0.){vec3 c=sekai(uB);if(uFt<1.){float d=length((u-uFs)*vec2(uC.w,1.))*uC.x*uFu.z/(.12+.05*uFu.z)*uJz.y,t=uFt*2.4;c*=1.+(1.-uFt)*(.30*exp(-d*d*.5)+.34*exp(-q2((d-t)*2.6)));}o=vec4(c,1.);return;}
 if(uRm>.5){o=vec4(mix(sekai(uA),sekai(uB),smoothstep(0.,1.,uO.w)),1.);return;}
 /* 境は、光がにじむように、なめらかに入れかわる */
 float hb=.17,ms=mix(-hb,1.16+hb,uO.w),j=jun(gP);
 if(j>ms+hb){o=vec4(sekai(uA),1.);return;}if(j<ms-hb){o=vec4(sekai(uB),1.);return;}
 float t=(ms+hb-j)/(2.*hb),m=t*t*t*(t*(t*6.-15.)+10.),w=sin(t*3.1416);w*=w;vec3 a=sekai(uA),b=sekai(uB),c=mix(a,b,m);
 o=vec4(c+(1.-c)*w*vec3(.20,.17,.12),1.);}`;

class Sekai {
  constructor() { this.L = {}; this.t0 = performance.now(); this.ima = 'hito'; this.dirty = 1; this.nami = -1; this.zu = 0; this.zuM = 0; this.zx = 0; this.zxM = 0; this.yo = 1; this.yoM = 1; this.yc = [.5, .5]; this.kobito = []; this.fps = []; }
  on(n, f) { (this.L[n] ||= []).push(f); return this; }
  okuru(n, d) { (this.L[n] || []).forEach(f => f(d)); }

  async hajime({ canvas, kobito = [], nakama = Object.keys(SHU), hako = null } = {}) {
    this.cv = canvas; this.hako = hako; this.sp = (hako ? hako.clientWidth : innerWidth) <= 840; this.nakama = nakama; const T = {}, k0 = performance.now();
    const M_ = await Promise.allSettled(nakama.map(n => import(`../model/${SHU[n].f}.js`))), M = []; nakama = this.nakama = nakama.filter((n, i) => { const r = M_[i]; if (r.status === 'fulfilled') M.push(r.value); else console.warn(SHU[n].na + ' は、まだ読めない', r.reason?.message); return r.status === 'fulfilled'; }); kobito = kobito.filter(k => nakama.includes(k.n)); this.S = nakama.map((n, i) => { const C = M[i][SHU[n].f], R = yomu(C.toString()); return { n, C, R, hajimeru: M[i].hajimeru }; });
    M.forEach((m, i) => { Object.assign(RYO, m.ryo || {}); if (m.glsl) GLSL.push(m.glsl); Object.assign(this.S[i], { ronbun: m.ronbun, dai: m.dai || '', ga: m.ga ? [m.ga].flat() : [], karada: m.karada, fureta: m.fureta, sawari: m.sawari, ku: new Float32Array(16), tx: [] }); m.ku?.(this.S[i].ku, this.sp); }); let j = 0; for (const s of this.S) { s.jun = j; s.gl = gpu(s.R, j, m => { if (!RYO[m]) throw new Error(`場に「${m}」は無い（${s.R.na}）`); return '(' + RYO[m][0] + ')'; }); j += Object.keys(s.R.kazu).length; s.uke = uketoru(s.R); } this.NN = j; this.N = new Float32Array(j);
    const ba = this.ba = new Ba(this.sp); ba.kiku.push(x => this.umareta(x));
    const im = ba.yomu(NE); this.S.forEach(s => this.kazu(s)); this.moshi = M;
    try { const gl = this.gl = !new URLSearchParams(location.search).has('nogl') && canvas.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }); if (!gl) throw new Error('立体が使えない');
      gl.getExtension('KHR_parallel_shader_compile'); const c = this.pg = this.tsukuru(VS, kumitate(this.S, j)); const kb = new Kobi(gl), ky = kobito.length ? kb.yomu(NE + 'js/kobi.bin?v=1').then(() => Promise.all(this.S.filter(s => s.karada).map(s => kb.yomu(NE + s.karada, true).catch(e => console.warn(SHU[s.n].na + ' の体が読めない', e.message))))) : 0; await im; this.haru(); const E = gl.getExtension('KHR_parallel_shader_compile'); while (E && !gl.getProgramParameter(c.p, E.COMPLETION_STATUS_KHR)) await nap(8);
      if (!gl.getProgramParameter(c.p, gl.LINK_STATUS)) throw new Error(c.s.map(s => gl.getShaderInfoLog(s)).join('\n') + gl.getProgramInfoLog(c.p)); this.U = new Proxy({}, { get: (o, k) => o[k] ??= gl.getUniformLocation(c.p, k) }); this.nul = gl.createVertexArray(); await ky; this.kb = kobito.length ? kb : null; this.kobito = kobito;
    } catch (e) { console.warn('静かな画に替えます', e.message); this.gl = null; await im.catch(() => 0); }
    this.oki(); if (hako) new ResizeObserver(() => (hako.clientWidth !== this.W || hako.clientHeight !== this.H) && hako.clientHeight && (this.oki(), this.okuru('oki', {}))).observe(hako); else addEventListener('resize', () => this.oki()); this.umu('hito', null); this.mawaru(); setTimeout(() => ba.tame(), 300); setTimeout(() => this.gaYomu(), 700); ba.hana(NE).then(() => this.hanaHaru()).catch(e => console.warn('花は出ません', e.message)); this.hayasa = performance.now() - k0; this.okuru('hajimatta', { ms: this.hayasa }); return this; }
  naiTx() { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); return t; }
  /* 立体が動かない端末：書き出しておいた、その子の世界の画に替える（ことばと code は、そのまま動く） */
  shizuka() { if (this.gl) return; const s = this.cv.style, y = (this.H - this.PH0) / 2 + this.zuM, x = (this.W - this.PW0) / 2 + this.zxM; s.background = `url("${NE}shizuka/${this.ima}_${this.sp ? 'sp' : 'pc'}.webp") ${x}px ${y}px/${this.PW0}px ${this.PH0}px no-repeat`; s.transition = 'background-position .4s'; }
  tsukuru(v, f) { const gl = this.gl, p = gl.createProgram(), s = [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].map(([t, x]) => { const h = gl.createShader(t); gl.shaderSource(h, x); gl.compileShader(h); gl.attachShader(p, h); return h; }); gl.linkProgram(p); return { p, s }; }
  /* 花へ近づいた時、画の外は、折り返した景色でつなぐ（縦の切れ目を出さない） */
  haru() { const gl = this.gl; this.tx = this.ba.im.map((im, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + (i > 2 ? i + 3 : i)); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); if (i < 2) gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, i < 2 ? gl.LINEAR_MIPMAP_LINEAR : i === 4 ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, i < 2 || i === 4 ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, a, v); return t; }); }
  /* その子だけの画。はじまったあとの空き時間に、一枚ずつ読む */
  async gaYomu() { const gl = this.gl; for (const s of this.S) for (let i = 0; i < s.ga.length; i++) try { const im = await createImageBitmap(await (await fetch(`${NE}ba/${s.ga[i]}_${this.sp ? 'sp' : 'pc'}.webp`)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); if (gl) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); s.tx[i] = t; }
      if (!i) { s.D = () => s.jd ||= (() => { const c = document.createElement('canvas'), w = c.width = im.width >> 1, h = c.height = im.height >> 1, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, w, h); return { w, h, d: x.getImageData(0, 0, w, h).data }; })(); if (this.ima === s.n) this.ba.koD = s.D; } this.dirty = 1; } catch (e) { console.warn(SHU[s.n].na + ' の画が読めない', e.message); } }
  hanaHaru() { const b = this.ba.jb; this.ba.hanaC = [b[0] + (b[2] - b[0]) * .62, b[1] + (b[3] - b[1]) * .2]; const gl = this.gl; if (gl) this.jx = this.ba.jm.map((im, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); return t; }); this.dirty = 1; this.okuru('hana', {}); }
  /* モデルの中の数を、GPU へ。値を替えれば、つぎのコマから世界が替わる */
  kazu(s, mo) { Object.entries(s.R.kazu).forEach(([k, d], i) => { this.N[s.jun + i] = mo ? +mo[k] : d.v; }); this.dirty = 1; }

  oki() { const h = this.hako, W = this.W = h ? h.clientWidth : innerWidth, H = this.H = h ? h.clientHeight : innerHeight, c = this.ba.cam, dp = this.dp = Math.min(devicePixelRatio || 1, W <= 840 ? 2 : 1.5); this.cv.width = Math.round(W * dp); this.cv.height = Math.round(H * dp); const PH = this.PH0 = Math.max(H, W / c.as) * (this.hiroge || 1); this.PW0 = PH * c.as; this.waku();
    const gl = this.gl; if (gl) { if (this.fb) { gl.deleteFramebuffer(this.fb); gl.deleteTexture(this.ft); } this.ft = gl.createTexture(); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, this.ft); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, this.cv.width, this.cv.height); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); this.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.ft, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); } }
  /* 画の置き方。yo＝近づき（1 が、いつもの所）。yc＝近づく先（場の点）。近づくほど、その点が画面のまん中へ来る */
  waku() { const { W, H, yo, yc } = this, PW = this.PW = this.PW0 * yo, PH = this.PH = this.PH0 * yo, t = yo > 1.0001 ? (1 - 1 / yo) / (1 - 1 / (this.yoS || 7)) : 0, x0 = (W - this.PW0) * .5 + yc[0] * this.PW0, y0 = (H - this.PH0) * .5 + yc[1] * this.PH0; this.ox = x0 + (W * (this.yp?.[0] ?? .5) - x0) * t - yc[0] * PW; this.oy = y0 + (H * (this.yp?.[1] ?? (this.sp ? .56 : .5)) - y0) * t - yc[1] * PH; this.dirty = 1; }
  chikazuku(on = true) { if (on && !this.ba.jm) return; this.yoS = this.sp ? 8 : 7; if (on) this.yc = [...this.ba.hanaC]; this.yoM = on ? this.yoS : 1; this.okuru('chikazuita', { on }); }
  /* 画面の点 ↔ 場の点 */
  uv(x, y) { return [(x - this.ox - this.zx) / this.PW, (y - this.oy - this.zu) / this.PH]; }
  gamen(p) { const c = this.ba.cam; return [this.ox + this.zx + (c.hx + p[0] / p[2] * c.f / c.as) * this.PW, this.oy + this.zu + (c.hy - (p[1] - ME) / p[2] * c.f) * this.PH]; }
  /* こびっとの立つ所。頁の中の段では、花へ近づいても、その子はそばに居る（tatsu） */
  Fk() { if (!this.tatsu) return this.F(); const c = this.ba.cam; return [(this.W - this.PW0) / 2 + this.zx + c.hx * this.PW0, (this.H - this.PH0) / 2 + this.zu + c.hy * this.PH0, c.f * this.PH0]; }
  F() { const c = this.ba.cam; return [this.ox + this.zx + c.hx * this.PW, this.oy + this.zu + c.hy * this.PH, c.f * this.PH]; }
  /* こびっとに触れたか */
  sawaru(x, y) { let r = null, b = 1e9; for (const k of this.kobito) { const F = this.Fk(), X = F[0] + k.x / k.z * F[2], Y = F[1] + (ME - (k.y || 0)) / k.z * F[2], s = F[2] / k.z * (k.s || 1), w = Math.max(k.w ?? 26, .15 * s), h = Math.max(50, .36 * s), d = Math.abs(x - X); if (d < w && y < Y + 14 && y > Y - h - .12 * s && d < b) { b = d; r = k; } } return r; }

  /* world = new Bun(ba) — モデルが生まれると、ba から知らせが来て、波がはじまる */
  umu(n, o) { this.O = o; const s = this.S.find(s => s.n === n); this.world = s.hajimeru(this.ba); }
  umareta(mo) { const s = this.S.find(s => mo.constructor === s.C); this.tsugi = s; queueMicrotask(() => { this.kazu(s, mo); this.mae = this.nami >= 0 && this.nami < .5 ? this.mae : this.ima; this.ima = s.n; this.uTm = this.uT0; this.uT0 = performance.now(); this.ba.td = null; this.tdT = 0; this.hm = null; this.fkA = this.ba.fk || [-1, 0, 0, 5]; this.fkAT = this.fkT; this.ba.fk = null; this.fkT = 0; this.ba.ku = s.ku; this.ba.koD = s.D; if (s.n === 'mimi') { const g = this.sp ? 24 : 22; this.ba.fk = [g, 0, ...this.ba.nemoto(g)]; this.fkT = performance.now() + 700; } if (this.O) { this.nami = 0; this.n0 = performance.now(); } else this.nami = -1; this.dirty = 1; this.shizuka(); this.okuru('kawaru', { na: s.n, mae: this.mae, dai: s.dai }); }); }
  enter(n, at) { if (!this.S?.some(s => s.n === n)) return null; const k = this.kobito.find(k => k.n === n); let o = k ? [k.x, k.y || 0, k.z] : [0, 0, 4]; if (at) { const [u, v] = this.uv(at.x, at.y), b = this.ba.koko(u, v); o = b._.p; if (b._.ru === 0) o = [0, 0, 4]; } this.umu(n, o); this.okuru('enter', { na: n }); return this.world; }
  leave() { if (this.yoM > 1) this.chikazuku(false); if (this.ima === 'hito') return; const k = this.kobito.find(k => k.n === this.ima); this.umu('hito', k ? [k.x, 0, k.z] : [0, 0, 4]); this.okuru('leave', {}); }
  ask(b) { this.okuru('ask', { bun: b }); }
  /* 触れた所を、いまのモデルで読む */
  koko(x, y) { const [u, v] = this.uv(x, y), b = this.ba.koko(u, v, this.yo); this.fu = b; return this.yomitoru(b); }
  /* 触れた所が、ひとときだけ明るくなる */
  hikaru() { this.ft0 = performance.now(); this.dirty = 1; }
  fureru(x, y) { const k = this.sawaru(x, y); if (k && k.n !== this.ima && this.yo < 1.5) return this.enter(k.n); this.koko(x, y); const f = this.hanaNi(x, y); if (f && this.yoM === 1) this.chikazuku(); else if (!f && this.yoM > 1) this.chikazuku(false); this.hikaru(); this.sawari(this.fu); this.okuru('furu', this.fu); }
  /* 触れた時に、その子のモデルがすること。model/名前.js の sawari（'足あと'・'木'・'影'）と fureta(SEKAI, b, ku) */
  sawari(b) { const s = this.S.find(s => s.n === this.ima); if (s.sawari === '足あと') this.tadoruAshi(b); else if (s.sawari) this.erabuKi(b, s.sawari); else { this.ba.fk = [b._.g, 0, b._.p[0], b._.p[2]]; this.fkT = performance.now(); } s.fureta?.(this, b, s.ku); this.dirty = 1; }
  hanaNi(x, y) { const [u, v] = this.uv(x, y), f = this.ba.hanaKoko(u, v, this.yo > 1.5 ? 6 : 9); return !!f && f.f > .12; }
  /* ミミ・碧：触れた木、または触れた影の主を、組としてえらぶ */
  erabuKi(b, w) { const s = b._, ba = this.ba, g = s.g > 15 && s.g < 32 ? s.g : w === '影' ? (s.hi < .5 && s.ts[0] > 15 ? s.ts[0] : 0) : s.ts[0] > 15 && s.ts[0] < 32 && s.ts[1] > 8 && s.p[1] > .4 ? s.ts[0] : 0; if (w === '木' && (!g || !this.mieru(g))) return 0; ba.fk = [g, 0, ...(g && g < 32 ? ba.nemoto(g) : [0, 5])]; this.fkT = performance.now(); this.hm = null; this.dirty = 1;
    if (w === '影' && s.hi < .5 && s.ts[0] > 15) { const L = s.ts[2] / 255 * 40, c = ba.cam, z1 = s.p[2] + HI[2] * L, k = z1 < .5 ? (s.p[2] - .5) / -HI[2] : L, e = [0, 1, 2].map(i => s.p[i] + HI[i] * k); this.hm = [s.u, s.v, c.hx + e[0] / e[2] * c.f / c.as, c.hy - (e[1] - ME) / e[2] * c.f]; } return g; }
  /* その木の根もとが、いま見えている所にあるか */
  mieru(g) { if (g === 23) return false; /* 手前の木にかくれて、つながりが見えない */ const [x, z] = this.ba.nemoto(g), X = this.gamen([x, 0, z])[0]; return X > 0 && X < this.W + 2 * this.zxM - 10; }
  /* クン：触れた足あとから、つづく足あとを一つずつたどる */
  tadoruAshi(b) { const s = b._; let n = -1, m = .12; for (let i = 0; i < 3; i++) { const a = s.ashi(i), w = Math.max(a.ato, a.tada * .6); if (w > m) { m = w; n = i; } } if (n < 0) return -1; this.ba.td = [n + 1, s.ashi(n).i, 0, ASHI[n].muki]; this.tdT = performance.now(); this.dirty = 1; return n; }
  yomitoru(b) { const w = this.world; return { ba: b, ...w.sekai(b), s: this.S.find(s => s.n === this.ima) }; }
  tadoru(b) { const s = this.S.find(s => s.n === this.ima); return tadoru(s.R, this.world, b || this.fu || this.ba.koko(.5, .7), FN); }
  /* モデルの数を一つ替える */
  kaeru(k, v) { this.world[k] = v; this.kazu(this.S.find(s => s.n === this.ima), this.world); this.okuru('kazu', { k, v }); }

  mawaru() { const f = n => { requestAnimationFrame(f); if (document.hidden || this.yasumi) return; const dt = n - (this.tm || n); this.tm = n;
      if (this.zu !== this.zuM) { const d = this.zuM - this.zu; this.zu = Math.abs(d) < .4 || RM() ? this.zuM : this.zu + d * (1 - Math.exp(-dt / 110)); this.dirty = 1; }
      if (this.zx !== this.zxM) { const d = this.zxM - this.zx; this.zx = Math.abs(d) < .4 || RM() ? this.zxM : this.zx + d * (1 - Math.exp(-dt / 130)); this.dirty = 1; }
      if (this.yo !== this.yoM) { const d = Math.log(this.yoM / this.yo); this.yo = Math.abs(d) < .004 || RM() ? this.yoM : this.yo * Math.exp(d * (1 - Math.exp(-dt / 210))); this.waku(); }
      if (this.nami >= 0) { const D = RM() ? 260 : 1500, x = (n - this.n0) / D; this.nami = this.tome ?? cl(x); this.dirty = 1; if (x >= 1 && this.tome == null) { this.nami = -1; this.okuru('sunda', { na: this.ima }); } }
      if (this.S.find(s => s.n === this.ima)?.C.ugoku && !RM()) this.dirty = 1; this.egaku(n); }; requestAnimationFrame(f); }
  egaku(n) { const ba = this.ba; ba.T = (n - this.uT0) / 1000; if (this.tdT && ba.td) { const k = Math.min(5, Math.floor((n - this.tdT) / 420) + 1); if (k !== ba.td[2]) { ba.td[2] = k; this.dirty = 1; this.okuru('ashi', { n: ba.td[0] - 1, kazu: k }); } } const gl = this.gl; if (!gl) { if (this.sx !== this.zxM * 1e4 + this.zuM) { this.sx = this.zxM * 1e4 + this.zuM; this.shizuka(); } return; } const { U, W, H } = this;
    if (this.dirty) { this.dirty = 0; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, this.cv.width, this.cv.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(this.pg.p); ['uK', 'uH', 'uM'].forEach((k, i) => { gl.uniform1i(U[k], i); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, this.tx[i]); }); gl.uniform1i(U.uTs, 6); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, this.tx[3]); gl.uniform1i(U.uKt, 7); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, this.tx[4]);
      const c = this.ba.cam, ix = k => this.S.findIndex(s => s.n === k), e = x => x < 0 ? -1 : x * .55 + x * x * .45; gl.uniform2f(U.uS, W, H); gl.uniform1f(U.uDp, this.dp); gl.uniform4f(U.uW, this.ox + this.zx, this.oy + this.zu, this.PW, this.PH); gl.uniform4f(U.uC, c.f, c.hx, c.hy, c.as); gl.uniform3fv(U.uHi, HI); [0, 1].forEach(i => { gl.uniform1i(U['uJ' + (i + 1)], 3 + i); gl.activeTexture(gl.TEXTURE3 + i); gl.bindTexture(gl.TEXTURE_2D, this.jx?.[i] || this.tx[0]); }); gl.uniform4f(U.uJb, ...(this.jx ? this.ba.jb : [0, 0, -1, -1])); gl.uniform2f(U.uJz, this.ba.jz || 5, this.yo); gl.uniform1f(U.uT, (n - this.uT0) / 1000); { const M = [0, 1, 2].map(i => mushi(i, ba.T)).flat(); gl.uniform3fv(U['uMs[0]'], M); { const k = ba.fk || [-1, 0, 0, 5]; k[1] = this.fkT ? (n - this.fkT) / 1000 : 0; gl.uniform4f(U.uFk, ...k); const kA = this.fkA || [-1, 0, 0, 5]; kA[1] = this.fkAT ? (n - this.fkAT) / 1000 : 0; gl.uniform4f(U.uFkA, ...kA);
        [this.mae || this.ima, this.ima].forEach((na, i) => { const s = this.S.find(s => s.n === na); gl.uniform4fv(U[i ? 'uKuB[0]' : 'uKuA[0]'], s.ku); [0, 1].forEach(j => { const q = 8 + i + j * 2; gl.uniform1i(U['uKo' + (j ? '2' : '') + 'AB'[i]], q); gl.activeTexture(gl.TEXTURE0 + q); gl.bindTexture(gl.TEXTURE_2D, s.tx[j] || (this.nai ||= this.naiTx())); }); }); const m = this.hm; gl.uniform4f(U.uHm, ...(m || [0, 0, 0, 0])); gl.uniform1f(U.uHs, m ? RM() ? 1.2 : Math.min(1.2, (n - this.fkT) / 900) : 0); if (m && n - this.fkT < 1200) this.dirty = 1; } gl.uniform4f(U.uTd, ...(ba.td || [0, 0, 0, 1])); } gl.uniform1f(U.uTa, (n - (this.uTm || this.uT0)) / 1000); gl.uniform1i(U.uA, ix(this.mae || this.ima)); gl.uniform1i(U.uB, ix(this.ima)); gl.uniform4f(U.uO, ...(this.O || [0, 0, 4]), e(this.nami)); gl.uniform1fv(U['uN[0]'], this.N); { const t = this.ft0 ? (n - this.ft0) / 900 : 1; gl.uniform1f(U.uFt, cl(t)); if (t < 1) this.dirty = 1; } gl.uniform1f(U.uRm, RM() ? 1 : 0); gl.uniform2f(U.uFs, this.fu?._.u ?? .5, this.fu?._.v ?? .5); const f = this.fu?._; gl.uniform4f(U.uFu, ...(f ? f.p : [0, 0, 5]), f ? f.g : 0); gl.bindVertexArray(this.nul); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); this.pr || this.fukusha(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.cv.width, this.cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.useProgram(this.pr.p); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, this.ft); gl.uniform1i(this.pr.u, 5); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); gl.bindVertexArray(this.nul); gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.ugokasu?.(n); if (this.kb) this.kb.egaku(this.kobito, this.Fk(), W, H, RM() ? 0 : n / 1000); }
  fukusha() { const gl = this.gl; this.pr = this.tsukuru(VS, `#version 300 es
precision highp float;uniform sampler2D t;out vec4 o;void main(){o=texelFetch(t,ivec2(gl_FragCoord.xy),0);}`); this.pr.u = gl.getUniformLocation(this.pr.p, 't'); }
}
const SEKAI = new Sekai; for (const [k, v] of Object.entries(window.SEKAI || {})) SEKAI[k] ??= v; window.SEKAI = SEKAI; export { SEKAI, RUI };
