# 案3　静かな一冊

紙の本・図録の静けさで読む HP。字の組みが主役で、写真と動画は図版として置く。
紙は灰みの緑、墨は青みの黒、差し色は鳥居の朱だけ。朱・黄土（研究）・空（制作）・墨（音楽活動）の四枚だけ、紙の色が違う。

- 冒頭：紙の上に立つ「Hello world!」。光がゆっくり回り、字の影が、鳥居・けやき・犬・人の影にかわり、また字の影へ戻る（WebGL2。使えない時・JS なしでは朱の字だけ）
- 目次：項目にふれると、行は動かずに、決まった場所へ図版と説明が出る。押すと行き先へ（スマホは章の名だけを並べ、押すとその章の項目と説明が開く。もう一手で行き先へ）
- 大宮：読み進めると頁がめくれ、同じ橋の上が、ミツバチの目・コウモリの声・大正八年より前へかわる（動きを減らす設定・JS なしでは四枚を並べる）
- 世界のつくりかた：式の P・M・R・E を指すか押すと、紙の上の影が替わる。P＝影に色がつく、M＝同じ形の木の影が、下へ返って根になる、R＝影どうしが線で結ばれる、E＝まわりの光と紙の色が替わる。重ねて選べる（16 通り）
- 川越・渋谷・胡蝶島：指すか押すと、同じ地点の別の受けとり方に一度めくれる。名前を押すと町へ
- 制作：空から見た町の見開きではじまる。紙の色が、そのまま空になる
- 目次の数字は、その駒が見える頁（画面の大きさで計算）。↗は、押すと別の頁へ出る物
- こびっと：奥・中・手前に立つ。粒はみな同じで、近い子ほど大きく見える。ふれるとふり向く
- 章：一枚の紙が前の紙の上に重なる。扉と宣言は縦書き、本文は横書き
- ほかの動きは三つだけ：章の移り変わり・線が引かれる・図版が開く。動きを減らす設定では止まる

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
| こびっと `img/ko/` | `buhin_kobito` の形を、変えずに向きだけ替えた八こまへ（`_dev/ko.py`）。`img/kage.webp` はその影絵 | © mitsulab |
| 大宮の四枚 `img/omiya/` | 公開中の氷川参道（mitsulab.jp/x/09）の同じ地点を写した物（`_dev/omiya_utsusu.py`）。二〜四枚目のことばも、そこにある文のまま。四枚目の典拠は氷川神社の公式の頁（musashiichinomiya-hikawa.or.jp/about/「参道の鳥居他石造物」）：大正8年に神門が建てられる以前には、神池を渡った先にも木造の明神鳥居があった。鳥居と橋の形、池の岸、杉の位置は推定 | © mitsulab |
| 三つの町 `img/machi/` | 公開中の川越・渋谷・胡蝶島（mitsulab.jp/x/12・14・58）の同じ地点を、人の目と別の受けとり方で写した物（`_dev/machi_utsusu.py`）。ことばも、そこにある文のまま | © mitsulab（川越：道と建物の平面 © OpenStreetMap contributors。渋谷：建物 国土交通省 PLATEAU（CC BY 4.0）、道 © OpenStreetMap contributors、明治の土地 国土地理院「明治期の低湿地データ」を加工。くわしくは各町の「この景色について」） |
| 影の遊び場 `img/asobi_kage.webp`・式の上の図 | 自作（`_dev/asobi.py`）。こびっとは同じ形のまま | © mitsulab |
| 港 `img/ooki/listen_*` | 公開中の「世界を聴く。」の函館の画。山・町・岸は国土地理院の標高タイル・全国最新写真・最適化ベクトルタイルを加工、空・床は Poly Haven（CC0） | © mitsulab（元の画の出典は「世界を聴く。」の出典の欄） |
| 案内マップ `img/ooki/map_*` | `/mitsulab/shina/omiya.html` の昼の画 | © mitsulab（地図は © OpenStreetMap contributors、頁内に表示） |
| 研究の図形 `img/kenkyu/` | `buhin_sasoi/img/kenkyu` の正。形と動きは同じ、色だけ朱と墨に | © mitsulab |
| 制作の動画 | `/mitsulab/img/fuda_v/jitsu_*`（`buhin_doga/v` の新しい版と同じ）。`img/koma/` はその中の一こま | © mitsulab（地図は © OpenStreetMap contributors、頁内に表示） |

外の JS・CSS の部品は使っていない。
