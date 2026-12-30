# 物質の常識を変えた発見

**ノーベル物理学賞・化学賞から読む材料科学**　｜　Bussei Features 連載企画　｜　2026年12月31日

「青色LEDで、なぜ青だけが難しかったのか」。身近な製品から一つの問いを選び、原著のグラフを読み、物質を変えると測定値がどう動くかを試す。最後に、受賞理由が実験のどの部分に対応するかを公式記録で確かめる。

[序章「ノーベル賞を12の実験で読む」](https://features.bussei.jp/nobel/introduction/)と全4章・12の問いで構成する。序章には1テーマ1報の年表、実験と授賞理由の対応表、計算例を置く。全体の案内は12本の各論から独立させる。[第1章の3本](https://features.bussei.jp/nobel/#light-power)、[第2章の3本](https://features.bussei.jp/nobel/#electrons)、[第3章の3本](https://features.bussei.jp/nobel/#bonding)、[第4章の3本](https://features.bussei.jp/nobel/#structure)を日英で公開した。企画IDと掲載番号を区別する。

## 入口は一つ、探し方は三つ

[総合トップ](https://features.bussei.jp/)に[金属資源の科学](https://features.bussei.jp/metals/)と[物質の常識を変えた発見](https://features.bussei.jp/nobel/)を並べ、[物質の常識を変えた発見の英語版](https://features.bussei.jp/en/nobel/)にも同じ目次を置く。既刊の量子トンネル記事は両特集から同じURLへ案内する。序章と各論の対応は[年表と出典](nobel-intro.mjs)と[検算](tests/nobel-intro.test.mjs)で管理する。以下は記事の公開に合わせて拡張する案。

1. **製品・現象から探す**　スマートフォンの光、電池、磁気記録から最初の3本へ。何が測れれば疑問に答えられるかを各カードの1行目に置く。
2. **年から探す**　物理と化学を2段に並べる。受賞年、原著発表年、実証年を異なる記号で示す。共同受賞は授賞理由の部分ごとに開き、他の功績を消さない。モバイルは年代を選ぶ縦の一覧にする。
3. **物質・手法から探す**　GaN、LiCoO₂、Fe/Crなどの材料、発光・輸送・蓄電などの物性、回折・顕微鏡などの測定法で絞る。たとえば同じ炭素からフラーレンとグラフェンをたどれる。手法だけの賞を特定の元素の業績として数えない。

基調色は既刊の紺・青緑。金は選択した年や実験点に絞る。年表の点と表を同期し、タップ・キーボードのどちらからも出典に移れるようにする。色だけに意味を持たせず、全図に単位と数値表を添える。写真、メダル、財団ロゴ、原図の転載を前提にしない。

## 全4章の編集案

公式の受賞概要を各行にリンクした。右欄は次に確認する原著のデータと問いで、まだ検証していない成果を断言しない。異なる受賞年を結ぶ線は編集上の読書経路で、発見間の因果関係を表さない。

| ID | 仮題 | 公式記録 | 予定する図と、確かめたいこと |
|---|---|---|---|
| **第1章** | **光る、蓄える、読み出す** | | |
| N01 | [なぜ青色LEDは難しかったのか？](https://features.bussei.jp/nobel/blue-led/) | [物理2014](https://www.nobelprize.org/prizes/physics/2014/summary/) | GaNの正孔伝導とInGaN発光層を別々に図示。ピーク波長と光出力の違いを示し、20 mAでの光子数を再計算する。 |
| N02 | [リチウムイオン電池の電圧を決めるのは何か？](https://features.bussei.jp/nobel/lithium-ion-voltage/) | [化学2019](https://www.nobelprize.org/prizes/chemistry/2019/summary/) | 電極ごとの電位と組成を並べる。対Li電位から両極の差を求め、容量・エネルギー密度と区別する。 |
| N03 | [磁化の向きでなぜ抵抗が変わるのか？](https://features.bussei.jp/nobel/giant-magnetoresistance/) | [物理2007](https://www.nobelprize.org/prizes/physics/2007/summary/) | 磁性層と非磁性層の断面、磁場対抵抗。抵抗変化率を二つの分母で比較し、温度・膜厚を固定する。[磁気記録](https://features.bussei.jp/bit-density/)から誘導。 |
| **第2章** | **電子の通り道をつくる** | | |
| N04 | [半導体の接合からヘテロ構造へ](https://features.bussei.jp/nobel/semiconductor-heterostructures/) | [物理1956](https://www.nobelprize.org/prizes/physics/1956/summary/)・[物理2000](https://www.nobelprize.org/prizes/physics/2000/summary/) | バンド図と電流の制御。2000年はヘテロ構造と集積回路の二つの授賞理由を分ける。[微細化](https://features.bussei.jp/chip-scaling/)に接続。 |
| N05 | [量子トンネル効果で何が障壁を通り抜けるのか？](https://features.bussei.jp/nobel/quantum-tunneling/) | [物理1973](https://www.nobelprize.org/prizes/physics/1973/summary/)・[物理2025](https://www.nobelprize.org/prizes/physics/2025/summary/) | [既刊第26回](https://features.bussei.jp/nobel/quantum-tunneling/)を全面改稿。9回の受賞を示し、1985年の実験から2026年の接合の加工・評価までたどる。 |
| N06 | [銅酸化物の超伝導をどう確かめるか？](https://features.bussei.jp/nobel/cuprate-superconductivity/) | [物理1987](https://www.nobelprize.org/prizes/physics/1987/summary/) | 抵抗と磁化の温度依存を比較。転移の始まり、ゼロ抵抗、遮蔽の判定を分け、[既刊の臨界温度](https://features.bussei.jp/superconductivity/)と役割を分ける。 |
| **第3章** | **結合の仕方で機能が変わる** | | |
| N07 | [フラーレンとグラフェン、同じ炭素で何が違う？](https://features.bussei.jp/nobel/carbon-cages-and-sheets/) | [化学1996](https://www.nobelprize.org/prizes/chemistry/1996/summary/)・[物理2010](https://www.nobelprize.org/prizes/physics/2010/summary/) | C₆₀の質量スペクトルとグラフェンの電気伝導から、各測定で構造や物性についていえる範囲を切り分ける。 |
| N08 | [高分子に電流を流すには何を変えるか？](https://features.bussei.jp/nobel/conducting-polymers/) | [化学1963](https://www.nobelprize.org/prizes/chemistry/1963/summary/)・[化学2000](https://www.nobelprize.org/prizes/chemistry/2000/summary/) | 重合・立体規則性と導電性高分子の二つの功績を分ける。処理液の濃度ごとにP3HTの伝導率を比較し、熱電出力因子を検算する。 |
| N09 | [金属有機構造体の吸着性能をどう測るか？](https://features.bussei.jp/nobel/mof-adsorption/) | [化学2025](https://www.nobelprize.org/prizes/chemistry/2025/summary/) | 孔の大きさと吸着等温線。分子種・温度・圧力をそろえ、最大吸着量と圧力範囲内で取り出せる量を区別する。 |
| **第4章** | **構造をどう証明するか** | | |
| N10 | [結晶には必ず繰り返しがあるのか？](https://features.bussei.jp/nobel/crystals-and-quasicrystals/) | [物理1914](https://www.nobelprize.org/prizes/physics/1914/summary/)・[物理1915](https://www.nobelprize.org/prizes/physics/1915/summary/)・[化学2011](https://www.nobelprize.org/prizes/chemistry/2011/summary/) | 回折を発見すること、構造を解くこと、準結晶を同定することを分ける。規則性と並進周期が回折点にどう現れるかを比べる。 |
| N11 | [顕微鏡の明るい点は原子なのか？](https://features.bussei.jp/nobel/imaging-atoms/) | [化学1982](https://www.nobelprize.org/prizes/chemistry/1982/summary/)・[物理1986](https://www.nobelprize.org/prizes/physics/1986/summary/) | 結晶学的電子顕微鏡法、電子光学、走査トンネル顕微鏡の信号形成を対照。定電流像でバイアスと設定電流を変えたときの比較。 |
| N12 | [量子ドットはなぜ粒径によって色が変わるのか？](https://features.bussei.jp/nobel/quantum-dot-colour/) | [化学2023](https://www.nobelprize.org/prizes/chemistry/2023/summary/) | 量子ドットの粒径と吸収端・発光ピーク。測定した粒径から閉じ込めのエネルギーを計算し、発光素子はN01と対照する。 |

## 公開記事の検証記録

2026年12月31日に第1〜4章の12本を日英で検証。本文はリードと各節の2段落から、空白、数式、HTMLを除いて集計。図表や参考文献は含めない。

| 記事と再計算 | 日本語 | 英語（文字） | 図表 | 数式 | 資料 |
|---|---:|---:|---:|---:|---:|
| [1-1 青色LED](SOURCES.md#source-blue-led) | 5,168 | 8,326 | 7 | 9 | 18 |
| [1-2 リチウムイオン電池](SOURCES.md#source-lithium-ion-voltage) | 5,030 | 8,327 | 8 | 8 | 19 |
| [1-3 巨大磁気抵抗](SOURCES.md#source-giant-magnetoresistance) | 5,041 | 8,470 | 8 | 10 | 15 |
| [2-1 半導体のヘテロ構造](SOURCES.md#source-semiconductor-heterostructures) | 5,164 | 8,771 | 8 | 9 | 20 |
| [2-2 量子トンネル効果](SOURCES.md#source-nobel) | 6,140 | 11,134 | 9 | 19 | 22 |
| [2-3 銅酸化物の超伝導](SOURCES.md#source-cuprate-superconductivity) | 5,063 | 8,944 | 9 | 9 | 18 |
| [3-1 フラーレンとグラフェン](SOURCES.md#source-carbon-cages-and-sheets) | 5,301 | 8,889 | 8 | 7 | 20 |
| [3-2 導電性高分子](SOURCES.md#source-conducting-polymers) | 5,181 | 9,170 | 9 | 8 | 15 |
| [3-3 金属有機構造体](SOURCES.md#source-mof-adsorption) | 5,213 | 8,729 | 9 | 7 | 17 |
| [4-1 結晶と準結晶](SOURCES.md#source-crystals-and-quasicrystals) | 5,270 | 9,800 | 8 | 8 | 21 |
| [4-2 電子顕微鏡と走査トンネル顕微鏡](SOURCES.md#source-imaging-atoms) | 5,145 | 9,478 | 8 | 7 | 18 |
| [4-3 量子ドット](SOURCES.md#source-quantum-dot-colour) | 5,163 | 9,261 | 9 | 7 | 20 |

第3章は炭素のかごとシート、高分子の鎖、気体が出入りする細孔の順で構成。[第3章の検算](tests/chapter-three.test.mjs)では炭素の結合数、グラフェンの準位、薄膜の抵抗と出力因子、メタンの取り出し量を検証する。

第2章では界面に集めた電子の移動度、量子標準が作る電流、超伝導転移を判定する電圧と磁化を順に扱う。N05は既刊のURLと資料一覧第26回の位置を保ち、N04とN06を結ぶ実験を追加。[第2章の検算](tests/chapter-two.test.mjs)は図の数値、段落と図の出典、序章と各論からの順路を含む。

### N01　青色LED

冒頭は「青い光を出す材料があれば、明るいLEDは作れるか」。[天野ら（1989）](https://doi.org/10.1143/JJAP.28.L2112)のMg添加GaNのp型伝導と、[中村ら（1994）](https://doi.org/10.1063/1.111832)の発光素子を、材料の測定と素子の測定に分ける。[2014年の公式解説](https://www.nobelprize.org/uploads/2018/06/popular-physicsprize2014-1.pdf)と照合する。

[1994年論文の抄録](https://cir.nii.ac.jp/crid/1363670320909732480)には室温・順電流20 mA、代表的な光出力1,500 µW、ピーク450 nm、半値幅70 nm、外部量子効率の最高値2.7％がある。光をすべて450 nmと仮定し、1光子のエネルギー hc/λ、光子数と注入電子数の比 ePλ/(hcI) を順に求めると約2.72％。これは桁の検算である。代表値と最高値が同一素子で得られたという仮定は置けず、厳密な照合にはスペクトルの積分と同一条件の測定が要る。光度、光出力、量子効率を別々の量として表示する。

### N02　電池

[Whittingham（1976）](https://doi.org/10.1126/science.192.4244.1126)と[Mizushimaら（1980）](https://doi.org/10.1016/0025-5408(80)90012-4)から、電極、対極、組成範囲、充放電方向を抜き出す。さらに[受賞解説](https://www.nobelprize.org/uploads/2019/10/popular-chemistryprize2019.pdf)から吉野らの負極・電池構成の一次資料をたどる。3人の受賞者ごとに「何が実証され、何が課題として残ったか」を1行で書く。正極単独の数値とセル全体の値を混ぜず、既刊の[元素量の計算](https://features.bussei.jp/batteries/)へつなぐ。

### N03　巨大磁気抵抗効果

[Baibichら（1988）](https://doi.org/10.1103/PhysRevLett.61.2472)と[Binaschら（1989）](https://doi.org/10.1103/PhysRevB.39.4828)の試料構造、層厚、磁場方向、測定温度を横並びにする。同じ一対の抵抗に対し、平行状態と反平行状態のどちらを分母に取るかで変化率が動くことを示す。原著のゼロ磁場状態と反平行状態が等しいかは個別に確認する。書き込む材料と読み出すセンサーを区別する。

## 選定台帳と検証方法

[編集台帳（CSV）](editorial/nobel-1901-2026.csv) は部門と年の組を1行にした。公式の [Nobel Prize API 2.1](https://api.nobelprize.org/2.1/nobelPrizes?limit=1500&sort=asc) の `awardYear` と `category.en` で1901〜2026年を絞り、授賞なしを `topMotivation` で確認。2026年12月30日取得。[物理学賞の統計](https://www.nobelprize.org/prizes/facts/facts-on-the-nobel-prize-in-physics/)と[化学賞の統計](https://www.nobelprize.org/prizes/facts/facts-on-the-nobel-prize-in-chemistry/)で照合した。

| 区分 | 年枠 | 授賞あり | 授賞なし | 受賞者延べ |
|---|---:|---:|---:|---:|
| 物理学賞 | 126 | 120 | 6 | 231 |
| 化学賞 | 126 | 118 | 8 | 202 |

上表は両部門の全記録。材料関連の件数は未確定。台帳の内訳は既刊の主題19枠、未判定219枠、授賞なし14枠である。既刊に背景として出る賞は別途判定する。賞の年枠は共同受賞でも1、受賞者延べ数は受賞ごとに集計した。API応答を `.cache/nobel38.json` に保存し、`python scripts/nobel-index.py` で再作成できる。編集ID、テーマ、受賞年の対応は [nobel-plan.json](nobel-plan.json) を正本とする。

- **中心テーマ**　授賞理由そのものが、固体・分子材料の合成、構造、物性または材料機能を使う素子に直接関係する。公式記録と原著の試料・測定量を対応付ける。
- **測定・理論**　材料の解明に使われた具体例を原著で確認できる。中心テーマと切り替えて表示する。後世の応用だけを根拠に受賞理由を書き換えない。
- **保留**　一般理論や周辺技術で材料との関連が間接的なものは根拠とともに保留する。全件の判定を終えるまで網羅性や材料関連比率をうたわない。
- **功績の帰属**　共同受賞は受賞者ごとの `motivation` と `portion` を確認する。発見、追試、製品化を年表で区別し、原著の共著者や関連する先行研究も示す。
- **データの扱い**　[API利用条件](https://www.nobelprize.org/about/terms-of-use-for-api-nobelprize-org-and-data-nobelprize-org/)を参照。公式データはローカルに保存し、独自編集の選定と区別する。財団の公認を示唆しない。図版や論文本文の使用条件は別途確認する。

## 公開順と品質管理

1. 第1章はN01、N02、N03の順に公開。図表の計算と日英の読み順は[第1章のテスト](tests/chapter-one.test.mjs)で確認する。未確認の企画を公開カードに入れない。
2. [第4章の検算](tests/chapter-four.test.mjs)では、回折の幾何と強度、電子顕微鏡の伝達関数、トンネル電流と探針の変位、量子ドットの吸収と粒径を扱う。各回に「問い、測定値、再計算、解釈の限界、次に行う実験」を置く。図の標準状態がJavaScriptなしでも伝わり、日英・狭幅・明暗・共有URLで条件と出典を保持できるかを検証する。
3. Notesには理論の演習、Toolsには再計算、Data & AIには横断的な物性比較、Reviewには近年の追試や発展をつなぐ。各記事の公開時に実在する関連ページを確認する。
4. 新たな受賞発表ごとに台帳を更新する。受賞年と原著年を別に保存する。受賞発表直後は公式資料で確認できる範囲を明記し、原著を精査した後に解説を増補する。
5. 目標の1万PVは、連載全体・公開後90日・日英合計という評価案にする。集計が可能なら個別記事の閲覧数、検索からの流入、図の操作、次の記事への遷移を分けて確認する。予測値や達成実績は現段階で置かない。
