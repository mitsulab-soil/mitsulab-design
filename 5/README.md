# デザイン案 5「受けとり方で変わる頁」

一つの中身を、人・蜂・木・計算機の四つの組みで読む頁。切りかえは `html[data-me]` だけで決まる。

- `index.html`　`_dev/tsukuru.py` が作る（じかに直さない）。文は `togo_hp/_dev/an/中身.txt`・`_dev/宣言_正.md`・`_dev/プロフィール_正.md`、図鑑シリーズと LINEスタンプの札は `_dev/iriguchi.py` の文。
- `css/an5.css`　四つの組み（PC とスマホは別の組み）
- `js/e.js`　画面いっぱいの動く画（WebGL2 のシェーダー一つ。自作）
- `js/kumu.js`　組みかえ、点の道しるべ（蜂）、幹と枝（木）、画の明るさと色を数える（計算機）
- 検査：`python _dev/tameshi.py`（はみ出し・字の大きさ・重なり・リンク）、`python _dev/hayasa.py 出力先`（速さ・切りかえ・キーボード・WebGL なし・動きを減らす設定）。どちらも自分でサーバーを立て、終わると止める。
- 字を変えたら `python _dev/shotai.py`（書体の切り出し）を回し直す。
- `?me=hachi` などで、はじめの受けとり方を指定できる。`?nogl` で WebGL なしを試せる。

## 模式のところ
- 蜂：紫外・青・緑を、人に見える色へ移した模式。紫外は写真に写っていないので、空と明るい所から当てた推しの値。粗い見え・空の偏光の向き・動く葉の目立ち方も模式で、測定の結果ではない。
- 木：光のくる方・幹をのぼる動き・地面のふるえの模式。
- 計算機：景色の数は、画の明るさをもとに 0〜99 で描いた模式。札の下の数は、その画の赤・緑・青の平均（0〜255）をその場で数えた値（棒は明るさの分布）。枠は、鳥居・灯籠・幹の位置を人が決めて描いたもので、自動の検出ではない。

## 出どころ
| もの | 出どころ | 条件 |
|---|---|---|
| Shippori Mincho（`font/mincho*.woff2`） | The Shippori Mincho Project Authors | SIL OFL 1.1（この頁の字だけに切り出し） |
| Zen Kaku Gothic New（`font/kaku*.woff2`） | The Zen Kaku Gothic Project Authors | SIL OFL 1.1（同上） |
| JetBrains Mono（`font/mono.woff2`） | The JetBrains Mono Project Authors | SIL OFL 1.1 |
| 参道の画と奥行き | `/mitsulab/img/`・`/mitsulab/img/oku/`（mitsulab が作った 3D） | © mitsulab |
| 札の画と動画 | `/mitsulab/img/fuda_v/`、本の表紙 `/mitsulab/img/kdp_*`・`v/`（`buhin_hon` の写し） | © mitsulab |
| 研究の図 `img/*.svg` | `buhin_sasoi/img/kenkyu/`（余白だけ詰めた） | © mitsulab |
| こびっと `img/ko/` | 共通部品の形から焼いた立ち姿（形・色・粒は変えていない） | © mitsulab |

外の JavaScript の部品は使っていない。

© mitsulab. All rights reserved.
