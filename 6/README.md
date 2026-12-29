# mitsulab｜デザイン案 6「溶け合う街」

写実の氷川参道の、輪郭を動かさずに、見え方だけが足もとから奥へ、光がにじむように替わっていく。章ごとに場所が変わり、次の景色は章の境といっしょに下からひらく。粒は、こびっとの体だけに使う。札は、画と題をいっしょに出す。画は静かに切り、ひらく時だけ粒が動く。指やマウスで触れると、触れた所から蜂の色・犬の色の見え方へ裏返る。研究の章だけは、朝の霧の並木に墨色の字。

「世界のひろげかた」の章では、同じ参道が、足もとから奥へ、ブン・コウ・碧の見え方に替わり、人の目へ帰る（一つの替わりは約 1.5 秒。送っても、こびっとに触れても、すぐ始まる）。`window.SEKAI.enter(名, {x,y})` があれば、こびっとに触れた時にそちらへ渡す。文は `_dev/tsukuru.py` の `SENGEN`・`HITO`・`MUSUBI`。フミとカタリが加わった時の文と「ふれると、…世界が生まれます。」は、同じ所の `FUMI_KATARI`・`FURERU` を True にすると出る。スマホは、文の画面と、こびっとに触れる画面を分けてある。

- `index.html` は `_dev/tsukuru.py` が作る。直接は直さない。文を直したら、もう一度 `tsukuru.py` を動かし、続けて「開発」から下の章の道具（`togo_hp/_dev/an/下の章/ateru.py`）を当てる。
- `js/machi.js` 景色とこびっとの描画（自作。外の部品なし）／`js/fuda.js` 札に触れた時の見え方（自作）／`js/an6.js` 道のりと操作／`css/an6.css` 組み。
- 立体が動かない端末は、静止画と字だけの頁になる（`?nogl` で確かめられる）。動きを減らす設定では、カメラの揺れと動画を止める。

## 使っている物
| 物 | 出どころ | 条件 |
|---|---|---|
| 景色の画 | mitsulab の元の画を切り出したもの | © mitsulab |
| 寄席・音の間・海峡・博物館・土と根・脇道・森の画 | `mitsulab/img/doga/`・`mitsulab/hp/img/kenkyu/`・`mitsulab/sankaku/media/` の公開ずみの画を切り出したもの | © mitsulab |
| 見え方の四枚 `img/hito_*`（人・蜂・声・影と枝の面、奥行き、影と枝の対） | mitsulab の氷川参道の立体から計算したもの（`togo_hp/_dev/an/見え方/作り方.md`、整えは `_dev/hito.py`、ブンの空のならしは `_dev/hitosora.py`）。蜂の紫外は目安で、測った値ではない | © mitsulab |
| 朝と昼の画 `img/asahi_*`・`omiyaasa_*`・`shibuyaasa_*`・`umiasa_*`・`michi_*`・`tsuchi_*`・`kan_*` | `mitsulab/img/hare_*`・`ba_omiya_*`・`ba_shibuya_*`・`ba_kochojima_*`・脇道・土と根・博物館の公開ずみの画の、色と明るさを `_dev/asa.py` で整えたもの（奥行きは夕方の画の物を使う） | © mitsulab |
| 研究の景色 `img/kiri_*` | `mitsulab/img/hare_*`（公開ずみの昼の参道）に、奥行きの画で霧を足したもの（`_dev/kiri2.py`） | © mitsulab |
| 札がひらく時の粒 `img/ake.webp` | `_dev/ake.py` で計算したもの | © mitsulab |
| ブンの花 | `js/machi.js` の中で、こびっとと同じ粒で組んだもの | © mitsulab |
| 奥行きの画 | 上の画から推定（Depth-Anything-V2-Small） | 道具は Apache-2.0 |
| 町の模型 `img/machi.webp` | `mitsulab/shina/town.png` の切り抜き | © mitsulab |
| こびっと `js/kobi.bin` | 共通部品の形から `_dev/kobi.py` で書き出し | © mitsulab |
| 立体が使えない時の画 `img/sugata.webp`・`img/hachi_*.webp` | この頁の描画を `_dev/sugata.py`・`_dev/hachie.py` で撮ったもの | © mitsulab |
| 書体 `font/` | Noto Serif JP（使う字だけ） | SIL OFL 1.1（`font/OFL.txt`） |

動画・表紙・写真は `/mitsulab/` の公開ずみの物を参照する。

## 作り直す時
`tsukuru.py` は、使う字が変わると書体の元（Noto Serif JP の可変書体と、そこから作った mincho.ttf・mincho-l.ttf）を探す。置き場所は `tsukuru.py` の `F`。無い時は Google Fonts の Noto Serif JP を置く。`prep.py`・`depth.py`・`machi_kirinuki.py`・`kiri.py`・`depth2.py`・`prep2.py`・`morisp.py`・`asa.py` は画を作った時の記録で、中の置き場所は当時のもの。

© mitsulab. All rights reserved.
