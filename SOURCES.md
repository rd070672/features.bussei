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
