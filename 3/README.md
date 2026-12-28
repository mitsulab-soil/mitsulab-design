# 案3　静かな一冊

紙の本・図録の静けさで読む HP。字の組みが主役で、写真と動画は図版として置く。
紙は灰みの緑、墨は青みの黒、差し色は鳥居の朱だけ。

- 冒頭：紙の上に立つ「Hello world!」。光がゆっくり回り、影が動く（WebGL2。使えない時・JS なしでは朱の字だけ）
- 目次：項目にふれる（スマホは押す）と、その場で図版と説明が開く。もう一手で行き先へ
- 章：一枚の紙が前の紙の上に重なる。扉と宣言は縦書き、本文は横書き
- 動きは三つだけ：章の移り変わり・線が引かれる・図版が開く。動きを減らす設定では止まる

## 作り直し方
`mitsulab-design/3` で `python _dev/tsukuru.py`（文字を足した時は、元の書体を置いたフォルダを `FONT=` で渡す）。
文の元は `togo_hp/_dev/an/中身.txt`・`_dev/宣言_正.md`・`_dev/iriguchi.py`。`index.html` は生成物なので直接直さない。
画面の確かめは `python _dev/miru.py 出す所 幅 高さ [章…]`。公開ずみの画・動画は `/mitsulab/` の物を読み、まだ無い物があれば `img/v/` に写す。

## 出どころ
| 物 | 出どころ | 条件 |
|---|---|---|
| しっぽり明朝 Regular・Medium | github.com/fontdasu/ShipporiMincho（google/fonts から） | SIL OFL 1.1（`font/shipporimincho_OFL.txt`）。使う字だけにしぼり、字間の情報を足した |
| Spectral ExtraLight・Light・Regular | github.com/productiontype/Spectral（google/fonts から） | SIL OFL 1.1（`font/spectral_OFL.txt`）。使う字だけにしぼった |
| 紙の質感 `img/kami.webp` | 自作（計算で作成） | © mitsulab |
| こびっと `img/ko/` | `buhin_kobito` の形を、変えずに静止画へ | © mitsulab |
| 研究の図形 `img/kenkyu/` | `buhin_sasoi/img/kenkyu` の正。形と動きは同じ、色だけ朱と墨に | © mitsulab |
| 制作の動画 | `/mitsulab/img/fuda_v/jitsu_*`（`buhin_doga/v` の新しい版と同じ）。`img/koma/` はその中の一こま | © mitsulab（地図は © OpenStreetMap contributors、頁内に表示） |

外の JS・CSS の部品は使っていない。
