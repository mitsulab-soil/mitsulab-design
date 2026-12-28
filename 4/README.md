# デザイン案 4「こびっとの町」

写実の町を、こびっとといっしょに一本の道で歩いて行く頁です。章ごとに町の場所があり、壁・戸口・棚・窓・看板に、文と動画と表紙がはまっています。「町の地図」から、どこへも一手で行けます。

## しくみ
- 町は Blender の台本一本で組んでいます（`_dev/machi.py`、置き方の数字は `_dev/oki.py`）。朝から夕方へ、場所ごとに光が変わります。
- 道の上の決まった場所から画と奥行きを撮り（`_dev/toru.py`）、頁では WebGL2 で、いまの立ち位置から見た景色に投影し直しています（`machi.js`）。写実のまま、軽く歩けます。
- 字・動画・表紙は HTML です。町の板の寸法に合わせて重ねているので、選べて、読み上げられ、検索できます。
- こびっとは、公開中の HP と同じ部品（`/mitsulab/js/kobito.js`）の立体です。
- WebGL2 や JavaScript が使えない時は、ふつうの縦の頁になります。動きを減らす設定では、歩く動きを出さず、場所を切りかえます。

## 作り直す順
置き場（大きな途中の物）は環境変数 `AN4` で決めます。

0. `_dev/ki.py` で、木・灯籠・植木を自分たちの町のデータから取り出す
1. `blender -b -P _dev/machi.py`（町を組む）
2. `blender -b machi.blend -P _dev/toru.py -- 出し先 2560 1440 32 A0 S0 … --f`（A＝正面、B・C・D＝道の途中、S0＝スマホの冒頭、ZP・ZS＝地図）
3. `python _dev/gasou.py 出し先 2560 78`（頁用の webp と奥行き。地図の ZP・ZS は cwebp で `img/chizu.webp`・`img/chizu_s.webp` に）
4. `python _dev/kumu.py --f`（index.html と書体）→ `python _dev/tashika.py`（文と行き先の確かめ）→ `python _dev/miru.py`（画面の確かめ）→ `python _dev/kensa.py`（五つの幅で、切れ・重なり・速さの検査）

## 出どころ
- 木・石・壁・樹皮の質感：Poly Haven（CC0）、葉の質感：ambientCG（CC0）
- 木と灯籠の形：mitsulab の大宮・川越の町のデータから
- 書体：しっぽり明朝、Zen 角ゴシック New（どちらも SIL Open Font License 1.1）。使う字だけにしています
- 文・動画・本の表紙・図形・こびっと：mitsulab

© mitsulab. All rights reserved.
