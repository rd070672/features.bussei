# 元素と資源の特集　資料と再現方法

2026-12-30 確認。図は独自に作図した。表の値は出典が示す推定や丸めを含み、表示桁は精度を保証しない。誤差の分布を仮定せず、信頼区間は付けていない。

## 原表との照合

次の3ファイルをリポジトリ直下の .cache に指定名で保存する。Python 3.12 と pypdf 6.21.4 で `python scripts/extract.py` を実行し、`git diff -- minerals.json land.json countries.json` で差を調べる。SHA-256 が一致しないときは原版と抽出規則を再確認する。PDFは配信物に含めない。

- year.pdf は USGS [Mineral Commodity Summaries 2026, v1.2](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf)。各章の世界生産・埋蔵量表の2025年推計と埋蔵量を使用。印刷ページはPDF通し番号から4を引く。Appendix C, p. 217 に埋蔵量の更新と銅の例がある。
- ab は USGS [Professional Paper 1802–A](https://pubs.usgs.gov/pp/1802/a/pp1802a.pdf#page=13)（2017）p. A7, Table A1。原典にある地殻存在度の推定値から対象9元素の数値だけを使用。いずれも米国政府刊行物。第三者の著作物を除きパブリックドメイン。表のレイアウトや既存の図版は未転載。
- world.geojson は [Natural Earth 1:110m Admin 0 v5.1.2](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_admin_0_countries.geojson)。[パブリックドメイン](https://www.naturalearthdata.com/about/terms-of-use/)。国・地域のコードで集計表と対応させ、正距円筒図法でSVGの座標に変換。南極を除外し、国境は原データに従った。小さな地域は数値表でも確認できる。日英の名称は既存の表記を優先し、未掲載の国・地域には Natural Earth の NAME_JA と NAME_EN を使う。TWN は日本語で「台湾」と表記した。

minerals.json の page はPDF通し番号、ppm は質量ppm。rows は鉱山生産量、埋蔵量、銅のみ精製量の順。純分のトンに換算（千tは1,000倍、kgは0.001倍）。希土類は酸化物換算。上付きの脚注番号は抽出時に対象行ごとに除く。WLD は丸め済み世界計、OTH はその他、W は非開示、NA は値なし、Small は少量、> は下限、null は白金族合計のみのため単元素に分割不可。原表のダッシュは脚注の定義どおりゼロ。国別値の合計で世界計を置き換えない。Liの生産量は米国を除く。Coは丸めた表からの計算とUSGS本文の概算を併記。鉱山生産と精製の比率から貿易量を推定しない。

## 計算と解釈

- 地図・散布図は views.mjs、その他の計算は models.mjs を参照。地図と棒グラフの分母は原表の世界計に統一。色の境界は世界計の1%、5%、20%。世界計が下限値または不明のときは、どちらも最大の国・地域別公表値を100%とし、色の境界は10%、30%、60%とする。後者では世界シェアを計算しない。散布図の両軸は常用対数。選定された元素の比較で、全元素を代表する標本ではない。
- 副産物の関係は USGS 2026 印刷ページ 60, 82, 88, 99, 168, 173, 188–189。例示した経路の比率は仮定しない。背景は [Nassarほか 2015](https://doi.org/10.1126/sciadv.1400180)。仮想原料1,000 tに対する質量収支は独立した演習。
- R/Pは世界計の対象が整合し、双方とも有限の確定した数値表記である8元素に限定した。生産計画が初期埋蔵量に届く最初の年は、g>0 で log(1+gR/P) / log(1+g) を切り上げ、g=0 で R/P を切り上げる。価格・回収率の変化や追加埋蔵量はモデルに入らない。
- 第2回のレアメタルの定義と鉱種は[環境省 資料2-3 p.3](https://www.env.go.jp/council/former2013/03haiki/y030-48/mat02_3.pdf#page=3)と[JOGMECの解説](https://www.jogmec.go.jp/activities/stockpiling/metal/rare-meta.html)を参照。スズはタンタルと地殻存在度の近い比較対象であり、この分類の対象外。
- [CIAAW 2024](https://ciaaw.org/abridged-atomic-weights.htm) の簡略標準原子量から計算に使う7つの代表値を手入力した。Li 6.94、O 15.999、P 30.974、Mn 54.938、Fe 55.845、Co 58.933、Ni 58.693。理想組成と命名は [米国DOE 2022 §1.1.1](https://www.energy.gov/sites/default/files/2022-02/Energy%20Storage%20Supply%20Chain%20Report%20-%20final_0.pdf#page=17)、[Liほか](https://www.osti.gov/pages/servlets/purl/1579926#page=3)、[Padhiほか](https://doi.org/10.1149/1.1837571)。[IEA 2025](https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries) の比較はパック単位。活物質の質量比からエネルギー密度を算出していない。
- CIAAW、IEA、論文等は個別の数値・事実と参照リンクを利用。各権利者に帰属する図版、表そのものや本文は再配布しない。

Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行する。記事本文は articles.mjs、企画・公開パスは plan.json で管理する。

## 第6〜9回　身近な製品から磁石まで

2026-12-30 確認。数値と用途の対応は materials.mjs、図の生成は panels.mjs、本文と参照先は more.mjs にある。図版は独自に作成し、資料の写真や既存のグラフは転載していない。

- 06　環境省・経済産業省 [小型家電リサイクル制度の施行状況について（令和6年度）](https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=23)（2026年3月10日）印刷ページ21–22、認定事業者の実績。2024年度の処理量84,761 t、再資源化した金属43,760 t。金、銀、パラジウムは原表のkg、その他はtを1,000倍してkgに統一。金額は2025年6月1日価格による原表の換算額（億円）を用いた。7区分の重量と総量の差45,623 kgは未配賦。合金区分の金額比は公表額1.9/93.8から約2.0%と再計算し原表の2.1%も明示。[合同会議の資料](https://www.meti.go.jp/shingikai/sankoshin/sangyo_gijutsu/resource_circulation/small_appliance_recycling_wg/pdf/003_04_00.pdf#page=5)の約4.4万tとも照合した。同じ制度の集計であり独立した測定ではない。官公庁資料の個別の統計値を引用元明記の上で加工した。
- 07　[USGS General Information Product 167](https://pubs.usgs.gov/gip/0167/gip167.pdf#page=1)（2016年9月）の部位と材料の用途を独自の模式図にまとめた。電極と基板の材料は製品構成の例。[Vats & Singh (2015)](https://doi.org/10.1016/j.wasman.2015.06.002) の抄録で確認した携帯電話基板の分析値を使用。質量g × 質量百分率 ÷ 100 × 1,000 で含有量mgを得る。試料間の範囲を信頼区間と解釈しない。
- 08　[USGS MCS 2026 v1.2](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=148) pp.144–145 の白金族5金属の年平均価格。脚注6にある Engelhard 未加工金属の系列に限定し、2025年推計の前年比を本文と照合した。印刷ページ91の換算係数32,150.7トロイオンス/tを使用。前年比は前年との差を前年の価格で割り、100倍した値。初年の2021年は前年比を表示しない。第三者の価格配信サービスから取得した日次データは含めていない。
- 09　[Lu et al. (2019)](https://doi.org/10.3390/ma12233881)（CC BY 4.0）の実験条件、表1・図1–2、6–7と本文中の数値をもとに再計算・再作図。磁石全体の測定値と切片の測定値を区別した。A・D・G以外の値は図から読み取らず、補間もしない。[日本磁気学会「永久磁石と応用」第1回「磁石の種類とその評価」](https://www.magnetics.jp/wp-content/uploads/PermanentMagnets_1.pdf#page=8) §3.3 で指標の定義を照合。測定条件の異なる別の磁石へ変化率を適用しない。

### 数値の再照合

第6回のPDFを .cache/urban.pdf、年報を上記の .cache/year.pdf に保存。上記と同じ Python 環境で以下を実行すると、2資料の版と金属7区分の重量・換算額、総量、価格25点を照合する。Python の最適化オプションは使わない。

```sh
node --input-type=module -e "import * as x from './materials.mjs'; console.log(JSON.stringify(x))" | python scripts/verify_tables.py
```

## 第10〜14回　物性の比較と研究の読み方

2026-12-30 確認。数値と計算は physics.mjs、図表は study-plots.mjs、日英の本文と参照先は studies.mjs に収録した。数値は比較のための丸め値で、最後の桁まで測定できたことを意味しない。比較用の図案と図表は独自に作成した。

### 10　銅線とアルミ線

- [IEC 60028:1925 の公開概要](https://webstore.iec.ch/en/publication/98)で標準軟銅に対する導電率の表示方法を確認した。規格本文は転載していない。数値の出所は以下の公開資料である。
- 米国標準局 [Handbook 100 (1966), pp. 10–11](https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook100.pdf#page=16) の20 ℃の標準軟銅は抵抗率 1/58 Ω·mm²/m、密度8.89 g/cm³。[Handbook 109 (1972), p. 5, Table 1](https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook109.pdf#page=13) のEC-H19は20 ℃で0.028264 Ω·mm²/m、2.703 g/cm³。表の61% IACSから逆算せず、抵抗率の欄を使用した。
- 長さ L (m)、断面積 A (mm²)、抵抗率 ρ、密度 D とすると R = ρL/A (Ω)、質量 m = DAL/1000 (kg)、直径 d = 2√(A/π) (mm)。同じ長さで抵抗を合わせると断面積比は抵抗率比、質量を合わせると断面積比は密度比の逆数。材料費を等しくする単価の比は質量比の逆数。金属単価の実績値や電力設備の安全設計値は扱っていない。

### 11　低温の熱伝導率

- [6061-T6](https://trc.nist.gov/cryogenics/materials/6061%20Aluminum/6061_T6Aluminum_rev.htm)、[304](https://trc.nist.gov/cryogenics/materials/304Stainless/304Stainless_rev.htm)、[無酸素銅](https://trc.nist.gov/cryogenics/materials/OFHC%20Copper/OFHC_Copper_rev1.htm) の NIST Cryogenic Material Properties の Thermal Conductivity 欄。銅はRRR 50、300の列。全系列のデータ範囲が重なる4〜300 Kを使用し、表の近似誤差を図注に併記した。
- T をK、k をW/(m·K)の数値とする。合金と鋼は x = log₁₀ T として log₁₀ k = a + bx + … + ix⁸。銅は x = √T として log₁₀ k = (a + cx + ex² + gx³ + ix⁴)/(1 + bx + dx² + fx³ + hx⁴)。対数目盛の描画点は等比間隔とし、数値表示は選択した温度で式を再評価した。
- RRRの例は [NBS Technical Note 1053](https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1053.pdf#page=10) を参照。NISTの銅の各系列には原表が表示したRRRを使い、同一の測定プロトコルで独自に求め直した値とは扱っていない。低温の試料依存性は [NBS Monograph 131](https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph131.pdf#page=20)、定常伝熱は [CERN-2024-003, II.7](https://cds.cern.ch/record/2929323/files/document.pdf#page=8) と照合した。

### 12　超伝導の臨界温度

- [Wu ほか (1987)](https://doi.org/10.1103/PhysRevLett.58.908)、[Schilling ほか (1993)](https://doi.org/10.1038/363056a0)、[Nagamatsu ほか (2001)](https://doi.org/10.1038/35065039)、[Drozdov ほか (2015)](https://doi.org/10.1038/nature14964)、[同 (2019)](https://doi.org/10.1038/s41586-019-1201-8) の公表年と各論文の表題・抄録の転移温度。1987年は80〜93 Kの上端を点にし、幅を縦線で示す。1993年は最高値。複数相を含む試料を一つの化学式に帰属させない。
- 1993年の常圧は [Nature Materials, refs. 76–77](https://www.nature.com/articles/nmat716)、MgB₂の常圧は [Nature Communications (2022)](https://www.nature.com/articles/s41467-022-35191-8)、H₃Sの155 GPaは [Errea ほか (2016)](https://www.nature.com/articles/nature17175) と照合。常圧の内部値nullは0 GPaや欠測を表さない。すべての超伝導体の最高値を網羅したものではない。

### 13　ノーベル物理学賞

- [ノーベル賞公式API](https://api.nobelprize.org/2.1/nobelPrizes?nobelPrizeYear=1956&yearTo=2025&nobelPrizeCategory=phy&limit=100) の awardYear、category、laureates と、各年の公式概要を参照。1956、1973、1985、2000、2007、2014、2025年を選び、受賞者18名の表記を照合した。経路の分類は独自で、重複する1973年を2回数えていない。
- 実験の記述は [Martinis ほか (1985)](https://doi.org/10.1103/PhysRevLett.55.1543)、[Devoret ほか (1985)](https://doi.org/10.1103/PhysRevLett.55.1908)、[王立科学アカデミーによる2025年の解説](https://www.nobelprize.org/uploads/2025/10/popular-physicsprize2025-3.pdf#page=4) を参照。論文公表年と受賞年を区別した。

### 14　材料探索AI

- [Szymanski ほか (2023), Fig. 2 と本文](https://www.nature.com/articles/s41586-023-06734-w) の訂正後の数値と [2026年1月19日の著者訂正](https://www.nature.com/articles/s41586-025-09992-y) を照合。17日間の353試行と、対象57物質は別の集計単位。再解析で確認36、XRDだけでは判定保留4、自動的には成功と判定されなかったもの17。36/57と36/40では答える問いが異なる。後続の手作業による追加実験を含めていない。
- [Merchant ほか (2023), Fig. 1](https://www.nature.com/articles/s41586-023-06735-9)、[Google DeepMindの照合方法の説明](https://deepmind.google/blog/millions-of-new-materials-discovered-with-deep-learning/)、[Berkeley Lab の発表](https://newscenter.lbl.gov/2023/11/29/google-deepmind-new-compounds-materials-project/) を確認。計算安定性、文献との一致、合成を試した割合を混同しない。

### 再計算と利用範囲

第11回に示した順で3つのHTMLを .cache/thermal0.html、.cache/thermal1.html、.cache/thermal2.html に、第13回のAPI応答を .cache/awards.json に保存する。リポジトリ直下で `node scripts/verify_studies.mjs` を実行すると原表との照合と、4〜300 Kの全整数温度での式の再計算ができる。一般公開のビルドにはこれらの取得物を含めない。

米国政府の刊行物については掲載元・版・欄を明記し、数値と式から独自に再計算した。第三者に権利がある資料の全文・図表や規格本文は配布しない。論文と受賞資料からは個別の事実・数値・氏名を使用し、解説・図・分類を独自に作成した。各資料はリンク先の利用条件に従う。

## 第15〜19回の調査記録

原資料は2026年12月30日に確認。表示用の文章は evidence-articles.mjs、数値と計算は evidence.mjs と records.mjs、図の描画は evidence-views.mjs、再計算の検査は tests/evidence.test.mjs に収録。画像は独自に描画した。日英は同じ数値から生成する。

### 15　ビッカース硬さ

- Dub ほか [Crystals 7, 369 (2017)](https://www.mdpi.com/2073-4352/7/12/369) の §3.1–3.3、図2、表1–2、式(2)・(4)。著者らによる [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) の値を抜粋し、単位を換算、対角線を変えた感度計算を追加。理想圧子の係数は Westbrook [NBS SP 702 (1985) p. 17](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication702.pdf#page=27) と照合した。NBSのkgf・mmによる硬さ数値とは単位が異なる。
- 投影面積の原表単位 10⁶ nm² は 1 µm²。d = √(2A)。計算は表の換算対角線を起点とし、H [GPa] = 1000 C F [N] / d [µm]²。1 N/µm² = 1000 GPa。C は表1の補正係数。表示値を再び計算に使わず最後に丸めた。ダイヤモンドでは画像上の13.06と換算値10.96を同じ係数で比較。cBN (111) B では表示桁を使うと報告値と0.1 GPa違うため、両方を明記。
- ナノ多結晶cBNは表2の81.40 µm²から12.76 µmを得るが、同表の12.51 µmを再現できない。原因を推測せず計算対象から除外した。方位と荷重の異なる試料の順位を推定しない。

### 16　炭素繊維の引張特性

- [Torayca Technical Manual (2020) p. 5](https://www.toraycma.com/wp-content/uploads/Torayca-Technical-Manual_4-28-2020.pdf#page=8) の標準、中、高弾性率から各2品種を抽出。T300、T700S、T800S、T1100G、M40J、M60J。引張特性は樹脂含浸ストランドの公称値。[T1100G](https://www.toraycma.com/wp-content/uploads/T1100G-Data-Sheet.pdf#page=1) と [M60J](https://www.toraycma.com/wp-content/uploads/M60J-Data-Sheet.pdf#page=1) の Fiber Properties の強度・弾性率・密度を別途照合。各資料の表や写真は転載せず、比較に必要な数値を用いて独自に作図。設計許容値を与える資料として用いない。
- 1 MPa / (1 g/cm³) = 1 kN·m/kg、1 GPa / (1 g/cm³) = 1 MN·m/kg。一定の質量 m と長さ L で断面積 S = m/(ρL)、最大荷重のモデルは強度 × S、軸方向ばね定数は ES/L。線形弾性のひずみは応力 / E。配向と欠陥の背景は [Johnson (1987)](https://doi.org/10.1088/0022-3727/20/3/007) の抄録と [Zhou ほか (2014)](https://doi.org/10.1016/j.carbon.2014.04.073) の抄録・実験節を参照。メーカーの6品種間の差の原因を断定しない。

### 17　元素発見年

- NCBI [PubChem Periodic Table CSV](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV) から原子番号、記号、英名、YearDiscovered の事実情報のみ抽出。原子番号順で118行。Ancient の13件は null で保持し、残り105件を数値年以下で集計した。現在の周期表と日本語名を用いた。過去の周期表やその年に単離できた元素数を再現するものではない。
- [英国王立化学会の Al の歴史](https://periodic-table.rsc.org/element/13/) と対照。Nh の観測と同定は理研の [2015年発表](https://www.riken.jp/en/news_pubs/research_news/pr/2015/20151231_1/) と [2016年発表](https://www.riken.jp/pr/news/2016/20161130_1/)、[IUPACの認定](https://iupac.org/discovery-and-assignment-of-elements-with-atomic-numbers-113-115-117-and-118/) と [名称・記号の発表](https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/) を区別。年の差は暦年の引き算。

### 18　半導体の絶縁膜

- [Mistry ほか、IEDM 2007](https://doi.org/10.1109/IEDM.2007.4418914) の抄録と製造工程、[Intelの2007年1月28日の発表](https://www.intel.com/pressroom/archive/releases/2007/20070128comp.htm) と [高誘電率膜の解説](https://www.intel.com/pressroom/kits/advancedtech/doodle/ref_HiK-MG/high-k.htm) を照合。漏れ電流の比較は1月の発表値を採用し、異なる構造・条件の倍率と混ぜない。図は機能別に再構成し、配線は9層中1層のみ。ゲート電極の元素や絶縁膜の詳細組成は特定していない。
- 独立した測定例 [Dorvel ほか、ACS Nano (2012)、図1DとEOTの式](https://libna.mntl.illinois.edu/pdf/publications/141_dorvel.pdf#page=4)。平行板で EOT = Σ(3.9 tᵢ/kᵢ)。EOT = 1.0 nmを固定し、図では単層の比誘電率を仮定。本文の界面層0.4 nmも試算であり、実製品の仕様ではない。電流のモデルは含めていない。

### 19　太陽電池の変換効率

- DOE/NLR/ALLIANCE [Best Research-Cell Efficiency Chart](https://www.nlr.gov/pv/cell-efficiency) の掲載ページ更新日2026年12月15日。[XLSX](https://www.nlr.gov/docs/libraries/pv/cell-efficiency-data-table.xlsx) の PIP & NREL data から、Eff. Chart Cell Type が Perovskite cells または Perovskite/Si、Suns が1の行を抽出。全567件から各26、18件。図本体への採否とは独立に抽出し、年・区分が同じ行も残した。Year は測定年、効率は Combined efficiency (%) を小数第2位まで保持。欠測年の補間なし。区分ごとに指定年までの最大値を取り、同率なら元表で先の行を示す。片方が空なら差は表示しない。
- [ガイド PDF pp. 4–5](https://www.nlr.gov/docs/libraries/pv/nrel-record-cell-efficiency-data-table-guide.pdf#page=4) に従い ap と da を区別。DA は da に統一、面積区分の空欄3件は全記録のみに含めた。#397 の面積「0. 0955」は内部空白を除去。IDは先頭のゼロを省略。0.95〜1.05 cm² は本記事で設けた範囲で規格値ではない。標準的な測定条件は 1000 W/m²、25 ℃、AM1.5G。各試験所の不確かさを一律の絶対誤差には換算しない。出力 [mW] = 放射照度 [W/m²] × 面積 [cm²] × 10⁻⁴ × 効率 [%] / 100 × 1000。
- #491 は [Al-Ashouri ほか、Science (2020)](https://pubmed.ncbi.nlm.nih.gov/33303611/)、#560 は [Solar cell efficiency tables 第68版 表2](https://doi.org/10.1016/j.joule.2026.102494)、#567 は [LONGiのESTI認証発表](https://www.longi.com/en/news/crystalline-silicon-perovskite-tandem-solar-cell-new-world-efficiency-2026/) と照合。吸収層の役割は [米国エネルギー省](https://www.energy.gov/cmei/systems/perovskite-research-directions) を参照。データの利用条件は元ブックの Disclaimer 全文を records.mjs、日英の該当HTML、[公開用原文](https://features.bussei.jp/solar-notice.txt) に収録。二次集計と図の作成は本サイトによる。

### 元表からの再抽出

第17回のCSVを `.cache/pc-elements.csv`、第19回のブックを `.cache/solar.xlsx` に保存し、Python 3.10以降と openpyxl で `python scripts/extract-records.py` を実行する。取得版のSHA-256を照合し、版が異なる場合は書き換えず停止する。通常ビルドにはPythonや原資料の再取得は不要。数値の再現と日英表示の検証は `node build.mjs`、`node --test tests/*.test.mjs` を使用する。

## 第20〜24回の調査記録

2026年12月30日確認。各記事の日英共通の値と計算は comparisons.mjs、表示は comparison-views.mjs、本文と出典の対応は comparison-articles.mjs にある。原資料の図・写真・PDFは再配布せず、数値を選んで独自に集計・作図した。以下の再計算では途中で丸めず、表示時に桁を調整した。

### 20　日本のベースメタル自給率

- 経済産業省の地方税制改正要望の「政策目標の達成状況」から鉱物資源（ベースメタル）欄のみを採録。[令和8年度分、PDF p. 60](https://www.meti.go.jp/main/zeisei/zeisei_fy2026/zeisei_r/chihouzei.pdf#page=60) の2019〜2023年度と [令和7年度分、PDF p. 31](https://www.meti.go.jp/main/zeisei/zeisei_fy2025/zeisei_k/chihozei.pdf#page=31) の2018〜2022年度を別々に表示。隣接する石油・天然ガスの自主開発比率は別指標。目標下限との差は 80 − 各版の最終年度値、期間中の変化は最終年度値 − 初年度値（いずれもポイント）。目標年の値は予測していない。
- 2022年度には [エネルギー白書2025、第3部第1章第1節](https://www.enecho.meti.go.jp/about/whitepaper/2025/pdf/2_1.pdf#page=3) の37.7%と [2025年政策評価、PDF p. 8](https://www.meti.go.jp/policy/policy_management/seisaku_hyoka/2025/tax/04-kaigaitoshi2.pdf#page=8) の37.0%が併存。後者の2023年度値も34.2%。[審議会資料3、p. 19](https://www.meti.go.jp/shingikai/sankoshin/seizo_sangyo/mining/pdf/001_03_00.pdf#page=19) の4鉱種・価格加重・権益按分を参照。同資料の分母は国内地金生産量、令和8年度要望では金属需要と記載。原料別の再集計は行わず、資料間の差の原因は保留。[令和7年度国税関係、PDF p. 63](https://www.meti.go.jp/main/zeisei/zeisei_fy2025/zeisei_k/kokuzei.pdf#page=63) の統計終了と代替データの記述にも留意した。国の公表統計と資料名・掲載箇所を明記し、比較・注記は本サイトで行った。

### 21　炭化物の融点と酸化

- Cedillos-Barraza ほか [Scientific Reports 6, 37962 (2016)](https://doi.org/10.1038/srep37962) の表1「This work」の5組成、図3・4a、[実験法](https://pmc.ncbi.nlm.nih.gov/articles/PMC5131352/)。[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) の公開論文から実験値を抽出、換算・再作図。表中の他の実験や計算は混ぜない。0.3 MPaのアルゴン中。中心値 T と不確かさ u に対し横線の端点は T ± u。放射率・データの分散・校正の寄与を含む。著者の表示をそのまま用い、特定の信頼水準を追加で仮定していない。
- [NISTの単位解説](https://www.nist.gov/pml/owm/si-units-temperature) に従い中心値から273.15を引く。温度差と不確かさの数値は不変。酸化は [Scott ほか、J. Am. Ceram. Soc. 106 (2023) 3116–3126](https://doi.org/10.1111/jace.18941) の抄録で確認。酸素圧0.8 mbar、1300 ℃、HfC の C/Hf は0.65、0.81、0.94。別試料の酸化実験から融点、寿命、許容温度を推定しない。

### 22　電気自動車の鉱物使用量

- IEA (2021), [Minerals used in electric cars compared to conventional cars](https://www.iea.org/data-and-statistics/charts/minerals-used-in-electric-cars-compared-to-conventional-cars), IEA, Paris, 5 May, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。75 kWh、NMC622正極、黒鉛負極で鉄鋼・アルミを除く車両全体。[報告書の要旨](https://www.iea.org/reports/the-role-of-critical-minerals-in-clean-energy-transitions/executive-summary) と [pp. 90–91](https://www.iea.org/files/ffd2a83b-8c30-4e9d-980a-52b6d9a86fdc/TheRoleofCriticalMineralsinCleanEnergyTransitions.pdf#page=91) を参照。
- 品目別の小数第1位の値は [Pencea (2023) 表4、p. 65](https://www.globeco.ro/wp-content/uploads/vol/split/vol_11_no_1/geo_2023_vol11_no1_art_007.pdf#page=5) から取得し、[Minerals Council of Australia (2023) 図20、p. 31](https://minerals.org.au/wp-content/uploads/2023/10/Future-Critical_Meeting-the-minerals-investment-challenge_2023.pdf#page=31) の品目別数値と照合。両方ともIEAに由来し、独立した車両調査2件ではない。単位はIEAと表4のkg/台を採用。表4のダッシュは null とし、掲載された値だけを0.1 kg単位で足す。両車に同じ品目選択を適用。206.7/33.6、140.4/33.6、77.8/33.6の3通り。用途例と再集計は本サイトの作図で、電池設計の変更や現在の平均車両を表さない。
- [米国DOE、Critical Materials Assessment (2023)、§2.1.3.1](https://www.energy.gov/sites/default/files/2023-07/doe-critical-material-assessment_07312023.pdf#page=41) と [IEAのモーター解説、p. 132](https://www.iea.org/files/0b32e014-f1c6-43f6-9c9f-ee9bfc8c2e65/Whatnextfortheglobalcarindustry.pdf#page=132) により用途を確認。[Global EV Outlook 2026](https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries) では2025年の容量ベースのシェアと注記を参照した。

### 23　データセンターの配電

- [NVIDIA、2025年5月20日発表](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/) の54 V、1 MW時の銅母線最大200 kgという仮想例と [配電方式](https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories/) を参照。[TI SSZTD83B、p. 1](https://www.ti.com/lit/ta/ssztd83b/ssztd83b.pdf#page=1) はGaNの用途を参照し、同資料の48 Vの例は54 Vの銅量として使わない。[Zhang & Feng (2026) §§2.1–2.3](https://doi.org/10.3390/electronics15235508) の電流値との比較も行った。
- [OpenStax Physics 第19章](https://openstax.org/books/physics/pages/19-key-equations) の式を用い、I [A] = 1000 × P [kW] / V [V]、発熱 [W] = I² × 往復抵抗 [µΩ] × 10⁻⁶。損失率の分母は負荷端電力。800 Vと54 Vで抵抗と負荷が同じなら発熱比は (54/800)²。100〜1000 kW、1〜30 µΩは可視化用の独自の仮定で、装置仕様・設計値ではない。電力変換・冷却・接触抵抗の内訳は推計しない。

### 24　焼結ネオジム磁石の最大エネルギー積

- [Sagawa ほか (1984) 抄録](https://doi.org/10.1063/1.333572)、[Kaneko ほか (2000) 図12](https://www.jstage.jst.go.jp/article/jjspm1947/47/2/47_2_139/_pdf#page=5)、[Rodewald ほか (2002) 抄録](https://doi.org/10.1109/TMAG.2002.803075)、[Kuniyoshi ほか (2004) §4、図7](https://www.jstage.jst.go.jp/article/jjspm1947/51/9/51_9_698/_pdf#page=4) から焼結体の例を抽出。2000年の量産材と研究試料は区別し、研究試料の444 kJ/m³を [同年のIEEE論文](https://doi.org/10.1109/20.908767) と照合。2002年の残留磁気分極は H = 0 での値として Bᵣ に使用した。発表年で整理し、年次最高値・市場平均・温度補正済み比較とはしていない。
- [日本磁気学会「永久磁石と応用」第1回、図1-13](https://www.magnetics.jp/wp-content/uploads/PermanentMagnets_1.pdf#page=8) を参考に磁気分極一定の独自モデルを作図。B = Bᵣ × スライダーの割合、|H| = (Bᵣ − B)/μ₀。μ₀ ≈ 4π × 10⁻⁷ H/m。T × kA/m は kJ/m³。直線モデルの最大値 Bᵣ²/(4μ₀) は J/m³ なので1000で割る。論文値を曲線から逆算したものではない。

### 確認手順

Node.js 24 で `node build.mjs`、`node --test tests/comparisons.test.mjs` の順で代表値、単位、範囲、選択肢、日英の出典を検査。全記事は `node --test tests/*.test.mjs` で確認する。経産省・資源エネルギー庁・IEAと一部出版社のページは検証環境からの直接照会でHTTP 403となったため、検索で取得した原資料の該当ページ・表・抄録と照合した。IEAのチャートCSVそのものを再取得したとはしていない。

## 第25〜38回　製品・技術史・環境・研究データ

2026年12月30日確認。記事の各段落と図の下にも出典を表示。メーカー、業界団体、博物館、研究機関、出版社の資料は個別の事実と数値を参照し、構成図とグラフは独自に作図した。資料の画像、PDF、原表の複製は配布しない。未記載の誤差や信頼区間は仮定しない。引用元にアクセス制御がある場合は検索経由で確認できた当該ページ・抄録を用いた。記事の仮想条件や研究提案は編集部の試算・提案として区別した。

### 25　航空機の構造材料

[Boeing · 787 ARFF, Composite structure trends, slide 4](https://www.boeing.com/content/dam/boeing/v2/airports/arff/787_composite_arff_data_2025.pdf#page=4) ／ [US GAO · Aviation and Climate Change (2009), GAO-09-554, p. 25](https://www.gao.gov/assets/gao-09-554.pdf#page=30) ／ [US GAO · Aviation Safety (2011), GAO-11-849, pp. 4–7, Figs. 1–2](https://www.gao.gov/assets/gao-11-849.pdf#page=10)

Boeingのスライド4の複合材比率は747、757/767、777、787の順に1、3、11、50％。GAO-09-554本文p.25は777で12％、787で50％。GAO-11-849のp.6でエンジンを除外することを確認。777と787の差を別々に計算。二つの原資料の777を平均したり機種別の空虚重量に掛けたりしない。

### 26　モーターの鉄損

[Kimball · Synchronous Machines (2026), Eq. 1](https://ece.mst.edu/media/academic/ece/documents/coursenotes/ee3501electromechanics-new/EE3501_5_6__EE3541_7_8__Synchronous_Machines.pdf#page=1) ／ [JFE Steel · Super Core F1E-002, product specifications, 10JNEX900, PDF p. 10](https://www.jfe-steel.co.jp/en/products/electrical/catalog/f1e-002.pdf#page=10) ／ [Yoshizaki et al. · JFE Giho 52 (2023), pp. 41–46, Evaluation Techniques for Motor Characteristics](https://www.jfe-steel.co.jp/research/giho/052/pdf/052-08.pdf#page=1)

P極・N rpmで f = PN/120 Hz。400 HzならN = 48,000/P。10JNEX900（0.10 mm）の正弦波1 T、400 Hzでの上限を確認。加工試験に用いた20JNEH1500と10JNHF600は別の鋼種。磁極の配置は模式図で、鉄損の周波数内挿は行わない。

### 27　材料史

[UNESCO · Neolithic Site of Çatalhöyük, no. 1405, East Mound](https://whc.unesco.org/en/list/1405/) ／ [ICOMOS · WHC-12/36.COM/INF.8B1 (2012), Çatalhöyük, description](https://whc.unesco.org/document/152590#page=2) ／ [Historic England · England’s Historic Periods, Bronze and Iron Ages](https://historicengland.org.uk/listing/the-list/historic-periods) ／ [Computer History Museum · The Silicon Engine, 1947, point-contact transistor](https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/) ／ [Computer History Museum · The Silicon Engine, 1954, silicon transistors](https://www.computerhistory.org/siliconengine/silicon-transistors-offer-superior-operating-characteristics/)

東丘の期間はUNESCO記載の7400〜6200 BCE、イングランドの区分はHistoric Englandのページで指定された境界を使用。1947年と1954年は出来事。BCEは負数、CEは年数から1を引いた通し座標に変換し、紀元0年を挟まない。端年を厳密な物質移行年とはみなさない。

### 28　磁気記録

[Computer History Museum · The Storage Engine, 2014, areal density](https://www.computerhistory.org/storageengine/hdd-areal-density-reaches-1-terabit-sq-in/) ／ [Seagate · One Terabit per Square Inch (2012), HAMR demonstration](https://investors.seagate.com/news/news-details/2012/Seagate-reaches-One-Terabit-per-Square-Inch-Milestone-in-Hard-Drive-Storage-with-New-Technology-Demonstration/default.aspx) ／ [Seagate · TP707-1-1712US (2017), From PMR to SMR to HAMR](https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/ti-dm/tech-insights/en-us/docs/TP707-1-1712US_HAMR.pdf#page=3)

IBM 350の100 × 20、IBM 3330の4,040 × 192 ≈ 78万を博物館資料と照合。Seagateの実証値が超えた1 Tb/in²を10¹²とする。1 in = 25,400,000 nm。長さへの換算はDの平方根で割り、棒の長さをlog₁₀（一辺/nm）÷ 6で表示。2012年は実証年で、製品化を示す点ではない。

### 29　CPU

[Intel · History of Intel Chips (2012), 327635-001US, entries 1, 4–8](https://www.thailand.intel.com/content/dam/www/public/us/en/documents/corporate-information/history-intel-chips-timeline-poster.pdf#page=1) ／ [Bohr & Mistry · Intel’s 22 nm Transistor Technology (2011), slides 5, 14](https://www.intel.com/content/dam/www/public/us/en/documents/presentation/revolutionary-22nm-transistor-technology-presentation.pdf#page=14)

Intel年表の番号1、4〜8。暦年順を明示。トランジスタ数は4004の2,300で割り、製造寸法からは同じ面積を仮定して(10 µm / d)²を求める。286と386は公称寸法が等しい。22 nmの立体構造は別資料で説明し、倍率の計算対象外。

### 30　アルミニウムの一次エネルギー

[International Aluminium Institute · Aluminium recycling saves 95% of the energy, 2019 basis and data sources](https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/) ／ [US DOE · Energy Requirements for the U.S. Aluminum Industry, secondary aluminium, §8.3.1](https://www1.eere.energy.gov/manufacturing/resources/aluminum/pdfs/al_theoretical.pdf#page=84)

IAIが比較した2019年の世界の新地金186 GJ/tと再生地金8.3 GJ/t。再生地金の調査地域、年、対象合金の違いは原資料のデータ源を参照。1 GJ/t = 1 MJ/kg、kWh換算は3.6で割る。質量分率rで線形補間。削減率100 × (186 − 8.3) / 186 ≈ 95.5％。追加的な混合作業や組成補正は考慮しない。

### 31　製鉄

[worldsteel · Sustainability Indicators 2026, pp. 5, 12, indicator 1b](https://worldsteel.org/wp-content/uploads/Sustainability-Indicators-2026.pdf#page=5) ／ [worldsteel · Raw materials, iron ore and steel scrap](https://worldsteel.org/about-steel/raw-materials/) ／ [Vogl, Åhman & Nilsson · J. Cleaner Prod. 203 (2018), 736–745, base case, DOI 10.1016/j.jclepro.2018.08.279](https://doi.org/10.1016/j.jclepro.2018.08.279)

worldsteelの2026年版pp.5,12のCO₂指標1b（2023〜2025年）を採用し、温室効果ガスのCO₂換算量を表す1aと区別。水素直接還元は別枠で、原著の3.48 MWh/t溶鋼 × 電力排出係数（g CO₂/kWh）÷ 1,000 = t CO₂/t溶鋼。製造工程全体の原単位と引き算しない。

### 32　PEM水電解

[US DOE · Technical Targets for PEM Electrolyzer Stacks and Systems, status and targets, notes c–g](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis) ／ [US DOE · Hydrogen Production: Electrolysis, polymer electrolyte membrane](https://www.energy.gov/cmei/fuels/hydrogen-production-electrolysis)

DOEの両電極合計とシステム消費電力量の2行を使用。2022年の現状値、2026年の目標、最終目標の組はそれぞれ(0.8, 55)、(0.1, 51)、(0.03, 46)。MW × g/kW = kg、MW × 1,000 ÷ (kWh/kg) = kg/h。スタック定格とシステム入力を独立に仮定。元素別の装填量、年間更新需要、実プラントの稼働率は求めていない。

### 33　鋼中の銅

[Daehn, Serrenho & Allwood · Metall. Mater. Trans. B 50 (2019), introduction, DOI 10.1007/s11663-019-01537-9](https://link.springer.com/article/10.1007/s11663-019-01537-9) ／ [worldsteel · Raw materials, iron ore and steel scrap](https://worldsteel.org/about-steel/raw-materials/) ／ [Graedel et al. · What Do We Know About Metal Recycling Rates? (2011), abstract](https://pubs.usgs.gov/publication/70034205)

初期質量1,000 kg、銅4 kg。分離率r、残る銅c = 4(1 − r) kg、残る金属m = 996 + c kg、追加する鉄中のCu質量分率b、目標上限a = 0.001。追加量は max(0, (c − am)/(a − b)) kg。bは0、0.0002、0.0005の仮定。銅以外の損失なし。実製品の合否は鋼種別の規格で別途確認する。金属の使用済み製品からのリサイクル率は2011年の推定。

### 34　所属国・地域

[OpenAlex Works · 3104, 2024, affiliations](https://api.openalex.org/works?filter=primary_topic.subfield.id:3104,publication_year:2024,type:article&group_by=authorships.countries) ／ [OpenAlex Works · 3104, 2019, affiliations](https://api.openalex.org/works?filter=primary_topic.subfield.id:3104,publication_year:2019,type:article&group_by=authorships.countries) ／ [OpenAlex Works · 2505, 2024, affiliations](https://api.openalex.org/works?filter=primary_topic.subfield.id:2505,publication_year:2024,type:article&group_by=authorships.countries) ／ [OpenAlex · Group, how work counts are grouped](https://help.openalex.org/api/grouping/) ／ [OpenAlex · Topics and primary topics](https://help.openalex.org/data/topics/) ／ [Natural Earth · Admin 0, 1:110m](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/)

OpenAlex Worksで主題の下位分野を[3104](https://api.openalex.org/subfields/3104)、[2505](https://api.openalex.org/subfields/2505)と確認。上記3つの集計URLの応答を順に `.cache/oa38.json`、`.cache/oa19.json`、`.cache/oaChem.json` として保存した。分母はmeta.count。全group_byの合計を別に表示し、上位10件を地図と表に掲載。共著国へはそれぞれ1件。所属不明を総数から引いていない。地図は第1回と同じNatural Earthのパブリックドメインの境界。国籍や研究実施地を推定しない。

### 35　タイトル検索

[OpenAlex · graphene, 2015–2025](https://api.openalex.org/works?filter=title.search:graphene,from_publication_date:2015-01-01,to_publication_date:2025-12-31,type:article&group_by=publication_year) ／ [OpenAlex · perovskite, 2015–2025](https://api.openalex.org/works?filter=title.search:perovskite,from_publication_date:2015-01-01,to_publication_date:2025-12-31,type:article&group_by=publication_year) ／ [OpenAlex · mxene, 2015–2025](https://api.openalex.org/works?filter=title.search:mxene,from_publication_date:2015-01-01,to_publication_date:2025-12-31,type:article&group_by=publication_year) ／ [OpenAlex · Search, stemming and exact search](https://help.openalex.org/api/searching/) ／ [Naguib et al. · Adv. Mater. 23 (2011), 4248–4253, DOI 10.1002/adma.201102306](https://pubmed.ncbi.nlm.nih.gov/21861270/)

上記3語のAPI結果を順に `.cache/graphene.json`、`.cache/oa38b.json`、`.cache/mxene.json` として保存。2015-01-01〜2025-12-31のtype:articleを年別集計。title.searchはAPIの応答でdisplay_name.searchに正規化。語幹処理があり、論文は検索語間で重なり得る。各語の11年の合計は154,573、74,156、18,267件。比較は2025年÷基準年と差の両方で示す。

両記事は[OpenAlex](https://openalex.org/)の公開書誌データ（CC0）の集計で、照会先は更新される。件数は取得日現在のスナップショットを `archive-data.mjs` に保持した。後日取得した件数との差があれば、収録の変化、分類、検索仕様を先に確認する。

### 36　多主元素合金

[Borg et al. · Scientific Data (2020), 10.1038/s41597-020-00768-9, Methods and Data Records](https://www.nature.com/articles/s41597-020-00768-9) ／ [Citrine Informatics · MPEA_dataset.csv, d31e251, FORMULA](https://github.com/CitrineInformatics/MPEA_dataset/blob/d31e2510cccc3fb9e79d43ad62652f64ef8c2c5e/MPEA_dataset.csv)

[固定版CSV](https://raw.githubusercontent.com/CitrineInformatics/MPEA_dataset/d31e2510cccc3fb9e79d43ad62652f64ef8c2c5e/MPEA_dataset.csv)を `.cache/mpea38c.csv` に保存。[リポジトリのライセンス](https://github.com/CitrineInformatics/MPEA_dataset/blob/d31e2510cccc3fb9e79d43ad62652f64ef8c2c5e/LICENSE) はApache 2.0。原著・データに帰属を明記し、集計値を公開。1,545行のFORMULA列を分解し、指定の5元素だけの行を抽出。分数で原子比を規格化し、処理履歴・試験回数の違いをまとめる。d = max |100 xᵢ − 20|（xᵢは原子分率）を求める。同じdでも組成が異なれば別に数える。値の丸めによる見かけの差があり得る。

### 37　第一原理計算

[Csonka et al. · Assessing the Performance of Recent Density Functionals for Bulk Solids (2009), Table II](https://arxiv.org/pdf/0903.4037#page=22) ／ [Ullrich & Yang · arXiv:1305.1388v2 (2014), Table II](https://arxiv.org/pdf/1305.1388#page=6)

Csonkaら表IIのBAND/LCAO計算のうちLDA、PBE、PBEsolおよびExpt.−ZPAE列を使用。UllrichとYang表IIと同じ6物質を照合した。二つの表は同じ計算系列であり、独立した二つの実験とは扱わない。計算値から補正済み実験値を引き、符号付き平均と絶対値の平均を取る。原論文の全24物質の統計ではない。

### 38　結晶系と弾性率

[Elastic Tensor Data · Figshare v2, elastic_tensor_2015.json.gz, file 13220603](https://doi.org/10.6084/m9.figshare.7108787.v2) ／ [de Jong et al. · Scientific Data 2 (2015), 150009, Methods and Technical Validation](https://pmc.ncbi.nlm.nih.gov/articles/PMC4432655/) ／ [pymatgen v2025.6.14 · SpacegroupAnalyzer.get_crystal_system, space groups 1–230](https://github.com/materialsproject/pymatgen/blob/v2025.6.14/src/pymatgen/symmetry/analyzer.py#L202-L232) ／ [IUCr · J. Appl. Cryst. (2026), yr5160, crystal system key on first page](https://journals.iucr.org/j/issues/2026/01/00/yr5160/yr5160.pdf#page=1)

[Dryad原データ](https://doi.org/10.5061/dryad.h505v)に由来する[Figshareのファイル13220603](https://ndownloader.figshare.com/files/13220603)を `.cache/el38.gz` に保存。再配布するのは独自に集計した件数・平均のみ。Figshareの版情報には明示的なライセンス名がなかったため原ファイルの再配布許可は仮定しない。1,181件のmaterial_idの一意性を確認し、space_groupを1–2、3–15、16–74、75–142、143–167、168–194、195–230で分類。K_VRH、G_VRHの平均を各結晶系で求め、件数重みと6群等重みで比較。未収録はnull。

### 再計算と表示の検証

- 上記のファイルを配置し、Python 3.11以降の標準ライブラリで `python scripts/archive.py` を実行。第34〜38回の集計値を生成する。固定ファイルはSHA-256、OpenAlexはクエリ、集計グループ数と年別合計を検査する。OpenAlexの応答メタデータ仕様が変わったら条件を照合してから更新する。
- 通常のビルドは外部への照会不要。`node build.mjs`、`node --test tests/*.test.mjs` で全記事を確認。追加の `tests/archive.test.mjs` は年代順、単位換算、収支、欠測、図の条件、出典、日英の表示を検査する。
- UNESCO、Historic England、Seagateの発表、ScienceDirect、IUCrなどで自動取得が制限される場合がある。公開検索の該当箇所と別経路で取得できた資料を併用した。
