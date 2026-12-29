/* © mitsulab. 章ごとの場。f＝画の高さに対する焦点距離、hy＝地平、as＝縦横比。
   moto＝場の出どころ：立体＝元の立体から焼いた物、見積もり＝公開中の画と奥行きから逆算した物。
   kz＝見せ方のために決めた数のうち、章の広さに合わせて替える物（空気で弱まる分は、天気で変わる仮の数）。研究で分かっている数は替えない。
   fk＝ミミのたどる木 [番号, 根もとの x, z]。ji＝題の字を、その章の元の色から変える時だけ書く（{子:'sumi'|'shiro'}） */
const KOU = (空気, 声 = 150) => ({ kou: { 空気, いちばん小さい声: 声 } });
export const BA = {
  sho: { kaihatsu: 'omiya', sakuhin: 'kaikyo', shippitsu: 'umiasa', kenkyu: 'kiri', seisaku: 'shibuyaasa', ongaku: 'kawagoeasa', workshop: 'michi' },
  omiya: { moto: '見積もり', v: 4, kz: KOU(.25), pc: { f: 1.908, hy: .655, as: 1.7778 }, sp: { f: .7136, hy: .55, as: .46182 } },
  kaikyo: { moto: '見積もり', v: 4, ji: { bun: 'sumi' }, kz: KOU(.5), pc: { f: 1.25, hy: .5, as: 1.6 }, sp: { f: 1.25, hy: .5, as: .5 } },
  umiasa: { moto: '見積もり', v: 4, kz: KOU(.4), pc: { f: 1.138, hy: .44, as: 1.7778 }, sp: { f: .7005, hy: .487, as: .46182 } },
  shibuyaasa: { moto: '見積もり', v: 4, kz: KOU(.2), pc: { f: .9815, hy: .6, as: 1.7778 }, sp: { f: .64, hy: .585, as: .46182 } },
  kawagoeasa: { moto: '見積もり', v: 4, kz: KOU(.5), pc: { f: 1.1796, hy: .625, as: 1.7778 }, sp: { f: .6633, hy: .63, as: .46182 } },
  kiri: { moto: '立体', v: 3, kz: KOU(.6), pc: { f: 1.0625, hx: .502, hy: .515, as: 1.6, fk: [22, 0, 5] }, sp: { f: .98, hx: .502, hy: .508, as: .5, fk: [24, 0, 5] } },
  michi: { moto: '立体', v: 3, kz: { ...KOU(.6), aoi: { しずけさ: .12 } }, pc: { f: 1.8042, hx: .1814, hy: .5264, as: 1.6, fk: [20, 5.3, 8.4] }, sp: { f: 1.8048, hx: -1.1924, hy: .5265, as: .5, fk: [21, 5.71, 13.7] } },
};
