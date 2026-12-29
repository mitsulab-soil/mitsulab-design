# mitsulab｜デザイン案 6「溶け合う街」

写実の氷川参道の、輪郭を動かさずに、見え方だけが足もとから奥へ、光がにじむように替わっていく。章ごとに場所が変わり、次の景色は章の境といっしょに下からひらく。粒は、こびっとの体だけに使う。研究の章だけは、朝の霧の並木に墨色の字。

冒頭のあとは、ちょうど二画面。一つめは「世界のひろげかた」の文（PC は縦書き、スマホは横書きで、全部が一画面）。二つめは、こびっとの紹介の画面（大きな一人、その子の世界、ことば、code）。そのすぐ次が「開発」。紹介の画面の中身は `sekai/`（元は `togo_hp/mitsulab-design-tane/`）。`js/an6.js` が `SEKAI.oku(#shokai)` で置き、画面の外では `SEKAI.yasumi` で休ませ、紹介の画面が全部を覆っている間は、頁の景色のほうを描かない。冒頭のこびっとに触れると、二つめへ進み、`SEKAI.enter(名)` でその子が出る。文は `_dev/tsukuru.py` の `SENGEN`・`HITO`・`MUSUBI`。

- `index.html` は `_dev/tsukuru.py` が作る。直接は直さない。文を直したら、もう一度 `tsukuru.py` を動かし、続けて「開発」から下の章の道具（`togo_hp/_dev/an/下の章/ateru.py`）、紹介の画面の部品（`_dev/sekai_ireru.py`）、札のまわりの背景（`mitsulab-design-tane/haikei/_dev/ateru.py`）の順に当てる。
- `js/machi.js` 景色とこびっとの描画（自作。外の部品なし）／`js/an6.js` 道のりと操作／`css/an6.css` 組み。
- 立体が動かない端末は、静止画と字だけの頁になる（`?nogl` で確かめられる）。動きを減らす設定では、カメラの揺れと動画を止める。

## 使っている物
| 物 | 出どころ | 条件 |
|---|---|---|
| 景色の画 | mitsulab の元の画を切り出したもの | © mitsulab |
| 寄席・音の間・海峡・博物館・土と根・脇道・森の画 | `mitsulab/img/doga/`・`mitsulab/hp/img/kenkyu/`・`mitsulab/sankaku/media/` の公開ずみの画を切り出したもの | © mitsulab |
| 朝と昼の画 `img/asahi_*`・`omiyaasa_*`・`shibuyaasa_*`・`umiasa_*`・`michi_*`・`tsuchi_*`・`kan_*` | `mitsulab/img/hare_*`・`ba_omiya_*`・`ba_shibuya_*`・`ba_kochojima_*`・脇道・土と根・博物館の公開ずみの画の、色と明るさを `_dev/asa.py` で整えたもの（奥行きは夕方の画の物を使う） | © mitsulab |
| 研究の景色 `img/kiri_*` | `mitsulab/img/hare_*`（公開ずみの昼の参道）に、奥行きの画で霧を足したもの（`_dev/kiri2.py`） | © mitsulab |
| ブンの花 | `js/machi.js` の中で、こびっとと同じ粒で組んだもの | © mitsulab |
| 奥行きの画 | 上の画から推定（Depth-Anything-V2-Small） | 道具は Apache-2.0 |
| 町の模型 `img/machi.webp` | `mitsulab/shina/town.png` の切り抜き | © mitsulab |
| こびっと `js/kobi.bin` | 共通部品の形から `_dev/kobi.py` で書き出し | © mitsulab |
| 書体 `font/` | Noto Serif JP（使う字だけ） | SIL OFL 1.1（`font/OFL.txt`） |

動画・表紙・写真は `/mitsulab/` の公開ずみの物を参照する。

## 作り直す時
`tsukuru.py` は、使う字が変わると書体の元（Noto Serif JP の可変書体と、そこから作った mincho.ttf・mincho-l.ttf）を探す。置き場所は `tsukuru.py` の `F`。無い時は Google Fonts の Noto Serif JP を置く。`prep.py`・`depth.py`・`machi_kirinuki.py`・`kiri.py`・`depth2.py`・`prep2.py`・`morisp.py`・`asa.py` は画を作った時の記録で、中の置き場所は当時のもの。

© mitsulab. All rights reserved.
