# デザイン案 2　あそび場のポスター

大きな字と五つの色（桃・朱橙・深緑・墨・生成り）だけで組んだ、街に貼るポスターのような頁。
どの章も、つかむ・返す・はめる・すべらせると中身が出る。

## 章と遊び

| 章 | 遊び |
|---|---|
| 冒頭 | 一字ずつの駒をつかんで投げる。3.2 秒さわらないと元の字へ戻る |
| とは | 丸を押すと二つにわかれる |
| 世界のつくりかた | ひとつの絵を四つの道具で替える。P＝見える色、M＝同じ形の名前、R＝結ぶ線、E＝まわりの景色。物はつかめて、結んであると、つられて動く。物を押すと、その名前だけ替わる（絵の中の字は、共通の中身にある言葉だけ） |
| こびっと | 十六の扉を返す |
| 開発 | 引き戸を引く（スマホは、ふすまを横へ） |
| 作品 | つるした四つを揺らす |
| 執筆 | 本を手で回すか、丸い印を押すと、裏に説明 |
| 研究 | 小さな図形が、大きな枠へはまる |
| 制作 | 駒を押すと大きい所へ。空いた所のとなりは、すべる |
| 音楽 | 三角をはじくと弦が鳴る（押した時だけ） |
| ワークショップ | 三つの穴を動かして、のぞく |
| コンタクト | 字が降って、積もる |

## 直し方

- `python _dev/tsukuru.py`：`index.html` を書き出す（文は共通の中身から読む）。`index.html` は直接直さない。
- 字を足した時は `FONT=元の書体の置き場 python _dev/tsukuru.py --f` で、書体も切り出す。
- `python _dev/shiraberu.py katachi`（はみ出し・重なり・大きさ）／`link`（行き先と文の照合）／`hayasa`（速さ）
- `python _dev/asobi.py pc|sp|kagi|sizuka 画の置き場`：遊びを本当にさわって確かめる。
- `python _dev/narabi.py 仮の置き場`：見くらべの画 `_mihon/narabi.jpg`。

公開に要らない物：`_dev/`・`_mihon/`・この README。

## 出どころ

| 物 | 出どころ | 条件 |
|---|---|---|
| Dela Gothic One（見出し） | google/fonts | SIL OFL 1.1（`font/DelaGothicOne_OFL.txt`）。使う字だけ切り出し |
| LINE Seed JP（本文・小見出し） | google/fonts | SIL OFL 1.1（`font/LINESeedJP_OFL.txt`）。使う字だけ切り出し |
| matter-js 0.20.0（ぶつかる計算） | npm | MIT（`js/matter_LICENSE.txt`） |
| Hello world! の字形・柄・動き・弦の音 | この案のために自作（音は計算で合成） | © mitsulab |
| こびっと・動画・表紙・研究の図形・写真 | mitsulab の共通の素材 | © mitsulab |
| 案内マップの地図 | OpenStreetMap | © OpenStreetMap contributors（頁に表示） |
