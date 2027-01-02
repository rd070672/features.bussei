# 金属資源の科学と既刊記事　資料と再現方法

## 第4回　身近な製品の材料科学

[序章　牛乳パックはなぜ片側だけ開けやすいのか](https://features.bussei.jp/products/introduction/)　2026-12-31確認。[資料13件の原簿](products/introduction.sources.txt)と[図表](products/introduction.figures.json)を参照。図1は構造資料、図2はイマダの荷重比較、図4はPerssonほかの表4のCD試料に基づく。図3・5は独自の計算例。文献の図版・写真を転載せず、測定条件と原図表の所在を本文・図注に記した。容環協の年次報告書は2026年版の2024年度値を採用し、使用済みの回収率と製造時の端材を含む回収率を区別した。

2026-12-31 確認。原典URLと図表の対応は [第1章](https://features.bussei.jp/products/writing/#sources) と [第2章](https://features.bussei.jp/products/kitchen/#sources) に掲載。各章の citations と図注から日英の出典一覧を生成する。著作物の転載は以下の写真のみ。論文、メーカー資料、規格、報告書は事実と数値を参照し、図、計算例、表は独自に作成した。

第3〜5章は2026-12-31確認。原典のURL、版・表・節、日英の参照名は以下の原簿に記録し、各記事の本文と図注から該当資料へリンクした。図表45点は公表値の再集計、模式図、式による試算を区別して新たに作成した。原典の写真や図版は転載していない。

- 第3章　[靴底](products/sole.sources.txt)・[タイヤ](products/casing.sources.txt)・[眼鏡](products/temple.sources.txt)。靴の周波数応答、タイヤの接地面積、合金の疲労を扱う。500万回で未破断の試料については寿命の下限を示した。
- 第4章　[傘](products/umbrella.sources.txt)・[タオル](products/towel.sources.txt)・[指紋](products/smudge.sources.txt)。滑落角、吸水量、明度とヘイズを扱う。液滴や拭き取りの手順が異なる比較は分けた。
- 第5章　[カバーガラス](products/cover-glass.sources.txt)・[タッチパネル](products/touch-panel.sources.txt)・[グラファイトシート](products/graphite-sheet.sources.txt)。実測と計算条件は [図注](phone-figures.mjs) に記載した。黒鉛の記事の文献4と9は同じ研究の掲載版とプレプリントで、独立の実験として数えない。

第1・2章の写真と利用条件

- ink-fig2.jpg は [Lee, Murad & Nikolov, 2023, Fig. 2](https://doi.org/10.3390/colloids7020029) を変更せず使用。[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。図2の回転数は 15/(πd)、回転速度はさらに0.62秒で割る。滑りのない幾何学的試算で、信号の実測周波数とは区別した。
- Archambault, Domino & Bertin, Research Square v1（査読前）、表I。著者名は本文による。押込み硬さの両端は1100/50 = 22。消字率はJIS S 6050 §6.4。相模原高校B406班の表1の3例は、かすの質量から本体減量を引き、0.01 g単位で表示。
- 水筒は室温20℃、湯温95℃の公称条件を固定し、6時間後の温度差を75 Kで割る。層厚 t（mm）の3 mm厚の底板は面内 (205t + 16(3−t))/3、厚さ方向 3/(t/205 + (3−t)/16)。25℃の仮定値を使用。SedighiらのTable 1で温度差の差は37.61687−35.19641 = 2.42046 K。ガラスの自由膨張量は各社資料の線膨張係数を10⁻⁶/K単位の数値で与え、100 mm × α × ΔT / 1000 で μm に換算。試験適合の判定には使わない。

## 既刊記事

2026-12-30 確認。図は独自に作図した。表の値は出典が示す推定や丸めを含み、表示桁は精度を保証しない。誤差の分布を仮定せず、信頼区間は付けていない。

[数字で読む物質・材料研究](https://features.bussei.jp/materials/)と[英語版](https://features.bussei.jp/en/materials/)は [plan.json](plan.json) の章順に掲載する。以下の番号は章順の照合用。金属資源の[序章](#source-atlas)と[量子トンネル](#source-nobel)は各特集にのみ収録する。記事ごとに根拠と式をまとめ、複数記事に共通する確認手順は巻末に収録した。

Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行する。本文は articles.mjs から読み込み、企画のIDと公開パスの対応は [routes.mjs](routes.mjs) で管理する。

## 第1章　鉱物資源と供給

<a name="source-ore-to-port"></a>

### 01　[銅はなぜ精鉱のまま海を渡るのか？](https://features.bussei.jp/materials/ore-to-port/)

2026年12月31日照合。[本文](ore-to-port.json)・[図表・式・段落別資料](ore-to-port.mjs)・[再計算](numbers-models.mjs)。三菱マテリアルの入港発表と操業者の鉱種別処理を対照。上陸した船荷の実重量や同じ工場の操業条件を推定する目的では用いない。

図1はUSGSの2025年推計。銅純分千tを鉱山と精製で別々に読み、記号の定義も確認した。精製には二次原料が入る。図2は乾鉱1,000 tで銅量6.5 t、回収量5.7005 t、乾燥精鉱量5.7005/0.285 t。原料品位と実収率は2026年第3四半期の公表値、精鉱品位のみ2024年の事業計画の仮定。32,975 t/日を92日分に直し、丸めた品位と実収率の積を公表銅量と照合した。

図3はSunらの図12から代表角3点を読み、底面幅を統一して円弧を計算した。原著の写真や誤差棒は複製していない。図4は同表4の合算実収率と品位から原料銅10 tに換算。普朗鉱石の試験値をチリの実績に混ぜない。特許は請求項1と実施例の違いを照合し、現場採用の根拠にしない。図5は滴径をm、動粘度ではなく粘度をPa·sにそろえ、密度差×重力加速度×直径の二乗÷(18×粘度)に3,600 sを掛けてcmに直した。仮定は図注に記載。

資料の扱い　原典へのリンク、書誌、事実と数値のみを参照した。企業発表、報告書、規格、特許、論文の図版やデータファイルを配布しない。計算・本文・図表は独自作成。再利用には各発行元の利用条件が適用される。

- [Mitsubishi Materials · First shipment from Mantoverde to Naoshima, 28 Oct 2024, opening paragraphs](https://www.mmc.co.jp/corporate/en/news/2024/news20241028.html)
- [Capstone Copper · Mantoverde, Operations, ore types and process routes](https://capstonecopper.com/operations/mantoverde/)
- [USGS · Mineral Commodity Summaries 2026, v1.2, Copper, pp. 72–73, world production table and symbols](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=77)
- [V. Quezada et al. · Metals 11 (2021) 873, §§2.3, 3.3, Fig. 15a](https://doi.org/10.3390/met11060873)
- [Capstone Copper · Q3 2026 Results, Production Summary and Mantoverde Mine (100% basis)](https://capstonecopper.com/news/capstone-copper-reports-third-quarter-2026-results/)
- [Capstone Copper · Mantoverde Optimized Feasibility Study (2024), Exhibit 1, Cu Concentrate Grade, 2026 column](https://capstonecopper.com/news/capstone-announces-mantoverde-optimized-feasibility-study/)
- [A. Marmur · Colloids and Interfaces 6 (2022) 39, Fig. 1 and Young’s equation](https://doi.org/10.3390/colloids6030039)
- [L. Sun et al. · Minerals 16 (2026) 689, §§2.3–2.8, 3.1–3.8, Figs. 6, 11, 12, 15, Tables 2 and 4](https://doi.org/10.3390/min16070689)
- [L. M. Faustino et al. · Minerals 14 (2024) 609, abstract and induction time measurements](https://doi.org/10.3390/min14060609)
- [JX · JP7707099B2 (2025), claim 1 and examples, Figs. 2–5](https://patents.google.com/patent/JP7707099B2/ja)
- [Mitsubishi Materials · Naoshima Smelter, copper smelting plant, feedstocks and product streams](https://www.mmc.co.jp/naoshima/process/smelting_plant.html)
- [J. Isaksson et al. · Metals 11 (2021) 1098, Eq. 1, Tables 1 and 3, Figs. 3–5](https://doi.org/10.3390/met11071098)
- [Mitsubishi Materials · Production plan for the second half of FY2026, 1 Oct 2026, copper row and comparison table](https://news.mmc.co.jp/corporate/ja/newsroom/press/news20261001.html)

<a name="source-self-sufficiency"></a>

### 02　[輸入鉱石も金属の自給率に入るのか？](https://features.bussei.jp/self-sufficiency/)

- 経済産業省の地方税制改正要望の「政策目標の達成状況」から鉱物資源（ベースメタル）欄のみを採録。[令和8年度分、PDF p. 60](https://www.meti.go.jp/main/zeisei/zeisei_fy2026/zeisei_r/chihouzei.pdf#page=60) の2019〜2023年度と [令和7年度分、PDF p. 31](https://www.meti.go.jp/main/zeisei/zeisei_fy2025/zeisei_k/chihozei.pdf#page=31) の2018〜2022年度を別々に表示。隣接する石油・天然ガスの自主開発比率は別指標。目標下限との差は 80 − 各版の最終年度値、期間中の変化は最終年度値 − 初年度値（いずれもポイント）。目標年の値は予測していない。
- 2022年度には [エネルギー白書2025、第3部第1章第1節](https://www.enecho.meti.go.jp/about/whitepaper/2025/pdf/2_1.pdf#page=3) の37.7%と [2025年政策評価、PDF p. 8](https://www.meti.go.jp/policy/policy_management/seisaku_hyoka/2025/tax/04-kaigaitoshi2.pdf#page=8) の37.0%が併存。後者の2023年度値も34.2%。[審議会資料3、p. 19](https://www.meti.go.jp/shingikai/sankoshin/seizo_sangyo/mining/pdf/001_03_00.pdf#page=19) の4鉱種・価格加重・権益按分を参照。同資料の分母は国内地金生産量、令和8年度要望では金属需要と記載。原料別の再集計は行わず、資料間の差の原因は保留。[令和7年度国税関係、PDF p. 63](https://www.meti.go.jp/main/zeisei/zeisei_fy2025/zeisei_k/kokuzei.pdf#page=63) の統計終了と代替データの記述にも留意した。国の公表統計と資料名・掲載箇所を明記し、比較・注記は本サイトで行った。
- 鉱業小委員会資料は[2024年10月28日の第1回](https://www.meti.go.jp/shingikai/sankoshin/seizo_sangyo/mining/pdf/001_gijiyoshi.pdf#page=1)。[ICA 2026, p. 5](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=5) を参考に乾燥精鉱1,000 t × 銅品位0.25 × 回収率0.96 × 持分0.20 = 48 t。全て仮定した一鉱種の計算で、全国統計への寄与の推定には使わない。経産省資料は公開ページからの直接取得に制限があり、検索で閲覧できた該当表と脚注を照合した。

<a name="source-rarity"></a>

### 03　[地殻に多い金属ほど多く採れるか？](https://features.bussei.jp/rarity/)

- 散布図の両軸は常用対数。資源地図で個別に集計した15元素が対象で、全元素を代表する標本ではない。
- [Teixeira et al., Nature Communications 17 (2026), 6696](https://doi.org/10.1038/s41467-026-73294-8) の補足表2「Abundance」欄を使用。表の値は既報値の集成であり、2026年に測定した値ではない。15元素すべてを同じ資料で統一し、EUの輸入依存度やリサイクル率は使用しない。スズとタンタルの生産量比は 290,000 / 2,500。1 kgの回収に必要な原料量は回収率80%で品位2 ppmなら625 t、200 ppmなら6.25 t。
- [JOGMEC、2025年5月15日](https://www.jogmec.go.jp/about/publish/jogmec-news-plus/plus_vol29.html) の日本での定義。[Wang et al., Materials Today Communications 47 (2025), 112980](https://doi.org/10.1016/j.mtcomm.2025.112980) の抄録の化成電圧100 V、面積当たり静電容量243.6 / 21.3 ≈ 11.4。質量当たり容量や製品寿命への換算はしていない。

<a name="source-reserves"></a>

### 04　[銅の埋蔵量は本当に42.6年分か？](https://features.bussei.jp/reserves/)

- R/Pは世界計の対象が整合し、双方とも有限の確定した数値表記である8元素に限定した。生産計画が初期埋蔵量に届く最初の年は、g>0 で log(1+gR/P) / log(1+g) を切り上げ、g=0 で R/P を切り上げる。価格・回収率の変化や追加埋蔵量はモデルに入らない。
- USGS 2026、pp. 73・217。初年2,300万t、年増加率2%、埋蔵量9億8,000万tの例で31年末99.46%、32年末103.80%。付録Cの概数から得られる在庫変化と累計生産の和は (980 − 280 + 712) 百万t。新規発見の単独推計には使えない。
- [BHP、2024年11月18日、スライド57](https://www.bhp.com/-/media/documents/media/reports-and-presentations/2024/241118_chilecoppersitetour_presentation.pdf#page=57) のエスコンディーダの硝酸塩浸出試験。1〜10 mは試験カラムの高さ。報告時点の試験項目と実証設備の状況を扱い、経済性や埋蔵量の増加を実績に含めない。

<a name="source-byproducts"></a>

### 05　[銅の精製でテルルはどこに集まる？](https://features.bussei.jp/byproducts/)

- 副産物の関係は USGS 2026 印刷ページ 60, 82, 88, 99, 168, 173, 188–189。例示した経路の比率は仮定しない。仮想原料1,000 tの含有量（kg）は濃度（質量ppm）と数値が等しい。
- [Ibrahim et al., Resources 15 (2026), 104](https://doi.org/10.3390/resources15080104) と[米国DOE、Cadmium Telluride Photovoltaics Perspective Paper、2025年、`3.2.1](https://www.energy.gov/sites/default/files/2025-01/DOE%20SETO%20CdTe%20Photovoltaics%20Perspective%20Paper.pdf#page=14) で回収工程を照合。USGS 2026「Tellurium」p. 189の90%超は過去の生産、p. 188の70%は2025年の世界消費。期間も対象も異なる。
- [CIAAW 2024の簡略標準原子量](https://ciaaw.org/abridged-atomic-weights.htm) はCd 112.41、Te 127.60。銅を選択したとき、原料中のTeの回収量に (112.41 + 127.60) / 127.60 を掛けた理想組成CdTeの質量を表示。Te 8 kgなら15.05 kg。Cdは十分で、反応・製膜時の損失は考慮していない。

<a name="source-prices"></a>

### 06　[白金族の価格順位はどう変わった？](https://features.bussei.jp/prices/)

- [USGS MCS 2026 v1.2](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=148) pp.144–145 の白金族5金属の年平均価格。脚注6にある Engelhard 未加工金属の系列に限定し、2025年推計の前年比を本文と照合した。印刷ページ91の換算係数32,150.7トロイオンス/tを使用。前年比は前年との差を前年の価格で割り、100倍した値。初年の2021年は前年比を表示しない。第三者の価格配信サービスから取得した日次データは含めていない。
- [Tang et al., Nano Today 62 (2025), 102707](https://doi.org/10.1016/j.nantod.2025.102707) と[名古屋大学の実験解説、pp. 2–3、図2–3](https://www.nagoya-u.ac.jp/researchinfo/result/upload_images/20250318_imass.pdf#page=2)。ZrO₂担持RhのNO雰囲気での観察温度を市販触媒の作動温度に一般化しない。
- 使用量0.10 gを仮定。1個のRh代（米ドル）＝トロイオンス単価 × 32,150.7 / 1,000,000 × 0.10。2024年14.9836…、2025年18.6474…。丸め前の差額は約3.66ドル。

<a name="source-urban"></a>

### 07　[都市鉱山の価値は重さで決まるか？](https://features.bussei.jp/urban/)

- 環境省・経済産業省 [小型家電リサイクル制度の施行状況について（令和6年度）](https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=23)（2026年3月10日）印刷ページ21–22、認定事業者の実績。2024年度の処理量84,761 t、再資源化した金属43,760 t。金、銀、パラジウムは原表のkg、その他はtを1,000倍してkgに統一。金額は2025年6月1日価格による原表の換算額（億円）を用いた。7区分の重量と総量の差45,623 kgは未配賦。合金区分の金額比は公表額1.9/93.8から約2.0%と再計算し原表の2.1%も明示。[合同会議の資料](https://www.meti.go.jp/shingikai/sankoshin/sangyo_gijutsu/resource_circulation/small_appliance_recycling_wg/pdf/003_04_00.pdf#page=5)の約4.4万tとも照合した。同じ制度の集計であり独立した測定ではない。官公庁資料の個別の統計値を引用元明記の上で加工した。
- 原資料の表示値を直接掛けると、鉄 36,502,000 × 35 ÷ 10⁸ ≈ 12.78 億円、金 254 × 15,627,000 ÷ 10⁸ ≈ 39.69 億円。公表換算額12.6億円・39.8億円との差の理由は未確定。金の再資源化量は処理1 t当たり254,000 / 84,761 ≈ 3.00 g。金品位や回収率と区別。
- [三菱マテリアル、サステナビリティレポート2025、p. 66](https://ir.mmc.co.jp/ja/sustainability/library/main/02/teaserItems1/0/linkList/0/link/Sustainability_Report_2024_japanese_compressed.pdf#page=67) の手解体、破砕・選別と銅製錬。URLに2024とあるが、取得したPDF表紙は2025。金の段階別歩留まりは仮定値。0.80 × 0.90 = 0.72 と0.85 × 0.90 = 0.765。

## 第2章　物性の測り方

2026年12月30日確認。以下の論文と資料の数値をもとに独自の説明、計算と図解を作成。MDPI各論文は[CC BY](https://creativecommons.org/licenses/by/4.0/)、Tu、Li各論文は[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)。CryoHeatFlowの配布物はGPLv3。原著の図版やコードの転載はせず、公開された物性値・係数と測定条件を参照した。メーカー資料、技術報告書、論文、配布データは各リンク先の利用条件に従う。

<a name="source-carbon-fiber"></a>

### 08　[炭素繊維の強度と弾性率はどう違う？](https://features.bussei.jp/carbon-fiber/)

- [Toray Carbon Fibers Europe, Typical Fiber Properties, AQ. 863, 2024年7月、p. 1](https://toray-cfe.com/wp-content/uploads/2025/02/Torayca-Typical-Fibers-Properties.pdf#page=1)。URLの年と資料の発行年は異なる。T300、T700SC、T800H、T1000G、M40J、M60Jの引張強度（MPa）、引張弾性率（GPa）、密度（g/cm³）を抽出。樹脂含浸ストランドの代表値。強度、弾性率をそれぞれ密度で割ると、数値の単位は kN·m/kg、MN·m/kg。100 MPaでの弾性ひずみ（%）は 10/E（EはGPa単位）。
- 長さ L、質量 m、密度 ρ の一様な束で F = (σ/ρ)m/L、ばね定数 k = (E/ρ)m/L²。荷重の均等分担を仮定。1 m、1 gでのT1000GとM60Jの破断荷重比は1.79、逆順の剛性比は1.87。樹脂や織り方を含む積層板の値には外挿しない。
- [Yuほか、Nanomaterials 15 (2025) 1335](https://doi.org/10.3390/nano15171335)、§§2–3、表1と図4–5。0GF、10GF、15GFの面内結晶子サイズと10GFの単繊維引張試験。実験の延伸率を市販品の製法には対応付けない。

<a name="source-hardness"></a>

### 09　[ダイヤモンドの硬さは荷重で変わる？](https://features.bussei.jp/hardness/)

- [Tuほか、Nature Communications 16 (2025) 11303](https://doi.org/10.1038/s41467-025-66456-7) の [Source Data（XLSX）](https://pmc-oa-opendata.s3.amazonaws.com/PMC12722708.1/41467_2025_66456_MOESM5_ESM.xlsx)。Fig.2aはHSD-1の5荷重、Fig.2bは9.8 Nでの6試料。各行は試験力または試料名、硬さの平均、標準偏差。図2の注記では各7回。9.8 NにおけるHSD-1の標準偏差は表示桁の短いFig.2bを使用。表中のGPaは小数第1位に丸めた。
- Methodsの式(1)を用い、2方向の平均対角線 d（µm）を √(1854.4 F/H) で逆算。FはN、HはGPa。HSD-1で9.34 µm。平均硬さの逆算値は生の圧痕寸法とは区別。仮定した読みの変化率 δ に対する硬さの変化率は (1+δ)⁻²−1。図はこの関係を描いた独自の模式図。
- [Jaworska、Materials 18 (2025) 634](https://doi.org/10.3390/ma18030634) 表3のTiC結合相を用いたダイヤモンド複合材料。焼結体の試験値は上の荷重別系列に加えていない。

<a name="source-wire"></a>

### 10　[等抵抗の銅線とアルミ線はどちらが軽い？](https://features.bussei.jp/wire/)

- [Stamoulisほか、Energies 19 (2026) 6019](https://doi.org/10.3390/en19246019) 表5。20℃における銅、アルミの代表抵抗率 1.68×10⁻⁸、約2.82×10⁻⁸ Ω·m を10⁶倍して Ω·mm²/m に、密度 8,960、約2,700 kg/m³ を1,000で割り g/cm³ に換算した。特定の電線規格の保証値ではない。
- 断面積 A（mm²）、長さ L（m）で抵抗 ρL/A（Ω）、質量 DAL/1000（kg）、直径 2√(A/π)（mm）。アルミの断面積は、同一抵抗なら銅の断面積に抵抗率比 Al/Cu、同一質量なら密度比 Cu/Al を掛ける。等金属費での単価比は質量比の逆数。100 m・銅10 mm²・等抵抗でアルミは16.79 mm²、4.532 kg。
- [Qiuほか、Materials 19 (2026) 5465](https://doi.org/10.3390/ma19245465) のAl/Cu超音波接合に関する整理（文献152の箇所）。25℃から200 Aで5分。荷重0、750 Nに対する終点での20 mm区間の概算抵抗に電流の二乗を掛けた。平均電力や接触抵抗単体と混同しない。

<a name="source-thermal"></a>

### 11　[低温で銅の熱伝導率はどう変わる？](https://features.bussei.jp/thermal/)

- [CryoHeatFlow 1.1.0、2026年5月1日](https://pypi.org/project/cryoheatflow/1.1.0/) のソース配布版、cryoheatflow/conductivity.py 内の k_cu_rrr50、k_cu_rrr100、k_al6061、k_ss の係数と関数形。既存のNIST近似式を収録した版であり、2026年の新規実測値ではない。共通の4〜300 Kに限定し、鋼種間の差を推定しない。アルミと鋼はlog₁₀(T)の多項式、銅は√Tの有理式からlog₁₀(k)を求める。
- 断面積10⁻⁶ m²、長さ0.1 m。側面での熱交換・内部発熱・接触熱抵抗を省き、低温端から300 Kまで k(T) を0.25 K間隔の台形則で積分して10⁻⁵ mを掛けた。低温端10 Kのとき、RRR 100、50、6061-T6、鋼の順に1.8781、1.5795、0.3227、0.0303 W。300 Kのとき全て0 W。
- [Neumann・Brchnelova、Aerospace 11 (2024) 177](https://doi.org/10.3390/aerospace11030177) の冷却板とRRR、[Zhuほか、cMat、2026年12月5日オンライン公開](https://doi.org/10.1002/cmt2.70061) の銅の熱輸送・散乱の解説。[Monchau、THEMACS、2025年5月、pp. 1–3](https://themacs-engineering.com/wp-content/uploads/2025/05/Mesure-de-la-conductivite-thermique-du-cuivre-en-condition-cryogeniques-en-GB.pdf) の測定系と50 K未満の制限。近似式の校正には用いていない。

<a name="source-magnets"></a>

### 12　[保磁力が増せば磁石は小さくできる？](https://features.bussei.jp/magnets/)

- [Zhangほか、Metals 16 (2026) 1119](https://doi.org/10.3390/met16101119) §2、表1、図1、微細組織の観察と考察。室温、最大印加磁場7 T、配向と平行。3試料ずつ、各試料で3測定の中央値を採用。元の磁石、900℃・10時間の拡散後、さらに500℃・2時間の焼鈍後の順。原表の kOe、kGs、MGOe と±表記を使用し、誤差の定義は推定しない。
- 変化率は 100×(新しい値−基準値)/基準値。固有保磁力は初期値8.95 kOeを基準に+170.84%、拡散後23.20 kOeを基準に+4.48%。いずれも終点は24.24 kOe。[Wangほか、Materials 18 (2025) 736](https://doi.org/10.3390/ma18040736) の温度別試験は別の拡散源を用いた例。温度特性の代入には使わない。

<a name="source-melting"></a>

### 13　[融点が高い材料ほど熱に強いのか？](https://features.bussei.jp/melting/)

- [Quほか、Nanomaterials 16 (2026) 693](https://doi.org/10.3390/nano16110693) 表1、Carbidesの融点（℃）4件。ケルビンへの換算は273.15を加算し、整数に丸めた。個々の融点の誤差範囲は補わない。
- [Zhengほか、Metals 15 (2025) 925](https://doi.org/10.3390/met15080925) §2、表1、§§3–4。HfCの割合は質量%。線損耗速度を厚さ（mm）/貫通時間（s）で再計算。15%材は5.1/241 ≈ 0.02116 mm/sで、報告値0.0211と公表桁からの再計算値0.0212を併記した。10%材と20%材の比には丸める前の商を用いた。
- 同じ論文の抄録は酸素・アセチレン炎、方法欄はArとH₂の直流プラズマ。どちらかを確定したとせず、組成・相対密度が異なる4試料の比較に限定。使用上限温度、長時間の耐久性や試験雰囲気に外挿しない。

<a name="source-superconductivity"></a>

### 14　[超伝導の臨界温度はどう決める？](https://features.bussei.jp/superconductivity/)

- [Qiほか、Materials 17 (2024) 1903](https://doi.org/10.3390/ma17081903) 表2、無添加MgB₂（S5）の報告値38.0 Kと幅0.8 K。[Jukna、Materials 18 (2025) 3890](https://doi.org/10.3390/ma18163890) の四端子測定法と加工前のYBCO薄膜。10 µAで抵抗低下の10〜90%を結ぶ直線と常伝導部分の外挿線の交点。
- [Liほか、Nature Communications 17 (2026) 3276](https://doi.org/10.1038/s41467-026-69660-1) 図1〜3。LSP327は (La,Pr)₃Ni₂O₇/(La,Sr)₃Ni₂O₇ 積層膜。S3の常圧、5、7 GPaについて著者の定義に従った開始温度を採用。5 GPaで開始47.1 Kとゼロ5.3 Kの差は41.8 K。常圧では1.5 Kにも残留抵抗率あり。ゼロ抵抗の未観測を0 Kとして扱わない。
- [Songほか、Nature、2026年12月16日オンライン公開](https://doi.org/10.1038/s41586-026-11438-y) の[公開抄録](https://pubmed.ncbi.nlm.nih.gov/43199571/)。La–Sc–Hの圧力範囲195〜268 GPa、開始270 K超、ゼロ抵抗の最高温度は冷却262 K、昇温287 K。グラフは冷却側を使用。圧力範囲の端を当該測定点とみなさず、単一試料の履歴とも解釈しない。

## 第3章　製品と材料選択

<a name="source-phone"></a>

### 15　[スマホの画面にもスズを使うのはなぜ？](https://features.bussei.jp/phone/)

- [USGS General Information Product 167](https://pubs.usgs.gov/gip/0167/gip167.pdf#page=1)（2016年9月）の部位と材料の用途を独自の模式図にまとめた。電極と基板の材料は製品構成の例。[Vats & Singh (2015)](https://doi.org/10.1016/j.wasman.2015.06.002) の抄録で確認した携帯電話基板の分析値を使用。質量g × 質量百分率 ÷ 100 × 1,000 で含有量mgを得る。試料間の範囲を信頼区間と解釈しない。

<a name="source-high-k"></a>

### 16　[トランジスタになぜハフニウムを使う？](https://features.bussei.jp/high-k/)

- [Mistry ほか、IEDM 2007](https://doi.org/10.1109/IEDM.2007.4418914) の抄録と製造工程、[Intelの2007年1月28日の発表](https://www.intel.com/pressroom/archive/releases/2007/20070128comp.htm) と [高誘電率膜の解説](https://www.intel.com/pressroom/kits/advancedtech/doodle/ref_HiK-MG/high-k.htm) を照合。漏れ電流の比較は1月の発表値を採用し、異なる構造・条件の倍率と混ぜない。図は機能別に再構成し、配線は9層中1層のみ。ゲート電極の元素や絶縁膜の詳細組成は特定していない。
- 独立した測定例 [Dorvel ほか、ACS Nano (2012)、図1DとEOTの式](https://libna.mntl.illinois.edu/pdf/publications/141_dorvel.pdf#page=4)。平行板で EOT = Σ(3.9 tᵢ/kᵢ)。EOT = 1.0 nmを固定し、図では単層の比誘電率を仮定。本文の界面層0.4 nmも試算であり、実製品の仕様ではない。電流のモデルは含めていない。

<a name="source-rack-power"></a>

### 17　[直流800 Vで配線の発熱は減るか？](https://features.bussei.jp/rack-power/)

- [NVIDIA、2025年5月20日発表](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/) の54 V、1 MW時の銅母線最大200 kgという仮想例と [配電方式](https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories/) を参照。[TI SSZTD83B、p. 1](https://www.ti.com/lit/ta/ssztd83b/ssztd83b.pdf#page=1) はGaNの用途を参照し、同資料の48 Vの例は54 Vの銅量として使わない。[Zhang & Feng (2026) §§2.1–2.3](https://doi.org/10.3390/electronics15235508) の電流値との比較も行った。
- [OpenStax Physics 第19章](https://openstax.org/books/physics/pages/19-key-equations) の式を用い、I [A] = 1000 × P [kW] / V [V]、発熱 [W] = I² × 往復抵抗 [µΩ] × 10⁻⁶。損失率の分母は負荷端電力。800 Vと54 Vで抵抗と負荷が同じなら発熱比は (54/800)²。100〜1000 kW、1〜30 µΩは可視化用の独自の仮定で、装置仕様・設計値ではない。電力変換・冷却・接触抵抗の内訳は推計しない。

<a name="source-ev-minerals"></a>

### 18　[EVの鉱物使用量は本当に6倍か？](https://features.bussei.jp/ev-minerals/)

- IEA (2021), [Minerals used in electric cars compared to conventional cars](https://www.iea.org/data-and-statistics/charts/minerals-used-in-electric-cars-compared-to-conventional-cars), IEA, Paris, 5 May, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。75 kWh、NMC622正極、黒鉛負極で鉄鋼・アルミを除く車両全体。[報告書の要旨](https://www.iea.org/reports/the-role-of-critical-minerals-in-clean-energy-transitions/executive-summary) と [pp. 90–91](https://www.iea.org/files/ffd2a83b-8c30-4e9d-980a-52b6d9a86fdc/TheRoleofCriticalMineralsinCleanEnergyTransitions.pdf#page=91) を参照。
- 品目別の小数第1位の値は [Pencea (2023) 表4、p. 65](https://www.globeco.ro/wp-content/uploads/vol/split/vol_11_no_1/geo_2023_vol11_no1_art_007.pdf#page=5) から取得し、[Minerals Council of Australia (2023) 図20、p. 31](https://minerals.org.au/wp-content/uploads/2023/10/Future-Critical_Meeting-the-minerals-investment-challenge_2023.pdf#page=31) の品目別数値と照合。両方ともIEAに由来し、独立した車両調査2件ではない。単位はIEAと表4のkg/台を採用。表4のダッシュは null とし、掲載された値だけを0.1 kg単位で足す。両車に同じ品目選択を適用。206.7/33.6、140.4/33.6、77.8/33.6の3通り。用途例と再集計は本サイトの作図で、電池設計の変更や現在の平均車両を表さない。
- [米国DOE、Critical Materials Assessment (2023)、§2.1.3.1](https://www.energy.gov/sites/default/files/2023-07/doe-critical-material-assessment_07312023.pdf#page=41) と [IEAのモーター解説、p. 132](https://www.iea.org/files/0b32e014-f1c6-43f6-9c9f-ee9bfc8c2e65/Whatnextfortheglobalcarindustry.pdf#page=132) により用途を確認。[Global EV Outlook 2026](https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries) では2025年の容量ベースのシェアと注記を参照した。

<a name="source-motor-core"></a>

### 19　[モーターの鉄損は回転数だけで決まる？](https://features.bussei.jp/motor-core/)

[Kimball · Synchronous Machines (2026), Eq. 1](https://ece.mst.edu/media/academic/ece/documents/coursenotes/ee3501electromechanics-new/EE3501_5_6__EE3541_7_8__Synchronous_Machines.pdf#page=1) ／ [JFE Steel · Super Core F1E-002, product specifications, 10JNEX900, PDF p. 10](https://www.jfe-steel.co.jp/en/products/electrical/catalog/f1e-002.pdf#page=10) ／ [Yoshizaki et al. · JFE Giho 52 (2023), pp. 41–46, Evaluation Techniques for Motor Characteristics](https://www.jfe-steel.co.jp/research/giho/052/pdf/052-08.pdf#page=1)

P極・N rpmで f = PN/120 Hz。400 HzならN = 48,000/P。10JNEX900（0.10 mm）の正弦波1 T、400 Hzでの上限を確認。加工試験に用いた20JNEH1500と10JNHF600は別の鋼種。磁極の配置は模式図で、鉄損の周波数内挿は行わない。

<a name="source-airframes"></a>

### 20　[ボーイング787の複合材50％とは？](https://features.bussei.jp/airframes/)

[Boeing · 787 ARFF, Composite structure trends, slide 4](https://www.boeing.com/content/dam/boeing/v2/airports/arff/787_composite_arff_data_2025.pdf#page=4) ／ [US GAO · Aviation and Climate Change (2009), GAO-09-554, p. 25](https://www.gao.gov/assets/gao-09-554.pdf#page=30) ／ [US GAO · Aviation Safety (2011), GAO-11-849, pp. 4–7, Figs. 1–2](https://www.gao.gov/assets/gao-11-849.pdf#page=10)

Boeingのスライド4の複合材比率は747、757/767、777、787の順に1、3、11、50％。GAO-09-554本文p.25は777で12％、787で50％。GAO-11-849のp.6でエンジンを除外することを確認。777と787の差を別々に計算。二つの原資料の777を平均したり機種別の空虚重量に掛けたりしない。

## 第4章　発見と技術の歩み

<a name="source-materials-timeline"></a>

### 21　[鉄器時代の長さと発明の間隔は比べられる？](https://features.bussei.jp/materials-timeline/)

[UNESCO · Neolithic Site of Çatalhöyük, no. 1405, East Mound](https://whc.unesco.org/en/list/1405/) ／ [ICOMOS · WHC-12/36.COM/INF.8B1 (2012), Çatalhöyük, description](https://whc.unesco.org/document/152590#page=2) ／ [Historic England · England’s Historic Periods, Bronze and Iron Ages](https://historicengland.org.uk/listing/the-list/historic-periods) ／ [Computer History Museum · The Silicon Engine, 1947, point-contact transistor](https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/) ／ [Computer History Museum · The Silicon Engine, 1954, silicon transistors](https://www.computerhistory.org/siliconengine/silicon-transistors-offer-superior-operating-characteristics/)

東丘の期間はUNESCO記載の7400〜6200 BCE、イングランドの区分はHistoric Englandのページで指定された境界を使用。1947年と1954年は出来事。BCEは負数、CEは年数から1を引いた通し座標に変換し、紀元0年を挟まない。端年を厳密な物質移行年とはみなさない。

<a name="source-element-history"></a>

### 22　[ニホニウムの発見はいつ決まった？](https://features.bussei.jp/element-history/)

- NCBI [PubChem Periodic Table CSV](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV) から原子番号、記号、英名、YearDiscovered の事実情報のみ抽出。原子番号順で118行。Ancient の13件は null で保持し、残り105件を数値年以下で集計した。現在の周期表と日本語名を用いた。過去の周期表やその年に単離できた元素数を再現するものではない。
- [英国王立化学会の Al の歴史](https://periodic-table.rsc.org/element/13/) と対照。Nh の観測と同定は理研の [2015年発表](https://www.riken.jp/en/news_pubs/research_news/pr/2015/20151231_1/) と [2016年発表](https://www.riken.jp/pr/news/2016/20161130_1/)、[IUPACの認定](https://iupac.org/discovery-and-assignment-of-elements-with-atomic-numbers-113-115-117-and-118/) と [名称・記号の発表](https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/) を区別。年の差は暦年の引き算。

<a name="source-energy-product"></a>

### 23　[ネオジム磁石はどれだけ強くなった？](https://features.bussei.jp/energy-product/)

- [Sagawa ほか (1984) 抄録](https://doi.org/10.1063/1.333572)、[Kaneko ほか (2000) 図12](https://www.jstage.jst.go.jp/article/jjspm1947/47/2/47_2_139/_pdf#page=5)、[Rodewald ほか (2002) 抄録](https://doi.org/10.1109/TMAG.2002.803075)、[Kuniyoshi ほか (2004) §4、図7](https://www.jstage.jst.go.jp/article/jjspm1947/51/9/51_9_698/_pdf#page=4) から焼結体の例を抽出。2000年の量産材と研究試料は区別し、研究試料の444 kJ/m³を [同年のIEEE論文](https://doi.org/10.1109/20.908767) と照合。2002年の残留磁気分極は H = 0 での値として Bᵣ に使用した。発表年で整理し、年次最高値・市場平均・温度補正済み比較とはしていない。
- [日本磁気学会「永久磁石と応用」第1回、図1-13](https://www.magnetics.jp/wp-content/uploads/PermanentMagnets_1.pdf#page=8) を参考に磁気分極一定の独自モデルを作図。B = Bᵣ × スライダーの割合、|H| = (Bᵣ − B)/μ₀。μ₀ ≈ 4π × 10⁻⁷ H/m。T × kA/m は kJ/m³。直線モデルの最大値 Bᵣ²/(4μ₀) は J/m³ なので1000で割る。論文値を曲線から逆算したものではない。

<a name="source-chip-scaling"></a>

### 24　[微細化だけでトランジスタは増えるか？](https://features.bussei.jp/chip-scaling/)

[Intel · History of Intel Chips (2012), 327635-001US, entries 1, 4–8](https://www.thailand.intel.com/content/dam/www/public/us/en/documents/corporate-information/history-intel-chips-timeline-poster.pdf#page=1) ／ [Bohr & Mistry · Intel’s 22 nm Transistor Technology (2011), slides 5, 14](https://www.intel.com/content/dam/www/public/us/en/documents/presentation/revolutionary-22nm-transistor-technology-presentation.pdf#page=14)

Intel年表の番号1、4〜8。暦年順を明示。トランジスタ数は4004の2,300で割り、製造寸法からは同じ面積を仮定して(10 µm / d)²を求める。286と386は公称寸法が等しい。22 nmの立体構造は別資料で説明し、倍率の計算対象外。

<a name="source-bit-density"></a>

### 25　[ハードディスクの1ビットは何nm角？](https://features.bussei.jp/bit-density/)

[Computer History Museum · The Storage Engine, 2014, areal density](https://www.computerhistory.org/storageengine/hdd-areal-density-reaches-1-terabit-sq-in/) ／ [Seagate · One Terabit per Square Inch (2012), HAMR demonstration](https://investors.seagate.com/news/news-details/2012/Seagate-reaches-One-Terabit-per-Square-Inch-Milestone-in-Hard-Drive-Storage-with-New-Technology-Demonstration/default.aspx) ／ [Seagate · TP707-1-1712US (2017), From PMR to SMR to HAMR](https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/ti-dm/tech-insights/en-us/docs/TP707-1-1712US_HAMR.pdf#page=3)

IBM 350の100 × 20、IBM 3330の4,040 × 192 ≈ 78万を博物館資料と照合。Seagateの実証値が超えた1 Tb/in²を10¹²とする。1 in = 25,400,000 nm。長さへの換算はDの平方根で割り、棒の長さをlog₁₀（一辺/nm）÷ 6で表示。2012年は実証年で、製品化を示す点ではない。

<a name="source-light-loss"></a>

### 26　[光ファイバーの中心をなぜ空洞にするのか？](https://features.bussei.jp/materials/light-loss/)

2026年12月31日照合。[本文](light-loss.json)・[図表・式・段落別資料](light-loss.mjs)・[再計算](numbers-models.mjs)。1966年の目標はKao講演資料、製法と保存試料はNTT、技術史とラマン校正は住友電工の技術報告、設計は特許請求項を参照した。

図1の割合は100×10^(−α/10) ％。図2でSatoらの公開抄録と発表資料を対照した。1,566 nmの最小値を1,550 nmに転用しない。図3は壁の厚さを強調した独自の断面模式図。一次共鳴は厚さ500 nmと550 nmでそれぞれ1,050 nmと1,155 nm。図4の15 kmは試料HCF2。元論文の本文と2025年10月17日の訂正図2cで波長範囲を照合した。信頼帯は原著の値に従う。

図5は1,550 nmに統一。受光率は100×10^(-(αL+追加損失)/10) ％。損失差は(0.1406−0.091)L−追加損失。延長100 kmは外挿で、15 kmの試料を用いた測定結果と区別した。Geらの敷設結果は公開抄録の範囲で扱い、Azureの導入延長を一回線の距離に換算しない。

資料の扱い　原典へのリンク、書誌、事実と数値のみを参照した。企業発表、報告書、規格、特許、論文の図版やデータファイルを配布しない。計算・本文・図表は独自作成。再利用には各発行元の利用条件が適用される。

- [S. Sato et al. · Journal of Lightwave Technology 43 (2025), 1837–1842, abstract, measured loss at both wavelengths](https://opg.optica.org/jlt/abstract.cfm?uri=jlt-43-4-1837)
- [M. Petrovich et al. · Nature Photonics (2025), Figs. 1–3, HCF1 and HCF2, cutbacks and OTDR](https://doi.org/10.1038/s41566-025-01747-5)
- [C. K. Kao · Nobel Lecture (2009), slides 18–22, conclusions of the 1966 paper with G. A. Hockham](https://www.nobelprize.org/uploads/2018/06/kao-lecture-slides.pdf#page=22)
- [T. Hasegawa et al. · SEI Technical Review 192 (2018, Japanese), Figs. 1, 5, 6 and 8, Raman calibration](https://sumitomoelectric.com/jp/sites/japan/files/2021-10/download_documents/J192-04.pdf)
- [ITU-T G.650.1 (01/2024), §6.4.1, Fig. 13, cut-back technique](https://www.itu.int/epublications/publication/itu-t-g-650-1-2024-01-definitions-and-test-methods-for-linear-deterministic-attributes-of-single-mode-fibre-and-cable)
- [R. D. Maurer and P. C. Schultz · US3659915A (1972), Fused silica optical waveguide, claims 1–2](https://patents.google.com/patent/US3659915A/en)
- [NTT · 100 km VAD single-mode fibre (1 Sep 2021), §1 and notes on vapour-phase axial deposition](https://group.ntt/jp/newsrelease/2021/09/01/210901b.html)
- [ITU-T G Supplement 47 (03/2025) · General aspects of optical fibres and cables, attenuation spectrum and Rayleigh scattering](https://www.itu.int/epublications/en/publication/itu-t-g-suppl-47-2025-03-general-aspects-of-optical-fibres-and-cables)
- [Sumitomo Electric · OFC 2024 announcement, loss at 1,566 nm](https://sumitomoelectric.com/press/2024/03/prs013)
- [E. Numkam Fokoua et al. · Advances in Optics and Photonics 15 (2023), Eq. 1 and Fig. 6](https://doi.org/10.1364/AOP.470592)
- [ITU-T G.650.3 (08/2017), Appendix I, bidirectional OTDR traces, Figs. I.1–I.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-G.650.3-201708-I%21%21PDF-E&lang=e&type=items#page=14)
- [M. Petrovich et al. · Author Correction (17 Oct 2025), Fig. 2c, wavelength axis](https://doi.org/10.1038/s41566-025-01803-0)
- [D. Ge et al. · Journal of Lightwave Technology 44 (2026), 1094–1112, abstract, four field deployments](https://opg.optica.org/jlt/abstract.cfm?uri=jlt-44-3-1094)
- [Microsoft Azure Networking · Hollow Core Fiber in Azure’s network (15 Dec 2026), deployment update](https://techcommunity.microsoft.com/blog/AzureNetworkingBlog/hollow-core-fiber-in-azure%E2%80%99s-network-delivering-in-2026-and-scaling-what%E2%80%99s-next/4582365)

## 第5章　エネルギーと資源循環

<a name="source-solar"></a>

### 27　[面積が違う太陽電池の効率を比べられる？](https://features.bussei.jp/solar/)

- DOE/NLR/ALLIANCE [Best Research-Cell Efficiency Chart](https://www.nlr.gov/pv/cell-efficiency) の掲載ページ更新日2026年12月15日。[XLSX](https://www.nlr.gov/docs/libraries/pv/cell-efficiency-data-table.xlsx) の PIP & NREL data から、Eff. Chart Cell Type が Perovskite cells または Perovskite/Si、Suns が1の行を抽出。全567件から各26、18件。図本体への採否とは独立に抽出し、年・区分が同じ行も残した。Year は測定年、効率は Combined efficiency (%) を小数第2位まで保持。欠測年の補間なし。区分ごとに指定年までの最大値を取り、同率なら元表で先の行を示す。片方が空なら差は表示しない。
- [ガイド PDF pp. 4–5](https://www.nlr.gov/docs/libraries/pv/nrel-record-cell-efficiency-data-table-guide.pdf#page=4) に従い ap と da を区別。DA は da に統一、面積区分の空欄3件は全記録のみに含めた。#397 の面積「0. 0955」は内部空白を除去。IDは先頭のゼロを省略。0.95〜1.05 cm² は本記事で設けた範囲で規格値ではない。標準的な測定条件は 1000 W/m²、25 ℃、AM1.5G。各試験所の不確かさを一律の絶対誤差には換算しない。出力 [mW] = 放射照度 [W/m²] × 面積 [cm²] × 10⁻⁴ × 効率 [%] / 100 × 1000。
- #491 は [Al-Ashouri ほか、Science (2020)](https://pubmed.ncbi.nlm.nih.gov/33303611/)、#560 は [Solar cell efficiency tables 第68版 表2](https://doi.org/10.1016/j.joule.2026.102494)、#567 は [LONGiのESTI認証発表](https://www.longi.com/en/news/crystalline-silicon-perovskite-tandem-solar-cell-new-world-efficiency-2026/) と照合。吸収層の役割は [米国エネルギー省](https://www.energy.gov/cmei/systems/perovskite-research-directions) を参照。データの利用条件は元ブックの Disclaimer 全文を records.mjs、日英の該当HTML、[公開用原文](https://features.bussei.jp/solar-notice.txt) に収録。二次集計と図の作成は本サイトによる。

<a name="source-electrolysis"></a>

### 28　[水電解に白金族は何kg必要か？](https://features.bussei.jp/electrolysis/)

[US DOE · Technical Targets for PEM Electrolyzer Stacks and Systems, status and targets, notes c–g](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis) ／ [US DOE · Hydrogen Production: Electrolysis, polymer electrolyte membrane](https://www.energy.gov/cmei/fuels/hydrogen-production-electrolysis)

DOEの両電極合計とシステム消費電力量の2行を使用。2022年の現状値、2026年の目標、最終目標の組はそれぞれ(0.8, 55)、(0.1, 51)、(0.03, 46)。MW × g/kW = kg、MW × 1,000 ÷ (kWh/kg) = kg/h。スタック定格とシステム入力を独立に仮定。元素別の装填量、年間更新需要、実プラントの稼働率は求めていない。

<a name="source-steel"></a>

### 29　[水素製鉄のCO₂排出量は電源次第か？](https://features.bussei.jp/steel/)

[worldsteel · Sustainability Indicators 2026, pp. 5, 12, indicator 1b](https://worldsteel.org/wp-content/uploads/Sustainability-Indicators-2026.pdf#page=5) ／ [worldsteel · Raw materials, iron ore and steel scrap](https://worldsteel.org/about-steel/raw-materials/) ／ [Vogl, Åhman & Nilsson · J. Cleaner Prod. 203 (2018), 736–745, base case, DOI 10.1016/j.jclepro.2018.08.279](https://doi.org/10.1016/j.jclepro.2018.08.279)

worldsteelの2026年版pp.5,12のCO₂指標1b（2023〜2025年）を採用し、温室効果ガスのCO₂換算量を表す1aと区別。水素直接還元は別枠で、原著の3.48 MWh/t溶鋼 × 電力排出係数（g CO₂/kWh）÷ 1,000 = t CO₂/t溶鋼。製造工程全体の原単位と引き算しない。

<a name="source-batteries"></a>

### 30　[正極のコバルトを減らすと何が増える？](https://features.bussei.jp/batteries/)

- [CIAAW 2024](https://ciaaw.org/abridged-atomic-weights.htm) の簡略標準原子量から計算に使う7つの代表値を手入力した。Li 6.94、O 15.999、P 30.974、Mn 54.938、Fe 55.845、Co 58.933、Ni 58.693。理想組成と命名は [米国DOE 2022 §1.1.1](https://www.energy.gov/sites/default/files/2022-02/Energy%20Storage%20Supply%20Chain%20Report%20-%20final_0.pdf#page=17)、[Liほか](https://www.osti.gov/pages/servlets/purl/1579926#page=3)、[Padhiほか](https://doi.org/10.1149/1.1837571)。[IEA 2025](https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries) の比較はパック単位。活物質の質量比からエネルギー密度を算出していない。

<a name="source-aluminium-energy"></a>

### 31　[再生アルミの省エネ率95％とは？](https://features.bussei.jp/aluminium-energy/)

[International Aluminium Institute · Aluminium recycling saves 95% of the energy, 2019 basis and data sources](https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/) ／ [US DOE · Energy Requirements for the U.S. Aluminum Industry, secondary aluminium, §8.3.1](https://www1.eere.energy.gov/manufacturing/resources/aluminum/pdfs/al_theoretical.pdf#page=84)

IAIが比較した2019年の世界の新地金186 GJ/tと再生地金8.3 GJ/t。再生地金の調査地域、年、対象合金の違いは原資料のデータ源を参照。1 GJ/t = 1 MJ/kg、kWh換算は3.6で割る。質量分率rで線形補間。削減率100 × (186 − 8.3) / 186 ≈ 95.5％。追加的な混合作業や組成補正は考慮しない。

<a name="source-scrap"></a>

### 32　[鉄スクラップの銅をどう減らすか？](https://features.bussei.jp/scrap/)

[Daehn, Serrenho & Allwood · Metall. Mater. Trans. B 50 (2019), introduction, DOI 10.1007/s11663-019-01537-9](https://link.springer.com/article/10.1007/s11663-019-01537-9) ／ [worldsteel · Raw materials, iron ore and steel scrap](https://worldsteel.org/about-steel/raw-materials/) ／ [Graedel et al. · What Do We Know About Metal Recycling Rates? (2011), abstract](https://pubs.usgs.gov/publication/70034205)

初期質量1,000 kg、銅4 kg。分離率r、残る銅c = 4(1 − r) kg、残る金属m = 996 + c kg、追加する鉄中のCu質量分率b、目標上限a = 0.001。追加量は max(0, (c − am)/(a − b)) kg。bは0、0.0002、0.0005の仮定。銅以外の損失なし。実製品の合否は鋼種別の規格で別途確認する。金属の使用済み製品からのリサイクル率は2011年の推定。

## 第6章　研究データの読み方

<a name="source-research-map"></a>

### 33　[国別の論文数を足すとなぜ世界計を超す？](https://features.bussei.jp/research-map/)

[OpenAlex Works · 3104, 2024, affiliations](https://api.openalex.org/works?filter=primary_topic.subfield.id:3104,publication_year:2024,type:article&group_by=authorships.countries) ／ [OpenAlex Works · 3104, 2019, affiliations](https://api.openalex.org/works?filter=primary_topic.subfield.id:3104,publication_year:2019,type:article&group_by=authorships.countries) ／ [OpenAlex Works · 2505, 2024, affiliations](https://api.openalex.org/works?filter=primary_topic.subfield.id:2505,publication_year:2024,type:article&group_by=authorships.countries) ／ [OpenAlex · Group, how work counts are grouped](https://help.openalex.org/api/grouping/) ／ [OpenAlex · Topics and primary topics](https://help.openalex.org/data/topics/) ／ [Natural Earth · Admin 0, 1:110m](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/)

OpenAlex Worksで主題の下位分野を[3104](https://api.openalex.org/subfields/3104)、[2505](https://api.openalex.org/subfields/2505)と確認。上記3つの集計URLの応答を順に `.cache/oa38.json`、`.cache/oa19.json`、`.cache/oaChem.json` として保存した。分母はmeta.count。全group_byの合計を別に表示し、上位10件を地図と表に掲載。共著国へはそれぞれ1件。所属不明を総数から引いていない。地図は第1回と同じNatural Earthのパブリックドメインの境界。国籍や研究実施地を推定しない。

<a name="source-title-trends"></a>

### 34　[論文の増え方は件数と倍率でどう違う？](https://features.bussei.jp/title-trends/)

[OpenAlex · graphene, 2015–2025](https://api.openalex.org/works?filter=title.search:graphene,from_publication_date:2015-01-01,to_publication_date:2025-12-31,type:article&group_by=publication_year) ／ [OpenAlex · perovskite, 2015–2025](https://api.openalex.org/works?filter=title.search:perovskite,from_publication_date:2015-01-01,to_publication_date:2025-12-31,type:article&group_by=publication_year) ／ [OpenAlex · mxene, 2015–2025](https://api.openalex.org/works?filter=title.search:mxene,from_publication_date:2015-01-01,to_publication_date:2025-12-31,type:article&group_by=publication_year) ／ [OpenAlex · Search, stemming and exact search](https://help.openalex.org/api/searching/) ／ [Naguib et al. · Adv. Mater. 23 (2011), 4248–4253, DOI 10.1002/adma.201102306](https://pubmed.ncbi.nlm.nih.gov/21861270/)

上記3語のAPI結果を順に `.cache/graphene.json`、`.cache/oa38b.json`、`.cache/mxene.json` として保存。2015-01-01〜2025-12-31のtype:articleを年別集計。title.searchはAPIの応答でdisplay_name.searchに正規化。語幹処理があり、論文は検索語間で重なり得る。各語の11年の合計は154,573、74,156、18,267件。比較は2025年÷基準年と差の両方で示す。

両記事は[OpenAlex](https://openalex.org/)の公開書誌データ（CC0）の集計で、照会先は更新される。件数は取得日現在のスナップショットを `archive-data.mjs` に保持した。後日取得した件数との差があれば、収録の変化、分類、検索仕様を先に確認する。

<a name="source-alloy-space"></a>

### 35　[合金のデータ53件で組成は何通り？](https://features.bussei.jp/alloy-space/)

[Borg et al. · Scientific Data (2020), 10.1038/s41597-020-00768-9, Methods and Data Records](https://www.nature.com/articles/s41597-020-00768-9) ／ [Citrine Informatics · MPEA_dataset.csv, d31e251, FORMULA](https://github.com/CitrineInformatics/MPEA_dataset/blob/d31e2510cccc3fb9e79d43ad62652f64ef8c2c5e/MPEA_dataset.csv)

[固定版CSV](https://raw.githubusercontent.com/CitrineInformatics/MPEA_dataset/d31e2510cccc3fb9e79d43ad62652f64ef8c2c5e/MPEA_dataset.csv)を `.cache/mpea38c.csv` に保存。[リポジトリのライセンス](https://github.com/CitrineInformatics/MPEA_dataset/blob/d31e2510cccc3fb9e79d43ad62652f64ef8c2c5e/LICENSE) はApache 2.0。原著・データに帰属を明記し、集計値を公開。1,545行のFORMULA列を分解し、指定の5元素だけの行を抽出。分数で原子比を規格化し、処理履歴・試験回数の違いをまとめる。d = max |100 xᵢ − 20|（xᵢは原子分率）を求める。同じdでも組成が異なれば別に数える。値の丸めによる見かけの差があり得る。

<a name="source-lattice"></a>

### 36　[格子定数の平均誤差がゼロなら正確か？](https://features.bussei.jp/lattice/)

[Csonka et al. · Assessing the Performance of Recent Density Functionals for Bulk Solids (2009), Table II](https://arxiv.org/pdf/0903.4037#page=22) ／ [Ullrich & Yang · arXiv:1305.1388v2 (2014), Table II](https://arxiv.org/pdf/1305.1388#page=6)

Csonkaら表IIのBAND/LCAO計算のうちLDA、PBE、PBEsolおよびExpt.−ZPAE列を使用。UllrichとYang表IIと同じ6物質を照合した。二つの表は同じ計算系列であり、独立した二つの実験とは扱わない。計算値から補正済み実験値を引き、符号付き平均と絶対値の平均を取る。原論文の全24物質の統計ではない。

<a name="source-data-bias"></a>

### 37　[体積弾性率の平均が二つあるのはなぜ？](https://features.bussei.jp/data-bias/)

[Elastic Tensor Data · Figshare v2, elastic_tensor_2015.json.gz, file 13220603](https://doi.org/10.6084/m9.figshare.7108787.v2) ／ [de Jong et al. · Scientific Data 2 (2015), 150009, Methods and Technical Validation](https://pmc.ncbi.nlm.nih.gov/articles/PMC4432655/) ／ [pymatgen v2025.6.14 · SpacegroupAnalyzer.get_crystal_system, space groups 1–230](https://github.com/materialsproject/pymatgen/blob/v2025.6.14/src/pymatgen/symmetry/analyzer.py#L202-L232) ／ [IUCr · J. Appl. Cryst. (2026), yr5160, crystal system key on first page](https://journals.iucr.org/j/issues/2026/01/00/yr5160/yr5160.pdf#page=1)

[Dryad原データ](https://doi.org/10.5061/dryad.h505v)に由来する[Figshareのファイル13220603](https://ndownloader.figshare.com/files/13220603)を `.cache/el38.gz` に保存。再配布するのは独自に集計した件数・平均のみ。Figshareの版情報には明示的なライセンス名がなかったため原ファイルの再配布許可は仮定しない。1,181件のmaterial_idの一意性を確認し、space_groupを1–2、3–15、16–74、75–142、143–167、168–194、195–230で分類。K_VRH、G_VRHの平均を各結晶系で求め、件数重みと6群等重みで比較。未収録はnull。

<a name="source-discovery"></a>

### 38　[材料合成の成功率は63％か90％か？](https://features.bussei.jp/discovery/)

- [Szymanski ほか (2023), Fig. 2 と本文](https://www.nature.com/articles/s41586-023-06734-w) の訂正後の数値と [2026年1月19日の著者訂正](https://www.nature.com/articles/s41586-025-09992-y) を照合。17日間の353試行と、対象57物質は別の集計単位。再解析で確認36、XRDだけでは判定保留4、自動的には成功と判定されなかったもの17。36/57と36/40では答える問いが異なる。後続の手作業による追加実験を含めていない。
- [Merchant ほか (2023), Fig. 1](https://www.nature.com/articles/s41586-023-06735-9)、[Google DeepMindの照合方法の説明](https://deepmind.google/blog/millions-of-new-materials-discovered-with-deep-learning/)、[Berkeley Lab の発表](https://newscenter.lbl.gov/2023/11/29/google-deepmind-new-compounds-materials-project/) を確認。計算安定性、文献との一致、合成を試した割合を混同しない。

## 個別特集の資料

<a name="source-atlas"></a>

### 金属資源の科学　序章　[元素資源の世界地図](https://features.bussei.jp/metals/atlas/)

[本文](atlas-article.mjs)、[地図](views.mjs)、[比較図](atlas-panels.mjs)、[計算](atlas-metrics.mjs)、[照合テスト](tests/atlas.test.mjs)。図の数値は表示直前に丸めた。

- **図1、図2　国別の採掘・精製**　[USGS, Mineral Commodity Summaries 2026 v1.2](https://doi.org/10.3133/mcs2026)。2025年推計。銅はpp.72–73の純分千tをtに直す。チリの鉱山530万t、中国の鉱山180万tを世界計2,300万tで、中国の精製1,400万tと日本の精製140万tを世界計2,900万tで割る。米国の精製量の内訳は鉱石由来79万tとスクラップ由来6万t。地図の色境界は1%、5%、20%。世界計が不明または下限のみなら最大公表値を100%とし、境界は10%、30%、60%。この場合、世界シェアは表示しない。
- **図3　黄銅鉱の浮選**　[Geng, Han & Wen (2024), Figs. 4–5, 11、Table 5](https://doi.org/10.3390/min14101026)。普洱の硫化鉱で行った粒度試験と閉回路試験は別。乾燥原鉱1,000 kgは表示用の基準量。定常状態の回路の内側で循環する中間産物は出入りに含めない。乾燥質量を原鉱 F、精鉱 C、尾鉱 T、銅の質量分率を f、c、t とすると、F = C + T、Ff = Cc + Tt から C/F = (f−t)/(c−t)、実収率は Cc/(Ff)。[Iveson & Galvin, Minerals Engineering 212 (2024), 108729](https://doi.org/10.1016/j.mineng.2024.108729) は品位の不確かさの伝播を検討している。
- 表5の重量歩留まり2.84%からは 0.0284 × 20.08 / 0.65 ≈ 0.87734。品位3点（0.65%、20.08%、0.084%）からは約0.87443。両者を区別し、報告値との差の原因は断定しない。図は論文が示す歩留まり・分配率を使った。Cu/Feの濃縮倍率は分配率の比 87.73 / 7.27 ≈ 12.1。[ICA, Global LCA Summary 2026, p. 5](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=5)で乾式・湿式経路を照合。
- **図4　全変動距離**　[Georgiou & Lo (2024), Measuring speed of convergence to equilibrium (I)](https://maths.dur.ac.uk/users/nicholas.georgiou/ASP24/asp-slides/asp.html) の離散分布の定義を本サイトで銅に適用した。USGS表の17か国とその他を固定し、合計23,013,000 t、28,970,000 tでそれぞれ規格化。国別構成比の差の絶対値和の半分が0.5173966071。同じ値を中国・日本・ドイツ・韓国・インド・ポーランドの正の差の合計で照合。国境を越えた量は推定していない。
- **図5　HHI**　[OECD (2026), 図2.4](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/12/critical-minerals-international-trade-and-economic-security_0b9a4da8/78f969ed-en.pdf#page=28) の集中度指標を参照。OECDの複数年集計とは別に、USGSの2025年推計から銅・金・ニッケル・コバルトを各列の合計で規格化し計算した。シェアは0〜1。全生産国が等分すれば H = 1/N なので、等分時に同じ H を与える実効国数は 1/H。各国のシェアの二乗和を「その他」を除いて求め、そこに「その他」のシェアの二乗を加えたものを上限とする。銅鉱山 0.10361〜0.12060、精製 0.25368〜0.25893。丸めや推計の誤差を含む区間ではない。
- **埋蔵量と欠測**　USGS同版のコバルト p.71、リチウム p.119 脚注8、白金族 p.145、希土類 p.153、Appendix C pp.217–218。コンゴ民主共和国の鉱山シェアは丸めた表の23/31と本文の概算73%を区別した。
- **図6　希土類**　[IEA (2026), Rare Earth Elements, pp.7–8](https://www.iea.org/files/88d2b060-4c5b-46cc-8727-c60576cb937d/RareearthelementsPathwaystosecureanddiversifiedsupplychains.pdf#page=8)。2024年中国の工程別シェア。採掘と分離・精製はNd、Pr、Dy、Tb。最後の棒は焼結永久磁石。図1の希土類全体の酸化物換算値と分母も年も異なる。
- **図7　日本の原料調達**　[JOGMEC『鉱物資源マテリアルフロー2025』銅、表4-2-1](https://journal.jogmec.go.jp/content/300805605.pdf#page=13)の2024年列。単位は純分千t。合計1,230、チリ543、ペルー204、インドネシア136、カナダ110。その他は合計との差237。上位2か国は約60.7%。翌年の精製量と差し引かない。

特集表紙（2026年12月30日確認）。[Chuquicamata Mine Panorama](https://commons.wikimedia.org/wiki/File:Chuquicamata_Mine_Panorama.jpg)（チリ、2015年5月27日撮影、Berg2 / Wikimedia Commons）。縮小・WebP化し、表示範囲・彩度・濃淡を調整。表紙の当該写真部分も [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。[Alfred Nobel](https://commons.wikimedia.org/wiki/File:AlfredNobel_adjusted.jpg) は Gösta Florman / The Royal Library、1896年以前、Wikimedia Commons、パブリックドメイン。写真は表紙用で、本文の測定データには使用していない。

序章の地球儀は地図と共通のNatural Earthの輪郭を使い、[描画スクリプト](scripts/globe.mjs)で正射図に投影した装飾図。定量データは本文の図1〜7に示す。

<a name="source-nobel"></a>

### 物質の常識を変えた発見　第2章　[ノーベル物理学賞でたどる量子トンネル効果](https://features.bussei.jp/nobel/quantum-tunneling/)

2026年12月31日確認。[計算と段落別の出典](quantum-tunneling.mjs)・[検算](tests/routes.test.mjs)。以下の論文から数値と条件を読み、式、図表、説明は独自に作成した。論文や講演録の画像・原図・本文は再配布しない。

- 図1は[公式API](https://api.nobelprize.org/2.1/nobelPrizes?nobelPrizeYear=1956&yearTo=2025&nobelPrizeCategory=phy&limit=100) と各年の授賞理由で照合。物理学賞1956、1972、1973、1985、1986、2000、2007、2014、2025年の9件で受賞者は延べ24名、実人数23名。Bardeenは1956、1972年に受賞した。分類は編集部による。1973年は複数テーマに属する。
- 図2は探針と試料の距離に対する矩形障壁近似。[BinnigとRohrerの講演](https://www.nobelprize.org/uploads/2018/06/binnig-lecture.pdf)、[NIST SP 959](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf) を参照。nmからm、eVからJに換算し、距離を増す前との電流比で比較する。
- 図3〜6は [Devoretら (1985) 式1〜5と図1〜3](https://doi.org/10.1103/PhysRevLett.55.1908)、[Martinisら (1985) 図2〜4](https://doi.org/10.1103/PhysRevLett.55.1543)、[スウェーデン王立科学アカデミーの解説 (2025)](https://www.nobelprize.org/uploads/2025/10/advanced-physicsprize2025.pdf)。図3は極小点を基準に描いた。図4では9.489 μA、6.35 pFを固定。図5は実験と散逸を含む理論の比較。図6は光子1個のエネルギーを温度とμeVに換算した値。
- 図7は [Kimら (2026)](https://doi.org/10.1038/s41598-026-46352-w) の[表1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13260367/)。乾式加工の平均抵抗は表1の4.39 kΩと本文の3.92 kΩが一致しない。3条件を同じ表から採り、本文中に相違を明記。膜厚と容量の比較は [Langら (2026) 図3](https://doi.org/10.3390/nano16100569) を参照。
- 図8は [Kwonら (2026) 図3、4と表1](https://doi.org/10.1038/s41598-026-70944-1)。Δ = 0.158 meV、E_C/h = 240 MHz。200 MHzは仮定。室温抵抗を用いた推定で、各素子の分光実測値ではない。抵抗調整と緩和時間の測定では試料を区別した。
- 図9は [Djordjevicら (2025) Fig. 1 と Methods の Quantum devices](https://doi.org/10.1038/s41467-025-56413-9)。1系統の第1シャピロステップに接合N個を設定し、V = Nhf/(2e)、Rʜ = h/(2e²)、I = V/Rʜ とした独自の計算。70 GHzとN=128、512、1024は例示。原報の電流比較器による変換と区別する。2026年12月31日に書誌と原著照合。図3の筆頭著者名をLangに訂正した。

## 旧版の銅の計算記録

2026年12月30日に確認。[旧版の公開記事](copper-archive.json)、[本文](copper-articles.mjs)、[式・数値・単位](copper.mjs)、[検算](tests/copper.test.mjs)。試算は途中で丸めず、表示時に四捨五入した。価格、操業年、電力系統、製品境界が互いに異なる。各指標は同一鉱山の時系列ではない。

<a name="ore-calculation"></a>

### 旧1-1　銅1 kgに必要な鉱石は？（旧試算の記録）

現行の[序章](#source-atlas)では普洱の閉回路試験に変更した。以下は旧版の仮定である。粒子を分離した後の精鉱中の銅を1 kgとし、精鉱そのものや最終製品の質量と区別する。

- [ICA, Life Cycle Assessment Summary Report, Global 2026, p. 5](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=5) の典型的な精鉱品位20〜30%の範囲内で乾燥精鉱25%を仮定。銅回収率90%と原鉱品位0.50%は当時の初期値。F = 1/(0.005 × 0.90) kg、C = 1/0.25 kg。T = F − C、尾鉱の銅分率は (F × 0.005 − 1)/T。乾燥重量で閉じる二産物のモデル。廃石、循環水、製錬回収率を含めない。
- [Capstone Copper, 2025 Q4 Report to Shareholders, MD&A §3.2、PDF通算17ページ](https://capstonecopper.com/wp-content/uploads/2026/03/2025-Q4-Report-to-Shareholders-1.pdf#page=17)。Mantos Blancos の Mill operations と Copper in Concentrate の年計を照合。処理量は千t表示。2025年は 7,293,000/54,793、2024年は 5,866,000/37,744。表の品位と回収率を使った 7,293,000 × 0.0093 × 0.807 は54,734.6943 t。脚注2、3の精算条件と推定方法から、差を測定誤差と断定しない。
- [Ramírez-Madridほか、Minerals 15 (2025) 1124](https://doi.org/10.3390/min15111124) §§2–3、図1、2。粘土量の異なるM1とM2の応答は同じ符号でない。最大回収率の変化量は要旨の%表現と区別し、§3の記載に従い百分率ポイントで表示。各試験2回。精鉱の重量回収率と銅回収率を分ける。

<a name="source-copper-price"></a>

### 旧版（非公開）　銅1 kgはいくら？ 国際価格から電線の材料費へ

- [USGS, MCS 2026 v1.2, p. 72](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=76) の2025eの440米セント/lbと、[チリ銅委員会（Cochilco）2025年12月31日](https://www.cochilco.cl/web/download/1002/diciembre-2025/15254/rueda-31-12-2025.pdf) のLME年初来平均451.095米セント/lbはそれぞれ100と0.45359237で割る。質量換算は[NIST Handbook 44（2026年版）付録C](<https://www.nist.gov/system/files/documents/2025/12/30/appc-26-HB44-20251222.pdf#page=17>) の国際ポンド。前者は推計であり、目次では下記の通年値を採用。
- [World Bank, The Pink Sheet, December 2026, pp. 2–3](https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Pink-Sheet-December-2026.pdf#page=2) の年平均欄。銅は2024年9,142、2025年9,947、アルミは2,419、2,632米ドル/t。[米連邦準備制度理事会、G.5A、2026年1月5日、Japan 行](https://www.federalreserve.gov/releases/g5a/20260105/) の同じ暦年の年平均は151.4551、149.5686円/米ドル。名目価格。銅価の変化に為替の2年平均を掛けた寄与と、その逆の寄与を合計。日別価格と為替の共分散、実際の購入数量、加工費、税は含まない。
- [Stamoulisほか、Energies 19 (2026) 6019、表5](https://doi.org/10.3390/en19246019)。抵抗率と密度の単位換算は[第10回](#source-wire)と共通。長さ100 m、銅断面積2 mm²で質量1.792 kg。等抵抗のアルミは断面積に2.82/1.68を掛ける。各質量 × ドル/t × 円/ドル ÷ 1,000。二日間の例と端子試験は教育用の仮定と提案。

<a name="source-copper-footprint"></a>

### 旧版（非公開）　銅1 kgをつくると、温室効果ガスはどれだけ出る？

- [国際銅協会、Global 2026、表5](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=11)。2023年操業の産業平均。表5の右端の製品列（電気銅）のEF 3.1 Climate Change – TotalとFossilを1,000で割る。図6の22%、27%、51%は化石由来分に対する丸め済み構成比。p. 10の電力消費の寄与率とは集計対象が異なる。表2の副産物の配分法を確認。pp. 2、6–7、13の対象範囲に基づき製品比較への転用を限定。
- [Cochilco, DEPP 24/2025, pp. 5, 14–15](https://www.cochilco.cl/web/download/991/2025/15305/emisiones-de-gases-de-efecto-invernadero-asociadas-a-la-mineria-del-cobre-al-ano-2024.pdf#page=14) のSEN欄の2018〜2024年。1 t CO₂e/MWh = 1 kg CO₂e/kWh。図は仮想工程の kWh/kg × 年別係数。[同 DEPP 17/2025 §6.1](https://www.cochilco.cl/web/download/991/2025/15151/consumo-de-energia-en-la-mineria-del-cobre-actualizacion-ano-2024.pdf#page=27) の102,307 TJを3.6で割りGWhに直し、0.2017を掛けると約5,732 kt CO₂e。両報告は共通の調査に依拠している。
- [Cujbaほか、Sustainability 18 (2026) 11507](https://doi.org/10.3390/su182211507) の事例研究と結論。採鉱段階の推計値で積み込みの比率は0.810/1.916 ≈ 42.3%。他社報告からの推定を含む。ICAの電気銅の製品原単位とは比較しない。

<a name="source-copper-energy"></a>

### 旧版（非公開）　銅1 kgの製造に使うエネルギーをどう測る？

- [BIPM、SI第9版 v4.01（2026）§2.2](https://www.bipm.org/documents/20126/41483022/SI-Brochure-9.pdf#page=125) の電気素量とアボガドロ定数の積を使い、銅のモル質量は[CIAAW、2024年版](https://ciaaw.org/abridged-atomic-weights.htm) の63.546を用いて0.063546 kg/molとした。標準原子量の幅は伝播させていない。
- [Naidoo & Sole、Minerals 15 (2025) 957、§1、式1–3](https://doi.org/10.3390/min15090957) の硫酸酸性電解採取。Cu²⁺では z = 2。定電圧、銅1 kgについて、直流電力量は U z F/(3.6 × 10⁶ η M) kWh。0.89 Vは可逆電圧の大きさで、印加値ではない。約2.2 MWh/tを旧3-1の初期設定に使用。
- [Chengほか、Sep. Purif. Technol. 354 (2025) 128914、公開要旨](https://doi.org/10.1016/j.seppur.2024.128914)。Cu(I)を経る廃白銅の系では z = 1。0.4 V、99.71%から169.2 kWh/tを再計算。要旨の169.18 kWh/tと比較。精度が示されていない入力の表示桁を超える差は論じない。
- [Cochilco, DEPP 17/2025 §6.3、図23](https://www.cochilco.cl/web/download/991/2025/15151/consumo-de-energia-en-la-mineria-del-cobre-actualizacion-ano-2024.pdf#page=30) の2024年の選鉱13,079、浸出・溶媒抽出・電解採取13,848 MJ/銅純分tをそれぞれ3,600で割るとkWh/kgになる。[ICA、表3、5](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=9) の41,840.09 MJ/tは一次エネルギーの生産に使う化石資源の指標。両者の差は他工程の電力量を意味しない。

### 利用範囲

各機関の公表資料から、計算に必要な数値と比較条件を抽出し、説明・図・試算は独自に作成した。Cochilcoの相場表は末尾の出典表示条件に従い機関名を表示。USGSの統計の扱いは下記の共通手順に従う。価格系列、産業報告と論文の原表・画像・本文・原データファイルは再配布しない。第三者データや要旨のみ確認した論文について、全文や図を再利用できるとはみなさない。

## データの取得と検証

### 元素資源の年報、地殻存在度、地図の輪郭

次の3ファイルをリポジトリ直下の .cache に指定名で保存する。Python 3.12 と pypdf 6.21.4 で `python scripts/extract.py` を実行し、`git diff -- minerals.json land.json countries.json` で差を調べる。SHA-256 が一致しないときは原版と抽出規則を再確認する。PDFは配信物に含めない。

- year.pdf は USGS [Mineral Commodity Summaries 2026, v1.2](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf)。各章の世界生産・埋蔵量表の2025年推計と埋蔵量を使用。印刷ページはPDF通し番号から4を引く。Appendix C, p. 217 に埋蔵量の更新と銅の例がある。 米国政府の刊行物。第三者の著作物を除きパブリックドメイン。
- crust26.pdf は[Teixeira et al. (2026) 補足表2、PDF pp. 8–9](https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41467-026-73294-8/MediaObjects/41467_2026_73294_MOESM1_ESM.pdf)。原子番号、記号を照合して地殻存在度のみ抽出。原表や図は再配布せず選択した事実値から独自に作図した。
- world.geojson は [Natural Earth 1:110m Admin 0 v5.1.2](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_admin_0_countries.geojson)。[パブリックドメイン](https://www.naturalearthdata.com/about/terms-of-use/)。既存の作図用の地理データで、資源の数値や科学的な主張の根拠には使わない。国・地域のコードで集計表と対応させ、正距円筒図法でSVGの座標に変換。南極を除外し、国境は原データに従った。小さな地域は数値表でも確認できる。日英の名称は既存の表記を優先し、未掲載の国・地域には Natural Earth の NAME_JA と NAME_EN を使う。TWN は日本語で「台湾」と表記した。

minerals.json の page はPDF通し番号、ppm は質量ppm。rows は鉱山生産量、埋蔵量、銅のみ精製量の順。純分のトンに換算（千tは1,000倍、kgは0.001倍）。希土類は酸化物換算。上付きの脚注番号は抽出時に対象行ごとに除く。WLD は丸め済み世界計、OTH はその他、W は非開示、NA は値なし、Small は少量、> は下限、null は白金族合計のみのため単元素に分割不可。原表のダッシュは脚注の定義どおりゼロ。地図では国別値の合計で世界計を置き換えない。序章の全変動距離とHHIでは構成比の総和が1となるよう各列の合計で割る。Liの生産量は米国を除く。Coは丸めた表からの計算とUSGS本文の概算を併記。鉱山生産と精製の比率から貿易量を推定しない。

- CIAAW、IEA、論文等は個別の数値・事実と参照リンクを利用。各権利者に帰属する図版、表そのものや本文は再配布しない。

### 都市鉱山・白金族・スマートフォン・磁石

2026-12-30 確認。数値と用途の対応は materials.mjs、図の生成は panels.mjs、本文と参照先は more.mjs にある。図版は独自に作成し、資料の写真や既存のグラフは転載していない。

都市鉱山のPDFを .cache/urban.pdf、年報を上記の .cache/year.pdf に保存。上記と同じ Python 環境で以下を実行すると、2資料の版と金属7区分の重量・換算額、総量、価格25点を照合する。Python の最適化オプションは使わない。

```sh
node --input-type=module -e "import * as x from './materials.mjs'; console.log(JSON.stringify(x))" | python scripts/verify_tables.py
```

### 電気抵抗、熱伝導、超伝導、物理学賞、材料探索AI

2026-12-30 確認。数値と計算は physics.mjs、図表は study-plots.mjs、日英の本文と参照先は studies.mjs に収録した。数値は比較のための丸め値で、最後の桁まで測定できたことを意味しない。比較用の図案と図表は独自に作成した。

第11回で参照した [CryoHeatFlow 1.1.0のソース配布版](https://files.pythonhosted.org/packages/f7/c7/73049181cb18659d26a11d9831f6e7e7cd60c4b23638bfa94255fbad4100/cryoheatflow-1.1.0.tar.gz) から cryoheatflow-1.1.0/cryoheatflow/conductivity.py を `.cache/conductivity.py` に、量子トンネルのAPI応答を `.cache/awards.json` に保存する。`node scripts/verify_studies.mjs` はソースを実行せずに係数36個を読み取り、独立な式と比較して4〜300 Kの全整数温度で1,188点を照合する。一般公開のビルドに取得物は含めない。

米国政府の刊行物については掲載元・版・欄を明記し、数値と式から独自に再計算した。第三者に権利がある資料の全文・図表や規格本文は配布しない。論文と受賞資料からは個別の事実・数値・氏名を使用し、解説・図・分類を独自に作成した。各資料はリンク先の利用条件に従う。

### 硬さ、炭素繊維、元素発見年、絶縁膜、太陽電池

原資料は2026年12月30日に確認。表示用の文章は evidence-articles.mjs、数値と計算は evidence.mjs と records.mjs、図の描画は evidence-views.mjs、再計算の検査は tests/evidence.test.mjs に収録。画像は独自に描画した。日英は同じ数値から生成する。

元素発見史のCSVを `.cache/pc-elements.csv`、太陽電池のブックを `.cache/solar.xlsx` に保存し、Python 3.10以降と openpyxl で `python scripts/extract-records.py` を実行する。取得版のSHA-256を照合し、版が異なる場合は書き換えず停止する。通常ビルドにはPythonや原資料の再取得は不要。数値の再現と日英表示の検証は `node build.mjs`、`node --test tests/*.test.mjs` を使用する。

### 金属自給率、炭化物、電気自動車、データセンター、磁石のエネルギー積

2026年12月30日確認。各記事の日英共通の値と計算は comparisons.mjs、表示は comparison-views.mjs、本文と出典の対応は comparison-articles.mjs にある。原資料の図・写真・PDFは再配布せず、数値を選んで独自に集計・作図した。以下の再計算では途中で丸めず、表示時に桁を調整した。

Node.js 24 で `node build.mjs`、`node --test tests/comparisons.test.mjs` の順で代表値、単位、範囲、選択肢、日英の出典を検査。全記事は `node --test tests/*.test.mjs` で確認する。経産省・資源エネルギー庁・IEAと一部出版社のページは検証環境からの直接照会でHTTP 403となったため、検索で取得した原資料の該当ページ・表・抄録と照合した。IEAのチャートCSVそのものを再取得したとはしていない。

### 製品、技術史、環境、研究データ

2026年12月30日確認。記事の各段落と図の下にも出典を表示。メーカー、業界団体、博物館、研究機関、出版社の資料は個別の事実と数値を参照し、構成図とグラフは独自に作図した。資料の画像、PDF、原表の複製は配布しない。未記載の誤差や信頼区間は仮定しない。引用元にアクセス制御がある場合は検索経由で確認できた当該ページ・抄録を用いた。記事の仮想条件や研究提案は編集部の試算・提案として区別した。

- 上記のファイルを配置し、Python 3.11以降の標準ライブラリで `python scripts/archive.py` を実行。第33〜37回の集計値を生成する。固定ファイルはSHA-256、OpenAlexはクエリ、集計グループ数と年別合計を検査する。OpenAlexの応答メタデータ仕様が変わったら条件を照合してから更新する。
- 通常のビルドは外部への照会不要。`node build.mjs`、`node --test tests/*.test.mjs` で全記事を確認。追加の `tests/archive.test.mjs` は年代順、単位換算、収支、欠測、図の条件、出典、日英の表示を検査する。
- UNESCO、Historic England、Seagateの発表、ScienceDirect、IUCrなどで自動取得が制限される場合がある。公開検索の該当箇所と別経路で取得できた資料を併用した。

<a name="source-copper-mine-output"></a>

### 1-1　[銅鉱山の生産量を決めるもの](https://features.bussei.jp/metals/copper-mine-output/)

2026年12月30日確認。[日英本文と図の計算](copper-mine-output.mjs)、[検算](tests/ore.test.mjs)。原表や論文の図は再配布せず、引用元の該当箇所から数値を抽出して独自に計算・作図した。

- [Capstone Copper, 2025 Q4 report, MD&A 3.2](https://capstonecopper.com/wp-content/uploads/2026/03/2025-Q4-Report-to-Shareholders-1.pdf#page=17)。2024、2025年の年計と8四半期。鉱石量・選鉱処理量は千t、銅は純分t。処理量×品位×実収率を百分率と単位で補正すると年計37,631.56、54,734.69 t。脚注2、3の推定と精算を考慮し、発表値との差を測定誤差とみなさない。酸化鉱と支払対象量は分離。
- [2024 Annual Information Form](https://capstonecopper.com/wp-content/uploads/2025/03/2024-Annual-Information-Form.pdf#page=38)のPDF pp.38、42–43、45で鉱物組成、埋蔵量のカットオフ、ミル、濃縮と設計処理量を確認。[2024年7月の停止と設備増設](https://capstonecopper.com/wp-content/uploads/2024/10/Capstone-Copper-Corp-Results-News-Release-2024-Q3-1.pdf#page=4)の寄与は因果推定していない。
- [Minerals (2024) 式9](https://www.mdpi.com/2075-163x/14/12/1226)に粉砕系統の粒径を代入。同一仕事指数、出口250 µm、入口4,000と11,000 µmで比は1.13233。論文の鉱山は別で、数値は上記報告書から採用。
- [Energies (2026) 式5、6](https://www.mdpi.com/1996-1073/19/20/4983)の加法的LMDIを独自に適用。両年のモデル値の対数平均に処理量、品位、実収率の各変化比の自然対数を掛ける。合計は年計のモデル値の差17,103.13 t。実収率の感度試算は同一処理量・同一銅量に限定。

<a name="source-rare-metal-scarcity"></a>

### 1-2　[レアメタルは本当に希少なのか？](https://features.bussei.jp/metals/rare-metal-scarcity/)

2026年12月30日確認。[日英本文と図の計算](rare-metal-scarcity.mjs)、[検算](tests/ore.test.mjs)。原表や論文の図は再配布せず、引用元の該当箇所から数値を抽出して独自に計算・作図した。

- [JOGMEC NEWS PLUS 29 (2025)](https://www.jogmec.go.jp/about/publish/jogmec-news-plus/plus_vol29.html) の国内の分類、[Teixeiraほか (2026) 補足表2](https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41467-026-73294-8/MediaObjects/41467_2026_73294_MOESM1_ESM.pdf#page=8) の集録値、USGS 2026のTa・Sn・Nb。地殻存在度は質量ppm、鉱山生産は2025年推計の金属純分t。同じ鉱山の組成や生産実績に読み替えない。
- [Hassanほか (2025) 表9](https://www.nature.com/articles/s41598-025-92819-7.pdf#page=14)の当該試料（75 µm未満）の行。Ta₂O₅原鉱品位は表1の0.025%と区別し0.0252%、Nb₂O₅は0.009%。[CIAAWの簡約原子量](https://ciaaw.org/abridged-atomic-weights.htm)でTaは原鉱約206 ppm。遠心選鉱と磁選の各回収率からTaは0.857×0.9473、Nbは0.8435×0.954。表9の総回収率を使うと乾燥原鉱1 t当たり精鉱3.289 kgと3.233 kg。別々の逆算値で、実測された精鉱量ではない。表7は最終精鉱の酸化物換算値。
- [磁選の比較実験](https://www.mdpi.com/2075-163x/15/2/114)の捕捉機構、[Ta₂O₅電極の面積式](https://www.mdpi.com/1424-8220/24/8/2544)、[Wangほか (2025) 要旨](https://doi.org/10.1016/j.mtcomm.2025.112980)の面積当たりの容量を参照。100 Vは化成条件。原料消費量や製品の信頼性の改善とはみなさない。

<a name="source-tellurium-supply"></a>

### 1-3　[テルルだけを増産しにくい理由](https://features.bussei.jp/metals/tellurium-supply/)

2026年12月30日確認。[日英本文と図の計算](tellurium-supply.mjs)、[検算](tests/ore.test.mjs)。原表や論文の図は再配布せず、引用元の該当箇所から数値を抽出して独自に計算・作図した。

- USGS 2026 pp.188–189。テルルの生産量と能力、米国の中間品、スウェーデンの精鉱、脚注6〜9を区別。[ICA 2026](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=5)の電解精製と電解採取の境界を採用。
- [Paschalidouほか (2026)](https://www.mdpi.com/2071-1050/18/12/6273) の工程モデルと感度分析を参照。対象銅量10万tは比較用。殿物発生率201.58/41,140とし、品位0.5、1.9、4%と回収率15、45、75%を独自に組み合わせた。参考値1.9%・45%で約4.19 t。原報の環境負荷の配分計算や世界生産量を再現したものではない。
- [Chenほか (2026) 要旨](https://doi.org/10.1016/j.seppur.2025.135249)の浸出率88.16%、沈殿効率99.20%から直列で87.45472%。製品純度96.50%は別。アブラミ式の記号は[Metals (2026) 式8](https://www.mdpi.com/2075-4701/16/10/1071)の表記に合わせた。反応機構は著者の解釈。
- [米国DOE (2025) pp.14–15](https://www.energy.gov/sites/default/files/2025-01/DOE%20SETO%20CdTe%20Photovoltaics%20Perspective%20Paper.pdf#page=14)、[密度の表1](https://www.mdpi.com/1996-1944/17/5/1147)、[CIAAW](https://ciaaw.org/abridged-atomic-weights.htm)を参照。均一膜の質量と同じ面積の出力から独自に試算。5,850 kg/m³ × 3×10⁻⁶ m × 127.60/240.01 を200 W/m²で割り、t/GWへ換算した。[減衰式の形](https://www.mdpi.com/2226-4310/12/12/1072)のみ参照し、X線の係数は転用していない。[薄膜の解析例](https://www.nature.com/articles/s41598-025-12006-6.pdf#page=4)とは別に、無次元の光学的厚さで計算した。

<a name="source-metal-reserve-life"></a>

### 1-4　[金属資源はあと何年使えるのか？](https://features.bussei.jp/metals/metal-reserve-life/)

2026年12月30日確認。[日英本文と図の計算](metal-reserve-life.mjs)、[検算](tests/ore.test.mjs)。原表や論文の図は再配布せず、引用元の該当箇所から数値を抽出して独自に計算・作図した。

- [Geoscience Australia, AIMR 2026 速報](https://www.ga.gov.au/scientific-topics/minerals/aimr/2026-preliminary-tables) 表1・2・6の銅。2025年末の操業鉱山と国内全体の埋蔵量を年産0.73 Mt Cuで割り、26年と34年を照合。操業鉱山のMeasured + Indicatedは埋蔵量を含む。表2は四捨五入後の内訳を合算せず公表合計25.03を採用。
- USGS Mineral Commodity Summaries [2024 p.65](https://pubs.usgs.gov/periodicals/mcs2024/mcs2024.pdf#page=69)、[2025 p.65](https://pubs.usgs.gov/periodicals/mcs2025/mcs2025.pdf#page=69)、[2026 p.73](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=77) の世界計。各年版の前年推計を採用し、後年の改訂値とは区別。歴史比較は[2026年版付録C pp.217–218](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=221)の概数。USGSの数値から独自に作図。年産の伸び0%、1%、2%は試算用。初年23 Mt、在庫980 Mtで等比数列の和と年ごとの積算による到達年を照合。
- [Capstone Copper 2024年末評価](https://capstonecopper.com/wp-content/uploads/2025/03/2024-Annual-Information-Form.pdf#page=42) Mantos Blancosの注4〜13。全銅と可溶性銅の基準を区別。[Centerra報告書](https://s205.q4cdn.com/276554285/files/doc_downloads/operations/thompsonCreekMine/Technical-Report-on-the-Thompson-Creek-Molybdenum-Mine.pdf#page=116) `15.2.2–3と表16-10の米ショートトン基準で、7.73 ÷ {0.8514 × (31245.97 − 1460.31)} × 100 = 0.03048% Mo。80%、75%は独自の仮定。[Metals 14 (2024), 708](https://www.mdpi.com/2075-4701/14/6/708) 式1、図4–5。固定速度定数とした未反応核モデルの左辺に回収率0.8と0.4を代入して比を算出。カラム試験の実測値とは区別。
- [Northeyほか、Mineral Economics 39 (2026)](https://link.springer.com/article/10.1007/s13563-025-00558-y)、[著者公開稿](https://www.stephennorthey.net/wp-content/uploads/2026/01/Northey-et-al-2025-Estimating-an-upper-limit-for-primary-copper-supply.pdf#page=22)式1、表2・3。2015年試料の金属量、Reserves列を採用。2倍・4倍は群別に倍率を指数bでべき乗。モンテカルロは論文にある5・95百分位を引用。抄録と公開稿表3で埋蔵銅量の合計値に相違があり、その値は採用せず、母集団と推定範囲の一致を確認。
- [IEA, Copper (2025)](https://www.iea.org/reports/copper-2) STEPSシナリオ。CC BY 4.0。原表から2年・3指標を抜き出し、日本語版はktを万tに換算。資料名、該当箇所とリンクを本文・図に併記。企業資料・論文の図版やPDFは収録せず、出典を付した数値の引用と独自計算に限る。

<a name="source-copper-cost-price"></a>

### 2-1　[銅の生産コストと市場価格はなぜ違うのか？](https://features.bussei.jp/metals/copper-cost-price/)

2026年12月30日確認。[本文と図表](copper-cost-price.mjs)、[検算](tests/ore.test.mjs)。原報の図版・表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [Capstone Copper FY 2025](https://capstonecopper.com/wp-content/uploads/2026/03/2025-Q4-Report-to-Shareholders-1.pdf#page=40) のPDF pp.8–9, 17–18, 27–28, 38, 40, 42。C1とAISCは自社定義。2025年の4鉱山の総額（百万米ドル）を各鉱山の支払対象生産量（千lbを百万lbに換算）で割った。Mantos Blancosの2024年は同報告書の比較欄を使用し、総額固定の試算は286.9÷132.4。精鉱中の銅、電気銅、支払対象生産量、販売量を区別した。
- [Harmony, Wafi-Golpu 2024](https://www.sec.gov/Archives/edgar/data/1023514/000162828024044479/wafi-golpuxsxk1300trs2024.htm) 表12-3・12-4と16.4節。TC 100ドル/dmt、運賃40ドル/wmt、水分9%、RC 0.10ドル/支払対象lb、銅価3ドル/lbを抽出。支払率は同節の一般例で、契約実績ではない。品位20～30%で、96.5%と1品位ポイント控除後の低い方を使用。金銀・諸控除・追加選鉱費は含めない。1 lb = 0.45359237 kg。
- [Gengほか (2024)](https://www.mdpi.com/2075-163x/14/10/1026) 表5の品位と回収率を使い、別案件の費用を仮定。含有銅1 t当たりの銅分の受取額を試算し、同じ原鉱量なら受取額が等しくなる回収率を計算した。品位25%・回収率85%は仮想案。[チリ銅委員会](https://www.cochilco.cl/web/download/1002/diciembre-2025/15254/rueda-31-12-2025.pdf) 2025年末の年初来平均451.095米セント/lbに置き換えた場合も照合。差額は丸め前の値から求めた。会社資料の実現価格（4.65／4.66ドル）やLME平均の相違は原因が確定できず、本文に明記した。
- 取引の定義は[LME](https://www.lme.com/en/Market-data/Reports-and-data/LME-Official-Prices)、市況は[世界銀行 (2025)](https://blogs.worldbank.org/en/opendata/metal-prices-poised-to-strengthen-further) と[JOGMEC (2026)](https://journal.jogmec.go.jp/metal/current-topics/current-topics_01146.html)。データ配信の転載は行わず、比較に必要な年次値と出典を示した。

<a name="source-three-way-catalyst"></a>

### 2-2　[排ガス浄化触媒に貴金属が必要な理由](https://features.bussei.jp/metals/three-way-catalyst/)

2026年12月30日確認。[本文と図表](three-way-catalyst.mjs)、[検算](tests/ore.test.mjs)。原報の図版・表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [USGS MCS 2026](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=148) pp.144–145 脚注6、p.216の換算。2024年と2025年推計の未加工金属年平均価格（Engelhard、USGS収録値）を1トロイオンス31.103 gで換算。粉末100 gという共通の仮定でRh 0.5 gと0.2 gを比較。完成品の実売価、使用量や原価を表す数値ではない。
- [GM, DOE DE-EE0009196 最終報告、2024年10月](https://www.osti.gov/servlets/purl/2472859) pp.2, 11–12, 24–25, 31–32。図1のNOのT50上昇幅と表1の化学吸着分散度（1%未満をゼロ扱いしない）。直径dの球の比表面積は面積πd²を質量ρπd³/6で除した幾何学モデル。図12のRh濃度の比較と車両試験での全PGM削減を区別。
- [Jiangほか (2024)](https://onlinelibrary.wiley.com/doi/10.1002/smo.20240004) のNO解離と選択性、[EPA MOVES6 (2026)](https://www.epa.gov/system/files/documents/2026-09/420r26006.pdf#page=21) の2節、2.2.2節を参照。[Kurzydym (2026)](https://www.combustion-engines.eu/pdf-218134-135849?filename=135849.pdf#page=4) 式19〜25、表2と式48〜50。R = 8.314 J/(mol K)、200 °Cを基準に前指数因子を固定して比較。走行モデルの再較正後の値や個別試料の推定値としては使わない。排出量積分は質量流量をg/sとした連続表示。
- [Liuほか (2025)](https://doi.org/10.1039/D4CY00921E) [本文](https://www.sciencedirect.com/org/science/article/pii/S2044475325001947) 2.4節、3.2節、図7・8と結論。被覆型のZr比率は0、0.1、0.2、0.3、0.5。実際の間隔で描画。初期処理後（DG）の酸素貯蔵量・放出速度と水熱劣化後（HTA）のT90を混同しない。HTAのセリア単体NOₓは要旨260 °C、本文と結論258 °C。x=0.5のCOは要旨251 °C、本文252 °C。いずれも本文を採用。これらは被覆型と固溶体のx=0.1の比較には影響しない。

<a name="source-japan-metal-supply"></a>

### 2-3　[日本は金属資源をどこまで確保できているか？](https://features.bussei.jp/metals/japan-metal-supply/)

2026年12月30日確認。[本文と図表](japan-metal-supply.mjs)、[検算](tests/ore.test.mjs)。原報の図版・表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [JOGMEC「鉱物資源マテリアルフロー2025」銅](https://journal.jogmec.go.jp/content/300805605.pdf) 表2-2-1、4-1、4-2-1、5。2024暦年、純分千t。生産1,567、内需842、見掛消費831。再生分は表5の定義を優先。2023年の内訳の和371と小計372を区別。銅くずの輸入138、輸出340は銅合金くずと別計。[経済産業省2025年8月、pp. 6–8](https://www.meti.go.jp/policy/policy_management/seisaku_hyoka/2025/tax/04-kaigaitoshi2.pdf#page=8) の34.2%は2023年度。この資料の注記は銅、鉛、亜鉛、錫と明記。別資料の鉱種構成を適用していない。
- [OECD Supply Chain Resilience Review 2025](https://www.oecd.org/en/publications/oecd-supply-chain-resilience-review_94e3a8ea-en/full-report/understanding-trade-dependency-and-the-impacts-of-disruptions_b1b5743d.html) のHHIを精鉱輸入の銅量に適用。相手国別の丸め値を固定して残余国を除いた二乗和と一括した二乗和で挟む。等分散・等相関のモデルは本稿で導出。共分散の対角項はσ²H、非対角項はρσ²(1−H)。標準偏差の比を表示する。観測された相関ではない。
- [三菱商事 Annual Financial Report 2025](https://www.mitsubishicorp.com/jp/en/ir/library/afr/assets_r24/pdf/afr2025.pdf#page=8)、[Anglo American、Q4 2024 Production Report、2025年公表](https://www.angloamerican.com/~/media/Files/A/Anglo-American-Group-v9/PLC/media/press-release/releases/2025pr/q4-2024-production-report.pdf#page=7) の100%基準、脚注7と生産・支払対象・販売を区別。40%×306,300 tは持分換算。[JOGMEC、2026年3月11日](https://www.jogmec.go.jp/news/release/release_01236.html) の40%はオプションで、初期6年の平均精鉱量715,000 tの40%が286,000 t、銅約77,000 t。日本着の実績に換算しない。
- [Suyantaraほか 2024、原著要旨](https://doi.org/10.1063/5.0235818) の二鉱物試験。泡への分配87%、23%。銅の存在比を仮定した残留分は0.77(1−x)+0.13x。[JOGMEC、2025年12月](https://www.jogmec.go.jp/news/release/release_01276.html) のチリ銅公社との取り組みは別件。各資料は出典を明記した短い数値参照と独自の解説・再計算に限定。

<a name="source-copper-aluminium-joints"></a>

### 2-4　[銅をアルミニウムに置き換えられるか？](https://features.bussei.jp/metals/copper-aluminium-joints/)

2026年12月30日確認。[本文と図表](copper-aluminium-joints.mjs)、[検算](tests/ore.test.mjs)。原報の図版・表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [Stamoulisほか、Energies 19 (2026), 6019、表5](https://www.mdpi.com/1996-1073/19/24/6019) の20 °Cの抵抗率と密度。抵抗率をnΩ·m、長さをmm、断面積をmm²で入れると抵抗の数値はµΩ。幅50 mm、長さ300 mm、銅厚2 mmを比較基準とした本稿の計算。等抵抗のアルミ厚3.35714… mm。厚さ4 mmでは抵抗差8.1 µΩ。増分を3、6、12 µΩとした交点は約111、222、444 mm。増分は仮定。両端の値を長さの異なる試料から求める方法は検証案。
- [World Bank、Pink Sheet、2026年12月、pp. 2–3](https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Pink-Sheet-December-2026.pdf#page=2) のLME地金年平均（2025年）9,947、2,632 USD/t。銅0.2688 kg、アルミ4 mmは0.162 kg。比較の差額は未丸めの2.6737536−0.426384＝2.2473696米ドル。
- [Sampaioほか、Metals 15 (2025), 521](https://www.mdpi.com/2075-4701/15/5/521) 図3–4、式5–6、図12。C11000とAA6082-T6での理論比2.3と板厚比2.5。5 N·mと20 N·mは当該試験の比較条件。熱収支は静止した等方性導体の体積内でジュール発熱だけを残した微分形。[G. Kumarほか、J. Mater. Sci. 61 (2026)、要旨](https://doi.org/10.1007/s10853-026-12730-y) の母相の最大15%は別の過時効試料。
- [N. Kumarほか、2024](https://doi.org/10.1016/j.jajp.2024.100250)（[公開原著](https://wrap.warwick.ac.uk/id/eprint/187572/1/1-s2.0-S2666330924000669-main.pdf)、CC BY 4.0）。実験節の寸法に紛らわしい記述があるため、タブ0.3 mm・母線1.5 mmは要旨と図2cを照合。図17と本文の150/200 A、180秒の抵抗を転記し瞬時電力を計算。図18の異種接合の表面温度は絶対的な温度表示で、周囲からの温度差に変換しない。銅同士の温度の記述には本文と結論の間に差があり数値比較から除外。抵抗差を板と界面に分解していない。
- [Sinhmarほか、J. Energy Storage 104 (2024)、原著要旨](https://doi.org/10.1016/j.est.2024.114436)。溶接出力と通電電流は別。2,000 Wの試料を基準とする2,200 Wの試料の相対増加率のみ。全資料とも図表の転載は行わず、数値に出典を付し計算と模式図は本サイトで作成。

<a name="source-copper-emission-sources"></a>

### 3-1　[銅の生産でCO₂はどこから排出されるのか？](https://features.bussei.jp/metals/copper-emission-sources/)

2026年12月30日確認。[本文と図表](copper-emission-sources.mjs)、[検算](tests/ore.test.mjs)。原報の図版・表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [国際銅協会、Global Copper LCA 2026](https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=6) pp. 5–6、表2・5、pp. 10, 13。合計列の精鉱中の銅と電気銅の差は3,657.71−3,638.01＝19.70 kg CO₂e/t。表5の純分列と精鉱列の比は約4.16。24.06%から求めた逆数と整合し、p. 6の3.85とは一致しない。差異の原因は未確定。異なる生産経路と副産物配分を含み、特定設備の前後差として扱えない。
- [Cochilco、DEPP 24/2025](https://www.cochilco.cl/web/download/991/2025/15305/emisiones-de-gases-de-efecto-invernadero-asociadas-a-la-mineria-del-cobre-al-ano-2024.pdf) pp. 2, 5, 7–10, 14, 16, 19–20, 23。直接排出に占める露天掘りと、電力量に占める選鉱の割合は分母が異なる。軽油のCO₂は20.2×0.99×44/12 t/TJ。100 t×9.8 m/s²×100 m＝98 MJは理想例。SEN係数の比0.2017/0.2421に、仮定した処理量比を掛けた。年計102,307 TJの検算は5,732 kt CO₂e。
- [Anglo American (2025) Q4 2024 Production Report p. 7](https://www.angloamerican.com/~/media/Files/A/Anglo-American-Group-v9/PLC/media/press-release/releases/2025pr/q4-2024-production-report.pdf#page=7) のケジャベコの年間処理量と生産から鉱石/銅比を計算。ペルーでの実績にチリの電力係数を掛けていない。再粉砕の実収率と電力増は試験設計の仮定。
- [JOGMEC 2025 銅 p. 3](https://journal.jogmec.go.jp/content/300805605.pdf#page=3)、[JX金属 佐賀関の工程解説](https://www.jx-nmm.com/company/industry/metal-recycling/index.html)、[三菱重工パワーインダストリー 2025年3月28日の取材記事](https://power-ids-solutions.com/energy/ind-thermalpgf/ind-thermalpgf-20/)。JXの事業紹介は日付表示のない設備の補足。転炉反応は硫化銅に限った総括収支。事業者の図版・写真は不使用。
- [Cepeda-Katoほか、J. Ind. Ecol. 30 (2026)](https://link.springer.com/article/10.1007/s44498-026-00020-4) 本文と図1–3、6–7。本文記載の基準条件および再エネ等の複合条件のうち両端のみを独自作図。補足Excelの直接取得ができず、中間条件や工程別の未確認値は使用しなかった。モデルの結果を実測や汎用の限界品位とはしない。

<a name="source-urban-mine-grades"></a>

### 3-2　[都市鉱山は天然鉱山より豊かなのか？](https://features.bussei.jp/metals/urban-mine-grades/)

2026年12月30日確認。[本文と図表](urban-mine-grades.mjs)、[検算](tests/ore.test.mjs)。原報の図版・表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [Agnico Eagle, Annual Information Form 2025（2026年3月19日）](https://www.sec.gov/Archives/edgar/data/2809/000110465926032153/aem-20251231xex99d1.htm)のDetour Lake、Production and Mineral Recoveries。2025年の処理鉱石27.9百万t、0.86 g Au/t、実収率89.9%から約21.6 tを概算。丸めた年平均の積であり、支払対象の生産量とは区別した。
- [Morell et al. (2025)](https://doi.org/10.1016/j.wasman.2025.02.014)の2.1–2.6節、図1・3・5、表1–2、3.4.1–3.5.1節。850台を分解し、本体と電池は別途縮分・分析。全端末を一台ずつ分析した結果ではない。本体67.6%、電池24.1%と各報告平均から算出した寄与は一例で、カバーは金分析対象外。粒群の比率の和は99.8%で、再規格化していない。報告された平均147.51 mg/kgを本体の供給品位とし、125 µm未満への分配を0.032 × 435.40 / 147.51で推定。残りの品位は収支から逆算。実測の金回収率とは区別した。経済価値は原報の2024年評価で利益とは異なる。
- [Jandric et al. (2026)](https://doi.org/10.1016/j.resconrec.2025.108741)のハイライト、図4周辺の記述。45台の基板調査の中央値は濃度と基板1枚当たりの金量を区別。[Lee & Park (2025)](https://doi.org/10.1016/j.wasman.2025.115080)の要旨の単体分離度は銅を対象にした結果。
- [Iveson & Galvin (2024)](https://doi.org/10.1016/j.mineng.2024.108729)の要旨の二産物の実収率に関する近似。供給・精鉱・尾鉱の品位の相対不確かさを等しく置き、独立測定を仮定した設計上の例。逆算値に対する誤差評価には用いない。
- [Diallo et al. (2024)](https://doi.org/10.1016/j.mineng.2024.108824)の2.1、3.1節、表4。実装基板粉末1,000 gの金610.2 mg、P5の金586.6 mgと銀46.02 mg、P5の全固体0.657 g。分母を変えて実収率と純度を検算。図7は直列の金量収支の仮想比較。96.1%のみ実験の値を例示に借り、別試料の粒度分布や国内の回収率と掛け合わせていない。
- [電気通信事業者協会 2024年度（2025年公表）](https://www.tca.or.jp/mobile-recycle/news/2025/1217.html)の実績・数値目標と注2・3、[MRN 2025年度](https://www.tca.or.jp/mobile-recycle/result/)の本体の台数と重量。1台当たりの質量は各年度の総量の比。[環境省・経産省 令和6年度の小型家電（2026年3月10日）](https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=22)の印刷頁21–22。認定事業者の年間処理量84,761 t当たりの再資源化金量254 kgから2.997 g/t。鉱石の品位や実収率との混同を避け、入口4、6 g/tは説明のための仮定に限った。

<a name="source-copper-in-steel-scrap"></a>

### 3-3　[鉄スクラップから銅を取り除くのが難しい理由](https://features.bussei.jp/metals/copper-in-steel-scrap/)

2026年12月30日確認。[本文・図表・出典](copper-in-steel-scrap.mjs)、[検算](tests/ore.test.mjs)。原報の図表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [Koinig et al. (2026)](https://doi.org/10.3390/pr14050746) Figs. 10–13。出口の和490.92 kgと本文の490 kg、とくに銅含有物の質量と元素量を区別。図3、4は仮想配合。
- [Gramlich et al. (2026)](https://doi.org/10.1002/srin.202400844) Table 1、Figs. 2, 7、選択酸化と試験雰囲気。[小東ほか (2026)](https://doi.org/10.2320/jinstmet.J202542) Figs. 2–7, 式1・結言。原報p.55にも約65倍とあるが、記載係数の比は6.52。図7は同一時間の一次元変位の試算。
- [Ushikubo et al. (2026)](https://doi.org/10.2355/tetsutohagane.TETSU-2026-028)の鉛浴試験、[Sun et al. (2025)](https://doi.org/10.2355/isijinternational.ISIJINT-2025-083)の塩化試験を区別。酸素交換の試算は他の活量一定、R = 8.314 J mol⁻¹ K⁻¹での反応商の変化。

<a name="source-hydrogen-steel-emissions"></a>

### 3-4　[水素製鉄は本当に脱炭素化につながるのか？](https://features.bussei.jp/metals/hydrogen-steel-emissions/)

2026年12月30日確認。[本文・図表・出典](hydrogen-steel-emissions.mjs)、[検算](tests/ore.test.mjs)。原報の図表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [HYBRIT 2024年8月27日](https://www.hybritdevelopment.se/en/hybrit-six-years-of-research-paves-the-way-for-fossil-free-iron-and-steel-production-on-an-industrial-scale/)の脚注と実証結果。鋼とDRIの分母、生物由来と化石由来、丸めを区別。[CIAAW 2024](https://ciaaw.org/abridged-atomic-weights.htm)から完全還元の物質収支を計算。
- [Hessling et al. (2024)](https://doi.org/10.2355/isijinternational.ISIJINT-2023-443) Figs. 3–6、8–11。断面観察の還元率50%の保持時間。金属化率とは区別。
- [Eckl et al. (2026)](https://doi.org/10.3390/en19153620) Figs. 3–10。鋼1 t当たり電力は図4記載の1,356.2、230.7、1,134.9 MJを合算。13%の電源別排出と全量DRIでの13.88 GJを混同しない。著者の系統ケース441.7 kg CO₂e、91.42 kg CO₂e/MWhから電源だけを変えて線形感度を計算。高炉2,200は比較値。600と時間帯別の例は仮定。

<a name="source-copper-electrowinning"></a>

### 4-1　[銅の電解採取に必要な電力は何で決まるのか？](https://features.bussei.jp/metals/copper-electrowinning/)

2026年12月30日確認。[本文・図表・出典](copper-electrowinning.mjs)、[検算](tests/ore.test.mjs)。原報の図表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [WSP La Caridad (2025)](https://www.sec.gov/Archives/edgar/data/1001838/000155837025002017/scco-20241231xex96d7.pdf#page=285) 14.2.6節、表14.9。区別したのは定格35 kA、通常1.8–2.0 V、公称64.26 t/d、設計84 t/d、2023年実績。90%は照合用の仮定。[WSP Buenavista (2025)](https://www.sec.gov/Archives/edgar/data/1001838/000155837025002017/scco-20241231xex96d6.pdf#page=214) 表14.13の空欄は欠測。65.5%の集計と仮定を置いた合算64.3%を区別。
- [Naidoo & Sole (2025)](https://doi.org/10.3390/min15090957)、[Ye & Chen (2024)](https://doi.org/10.1016/j.surfin.2024.105297)要旨の模擬試験と[Morellら (2026)](https://doi.org/10.1016/j.cep.2026.110761)図3B1と25 L試験。陽極の製法、電流効率、純度を分けた。電極電位は[IUPAC 2025](https://doi.org/10.1351/goldbook.09068)により試算。[原子量](https://ciaaw.org/abridged-atomic-weights.htm)と[ファラデー定数](https://doi.org/10.1063/5.0279860)はelectrochemical-units.mjsを参照。

<a name="source-aluminium-electricity"></a>

### 4-2　[アルミニウムはなぜ「電気の缶詰」と呼ばれるのか？](https://features.bussei.jp/metals/aluminium-electricity/)

2026年12月30日確認。[本文・図表・出典](aluminium-electricity.mjs)、[検算](tests/ore.test.mjs)。原報の図表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [Alba 2025](https://www.albasmelter.com/uploads/ESGReport2025_1.pdf#page=59) の全体と電解ラインを分離。[Cuiら](https://icsoba.org/assets/files/publications/2025/Papers/AL12%20-%20Application%20of%20RuC%20Technology%20in%20600%20kA%20Aluminium%20Reduction%20Cells.pdf) の600 kA級の範囲から試算。94%は仮定。
- [Depreeらの原報](https://enpot.com/assets/Depree-2024-A-Method-of-Cell-Heat-Balance-Control.pdf#page=4) p.422の112 kAの例は式に従い4.03 Vと再計算し表3に照合。本文の4.13 Vと区別。表1の放熱内訳と合計には各2 kWの差がある。
- [電解槽の反応と内張り](https://www.mdpi.com/2075-4701/15/3/278) の式1–5と[二次合金の回収想定](https://doi.org/10.1016/j.wasman.2024.04.023) を区別。

<a name="source-battery-mineral-demand"></a>

### 4-3　[電池材料の進化は資源制約を解消できるか？](https://features.bussei.jp/metals/battery-mineral-demand/)

2026年12月30日確認。[本文・図表・出典](battery-mineral-demand.mjs)、[検算](tests/ore.test.mjs)。原報の図表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [ICCT 2024 表A3–A4](https://theicct.org/wp-content/uploads/2024/02/ID-85-%E2%80%93-EV-supply-chain-Report-Letter-70112-v3.pdf#page=44) は米国向け想定。60/75 kWh、台数、平均放電量は独自例。リンは元素質量。表にない鉄などをゼロ扱いしない。
- [Gorschらの分解研究](https://doi.org/10.1016/j.xcrp.2025.102453) の表1、正極比較用の720/528 Wh/kg、[構造の総説](https://doi.org/10.3390/ijms27156797) と[別セルの劣化試験](https://doi.org/10.1016/j.jpowsour.2024.234185) を区別。ICCTとセルの差から筐体の質量を推定しない。
- [IEA 2025](https://www.iea.org/reports/global-critical-minerals-outlook-2025/beyond-nmc-batteries-supply-chain-issues-for-emerging-battery-technologies) の供給集中・リン酸の見通しと[IEA 2026](https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries) の導入実績を区別。

<a name="source-data-centre-copper"></a>

### 4-4　[AIデータセンターはなぜ大量の銅を必要とするのか？](https://features.bussei.jp/metals/data-centre-copper/)

2026年12月30日確認。[本文・図表・出典](data-centre-copper.mjs)、[検算](tests/ore.test.mjs)。原報の図表・PDFは配布せず、出典を付した数値の引用と独自の計算・作図に限った。

- [OCP MGX 2024 表8-3](https://www.opencompute.org/documents/mgx-accelerated-computing-rack-and-trays-specification-101024-pdf/#page=36) の抵抗は片道、インダクタンスは往復。いずれも計算値。20 RUの給電と電流波形は独自例。[軟質銅の密度](https://www.kemper-group.com/de-de/content/04-produkte/walzprodukte/datenblaetter/datenblatt-cu-etp-03-2024.pdf#page=2) と[抵抗率の近似式](https://doi.org/10.3390/electronics15194423) による均一導体換算。実機の設計図や実測重量ではない。
- [Latifら](https://arxiv.org/abs/2507.16781) はプレプリント。GPU Burnの計算機平均値と構成差を照合。[Wadehraらの要旨](https://experts.mcmaster.ca/scholarly-works/3626002) は別用途。
- [NVIDIA 2025](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/) のラック母線と列への給電、[OCP Mt. Diablo 2026](https://www.opencompute.org/documents/mt-diablo-disaggregated-power-rack-specification-v1-0-0/) の8.1.2–3、[IEA 2025 Box 2.1](https://www.iea.org/files/ef5e9b70-3374-4caa-ba9d-19c72253bfc4/GlobalCriticalMineralsOutlook2025.pdf#page=111) の従来型を含む2030年の年需要を区別。

<a name="source-nobel-introduction"></a>

## 物質の常識を変えた発見　[序章「論文発表からノーベル賞までの時間」](https://features.bussei.jp/nobel/introduction/)

2026年12月31日確認。[本文・図と計算](nobel-intro.mjs) ／ [検算](tests/nobel-intro.test.mjs) ／ [企画](NOBEL_PLAN.md)。論文や講演の文章・図版を転載せず、実験条件と数値に基づき解説と作図を行った。表紙は十回対称をモチーフにした装飾。実測した回折像ではない。

図1と図2　[公式API](https://api.nobelprize.org/2.1/nobelPrizes?limit=1500&sort=asc) の部門、受賞年、受賞理由と[編集台帳](editorial/nobel-1901-2026.csv)を参照。[目次](nobel-plan.json)の企画IDごとに対応させた物理学賞11件と化学賞8件。共同受賞は部門・年ごとに1件とし、テーマに対応する功績を選んだ。材料関連の受賞全件の集計ではない。図1は以下の原著1報と関連する賞1件を各テーマから選び、1940〜2030年の共通軸に置いた。発表年は雑誌の掲載年を使い、Crossrefの書誌情報と照合した。図2は19件全ての公式記録へのリンクを持つ。

| 企画 | 選んだ原著 | 図1の対応先 |
| --- | --- | --- |
| N01 | [Nakamura, Mukai &amp; Senoh · Appl. Phys. Lett. 64, 1687 (1994)](https://doi.org/10.1063/1.111832) | [物理学賞2014年](https://www.nobelprize.org/prizes/physics/2014/summary/) |
| N02 | [Mizushima et al. · Mater. Res. Bull. 15, 783 (1980)](https://doi.org/10.1016/0025-5408(80)90012-4) | [化学賞2019年](https://www.nobelprize.org/prizes/chemistry/2019/summary/) |
| N03 | [Baibich et al. · Phys. Rev. Lett. 61, 2472 (1988)](https://doi.org/10.1103/PhysRevLett.61.2472) | [物理学賞2007年](https://www.nobelprize.org/prizes/physics/2007/summary/) |
| N04 | [Bardeen &amp; Brattain · Phys. Rev. 74, 230 (1948)](https://doi.org/10.1103/PhysRev.74.230) | [物理学賞1956年](https://www.nobelprize.org/prizes/physics/1956/summary/) |
| N05 | [Devoret, Martinis &amp; Clarke · Phys. Rev. Lett. 55, 1908 (1985)](https://doi.org/10.1103/PhysRevLett.55.1908) | [物理学賞2025年](https://www.nobelprize.org/prizes/physics/2025/summary/) |
| N06 | [Bednorz &amp; Müller · Z. Phys. B 64, 189 (1986)](https://doi.org/10.1007/BF01303701) | [物理学賞1987年](https://www.nobelprize.org/prizes/physics/1987/summary/) |
| N07 | [Kroto et al. · Nature 318, 162 (1985)](https://doi.org/10.1038/318162a0) | [化学賞1996年](https://www.nobelprize.org/prizes/chemistry/1996/summary/) |
| N08 | [Shirakawa et al. · J. Chem. Soc., Chem. Commun., 578 (1977)](https://doi.org/10.1039/C39770000578) | [化学賞2000年](https://www.nobelprize.org/prizes/chemistry/2000/summary/) |
| N09 | [Li et al. · Nature 402, 276 (1999)](https://doi.org/10.1038/46248) | [化学賞2025年](https://www.nobelprize.org/prizes/chemistry/2025/summary/) |
| N10 | [Shechtman et al. · Phys. Rev. Lett. 53, 1951 (1984)](https://doi.org/10.1103/PhysRevLett.53.1951) | [化学賞2011年](https://www.nobelprize.org/prizes/chemistry/2011/summary/) |
| N11 | [De Rosier &amp; Klug · Nature 217, 130 (1968)](https://doi.org/10.1038/217130a0) | [化学賞1982年](https://www.nobelprize.org/prizes/chemistry/1982/summary/) |
| N12 | [Murray, Norris &amp; Bawendi · J. Am. Chem. Soc. 115, 8706 (1993)](https://doi.org/10.1021/ja00072a025) | [化学賞2023年](https://www.nobelprize.org/prizes/chemistry/2023/summary/) |

- 図3は[NISTの物理定数](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)と[Fanら (2023) p. 4](https://doi.org/10.1149/2162-8777/acf39d) に基づく。450 nmの単色近似で、外部量子効率は (1.5 mW / 20 mA) ÷ (2.7552 eV / e) ≈ 2.72%。530、630 nmは光出力と電流を固定した仮想例。図4は[2007年の解説](https://www.nobelprize.org/uploads/2018/06/popular-physicsprize2007.pdf#page=4)とN03による二つのスピンの模式図。
- 図5はN05・N06、[Martinisら (1985) 図2](https://doi.org/10.1103/PhysRevLett.55.1543)、[Bednorzら (1987)](https://doi.org/10.1209/0295-5075/3/3/021) の測定対象を整理した。温度・試料を共通とみなさない。
- 図6は [Songら (2023)](https://doi.org/10.1038/s44221-023-00103-7) の野外採水量（MOF-303の質量基準）と[Chenら (2026) 図5d〜g](https://doi.org/10.1038/s41467-026-76774-z) の密閉試験の総量。後者は脱着60分、吸着30分の16サイクル。両装置の運転条件、単位、分母を分けた。
- 図7は[ブラッグの講演](https://www.nobelprize.org/uploads/2018/06/wl-bragg-lecture.pdf#page=3) の一次反射を仮定し、面間隔と波長をnmに統一。2θ = 2 arcsin(λ / 2d) を度に変換。図8はN01とN12の発光・吸収の違いを整理。粒径は[2023年の解説](https://www.nobelprize.org/uploads/2023/10/advanced-chemistryprize2023-2.pdf)でCdSeの約12〜115 Åを確認し、nmに換算した。

<a name="source-future-introduction"></a>
### 序章　[核融合炉から金星まで、材料は何に耐えるのか](https://features.bussei.jp/future/introduction/)

2026年12月31日確認。各節の数値は以下の原著または試験機関の報告による。本文・図・図注の原文や写真は転載せず、報告値を基に独自に作図・換算した。出版社の有料記事は公開要旨・公開図説明の範囲を使い、数値の根拠を有料の図の読み取りに依存させていない。出典ごとの権利表示に従い、論文、添付資料、図版の再配布は行わない。原著の測定条件や試験数が異なるので一律の誤差範囲を付与せず、異なる試験の公称値を寿命や安全率の推定に使わない。

- 図1　[QST、ITER Japan News 116](https://www.fusion.qst.go.jp/ITER/iter/ITER_Japan_News_116.html) 図4～5とその間の説明。2023年の直線部への10 MW/m²を5,000回、20 MW/m²を300＋700回。湾曲部を除く。[Wuほか（2025）](https://doi.org/10.1038/s41928-025-01449-4) 要旨・図3で水冷チップの除熱量とポンプ動力を区別。1 m²＝10,000 cm²で、3,000 W/cm²＝30 MW/m²、30/20＝1.5。1,000 Wのケトルは面積換算の仮定例で、装置の実加熱面積を意味しない。温度差の式は一定断面・定常一次元の熱抵抗の定義。[Xiaoほか（2026）](https://doi.org/10.1038/s41928-026-01724-y) 要旨の絶縁性流体の限界熱流束は別の運転条件。
- 日陰と電極　[Wangほか（2026）](https://doi.org/10.1038/s41560-026-02067-w) 要旨・図1～3の逆電圧試験。初期効率30%は仮定。30% × 0.92＝27.6%。[Kimほか（2026）](https://doi.org/10.1038/s41467-026-75113-6) 要旨・長時間試験の方法。運転と休止を区別。
- 図2　[Sangほか（2026）](https://doi.org/10.1038/s41467-026-73012-4) 図5d,eと補足表1。350回と409 Wh/kgは別条件で、後者の分母に加圧部材を加えていない。表示する一辺 L は仮定値。圧力 p はMPa、L はcmで、力は p × (10L)² N。25,000 N ÷ 9.80665 m/s² ≈ 2,549 kg。圧力分布・セル剛性のモデルではない。[Kravchykほか（2026）](https://doi.org/10.1038/s42004-026-02293-z) 図1～2は圧縮機構を含む試算。
- 送電と配管　[NEDO（2021）図8](https://www.nedo.go.jp/news/press/AA5_101496.html) の延長1,000 m、三相3,000 Aに換算した比較。[NIST（2022）要旨](https://www.nist.gov/publications/evaluating-natural-gas-pipeline-steel-blended-hydrogen-service) の対象は試験したX70鋼。
- 図3　[Zhongほか（2025）](https://doi.org/10.1038/s41467-025-67826-x) 要旨と図4f。5.9 fJ/bit × 110または130 Gbit/s＝0.649または0.767 mW。駆動回路などを除いた例。[Olszewskiほか（2026）](https://doi.org/10.1038/s41563-026-02718-z) 要旨で基板温度とマイクロ波損失の関係を確認。
- 図4　[NASAによるアルテミスI調査（2024）](https://www.nasa.gov/missions/artemis/nasa-identifies-cause-of-artemis-i-orion-heat-shield-char-loss/)、[2026年7月の技術報告要旨](https://ntrs.nasa.gov/citations/20260006849)、[アルテミスII飛行後の解析（2026年10月）](https://www.nasa.gov/missions/artemis/artemis-2/rigorous-analysis-confirms-nasas-artemis-ii-heat-shield-performance/) を照合。模式図に温度・圧力の数値尺度はない。
- 図5　[NASA Glennの発振器の試験報告](https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/electronics-demonstrate-operability-in-simulated-venus-conditions/) のGEER試験は2016年4月、521 h ÷ 24＝約21.7日。[NASAの2023年資料](https://ntrs.nasa.gov/citations/20230009203) のクロック回路60日と別掲。[システムの要求](https://ntrs.nasa.gov/citations/20220011738)と部品の試験は区別した。宇宙服は[NASA NTRS 20230000758](https://ntrs.nasa.gov/citations/20230000758) の模擬粒子による比較。

## 特集 第3回　第1章　エネルギーをつくる

2026年12月31日確認。各記事の表紙と図は独自の模式図・計算・集計。図の長さは原点からの棒の比で、個々の測定点を結ぶ補間は行わない。論文と機関資料の本文・写真・原図・データセットを転載せず、報告された少数の事実と測定条件を出典付きで紹介する。資料の著作権・再利用条件は各原著者・機関のリンク先の表示に従う。外部資料の利用許諾を本サイトのライセンスに含めない。

<a name="source-future-fusion"></a>
### 01　[核融合炉の壁は、何回の加熱に耐えられるか](https://features.bussei.jp/future/fusion/)

- [QST、ITER Japan News 116](https://www.fusion.qst.go.jp/ITER/iter/ITER_Japan_News_116.html) 図4直後と図5。2023年6月の認証、受熱部1本に140枚。図2は直線部のみで、20 MW/m²は300＋700＝1,000回。湾曲部の5 MW/m²、5,000回は別。1 MW/m² × 10⁻⁴ m²＝100 W。定常時は流量と出入口温度差による熱収支。照射10秒は例示。[三菱重工業・QST、2025年10月2日](https://www.mhi.com/news/25100201.html) は実機用初号機の完成。
- [Fan et al., High-heat-flux performance of monoblock target prepared with advanced W–K plate, Nuclear Fusion 66, 106001 (2026)](https://doi.org/10.1088/1741-4326/ae97f5) 序論、図2、3、8、10〜12、表5。図1は同論文の試験体を参考に熱経路を模式化。図3は表5をブロック1、3、2、4の順に並べた。原表の「/」は図12前後の記述から未検出とし、ゼロに置換しない。各条件別ブロックの最大深さを記載し、寿命分布・平均成長速度は推定しない。温度差比 2.196 / 1.977 − 1 ≈ 0.111。2,000 ℃超の放射率比に推定を含む。
- [Yang Wang et al., Evolution and impacts of ITER-like W/Cu monoblocks with interface damage in EAST, Nuclear Fusion 66, 016044 (2026)](https://doi.org/10.1088/1741-4326/ae2341) 要旨。2021〜22年の別装置。赤外線観測と解析に基づく界面熱コンダクタンスと表面温度上昇を引用。放電回数を電子ビーム試験の回数に換算しない。冷却半減時間を用いる判別は本記事の検証案。

<a name="source-future-tandem"></a>
### 02　[太陽電池の一部が影に入ると、どこが傷むか](https://features.bussei.jp/future/tandem/)

- [IEA PVPS Task 13, T13-30:2025 Annex, PVFS 1-19, Hot spot](https://iea-pvps.org/wp-content/uploads/2025/02/IEA-PVPS-T13-30-2025-PVFS-ANNEX-Degradation-and-Failure.pdf#page=58)。赤外線観察の解釈に使用。一般のモジュールの事例をタンデム固有の故障率に転用しない。
- [Zhang et al., The Role of Current Mismatch on Reverse-Bias Stability of Monolithic Perovskite/Silicon Tandem Solar Cells, EcoEnergy 4, e70059 (2026)](https://doi.org/10.1002/ece2.70059) 図1、式1以降、図2、3、補足図S2〜S4に関する本文。図2は直列の和を仮定した例。6枚の例は 5 × 1.4 − 3.0＝4.0 V。2 Aで消費6 W。図3は −1.70 × n V（n＝1…5）を各1時間。約95％は全履歴後の相対値。970 nmは 1,240 / 970 ≈ 1.28 eV。デンバー4日分の実測スペクトルによる計算は実セルの劣化試験と区別する。
- [Lina Wang et al., Improving the stability of monolithic perovskite/silicon tandems against reverse-bias stress using graded dielectric layers, Nature Energy 11, 1161–1170 (2026)](https://doi.org/10.1038/s41560-026-02067-w) 出版社の更新版要旨に示された物質系、提案機構と−15 V、1,000時間後の初期効率比92％超に限定。図1は層の並びの概念図。自由表面電荷がない誘電体の境界条件は説明用の近似で、実素子の電場値を逆算していない。

<a name="source-future-electrolysis"></a>
### 03　[水素をつくる触媒は、どこまで減らせるか](https://features.bussei.jp/future/electrolysis/)

- [Eui Tae Kim et al., Dual-interface stabilization of low-iridium anodes for durable proton exchange membrane water electrolysis, Nature Communications (2026)](https://doi.org/10.1038/s41467-026-75113-6) 図1〜3、Methodsの塗布・担持量と単セル試験。図1は反応経路、図2は3.0 A/cm²を固定し担持量で除した試算。公称0.40 mg-Ir/cm² × 4 cm²＝1.6 mg、電流12 A。80 ℃の通常試験と50 ℃の大面積再現試験を区別。両極の触媒に含まれる金属量のみを加算し、輸送層の被覆は含めない。
- 図3は図2b–dと本文の損失成分の前後差。20.4＋8.8＋1.2＝30.4 mV。運転記録の31.5 mV/khとは定義を区別。線形増加を仮定した例は 12 × 0.0315 × 1,000 / 2＝189 Wh。図4は図3e–iの127 µm膜のTEM解析結果（未処理1,000時間、ALD-7は1,100時間）。80 µm膜の2,600時間試験と混同しない。空隙面積率は三次元の連結率ではない。
- [Dawei Wang et al., Ir-O-Mn embedded in porous nanosheets enhances charge transfer in low-iridium PEM electrolyzers, Nature Communications (2024)](https://doi.org/10.1038/s41467-024-54646-8) 補足図60に関する本文。0.1 mg-Ir/cm²での加速試験。測定時2 A/cm²、1.275 mV/1,000サイクル。時間あたりに変換しない。
- [米国DOE、Technical Targets for Proton Exchange Membrane Electrolysis](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis) 2026年5月29日更新、2026 Targets列、脚注d〜g。両極合計の白金族金属量、性能、平均劣化率、寿命の目標。実績値ではない。

## 特集 第3回　第2章　エネルギーを蓄え、運ぶ

2026年12月31日確認。実験条件と個別の数値を引用し、表紙、模式図、比較図を独自に作成した。原図、写真、論文本文やデータファイルは転載していない。参照先の資料は各機関・出版社の利用条件に従い、本サイトのライセンスに含めない。日本語と英語は同一の数値配列を使う。計算例は条件を変えたときの単位と規模を確かめるもので、製品の性能予測・設備の設計値・運転可否の判定には用いない。

<a name="source-future-solid-cell"></a>
### 04　[全固体電池は、強く押さえなくても動くか](https://features.bussei.jp/future/solid-cell/)

- [Schubert et al., Pouch Versus Press Cells—How Cell Configuration Dictates Low-Pressure Performance in Sulfide Solid-State Batteries, J. Electrochem. Soc. 173, 170519 (2026)](https://doi.org/10.1149/1945-7111/aea0a2) 図2d–fと直後の記述、図3、7。図1は接触の模式図。図2は1 C初期の概数を抜き出した。プレス型はペレット正極のみ。図3は二電極パウチの100回時点の概数を比較した。25 MPaの記述は120 mAh/g超であり棒を作らない。0 MPaは追加の拘束圧。25 ℃、2 mAh/cm²。別途実施した低レート試験および金線を用いる三電極試験と混同しない。
- [Sang et al., Bulk-to-interface fluorination for stable and low-pressure all-solid-state lithium metal batteries, Nature Communications (2026)](https://doi.org/10.1038/s41467-026-73012-4) 図5d・e、補足表1に関する本文。3 mAh/cm²で0.2 Cの初期3回、20 MPaの再加圧、2.5 MPaで1 C。5.4 mAh/cm²での409 Wh/kgと分けた。図4は一辺 x cm に対し 2.5 N/mm² × (10x mm)²。力の比較では標準重力加速度9.80665 m/s²を使用。
- [Kravchyk et al., The energy-density cost of stack pressure in solid-state batteries, Communications Chemistry (2026)](https://doi.org/10.1038/s42004-026-02293-z) 図1のモジュール計算と変数。実測ではない。[Chen et al., Low-pressure operation of all-solid-state batteries enabled by an organic electrode, Nature Communications (2026)](https://doi.org/10.1038/s41467-026-79379-8) 要旨。1 MPa・0.5 C・100回の維持率と0.2 MPaの組織観察を分けた。

<a name="source-future-pipeline"></a>
### 05　[天然ガスの配管で水素を運べるか](https://features.bussei.jp/future/pipeline/)

- [Ahmed et al., Experimental Investigation of Hydrogen-Assisted Fatigue Crack Growth in Vintage X52 and X70 Pipeline Steels Under Hydrogen–Natural Gas Blending, Metals 16, 828 (2026)](https://doi.org/10.3390/met16080828) 図1〜7・表3および破面観察。図1は荷重方向と計測の定義。室温、全圧6.9 MPa、8.8 Hz、R＝0.60 ± 0.1。各鋼種・ガス組成につきCT試験片1個。ΔKを変える条件。平均や信頼区間は推定しない。
- 図2は同論文図6直後の本文にある長さ約10 mmまでの概数（千回）。水素0、10、25、75、100体積％の順でX52は281、264、228、207、202。0％は10.03 mm時点。X70は294、199、178、162、140。0％は199＋95から推定。50％は本文でX52の対応値がそろわず除外。10％での減少率は1−264/281と1−199/294。終了時の長さが異なるので最終回数の比をこの減少率に流用しない。
- 図3の区間平均は (10.03−8.43) × 10⁶ / 281000 と (11.43−10.03) × 10⁶ / (312717−281000) nm/回。図7の局所勾配ではない。図4は10⁵ / (3600 f) 時間、周波数 f の単位はHz。一定周波数での試験所要時間のみ。
- [Martin et al., Evaluating a Natural Gas Pipeline Steel for Blended Hydrogen Service, J. Nat. Gas Sci. Eng. (2022), NIST公開版](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=933855) [DOI](https://doi.org/10.1016/j.jngse.2022.104529)。図4〜8、特に図8直後、考察と結論。10 MPa純水素、疲労は1 Hz、R＝0.5。規格との照合は同論文の供試材と当時の評価に限定。現在の規格への適合を示すものではない。[Martin et al., Effect of strain rate on tensile test results in hydrogen and other concerns, Engineering Fracture Mechanics (2025)](https://doi.org/10.1016/j.engfracmech.2025.111461) 要旨、X52引張試験。水素中での延性と強度の変化を区別。

<a name="source-future-cable"></a>
### 06　[超電導送電は、冷却を含めても省エネか](https://features.bussei.jp/future/cable/)

- [NEDO・昭和電線ケーブルシステム・BASFジャパン、戸塚工場の実証完了報告（2021年12月6日）](https://www.nedo.go.jp/news/press/AA5_101496.html) 図5〜8。実系統で2020年11月〜2021年9月に実施。図8の1,000 m・3,000 A・1年は比較条件。実際の約200 mの通電区間での削減実測値とは扱わない。
- [足立ほか、6 kV 3000 A 三相同軸超電導ケーブル用中間接続部の開発および実証試験（その2）、昭和電線レビュー67（2021）](https://www.swcc.co.jp/jpn/tech/review/67/A1_67.pdf) 図1〜4、11、表1、式1〜10。図1は同軸構造の模式図。図2は図11の設計内訳 400＋600＋100＋300＝1,400 W。式3の 2,042 × 2.3 × 0.355 ≈ 1,667 W は測温・流量に基づく全体の熱収支。
- 図4は同報告の30 MW・6.6 kV、力率1の試算。三相で 30 × 10⁶ / (√3 × 6600) ≈ 2,624 A、各相3条、875² × 0.0889 × 9 ≈ 612,577 W（本文は原報の612 kWを採用）。式6は 1667＋1.7 × 800＋27＋0.38 × 1000＋40 × 6＋1120＝4,794 W。COP 0.1なら47.9 kW。式8は√3 × 200 × 83 ≈ 28,752 VA、力率1として28.8 kW。窒素ガスを全量利用する想定で 100 × (1−28.8/612) ≈ 95.3％、583.2 × 8,760 ≈ 511万kWh。操作図は従来線の抵抗を固定し 612 × (電流比)² kW。冷却電力の定数近似で、実際の損益分岐を示さない。
- [Noe et al., Superconducting high-power cables and lines—development status and technology roadmap, Supercond. Sci. Technol. 39, 023501 (2026)](https://doi.org/10.1088/1361-6668/ae15c2) 超電導ケーブルの損失と石狩2号線、図19〜21、図21直後。図3は冷却設備の電気入力 45.3＋23.6＋48.9＋0.33＝118.13 kW。平均冷却熱負荷との比 2.6 / 118.1 ≈ 0.022。[Watanabe et al., Heat leak and pressure drop measurements of the 1000 m class superconducting DC power transmission system in Ishikari, J. Phys.: Conf. Ser. 1054, 012076 (2018)](https://doi.org/10.1088/1742-6596/1054/1/012076) 要旨、2016年の第2回冷却試験。外管温度別の配管・終端熱侵入量に限定。

## 特集 第3回　第3章　計算を支える

2026年12月31日確認。各論の日英版で共通。参照した版、図番号、数値の定義を以下に記す。出版社・著者・発表機関に帰属する原図、写真、本文や配布データは転載せず、公表された数値と事実に基づいて模式図、グラフ、計算例を独自に作成した。原資料の利用条件はリンク先の各版に従う。棒は記載された代表値から作図し、誤差や未報告の値は補っていない。末尾の検証案は編集部の提案。

<a name="source-future-cooling"></a>
### 07　[チップに水路を刻むと、どれだけ冷えるか](https://features.bussei.jp/future/cooling/)

- [Wu et al., Jet-enhanced manifold microchannels for cooling electronics up to a heat flux of 3,000 W cm⁻², Nature Electronics 8, 810–817 (2025)](https://doi.org/10.1038/s41928-025-01449-4) 図1〜4、Methods。記事の図1は三層の構造を簡略化。図2は原著図3cの記述から、直線状の側壁、120 mL/min、600 W/cm²、50、25 µmの順に 600 × (0.041, 0.036) ＝ (24.6, 21.6) K。入口水温との差。幅と本数が同時に変わる。
- 図3は原著図3eの説明にある120 mL/minでの圧力差。25、50 µmの各幅で直線からのこぎり歯への変化率は (70.5 / 75.3 − 1) × 100 ≈ −6.4％、(66.4 / 76.9 − 1) × 100 ≈ −13.7％。流れの解釈は原著図3g〜iの計算。図4は120 mL/min ＝ 2 × 10⁻⁶ m³/sで、圧力差をkPaで入力すると2倍がmW。駆動効率40％、84 Wの熱収支、入口30 ℃の温度制限は独立の仮定。
- 原著図4aの2,986 W/cm²は29.86 W/mm²、最高温度は約22＋132＝154 ℃。水の出入口温度差は補足図6の説明。要旨の約3,000 W/cm²と0.9 W/cm²は面積基準。記事図4と同一運転点として扱わない。
- [van Erp et al., Co-designing electronics with microfluidics for more sustainable cooling, Nature 585, 211–216 (2020)](https://doi.org/10.1038/s41586-020-2666-1) 要旨、素子と流路の一体化。[Xiao et al., Horizontal-up microfluidics for embedded chip cooling with a dielectric fluid, Nature Electronics 9, 1253–1260 (2026)](https://doi.org/10.1038/s41928-026-01724-y) 要旨、HFE-7100の二相冷却における限界熱流束の最大値。

<a name="source-future-quantum"></a>
### 08　[量子ビットの情報は、どこへ逃げるのか](https://features.bussei.jp/future/quantum/)

- [Krantz et al., A quantum engineer’s guide to superconducting qubits (2019)](https://arxiv.org/abs/1904.06560) 超伝導回路と緩和・位相緩和。記事図1は初期励起確率1、熱励起なし、T₁ ＝ 500 µsと仮定し、100 exp(−t / 500) ％。t はµs。50 µs後の1万試行の期待値は約9,048回。
- [Olszewski et al., Krypton-sputtered tantalum films for scalable high-performance quantum devices, Nature Materials 25, 2227–2233 (2026)](https://doi.org/10.1038/s41563-026-02718-z) 公刊版要旨の量子ビットの品質係数は最大1,690万。周波数4 GHzを仮定して 16.9 × 10⁶ / (2π × 4 × 10⁹) ≈ 672 µs。
- [同著者らのプレプリント、arXiv:2601.20091v1 (2026)](https://arxiv.org/html/2601.20091v1) II、III節、図1〜4。記事図2は電極縁の模式図。誘電損失の数値は仮定。記事図3はα相の観察下限で、境界付近ではβ相の例もある。記事図4はKr、350 ℃で成膜した共振器。原著図3の説明に従い平均光子数1未満と10万で、内部品質係数の中央値の逆数をppmで表示。10⁶ / (4.1 × 10⁶) ≈ 0.244、10⁶ / (25 × 10⁶) ＝ 0.040。図4の量子ビット7個は各約12時間。酸素洗浄なしの3個のうち最も高い素子別中央値1,440万と公刊版の最大値を区別。
- [Bland et al., Millisecond lifetimes and coherence times in 2D transmon qubits, Nature 647, 343–348 (2025)](https://doi.org/10.1038/s41586-025-09687-4) 要旨、図1〜3、最良の素子の最大値と時間平均。[Princeton University, 2025年11月5日発表](https://www.princeton.edu/news/2025/11/05/princeton-puts-quantum-computing-fast-track-new-qubit) 研究背景。

<a name="source-future-photonics"></a>
### 09　[光でチップをつなぐと、電力はどれだけ減るか](https://features.bussei.jp/future/photonics/)

- [Zhong et al., Ultracompact and large-bandwidth silicon modulator in a CMOS-compatible foundry, Nature Communications 17, 1069 (2026)](https://doi.org/10.1038/s41467-025-67826-x) 図1〜4、Methods、Discussion。記事図1は信号の経路。記事図2は原著図3b、−3 V、透過光がピークから1、2、3 dB低下する点での3 dB電気光学帯域59、97、110 GHz超。最終点は下限。図4の110、130 Gbit/sでのBERはそれぞれ0.0038未満、0.02未満。消光比は理論見積もりと実測を区別した。
- 記事図3は設計容量5.9 fF、信号振幅約2 V、独立等確率のNRZを仮定。5.9 × 2² / 4 ＝ 5.9 fJ/bit、R をGbit/sで入力し5.9 R / 1000 mWとする。接合の計算値であり、端子で測定した電力ではない。熱による波長補正と通信休止時間の試験は提案。
- [Daudlin et al., Three-dimensional photonic integration for ultra-low-energy, high-bandwidth interchip data links, Nature Photonics 19, 502–509 (2025)](https://doi.org/10.1038/s41566-025-01633-0) 要旨、図1。記事図4は10 Gbit/sでの送受信回路50＋70＝120 fJ/bit。80チャネル同時動作の換算は120 × 10 × 80 / 1000 ＝ 96 mW。
- [Chen et al., Energy Efficient and High Bandwidth Quantum Dot Comb Laser Based Silicon Microring Transmitter for Optical Interconnects, IEEE JSTQE (2024年オンライン公開)](https://doi.org/10.1109/JSTQE.2024.3432313) 要旨、光源を含む送信側。[Intel, Intel Demonstrates First Fully Integrated Optical I/O Chiplet (2024)](https://www.intel.com/content/www/us/en/newsroom/news/intel-unveils-first-integrated-optical-io-chiplet.html) 発表本文、同一パッケージの光I/Oと着脱式光モジュールに関するメーカー比較。電気配線との比較や別装置の数値の加算には用いない。

## 特集 第3回　第4章　極限環境で使う

2026年12月31日確認。日英共通。NASA公開報告書、学会発表と原著論文に基づく。図、表紙の模式図、数式、操作図は編集部作成。原文・写真・図版・配布データの転載はせず、公表事実と必要な数値を出典とともに示した。各原資料の利用条件はリンク先の権利表示に従う。試験条件の仮定と末尾の検証案は実測結果と区別した。未報告の誤差や故障時刻を補っていない。

<a name="source-future-orion"></a>
### 10　[宇宙船の耐熱材は、なぜ予想外に剥がれたか](https://features.bussei.jp/future/orion/)

- [NASA, NASA Identifies Cause of Artemis I Orion Heat Shield Char Loss (2024)](https://www.nasa.gov/missions/artemis/nasa-identifies-cause-of-artemis-i-orion-heat-shield-char-loss/) 調査過程、飛行前後のアークジェット試験、比較試験片の説明。図1はガスの経路を図式化。約200試料、加熱試験8シリーズ計121件。船内温度は華氏70度台半ばを約24 ℃に換算。
- [Oliver, Decoupled Method for Reconstruction of Surface Conditions From Internal Temperatures On Ablative Materials With Uncertain Recession Model (2017)](https://ntrs.nasa.gov/citations/20170004352) 要旨、p. 5。表面後退と温度記録からの逆推定、熱分解ガス流れのモデル。図2の外部熱入力は説明用に設定。10秒ごとに（100, 100, 0, 0）または（100, 0, 0, 100）W/cm²を与え、いずれも総量は2,000 J/cm²。実機の加熱率を復元した図ではない。図3は定常・密度変化無視で Δp ＝ μLu/k、浸透率を基準の x ％とすると圧力差は100/x倍。温度依存性、圧縮性、熱分解による生成項を省いた。
- [Ferguson et al., Under Pressure: The Artemis I Heatshield Char Loss Investigation and Artemis II’s Successful Entry (2026)](https://ntrs.nasa.gov/citations/20260006849) 要旨、軌道変更と後続機の製造対策。[NASA, Rigorous Analysis Confirms NASA’s Artemis II Heat Shield Performance (2026年10月15日)](https://www.nasa.gov/missions/artemis/artemis-2/rigorous-analysis-confirms-nasas-artemis-ii-heat-shield-performance/) 飛行後評価、回収直後の写真説明。図4は皿状部の脱落箇所数、100 × (1 − 9/103) ≈ 91.3％減。186個はアルテミスIIのブロック数。脱落質量、面積、損傷ブロック率や危険度に換算しない。

<a name="source-future-moon"></a>
### 11　[月の砂は、宇宙服をどれだけすり減らすか](https://features.bussei.jp/future/moon/)

- [Black & Fritz, Investigating Abrasion Effects of Lunar Simulant Grain Sizes on Candidate Spacesuit Fabric, IEEE Aerospace (2023)](https://ntrs.nasa.gov/citations/20230000758) 図11〜12、19〜21、表8〜12、Discussion。記事図1は粒の移動の模式図。図2はLHS-1Dの報告範囲、OB-1Aのふるい区分。13 rpm × 60 × 8 ＝ 6,240回転。固定試料と袋の試験法が異なり、表10の条件別引張試験には反復がない。粒子数の式は単一粒径の球を仮定し、1個の質量 πρd³/6 から導出した。仮に400 g、3 g/cm³、直径0.01 cmなら約2.55億個、0.005 cmなら約20.4億個。
- [Jones et al., Artemis Suit Material Effects of Calendaring Woven Fabrics on Dust Resistance, ICES-2026-264](https://ntrs.nasa.gov/citations/20260002935) 表2、3、図5。CSM-LHT-1、セラミックス媒体各1 lb、8時間。図3はASTM D5035による引張強さの平均値（lbf/in）。未加工の保持率100 × 297/395 ≈ 75.2％、加工は100 × 260/403 ≈ 64.5％。試験後の加工の有無で比較すると100 × (260/297 − 1) ≈ −12.5％。表注にある前年との相違を考慮し、別報の値と合算していない。0.024、0.017 inは25.4倍してmm表示。
- **原報内の数値の相違**　表3と[McFarlandらの発表資料 (2026年7月14日)、Ortho Fabric Tumbler Dust Results](https://ntrs.nasa.gov/citations/20260005416) は通過量109 → 2 g/m²（約98％減）、付着量341 → 277 g/m²（約19％減）で一致。表3に対応する本文中の未加工値は順に165、284 g/m²と異なる。原因は未確認。記事では比較に用いた表を明示し、表7の別条件の値も混ぜていない。
- [Jones et al., Artemis Suit Material Optical Property Testing of Dust Exposed Fabrics, ICES-2026-164](https://ntrs.nasa.gov/citations/20260002937) 表3、図4。図4は黒い裏当てで測ったOrthoの吸収率。NU-LHT-4M、ブラシ後0.452、吸引後0.362、試験前0.200。試験前の多層断熱材使用時は0.119。面積をcm²で入力し、増加分 (0.362 − 0.200) × 1,000 × 面積 / 10,000 W。月面での温度予測には使わない。

<a name="source-future-venus"></a>
### 12　[金星の地表で、電子回路は何日動くか](https://features.bussei.jp/future/venus/)

- [NASA Astrobiology, Venus’ Role in Understanding Habitable Worlds](https://astrobiology.nasa.gov/news/venus-role-in-understanding-habitable-worlds/) ベネラ13号の127分。[NASA Glenn, Electronics Demonstrate Operability in Simulated Venus Conditions](https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/electronics-demonstrate-operability-in-simulated-venus-conditions/) 2016年4月、460 ℃、93 atm ≈ 9.42 MPa、12トランジスタ、設備都合で終了。
- [Neudeck et al., Prolonged silicon carbide integrated circuit operation in Venus surface atmospheric conditions, AIP Advances 6, 125119 (2016)](https://doi.org/10.1063/1.4973429) 図1〜4。記事図1は測定経路、図2は段数 N、周波数 f（kHz）から 10⁶/(2Nf) ns で換算。代表値は3段1,260 kHz、11段245 kHz。図3の109 hは信号が安定していた時間、161 hは信号消失時点。試験後の25 ℃の再測定と高温時の動作確認を区別。
- [NASA Glenn, JFET Integrated Circuit Technical Guide](https://www.nasa.gov/glenn/research/silicon-carbide-electronics-sensors/junction-field-effect-transistor-integrated-circuit-technical-guide/)、[NASA, Wide Band-Gap Devices (2023), p. 18](https://ntrs.nasa.gov/api/citations/20230010437/downloads/20230010437-Osheroff-2023-SC-Presentation_v2.pdf#page=18) SiとSiCのバンドギャップの目安。[Masurkar et al., Gate-all-around SiC JFETs operating from 25 to 600 °C in air over multiple thermal cycles, APL Electronic Devices 2, 046105 (2026)](https://doi.org/10.1063/5.0350448) 要旨、空気中3サイクル、計約50時間、600 ℃での電流比。
- [Neudeck et al., Operational Testing of 4H-SiC JFET ICs for 60 Days Directly Exposed to Venus Surface Atmospheric Conditions, IEEE JEDS](https://doi.org/10.1109/JEDS.2018.2882693) 図3、[NASA書誌・要旨](https://ntrs.nasa.gov/citations/20205004603)、[2023年の報告スライド21](https://ntrs.nasa.gov/api/citations/20230009203/downloads/VSE%20311%20Venus%20Overview%20Hunter%20fin%201.pdf#page=21) 周波数はグラフから読んだ概数。[NASA Glennの報告](https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/integrated-circuits-to-enable-exploration-of-the-harshest-environments-in-solar-system/) 試験終了理由。図4は521/24 ≈ 21.7日、1,440/24 ＝ 60日。共に地上での右打ち切り。独立試行の例は p ＝ 0.5、n ＝ 2、10 の仮定であり、実機の信頼度推定ではない。
- [NASA, Sensor System Development for Long-Lived Venus (2025)](https://ntrs.nasa.gov/citations/20250007557) Chemical Microsensors、SO₂測定とガスクロマトグラフとの比較。60日間の試験実績を探査機全体の稼働時間に外挿しない。

## 特集 第2回　第1章　光る、蓄える、読み出す

<a name="source-blue-led"></a>
### 1-1　[なぜ青色LEDは難しかったのか？](https://features.bussei.jp/nobel/blue-led/)

2026年12月31日照合。日英の段落・図ごとの書誌・該当箇所は [blue-led.mjs](blue-led.mjs)。原著と選考資料から事実・数値を引用し、図は独自作成。原図・写真・本文・データセットの転載や再配布は行わない。

- 図1は [Gavirneniら (2026) 図1、5、6](https://doi.org/10.1038/s44172-026-00661-0)。直径6 µm、SiO₂（3個）とSU-8（4個）の平均のピークWPEと対応する電流密度の概数。KOH併用群を混ぜず、個別値と誤差は推定しない。[Yanら (2026)](https://doi.org/10.1038/s41566-026-01990-4) の外部量子効率は別指標。
- 図2、5は [1994年の原著抄録](https://doi.org/10.1063/1.111832) と [NIST](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf) から hc/λ と (Pλ/hc)/(I/e)。530、630 nm は比較用、450 nmも単色近似。図3は [2014年選考資料 図3](https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2014.pdf) で層順を確認。
- 図4は [1989年](https://doi.org/10.1143/JJAP.28.L2112) と [1992年](https://doi.org/10.1143/JJAP.31.L139) の正孔濃度（cm⁻³）と移動度（cm²/(V s)）から単一キャリア近似。ρ = 1/(e p μₚ)。[NISTのホール測定](https://www.nist.gov/pml/nanoscale-device-characterization-division/popular-links/hall-effect/hall-effect)で換算式を照合し、原著の概数と計算値を併記。
- 図6は [ABCモデル](https://pmc.ncbi.nlm.nih.gov/articles/PMC8064358/) の無次元化で x = n/√(A/C)、r = √(AC)/B、η = x/(r+x+rx²)。r は例示。図7は同じ円柱で側面積を体積で割った 4/d。明所視の測光は [NIST](https://www.nist.gov/pml/sensor-science/optical-radiation/realization-candela) で照合。

<a name="source-lithium-ion-voltage"></a>
### 1-2　[リチウムイオン電池の電圧を決めるのは何か？](https://features.bussei.jp/nobel/lithium-ion-voltage/)

2026年12月31日照合。書誌、段落別の出典、再計算は [lithium-ion-voltage.mjs](lithium-ion-voltage.mjs)。文献の報告値と当サイトの計算を分け、原著の図版・本文・データセットは転載、再配布しない。

- 図1は [2019年の選考解説](https://www.nobelprize.org/uploads/2019/10/popular-chemistryprize2019.pdf)、[MIT 講義13](https://ocw.mit.edu/courses/10-626-electrochemical-energy-systems-spring-2014/e87e16b891cb649be6032e375c30e322_MIT10_626S14_Lec13_Lithi.pdf)、[黒鉛の図3A](https://pmc.ncbi.nlm.nih.gov/articles/PMC7500179/) の概数で同一基準の正極と負極の差。図2は [TiS₂ (1976)](https://doi.org/10.1126/science.192.4244.1126)、[LiCoO₂ (1980)](https://doi.org/10.1016/0025-5408(80)90012-4)、[選考資料 (2019)](https://www.nobelprize.org/uploads/2019/10/advanced-chemistryprize2019-2.pdf)、[吉野らの米国特許](https://patents.google.com/patent/US4668595A/en) から。1985年の炭素の種類は選考資料による。
- 図3はLi、Co、Oを6.94、58.933、15.999とし Δx F/(3.6 M) を計算。[2026年の総説](https://pmc.ncbi.nlm.nih.gov/articles/PMC13378681/) と照合。図4の205、179 mAh/gと81.9、63.5%は [4.6 Vでの比較 (2026) 抄録](https://doi.org/10.1021/acsami.6c16435)。標本数と誤差は推定しない。
- 図5、6は上記MIT資料と[正則溶液の論文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6375981/)から。基準の線形項を除き g/(RT)=x ln x+(1−x) ln(1−x)+wx(1−x)、w=0,3。298.15 K。w=3では左右対称なので左の極小を二分法で求め、右端は1から引く。共存区間では共通接線の傾き0を使い、その外は微分して −1/F 倍。てこの法則はサイト基準。理想例でありLFPの定量曲線ではない。
- 図7は [Rehmら (2025) 図1と本文](https://doi.org/10.1016/j.jpowsour.2025.236290) のLIB_HEに限定。図8は2 mVを仮定した局所の誤差伝播。2026年の[黒鉛の動作中観察](https://doi.org/10.1038/s41586-026-10862-4) と[NMCのヒステリシス比較](https://doi.org/10.1149/1945-7111/ae94f2)は別実験として扱った。

<a name="source-giant-magnetoresistance"></a>
### 1-3　[磁化の向きでなぜ抵抗が変わるのか？](https://features.bussei.jp/nobel/giant-magnetoresistance/)

2026年12月31日照合。書誌、参照箇所、図表の計算は [giant-magnetoresistance.mjs](giant-magnetoresistance.mjs)。報告値・定義に基づく独自の表と模式図を使用。論文・授賞資料の文章、図版、データセットの転載や再配布はしない。

- 図1は [Baibichら (1988) p. 2473 図2の説明と本文](https://nucssp.rmki.kfki.hu/articles/catalog/88/baibich.prl.61.2472.1988.pdf#page=2)。ゼロ磁場54、変化幅約23（µΩ cm）。銀保護膜の補正なし。−23/54 と +23/(54−23) の比較で、図のデジタイズは行わない。図2、3は[Binaschら (1989)](https://doi.org/10.1103/PhysRevB.39.4828)、[Grünberg講演 図8–9](https://www.nobelprize.org/uploads/2018/06/grunberg_lecture.pdf#page=9)、[2007年の選考資料 p. 4](https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2007-1.pdf#page=4)で照合。温度、繰り返し数、磁場方向を区別した。
- 図4、5、8は[Fert講演](https://www.nobelprize.org/uploads/2017/07/fert_lecture-1.pdf)と[総説](https://pmc.ncbi.nlm.nih.gov/articles/PMC4934330/)に基づく膜面垂直通電の仮想例。抵抗の単位はΩ。二経路 (2r+s, 2R+s)、(r+R+s, r+R+s) を各々並列合成。r=1、R=4。片方の層の選択性だけを反転すると両配置が入れ替わる。[Sutoら (2024)](https://doi.org/10.1063/5.0207980) は室温の符号を対照。
- 図6、7は[AMR](https://pmc.ncbi.nlm.nih.gov/articles/PMC6122149/) と[余弦近似](https://doi.org/10.1103/PhysRevB.60.9224)、[層間結合 Eqs. 2.9–2.13](https://pure.tue.nl/ws/portalfiles/portal/46838941/474238-1.pdf#page=19)。Jは文献の負の交換定数の絶対値。m = max(−1,min(1,H/Hₛ))、u = 1−m²。均一回転、異方性なし。角度は度からラジアンに換算。感度例は1 mA × 1 Ω × (cos 80° − cos 100°)/2。
- 2026年の[銅下地のGMR](https://doi.org/10.1063/5.0319854) と[レーザー熱処理のAMR](https://doi.org/10.1063/5.0304815) は別の指標。原著の抄録から確認できる範囲に限り記述した。

## 物質の常識を変えた発見　第2章　電子の通り道をつくる

2026年12月31日照合。日英の各段落、図表、再計算用の式から原著・受賞講演・計測資料にリンクした。原著の報告値と独自の試算を区別し、抄録で確認した数値に未報告の条件、誤差、試料数を補わない。書誌、少数の数値と物理法則を参照し、模式図・表・計算曲線を独自に作成。論文の文章・図版、授賞資料、測定データ一式は転載・再配布しない。[第2章の検算](tests/chapter-two.test.mjs)。

<a name="source-semiconductor-heterostructures"></a>
### 2-1　[半導体の接合からヘテロ構造へ](https://features.bussei.jp/nobel/semiconductor-heterostructures/)

2026年12月31日。参照箇所と式は [semiconductor-heterostructures.mjs](semiconductor-heterostructures.mjs)。[1948年の図1](https://doi.org/10.1103/PhysRev.74.230) と[1956年の授賞](https://www.nobelprize.org/prizes/physics/1956/summary/)、[2000年の選考解説](https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2000-6.pdf) を対応させた。

- 図1・7の [Asterisら (2026) 抄録、表I・IIと図8](https://doi.org/10.1063/5.0312252) から、1・3・5チャネルの300 Kのシート抵抗170、65、45 Ω/□。図7はSC8、SC9、MC4、MC6を300 Kと77 Kで比較し、両表のホール面密度と移動度から1/(enμ)を再計算。SC9の300 Kの169は抄録では170と丸められる。多層の抄録の低温値は2 Kと明記し、77 K欄に転記しない。単層と同一の電荷分布・散乱を仮定した170/5は比較用。[Kubotaら (2026)](https://doi.org/10.1063/5.0323168) のSc組成17%、障壁4 nmの散乱解析は別試料。
- 図2・3は[MIT 6.012](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/d4188477c2031371931b0ac68b034217_MIT6_012F09_exam1_formula.pdf#page=2) と[Berkeley](https://hkn.eecs.berkeley.edu/examfiles/ee130_fa12_f_sol.pdf#page=2)。300 KのSiで真性密度10¹⁰ cm⁻³、誘電率10⁻¹² F/cmの丸め値。電荷中性条件で空乏層幅を配分。理想ダイオードの指数項の傾きから1桁当たりの電圧を計算。
- 図4・5は[Kroemer講演](https://www.nobelprize.org/uploads/2018/06/kroemer-lecture.pdf) と[量子井戸の講義](https://people.eecs.berkeley.edu/~wu/2005/2005/LectureNotes/4_QuantumMechanics.pdf#page=4)。タイプIの模式図、次いで無限障壁の有効質量近似。図6は[冷水・三村 (1982) 抄録](https://doi.org/10.1016/0022-0248(82)90465-1)の移動度とゲート長2 µmの相互コンダクタンス。図8は[Dillら (2025) 式3–5](https://doi.org/10.1063/5.0248998)を弱磁場、同符号の二層に適用した仮想例。実在試料の密度を逆算しない。

### 2-2　[量子トンネル効果](https://features.bussei.jp/nobel/quantum-tunneling/)

2026年12月31日改訂。[量子トンネルの出典と図1〜9](#source-nobel)を参照。[Langら (2026) 図3](https://doi.org/10.3390/nano16100569) の著者名と接合容量を再照合。[Djordjevicら (2025)](https://doi.org/10.1038/s41467-025-56413-9) の実験から電圧・抵抗の量子標準を結ぶ節を追加。図9の電流は比較器で倍率を掛ける前の計算値。

<a name="source-cuprate-superconductivity"></a>
### 2-3　[銅酸化物の超伝導をどう確かめるか？](https://features.bussei.jp/nobel/cuprate-superconductivity/)

2026年12月31日。参照箇所と式は [cuprate-superconductivity.mjs](cuprate-superconductivity.mjs)。[1987年の授賞](https://www.nobelprize.org/prizes/physics/1987/summary/)と[講演の図1.5](https://www.nobelprize.org/uploads/2018/06/bednorz-muller-lecture.pdf#page=9)を参照。

- 図1は[Wangら (2026年12月1日) 査読済み早期公開版の抄録](https://doi.org/10.1038/s41586-026-11486-4)。転移開始40 K超とゼロ抵抗24 K。前者に特定の抵抗率基準を仮定しない。[初版のプレプリント](https://arxiv.org/abs/2606.03981v1) の下限との差を試料の変化とは解釈しない。[Luoら (2026)](https://doi.org/10.1038/s41586-026-10857-1)の単層Bi-2201とは別系統。
- 図2・3は[1986年原著の電気伝導測定](https://doi.org/10.1007/BF01303701) と[Keithley 第7版](https://chem.uiowa.edu/sites/chem.uiowa.edu/files/2024-03/LowLevelHandbook_7Ed.pdf#page=203)。反転後の電圧成分の限界nVをmAで割りµΩに換算。図4は[1987年の薄膜論文の幅の定義](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=905474)を中点30 Kの仮想曲線で説明。s = ΔT/(2 ln 9)。図5の[磁化率報告](https://doi.org/10.1209/0295-5075/3/3/021)の最高温度を別の試料の抵抗と一対一に対応させない。
- 図6は[反磁場係数](https://doi.org/10.1103/PhysRevApplied.10.014030)、図7は[平板の解、式34.42–43](https://physics.umd.edu/courses/Phys732/einstein/HomeworkSpring2010/P732HmwkSet1.pdf#page=2)。等方的な無限平板、弱い平行磁場、半厚d、侵入長λとし、x = d/λで平均遮蔽率1 − tanh(x)/x。図8は[第二種超伝導体の解説](https://www.nobelprize.org/uploads/2013/06/advanced-physicsprize2003.pdf#page=5) と[NISTの定数](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)から三角格子の面積を磁束量子と平均磁束密度で求めた。
- 図9は[Liuら (2026) 抄録・本文](https://doi.org/10.1038/s43246-025-01054-0)。BaHfO₃添加前後の臨界電流密度と磁束クリープの変化を各系列内で比較。両系列では母材、成膜法、析出物の整合性が異なる。

## 物質の常識を変えた発見　第3章　結合の仕方で機能が変わる

2026年12月31日、日英の段落、図表と原著の該当箇所を照合。各記事の実装ファイルに書誌と参照箇所を収録し、主張と図の直後から同じ資料を参照する。抄録で確認した値に本文で未確認の条件を加えず、報告値・単位換算・仮想計算を区別する。既報の数値と科学的事実を参照し、図は幾何学的な作図、独自計算または少数の報告値の比較として作成。原図、原文、論文のデータセット、財団の図版の転載・再配布はしない。[第3章の検算](tests/chapter-three.test.mjs)。

<a name="source-carbon-cages-and-sheets"></a>
### 3-1　[フラーレンとグラフェン、同じ炭素で何が違う？](https://features.bussei.jp/nobel/carbon-cages-and-sheets/)

2026年12月31日確認。計算と出典は [carbon-cages-and-sheets.mjs](carbon-cages-and-sheets.mjs)。

- 図1・4は[Krotoら（1985）](https://doi.org/10.1038/318162a0)と[Curl講演 図1、5](https://www.nobelprize.org/uploads/2018/06/curl-lecture.pdf)から。正二十面体の有向辺を1対2に内分して頂点60個を作り、辺90本を投影。三価、球面、五角形と六角形のみの条件でオイラーの公式を適用。図2・3は[飛行時間の式](https://www.cif.iastate.edu/files/inline-files/QTOF%20Manual.pdf#page=6)と[CIAAW](https://www.ciaaw.org/carbon.htm)。時間比は公称質量の比と電荷数から、同位体は¹³Cの確率0.0107の二項分布から求めた。実測ピークの復元ではない。
- 図5は[Taylorら（1990）図3](https://doi.org/10.1039/C39900001423)と[Hedbergら（1991）抄録](https://doi.org/10.1126/science.254.5030.410)。気体電子回折の熱平均距離を保持。[Zhouら（2026）](https://doi.org/10.1038/s41467-026-78886-y)の扁平なC₇₂と[Houら（2022）図3・4](https://doi.org/10.1038/s41586-022-04771-5)の擬六方晶単層C₆₀を区別。
- 図6〜8は[2004年の薄片](https://doi.org/10.1126/science.1102896)、[2005年の単層](https://doi.org/10.1038/nature04233)、[独立の観測](https://doi.org/10.1038/nature04235)、[ランダウ準位の式](https://doi.org/10.1038/ncomms2767)と[NIST定数](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)。比誘電率3.9、速度10⁶ m/s、nは計算時にcm⁻²からm⁻²に変換。図8は縦抵抗ゼロ。[Mayorovら（2026）](https://doi.org/10.1038/s41467-026-68695-8)の二枚のグラフェンの試料に単層の系列を直接当てはめない。

<a name="source-conducting-polymers"></a>
### 3-2　[高分子に電流を流すには何を変えるか？](https://features.bussei.jp/nobel/conducting-polymers/)

2026年12月31日確認。計算と出典は [conducting-polymers.mjs](conducting-polymers.mjs)。

- 図1・7・8は[Rathiら（2026）作製法、図8・9の説明](https://doi.org/10.1038/s41598-025-22821-6)。P0は未処理、処理液20、40、60 mM、浸漬2分。各条件3試料。室温値のみで倍率と常用対数を求めた。図7は全厚12 µmと仮定し1/(σd)を計算。図8はS/cmを100倍、µV/Kを10⁻⁶倍してS²σを計算し、µW/(m K²)に変換。P40の本文値46.67、164.9から126.905、著者報告127.4。差の原因を推定せず、抄録の164と本文の164.9を区別した。
- 図2〜5は[白川ら（1977）](https://doi.org/10.1039/C39770000578)、[白川講演 図1](https://www.nobelprize.org/uploads/2018/06/shirakawa-lecture.pdf)、[選考解説](https://www.nobelprize.org/uploads/2018/06/advanced-chemistryprize2000.pdf)、[SSH模型 第1章](https://arxiv.org/abs/1509.02295)。移動積分の平均を固定し、二原子単位胞で正負の二本のうち上側を描いた。図5は密度と移動度の仮定例。図6は[NIST 式3](https://www.nist.gov/pml/nanoscale-device-characterization-division/popular-links/hall-effect/hall-effect)を二分法で解いた独立の測定例。
- 図9は[Zhangら（2025）図4、補足図32](https://doi.org/10.1038/s41586-024-08387-9)の面直方向。微小素子と導電性AFMの値を別掲。[Ghasemiら（2026）](https://doi.org/10.1038/s41467-026-68890-7)はLi-TFSI添加膜の低温電子顕微鏡像の湿度条件と散乱測定の条件を区別した。

<a name="source-mof-adsorption"></a>
### 3-3　[金属有機構造体の吸着性能をどう測るか？](https://features.bussei.jp/nobel/mof-adsorption/)

2026年12月31日確認。計算と出典は [mof-adsorption.mjs](mof-adsorption.mjs)。

- 図1・7は[Kongら（2026）図2・4・5と本文](https://doi.org/10.1038/s41563-026-02621-7)。図1は298 K、5〜65 bar、標準状態273.15 K、101.325 kPa、結晶体積当たり。図7は250 mLタンク、5サイクルの比較に記載された値を結晶・充填体積の別に表示。HKUST-1の文献値190とタンク試験の139を混同しない。図2は[1989年](https://doi.org/10.1021/ja00197a079)、[1997年](https://doi.org/10.1002/anie.199717251)、[1999年](https://doi.org/10.1038/46248)の原著と[2025年選考資料](https://www.nobelprize.org/uploads/2025/10/advanced-chemistryprize2025.pdf)。
- 図3は[IUPAC（2015）](https://doi.org/10.1515/pac-2014-1117)のBET式からC＝40、単分子層容量1で計算した模擬例。[61研究室の比較](https://doi.org/10.1002/adma.202201502)と区別。図4は[測定ガイド](https://pmc.ncbi.nlm.nih.gov/articles/PMC13352271/)と[高圧の注意点](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=960338)に基づき、モル密度（mmol/cm³）と細孔容積（cm³/g）の積を求めた。
- 図5・6は[Vashishthaらの式1〜3](https://doi.org/10.1021/cbe.4c00127)の独立サイト模型。下限圧5 bar、上限圧35、65、100 bar。親和性は圧力積の平方根の逆数で最適化。図8は[等量吸着熱の式2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8433756/)を一定熱で積分し、303 Kに対する圧力比を計算。図9は[Hanikelら（2019）図1b](https://doi.org/10.1021/acscentsci.9b00745)の30 ℃の薄層試験。吸着、85 ℃での再生、室内とモハーベ砂漠の集水量を区別した。

## 物質の常識を変えた発見　第4章　構造をどう証明するか

2026年12月31日確認。日英で同じ数値と関数を使う。[第4章のテスト](tests/chapter-four.test.mjs)で再計算と出典表示を検査する。出版社やノーベル財団の図版、顕微鏡写真、プレスリリースの文章は転載していない。測定条件と比較に必要な数値を出典付きで示し、説明、模式図、計算曲線と共有画像は独自に作成した。リンク先の図版の再利用には各権利者の条件を確認すること。誤差が記載されていない代表値には誤差棒を補っていない。

<a name="source-crystals-and-quasicrystals"></a>
### 4-1　[結晶には必ず繰り返しがあるのか？](https://features.bussei.jp/nobel/crystals-and-quasicrystals/)

2026年12月31日確認。[計算と文献](crystals-and-quasicrystals.mjs)。

- 図1・4は[Shechtmanらの図1・2と双晶の検討](https://doi.org/10.1103/PhysRevLett.53.1951)をもとにした幾何学。五方向の反対側に点を加えた模式図で、電子回折強度の再現ではない。図2は[ブラッグの条件](https://dictionary.iucr.org/Bragg%27s_law)に波長0.150 nm、一次を代入した散乱角。図3は三次元回転行列のトレース。
- 図5・6は[Wolnyらのフィボナッチ列](https://doi.org/10.1107/S160057671601637X)と[構造因子](https://dictionary.iucr.org/Structure_factor)の計算例。L→LS、S→Lで伸ばした列の先頭N−1区間を使用。短い間隔を1、長い間隔を黄金比とした。点数Nは34と89で、それぞれ両端を合わせた等間隔列を対照とした。qS/(2π)は0〜2を1600等分し、複素振幅の絶対値の二乗をN²で割った。六指数の実例は[Takakuraらの2025年の解析](https://doi.org/10.1107/S2052252525004130)。[菊池図形についての議論](https://doi.org/10.1038/s43247-024-01941-3)は近似結晶の類似例として扱った。
- 図7は[田村らのAu–In–Euの中性子回折と磁化率](https://doi.org/10.1038/s41567-025-02858-0)による転移温度。図8は[同グループの五元合金の図4と本文](https://doi.org/10.1021/jacs.6c03748)から、磁化率で見た転移と50〜300 Kのフィット結果を別系列にした。図4の組成順はGd、Tb、Dy。ワイス温度は図では中心値のみ。原論文は26.67(5)、13.18(4)、7.84(4) Kと報告。

<a name="source-imaging-atoms"></a>
### 4-2　[顕微鏡の明るい点は原子なのか？](https://features.bussei.jp/nobel/imaging-atoms/)

2026年12月31日確認。[計算と文献](imaging-atoms.mjs)。

- 図1は[Raghavanらの図2a〜e](https://doi.org/10.1038/s41467-026-68323-5)。Defect 1の二枚でバイアスも電流も異なる。図2・3は[電子波長](https://www.jeol.com/words/emterms/20121023.071258.php)と[位相コントラスト伝達関数](https://www.jeol.com/words/emterms/20121023.002700.php)を使用。200 kVで2.507934 pm。弱位相物体、球面収差ゼロ、正弦の引数を正の焦点ずれで正とした。空間周波数5 nm⁻¹で最初の正の零点は約15.95 nm。
- 図4は[投影の関係](https://www.int.kit.edu/1731.php)からの作図。図5は[Kimらの拡張データ図9](https://doi.org/10.1038/s41565-026-02316-9)の非晶質炭素のシミュレーション。三方向の二乗平均平方根偏差4、5、9 pmの二乗和の平方根は約11 pm。二層グラフェンの実験の位置決定精度12 pmと区別した。[測定条件](https://shanghaitech.edu.cn/2026/1113/c1006a1129833/page.htm)は70 keV、13方位。
- 図6・7は[STMの近似](https://doi.org/10.1103/PhysRevB.31.805)と[CODATA 2022推奨値](https://doi.org/10.1103/RevModPhys.97.025002)による計算。障壁を3、4、5 eVと仮定した電流比と4 eVでの探針変位。図8は測定条件を変えて構造を検証するための実験案。

<a name="source-quantum-dot-colour"></a>
### 4-3　[量子ドットはなぜ粒径によって色が変わるのか？](https://features.bussei.jp/nobel/quantum-dot-colour/)

2026年12月31日確認。[計算と文献](quantum-dot-colour.mjs)。

- 図1・5・6は[Tiwariらの表1](https://doi.org/10.3390/nano16140895)のウルツ鉱型CdSe四試料。閃亜鉛鉱型の表2は混ぜていない。TEMと質量分析・NMR由来の直径は表の±も保持し、同種の誤差とはみなしていない。2.04 eVの行にあるピーク位置268,528 Daと本文中の平均質量248 kDaは別に記載し、粒径は原表から採った。エネルギーと波長の換算にhc＝1,239.841984 eV nmを用いた。図2は[受賞の科学的背景](https://www.nobelprize.org/uploads/2023/10/advanced-chemistryprize2023-2.pdf)と原著に基づく。
- 図3〜5は[Brusの理論](https://doi.org/10.1063/1.447218)と[球形の近似式](https://doi.org/10.1002/advs.201901345)に[有効質量とギャップ](https://doi.org/10.1021/acs.jpcc.8b12228)、[比誘電率](https://doi.org/10.1039/D4NA00795F)を代入した。直径の半分を半径に使う。図6・7の経験式は[Yuらの図2に対応する多項式](https://doi.org/10.1021/cm034081k)。表1の吸収エネルギーを波長に換算し、丸める前に代入した。発光波長や異なる材料には適用しない。
- 図8は[発光寿命と量子収率](https://doi.org/10.1038/s41467-025-60848-5)の関係を使った二経路の仮想例。図9は[Baiらの2026年の報告](https://doi.org/10.1038/s41566-026-02041-8)の基板側発光素子。高輝度での効率維持率と時間経過による劣化を区別した。

<a id="source-ai-discovery-introduction"></a>

## 第5回　序章　新しい結晶構造と、新しい材料は同じか

| 箇所 | 再現方法と制約 |
|---|---|
| 図1・(1) | 金属サイトの総数を分母にする。三つの単位胞にTa 2個とCr 4個、比は1/3。上段は任意の規則配列。下段の記号は平均占有率であり、一個の原子を分割したものではない。 |
| 図2・(2) | 4 × 8,192＝32,768。75、4、1は段階の違う件数。単純な確率に換算しない。TaCrO₄とCrO₂の原子数を6対3で重み付けする。0 Kの閉じた系での下限を使い、0.02 eV/atomは仮定とした。 |
| 図3・(3) | 中性原子、散乱角ゼロの近似で24＋49x。x＝1/3なら40.33、0.43なら45.07。再解析0.43(2)の2は0.02で、0.50との差0.07にモデル選択の不確かさは含まれない。Cr₂O₃の約10％は質量分率。 |
| 図4・(4) | 等方・線形弾性。BとYの単位はGPa、νは無次元。158 × 3 × (1−2 × 0.30)＝189.6。Yを固定してνを0.25、0.30、0.33、0.35とするとBは126.4、158.0、185.9、210.7 GPa。平均と最大の目標差は21％と15.5％。 |
| 最終節 | 2026年の原著は1,024件を分母とし、2 eVを狙った計算上の成功率の差をポイントで示す。12月の後続モデルはプレプリント。 |

確認日は2026年12月31日。原典の数値・事実と自作の説明図を使用し、原図や論文本文は転載していない。版・年が明示されないウェブ資料はこの日に確認した内容を対象とする。同じ研究の資料は独立の根拠として重ねて数えない。

| 番号 | 資料と確認箇所 | 解釈と制約 |
|---|---|---|
| 1 | [C. Zeni et al. · A generative model for inorganic materials design · Nature 639 (2025), 624–632, Experimental validation, Fig. 6, Supplementary D.10](https://www.nature.com/articles/s41586-025-08628-5) | 生成数・合成判定は原著者の報告。圧子による測定からの換算を静水圧での実測と区別。 |
| 2 | [M. Juelsholt · Continued challenges in high-throughput materials predictions: MatterGen predicts compounds from the training dataset · Mater. Horiz. 13 (2026), 5672–5679, Figs. 1–3, Table 1](https://doi.org/10.1039/D6MH00268D) | 初報と同じ回折データの再解析。独立の追加試料はない。Ta 比と相の同一性を区別。 |
| 3 | [P. Massard, J. C. Bernier & A. Michel · Effet Jahn-Teller dans le système Ta₂CrO₆–TaCrO₄ · J. Solid State Chem. 4 (1972), 269–274, abstract](https://www.sciencedirect.com/science/article/abs/pii/0022459672901168) | 既知相の独立記録。TaCrO₄端でルチル型となる。組成の異なる再解析試料の単相域には外挿しない。 |
| 4 | [Materials Project · Phase Diagrams (PDs), 0 K convex hull, Fig. 2](https://docs.materialsproject.org/methodology/materials-methodology/thermodynamic-stability/phase-diagrams-pds) | 閉じた系で競合相の組み合わせを比較。0.02 eV は仮定。 |
| 5 | [C. J. Bartel · Review of computational approaches to predict the thermodynamic stability of inorganic solids · J. Mater. Sci. (2022), PDF p. 7](https://bartel.cems.umn.edu/sites/bartel.cems.umn.edu/files/2022-07/bartel.bartel_2022-j.mater_.sci_.pdf#page=7) | 有限温度ではエントロピーの寄与も必要。実試料の規則化温度は求めない。 |
| 6 | [Microsoft Technology Licensing · US 2025/0156692 A1 (2025), Conditional generative model for generating inorganic material candidates, §2.3 and discussion of energy above hull](https://patents.google.com/patent/US20250156692A1/en) | 公開特許出願。モデルの条件設定と安定性の解釈に限って使用。独立検証として数えない。 |
| 7 | [IUCr · Online Dictionary of Crystallography, Structure factor, definition and discussion](https://dictionary.iucr.org/Structure_factor) | 構造因子は各席の散乱波の和。模式図は結晶構造の投影ではない。 |
| 8 | [L. B. McCusker et al. · Rietveld refinement guidelines · J. Appl. Cryst. 32 (1999), 36–50, occupancy and thermal parameters](https://journals.iucr.org/j/issues/1999/01/00/gl0561/) | 占有率と変位、尺度の相関。個別の相分率には再解析を用いる。 |
| 9 | [R. Dinnebier & P. Scardi · X-ray powder diffraction in education. Part II. Intensity of a powder pattern · J. Appl. Cryst. (2023), §2](https://journals.iucr.org/j/issues/2023/03/00/dv5004/) | 散乱角ゼロでの中性原子近似。有限角での実測強度に換算しない。 |
| 10 | [R. Lakes · What is Poisson’s ratio? University of Wisconsin–Madison, p. 2, relation to elastic moduli in isotropic solids](https://silver.neep.wisc.edu/~lakes/PoissonIntro2.html) | 等方・線形弾性での関係を B について解く。原資料は記号 K、番号なし。 |
| 11 | [I. Okuda et al. · Inverse materials design via joint generation of crystal structures and local electronic descriptors · npj Comput. Mater. 12, 332 (2026), Fig. 2c, Table 1](https://www.nature.com/articles/s41524-026-02322-4) | 2 eV、1024件、前後0.5 eV、原子ごとの状態密度を併用するモデルの差。合成率とは異なる。 |
| 12 | [D. Zügner et al. · MatterGen2: Inverse design of inorganic materials with up to 100 atoms · arXiv:2612.17224 (10 Dec 2026), abstract, preprint](https://arxiv.org/abs/2612.17224) | 査読前。既知構造の合金を数えすぎないための基準の変更に限定。 |

**表紙**　[A-Labの試料回収・評価用ロボットアーム（図c）](https://commons.wikimedia.org/wiki/File:Robotic_installations_for_sample_transfer_in_the_A-Lab_%28inorganic_chemistry_autonomous_laboratory%29.webp)、N. J. Szymanski et al.（2023）、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。既存の予告用画像を部分表示。A-Labの装置写真を研究設備の例として使い、MatterGenの実験装置とは区別した。

<a id="source-industry-introduction"></a>

## 第6回　序章　試作で得た性能を、量産でどうそろえるのか

| 箇所 | 再現方法と制約 |
|---|---|
| 図1・(1) | 電極5枚、対向間隙4か所。並列で各層は同電圧。F/m × m² ÷ m＝F。実測の小信号容量には直流重畳、周波数、温度が効く。 |
| 図2・(2) | 厚さdはµmで入力。基準1.00 µm、電圧1.00 V。1層だけ変えると全体容量の比は(99＋1/d)/100、電場の比は1/d。d＝0.50、0.75、0.80、1.00で増加率は各々1.000、0.333、0.250、0％と100、33.3、25.0、0％。 |
| 図3 | 原著表1の18個の平均値。電場10 V/µmを固定し厚さに応じて8、13、18、23、40、80 V。6.7÷2.3＝2.91、144÷138＝1.043、198÷138≒1.435。各条件20個。電極数が異なるため膜厚だけに因果を帰さない。 |
| 図4・(3) | 原報図5とその本文の平均と±幅に基づき再作図。丸め後の平均差は1、18、12 Np/m。1.5 mmの往復を仮定して exp(−18 × 0.003)＝0.94743。論文の測定系の校正式を直接適用した値とは区別した。 |
| 図5・(4) | 試験時間固定、独立・同率。全数合格は0.99のn乗、片側95％上限は1−(0.05)^(1/n)。100、300、1,500、3,000個で上限は約2.951、0.994、0.200、0.100％。同じシート内の相関が強い場合には適用しない。 |

確認日は2026年12月31日。原典の数値・事実と自作の説明図を使用し、原図や論文本文は転載していない。版・年が明示されないウェブ資料はこの日に確認した内容を対象とする。同じ研究の資料は独立の根拠として重ねて数えない。

| 番号 | 資料と確認箇所 | 解釈と制約 |
|---|---|---|
| 1 | [Murata · Integrated Package Solution (iPaS), laser vias and flat copper electrodes](https://corporate.murata.com/ja-jp/technology/technology-applications/integrated-package-solution) | レーザービアを用いる構造の一例。太陽誘電の個別製品の接合方法は特定しない。 |
| 2 | [Taiyo Yuden · Embedded 1005 MLCC, 22 µF, for AI servers (4 Sep 2025), product announcement and notes 1–2](https://www.yuden.co.jp/jp/news/category/ai100522f.html) | 公称寸法・容量、玉村工場での量産開始と用途。市販品の内部寸法は推定しない。 |
| 3 | [Murata · コンデンサの基礎 第3回　チップ積層セラミックコンデンサができるまで (2011, updated 20 Aug 2026), Fig. 1 and manufacturing steps](https://article.murata.com/ja-jp/article/basics-of-capacitors-3) | 電極の並列接続と工程。断面は独自に単純化。 |
| 4 | [H. N. Jones et al. · Detection of Degraded Formulated BaTiO₃ Induced by Oxygen Vacancy Migration Using Ultrasonic Attenuation · Adv. Sci. 13 (2026), e77083, Figs. 1, 4–6, §§5.1–5.3, original Eq. 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13474181/) | 定格100 V・560 nF、処理前後の減衰係数。図では論文本文で丸めた端点の差を使用。振幅比は別途の理想計算。 |
| 5 | [Murata Manufacturing · JP 2021-150300 A (2021), 積層セラミックコンデンサ, 課題と解決手段](https://patents.google.com/patent/JP2021150300A/ja) | 側面と中央での元素分析を区別した公報。量産品への適用は主張しない。 |
| 6 | [Murata · Ceramic capacitor FAQ, DC bias characteristics, Q 0005, BaTiO₃ polarisation](https://www.murata.com/ja-jp/support/faqs/capacitor/ceramiccapacitor/char/0005) | 直流重畳で変化する小信号の容量。温度補償型まで一般化しない。 |
| 7 | [M. Wu et al. · Reliability improvement in BaTiO₃-based multilayer ceramic capacitors by incorporating alloying of nickel internal electrodes · Int. J. Appl. Ceram. Technol. 23 (2026), e70092, Table 1, Fig. 1, online 2025](https://doi.org/10.1111/ijac.70092) | 140 ℃・10 V/µm、1 mA で故障、各20個。別の実験品。電極数も変化し、使用時の寿命には換算できない。 |
| 8 | [Murata · 積層セラミックコンデンサに関する今後の生産能力拡大について (30 Oct 2026), production sites](https://corporate.murata.com/ja-jp/newsroom/news/company/general/2026/1030c) | 事業計画。達成済みの能力や市場占有率としては使わない。 |
| 9 | [NIST/SEMATECH · e-Handbook of Statistical Methods, Ch. 6, Process or Product Monitoring and Control, PDF p. 80, assumptions of the binomial model](https://www.itl.nist.gov/div898/handbook/toolaids/pff/pmc.pdf#page=80) | 独立・同率の二項モデル。故障数ゼロの確率を反転。実績不良率ではない。 |
| 10 | [Nippon Steel · ハイブリッド／電気自動車駆動モータ用電磁鋼板の最近の動向 · 新日鉄技報 393 (2012), Fig. 6](https://www.nipponsteel.com/tech/report/nsc/pdf/393-18.pdf#page=3) | 50H290、直径22 mm の打ち抜き例。磁区の変化の幅を一般則としない。 |
| 11 | [SUMCO · シリコンウェーハの製造方法, polishing and inspection](https://www.sumcosi.com/products/process/) | 研磨・洗浄・平坦度とパーティクルの検査。具体的な量産規格は推測しない。 |
| 12 | [Toray · Carbon Fiber Prepreg for Aircraft Primary Structure, p. 22, thermoplastic particles at ply interfaces](https://www.toray.com/ir/pdf/lib/lib_a067.pdf#page=22) | 航空機向けプリプレグの例。繊維単体と層間の性能を分ける。 |

**表紙**　[川崎市扇島のJFEスチール製鉄所](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)、Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。既存の予告用画像を部分表示。製鉄所は特集全体の表紙。コンデンサの製造拠点とは区別した。

## 第5回・第6回　第1章の各論

確認日 2026年12月31日。各記事の番号は本文の初出順。論文・技報・特許は書誌と参照箇所を示し、数値の一部を読み取って再計算した。模式図、表、棒グラフと操作図は独自に作成した。原図やデータベースは転載していない。公開抄録だけを参照した資料は抄録で確認できる範囲に限った。原資料の利用条件は各リンク先による。未査読稿の結果は暫定的なものとして扱う。操作図の実装は [chapter-models.mjs](chapter-models.mjs) にある。

### 第5回　何を学習したのか

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:Robotic_installations_for_sample_transfer_in_the_A-Lab_%28inorganic_chemistry_autonomous_laboratory%29.webp)を使用。N. J. Szymanski et al.（2023）、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [実測値と計算値を一緒に学習してよいか](https://features.bussei.jp/ai-discovery/fidelity/)

Siの光吸収と基本ギャップ、固有値差を区別。図1はフォノン吸収。図2は表IVで実験値からPBEを引く。温度式は 1.17 − 0.000473 T²/(T + 636)。図3は実験を一件に固定し (1.17 + 0.72 n)/(1 + n) eV。n = 0、1、9、12 で 1.170、0.945、0.765、0.755。図4は同じ目的変数を単独で学んだ場合からの平均絶対誤差の減少率。31/73 は実験窓内の回収率。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Y. Mo et al. · Assessment of the Tao–Mo nonempirical semilocal density functional in applications to solids and surfaces (2017), Table IV, compilation of 30 semiconductors](https://www.osti.gov/servlets/purl/1535827#page=12) | §1、§3、§4、図02、§5、図03 |
| 2 | [P. C. Carvalho et al. · A data-driven approach for systematic correction of electronic bandgaps (2026), Fig. 2, application window and Supplementary S1, S7, preprint](https://arxiv.org/pdf/2611.10889) | §1、§7 |
| 3 | [Ioffe Institute · NSM Archive, Si, Band structure and carrier concentration, Basic parameters and temperature dependence](https://www.ioffe.ru/SVA/NSM/Semicond/Si/bandstr.html) | §1、§2、図01、§3、§4、§7 |
| 4 | [J. Noffsinger et al. · Phonon-assisted optical absorption in silicon from first principles (2012), Figs. 1–3](https://arxiv.org/abs/1202.3454) | §2、図01、§3 |
| 5 | [J. P. Perdew et al. · Understanding Band Gaps of Solids in Generalized Kohn–Sham Theory (2017), fundamental and orbital gaps](https://arxiv.org/abs/1608.06715) | §2、§4、§5 |
| 6 | [M. Großmann et al. · Many-body perturbation theory vs. density functional theory (2025), Table 1, DOI 10.1038/s41524-025-01855-4](https://arxiv.org/abs/2508.05247) | §2、§6 |
| 7 | [C. Chen et al. · Learning properties of ordered and disordered materials from multi-fidelity data, Nature Computational Science 1 (2021), Figs. 1–2, supplementary dataset 1, DOI 10.1038/s43588-020-00002-x](https://arxiv.org/pdf/2005.04338) | §5、§6、図04、§7 |
| 8 | [H. Wang et al. · Benchmarking bandgap prediction in semiconductors under experimental and realistic evaluation settings (2026), Fig. 2 and Supplementary Tables 11–12, preprint](https://arxiv.org/pdf/2604.25568) | §6、§7 |

#### [合成に失敗した記録が抜けると何が変わるか](https://features.bussei.jp/ai-discovery/negative-results/)

BaTiO₃の異相と原料選択、記録が残る確率を区別。図1はBa・Ti各3個と酸素9個の保存。図2は実験1、4、6。図3は仮想100件中の合格40件を固定し40/(40+n)。不合格を0、6、60件残すと100、87.0、40％。18,869/80,806は文献抽出行の割合。図4はvan Tilborgらの表6の全体列から72、68、56％。本文中の差0.137からの逆算値とは混ぜない。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [M. J. McDermott et al. · Assessing Thermodynamic Selectivity of Solid-State Reactions for the Predictive Synthesis of Inorganic Materials, ACS Central Science 9 (2023) 1957–1975, Table 4 and Figs. 5–7](https://doi.org/10.1021/acscentsci.3c01051) | §1、§2、図01、図02、§6 |
| 2 | [Formation of BaTiO₃ from BaCO₃ and TiO₂ in Air and in CO₂, Journal of the American Ceramic Society (1959), abstract](https://ceramics.onlinelibrary.wiley.com/doi/abs/10.1111/j.1151-2916.1959.tb15455.x) | §2、§3 |
| 3 | [V. Karan et al. · Ion correlations explain kinetic selectivity in diffusion-limited solid state synthesis reactions, Nature Materials (2026), Ba–Ti–O, DOI 10.1038/s41563-026-02596-5](https://arxiv.org/abs/2501.08560) | §2、§3、§6 |
| 4 | [Lee et al. · Text-mined dataset of solid-state syntheses with impurity phases using Large Language Model, Scientific Data (2025), Abstract, Methods, DOI 10.1038/s41597-025-06222-y](https://pmc.ncbi.nlm.nih.gov/articles/PMC12717135/) | §4、図03 |
| 5 | [P. Raccuglia et al. · Machine-learning-assisted materials discovery using failed experiments, Nature 533 (2016), 73–76](https://www.nature.com/articles/nature17439) | §4、図03、§6 |
| 6 | [L. N. Walters et al. · The Precursor Genome (2026), abstract, data records and quality scale, preprint](https://arxiv.org/abs/2607.09903) | §4、§6 |
| 7 | [L. León-Reina et al. · Accuracy in Rietveld quantitative phase analysis, Journal of Applied Crystallography (2016), Figs. 3–4](https://journals.iucr.org/j/issues/2016/03/00/kc5030/) | §5 |
| 8 | [NIST/SEMATECH e-Handbook, 1.3.6.6.19, Poisson Distribution](https://itl.nist.gov/div898/handbook/eda/section3/eda366j.htm) | §5 |
| 9 | [D. van Tilborg et al. · What Do LLMs Use to Judge Synthesis Recipes? (2026), Tables 1, 5–6 and Fig. 2, preprint](https://arxiv.org/abs/2611.22623) | §6、図04 |

#### [似た結晶を学習用と評価用に分けると何が起きるか](https://features.bussei.jp/ai-discovery/crystal-split/)

SiCの積層とデータ分割、組成だけに縮約した予測の下限。図1は3C、4H、6Hを一周期描き、ギャップは300 K。二つの値だけを同じ重みで使う下限は (3.23 − 2.36)/2。図2は1 − 0.2^(n−1)、n = 1、3、5、8で0、96、99.84、99.99872％。図3の新版は7,800 − 2,261 = 5,539件。図4は評価設計の提案。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Ioffe Institute · NSM Archive, SiC, Basic parameters, 300 K gaps for 3C, 4H and 6H](https://www.ioffe.ru/SVA/NSM/Semicond/SiC/bandstr.html) | §1、図01、§3、§6 |
| 2 | [M. M. Martirossyan et al. · All that structure matches does not glitter, NeurIPS (2025), Sec. 3.1 and Fig. 2](https://arxiv.org/abs/2509.12178) | §1、§4 |
| 3 | [J. Riebesell et al. · Matbench Discovery, Nature Machine Intelligence (2025), Note S1.1, DOI 10.1038/s42256-025-01055-1](https://arxiv.org/abs/2308.14920) | §1、§4、§5、図04 |
| 4 | [Q. Li et al. · MD-HIT, npj Computational Materials (2024), redundancy control, DOI 10.1038/s41524-024-01426-z](https://arxiv.org/abs/2307.04351) | §1、§4、図02、§6 |
| 5 | [S. S. Omee et al. · Structure-based out-of-distribution materials property prediction, npj Computational Materials (2024), Sec. 2, DOI 10.1038/s41524-024-01316-4](https://arxiv.org/abs/2401.08032) | §1、§3、§4、§5、§6、図04 |
| 6 | [Y. Matsushita and A. Oshiyama · Interstitial channels that control band gaps and effective masses in tetrahedrally bonded semiconductors (2014), Figs. 1–3](https://arxiv.org/abs/1404.3588) | §2、図01、§3、§6 |
| 7 | [Y. Matsushita and A. Oshiyama · Comprehensive study on band-gap variations in sp³-bonded semiconductors (2017), Sec. III and Figs. 1–3](https://arxiv.org/abs/1701.00235) | §2、図01、§3 |
| 8 | [K. Li et al. · A critical examination of robustness and generalizability of machine learning prediction of materials properties, arXiv:2210.13597v1 (2022), Tables I–II and Fig. 1, journal DOI 10.1038/s41524-023-01012-9](https://arxiv.org/pdf/2210.13597) | §5、図03 |
| 9 | [E. Xiao and T. Tadano · Materials Representations Reveal Which Training Data Support Chemical Extrapolation, arXiv:2611.23837v2 (29 Dec 2026), OQMD, preprint](https://arxiv.org/abs/2611.23837) | §6 |

### 第6回　鉄鋼と自動車

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)を使用。Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [自動車用鋼板の強さと成形性をどう両立するか](https://features.bussei.jp/industry/formability/)

自動車鋼板の一様な伸びと穴縁の損傷を別に評価。図1は初期径10 mm、目標10、13、16 mmで必要な穴広げ率0、30、60％。割れの径は10 × (1 + λ/100) mm。図2はTojiら表2の400 ℃保持条件。300 ℃停止で1 − exp(−0.011 × 85) ≈ 0.61。図3は引張破断近傍の模式図。図4はJFEの別鋼種の代表値。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Y. Toji et al. · Effect of Microstructure on Mechanical Properties of Quenching & Partitioning Steel, ISIJ International 63 (2023) 758–765, Tables 1–2, Figs. 8–12, Eqs. 1 and 3](https://www.jstage.jst.go.jp/article/isijinternational/63/4/63_ISIJINT-2022-508/_html/-char/en) | §1、§2、図01、§4、図02、§5、図03、§7 |
| 2 | [Nippon Steel Technical Report 135 (March 2026), report 04, hot-rolled steel sheets and suspension components](https://www.nipponsteel.com/en/tech/report/pdf/135-04s.pdf#page=5) | §1 |
| 3 | [WorldAutoSteel · AHSS Application Guidelines, Hole Expansion Testing, Figs. 1–4](https://ahssinsights.org/forming/testing-characterization-forming/hole-expansion-testing/) | §1、§2、§6、§7 |
| 4 | [WorldAutoSteel · AHSS Application Guidelines, Engineering Stress-Strain vs. True Stress-Strain](https://ahssinsights.org/forming/formability/engineering-stress-strain-true-stress-strain/) | §2、§3 |
| 5 | [JFEスチール · JEFORMA 高成形性高強度鋼板シリーズ、冷延鋼板の代表値、図2](https://www.jfe-steel.co.jp/products/usuita/catalog/b1j-014.pdf) | §2、§6、図04 |
| 6 | [WorldAutoSteel · AHSS Application Guidelines, Global vs Local Formability](https://ahssinsights.org/forming/formability/global-vs-local-formability/) | §2、§3、§6 |
| 7 | [Effects of Microstructure on Stretch-flange-formability of 980 MPa Grade Cold-rolled Ultra High Strength Steel Sheets, ISIJ International 44 (2004) 603, DOI 10.2355/isijinternational.44.603](https://www.jstage.jst.go.jp/article/isijinternational1989/44/3/44_3_603/_article/-char/ja/) | §2、§5、§7 |
| 8 | [日本製鉄技報 425（2025）車体軽量化に貢献する自動車用高強度鋼板の開発、冷延・めっき鋼板](https://www.nipponsteel.com/common/secure/tech/report/pdf/425-04.pdf#page=4) | §4、§7 |
| 9 | [Mechanical and Metallurgical Characterization of Advance High Strength Steel Q&P1180 Produced by Two Different Suppliers, Metals 15 (2025) 301, Table 2 and Fig. 7](https://www.mdpi.com/2075-4701/15/3/301) | §4、§6 |

#### [電磁鋼板の結晶方位はモーターの鉄損にどう響くか](https://features.bussei.jp/industry/electrical-steel/)

単結晶の磁気異方性と多結晶板の散逸、固定子への加工の影響を区別。図1は一体打抜きの歯の方位。図2は sin²(2θ)/4 で 0、45、90° の順に0、0.25、0。図3はWO 2024/210210 A1請求項1と実施例。斜め二方向の上限は1.0 T、400 Hzの平均。圧縮比較は1.0 T、50 Hz。図4は打抜き・締結を分ける検証案。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [WO 2024/210210 A1 · 無方向性電磁鋼板、コア、及び回転電機、請求項1・実施例の磁気測定](https://patents.google.com/patent/WO2024210210A1/ja) | §1、図01、§2、§5、図03、§6 |
| 2 | [Examination of magnetic properties of nonoriented electrical steels using ring-type specimens, Journal of Magnetism and Magnetic Materials (2022), Fig. 2](https://www.sciencedirect.com/science/article/abs/pii/S0304885322004012) | 図01、§1、§2、§3 |
| 3 | [瀬々・戸高・榎園 · ベクトル磁気特性の応力依存性を考慮した解析の基礎的検討（2011）、図2–3](https://www.jstage.jst.go.jp/article/jceeek/2011/0/2011_348/_pdf/-char/en#page=1) | §1、§6、図04 |
| 4 | [梶原ほか · ベクトル磁気特性制御材の開発、日本AEM学会誌 23 (2015)、式1](https://www.jstage.jst.go.jp/article/jsaem/23/1/23_2/_pdf#page=1) | §1、§3、§4、§6 |
| 5 | [無方向性電磁鋼板の最近の開発動向 · 鉄と鋼 106 (2020)、集合組織と応力依存性](https://www.jstage.jst.go.jp/article/tetsutohagane/106/10/106_TETSU-2020-005/_html/-char/en) | §2、図02、§3、§4、§6 |
| 6 | [E. Y. Tsymbal · Physics 927, University of Nebraska–Lincoln, Section 16, Magnetic anisotropy in cubic crystals](https://unlcms.unl.edu/cas/physics/tsymbal/teaching/SSP-927/Section%2016_Magnetic_Properties_2.pdf#page=16) | §2、図02、§3、§4 |
| 7 | [Material Design for Low-Loss Non-Oriented Electrical Steel for Energy Efficient Drives, Materials 14 (2021) 6588, Figs. 7 and 13](https://www.mdpi.com/1996-1944/14/21/6588) | §3、§6、図04 |
| 8 | [Minimizing losses in electrical steel via process optimization using 3MA micromagnetic nondestructive testing, ICBM (2026), Figs. 2–3, conference paper](https://www.ndt.net/article/icbm26/papers/08_ICBM16_Gabi_Minimizing_losses_in_electrical_steel_via_process_optimization_using_3MA.pdf#page=1) | §4、§6、図04 |

#### [軸受鋼の介在物をどこまで小さくできるか](https://features.bussei.jp/industry/bearing-steel/)

軸受鋼の投影面積、危険体積、検出範囲を区別。図1は人工空孔。図2・4は村上・鳥山の図2、4と表2、4。0.075 mm² × 40 = 3 mm²。HE試験片の表示値から1.56 × (754 + 120)/7.8^(1/6) ≈ 968 MPa。図3は一様ポアソンの仮定で exp(−0.01 V)。V = 10、300、600 mm³ で90.48、4.98、0.25％。ゼロ観測の片側上限は −ln(0.05)/V。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [村上・鳥山『鉄と鋼』79 (1993) 1380、式1・図2、4・表2、4](https://www.jstage.jst.go.jp/article/tetsutohagane1955/79/12/79_12_1380/_article) | §1、§3、§4、図02、図04、§7 |
| 2 | [日本精工、NSK Technical Review No.2601 (2026)、図10〜13](https://www.nsk.com/jp-ja/tools-resources/research-and-development/technical-review/2026/micro-ut/) | §1、§2、§6、§7 |
| 3 | [高炭素クロム軸受鋼の転がり疲れにおける内部欠陥からのき裂発生挙動『鉄と鋼』94 (2008) 13](https://www.jstage.jst.go.jp/article/tetsutohagane/94/1/94_1_13/_article) | §2、図01、§3 |
| 4 | [Confirming Debonding of Non-Metallic Inclusions, Metals 13 (2023) 1113, Figs. 8, 11–12](https://www.mdpi.com/2075-4701/13/6/1113) | 図01、§2、§6 |
| 5 | [Ju et al., Metallurgical Analysis 46 (2026) 61–67, extreme values on 24 inspection surfaces, abstract](https://doi.org/10.13228/j.boyuan.issn1000-7571.012978) | §4 |
| 6 | [日本精工、NSK Technical Review No.2623 (2026)、図5、7、8](https://www.nsk.com/jp-ja/tools-resources/research-and-development/technical-review/2026/nsk-ut/) | §5、§6 |
| 7 | [Effects of Al and Ca Addition on Nonmetallic Inclusions and Rolling Contact Fatigue Life in GCr15 Bearing Steel, Steel Research International (2026), abstract](https://doi.org/10.1002/srin.70460) | §5 |
| 8 | [Role of Interfacial Properties in the Evolution of Non-metallic Inclusions in Liquid Steel, ISIJ International 62 (2022)](https://www.jstage.jst.go.jp/article/isijinternational/62/8/62_ISIJINT-2022-079/_html/-char/en) | §5 |
| 9 | [Chen et al., China Metallurgy 34 (2024) 103–112, inclusion types in rotating bending](https://www.chinamet.cn/zgyj/en/article/doi/10.13228/j.boyuan.issn1006-9356.20240144) | §5 |
| 10 | [NIST/SEMATECH e-Handbook, 1.3.6.6.19, Poisson Distribution](https://itl.nist.gov/div898/handbook/eda/section3/eda366j.htm) | §6、図03 |
| 11 | [日本精工「転がり軸受の基本定格寿命（計算寿命）を延長」2024年7月1日](https://www.nsk.com/jp-ja/company/news/2024/nsk-extends-basic-rating-life-estimated-life-of-rolling-bearings/) | §7 |
| 12 | [日本精工「基本動定格荷重と疲れ寿命」](https://www.nsk.com/jp-ja/tools-resources/abc-bearings/dynamic-load-ratings-and-fatigue-life/) | §7 |

## 第5回・第6回　第2章の各論

確認日 2026年12月31日〜2027年1月1日。番号は各記事の引用順。原報の数値を抜粋し、代表値を再計算した。模式図や表、操作図は独自に作成し、原図やデータベースを転載していない。公開抄録のみを参照した論文は抄録で確認できる範囲に限り、未査読の数値は暫定的なものとして扱った。資料の利用条件は各原典による。操作図の計算は [chapter-models.mjs](chapter-models.mjs)、検算は [tests/chapter-paper.test.mjs](tests/chapter-paper.test.mjs) を参照。

### 第5回　候補をどう選ぶのか

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:Robotic_installations_for_sample_transfer_in_the_A-Lab_%28inorganic_chemistry_autonomous_laboratory%29.webp)を使用。N. J. Szymanski et al.（2023）、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [同じ組成からどんな結晶構造を生成できるか](https://features.bussei.jp/ai-discovery/polymorphs/)

TiO₂の三多形で、組成からの候補生成と回折による同定を分けた。図1は頂点と辺の酸素共有数、図3は周期境界の模式図。図2は式(1)で格子定数の積を慣用単位胞の組数で割る。図4は波長1.5406 Å、一次のルチル（110）。格子定数を−3、0、+3％変えたときの面間隔は3.150、3.248、3.345 Å、式(3)の2θは28.31、27.44、26.63度。図5はXRDiffの実測ピークに対する1、3、10回の試行での回収率。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [S. Racioppi et al., Powder X-ray diffraction assisted evolutionary algorithm for crystal structure prediction, Digital Discovery (2025), §3.1, Fig. 2 and Table 1](<https://doi.org/10.1039/D4DD00269E>) | §1、図02、§3、§4、§5、§6 |
| 2 | [N. Segal et al., XRDiff (2026), preprint, §§4.1–4.2 and Fig. 6](<https://arxiv.org/pdf/2606.14003>) | §1、§6、図05 |
| 3 | [Kadam et al., Structural characterization of titania by X-ray diffraction, photoacoustic, Raman spectroscopy and electron paramagnetic resonance spectroscopy, Spectrochimica Acta A (2015), Introduction](<https://doi.org/10.1016/j.saa.2014.08.082>) | §1、§2、図01 |
| 4 | [Ivanova et al., Crystallization and Optical Behaviour of Nanocomposite Sol-Gel TiO₂:Ag Films (2024), crystallographic cell contents](<https://doi.org/10.3390/molecules29215156>) | §1、§2、図02、§3 |
| 5 | [Hoval et al., TiO₂-based multifunctional catalytic systems for green and sustainable organic transformations, comparative table of crystal structures and lattice parameters, p. 4 (2026)](<https://doi.org/10.1039/d6ra01453d>) | §2、図02、§4、図04 |
| 6 | [R. Jiao et al., Crystal Structure Prediction by Joint Equivariant Diffusion, NeurIPS (2023), §3](<https://arxiv.org/abs/2309.04475>) | §3、図03、§5 |
| 7 | [M. M. Martirossyan et al., All that structure matches does not glitter (2025), §3, Fig. 2](<https://arxiv.org/abs/2509.12178v2>) | §3、§6 |
| 8 | [S. S. Omee et al., Polymorphism Crystal Structure Prediction with Adaptive Space Group Diversity Control (2025), preprint, Table 2](<https://arxiv.org/pdf/2506.11332>) | §3、§6 |
| 9 | [IUCr, Online Dictionary of Crystallography, Bragg’s law](<https://dictionary.iucr.org/Bragg%27s_law>) | §4、図04 |
| 10 | [IUCr, Online Dictionary of Crystallography, Structure factor](<https://dictionary.iucr.org/Structure_factor>) | §4、§6 |

#### [分解に対する安定性は合成のしやすさを表すか](https://features.bussei.jp/ai-discovery/synthesizability/)

FeB₄の生成を固相間の比較、液体の濃度揺らぎ、経路の競合に分けた。図1はGouらの圧力と温度範囲。図2は原子数を保った分配で、FeB₂とBの原子比は3対2。図3の縦座標は仮定。比較相からの符号付き差と凸包距離は別。図4は式(4)の組成差0.01で、曲率を−4、−2、0、4 eV/原子とすると、差は−200、−100、0、200 µeV/原子。図5はSchlesingerらの図1から比較。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [A. N. Kolmogorov et al., New superconducting and semiconducting Fe–B compounds predicted with an ab initio evolutionary search (2010), Fig. 1 and p. 3](<https://arxiv.org/pdf/1104.2135>) | §1、§2、図02、図03、§3 |
| 2 | [H. Gou et al., Discovery of a superhard iron tetraboride superconductor (2013), pp. 2–4, Fig. 1 and Table 1](<https://arxiv.org/pdf/1304.5106>) | §1、図01、§4、§5、§7 |
| 3 | [Materials Project, Phase Diagrams, convex hull construction and energy above hull](<https://docs.materialsproject.org/methodology/materials-methodology/thermodynamic-stability/phase-diagrams-pds>) | §1、§2、図02、図03、§3、§7 |
| 4 | [J. Schlesinger et al., Thermodynamic assessment of machine learning models for solid-state synthesis prediction (2026), preprint v2, Figs. 1–2](<https://arxiv.org/abs/2602.04075v2>) | §1、§6、図05、§7 |
| 5 | [University of Cambridge, DoITPoMS, Solid solutions, Free energy](<https://www.doitpoms.ac.uk/tlplib/solid-solutions/free-energy.php>) | §2、§3、§4、図04 |
| 6 | [Bialon et al., Possible routes for synthesis of new boron-rich Fe–B and Fe₁₋ₓCrₓB₄ compounds (2011), Fig. 1d–f](<https://arxiv.org/pdf/1104.2136>) | §4、§5 |
| 7 | [Z. Zhang et al., Interfacial melting as a thermodynamic indicator of solid-state synthesizability (24 September 2026), preprint v2, Figs. 1–2.](<https://arxiv.org/abs/2606.22885v2>) | §4、図04、§5、§7 |
| 8 | [A. Miura et al., Observing and Modeling the Sequential Pairwise Reactions that Drive Solid-State Ceramic Synthesis, Advanced Materials (2021), Figs. 2–3](<https://doi.org/10.1002/adma.202100312>) | §6、§7 |
| 9 | [W. Sun et al., The thermodynamic scale of inorganic crystalline metastability, Science Advances (2016), Figs. 1 and 3](<https://pmc.ncbi.nlm.nih.gov/articles/PMC5262468/>) | §7 |

#### [予測の確かさと性能のどちらを優先するか](https://features.bussei.jp/ai-discovery/uncertainty/)

熱電薄膜の輸送係数と予測分布から、次の成膜条件の選び方を考えた。図1はn型の例、図2はIshiyamaらの表1から抜粋。最大値の倍率は0.033/0.013。図3と4は原報と独立な正規分布。式(4)で記録が0.028、0.033、0.040の順に期待改善量はAが0.00600、0.00108、0.00000、Bが0.00460、0.00153、0.00012。小数点以下5桁に丸めた。図5は測定と成膜と装置間の再現性を分ける提案。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Ishiyama et al. Bayesian optimization-driven enhancement of the thermoelectric properties of polycrystalline III-V semiconductor thin films. NPG Asia Materials 16, 17 (2024), Figs. 4–6 & Methods.](<https://www.nature.com/articles/s41427-024-00536-w>) | §1、図01、§2、§3、§4、§5、図05、§7 |
| 2 | [Ishiyama et al. NPG Asia Materials 16, 17 (2024), p. 5, Table 1. Full text deposited with the German National Library.](<https://d-nb.info/1330129016/34#page=5>) | §1、§3、図02、§5 |
| 3 | [Yang et al., On the tuning of electrical and thermal transport in thermoelectrics: an integrated theory–experiment perspective. npj Computational Materials 2, 15015 (2016), coupled transport.](<https://doi.org/10.1038/npjcompumats.2015.15>) | §1、図01、§2、§6 |
| 4 | [P. I. Frazier. A Tutorial on Bayesian Optimization (2018), §§2–4, expected improvement and noisy observations.](<https://arxiv.org/abs/1807.02811>) | §3、§4、図03、§5、図04、§6、§7 |
| 5 | [Jiang et al., Uncertainty estimation affects predictor selection and its calibration improves materials optimization. Journal of Materials Informatics (2026), DOI 10.20517/jmi.2025.70, alloy benchmarks.](<https://www.oaepress.com/articles/jmi.2025.70>) | §4、§6 |
| 6 | [Athar & Jund, Beyond predicted zT: Machine learning strategies for the experimental discovery of thermoelectric materials (2026), review.](<https://doi.org/10.1016/j.aichem.2026.100113>) | §6、図05、§7 |
| 7 | [Jang et al., Active Learning-Guided Accelerated Discovery of Ultra-Efficient High-Entropy Thermoelectrics. Advanced Materials, online 2025, DOI 10.1002/adma.202515054, experimental search.](<https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202515054>) | §7 |
| 8 | [Ranković et al., Large language models as uncertainty-calibrated optimizers for experimental discovery. Nature Machine Intelligence (2026), 23-task benchmark.](<https://doi.org/10.1038/s42256-026-01283-z>) | §7 |
| 9 | [Liang et al., Benchmarking the performance of Bayesian optimization across multiple experimental materials science domains. npj Computational Materials (2021), acquisition functions and benchmarks.](<https://doi.org/10.1038/s41524-021-00656-9>) | §7 |

### 第6回　半導体と加工材料

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)を使用。Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [シリコン単結晶の引き上げ速度で何が変わるか](https://features.bussei.jp/industry/crystal-pulling/)

CZシリコンで成長速度と温度勾配の比、冷却速度と欠陥検出の違いを追った。図1は炉断面、図2は再結合。図3は中心と外周の勾配1.6、3.6 K/mmを固定した試算。式(3)で速度0.40、0.60、0.80 mm/minの中心は0.250、0.375、0.500、外周は0.111、0.167、0.222 mm²/(min K)。図4の範囲の幅は0.09と0.11 mm/min。図5の温度分布は仮定。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Voronkov, Grown-in defects in silicon produced by agglomeration of vacancies and self-interstitials. Journal of Crystal Growth (2008), spatial distribution of defects.](<https://doi.org/10.1016/j.jcrysgro.2007.11.100>) | §1、§2、§3、§4、§5、§7 |
| 2 | [Sun et al., Effects of Nitrogen Doping on Pulling Rate Range of Defect-Free Crystal in CZ Silicon. Coatings 13, 1637 (2023), §§2–3, Figs. 1–8 & Table 2.](<https://doi.org/10.3390/coatings13091637>) | §1、§4、§5、図04、§7 |
| 3 | [SUMCO「シリコンウェーハの製造方法」単結晶引上工程・ウェーハ加工工程。](<https://www.sumcosi.com/products/process/>) | §1、図01、§7 |
| 4 | [Yang et al., Achieving the defect-free window in CZ silicon: A process optimization approach guided by integrated FEM-experiment analysis. Materials Letters (2026), Fig. 1b, simulated thermal gradients.](<https://doi.org/10.1016/j.matlet.2025.139613>) | 図01、§4、図03、§7 |
| 5 | [V. V. Voronkov. The mechanism of swirl defects formation in silicon. Journal of Crystal Growth 59 (1982), near-interface balance.](<https://doi.org/10.1016/0022-0248(82)90386-4>) | §2、図02、§3、図03、§4、§7 |
| 6 | [Voronkov & Falster, Intrinsic Point Defects and Impurities in Silicon Crystal Growth. Journal of The Electrochemical Society 149 (2002), impurity trapping.](<https://doi.org/10.1149/1.1435361>) | §2、図02、§3、§5 |
| 7 | [特許第5161169号「シリコン単結晶引上げ装置及び引上げ方法」背景技術、温度勾配の定義。](<https://patents.google.com/patent/JP5161169B2/ja>) | §4、§6、図05 |
| 8 | [特開2003-2785「表層部にボイド無欠陥層を有する直径300 mm以上のシリコン単結晶ウエーハおよびその製造方法」温度勾配の評価区間。](<https://patents.google.com/patent/JP2003002785A/ja>) | §6、図05 |
| 9 | [Nakajima, Zero cross-point (Cp = 0) condition for realizing point-defect-free silicon ingots in Czochralski crystal growth. Journal of Crystal Growth (2026), abstract, numerical concentration profiles.](<https://doi.org/10.1016/j.jcrysgro.2026.128708>) | §6 |
| 10 | [Wu, Yu & Yang, Oxygen-Related Defects in Large-Diameter Czochralski Silicon. Journal of the Chinese Ceramic Society 53 (2025), 3506–3519.](<https://www.sciopen.com/article/10.14062/j.issn.0454-5648.20250221>) | §7 |

#### [研磨粒子はウエハーの段差をどう平らにするか](https://features.bussei.jp/industry/planarization/)

STI用研磨液の局所的な除去速度と膜種別の選択比を分けた。図1は荷重分担、図3はSi–O–Ceの結合経路。図2は式(2)に元の段差100 nm、凸部100 nm/minと等面積を仮定。凹部が0、40、100 nm/minなら1分後の残りは0、40、100 nm、平均除去量は50、70、100 nm。図4は原報図13のÅ/minを10で割り、酸化膜と窒化膜の比を算出。図5は粒径の測定法を対比した。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Srinivasan et al., Shallow Trench Isolation Chemical Mechanical Planarization: A Review. ECS Journal of Solid State Science and Technology (2015), STI and selectivity.](<https://doi.org/10.1149/2.0071511jss>) | §1、§4、§5、§7 |
| 2 | [MIT, Modeling Non-Prestonian Pressure Effects in CMP (2001), contact height and local pressure, p. 12.](<https://mtlsites.mit.edu/researchgroups/Metrology/PAPERS/CAMP2001-NonPrestonian.pdf#page=12>) | §1、§2、図01、§3、図02、§7 |
| 3 | [日立化成株式会社 山崎事業所 研磨材料開発部「日立化成における半導体用CMPスラリーの開発」精密工学会誌83（2017）655–656頁。](<https://doi.org/10.2493/jjspe.83.655>) | §1 |
| 4 | [Hwang et al., Poly(acrylic acid)-Containing Ceria Slurries for Shallow Trench Isolation Chemical Mechanical Polishing. Polymers 18, 1899 (2026), methods, Eqs. 1–2 and Fig. 13.](<https://doi.org/10.3390/polym18151899>) | §1、§5、図04、§6、図05、§7 |
| 5 | [Lim et al., The effect of CeO₂ abrasive size on dishing and step height reduction of silicon oxide film in STI–CMP. Surface and Coatings Technology (2005), patterned wafer results.](<https://doi.org/10.1016/j.surfcoat.2005.08.047>) | §2、図01、§3、§5、§7 |
| 6 | [Brugnoli et al., New Atomistic Insights on the Chemical Mechanical Polishing of Silica Glass with Ceria Nanoparticles (2023), reactive simulations and siloxane dissociation.](<https://doi.org/10.1021/acs.langmuir.3c00304>) | §2、§4、図03 |
| 7 | [Venkataswamy et al., Atomic-level insights into CeO₂ performance: Chemical interactions in CMP explored through CeO₂-SiO₂ studies. Ceramics International (2024), particle chemistry.](<https://doi.org/10.1016/j.ceramint.2024.08.444>) | §4、図03 |
| 8 | [Qi et al., Photochemical-co-mechanical polishing of silicon wafers using dual-functional CeO₂ abrasive. Nature Communications (2026), Fig. 2 and Figs. S13–S20.](<https://doi.org/10.1038/s41467-026-80268-3>) | §4、§7 |
| 9 | [Zhang et al., Overcoming Ce–O–Si bonding: A pre-cleaning strategy for removing ceria particles on wafer surface after chemical mechanical polishing. Applied Surface Science (2026).](<https://doi.org/10.1016/j.apsusc.2026.166112>) | §4 |
| 10 | [Resonac. Ultra-low Defect Nano Ceria Slurry, HS-1 series, STI application and specifications.](<https://eu.resonac.com/project/ultra-low-defect-nano-ceria-slurry/>) | §5、§6 |

#### [フォトレジストの線幅はなぜばらつくのか](https://features.bussei.jp/industry/photoresist/)

EUV露光の光子統計を反応境界の傾きと左右の縁の相関に結び付けた。図1は位相が異なる縁、図3は二次電子と酸の作用域。図2は式(2)と(3)に波長13.5 nm、面積4 nm²、仮の吸収率30％を使用。10、40、120 mJ/cm²で平均吸収数は8.2、32.6、97.9個、相対標準偏差は35.0、17.5、10.1％。図4の計算上のLWRの増加率は3.79/2.14、7.89/2.15。図5は測定方法の提案。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Ban, Sundareswaran & Pan. Electrical impact of line-edge roughness on sub-45nm node standard cells. JM3 9, 041206 (2010), edge correlation and width variance.](<https://www.cerc.utexas.edu/utda/publications/J26.pdf#page=3>) | §1、§2、図01、図05、§7 |
| 2 | [IEEE IRDS. LER White Paper (2021), definitions, metrology and resolution–roughness–sensitivity trade-offs.](<https://irds.ieee.org/images/files/pdf/2021/LER_white_paper.pdf#page=1>) | §1、§2、§3、図02、§4、§5、§6、§7、図05 |
| 3 | [Tokyo Ohka Kogyo. Notice Regarding the Completion of a New Manufacturing Building at the Koriyama Plant (8 October 2026).](<https://www.tok.co.jp/eng/news/2026/261008>) | §1 |
| 4 | [imec. High NA EUV single-patterning milestones (22 September 2025), Fig. 2, direct metal etch.](<https://www.imec-int.com/en/press/imec-achieves-new-milestones-single-patterning-high-na-euv-lithography-both-damascene-and>) | §1 |
| 5 | [Mack, Systematic errors in the measurement of power spectral density. JM3 12, 033016 (2013), sampling and SEM noise.](<https://www.lithoguru.com/scientist/litho_papers/2013_Systematic_Errors_in_PSD_Measurement.pdf>) | §2、§7、図05 |
| 6 | [ASML. Light & lasers, lithography principles, EUV wavelength.](<https://www.asml.com/en/technology/lithography-principles/light-and-lasers>) | §3 |
| 7 | [Torok et al., Secondary Electrons in EUV Lithography. Journal of Photopolymer Science and Technology 26 (2013), 625, photoelectron cascade.](<https://doi.org/10.2494/photopolymer.26.625>) | §3、図02、§4、図03 |
| 8 | [Park et al., Unraveling the relative impact of material and optical stochastic effects on EUV LWR. Scientific Reports (2025), 36 nm pitch simulations, Figs. 1–6.](<https://doi.org/10.1038/s41598-025-29021-2>) | §3、§4、§5、図04、§6 |
| 9 | [imec. Oxygen injection during metal-oxide resist post-exposure bake (25 February 2026), photo-speed results.](<https://www.imec-int.com/en/press/imec-unlocks-lever-euv-dose-reduction-oxygen-injection-during-metal-oxide-resist-post>) | §3、§6、§7 |
| 10 | [Thackeray et al., Understanding the Role of Acid vs. Electron Blur in EUV Resist Materials. Journal of Photopolymer Science and Technology 23 (2010), 631, reaction and diffusion.](<https://doi.org/10.2494/photopolymer.23.631>) | §4、図03 |
| 11 | [D. De Simone, Engineering the Future of EUV Lithography: A Collaborative Journey in Metal-Oxide Resist Innovation. Journal of Photopolymer Science and Technology 39 (2026), 67, materials and integration.](<https://doi.org/10.2494/photopolymer.39.67>) | §6、§7 |
| 12 | [Li et al., Enhanced Edge Etching Resistance and EUV Lithographic Performance of a Tin-Oxide Photoresist via a Blend Strategy. ACS Applied Nano Materials 8 (2025), Fig. 4c.](<https://doi.org/10.1021/acsanm.5c03131>) | §6 |

## 第5回・第6回　第3章の各論

確認日 2027年1月1日。番号は各記事の引用順。原報の数値を抜粋し、代表値を再計算した。模式図や表、操作図は独自に作成し、原図やデータベースを転載していない。公開抄録のみを参照した論文は抄録で確認できる範囲に限り、未査読の数値は暫定的なものとして扱った。資料の利用条件は各原典による。操作図の計算は [chapter-models.mjs](chapter-models.mjs)、検算は [tests/chapter-paper.test.mjs](tests/chapter-paper.test.mjs) を参照。

### 第5回　狙った結晶ができたか

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:Robotic_installations_for_sample_transfer_in_the_A-Lab_%28inorganic_chemistry_autonomous_laboratory%29.webp)を使用。N. J. Szymanski et al.（2023）、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [原料と焼成温度をどう決めるか](https://features.bussei.jp/ai-discovery/precursors/)

LiTiOPO₄の合成で、どの原料どうしが先に反応したかを手掛かりに、核生成と温度の選択を考えた。図2はARROWS³の探索中の質量分率。図3は球形核の障壁の比を (0.717/0.938)³ と駆動力比の二乗の商から求め、駆動力比0.50、0.60、1.00で1.79、1.24、0.45。図4はYanらの加熱経路、図5はWaltersらの予稿で26反応に対する誤差。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Szymanski et al., Autonomous and dynamic precursor selection for solid-state materials synthesis. Nature Communications 14, 6956 (2023), Fig. 6, Supplementary Fig. 6 and Methods.](<https://doi.org/10.1038/s41467-023-42329-9>) | §1、§2、§3、図02、§5、§7 |
| 2 | [Yan et al., Selective formation of metastable polymorphs in solid-state synthesis. Science Advances 10 (2024), Figs. 1–4, Fig. S4 and nucleation model.](<https://doi.org/10.1126/sciadv.adj5431>) | §1、§4、図03、§5、図04、§6、§7 |
| 3 | [Miura et al., Observing and Modeling the Sequential Pairwise Reactions that Drive Solid-State Ceramic Synthesis. Advanced Materials (2021), Figs. 2–3.](<https://doi.org/10.1002/adma.202100312>) | §1、§2、図01 |
| 4 | [McDermott et al., Assessing Thermodynamic Selectivity of Solid-State Reactions for the Predictive Synthesis of Inorganic Materials. ACS Central Science (2023), primary and secondary competition.](<https://doi.org/10.1021/acscentsci.3c01051>) | §2 |
| 5 | [Karan et al., Ion correlations explain kinetic selectivity in diffusion-limited solid state synthesis reactions (2025), transport model for Ba–Ti–O.](<https://arxiv.org/abs/2501.08560>) | 図01、§2、§5、§7 |
| 6 | [Szymanski et al., Quantifying the regime of thermodynamic control for solid-state reactions during ternary metal oxide synthesis. Science Advances 10 (2024), 37 reactant pairs.](<https://doi.org/10.1126/sciadv.adp3309>) | §2、§7 |
| 7 | [Huo et al., Machine-learning rationalization and prediction of solid-state synthesis conditions. Chemistry of Materials (2022), temperature and time predictors.](<https://doi.org/10.1021/acs.chemmater.2c01293>) | §6 |
| 8 | [Walters et al., Predicting solid-state reaction onset temperatures from high-throughput pairwise synthesis. Preprint, 17 November 2026, abstract and validation on 26 reactions.](<https://arxiv.org/abs/2611.23527v1>) | §6、図05 |
| 9 | [Walters et al., The Precursor Genome: A Pairwise Reaction Dataset for Solid-State Synthesis. Preprint (2026), experimental metadata and diffraction review.](<https://arxiv.org/abs/2607.09903>) | §6 |

#### [粉末回折のピークが重なっても相を識別できるか](https://features.bussei.jp/ai-discovery/phase-mixtures/)

磁鉄鉱の酸化を例に、二相の分離と一相のひずみを識別する手順を示した。図2と図3は立方晶近似、波長1.5406 Å、格子定数8.40と8.35 Åで角度差0.219度と0.417度。シェラー式の係数0.9、結晶子20 nmで半値全幅0.417度と0.465度。図4は18h40系列で空気への曝露・洗浄・加熱乾燥を繰り返した試料と密閉試料の比較。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Tsamos et al., Size-Controlled Magnetite Cores and Hybrid Rietveld Tracking of Oxidation Kinetics. Micromachines 17, 1309 (2026), Figs. 4–5, discussion and conclusions.](<https://doi.org/10.3390/mi17111309>) | §1、§2、§5、図04、図05、§6 |
| 2 | [Desmau et al., Quantification of Partial Oxidation of Magnetite to Maghemite in Aqueous Solution Using XRD. ACS Omega (2026), experimental section, Fe K-edge and diffraction comparisons.](<https://doi.org/10.1021/acsomega.6c01180>) | §1、§2、図01、§3、図02、§4、§5、図05、§6 |
| 3 | [Fei et al., Dara: Automated Multiple-Hypothesis Phase Identification and Refinement from Powder X-ray Diffraction. Chemistry of Materials 38 (2026), Fig. 1 and refinement workflow.](<https://doi.org/10.1021/acs.chemmater.5c02820>) | §1、§4、§6 |
| 4 | [Size dependent microbial oxidation and reduction of magnetite nano- and micro-particles. Scientific Reports (2016), electronic exchange and ferrimagnetic sublattices.](<https://pmc.ncbi.nlm.nih.gov/articles/PMC4974511/>) | §2、図01、§5 |
| 5 | [IUCr, Online Dictionary of Crystallography, Bragg’s law.](<https://dictionary.iucr.org/Bragg%27s_law>) | §3、図02、図03、§6 |
| 6 | [Journal of Applied Crystallography (2024), Determination of the average crystallite size and the crystallite size distribution, line broadening.](<https://journals.iucr.org/j/issues/2024/05/00/oc5037/index.html>) | §3、図03 |
| 7 | [NIST, The Certification of Standard Reference Material 660c for Powder Diffraction, instrument profile and line position.](<https://www.nist.gov/publications/certification-standard-reference-material-660c-powder-diffraction>) | §3 |
| 8 | [Hill & Howard, Quantitative phase analysis from neutron powder diffraction data using the Rietveld method. Journal of Applied Crystallography 20 (1987), 467–474.](<https://doi.org/10.1107/S0021889887086199>) | §4、§6 |
| 9 | [International Tables for Crystallography, powder CIF dictionary, quantitative phase analysis and internal standards.](<https://it.iucr.org/Gb/ch4o6v0001/Ipd_qpa_overall.method.html>) | §4 |
| 10 | [Madsen et al., IUCr quantitative phase analysis round robin. Journal of Applied Crystallography 34 (2001), sample 1, Fig. 1 and sample design.](<https://journals.iucr.org/j/issues/2001/04/00/hw0085/>) | §6 |
| 11 | [Tong et al., Scalable machine learning framework for multiphase identification from powder X-ray diffraction. Preprint (2026), GALAXI experimental benchmark.](<https://arxiv.org/abs/2609.06908>) | §6 |

#### [原子の並びの違いをどう確かめるか](https://features.bussei.jp/ai-discovery/atomic-order/)

FePtの規則度を、原子の占有率・超格子反射・磁気異方性の順に追った。図1の探索目標と結果は高橋らのFePt–BN–C、小川らのFePt–BNは別系列。図3は等原子比でA面の鉄が50、90、100％ならSは0、0.8、1。規格化強度比は0、0.64、1。実測の面積比に掛かる装置依存の補正は本文で別に示した。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Takahashi et al., Closed-loop optimization of ultra-fine FePt-BN-C granular media via automated data analysis and multi-objective active learning. npj Computational Materials (2026), initial data and Methods, Eq. 1.](<https://www.nature.com/articles/s41524-026-02416-z>) | §1、図01、§2、§3、§4、図03、§7 |
| 2 | [Ikeda et al., Magnetic anisotropy of L1₀-ordered FePt thin films studied by Fe and Pt L₂,₃-edges X-ray magnetic circular dichroism, 2017.](<https://arxiv.org/abs/1706.08183>) | §1、§6 |
| 3 | [物質・材料研究機構、データ駆動型材料研究で次世代HDD材料を効率探索（2026年12月3日）。](<https://www.nims.go.jp/press/2026/12/202612030.html>) | §1、図01 |
| 4 | [Ogawa et al., Machine learning-driven analysis and process optimization of FePt-BN granular films for HAMR applications. Science and Technology of Advanced Materials (2026), 10.1080/14686996.2026.2699076.](<https://mdr.nims.go.jp/datasets/cd54e408-c716-4362-b1f1-19c0dbc82e93>) | §1、§5、§7 |
| 5 | [Study of reorientation processes in L1₀-ordered FePt thin films. Scientific Reports (2016), domain orientation and thermal treatment.](<https://pmc.ncbi.nlm.nih.gov/articles/PMC4819027/>) | §1、§2、§7 |
| 6 | [IUCr, Online Dictionary of Crystallography, Structure factor.](<https://dictionary.iucr.org/Structure_factor>) | §2、図02、§3、§4、図03、§5、図04、図05 |
| 7 | [Zhou et al., Observing crystal nucleation in four dimensions using atomic electron tomography. Nature 570 (2019), particle 2, Fig. 1.](<https://www.nature.com/articles/s41586-019-1317-x>) | §2、図02、図05、§5、§7 |
| 8 | [Single-Phase L1₀-Ordered High Entropy Thin Films with High Magnetic Anisotropy, integrated intensity ratios for long-range order.](<https://pmc.ncbi.nlm.nih.gov/articles/PMC11426066/>) | §2、§3、§4、§5、図04 |
| 9 | [物質・材料研究機構、高温で磁化の動きを捉え、次世代HDD材料設計に新指針（2026年11月30日）。](<https://www.nims.go.jp/press/2026/11/202611300.html>) | §7 |

### 第6回　電子部品とセラミックス

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)を使用。Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [積層セラミックコンデンサーの誘電体をどこまで薄くできるか](https://features.bussei.jp/industry/dielectric-layers/)

直流電場での微分容量、分域壁の動きと粒界の電圧分担から薄層化を検討した。図1の公称100 µFと実効90、60 µFは村田製作所の例。電荷1 µCで11、17 mVは概算。図2の誘電体1.00→0.50 µm、電極0.30 µm、比誘電率一定なら容量は3.25倍。図4の境目の分担は(5/50)/(195/2000+5/50)で50.6％。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [村田製作所、静電容量の電圧特性、図1・3。](<https://article.murata.com/ja-jp/article/voltage-characteristics-of-electrostatic-capacitance>) | §1、図01、§2、図02、§3、図03、§6、図05 |
| 2 | [村田製作所、コンデンサの基礎知識、積層構造と製造工程。](<https://article.murata.com/ja-jp/article/basics-of-capacitors-3>) | §2、図02、§6 |
| 3 | [An et al., Microstructure Optimization via Grain-Boundary Segregation to Enhance DC Bias Dielectric Performance of BaTiO₃ Multilayer Ceramic Capacitors. Advanced Materials 38, e07233 (2026).](<https://onlinelibrary.wiley.com/doi/10.1002/adma.202507233>) | §2、§3、§4、§5、図04、§6、図05 |
| 4 | [村田製作所、自動車向けMLCC 7品番の量産開始（2026年4月）、製品一覧。](<https://www.murata.com/ja-jp/news/capacitor/ceramiccapacitor/2026/0408>) | §1 |
| 5 | [Unfolding grain size effects in barium titanate ferroelectric ceramics. Scientific Reports 5, 9953 (2015), permittivity and domain-wall motion.](<https://www.nature.com/articles/srep09953>) | §3、図03、§4 |
| 6 | [Effect of grain size on dielectric nonlinearity in model BaTiO₃-based multilayer ceramic capacitors. Journal of the American Ceramic Society, 10.1111/j.1551-2916.2010.04058.x.](<https://ceramics.onlinelibrary.wiley.com/doi/abs/10.1111/j.1551-2916.2010.04058.x>) | §3 |
| 7 | [Dielectric Properties of BaTiO₃-Based Ceramics under High Electric Field. Japanese Journal of Applied Physics 41, 6929 (2002).](<https://iopscience.iop.org/article/10.1143/JJAP.41.6929>) | §3 |
| 8 | [特許第4549203号、積層セラミックコンデンサ、課題・解決手段。](<https://patents.google.com/patent/JP4549203B2/ja>) | §4 |
| 9 | [Jiang et al., Importance of uniformity of grain size to reduce dc degradation and improve reliability of ultra-thin BaTiO₃-based MLCCs. Ceramics International 48 (2022).](<https://www.sciencedirect.com/science/article/abs/pii/S0272884222023057>) | §5、図04、§6、図05 |
| 10 | [Synergistic grain and interface engineering of nano-BaTiO₃ ceramics for ultra-thin MLCCs with high reliability. Journal of Alloys and Compounds, 188114 (2026), microstructure and breakdown.](<https://www.sciencedirect.com/science/article/pii/S0925838826021833>) | §5、§6 |

#### [内部電極とセラミックスの焼結収縮をどうそろえるか](https://features.bussei.jp/industry/cofiring/)

共焼成で金属だけが先に縮む時間を、原子の移動、収縮速度と電極の連続性から考えた。図2は電子顕微鏡での粒子の観察であり、ペレットの収縮率とは独立。図3の自由収縮速度0.60、0.10％/分、粘性と厚さの積の比4から共通速度は0.20％/分。図4は正四面体配置で半径比約0.225。図5の質量％は2001年の原報に従った。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Effect of Amount of Added BaTiO₃ Powders on Sintering Properties and Electrical Properties of Ni Electrode Films. Journal of the Japan Society of Powder and Powder Metallurgy 48 (2001), 392.](<https://www.jstage.jst.go.jp/article/jjspm1947/48/5/48_5_392/_article/-char/en>) | §1、§2、§4、§5、図05、§6 |
| 2 | [村田製作所、コンデンサの基礎知識、積層工程。](<https://article.murata.com/ja-jp/article/basics-of-capacitors-3>) | §1、§6 |
| 3 | [Microstructure evolution during the co-sintering of Ni/BaTiO₃ multilayer ceramic capacitors modeled by discrete element simulations. Journal of the European Ceramic Society (2014), discrete element model and heating rates.](<https://www.sciencedirect.com/science/article/pii/S0955221914002015>) | §1、§3、§4、§5、§6 |
| 4 | [Bordia, Kang & Olevsky, Current understanding and future research directions at the onset of the next century of sintering science and technology. Journal of the American Ceramic Society (2017), section 3.3.](<https://doi.org/10.1111/jace.14919>) | §1、§2、図01、§3、§4、図03、§6 |
| 5 | [Enhanced Thermal Stability of Ni@TiO₂ Core-Shell Nanoparticles. Metals 16, 225 (2026), Figs. 2 and 5.](<https://www.mdpi.com/2075-4701/16/2/225>) | §2、§3、図02 |
| 6 | [Construction of Ni@TiO₂ core-shell structure to address the thermal shrinkage and oxidative susceptibility of Ni ultrafine particles for conductive film applications. Ceramics International (2026), 10.1016/j.ceramint.2026.04.240.](<https://www.sciencedirect.com/science/article/abs/pii/S0272884226018596>) | §3、§6 |
| 7 | [特開2025-8310、導電性ペースト、電子部品及び積層セラミックコンデンサ、熱収縮率の評価。](<https://patents.google.com/patent/JP2025008310A/ja>) | §3 |
| 8 | [Zilin Yan, Microstructure evolution during sintering of multilayer ceramic capacitors: nanotomography and discrete simulations. TU Darmstadt (2014), abstract and synchrotron imaging.](<https://tuprints.ulb.tu-darmstadt.de/bitstreams/042658c7-c142-451b-b351-f4f2b26f4d1f/download#page=5>) | §4、§6 |
| 9 | [Sugimura et al., Effect of a BaTiO₃ nanoparticle additive on the quality of thin-film Ni electrodes. Journal of the Ceramic Society of Japan 117 (2009), Table 1.](<https://www.jstage.jst.go.jp/article/jcersj2/117/1369/117_1369_1039/_article>) | §5、図04 |
| 10 | [The Effect of Addition Amounts and Particle Sizes of BaTiO₃ on Nickel Electrode Paste. Journal of the Ceramic Society of Japan 115 (2007), 182.](<https://www.jstage.jst.go.jp/article/jcersj/115/1339/115_1339_182/_article>) | 図04、§5 |

#### [窒化アルミニウム基板の放熱を妨げるものは何か](https://features.bussei.jp/industry/aluminium-nitride/)

AlN基板で、粒内の酸素とアルミニウム空孔、粒界相、接合部による熱抵抗を分けた。図1は材料表の25 ℃と300 ℃。図4は1900 ℃で1時間、24時間の焼結試験。図5の仮定は10 W、0.50 mm、4 mm²、180と230 W/(m·K)。温度差は6.94、5.43 K。後者の接合部に0.15 K/Wを加えると6.93 K。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Kyocera, Aluminum Nitride Packages, Substrates and Submounts, thermal resistance model and applications.](<https://global.kyocera.com/prdct/semicon/search_material/detail/ain.html>) | §1、§2、§7、図05 |
| 2 | [MARUWA、窒化アルミニウム基板、AN-170・AN-200・AN-230の材料特性。](<https://www.maruwa-g.com/products/ceramic/000098.html>) | §1、図01、§2、§7、図05 |
| 3 | [Xu et al., Thermal conductivity of crystalline AlN and the influence of atomic-scale defects (2019), temperature dependence and mean free path accumulation.](<https://arxiv.org/abs/1904.00345>) | §3、§4 |
| 4 | [Direct Evidence on Effect of Oxygen Dissolution on Thermal and Electrical Conductivity of AlN Ceramics Using Al Solid-State NMR Analysis. Materials 15, 8125 (2022), Figs. 1, 3–5.](<https://www.mdpi.com/1996-1944/15/22/8125>) | §3、§4、図02、§5、§6、§7 |
| 5 | [Effect of Microstructure on Thermal Conductivity of AlN Ceramics. Journal of the Ceramic Society of Japan 97 (1989), 1478, time series.](<https://www.jstage.jst.go.jp/article/jcersj1988/97/1132/97_1132_1478/_article>) | §3、図03、§6、図04、§7 |
| 6 | [Relation between oxygen concentration in AlN lattice and thermal conductivity of AlN ceramics sintered with various sintering additives. Journal of the Ceramic Society of Japan 119 (2011), 291.](<https://www.jstage.jst.go.jp/article/jcersj2/119/1388/119_1388_291/_article>) | §4、§5 |
| 7 | [The quantitative investigation of the lattice oxygen and grain edge oxygen on the thermal conductivity of aluminum nitride ceramics. Journal of the European Ceramic Society, grain-edge phases.](<https://www.sciencedirect.com/science/article/pii/S0955221922007889>) | §5、§6、図03、§7 |
| 8 | [Xie et al., Enhancing thermal conductivity in aluminum nitride ceramics via graphite-induced liquid phase migration. Ceramics International 52 (2026), 28166–28177.](<https://www.sciencedirect.com/science/article/pii/S0272884226019917>) | §6 |
| 9 | [日本原子力研究所、JAERI-Tech 99-032、フラッシュ法のハーフタイム法による熱拡散率。](<https://jopss.jaea.go.jp/pdfdata/JAERI-Tech-99-032.pdf#page=28>) | §7 |
| 10 | [ISO 18755:2022, Fine ceramics, determination of thermal diffusivity of monolithic ceramics by flash method, preview.](<https://cdn.standards.iteh.ai/samples/81531/dc5d30748031456db650dc01e0f53dd5/ISO-18755-2022.pdf#page=11>) | §7 |

## 第5回・第6回　第4章の各論

確認日 2027年1月1日。番号は各記事の引用順。原報の数値を抜粋し、代表値を再計算した。模式図や表、操作図は独自に作成し、原図やデータベースを転載していない。公開抄録のみを参照した論文は抄録で確認できる範囲に限り、未査読の数値は暫定的なものとして扱った。資料の利用条件は各原典による。操作図の計算は [chapter-models.mjs](chapter-models.mjs)、検算は [tests/chapter-paper.test.mjs](tests/chapter-paper.test.mjs) を参照。

### 第5回　何をもって発見とするか

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:Robotic_installations_for_sample_transfer_in_the_A-Lab_%28inorganic_chemistry_autonomous_laboratory%29.webp)を使用。N. J. Szymanski et al.（2023）、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [別の名前で報告された同じ物質をどう探すか](https://features.bussei.jp/ai-discovery/structure-match/)

硫化亜鉛の二つの記述を原点移動・基底変換で照合した。照合で残る積層差を合成試料の回折線と照らし、生成AIの候補の新規性を評価した。図1の並進で原始胞体積は通常胞の1/4。図2は一辺5.406 Åの均一膨張。0、2、4％で結合距離の増分は0、0.047、0.094 Å、体積増は0、6.12、12.49％。図3・4は3Cと2Hの比較で、主要線にない箇所は欠測扱い。図5で元素置換を別の判定に分けた。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Structure World, The Zincblende (ZnS) Structure, general notes and structural information.](<https://www.ilpi.com/inorganic/structures/zincblende/index.html>) | §1、§2、図01、§3、図02、§4、§5、図03 |
| 2 | [Handbook of Mineralogy, Sphalerite, p. 1. Cell data and synthetic ZnS powder pattern.](<https://www.handbookofmineralogy.org/pdfs/sphalerite.pdf#page=1>) | §1、§2、図02、§4、§5、図04、§6 |
| 3 | [spglib 2.7.0, Definitions and conventions. Transformation matrix and origin shift.](<https://spglib.readthedocs.io/en/v2.7.0/definition.html>) | §1、図01、§2、§3、§4 |
| 4 | [Hicks et al., AFLOW-XtalFinder: a reliable choice to identify crystalline prototypes (2020), preprint, crystal mapping and atom decorations.](<https://arxiv.org/abs/2010.04222>) | §1、§3、§4、§6、図05 |
| 5 | [spglib 2.7.0, Spglib dataset. Transformation matrix, standardised cell and mapping to primitive.](<https://spglib.readthedocs.io/en/v2.7.0/dataset.html>) | §2、§3、§4、§6 |
| 6 | [Handbook of Mineralogy, Wurtzite, p. 1. Synthetic 2H cell and powder pattern.](<https://www.handbookofmineralogy.org/pdfs/wurtzite.pdf#page=1>) | §5、図04 |
| 7 | [MOCVD Growth and Structural Properties of ZnS Nanowires. Nanomaterials 12, 2323 (2022), stacking, electron microscopy and polytypes.](<https://www.mdpi.com/2079-4991/12/14/2323>) | 図03、§5、§6 |
| 8 | [IUCr, Online Dictionary of Crystallography, Bragg’s law.](<https://dictionary.iucr.org/Bragg%27s_law>) | §5 |
| 9 | [Negishi & Walsh, Substitution-Based Analysis of Structural Novelty for Generative Models of Materials (22 June 2026), preprint, abstract and definitions.](<https://arxiv.org/abs/2606.23166>) | 図05、§6 |
| 10 | [Zügner et al., MatterGen2: Inverse design of inorganic materials with up to 100 atoms (10 December 2026), preprint, abstract.](<https://arxiv.org/abs/2612.17224>) | §6 |

#### [測った物性は目的の相に由来するのか](https://features.bussei.jp/ai-discovery/phase-origin/)

Cu₂Sの冷却時の抵抗率を、混相試料、単結晶、水熱合成物の磁化と分けて検討した。図1は13.7/0.006で約2283倍。図2で電圧を反転測定し、図3・4は導電率比1万、断面積比0、1、2％で第二相の電流比が0、99.02、99.51％。図5の異なる試料を合算しない。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Zhu et al., First-order transition in LK-99 containing Cu₂S. Matter (2023), Figs. 1–3, comparison of Cu₂S and two mixtures.](<https://www.sciencedirect.com/science/article/pii/S2590238523005647>) | §1、図01、§2、§3、図03、図04、§4、図05、§5、§6 |
| 2 | [Lee, Kim & Kwon, The First Room-Temperature Ambient-Pressure Superconductor, arXiv:2307.12008 (2023), original claim, preprint.](<https://arxiv.org/abs/2307.12008>) | §1、§5 |
| 3 | [Habamahoro et al., Replication and study of anomalies in LK-99, arXiv:2311.03558 (2023), summary of transport and magnetism, preprint.](<https://arxiv.org/abs/2311.03558>) | §5、§6 |
| 4 | [Puphal et al., Single crystal synthesis, structure, and magnetism of Pb₁₀₋ₓCuₓ(PO₄)₆O. Author manuscript, arXiv:2308.06256v2 (2023), single-crystal controls.](<https://arxiv.org/abs/2308.06256>) | §5、図05、§6 |
| 5 | [Kim et al., A resistivity anomaly at 380 K in reproduced LK-99. Progress in Superconductivity and Cryogenics 25 (2023), abstract.](<https://snu.elsevierpure.com/en/publications/a-resistivity-anomaly-at-380-k-in-reproduced-lk-99/>) | §1、§3、§4 |
| 6 | [Keithley, Low Level Measurements Handbook, chapter 3, four-wire measurements and cancellation of thermoelectric EMFs.](<https://www.tek.com/ko/documents/product-article/keithley-low-level-measurements-handbook---eighth-edition>) | §1、§2、図02 |
| 7 | [NIST, Resistivity and Hall Measurements, sample uniformity and contact geometry.](<https://www.nist.gov/pml/nanoscale-device-characterization-division/popular-links/hall-effect/resistivity-and-hall>) | §2、図02、§3、図03、図04 |
| 8 | [Institute of Physics, Chinese Academy of Sciences (2023), report on Zhu et al., resistivity and susceptibility hysteresis.](<https://english.iop.cas.cn/rh/rp/202311/t20231127_645009.html>) | §4 |
| 9 | [Room-temperature superionic-phase nanocrystals synthesized with a twinned lattice. Nature Communications (2019), bulk and nanocrystalline copper sulphide.](<https://www.nature.com/articles/s41467-019-11229-2>) | §4 |
| 10 | [Teknowijoyo et al., Glassy magnetic freezing of interacting clusters in materials related to the LK-99 family. Physical Review B 114, 014510 (2026), magnetic memory and CuS.](<https://journals.aps.org/prb/abstract/10.1103/k3xs-6hyt>) | 図05、§6 |
| 11 | [Coulomb spin liquid in anion-disordered pyrochlore Tb₂Hf₂O₇. Nature Communications (2017), definition of the Mydosh parameter in the AC susceptibility analysis.](<https://www.nature.com/articles/s41467-017-00905-w>) | §6 |

#### [別の研究室でも同じ試料をつくれるか](https://features.bussei.jp/ai-discovery/replication/)

同じ粉を用いた研究室間比較と、同組成を異なる方法で焼結した研究とを区別した。図1・2の交換試験と直列近似から図3の粒界抵抗比は1−3.9/7、1−11/15で44％と27％。図4は0.30 eVを仮定。288、298、300、308 Kで298 Kに対して0.690、1.000、1.074、1.414倍。図5は試験計画で観測値ではない。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Ohno et al., How Certain Are the Reported Ionic Conductivities of Thiophosphate-Based Solid Electrolytes? An Interlaboratory Study. ACS Energy Letters (2020), range for the fastest conductor and relative deviations.](<https://pubs.acs.org/doi/abs/10.1021/acsenergylett.9b02764>) | §1、図01、§2、§4、図04、図05、§6 |
| 2 | [Kalyk et al., Toward Robust Ionic Conductivity Determination of Sulfide-Based Solid Electrolytes for Solid-State Batteries. Advanced Functional Materials (2026), three cell setups and impedance conditions.](<https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.202509479>) | §1、§2、図01、§3、§6、図05 |
| 3 | [電気化学会誌 Electrochemistry 82（2014）「第3回 固体電解質，全固体二次電池の基礎と評価法」、交流インピーダンス、式(5)。](<https://www.jstage.jst.go.jp/article/electrochemistry/82/12/82_14-12-TE0100/_pdf/-char/en#page=3>) | §2、§3、図02 |
| 4 | [Benchmarking the reproducibility of all-solid-state battery cell performance. Nature Energy (2024), round robin with 21 research groups.](<https://www.nature.com/articles/s41560-024-01634-3>) | 図01、§2、図05、§6 |
| 5 | [Guidelines to correctly measure the lithium ion conductivity of oxide ceramic electrolytes. Journal of Power Sources (2022), impedance measurements.](<https://www.sciencedirect.com/science/article/pii/S0378775322003366>) | §2、§3 |
| 6 | [Aimi et al., High Li-Ion Conductivity in Pyrochlore-Type Solid Electrolyte Li₂₋ₓLa₍₁₊ₓ₎/₃M₂O₆F. Chemistry of Materials 36 (2024), 3717–3725, Fig. 5 and Table 1.](<https://doi.org/10.1021/acs.chemmater.3c03288>) | §3、図02、§4、図03 |
| 7 | [Fujita et al., Synthesis of Pyrochlore-type Li₁.₂₅La₀.₅₈Nb₂O₆F Solid Electrolyte via Spark Plasma Sintering. ACS Materials Letters 8 (2026), 1080, conductivity at 300 K.](<https://doi.org/10.1021/acsmaterialslett.5c01541>) | §4 |
| 8 | [産総研、パイロクロア型酸化物系固体電解質で有機電解液レベルのイオン伝導率を達成（2026年3月11日）、図2と伝導率。](<https://www.aist.go.jp/aist_j/press_release/pr2026/pr20260311/pr20260311.html>) | §4 |
| 9 | [Rapid Crystallization and Kinetic Freezing of Site-Disorder in the Lithium Superionic Argyrodite Li₆PS₅Br. Chemistry of Materials 31 (2019), 10178, cooling-rate comparison.](<https://pubs.acs.org/cmatex/article/31/24/10178/1289013/Rapid-Crystallization-and-Kinetic-Freezing-of-Site>) | §4、図04、§5 |
| 10 | [Chambers et al., Demonstration of the Reproducibility Challenges in the Sintering Behavior of Lithium-Stuffed Garnets in Scaling up Synthesis. Advanced Materials Technologies (2026), two 100 g batches.](<https://advanced.onlinelibrary.wiley.com/doi/10.1002/admt.202501803>) | §5 |
| 11 | [Zeni et al., A generative model for inorganic materials design. Nature 639 (2025), 624–632, Fig. 6 and Supplementary D.10.](<https://www.nature.com/articles/s41586-025-08628-5>) | §6 |

### 第6回　炭素繊維と航空機

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)を使用。Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [炭素繊維の焼成条件は強度をどう変えるか](https://features.bussei.jp/industry/carbonisation/)

PANの耐炎化、炭素化時の昇温と延伸、黒鉛化後の配向を、単繊維強度の長さ依存性と切り分けた。図1・2は反応と層間架橋の模式図。図3はYuらの二段階の比較。図4はKumarらの表1の抜粋。図5は20 mmの4.51 GPaと形状母数6.7から80 mmで3.67 GPa、原報の当てはめは3.82 GPa。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Kim et al., Strengthened PAN-based carbon fibers obtained by slow heating rate carbonization. Scientific Reports 6 (2016), 22988, Methods and Figs. 1–3.](<https://www.nature.com/articles/srep22988>) | §1、§2、図01、§3、図02、§6 |
| 2 | [Multiscale Molecular Orientation in Polyacrylonitrile Precursors for Carbon Fibres. Polymers 18 (2026), 2442, precursor structure and orientation.](<https://www.mdpi.com/2073-4360/18/19/2442>) | §2、図01 |
| 3 | [Gao et al., Tension–Temperature Synergy in Tailoring Surface Polarity and Interfacial Properties. Materials 19 (2026), 3514, sections 2.2–2.3 and matched-modulus comparison.](<https://www.mdpi.com/1996-1944/19/16/3514>) | §2、§4、§6 |
| 4 | [Konstantopoulos et al., Impact of Alternative Stabilization Strategies for the Production of PAN-Based Carbon Fibers. Fibers 8 (2020), 33, stabilisation reactions.](<https://www.mdpi.com/2079-6439/8/6/33>) | §2、図01 |
| 5 | [Yu et al., Draw-Induced Structural Optimization of PAN-Based Carbon Fibers During High-Temperature Carbonization. Nanomaterials 15 (2025), 1335, carbonised and graphitised fibre tensile tests.](<https://www.mdpi.com/2079-4991/15/17/1335>) | §2、§3、§4、図03 |
| 6 | [Decreasing the environmental impact of carbon fibre production via microwave carbonisation (2024), Fig. 2 and Table S2, microscopy and temperature profiles.](<https://link.springer.com/article/10.1007/s42114-024-00853-2>) | §3 |
| 7 | [Kumar et al., Weibull parameters determined from a comprehensive dataset of tensile testing of single carbon fibres. Data in Brief 55 (2024), 110717, sections 3.4–3.5.](<https://orbit.dtu.dk/en/publications/weibull-parameters-determined-from-a-comprehensive-dataset-of-ten/>) | §4、§5、図05、§6 |
| 8 | [Kumar et al. (2024), Table 1, p. 6. Gauge length, Weibull scale and measured failure stress statistics for PYROFIL TRW40 50L.](<https://backend.orbit.dtu.dk/ws/portalfiles/portal/366353189/1-s2.0-S235234092400684X-main.pdf#page=6>) | 図04、§5、図05、§6 |
| 9 | [東レ、世界最高強度の炭素繊維トレカ®T1200を開発（2023年）、基本特性表。](<https://www.toray.co.jp/news/article.html?contentId=8v1e3ays>) | §6 |

#### [繊維と樹脂の界面で力をどう伝えるか](https://features.bussei.jp/industry/fibre-interface/)

一滴の樹脂の引き抜きと、繊維が繰り返し切れる実験で、応力を受け取る側面と張力を担う断面を比べた。図1・2はGaoらの表2と試験原理。図3・4は繊維強度4 GPa、せん断応力40 MPaを仮定。直径4、7、10 µmで臨界長は200、350、500 µm。図5はPérez-Hernándezらの表3。0.299 mmで直線とべき乗の外挿から約71 MPaと105 MPa。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [単一炭素繊維強化プラスチックの繊維破断挙動に及ぼす負荷速度の影響、材料 53（2004）、667、単繊維の破断過程。](<https://www.jstage.jst.go.jp/article/jsms1963/53/6/53_6_667/_article/-char/en>) | §1、§5 |
| 2 | [Pérez-Hernández et al., Effect of Additional Silanization on the Interfacial Shear Strength of Carbon Fibers with an Epoxy/Silanized Graphene Nanoplatelet Coating in an Epoxy Matrix. Journal of Composites Science 10 (December 2026), 673, Figs. 7–8, Table 3 and Eqs. 2–5.](<https://www.mdpi.com/2504-477X/10/12/673>) | §1、§2、§3、§4、図03、図04、§5、図05、§6、§7 |
| 3 | [Ding et al., Enhancing interfacial properties of carbon fiber reinforced epoxy composites. Composites Part B, 108580, single-fibre fragmentation and Eqs. 2–3.](<https://doi.org/10.1016/j.compositesb.2020.108580>) | §1、§4、図03、図04、§5、§7 |
| 4 | [Fiber-Matrix Interface Characterization through the Microbond Test. International Journal of Aeronautical and Space Sciences 13 (2012), 282, microbond mechanics and friction.](<https://oak.go.kr/central/journallist/journaldetail.do?article_seq=11295>) | §2、図01、§3、§4、§6 |
| 5 | [Gao et al., Tension–Temperature Synergy in Tailoring Surface Polarity and Interfacial Properties of High-Modulus PAN-Based Carbon Fibers. Materials 19 (2026), 3514, section 2.3.4, Fig. 9 and Table 2.](<https://www.mdpi.com/1996-1944/19/16/3514>) | §2、図01、§3、図02 |
| 6 | [Kumar et al., Weibull parameters determined from a comprehensive dataset of tensile testing of single carbon fibres. Data in Brief 55 (2024), 110717, gauge length and strength.](<https://orbit.dtu.dk/en/publications/weibull-parameters-determined-from-a-comprehensive-dataset-of-ten/>) | §6 |
| 7 | [Shoya et al., In-situ Tensile and Fatigue Testing for Detection of Interfacial Debonding between Carbon Fibers and Epoxy Matrix by Synchrotron Radiation X-ray Nano-CT. JSCM 47 (2021), 186, abstract and observations around close fibres.](<https://www.jstage.jst.go.jp/article/jscm/47/5/47_186/_article/-char/en>) | §7 |
| 8 | [X-ray nanoimaging of a transversely embedded carbon fiber in epoxy matrix under loading. Scientific Reports (2022), single-fibre geometry and phase contrast.](<https://www.nature.com/articles/s41598-022-12724-1>) | §7 |
| 9 | [Matsuda and Takahashi, Quantitative analysis of interface crack propagation along a single carbon fiber under off-axis cyclic loading using nanoscopic three-dimensional imaging. Composites Science and Technology (2026), 111522, abstract and loading conditions.](<https://doi.org/10.1016/j.compscitech.2026.111522>) | §7 |

#### [航空機の複合材に隠れた層間剝離をどう見つけるか](https://features.bussei.jp/industry/delamination/)

航空機用の炭素繊維積層材で、反射時刻、投影面積、衝撃後の圧縮荷重の違いを説明した。図1〜3は音速3000 m/sで時間差0.1、1、2 µsから深さ0.15、1.50、3.00 mm。図4は投影面積60＋50−20＝90 mm²の例。図5の原表2・3でFULLをREF1と比較。面積は435.8/856.1で49.1％減、最大荷重は58.741/56.337で4.3％増。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Evans et al., Comparison of X-ray Computed Tomography and Ultrasonic C-Scan Techniques and Numerical Modelling of Impact Damage in a CFRP Composite Laminate. Applied Composite Materials, DOI 10.1007/s10443-023-10171-3, sections 2–3.](<https://link.springer.com/article/10.1007/s10443-023-10171-3>) | §1、図04、§5 |
| 2 | [Mohammadkhani et al., Improving Depth Resolution of Ultrasonic Phased Array Imaging to Inspect Aerospace Composite Structures. Sensors 20 (2020), 559, sections 2.2–2.3, Fig. 3.](<https://www.mdpi.com/1424-8220/20/2/559>) | §1、図01、§2、§3、図02、§4、図03、§5、図04、§6 |
| 3 | [Delamination in CFRP and GFRP Composites Under Low- and High-Velocity Impact. Polymers 18 (2026), 3017, comparative review of impact mechanisms and inspection.](<https://www.mdpi.com/2073-4360/18/23/3017>) | §1、§6 |
| 4 | [Evident, An Introduction to Ultrasonic Flaw Detection, Basic Theory, Reflection at a Boundary and attenuation.](<https://ims.evidentscientific.com/en/applications/introductory-ultrasonics/introduction-flaw-detection>) | §1、図01、§2、§4、図04、§5 |
| 5 | [JAXA航空技術部門、構造・複合材料評価試験設備「超音波探傷装置」、探傷方法・試験周波数・走査範囲。](<https://www.aero.jaxa.jp/facilities/composite/facility06.html>) | §2、図01、§6 |
| 6 | [Ma et al., High Precision Detection Method for Delamination Defects in Carbon Fiber Composite Laminates Based on Ultrasonic Technique and Signal Correlation Analysis. Materials 13 (2020), 3840, velocity calibration and Fig. 16.](<https://www.mdpi.com/1996-1944/13/17/3840>) | §3、図02、§4 |
| 7 | [Brauner et al., An Experimental Study on the Effects of Electrospun Nanofiber Interleaves on Impact Damage Response and Compression-After-Impact of CFRP Laminates. Journal of Composites Science 10 (2026), 567, Figs. 2–6 and Tables 1–3.](<https://www.mdpi.com/2504-477X/10/11/567>) | §5、§6、図05 |
| 8 | [ASTM D7137/D7137M-23, Standard Test Method for Compressive Residual Strength Properties of Damaged Polymer Matrix Composite Plates, scope and significance.](<https://store.astm.org/d7137_d7137m-23.html>) | §6 |

## 第6回　第5章の各論

確認日 2027年1月1日。番号は各記事の引用順。原報の数値を抜粋し、代表値を再計算した。模式図や表、操作図は独自に作成し、原図やデータベースを転載していない。公開抄録のみを参照した論文は抄録で確認できる範囲に限り、未査読の数値は暫定的なものとして扱った。資料の利用条件は各原典による。操作図の計算は [chapter-models.mjs](chapter-models.mjs)、検算は [tests/chapter-paper.test.mjs](tests/chapter-paper.test.mjs) を参照。

### 第6回　車載電池と電極製造

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)を使用。Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [電極を速く乾かすと、接着剤はどこへ行くのか](https://features.bussei.jp/industry/electrode-drying/)

乾燥中の黒鉛負極。液の流れと高分子の拡散を、トヨタの特許の厚さ方向の分析、近赤外線による乾燥試験、位置を入れ替えた交流測定と照合した。図1・2は銅箔と結着剤の関係、液の流れと拡散を示す。図3は流速1 µm/s、拡散係数100 µm²/sの仮定。厚さ50、100、200 µmで移流は50、100、200秒、拡散は25、100、400秒。図4は90度剝離で幅0.028 mを12.6、2.4 N/mに掛けて0.3528、0.0672 N。同一電極3本の標準偏差で工程間のばらつきは不明。図5は同じ水量として0.75を0.75、1.04、1.86で割り100、72、40％。11.6秒と19.9秒は高速条件での境目であり、低速区間の長さは差から決められない。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Altvater et al., Application of Multistage Drying Profiles for Accelerated Production of Li-Ion Battery Anodes Using Infrared Radiation. Energy Technology (2024), 2301272, Figs. 3–5, Table 1 and adhesion tests, pp. 4–6, 12.](<https://publikationen.bibliothek.kit.edu/1000169977/152665334#page=5>) | §1、§2、§3、図02、§4、図04、図05、§6 |
| 2 | [日立ハイテク「リチウムイオン電池製造工程と最新技術」、電極製造工程と検査。](<https://www.hitachi-hightech.com/jp/ja/products/manufacturing-related/lithium-battery-solutions/kb/kb_jnl01.html>) | §1、図01、§6 |
| 3 | [トヨタ自動車、特開2015-173035「非水電解質二次電池用の電極の製造方法および製造装置」、図2・5〜7、例1〜3。](<https://patents.google.com/patent/JP2015173035A/ja>) | §1、図01、§2、§4、§6 |
| 4 | [Direct Observation of Carboxymethyl Cellulose and Styrene-Butadiene Rubber Binder Distribution in Practical Graphite Anodes for Li-Ion Batteries (2019), PMID 31613086, adsorption and migration.](<https://pubmed.ncbi.nlm.nih.gov/31613086/>) | §2、図02、§5 |
| 5 | [Zankowski et al., Chemical staining for fundamental studies and optimization of binders in Li-ion battery negative electrodes. Nature Communications (2026), binder mapping, phase inversion and impedance.](<https://www.nature.com/articles/s41467-026-69002-1>) | §3、§5、§6 |
| 6 | [Burger et al., Additive Influence on Binder Migration in Electrode Drying. Energy Technology (2024), 2400057, Fig. 8 and discussion of rate capability.](<https://onlinelibrary.wiley.com/doi/full/10.1002/ente.202400057>) | §2、§3、§6 |
| 7 | [Font et al., Binder migration during drying of lithium-ion battery electrodes. Journal of Power Sources 393 (2018), 177–185, transport model and Péclet number.](<https://pure.port.ac.uk/ws/portalfiles/portal/10322778/Paper_batteries.pdf#page=1>) | §3、図02、図03 |
| 8 | [Morasch et al., Detection of Binder Gradients Using Impedance Spectroscopy and Their Influence on the Tortuosity of Li-Ion Battery Graphite Electrodes. Journal of The Electrochemical Society 165 (2018), A3459, reversed electrodes and Fig. 6.](<https://doi.org/10.1149/2.1021814jes>) | §3、§5、§6 |
| 9 | [Dunne et al., From Experimental Characterisation to Prediction Models of LIB Anode Drying Processes. Batteries 12 (2026), 479, drying rate and critical moisture ratio, Table 3.](<https://www.mdpi.com/2313-0105/12/11/479>) | §4 |

#### [電極を押し固めると、急速充電は難しくなるのか](https://features.bussei.jp/industry/calendering/)

ロールプレス後の黒鉛負極を同じ目付け量で比較。電子伝導、イオンの移動、黒鉛のステージ変化と金属析出を別の測定で照合した。図1・2は銅箔を除外。約6 mAh/cm²を0.016240、0.011847 cmで割ると369、506 mAh/cm³。増加は約37％。図3は液の伝導率1 S/m、膜厚75 µm、空隙率0.20、電流密度5 mA/cm²。屈曲度因子1、4、5で面積抵抗3.75、15、18.75 Ω·cm²、電圧降下18.75、75、93.75 mV。図4の色は説明用。図5はBredekampらの図8と本文に従い、同じ密度内で無加工品と比較。電極の密度が異なる行の値を直接割っていない。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Bredekamp et al., The Influence of Calendering on the Fast Charging Performance of a Graphite Anode Structured by Liquid Injection. Energy Technology (2026), Table 1, Figs. 3 and 8–9, rate tests and relaxation.](<https://onlinelibrary.wiley.com/doi/10.1002/ente.70491>) | §1、§2、図01、図02、§3、図03、§4、§5、図05、§6 |
| 2 | [日立ハイテク「リチウムイオン電池製造工程と最新技術」、電極製造工程の塗工・乾燥とプレス。](<https://www.hitachi-hightech.com/jp/ja/products/manufacturing-related/lithium-battery-solutions/kb/kb_jnl01.html>) | §2、図01、§6 |
| 3 | [Landesfeind et al., Tortuosity Determination of Battery Electrodes and Separators by Impedance Spectroscopy. Journal of The Electrochemical Society 163 (2016), A1373, effective ionic conductivity and symmetric cells.](<https://mediatum.ub.tum.de/doc/1651487/document.pdf#page=1>) | §3、図03、§6 |
| 4 | [Morasch et al., Detection of Binder Gradients Using Impedance Spectroscopy and Their Influence on the Tortuosity of Li-Ion Battery Graphite Electrodes. Journal of The Electrochemical Society 165 (2018), A3459, effects of nonuniform pores.](<https://doi.org/10.1149/2.1021814jes>) | §3、§6 |
| 5 | [「リチウムイオン電池負極用黒鉛材料の電気化学挙動に関する研究」炭素 302（2022）、黒鉛層間への挿入と脱離の電位。](<https://www.jstage.jst.go.jp/article/tanso/2022/302/2022_030205/_article/-char/ja/>) | §4 |
| 6 | [Choi et al., Depth-to-Areal Staging Heterogeneity Preceding Lithium Plating in Graphite Anodes Revealed by Operando Imaging. Advanced Science (2026), porosity series, diffraction and optical microscopy.](<https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.77918>) | §4、図04 |
| 7 | [加治ら「ラミネート型リチウムイオン電池のその場XRD測定」SPring-8/SACLA利用研究成果集 5、67、図2〜5。](<https://user.spring8.or.jp/resrep/?p=8129>) | §4、図04 |
| 8 | [Umegaki et al., Nondestructive High-Sensitivity Detections of Metallic Lithium Deposited on a Battery Anode Using Muonic X-rays. Analytical Chemistry (2020), depth profiling.](<https://doi.org/10.1021/acs.analchem.0c00370>) | §4 |
| 9 | [KEK・豊田中央研究所・大阪大学ほか「リチウムイオン電池電極に析出した金属リチウムをミュオンで検知」（2020年6月16日）、図1・2。](<https://resou.osaka-u.ac.jp/ja/research/2020/20200616_1>) | §4 |
| 10 | [Zankowski et al., Chemical staining for fundamental studies and optimization of binders in Li-ion battery negative electrodes. Nature Communications (2026), binder films before and after calendering.](<https://www.nature.com/articles/s41467-026-69002-1>) | §6 |
| 11 | [「表面被膜存在下における黒鉛電極の反応場に関する研究」炭素 295（2020）、初回充電と界面被膜。](<https://www.jstage.jst.go.jp/article/tanso/2020/295/2020_029510/_article/-char/ja>) | §6 |

#### [電池の寿命は、最初の充電で決まるのか](https://features.bussei.jp/industry/cell-formation/)

NMCと黒鉛の化成。初期の電気量の収支、表面被膜、正極の占有率と残量別のパルス抵抗、製造時と使用時の充電条件を区別した。図1・3は界面と空きの模型。図2はWengらの表1の平均と標準偏差。入れた電気量は2370＋346＝2716、2362＋369＝2731 mAh。損失差23と充電量差15から放電量は8 mAh減少した。図4は室温での抵抗差の絶対値9.7、0.3 mΩに電流の変化幅を掛ける。0.2、0.5、1 Aで差はそれぞれ1.94と0.06、4.85と0.15、9.70と0.30 mV。原論文の図3C、D、G、Hで温度別に残量5％、90％との対応を確認。図5は寿命と化成時間を別々に記載。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Weng et al., Predicting the impact of formation protocols on battery lifetime immediately after manufacturing, Joule 5 (2021), Table 1, Figs. 1–4, S1, S8–S15 and S22](<https://wengandrew.github.io/files/weng2021_formation_lifetime_prediction_joule.pdf>) | §1、§2、図01、§3、図02、§4、図03、§5、図04、§6、図05、§7 |
| 2 | [神山敦、製品評価技術基盤機構「リチウムイオン電池関連製品の製造と安全性」23頁、初充電とエージング](<https://www.nite.go.jp/data/000101539.pdf#page=23>) | §1 |
| 3 | [日立ハイテク「リチウムイオン電池製造工程と最新技術」組立工程⑧・⑨、検査工程](<https://www.hitachi-hightech.com/jp/ja/products/manufacturing-related/lithium-battery-solutions/kb/kb_jnl01.html>) | §7 |
| 4 | [Nedsaengtip et al., Accelerating formation cycle in battery manufacturing, Energy Storage Materials 93, 105613 (2026), abstract and highlights, BMLMP/graphite pouch cells](<https://www.sciencedirect.com/science/article/abs/pii/S2405829726007452>) | §6、図05 |
| 5 | [稲生朱音「表面被膜存在下における黒鉛電極の反応場に関する研究」炭素 295 (2020)、要旨・エッジサイト](<https://www.jstage.jst.go.jp/article/tanso/2020/295/2020_029510/_article/-char/ja>) | §2、図01 |
| 6 | [Weng, Siegel & Stefanopoulou, Differential voltage analysis for battery manufacturing process control, Frontiers in Energy Research 11 (2023), electrode alignment and inaccessible lithium](<https://www.frontiersin.org/journals/energy-research/articles/10.3389/fenrg.2023.1087269/full>) | §3、§4、図03、§7 |
| 7 | [Wood, Li & An, Fast formation cycling for rechargeable batteries, US20210143391A1 (2021), NMC example, shallow charge and discharge steps](<https://patents.google.com/patent/US20210143391A1/en>) | §6 |
| 8 | [Cui et al., Data-driven analysis of battery formation reveals the role of electrode utilization in extending cycle life, Joule 8 (2024), highlights, summary and experimental design](<https://www.sciencedirect.com/science/article/abs/pii/S2542435124003532>) | §6、図05、§7 |
| 9 | [SLAC National Accelerator Laboratory, Researchers discover a surprising way to jump-start battery performance, 29 Aug 2024, first charge and lithium inventory](<https://www6.slac.stanford.edu/news/2024-08-29-researchers-discover-surprising-way-jump-start-battery-performance>) | §6 |
| 10 | [Prakash et al., Cost-aware sequential Bayesian optimal experimental design for lithium-ion battery life testing, Journal of Power Sources 697, 241525 (2027), abstract, five datasets](<https://www.sciencedirect.com/science/article/pii/S0378775326022755>) | §7 |

## 第6回　第6章の各論

確認日 2027年1月1日。番号は各記事の引用順。原報の数値を抜粋し、代表値を再計算した。模式図や表、操作図は独自に作成し、原図やデータベースを転載していない。公開抄録から引用した結果は抄録で確認できる範囲に限った。資料の利用条件は各原典による。操作図の計算は [chapter-models.mjs](chapter-models.mjs)、検算は [tests/chapter-paper.test.mjs](tests/chapter-paper.test.mjs) を参照。

### 第6回　超硬工具と精密加工

表紙は序章と同じ[写真](https://commons.wikimedia.org/wiki/File:JFE_Keihin_Steel_works_%2C_Ohgishima_%2C_Kawasaki_-_panoramio.jpg)を使用。Kaz Ish（2011）、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。画像を切り抜き、紺色を重ねた。各実験の現場を示すものではない。

#### [タングステンと炭素は、なぜ硬い材料をつくるのか](https://features.bussei.jp/industry/tungsten-carbide/)

WCの結合の向きから、刃のどこを押し、どの方位の粒を数えたかまでをつなぐ。炭素2pとタングステン5dの混成を、転位の動きやすさ、分解せん断応力、押込み硬さの順に読む。図1は粉末規格。炭素の質量分率は12.011÷195.851で約6.13％。図2は六つのWと一つのCを描いた局所構造。図3は柱面29 GPa、底面53 GPaに固定し、10、12、16 mNでの面積をそれぞれ0.345と0.189、0.414と0.226、0.552と0.302 µm²とした。図4は1 GPaの単軸圧縮で両角が45度なら0.5 GPa。図5はDe Lucaらの図2と本文を照合。底面から10度以内の25粒と5度以内の10粒は合算しない。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Small-Scale Mechanical Testing of Cemented Carbides from the Micro- to the Nano-Level, Metals 9, 502 (2019), indentation and microcompression](<https://www.mdpi.com/2075-4701/9/5/502>) | §1、§4、§6、§7 |
| 2 | [De Luca et al., Nanomechanical behaviour of individual phases in WC-Co cemented carbides, Materialia (2020), Table 1 and Figs. 2–4, manuscript pp. 6–10](<https://strathprints.strath.ac.uk/73784/1/DeLuca_etal_Materialia_2020_Nanomechanical_behaviour_of_individual_phases_in_WC_Co_cemented_carbides.pdf#page=1>) | §1、図02、§3、§4、図03、§5、§6、図05、§7 |
| 3 | [アライドマテリアル「タングステンカーバイド粉」WC06～WC15の代表仕様、粒度測定法、高温炭化](<https://www.allied-material.co.jp/products/high-melting-point_hard-material-powder/tungsten-carbide-powder.html>) | §2、図01、§7 |
| 4 | [CIAAW, Abridged Standard Atomic Weights, entries 6 (C) and 74 (W)](<https://ciaaw.org/abridged-atomic-weights.htm>) | §2 |
| 5 | [Suetin, Shein & Ivanovskii, Structural, electronic properties and stability of tungsten mono- and semi-carbides, J. Phys. Chem. Solids (2009), structure of h-WC](<https://www.sciencedirect.com/science/article/abs/pii/S0022369708004319>) | §2、§3、図02 |
| 6 | [Sun et al., Spark plasma sintering of binderless tungsten carbide, J. Eur. Ceram. Soc. (2026), 117827, abstract, densification and grain growth](<https://www.sciencedirect.com/science/article/pii/S095522192500648X>) | §2、§7 |
| 7 | [Suetin, Shein & Ivanovskii, Electronic properties of hexagonal tungsten monocarbide WC with 3d impurities from first-principles calculations (2009), Fig. 3 and pp. 6–7, undoped WC](<https://arxiv.org/pdf/0903.5387#page=7>) | §3、図02、§7 |
| 8 | [Jones et al., Micropillar compression of single crystal tungsten carbide, Part 1 (2021), arXiv:2101.04374, orientation and flow stress](<https://arxiv.org/abs/2101.04374>) | §3、§5、図04 |
| 9 | [Tong, Jones & Mingard, Micropillar compression of single crystal tungsten carbide, Part 2 (2021), arXiv:2101.04370, lattice rotation and slip](<https://arxiv.org/abs/2101.04370>) | §3、§5、図04 |
| 10 | [Read et al., Nanoindentation Round Robin on Thin Film Copper on Silicon, NIST, method and interlaboratory variation](<https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=50334#page=4>) | §4 |

#### [硬い粒を金属でつなぐと、なぜ欠けにくくなるのか](https://features.bussei.jp/industry/cobalt-binder/)

WCを支える結合相の広がりと塑性変形を、焼結、き裂の両面を引き戻す力、微小き裂進展、ドリル寿命の順にたどる。図1はJuらの1,430 ℃、20 MPa、5分の比較。Coを質量で3％から8％へ増やすと、硬さは約11％低下、圧痕からの靱性推定値は約44％上昇。図2は液相焼結、図3は連続断面の報告に基づく架橋の模式図。図4は中央き裂の半長5、20、50 µm、形状係数1、1,000 MPaで3.96、7.93、12.53 MPa√m。進展抵抗を10 MPa√mに固定した開始応力は2,523、1,262、798 MPa。図5は不二越の図5・6で形状と被膜をそろえた比較。平均500穴と700穴の比は1.4、深さの差は200×5.5 mmで1.10 m。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [竹村真人「アクアREVOドリルマイクロ専用超硬合金の開発」不二越 NACHI Technical Report 40 B3、図3〜6・表1](<https://www.nachi-fujikoshi.co.jp/dcms_media/other/40B3.pdf>) | §1、§3、図02、§5、§6、図05 |
| 2 | [De Luca et al., Nanomechanical behaviour of individual phases in WC-Co cemented carbides, Materialia (2020), Fig. 2, constrained binder](<https://strathprints.strath.ac.uk/73784/1/DeLuca_etal_Materialia_2020_Nanomechanical_behaviour_of_individual_phases_in_WC_Co_cemented_carbides.pdf#page=1>) | §1、§3 |
| 3 | [Small-Scale Mechanical Testing of Cemented Carbides from the Micro- to the Nano-Level, Metals 9, 502 (2019), binder plasticity and fracture](<https://www.mdpi.com/2075-4701/9/5/502>) | §1、§3 |
| 4 | [Mikado et al., On the short surface fatigue crack growth behavior in a fine-grained WC-Co cemented carbide, Metals 7, 254 (2017), stress intensity and Figs. 8–12](<https://www.mdpi.com/2075-4701/7/7/254>) | §1、§4、§5、図04 |
| 5 | [Ju et al., Effects of Sintering Pressure and Co Content on the Microstructure and Mechanical Performance of WC–Co Cemented Carbides, Metals 15, 930 (2025), method, Eq. 1 and Figs. 12–14](<https://www.mdpi.com/2075-4701/15/9/930>) | §2、図01、図02、§3 |
| 6 | [Samborski et al., Adaptation of Fracture Mechanics Methods for Quality Assessment of Tungsten Carbide Cutting Inserts, Materials 14, 3441 (2021), specimen geometry and bending](<https://www.mdpi.com/1996-1944/14/13/3441>) | §2、§4、§5、図04、§6 |
| 7 | [Serra et al., Evaluation of fracture toughness of γ-phase containing cemented carbides by using through-thickness micronotches, Crystals 15, 279 (2025), notch and indentation methods](<https://www.mdpi.com/2073-4352/15/3/279>) | §2 |
| 8 | [High-hardness and toughness-retaining ultrafine WC-Co cemented carbides, Int. J. Refract. Met. Hard Mater. 136, 107648 (2026), abstract and materials](<https://www.sciencedirect.com/science/article/abs/pii/S0263436825006146>) | §3、§4 |
| 9 | [Limits of hardness enhancement in ultrafine-grained and nanostructured WC–Co cemented carbides, Int. J. Refract. Met. Hard Mater. 139, 107779 (2026), threshold model](<https://www.sciencedirect.com/science/article/abs/pii/S0263436826001290>) | §3 |
| 10 | [Tarragó et al., FIB/FESEM experimental and analytical assessment of R-curve behavior of WC–Co cemented carbides, Materials Science and Engineering A (2015), abstract and introduction](<https://www.sciencedirect.com/science/article/abs/pii/S0921509315302422>) | §4、図03、§5、§6 |

#### [わずか数µmの膜で、工具の寿命をどこまで延ばせるか](https://features.bussei.jp/industry/tool-coatings/)

工具寿命を決めるすくい面と逃げ面の損傷を分け、膜厚と二軸応力、切削熱による分解、摩耗試験を結びつける。図1と図4はRogströmらの図5・6を参照。316Lを毎分220 mで1分間旋削した2組成のTiAlNの吸収スペクトルを比較。図2は切削計算で2.100から1.602 µmへ約23.7％減。膜厚との差は−1.100と+1.398 µm。図3はヤング率400 GPa、ポアソン比0.25、面内応力1と2 GPa。厚さ1、3、10 µmで単位面積あたり1.88と7.50、5.63と22.50、18.75と75.00 J/m²。図5はKashyapらの表1と摩耗試験。100 ℃で0.25 m/s×2,000秒＝500 m、15 Nを掛けて7,500 N·m。

| 番号 | 資料・参照箇所 | 使用した節・図 |
|---:|---|---|
| 1 | [Rogström et al., Structural changes in Ti₁₋ₓAlₓN coatings during turning, Applied Surface Science 612 (2023), §2.1, Figs. 5–6 and analysis of feature F](<https://www.sciencedirect.com/science/article/pii/S0169433222034353>) | §1、図01、§2、§4、図04、§6 |
| 2 | [Abdoos et al., Effect of coating thickness on the tool wear performance of low stress TiAlN PVD coating, Wear (2019), abstract and introduction, CGI turning](<https://www.sciencedirect.com/science/article/pii/S0043164818314686>) | §1、§2、§3 |
| 3 | [Upadhyay et al., Influence of TiAlN coating thickness in dry machining of AISI 1045 steel, Surf. Coat. Technol. (2025), 131496, abstract and introduction](<https://www.sciencedirect.com/science/article/abs/pii/S0257897224011277>) | §1、図01、§2、図02 |
| 4 | [Calaph et al., Experimental tool life and wear analysis of different thickness PECVD TiAlSiN nanocoated cutting tool inserts, Proc. IMechE Part E, online 2022, abstract](<https://journals.sagepub.com/doi/10.1177/09544089221080029>) | §1、§2 |
| 5 | [Kashyap et al., Linking model tribological tests and milling wear via a specific wear rate descriptor for PVD TiN and TiAlN model coatings, Surf. Coat. Technol. 541 (2026), Table 1, Figs. 4 and 16, §2.3](<https://www.sciencedirect.com/science/article/pii/S0257897226009175>) | 図01、§1、§5、図05、§6 |
| 6 | [山西ら「鋼旋削用CVD新材種 AC8020P」住友電工テクニカルレビュー199号（2021年）、51頁、膜構成と表面処理](<https://sumitomoelectric.com/jp/sites/japan/files/2021-07/download_documents/J199-09.pdf#page=1>) | §3、§6 |
| 7 | [Yu & Hutchinson, Delamination of thin film strips, Thin Solid Films (2003), Eqs. 2 and 4, energy density and edge relaxation](<https://groups.seas.harvard.edu/hutchinson/papers/thinfilmstrips.pdf#page=2>) | §3、図03 |
| 8 | [住友電工ハードメタル「鋼・鋳鉄加工用超硬コーティングドリル マルチドリル MDH型」、多層膜と母材側の膜](<https://www.sumitool.com/products/cutting-tools/drills/mdh.html>) | §6 |
| 9 | [住友電工「鋳鉄旋削用コーティング材種 AC4125Kを開発、発売開始」（2023年）、鋳鉄断続加工と圧縮応力](<https://sumitomoelectric.com/jp/press/2023/11/prs143>) | §6 |

## 第7回　記録デバイスと材料設計　序章（2027年1月1日確認）

[スマホで撮った一枚の写真は、どこに残るのか](https://features.bussei.jp/memory/introduction/) ／ [English](https://features.bussei.jp/en/memory/introduction/)

- [Google Research · HDR+ with Bracketing on Pixel Phones (2021), Capture strategy](https://research.google/blog/hdr-with-bracketing-on-pixel-phones/)
- [Micron · uMCP5 with LPDDR5, NAND and an onboard controller (10 March 2020)](https://investors.micron.com/news/press-release/2020/Micron-Samples-the-Industrys-First-uMCP-Product-With-LPDDR5-to-Increase-Performance-and-Battery-Life-in-5G-Smartphones-03-10-2020/default.aspx)
- [キオクシア · QLC技術を採用したUFS 4.1のサンプル出荷（2026年1月28日）、注2～4](https://www.kioxia.com/ja-jp/business/news/2026/20260128-1.html)
- [D. Harris · SRAM, lecture 15, 6T cell and read operation, slides 6–9](https://pages.hmc.edu/harris/class/e158/lect15-sram.pdf#page=6)
- [J. Liu et al. · An Experimental Study of Data Retention Behavior in Modern DRAM Devices, ISCA (2013), Figs. 2 and 7, §4.1](https://people.inf.ethz.ch/omutlu/pub/dram-retention-time-characterization_isca13.pdf)
- [Applied Materials · Liner to form composite high-k dielectric, US20260255618A1 (27 August 2026), DRAM electrodes](https://patents.google.com/patent/US20260255618A1/en)
- [Samsung Semiconductor · High Bandwidth Memory, TSV stacking and bandwidth](https://semiconductor.samsung.com/dram/hbm/)
- [W.-J. Jung & J.-Y. Park · Micromachines 12, 1297 (2021), §§1–2, charge-trap layer](https://www.mdpi.com/2072-666X/12/11/1297)
- [Y. Luo et al. · Improving 3D NAND Flash Memory Lifetime by Tolerating Early Retention Loss and Process Variation, arXiv:1807.05140, §§3 and 4.3, Figs. 2 and 7](https://arxiv.org/pdf/1807.05140)
- [H. Hwang et al. · Nano Convergence 12, 55 (2025), ferroelectric materials and device architectures](https://link.springer.com/article/10.1186/s40580-025-00520-2)
- [imec · SOT-MRAM for high-density last-level cache memory, Fig. 1](https://www.imec-int.com/en/articles/novel-sot-mram-architecture-opens-doors-high-density-last-level-cache-memory-applications)
- [G. Molas & E. Nowak · Applied Sciences 11, 11254 (2021), OxRAM, PCM and STT-MRAM](https://www.mdpi.com/2076-3417/11/23/11254)
- [IBM Research · Barium-ferrite particulate media for high-recording-density tape storage systems (2010)](https://research.ibm.com/publications/barium-ferrite-particulate-media-for-high-recording-density-tape-storage-systems)
- [J. Allison et al. · Laser writing in glass for dense, fast and efficient archival data storage, Nature 650, 606–612 (2026)](https://www.microsoft.com/en-us/research/publication/laser-writing-in-glass-for-dense-fast-and-efficient-archival-data-storage/)
- [K. Suzukiほか · VLSI Symposium 2026, T9-2、キオクシア技術解説（2026年10月27日）、図3(a)](https://www.kioxia.com/ja-jp/rd/technology/topics/topics-97.html)
- [J. Wang et al. · Nanomaterials 13, 638 (2023), Figs. 2, 4–5, effects of charge trapping](https://pmc.ncbi.nlm.nih.gov/articles/PMC9959327/)

写真は [Vidar Løkken, Harddrive platters (2006)](https://commons.wikimedia.org/wiki/File:Harddrive_platters.jpg)（Public domain）。表紙にトリミングと紺色の重ね合わせを施した。本文の図・表は独自の模式図と試算で、原著の文章・画像・原表は転載しない。特許は材料構成の例、メーカーの発表は公表段階と試験条件に限る。図1の撮影例とメモリ構成例は別資料。図2の電子数や膜厚に尺度はない。図3は用途・材料の例で、製造元を特定しない。

画像量は4000×3000画素、1値/画素、12または16ビットを8で割り、十進MBで表示。ビット線の電荷共有は漏れなし、電位差0.5 V、容量比1対9と0.5対9。温度差10 Kで保持時間の比はLiuらの図7の近似係数から exp(−0.498) と exp(−0.625)。最初の100 msは説明用の仮定。Luoらの図7は室温20 ℃、1万回消去・書込後の3D MLCの訂正前の値。図4は仮定した2 msにデータ量（MB）を転送速度（GB/s）で割った値（ms）を足す。実機の遅延測定ではない。図5はSuzukiらの8 Vでのパルス回数の違い。Wangらの10 µsでの振幅依存性と区別した。

## 第7回　第1章 第1節　CPUのすぐそばに、なぜ小さなメモリが要るのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/sram/) ／ [English](https://features.bussei.jp/en/memory/sram/)

- [Intel · Optimization Reference Manual, vol. 2, 356477-050, Sandy Bridge, Tables 2-5 and 2-6](https://cdrdv2-public.intel.com/821614/356477-Optimization-Reference-Manual-V2-050.pdf#page=39)
- [MIT News · Selective memory (2017), tags and cache lookup](https://news.mit.edu/2017/new-high-capacity-data-caches-more-efficient-1023)
- [T.-Y. J. Chang et al. · A 38.1 Mb/mm² SRAM in a 2 nm CMOS nanosheet technology (2025), TSMC research summary](https://research.tsmc.com/page/memory/4.html)
- [E. Grossar et al. · Read Stability and Write-Ability Analysis of SRAM Cells for Nanometer Technologies, IEEE JSSC 41 (2006), §II, Figs. 1–3](https://lirias.kuleuven.be/retrieve/b678ddf6-09eb-46e7-a73d-8c876310fadb)
- [D. Harris · Lecture 15, SRAM, slides 6–9, 6T SRAM cell, read and write](https://pages.hmc.edu/harris/class/e158/lect15-sram.pdf#page=6)
- [B. S. Amrutur · Design and Analysis of Fast Low Power SRAMs (1999), Chapters 4–5, bitline swing and delay](https://vlsiweb.stanford.edu/alum/pdf/9908_Amrutur___Design_And_Analysis_Of_Fa.pdf#page=68)
- [W. Dong et al. · SRAM Dynamic Stability, ICCAD (2008), Figs. 1, 4, wordline pulse width](https://www.cecs.uci.edu/~papers/iccad08/PDFs/Papers/05C.1.pdf)
- [S. O. Toh et al. · Characterization of Dynamic SRAM Stability in 45 nm CMOS, IEEE JSSC 46 (2011), Figs. 16–18, 21–23](https://people.eecs.berkeley.edu/~bora/Journals/2011/JSSC11-11Seng.pdf)
- [S. R. Kola & Y. Li · Nanomaterials 15, 1306 (2025), TiN work-function model and Fig. 10](https://www.mdpi.com/2079-4991/15/17/1306)
- [US20250308584A1 · Flexible SRAM cell assist by combining WL and selective SRAM cell supply (2025), read and write assist embodiments](https://patents.google.com/patent/US20250308584A1/en)
- [R. Takamatsu et al. · 2 nm 37.4 Mbit/mm² dual-rail SRAM, VLSI Symposium 2026, C29.1, abstract](https://doi.org/10.1109/VLSITechnologyandCir65830.2026.11577506)
- [J. Liu et al. · An Experimental Study of Data Retention Behavior in Modern DRAM Devices, ISCA (2013), Figs. 2 and 7, §4.1](https://people.inf.ethz.ch/omutlu/pub/dram-retention-time-characterization_isca13.pdf)

図1はIntelの表2-5・2-6から同一世代の値を抜粋。条件付き平均は4.8、4.4、5.35周期。セル面積から1,000,000/0.021＝約4762万個、密度との比は0.8001。図2・4・5は原理を示す独自模式図。図3は容量20～180 fF、電位差50 mV、電流20 µA。60 fFなら3 fC、150 ps。Tohらの図16の630 psは300 mV差を設けた読み出し破壊試験で、配線遅延との比較はできない。6.8％はKolaらの計算の相対標準偏差。2026年の試作値はC29.1の要旨、特許は設計例。電圧を下げたときの動的電力比は他条件一定で(0.6/0.8)²＝0.5625。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第1章 第2節　DRAMは、なぜ何度も電荷を補うのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/dram/) ／ [English](https://features.bussei.jp/en/memory/dram/)

- [Micron · 8Gb x4, x8, x16 DDR4 SDRAM, MT40A series, Features, p. 1 (8192 cycles)](https://www.mouser.com/catalog/specsheets/Micron_8gb_ddr4_sdram.pdf#page=1)
- [Samsung · 8Gb B-die DDR4 SDRAM, Rev. 2.1 (2017), §14.2, Table 52](https://semiconductor.samsung.com/resources/data-sheet/8G_B_DDR4_Samsung_Spec_Rev2_1_Feb_17-0.pdf#page=59)
- [H. Hassan et al. · ChargeCache, HPCA (2016), DRAM activation and charge sharing, p. 3](https://www.cs.cmu.edu/~gpekhime/Papers/ChargeCache-HPCA16.pdf#page=3)
- [J. Liu et al. · An Experimental Study of Data Retention Behavior in Modern DRAM Devices, ISCA (2013), §§2, 4 and Fig. 7](https://people.inf.ethz.ch/omutlu/pub/dram-retention-time-characterization_isca13.pdf)
- [M. Patel et al. · The Reach Profiler (REAPER), ISCA (2017), §§5.3–5.4, Figs. 3–5](https://people.inf.ethz.ch/~omutlu/pub/reaper-dram-retention-profiling-lpddr4_isca17.pdf#page=5)
- [Y. Choi et al. · In₂O₃/TiN bi-layer electrode for ZrO₂-based metal-insulator-metal capacitor, Applied Surface Science (2025)](https://doi.org/10.1016/j.apsusc.2025.164149)
- [E.-S. Chung et al. · Molybdenum carbide bottom electrodes for continued EOT scaling of DRAM MIM capacitors, Surfaces and Interfaces (2026)](https://doi.org/10.1016/j.surfin.2026.111633)
- [D. Lv et al. · Sandwich-ordered morphotropic phase boundaries decouple permittivity and leakage in Hf₁₋ₓZrₓO₂ capacitors, Chip (2026)](https://doi.org/10.1016/j.chip.2026.100221)
- [US 11031066 B2 · Methods for adjusting memory device refresh operations based on memory device temperature (2021), abstract](https://patents.google.com/patent/US11031066B2/en)
- [Samsung · Power, communication and thermal chip solutions for server DDR5 DIMMs, S2FTD01 temperature sensor](https://semiconductor.samsung.com/news-events/tech-blog/samsungs-power-thermal-and-communication-chip-solutions-for-server-ddr5-dimm-pmic-spd-ts/)

図1は10/(100＋10)×600＝54.55 mV。図2は容量10 fF、許容低下0.20 V、電流12.5、31.25、62.5、125 fAのときの時間が160、64、32、16 ms。図3は機構図。Choiら（+0.8 V）、Chungら（換算膜厚0.9 nm未満）、Lvら（371 K、±0.6 V）の電極・膜の試験を区別した。図4はPatelらの図3～5を読むための仮想例。Liuらの図7の分布短時間側は10 ℃で1−exp(−0.625)＝46.47％短縮。表はMicronの8 Gb DDR4の8192回とSamsungの表52。350 nsを7.8、3.9 µsで割ると4.49、8.97％。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第1章 第3節　HBMは、積み重ねるとなぜ速くなるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/hbm/) ／ [English](https://features.bussei.jp/en/memory/hbm/)

- [Z. Wang et al. · Shuhai: Benchmarking High Bandwidth Memory on FPGAs, FCCM (2020), Tables IV–V, notes 9 and 11](https://wangzeke.github.io/doc/shuhai_fccm_20.pdf#page=1)
- [SK hynix · Creating New Values in DRAM Using Through-Silicon-Via Technology, TSV and in-package HBM](https://news.skhynix.com/en/creating-new-values-in-dram-using-through-silicon-via-technology-for-continued-scaling-in-memory-system-performance-and-capacity/)
- [SK hynix · Volume production of 12-layer HBM3E (2024), die thickness, capacity and assembly](https://news.skhynix.com/en/sk-hynix-begins-volume-production-of-the-world-first-12-layer-hbm3e/)
- [Micron · HBM3E Product Brief, Rev. C (2023), p. 2, 8H and 12H specifications](https://assets.micron.com/adobe/assets/urn%3Aaaid%3Aaem%3Ab710d8f2-7f66-44c1-a234-456e2b986347/original/as/hbm3e-product-brief.pdf#page=2)
- [Samsung Electronics · Commercial HBM4 shipments (2026), data pins, transfer rates and maximum bandwidth per stack](https://news.samsung.com/global/samsung-ships-industry-first-commercial-hbm4-with-ultimate-performance-for-ai-computing)
- [A. Olgun et al. · Understanding the Power Consumption of Modern High Bandwidth Memory, arXiv:2610.14244 (2026), §§4–5, Figs. 11–13](https://arxiv.org/abs/2610.14244)
- [SK hynix · Hybrid Bonding, Tech Note 2, copper and dielectric interfaces](https://news.skhynix.com/en/tech-note-series-ep2/)
- [SK hynix · MR-MUF heat control, mass reflow and epoxy molding compound](https://news.skhynix.com/en/rulebreaker-revolutions-mr-muf-unlocks-hbm-heat-control/)
- [E. P. Hong and S. W. Yoon · Heat Dissipation Improvement Using Plugged Sidewall for Three-dimensional Package of High-stacked HBM, JSTS 26 (2026), Tables 1–2 and Figs. 3–5](https://doi.org/10.5573/JSTS.2026.26.2.97)
- [US 2026/0271308 A1 · Technologies for base die thermal management in high-bandwidth memory systems (2026), Fig. 5](https://patents.google.com/patent/US20260271308A1/en)
- [imec · Thermal modelling of 3D HBM-on-GPU architectures, IEDM (2025)](https://www.imec-int.com/en/press/imec-mitigates-thermal-bottleneck-3d-hbm-gpu-architectures-using-system-technology-co)
- [J. D. C. Little · A Proof for the Queuing Formula L = λ W, Operations Research 9 (1961), 383–387](https://doi.org/10.1287/opre.9.3.383)
- [B. Li et al. · The importance of localized modes spectral contribution to thermal conductivity in amorphous polymers, Communications Physics 5 (2022)](https://doi.org/10.1038/s42005-022-01103-x)

図1は配置を簡略化した断面。図2はデータ線1024/2048本の計算。1本8 Gb/sで1.024/2.048、11.7で1.4976/2.9952、13で1.664/3.328 TB/s。図3はWangら表IV。表Vの425 GB/sは脚注11より13.27×32の推計。10 GB/s×100 ns÷32 B＝31.25件。図4はOlgunらのプレプリント図13の記述から1.2 VのVDDC・VDDQ合算平均。図5はHongら表1、2と図5を踏まえた概念図。熱伝導率比400/0.8＝500、最高温度差113.0−97.4＝15.6 ℃はシミュレーションの差。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第2章 第1節　積み重ねたNANDの深い穴に、どう電子を蓄えるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/3d-nand/) ／ [English](https://features.bussei.jp/en/memory/3d-nand/)

- [Kioxia · What is the 3D Flash Memory “BiCS FLASH”? Fig. 4, batch formation of memory cells](https://www.kioxia.com/en-jp/rd/technology/bics-flash.html)
- [キオクシア、サンディスク・第10世代1 Tb BiCS FLASHの設計開発（ISSCC 2025）、図4](https://www.kioxia.com/ja-jp/rd/technology/topics/topics-83.html)
- [東京エレクトロン・深さ10 µmのメモリチャネルホールエッチング技術（2023年6月9日）、図1](https://www.tel.co.jp/news/product/2023/20230609_001.html)
- [SK hynix · Three-plug manufacturing for 321-layer 1 Tb TLC NAND (2024)](https://news.skhynix.com/en/sk-hynix-starts-mass-production-of-world-first-321-high-nand/)
- [D. Lee and C. Shin · Impact of Stacking-Up and Scaling-Down Bit Cells in 3D NAND on Their Threshold Voltages, Micromachines 13 (2022), Figs. 2–6](https://doi.org/10.3390/mi13071139)
- [C. Wilhelmer et al. · Microscopic origins of electron trapping in amorphous silicon nitride and its role in charge-trap flash memory, J. Phys. Condens. Matter 38 (2026), Figs. 1, 4, 10](https://doi.org/10.1088/1361-648X/ae8b4d)
- [C. Wilhelmer et al. · Over- and Undercoordinated Atoms as a Source of Electron and Hole Traps in Amorphous Silicon Nitride, Nanomaterials 13 (2023), §§2–3](https://doi.org/10.3390/nano13162286)
- [S. Jin et al. · A Highly Scalable Isolated Charge Trap Nitride Layer Implemented in a 176-layer 3D NAND Flash, IEDM (2025)](https://doi.org/10.1109/IEDM50572.2025.11353510)
- [SK hynix Research · 176-layer CTI experiment, IEDM study summary (14 January 2026), Figs. 1–3](https://research.skhynix.com/blog/insights/detail/summary-a-highly-scalable-isolated-charge-trap-nitride-layer-implemented-in-a-176-layer-3d-nand-flash)
- [キオクシア・成膜による電荷蓄積層の分割、F. Kikushimaほか、VLSI Symposium 2026、図2～5](https://www.kioxia.com/ja-jp/rd/technology/topics/topics-95.html)
- [US 2024/0121960 A1 · Three-dimensional memory device containing discrete charge storage elements and methods for forming the same (2024), memory film 50 and storage regions 54](https://patents.google.com/patent/US20240121960A1/en)
- [SK hynix · Inside the Research, CTI for 176-layer 3D NAND, Figs. 1 and 4](https://news.skhynix.com/en/research-inside-ep1/)
- [Analysis of Channel Potential Recovery According to the Back Pattern in 3D NAND Flash Memory, Applied Sciences 13 (2023), §1](https://doi.org/10.3390/app13063388)

図1・3はチャネルから電極への順だけを示す独自断面。図2は1 µm×tan(0.3°)＝5.236 nmで、LeeとShinの設計値56.5−51.5＝5 nmと整合。仮定した障壁3 eV、1 V/nmなら3 nm。図4は平面のガウスの法則から算出し、10¹² cm⁻²＝10¹⁶ m⁻²、電極から1/5/10 nmで0.046/0.232/0.464 V。図5はJinらの図3とKikushimaらの図3、4の別指標。125 ℃・12時間のしきい値変動40%減はSK hynix研究解説に基づき、別指標の高温保持特性改善率と区別。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第2章 第2節　SSDの一つのセルで、どう16段階を見分けるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/nand-flash/) ／ [English](https://features.bussei.jp/en/memory/nand-flash/)

- [キオクシア・フラッシュメモリの大容量化を実現する「多値化技術」とは、図2、5](https://www.kioxia.com/ja-jp/rd/technology/multi-level-cell.html)
- [SK hynix · PQC21 client SSD based on 321-layer QLC NAND (April 2026)](https://news.skhynix.com/en/begin-supply-321-layer-qlc-nand-cssd/)
- [Micron · 245 TB 6600 ION data centre SSD with G9 QLC (5 May 2026)](https://investors.micron.com/news/press-release/2026/Industry-Leading-245TB-Micron-6600-ION-Data-Center-SSD-Now-Shipping/default.aspx)
- [US 12159676 B2 · Memory device and read operation during suspension of program operation thereof (2024), Fig. 9 and Table 4](https://patents.google.com/patent/US12159676B2/en)
- [H. Dang et al. · A Study of Invalid Programming in 3D QLC NAND Flash Memories, HotStorage (2023), §2 and Fig. 1](https://www.hotstorage.org/2023/papers/hotstorage23-final86.pdf#page=6)
- [D. Go et al. · Effect of Noncircular Channel on Distribution of Threshold Voltage in 3D NAND Flash Memory, Micromachines 14 (2023), Figs. 5–6](https://doi.org/10.3390/mi14112007)
- [Random Telegraph Noise in 3D NAND Flash Memories, Micromachines 12 (2021), channel conduction and trap occupancy](https://doi.org/10.3390/mi12060703)
- [Channel Modeling and Quantization Design for 3D NAND Flash Memory, Entropy 25 (2023), threshold distribution models](https://doi.org/10.3390/e25070965)
- [N. Papandreou et al. · Open Block Characterization and Read Voltage Calibration of 3D QLC NAND Flash, IRPS (2020), Figs. 1–3 and 7](https://doi.org/10.1109/IRPS45951.2020.9129620)
- [S. Jang et al. · PAHT: Process-Aware History Tracking for Fast Read Retry in High-Capacity 3D NAND SSDs, Eng 7 (2026), §§2–4](https://doi.org/10.3390/eng7100563)
- [EXPRESS: Exploiting Energy–Accuracy Tradeoffs in 3D NAND Flash Memory for Energy-Efficient Storage, Electronics 11 (2022), §2.2 and Fig. 2](https://doi.org/10.3390/electronics11030424)

図1は4.5 Vを7、15で割った間隔。図2は記事独自のグレイ符号。A列の切替は状態2、4、10への遷移、ほかは各4回。特許は比較回数のみ参照。図3はGoらの図6の突起15 nmで2 µA×0.57＝約1.14 µA。図4は比較の仕組み。図5は等確率・等分散、差300 mV、標準偏差50 mVとして標準正規分布の裾を数値積分。中間で0.13499%、50 mVずらすと1.13909%。Papandreouらの図2は書き換え回数を正規化した一ブロックの例。JangらはTLCでの測定とシステムシミュレーション。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第2章 第3節　書き換えを繰り返すと、どこからデータが消えるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/flash-retention/) ／ [English](https://features.bussei.jp/en/memory/flash-retention/)

- [Micron · 6600 ION NVMe SSD Series Technical Product Specification, Rev. A (September 2026), Table 8 and notes 1–2](https://sg.micron.com/content/dam/micron/global/public/products/storage/ssds/data-center/6600/6600-ion-ssd-technical-product-specification.pdf#page=6)
- [Micron · 245 TB 6600 ION data centre SSD with G9 QLC (5 May 2026)](https://investors.micron.com/news/press-release/2026/Industry-Leading-245TB-Micron-6600-ION-Data-Center-SSD-Now-Shipping/default.aspx)
- [Kioxia · Understanding TBW versus P/E Cycles in Managed Flash Memory, pp. 1–2](https://americas.kioxia.com/content/dam/kioxia/en-us/business/memory/mlc-nand/asset/KIOXIA-TBW-vs-PE-Cycles-Tech-Brief.pdf#page=1)
- [キオクシア「ゼロから学ぶSSD　構造、動作、耐久性のポイント」SNIAセミナー（2025年）14–17頁](https://www.kioxia.com/content/dam/kioxia/ja-jp/business/ssd/asset/SNIA-seminar-202502.pdf#page=17)
- [C. Wilhelmer et al. · Microscopic origins of electron trapping in amorphous silicon nitride and its role in charge-trap flash memory, J. Phys. Condens. Matter 38 (2026), Figs. 1, 4, 10](https://doi.org/10.1088/1361-648X/ae8b4d)
- [J. Kim et al. · Investigation of endurance degradation for 3-D charge trap NAND flash memory with bandgap-engineered tunneling oxide, IEICE Electronics Express 19 (2022), Figs. 1–5, 7–11](https://doi.org/10.1587/elex.19.20220465)
- [Y. Luo et al. · Improving 3D NAND Flash Memory Lifetime by Tolerating Early Retention Loss and Process Variation, arXiv:1807.05140, §§3 and 4.3–4.4, Figs. 7–9](https://arxiv.org/pdf/1807.05140)
- [D. G. Refaldi et al. · Evidence of Widely Distributed Time Constants in the Vertical Charge Loss of 3-D Charge-Trap NAND Flash Memories, IEEE Electron Device Letters (2024), Figs. 2–6](https://doi.org/10.1109/LED.2024.3435345)
- [X. Zheng et al. · Impact of Program–Erase Operation Intervals at Different Temperatures on 3D Charge-Trapping Triple-Level-Cell NAND Flash Memory Reliability, Micromachines 15, 1060 (2024), Figs. 1, 2, 9](https://doi.org/10.3390/mi15091060)
- [G. Nicosia et al. · Distributed Cycling in Charge Trap-Based 3D NAND Arrays: Model and Qualification Tests Implications, IEEE IMW (2023), abstract](https://doi.org/10.1109/IMW56887.2023.10145969)
- [Y. Park and W. Shim · Incremental Pulse-Width Erase (IPWE) Scheme for Fast and Variation-Tolerant GIDL Erase of 3D NAND Flash, Micromachines 17, 399 (2026), Figs. 4–5](https://doi.org/10.3390/mi17040399)
- [US 2024/0370206 A1 · On-die cross-temperature management for a memory device (2024), flag byte embodiments](https://patents.google.com/patent/US20240370206A1/en)

図1はMicron表8の4条件。245.76×0.075＝18.432 TB/日、上限比13.33。100/Aの例は80・40 TB。電流100倍の例では0.20/2、0.30/2 V/dec。図2と3はKimらの解釈と目標しきい値の相対移動を模式化。5万回で14%の減少は図2(e)。図4は同論文図9の二つの傾きを自己規格化、千・一万・二万五千・五万回の順に界面1/7.079/15.426/27.805、膜中1/2.291/3.186/4.089。図5は一定幅を移動する仮想セル。Luoらの図7の時刻は最後の書込から測り、一万秒は2.78時間、百万秒は11.57日。別の素子の24時間保持と、ParkとShimの6.6 msの波形計算を寿命に換算しない。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第3章 第1節　HfO₂の薄膜は、どんな条件で強誘電体になるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/ferroelectric-hafnia/) ／ [English](https://features.bussei.jp/en/memory/ferroelectric-hafnia/)

- [X. Gao et al. · Precise structure and polarization determination of Hf₀.₅Zr₀.₅O₂ with electron ptychography, Nature Communications 17, 2765 (2026), Figs. 1–2, Results (phase fractions, Fig. S9), Discussion and Methods](https://doi.org/10.1038/s41467-026-69514-w)
- [東北大学金属材料研究所「酸化ハフニウム基強誘電体の基礎特性を解明」（2016年）](https://www.imr.tohoku.ac.jp/ja/news/results/detail---id-640.html)
- [T. S. Böscke et al. · Ferroelectricity in hafnium oxide thin films, Applied Physics Letters 99, 102903 (2011), Figs. 1–2](https://doi.org/10.1063/1.3634052)
- [J. P. B. Silva et al. · Roadmap on ferroelectric hafnia- and zirconia-based materials and devices, APL Materials 11, 089201 (2023), phase stability and electrical characterization](https://doi.org/10.1063/5.0148068)
- [S. H. Ko, S.-E. Moon and S. M. Yoon · Synergistic impact of Al₂O₃ capping layer and deposition temperature for enhancing the ferroelectricity of undoped-HfO₂ thin films, Current Applied Physics 71, 1–8 (2025), abstract](https://doi.org/10.1016/j.cap.2024.11.016)
- [G. Kim et al. · Thickness-dependent shift of the ferroelectric composition window in ultrathin Hf₁₋ₓZrₓO₂ thin films, Applied Surface Science, 167125 (2026), highlights and abstract](https://doi.org/10.1016/j.apsusc.2026.167125)
- [S. S. Fields et al. · Origin of Ferroelectric Phase Stabilization via the Clamping Effect in Ferroelectric Hafnium Zirconium Oxide Thin Films, Advanced Electronic Materials (2022), §3](https://doi.org/10.1002/aelm.202200601)
- [US 2024/0349509 A1 · Semiconductor device and method of manufacturing the same (2024), first embodiment, amorphous TiN cap](https://patents.google.com/patent/US20240349509A1/en)
- [T. Onaya et al. · Correlation between ferroelectricity and ferroelectric orthorhombic phase of HfₓZr₁₋ₓO₂ thin films using synchrotron x-ray analysis, APL Materials 9, 031111 (2021), Figs. 1–5](https://doi.org/10.1063/5.0035848)
- [O. Kwon et al. · Quantitative Local Probing of Polarization with Application on HfO₂-Based Thin Films, Small Methods (2021), Fig. 1a](https://doi.org/10.1002/smtd.202100781)

図1はGaoらの極性層だけを抜粋した概念図。式1は同論文Methodsの変位とボルン有効電荷による近似（式番号なし）。図2は34 cos 60°＝17。図3は34fmを計算。f＝0/0.5/0.59/1でm＝1なら0/17/20.06/34、m＝0.8なら0/13.6/16.048/27.2 µC/cm²。17±2では自発分極の幅のみ反映。9視野の面積率を体積率と同一視しない。図4はKimらの結果の要約。Δγ＝0.030 J/m²は仮定で、5/3 nmで6/10 MJ/m³。図5はOnayaらの図2と本文の値。面間隔2.96×0.43＋3.01×0.57＝2.9885 Å。成膜、熱処理、測定を区別。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第3章 第2節　FeRAMは、分極の向きをどう電荷に変えて読むのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/feram/) ／ [English](https://features.bussei.jp/en/memory/feram/)

- [RAMXEED「FAQ」FeRAMの用途、書き換え](https://www.ramxeed.com/jp/faq/)
- [RAMXEED「FeRAMの特徴と原理、基本動作について」図1–8](https://www.ramxeed.com/jp/tech-column/features-of-feram/)
- [J. Okuno et al. · 1T1C FeRAM Memory Array Based on Ferroelectric HZO With Capacitor Under Bitline, IEEE Journal of the Electron Devices Society (2021), Figs. 3, 4, 6, 10–12](https://doi.org/10.1109/JEDS.2021.3129279)
- [O. Kwon et al. · Quantitative Local Probing of Polarization with Application on HfO₂-Based Thin Films, Small Methods (2021), Fig. 1a](https://doi.org/10.1002/smtd.202100781)
- [O. Billoint et al. · Charge-based Sense Demonstration in 1T-1C HZO FeRAM Arrays to Overcome CBL-induced Bank Size Limitations, IEEE IMW (2024), abstract](https://doi.org/10.1109/IMW59701.2024.10536946)
- [CEA-Leti · Engineering 3D HZO ferroelectric capacitors to scale down 22nm embedded FeRAM, IEEE/JSAP VLSI Symposium (2026), T9.4, p. 56](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=57)
- [CEA-Leti · CEA-Leti Scales Ferroelectric RAM to 22nm Node, 15 June 2026, 3D capacitor diameter and aspect ratio](https://www.cea.fr/cea-tech/leti/english/Documents/Press/CEA-Leti_VLSI%20NR_FINAL_12.06.26.pdf#page=1)
- [I. Margolin et al. · Structural changes during wake-up and polarization switching in a ferroelectric Hf₀.₅Zr₀.₅O₂ film, Acta Materialia 284, 120590 (2025), in situ diffraction and conclusions](https://doi.org/10.1016/j.actamat.2024.120590)
- [Z. Zhang et al. · Phase Transformation Driven by Oxygen Vacancy Redistribution as the Mechanism of Ferroelectric Hf₀.₅Zr₀.₅O₂ Fatigue, Advanced Electronic Materials (2024), Figs. 1, 2 and 4](https://doi.org/10.1002/aelm.202300877)
- [Huawei · 1T1C 3D HZO FeRAM with High Retention (>125 °C) and High Endurance (>1E13) for Embedded Nonvolatile Memory Application, VLSI Symposium (2025), T6-5, abstract](https://doi.org/10.23919/VLSITechnologyandCir65189.2025.11074853)
- [IEEE/JSAP · Technical Highlights from the 2025 Symposium on VLSI Technology and Circuits, T6-5, test conditions](https://www.vlsisymposium.org/wp-content/uploads/EN09_Technical-Tip-Sheet-VLSI-2025_EN_fin-1.pdf#page=6)
- [A. Al-Zein et al. · Zr-shift at the origin of the exceptional piezoelectric properties of PbZr₀.₅₂Ti₀.₄₈O₃, Physical Review B 81, 174110 (2010), abstract](https://doi.org/10.1103/PhysRevB.81.174110)

図1はOkunoらの図3〜4の回路動作を簡略化。図2は10 ns×6 µA÷2＝30 fCの仮想例。式1はPUNDの電流差の積分。図3は大面積素子の2Pr≈40 µC/cm²を0.4 µm²へ仮定して160 fC。100/250/300/500 fFで差1.6/0.64/0.533/0.32 V、余裕は半分。0.41 V超は同論文図10、11の下限表現。図4・5はT9.4。d＝60 nm、h/d＝17、側面比68。占有面積規格化の1,100 µC/cm²×0.0028 µm²＝30.8 fC。別の回路の容量なら30.8÷250＝0.1232 V。初期活性化と疲労は別試料、T6-5はアレイの試験回数。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第3章 第3節　FeFETのしきい値が動いたら、分極も変わったのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/fefet/) ／ [English](https://features.bussei.jp/en/memory/fefet/)

- [A. Das et al. · Endurance Paradox in Hafnium-Oxide-Based Silicon-Channel Ferroelectric Transistors, ACS Applied Materials & Interfaces 18, 27823–27835 (2026), Figs. 2–7 and Fig. S6](https://doi.org/10.1021/acsami.6c05258)
- [M. M. Dahan et al. · Origin of charges in bulk Si:HfO₂ FeFET probed by nanosecond polarization measurements, Microelectronic Engineering 296, 112284 (2025), abstract and device structure](https://doi.org/10.1016/j.mee.2024.112284)
- [A. Das et al. · Quantifying Endurance-Driven Loss of Polarization-to-Channel Charge Coupling in HfO₂-Based Ferroelectric Field-Effect Transistors, ACS Applied Electronic Materials 8, 7271–7278 (2026), Figs. 1–3, Eqs. 6, 7 and 15–17](https://doi.org/10.1021/acsaelm.6c01293)
- [O. Kwon et al. · Quantitative Local Probing of Polarization with Application on HfO₂-Based Thin Films, Small Methods (2021), Fig. 1a](https://doi.org/10.1002/smtd.202100781)
- [J. P. B. Silva et al. · Roadmap on ferroelectric hafnia- and zirconia-based materials and devices, APL Materials 11, 089201 (2023), phase stability and electrical characterization](https://doi.org/10.1063/5.0148068)
- [J. Wang, D. N. Mueller and E. J. Crumlin · Recommended strategies for quantifying oxygen vacancies with X-ray photoelectron spectroscopy, Journal of the European Ceramic Society (2024), 116709](https://doi.org/10.1016/j.jeurceramsoc.2024.116709)
- [S. Ma et al. · Investigating Read-After-Write Delay in Ferroelectric FET with Gate-Side Injection, IEEE IRPS (2025), abstract](https://doi.org/10.1109/IRPS48204.2025.10983406)
- [キオクシア「界面層へのメタル添加により電荷トラップと分極を制御した高サイクル耐性FeFET」図1–3、鈴木らのIEDM 2023発表35-5](https://www.kioxia.com/ja-jp/rd/technology/topics/topics-67.html)
- [US 12,200,942 B2 · Methods of operating ferroelectric (Fe) FET based non-volatile memory circuits and related control circuits (2025), claims 1 and 2](https://patents.google.com/patent/US12200942B2/en)
- [R. Entner · Charge Pumping Method, TU Wien, doctoral thesis, §4.1](https://www.iue.tuwien.ac.at/phd/entner/node17.html)

図1〜3は電荷の位置、一定電流法、PUNDの測定端子を模式化。図2は0.9−0.1＝0.8、0.55−0.45＝0.10 V。本文の式2、3、4はDasら（ACS Applied Electronic Materials 2026）の式7、6（絶対値）、15に対応。3と6の直列合成は2 µF/cm²。図4、5は同報の図1〜3、式16、17に基づく概算。0.09/0.71＝12.68%、0.09/12＝0.75%。10、12、15、20 µC/cm²での固定比予測は0.355、0.426、0.5325、0.710 µC/cm²。測定誤差は含めない。2報のストレス時間、別素子の電圧を区別。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第3章 第4節　数nmの膜を通る電流で、分極の向きがわかるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/ferroelectric-tunnelling/) ／ [English](https://features.bussei.jp/en/memory/ferroelectric-tunnelling/)

- [Z. Sun et al., High-resistance-state tunneling in 25 nm TiOₓ/Y-doped HfO₂/Pt nanocrossbar ferroelectric tunnel junctions. Nanoscale 18, 2525–2535 (2026), Figs. 3–6 and Experimental methods.](https://doi.org/10.1039/D5NR04010H)
- [東京科学大学・JST「強誘電トンネル接合メモリーのTER比は微細化により向上」（2026年1月7日）、図1–3。](https://www.jst.go.jp/pr/announce/20260107/index.html)
- [M. Y. Zhuravlev et al., Giant electroresistance in ferroelectric tunnel junctions. Physical Review Letters 94, 246802 (2005), asymmetric screening model.](https://doi.org/10.1103/PhysRevLett.94.246802)
- [Z. Sun et al., Supporting information for High-resistance-state tunneling (2026), Fig. S5, p. 6. Fit to a junction of 896 nm² at 300 K.](https://www.rsc.org/suppdata/d5/nr/d5nr04010h/d5nr04010h1.pdf#page=6)
- [J. G. Simmons, Generalized formula for the electric tunnel effect between similar electrodes separated by a thin insulating film. Journal of Applied Physics 34, 1793–1803 (1963), rectangular barriers.](https://doi.org/10.1063/1.1702682)
- [A. Chanthbouala et al., A ferroelectric memristor (2012), author manuscript, Fig. 1b. Domain imaging and parallel conductance.](https://arxiv.org/abs/1206.3397)
- [M. Cervo Sulzbach et al., Unraveling ferroelectric polarization and ionic contributions to electroresistance in epitaxial Hf₀.₅Zr₀.₅O₂ tunnel junctions. Advanced Electronic Materials 6, 1900852 (2020), Figs. 2–3.](https://doi.org/10.1002/aelm.201900852)
- [M. Cervo Sulzbach et al., Polarization and resistive switching in epitaxial 2 nm Hf₀.₅Zr₀.₅O₂ tunnel junctions. ACS Applied Electronic Materials 3, 3657–3666 (2021), thickness comparison.](https://doi.org/10.1021/acsaelm.1c00604)
- [J. You et al., Tunable switching mechanisms in HfZrO₂-based tunnel junctions for high-performance synaptic arrays. Advanced Science (2026), Fig. 1 and dual switching in the Ti stack.](https://doi.org/10.1002/advs.202516478)

図1の極性は原著図4、図2は図S5。図3は式1のκ＝3.66 nm⁻¹を用いた指数項のみ。Δd＝0、0.35、0.48、0.70 nmで1、12.96、33.57、168.0倍。9 Kと300 KでE＝20 meVの熱活性化電流比は1.37×10⁻¹¹。図4は原著図5の説明の電流のみで再計算（3800/780、800/0.36）。同論文の方法では百分率、本文では倍率が使われ、図3d付近の絶対抵抗の組は商が48となり2,200倍と整合しないため採用しない。896 nm²は図3c、624 nm²と約41,300 nm²は図5から。図5は1000×0.01＋0.99＝10.99の仮定計算。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第4章 第1節　MRAMは、磁石の向きをどう読み取るのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/magnetic-tunnel-junction/) ／ [English](https://features.bussei.jp/en/memory/magnetic-tunnel-junction/)

- [ルネサス エレクトロニクス「高性能マイコン向けに、200MHz超の高速ランダムアクセス読み出し、10.4MB/sの高速書き換えを実現したロジック混載MRAMマクロを開発」（2024年）、高速読み出し技術。](https://www.renesas.com/ja/about/newsroom/renesas-develops-embedded-mram-macro-achieves-over-200mhz-fast-random-read-access-and-104-mbs-fast)
- [湯浅新治・片山利一「MgO（001）トンネル障壁のトンネル磁気抵抗効果と界面状態」表面科学28、15–21（2007年）、図1と第1.2節。](https://www.jstage.jst.go.jp/article/jsssj/28/1/28_1_15/_pdf)
- [S. Ikeda et al., A perpendicular-anisotropy CoFeB–MgO magnetic tunnel junction. Nature Materials 9, 721–724 (2010), device dimensions and TMR.](https://doi.org/10.1038/nmat2804)
- [A. Imai et al., Ultrafast flash lamp annealing of magnetic tunnel junctions. npj Spintronics 4, 20 (2026), Figs. 2–4 and Methods, MR measurements.](https://doi.org/10.1038/s44306-026-00145-z)
- [M. Julliere, Tunneling between ferromagnetic films. Physics Letters A 54, 225–226 (1975), spin conservation and conductance.](https://doi.org/10.1016/0375-9601(75)90174-7)
- [W. H. Butler et al., Spin-dependent tunneling conductance of Fe|MgO|Fe sandwiches. Physical Review B 63, 054416 (2001), Figs. 7–8, 11.](https://doi.org/10.1103/PhysRevB.63.054416)
- [産業技術総合研究所「巨大なTMR（トンネル磁気抵抗）効果の発生メカニズムを実証」（2004年11月1日）、図4。](https://www.aist.go.jp/aist_j/press_release/pr2004/pr20041101/pr20041101.html)
- [T. Scheike et al., 631% room temperature tunnel magnetoresistance with large oscillation effect in CoFe/MgO/CoFe(001) junctions. Applied Physics Letters 122, 112404 (2023), thickness and temperature dependence.](https://doi.org/10.1063/5.0145873)
- [大阪大学・東北大学「閃光で一瞬！スピンデバイスを作る」（2026年5月13日）、実験方法と研究成果。](https://www.tohoku.ac.jp/japanese/2026/05/press20260513-01-MTJ.html)

図1は相対磁化、図2はJulliereのスピン保存を模式化。式1〜3は低抵抗基準で、原著の電流減少率とは分母が異なる。10/6−1＝2/3。図3はButlerらの垂直入射のΔ₁だけ。図4は今井らの図2〜4とMethods。33×2＋32×50＝1666 ms、実点灯33×10×10 µs＝3.3 ms。図5は式4に157 µm²、10 mVと報告された範囲を入れた下限試算。平行43.61 µA、反平行はTMR比0、33、56、60、97、120%で58.15、43.72、37.27、36.34、29.52、26.43 µA。実分布、製品電流ではない。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第4章 第2節　電流で磁化を反転させるには、何が必要か（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/stt-mram/) ／ [English](https://features.bussei.jp/en/memory/stt-mram/)

- [C. Garg et al., Ferrimagnetic Heusler tunnel junctions with fast spin-transfer torque switching enabled by low magnetization. Nature Nanotechnology 20, 360–365 (2025), Figs. 3e and 4 and Methods.](https://doi.org/10.1038/s41565-024-01827-7)
- [M. D. Stiles and A. Zangwill, Anatomy of spin-transfer torque. Physical Review B 66, 014407 (2002), transverse spin current.](https://doi.org/10.1103/PhysRevB.66.014407)
- [D. C. Ralph and M. D. Stiles, Spin transfer torques. Journal of Magnetism and Magnetic Materials 320, 1190–1216 (2008), §§3–4, author manuscript.](https://arxiv.org/abs/0711.4608)
- [J. Igarashi, B. Jinnai et al., Single-nanometer CoFeB/MgO magnetic tunnel junctions with high-retention and high-speed capabilities. npj Spintronics (2024), Figs. 1–3, 5 and Methods.](https://doi.org/10.1038/s44306-023-00003-2)
- [東北大学「省エネ半導体の切り札STT-MRAMの極限微細化技術を確立」（2024年1月11日）、図1–3。](https://www.tohoku.ac.jp/japanese/newimg/pressimg/tohokuuniv-press20240111_01web_stt.pdf)
- [A systematic assessment of W-doped CoFeB single free layers for low power STT-MRAM applications. Electronics 10, 2384 (2021), Arrhenius retention model and breakdown measurements.](https://doi.org/10.3390/electronics10192384)
- [C. Safranski et al., Reliable sub-nanosecond MRAM with double spin-torque magnetic tunnel junctions. VLSI Technology and Circuits (2022), conference abstract, IBM Research.](https://research.ibm.com/publications/reliable-sub-nanosecond-mram-with-double-spin-torque-magnetic-tunnel-junctions)
- [P. Das et al., Exploring the role of interfacial Dzyaloshinskii–Moriya interaction in write error rate anomalies of spin-transfer torque magnetic tunnel junctions. npj Spintronics 4, 18 (2026), micromagnetic simulations.](https://doi.org/10.1038/s44306-026-00137-z)
- [University of Wisconsin–Madison, Statistics 371, Ch. 13, p. 7. Exact one-sided binomial upper bound for zero events.](https://pages.stat.wisc.edu/~wardrop/courses/371chapter13sum15.pdf#page=7)
- [H. X. Yang et al., First-principles investigation of the very large perpendicular magnetic anisotropy at Fe|MgO and Co|MgO interfaces. Physical Review B 84, 054401 (2011), orbital hybridization and oxidation.](https://doi.org/10.1103/PhysRevB.84.054401)

図1はスピン横成分の模式図。図2・3は五十嵐らの代表例で、Δ＝34と37を仮の試行時間1 nsで換算すると6.75日と135.64日。図4はGargらの方法を簡略化。原著図4b,dの規格化電流密度を1 nsで比較し、1.85/1.38＝1.34。6.05 MA/cm²、直径30 nmを仮定し円面積で換算して59.0、79.1 µA。図5は観測ゼロ、固定回数Nで(1−p)ᴺ＝0.05を解く。100万、500万、1000万回なら片側上限2.996、0.599、0.300 ppm。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第4章 第3節　書く配線と読む配線を分けると、何が変わるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/sot-mram/) ／ [English](https://features.bussei.jp/en/memory/sot-mram/)

- [T. V. A. Nguyen et al., Low write power and field-free sub-ns write speed SOT-MRAM cell with design technology of canted SOT structure and magnetic anisotropy for NVM. IEEE IMW (2025), conference abstract.](https://doi.org/10.1109/IMW61990.2025.11026972)
- [東北大学「次世代型磁気メモリSOT-MRAMの書き込み電力35％減に成功」（2025年5月20日）、図1〜3と表1。](https://www.tohoku.ac.jp/japanese/newimg/pressimg/tohokuuniv-press20250520_01_mram.pdf)
- [V. Krizakova et al., Spin-orbit torque switching of magnetic tunnel junctions for memory applications. Journal of Magnetism and Magnetic Materials 562, 169692 (2022), torque geometry and Fig. 7.](https://doi.org/10.1016/j.jmmm.2022.169692)
- [L. Liu et al., Spin torque switching with the giant spin Hall effect of tantalum. Science 336, 555–558 (2012), three-terminal device, author manuscript.](https://arxiv.org/abs/1203.2875)
- [C.-F. Pai et al., Spin transfer torque devices utilizing the giant spin Hall effect of tungsten. Applied Physics Letters 101, 122404 (2012), resonance and switching, author manuscript.](https://arxiv.org/abs/1208.1711)
- [J. Yoon et al., Energy efficiency analysis of spin–orbit torque MRAM using composition dependent resistivity and spin Hall angle in Pt/W multilayer structure. APL Materials 13, 021101 (2025).](https://doi.org/10.1063/5.0250349)
- [H. Wang et al., Practical design rules for easy-axis engineering in field-free in-plane SOT-MRAM cells. Applied Physics Letters (2026), layout-aware micromagnetic calculations.](https://doi.org/10.1063/5.0328334)
- [J-GLOBAL、IMW 2025講演の抄録（文献ID 202502292535721345）、0.8 nsでの誤り率と電流密度。](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202502292535721345)
- [E. Grimaldi et al., Single-shot dynamics of spin–orbit torque and spin transfer torque switching in three-terminal magnetic tunnel junctions. Nature Nanotechnology 15, 111–117 (2020), Figs. 1–3 and Supplementary Note 5.](https://doi.org/10.1038/s41565-019-0607-7)
- [imec, SOT-MRAM for high-density last-level cache memory. Device architecture and selection circuitry.](https://www.imec-int.com/en/articles/novel-sot-mram-architecture-opens-doors-high-density-last-level-cache-memory-applications)
- [Y. Xiang et al., SOT-MRAM bitcell scaling with BEOL read selectors. IEEE Transactions on Electron Devices (2025), cell layout study at a representative 7 nm node.](https://doi.org/10.1109/TED.2025.3617043)

図1～3は3端子、スピンホール効果、楕円の投影を模式化。図4は東北大学の表1。断面積換算(953/1068)/(12.4/23.6)＝1.698。0.64×1068×0.35＝239.232、0.46×953×0.35＝153.433 fJと公表値を区別。図5は0.8 ns、WER＝10⁻⁴の電流密度比だけを引用。仮想の幅比1、1.7、2.5で電流57、96.9、142.5%、配線発熱32.49、55.233、81.225%。駆動回路は含まない。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第5章 第1節　酸化物の中に、どう電流の通り道ができるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/reram/) ／ [English](https://features.bussei.jp/en/memory/reram/)

- [早川幸夫ほか「セキュリティLSI向け高速・低消費電力ReRAM」パナソニック技報63巻2号（2017年）、図1・2・5・6・8。](https://tech.panasonic.com/jp/phd/pdf/technology-journal/v6302/p0112.pdf)
- [ヌヴォトン テクノロジージャパン「不揮発性メモリReRAMとそのCiM応用」応用物理学会関西支部講演資料（2025年）、図1。](https://jsap-kansai.jp/wp-content/uploads/2025/06/0bbd3d413137373d68615ce00a1c8b2a.pdf#page=12)
- [M. Abedin et al., Material to system-level benchmarking of CMOS-integrated RRAM with ultra-fast switching for low power on-chip learning. Scientific Reports 13 (2023), Fig. 4b and forming conditions.](https://doi.org/10.1038/s41598-023-42214-x)
- [W. Sun et al., Atomic-scale mechanisms of multi-resistance states in HfOₓ-based RRAM. Advanced Science 13, e18252 (2026), Figs. 1–5 and §§4.1–4.6.](https://doi.org/10.1002/advs.202518252)
- [Flynn-Hepford et al., Direct visualization of charge migration in bilayer tantalum oxide films by multimodal imaging. Advanced Electronic Materials (2024), Fig. 3 and supporting Figs. S7–S9.](https://doi.org/10.1002/aelm.202300589)
- [S. Deshmukh et al., Direct measurement of nanoscale filamentary hot spots in resistive memory devices. Science Advances 8, eabk1514 (2022), Figs. 3–4 and Supplementary Section S6.](https://doi.org/10.1126/sciadv.abk1514)
- [M. West et al., Thermal environment impact on HfOₓ RRAM operation. Journal of Applied Physics (2023), surface thermometry and modeling of the first reset pulse.](https://doi.org/10.1063/5.0145201)
- [J. You et al., Tunable switching mechanisms in HfZrO₂-based tunnel junctions for high-performance synaptic arrays. Advanced Science (2026), Fig. 1 and dual switching in the Ti stack.](https://doi.org/10.1002/advs.202516478)
- [Z. Sun et al., High-resistance-state tunneling in 25 nm TiOₓ/Y-doped HfO₂/Pt nanocrossbar ferroelectric tunnel junctions. Nanoscale 18, 2525–2535 (2026), Figs. 3–6 and Experimental methods.](https://doi.org/10.1039/D5NR04010H)

図1～4は酸素のサイト移動、Abedin図4b、W. Sunの断面観察、熱の広がり。酸素原子分率xの両端を1−x/[2(1−x)]に代入しても原著の空孔率は再現しないため、EELSの原子百分率だけを採用。表面の熱像からの直径はモデル推定。図5は一様な円柱発熱の仮定。直径dをnmで入れると800/(πd²) × 10²⁰ W/m³、4 nmで15.92、13 nmで1.51。比は10.56。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第5章 第2節　交差した配線から、一つのセルだけをどう選ぶのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/selectors/) ／ [English](https://features.bussei.jp/en/memory/selectors/)

- [キオクシア「64 GbitクロスポイントMRAMにおける信頼性の高いセル動作」（2025年4月）、図1・2。H. AikawaらのIEDM 2024報告に基づく。](https://www.kioxia.com/ja-jp/rd/technology/topics/topics-80.html)
- [キオクシア「国際会議IEDM 2024において3件の論文が採択」（2024年10月）、発表2。](https://www.kioxia.com/ja-jp/about/news/2024/20241021-1.html)
- [S. Kim et al., Numerical study of read scheme in one-selector one-resistor crossbar array. Solid-State Electronics 114, 80–86 (2015), Figs. 1–3.](https://doi.org/10.1016/j.sse.2015.08.001)
- [Ban et al., Advances in ovonic threshold switch selector technologies for storage class memory. Advanced Electronic Materials (2025), Fig. 2.](https://doi.org/10.1002/aelm.202400665)
- [Jaafar et al., Integrated ovonic threshold switching selector and resistive switching memory 1S1R in electrodeposited ZnTe thin films. Advanced Materials Technologies (2025), Figs. 3 and 6.](https://doi.org/10.1002/admt.202500168)
- [L. Wang et al., Performance improvement of GeTeₓ-based ovonic threshold switching selector by C doping. IEEE Electron Device Letters 42, 688–691 (2021), Fig. 3e.](https://doi.org/10.1109/LED.2021.3064857)
- [J. Keukelier et al., Study of the temperature dependent trap-dominated conduction in GeSe and GeSe₂ Ovonic threshold switching selectors. Journal of Applied Physics 138, 135101 (2025), Eq. 1 and temperature series.](https://doi.org/10.1063/5.0279599)
- [W.-X. Song et al., Non-Arrhenius threshold switching by field-driven dipolar ordering. Nature Communications 17, 6404 (2026), Figs. 1–3.](https://doi.org/10.1038/s41467-026-72970-z)
- [H. K. Seo et al., Selector-only-memory device using chalcogenide thin film in a 4k crossbar array. Materials Science and Engineering R 168, 101169 (2026).](https://doi.org/10.1016/j.mser.2025.101169)
- [SanDisk Technologies, Cross-point array leakage compensation. US 12,825,330 B2 (8 December 2026), background and claims 1–4.](https://patents.google.com/patent/US12825330B2/en)

図1～3は等価回路、電位固定、ZnTe直列実験の動作を模式化。浮遊端で4×4なら三群の合成抵抗はr/3+r/9+r/3＝7r/9、0.3 Vで38.87または30.39 µA。図4 Wang図3e。図5はVth/2での測定範囲を借りて(N−1)iを試算、1,024行で2.046と5.115 µA。実配線のV/2と区別。電場0.04 V/Å＝0.4 V/nm。10 fF×1 V÷0.1 ns＝100 µAは独自の仮定。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第5章 第3節　電流で溶かした合金を、どうガラスに変えるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/phase-change-switching/) ／ [English](https://features.bussei.jp/en/memory/phase-change-switching/)

- [M. Salinga et al., Monatomic phase change memory. Nature Materials 17, 681–685 (2018), Figs. 2b–d and 3a.](https://doi.org/10.1038/s41563-018-0110-9)
- [STMicroelectronics, Stellar P3E automotive microcontroller announcement (10 February 2026), xMemory section.](https://newsroom.st.com/media-center/press-item.html/p4749.html)
- [K. Stern et al., Temperature-dependent thermal resistance of phase change memory. Applied Physics Letters 120, 113501 (2022), Figs. 1–4.](https://doi.org/10.1063/5.0081016)
- [K. Konstantinou et al., Revealing the intrinsic nature of the mid-gap defects in amorphous Ge₂Sb₂Te₅. Nature Communications 10, 3065 (2019).](https://doi.org/10.1038/s41467-019-10980-w)
- [K. Stern et al., Uncovering phase change memory energy limits by sub-nanosecond probing of power dissipation dynamics. Advanced Electronic Materials 7, 2100217 (2021), Figs. 1–4.](https://doi.org/10.1002/aelm.202100217)
- [X. Wu, A. I. Khan et al., Novel nanocomposite-superlattices for low energy and high stability nanoscale phase-change memory. Nature Communications (2024), Fig. 1c,d.](https://doi.org/10.1038/s41467-023-42792-4)
- [O. Abou El Kheir and M. Bernasconi, Million-atom simulation of the set process in phase change memories at the real device scale. Advanced Electronic Materials (2025), Figs. 2–4, simulations A and B.](https://doi.org/10.1002/aelm.202500110)
- [Gao et al., Self-limited switching femtojoule-class RESET energy estimate in deep-confine In-doped Sb₂Te₃ phase-change memory. Advanced Electronic Materials (2026), Figs. 3–4 and §4.4.](https://doi.org/10.1002/aelm.70552)
- [W. Zhang et al., Designing crystallization in phase-change materials for universal memory and neuro-inspired computing. Nature Reviews Materials 4, 150–168 (2019), nucleation and growth.](https://doi.org/10.1038/s41578-018-0076-x)

図1、2、4は電流経路、温度の遅れと結晶化の模式図。図3は熱容量・熱抵抗一定の仮定で潜熱を除く。1 ns後は381、664 K。800→500 Kはτ ln(500/200)。図5はGSTセット計算A/Bの比較。15 fJはGao §4.4の電圧からの推定。Sb 100 K、GST、超格子、In添加セルの条件を区別。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第5章 第4節　相変化メモリは、なぜ書いた情報が変化するのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/phase-change-memory/) ／ [English](https://features.bussei.jp/en/memory/phase-change-memory/)

- [R.-G. Nir-Harwood et al., Drift of Schottky barrier height in phase change materials. ACS Nano 18, 8029–8037 (2024), Figs. 1–5, 8 and Table 1.](https://doi.org/10.1021/acsnano.3c11019)
- [Ballmaier et al., Resistance drift of phase change materials beyond the power law. Advanced Electronic Materials (2025), Figs. 1–4.](https://doi.org/10.1002/aelm.202400905)
- [X. Wang et al., Amorphous phase-change memory alloy with no resistance drift. Nature Materials 25, 456–462 (2026), Figs. 1–3 and Extended Data Fig. 3.](https://doi.org/10.1038/s41563-025-02361-0)
- [Xi’an Jiaotong University, XJTU’s CAID team publishes research in Nature Materials (1 October 2025), CrTe₃ film design and testing.](https://en.xjtu.edu.cn/2025-10/01/c_1133365.htm)
- [K. Konstantinou et al., Revealing the intrinsic nature of the mid-gap defects in amorphous Ge₂Sb₂Te₅. Nature Communications 10, 3065 (2019).](https://doi.org/10.1038/s41467-019-10980-w)
- [K. Li et al., Reversing amorphous aging associated with resistance drift in phase-change memory via atomistic rejuvenation. Applied Physics Letters 129, 171901 (2026).](https://doi.org/10.1063/5.0351257)
- [R. L. Bruce et al., Mushroom-type phase change memory with projection liner. IEEE IRPS (2021), IBM Research report on arrays of over 1,000 devices.](https://research.ibm.com/publications/mushroom-type-phase-change-memory-with-projection-liner-an-array-level-demonstration-of-conductance-drift-and-noise-mitigation)
- [W.-S. Khwa et al., A resistance drift compensation scheme to reduce MLC PCM raw BER by over 100× for storage class memory applications. IEEE Journal of Solid-State Circuits (2017), IBM Research abstract.](https://research.ibm.com/publications/a-resistance-drift-compensation-scheme-to-reduce-mlc-pcm-raw-ber-by-over-100-for-storage-class-memory-applications)
- [Gao et al., Self-limited switching femtojoule-class RESET energy estimate in deep-confine In-doped Sb₂Te₃ phase-change memory. Advanced Electronic Materials (2026), Figs. 3–4 and §4.4.](https://doi.org/10.1002/aelm.70552)

図1、2は書き込み後1 sの100/150 kΩ、固定125 kΩを仮定。ν₁－ν₂＝0.07なら1.5^(1/0.07)＝327.79 s、両指数0.11なら比1.5。図3、4は電極間隔の模式図と原著Table 1、直流小信号近似。295 Kの18 meV変化で電流比0.49。図5はCrTe₃の計算による局所構造。サイクル数は原著図3と本文に従う。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第6章 第1節　HDDは、なぜ書き込む瞬間だけ加熱するのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/heat-assisted-recording/) ／ [English](https://features.bussei.jp/en/memory/heat-assisted-recording/)

- [P.-O. Jubert et al., Thermal footprint measurements for heat assisted magnetic recording. TMRC, A3, §§I–II and Fig. 1, Western Digital.](https://www.kiroku.riec.tohoku.ac.jp/tmrc/files/A3.pdf)
- [Seagate, Heat-assisted magnetic recording (HAMR), laser heating and cooling timescale.](https://www.seagate.com/innovation/hamr/)
- [Seagate, Next-generation Mozaic 4+ platform, press release (3 March 2026), 44 TB shipments.](https://www.seagate.com/ca/en/stories/articles/seagate-delivers-industrys-highest-capacity-hard-drives-with-next-generation-mozaic-4/)
- [K. Hono and Y. K. Takahashi, L1₀-FePt granular films for heat assisted magnetic recording media. Ultrahigh-Density Magnetic Recording, Ch. 5 (2016).](https://doi.org/10.1201/b20044-7)
- [D. Weller et al., L1₀ FePtX–Y media for heat-assisted magnetic recording. Physica Status Solidi A (2013), granular films and writer field.](https://doi.org/10.1002/pssa.201329106)
- [O. N. Mryasov et al., Temperature dependent magnetic properties of FePt. Effective spin Hamiltonian model, arXiv:physics/0411020 (2004).](https://arxiv.org/abs/physics/0411020)
- [S. Bhargava, Heat-Assisted Magnetic Recording. Fundamental Limits to Inverse Electromagnetic Design. UC Berkeley, EECS-2015-106 (2015), Eqs. 2.1–2.4.](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2015/EECS-2015-106.html)
- [O. Muthsam et al., Write head design for curvature reduction in heat-assisted magnetic recording by topology optimization. Journal of Applied Physics 126, 143906 (2019), effective recording time window.](https://doi.org/10.1063/1.5123556)
- [C. Papusoi et al., Magnetic properties of granular L1₀ FePt films for heat-assisted magnetic recording (HAMR) applications (2021). Temperature gradients and grain distributions.](https://pure.york.ac.uk/portal/en/publications/magnetic-properties-of-granular-l10-fept-films-for-heat-assisted-/)
- [D. Ogawa et al., Machine learning-driven analysis and process optimization of FePt-BN granular films for HAMR applications. Science and Technology of Advanced Materials 27, 2699076 (2026).](https://doi.org/10.1080/14686996.2026.2699076)
- [A. Sakoguchi et al., Enhancement of damping constant in Nd-doped L1₀-FePt at elevated temperatures for HAMR. Acta Materialia, 122826 (2026).](https://doi.org/10.1016/j.actamat.2026.122826)
- [物質・材料研究機構、WD「高温で磁化の動きを捉え、次世代HDD材料設計に新指針」（2026年11月30日）、成果と今後の展開。](https://www.nims.go.jp/press/2026/11/202611300.html)

図1、2、4、5、7は粒径、無磁場の一軸模型、規則構造、書込み時間、温度分布の原理を模式化。図3は高さ6 nmの円柱、300 KでK＝4.5と3.0 MJ/m³を仮定し、直径6 nmで184.3と122.9。図6は20 nm/ns、40 Kの区間。静止試験は100 µm/s×50 ns＝0.005 nm。Sakoguchi Fig. 10は各試料のキュリー温度で補間した実効値で、0.066/0.048−1＝37.5%。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第6章 第2節　磁気テープは、なぜ今も大容量化できるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/magnetic-tape/) ／ [English](https://features.bussei.jp/en/memory/magnetic-tape/)

- [LTO Program, LTO Generation 10 Technology, native capacity and transfer rates](https://www.lto.org/lto-10/)
- [富士フイルム「LTOテープ 製品ラインアップ・仕様」世代別の容量、テープ厚、長さ](https://www.fujifilm.com/jp/ja/business/data-management/datastorage/ltotape/specifications)
- [富士フイルム「LTO Ultrium 10 データカートリッジ」30 TB品の仕様と磁性体（2025年）](https://www.fujifilm.com/jp/ja/news/list/12477)
- [富士フイルム「LTO Ultrium 10（40TB）データカートリッジ」薄層化と使用条件（2026年1月更新）](https://www.fujifilm.com/jp/ja/news/list/13191)
- [特開2023-050106「磁気テープ、磁気テープカートリッジおよび磁気テープ装置」請求項1](https://patents.google.com/patent/JP2023050106A/en)
- [Fujifilm Research & Development 61, comparison of BaFe and metal particles, Table 1 and Fig. 2](https://asset.fujifilm.com/www/jp/files/2020-01/bd7d20aff6e511637b41355cd1cf5e89/ff_rd061_all_en.pdf#page=25)
- [S. Furrer et al., 317 Gb/in² Recording Areal Density on Strontium Ferrite Tape, IEEE Transactions on Magnetics 57 (2021), Table I, Figs. 1–4 and Sec. V](https://doi.org/10.1109/TMAG.2021.3076868)
- [IBM Research, Hybrid clouds will rely on magnetic tape for decades to come, capacity projection and track following (2020)](https://research.ibm.com/blog/tape-density-record)
- [R. L. Wallace Jr., The Reproduction of Magnetically Recorded Signals, Bell System Technical Journal 30, 1145–1173 (1951)](https://doi.org/10.1002/j.1538-7305.1951.tb03699.x)
- [J. B. C. Engelen et al., Flat-Profile Tape–Head Friction and Magnetic Spacing, IEEE Transactions on Magnetics 50 (2014)](https://doi.org/10.1109/TMAG.2013.2285523)
- [Fujifilm, SrFe particulate tape, perpendicular orientation, dispersion and underlayer (2020)](https://datastorage-na.fujifilm.com/news/strontium-ferrite/)

全厚×長さは5,382と5,348 mm²、30×1,337/1,035＝38.75 TB、容量/長さの比は1.032。試作の値はFurrerらの表と追従試験から。位置の余裕は片側3√2×3.2 nm。操作図はWallaceの振幅損失を追加間隔で表示。画像枚数、幅ひずみ、粒子数と体積半減は仮定例。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第6章 第3節　光ディスクは、原子の並びをどう読み取るのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/optical-discs/) ／ [English](https://features.bussei.jp/en/memory/optical-discs/)

- [Blu-ray Disc Association, Rewritable Format, 5th ed. (2018), Tables and Figs. in §3.3, archived copy](https://blog.ligos.net/images/The-Reliability-Of-Optical-Disks/White_Paper_BD-RE_5th_20180216.pdf)
- [Florida State University, Molecular Expressions, Airy Patterns and the Rayleigh Criterion](https://micro.magnet.fsu.edu/primer/java/imageformation/rayleighdisks/)
- [JASRI・JSTほか「SPring-8で光ディスク材料の超高速構造変化過程を世界で初めてリアルタイム観測」（2008年）図1～4](https://www.jst.go.jp/pr/announce/20080314-3/index.html)
- [Y. Fukuyama et al., Time-Resolved Investigation of Nanosecond Crystal Growth in Rapid-Phase-Change Materials, Applied Physics Express 1, 045001 (2008)](https://doi.org/10.1143/APEX.1.045001)
- [K. Shportko et al., Resonant bonding in crystalline phase-change materials, Nature Materials 7 (2008)](https://www.nature.com/articles/nmat2226)
- [L. Waldecker et al., Time-domain separation of optical properties from structural transitions in resonantly bonded materials, Nature Materials 14 (2015)](https://www.nature.com/articles/nmat4359)
- [Y. Wang et al., A scheme for simulating multi-level phase change photonics materials, npj Computational Materials (2021), optical constants at 660 nm](https://doi.org/10.1038/s41524-021-00655-w)
- [R. Liang et al., Optical characterization of multilayer stacks used as phase-change media of optical disk data storage, Applied Optics 41 (2002), Tables 1–2](https://opg.optica.org/ao/abstract.cfm?uri=ao-41-2-370)
- [Hoff et al., Tailoring Optical and Vibrational Properties by Bond Confinement, Advanced Optical Materials (2026), §4 and Fig. 5](https://doi.org/10.1002/adom.202501823)
- [US7033659B2, Optical information recording medium and method of recording and reproducing information on and from optical information recording medium (2006), write-once embodiment](https://patents.google.com/patent/US7033659B2/en)

操作図は空気と半無限のGSTの間に屈折率2の無損失膜を仮定し振幅を多重反射で加算。Wangらの660 nmでの値を正の消衰係数とし、時間依存exp(−iωt)で計算。厚さ70 nmでは2.04%、12.96%。405 nmのBD-REのマークと区別。原子配列と信号の曲線は定性的。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第6章 第4節　ガラスの中に書いた記録は、何年読めるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/glass-storage/) ／ [English](https://features.bussei.jp/en/memory/glass-storage/)

- [Microsoft Research Project Silica Team, Laser writing in glass for dense, fast and efficient archival data storage, Nature 650 (2026), Figs. 2–4 and Extended Data Table 1, Methods (Lifetime conditions)](https://www.nature.com/articles/s41586-025-10042-w)
- [Microsoft Research, Project Silica’s advances in glass storage technology (2026)](https://www.microsoft.com/en-us/research/blog/project-silicas-advances-in-glass-storage-technology/)
- [日立製作所・京都大学、石英ガラスの4層記録と加熱試験（2012年9月24日）](https://www.hitachi.co.jp/New/cnews/month/2012/09/0924.html)
- [日立製作所、石英ガラス内部の100層記録（2014年10月20日）](https://www.hitachi.co.jp/New/cnews/month/2014/10/1020a.html)
- [J. Zhang et al., Seemingly Unlimited Lifetime Data Storage in Nanostructured Glass, Physical Review Letters 112, 033901 (2014)](https://doi.org/10.1103/PhysRevLett.112.033901)
- [Microsoft, Phase-modulated optical data storage, US20250087240A1 (2025)](https://patents.google.com/patent/US20250087240A1/en)
- [Project Silica, Towards Sustainable Cloud Archival Storage in Glass, SOSP (2023)](https://www.microsoft.com/en-us/research/wp-content/uploads/2023/09/ProjectSilica-SOSP23.pdf)
- [NIST/SEMATECH, Engineering Statistics Handbook, §8.1.5.1, Arrhenius](https://www.itl.nist.gov/div898/handbook/apr/section1/apr151.htm)
- [Library of Congress, Digital Collections Management Compendium, Bit Level Preservation and Long Term Usability](https://www.loc.gov/programs/digital-collections-management/digital-formats/bit-level-preservation-and-long-term-usability/)

容量はNature拡張データ表1の報告値。操作図はMethodsの伸長指数0.427と仮想の1を同一の時間尺度で比較。活性化エネルギー3.28 eV、500 ℃から290 ℃へ外挿した時間倍率は約9.40×10⁷。0.10 eV変動、半減判定、光路差と背景、点間隔の変更は独自の仮定例。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第7章 第1節　メモリに電圧をかけるだけで、なぜ掛け算ができるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/in-memory-computing/) ／ [English](https://features.bussei.jp/en/memory/in-memory-computing/)

- [C. Li et al., Analogue signal and image processing with large memristor crossbars, Nature Electronics 1, 52–59 (2018), Fig. 2 and Supplementary Note 3](https://www.nature.com/articles/s41928-017-0002-z)
- [E. Hua et al., PdNeuRAM, forming-free, multi-bit Pd/HfO₂ ReRAM for energy-efficient neuromorphic computing, Communications Engineering (2026), Figs. 2 and 5](https://www.nature.com/articles/s44172-026-00650-3)
- [M. Le Gallo et al., A 64-core mixed-signal in-memory compute chip based on phase-change memory for deep neural network inference, Nature Electronics 6 (2023)](https://www.nature.com/articles/s41928-023-01010-1)
- [IBM Research, The hardware behind analog AI, PCM array and signal path](https://research.ibm.com/blog/the-hardware-behind-analog-ai)
- [Rapid learning with phase-change memory-based in-memory computing through learning-to-learn, Nature Communications (2025), differential 4R8T unit cell](https://www.nature.com/articles/s41467-025-56345-4)
- [US12355443B2, In-memory computation system with built-in subtraction mode for handling matrix vector multiplication of signed feature data and signed computational weight data (2025)](https://patents.google.com/patent/US12355443B2/en)
- [Analog Devices, Defining and Testing Dynamic Parameters in High-Speed ADCs, Part 1, ideal quantization](https://www.analog.com/en/resources/technical-articles/defining-and-testing-dynamic-parameters-in-highspeed-adcs-part-1.html)
- [IBM Research, Programming Weights to Analog In-Memory Computing Cores by Direct Minimization of the Matrix-Vector Multiplication Error (2023)](https://research.ibm.com/publications/programming-weights-to-analog-in-memory-computing-cores-by-direct-minimization-of-the-matrix-vector-multiplication-error)

写真の差、2×2配列、ADC、電荷と100 Ωの給電抵抗はいずれも説明用の条件。差は(2.10−0.90)µA / 2 µA＝0.60。Liらの0.46％は補正後の差を測定範囲で正規化した分布の標準偏差。Huaらの図2fは書き換えではなく読み出し。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第7章 第2節　同じ画像を明日も同じように分類できるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/inference-drift/) ／ [English](https://features.bussei.jp/en/memory/inference-drift/)

- [V. Joshi et al., Accurate deep neural network inference using computational phase-change memory, Nature Communications 11, 2473 (2020), Figs. 4–5 and Methods](https://doi.org/10.1038/s41467-020-16108-9)
- [B. Kersting et al., Measurement of Onset of Structural Relaxation in Melt-Quenched Phase Change Materials, Advanced Functional Materials (2021)](https://doi.org/10.1002/adfm.202104422)
- [Ballmaier et al., Resistance Drift of Phase Change Materials Beyond the Power Law, Advanced Electronic Materials (2025)](https://doi.org/10.1002/aelm.202400905)
- [IBM Research, Temperature sensitivity of analog in-memory computing using phase-change memory, IEDM (2021)](https://research.ibm.com/publications/temperature-sensitivity-of-analog-in-memory-computing-using-phase-change-memory)
- [X. Wang et al., Amorphous phase-change memory alloy with no resistance drift, Nature Materials (2025), Figs. 2–3](https://www.nature.com/articles/s41563-025-02361-0)
- [IBM Research, State-Independent Low Resistance Drift SiSbTe Phase Change Memory for Analog In-Memory Computing Applications (2024)](https://research.ibm.com/publications/state-independent-low-resistance-drift-sisbte-phase-change-memory-for-analog-in-memory-computing-applications)
- [N. N. Sirhan et al., Where to Compensate Conductance Drift, Computers 15, 979 (2026), simulations with finite ADC resolution](https://doi.org/10.3390/computers15120979)
- [US8913426B2, Read distribution management for phase change memory (2014), reference cell currents](https://patents.google.com/patent/US8913426B2/en)
- [IBM Research, Demonstration of transformer-based ALBERT model on a 14 nm analog AI inference chip (2025)](https://research.ibm.com/publications/demonstration-of-transformer-based-albert-model-on-a-14nm-analog-ai-inference-chip)

千枚の正誤は仮定。指数を0.08、0.04と置き、25秒後からの二つの値の交差を25×1.25²⁵＝6,617秒と試算。Joshiらの図4・5、本文とMethodsで一日の補正、学習写真2,600枚を確認。温度比較は本稿の実験案。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第7章 第3節　メモリの中で計算すると、電力はどこまで減るのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/energy-per-image/) ／ [English](https://features.bussei.jp/en/memory/energy-per-image/)

- [Google Research, HDR+ with Bracketing on Pixel Phones (2021), capture strategy](https://research.google/blog/hdr-with-bracketing-on-pixel-phones/)
- [MLCommons, MLPerf Tiny v1.2, closed division, Syntiant NDP9120, ic results, 0v9_30mhz and 1v1_98mhz rows](https://github.com/mlcommons/tiny_results_v1.2/blob/main/summary.csv)
- [MLCommons, MLPerf Tiny, Benchmarking AI at the Edge (2026), tasks and measurement method](https://mlcommons.org/2026/07/mlperf-tiny-v1-4-results/)
- [MLCommons, MLPerf Inference Edge, Power Measurements and Scenarios](https://mlcommons.org/benchmarks/inference-edge/)
- [Y.-H. Chen et al., Eyeriss, A Spatial Architecture for Energy-Efficient Dataflow for Convolutional Neural Networks, ISCA (2016), §IV](https://eems.mit.edu/wp-content/uploads/2016/04/eyeriss_isca_2016.pdf)
- [J. A. Abraham, Design for Low Power, University of Texas at Austin (2020), charging a load capacitance](https://www.cerc.utexas.edu/~jaa/vlsi/lectures/18-2.pdf#page=3)
- [Samsung Electronics, HBM4 commercial shipment, bandwidth and through-silicon vias (2026)](https://news.samsung.com/global/samsung-ships-industry-first-commercial-hbm4-with-ultimate-performance-for-ai-computing)
- [M. Le Gallo et al., A 64-core mixed-signal in-memory compute chip based on phase-change memory for deep neural network inference, Nature Electronics 6 (2023), performance table and Power measurements](https://doi.org/10.1038/s41928-023-01010-1)
- [N. N. Sirhan et al., Where to Compensate Conductance Drift, Computers 15, 979 (2026), converter energy model](https://doi.org/10.3390/computers15120979)
- [V. Joshi et al., Accurate deep neural network inference using computational phase-change memory, Nature Communications 11, 2473 (2020), Fig. 5 and calibration protocol](https://doi.org/10.1038/s41467-020-16108-9)
- [S. Kim et al., A Fully Integrated Analog Processing-in-Memory System Based on Charge-Trap Flash Synapse Arrays and Successive Integration-and-Rescaling Neurons, Advanced Intelligent Systems (2026), Fig. 9](https://doi.org/10.1002/aisy.202501046)

MLPerf Tiny v1.2のic二行を参照。電源電圧の二乗比0.669、測定エネルギー比0.731。IBMは64×256²×2演算を各ピーク効率で割った値。Kimらの実装検証と図9の回路試算を区別。仮想の二台は待機10秒を共通にし、余分な固定分20 mJと一枚の差40 µJから500枚で等しい。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第8章 第1節　ばらばらに並んだ金属微粒子で計算できるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/gold-nanoparticles/) ／ [English](https://features.bussei.jp/en/memory/gold-nanoparticles/)

- [S. K. Bose et al., Evolution of a designless nanoparticle network into reconfigurable Boolean logic, Nature Nanotechnology 10, 1048–1052 (2015), Figs. 1–3 and Methods. DOI 10.1038/nnano.2015.207](https://ris.utwente.nl/ws/files/6469975/nnano.2015.207.pdf)
- [J. Weis, Electrical Transport Through Quantum Dot Systems (2002), ch. 1, Electrostatic model of Coulomb blockade](https://www.fkf.mpg.de/6511936/Weis_Habilitation.pdf#page=17)
- [N. M. Zimmerman and M. W. Keller, Electrical metrology with single electrons, Meas. Sci. Technol. 14, 1237–1242 (2003), §1.2](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=926557#page=2)
- [T. Sugawara, M. M. Matsushita and K. Suzuki, Electron-transport in Networked Gold Nanoparticles with Wire Molecules, Toyota Physical and Chemical Research Institute, p. 85](https://www.toyotariken.jp/_/media/page/about/research-report/pdf/archive/68_2023_research-report.pdf#page=94)
- [IEICE, Self-Limiting Dielectrophoretic Process of Gold Nanoparticles for Single-Electron Device Fabrication, meeting abstract (March 2026)](https://ken.ieice.org/ken/paper/20260302pcTM/eng/)
- [BIPM, The seven defining constants of the SI, e, h and k](https://www.bipm.org/en/measurement-units/si-defining-constants)
- [J. Mensing, W. G. van der Wiel and A. Heuer, A kinetic Monte Carlo approach for Boolean logic functionality in gold nanoparticle networks, Front. Nanotechnol. 6, 1364985 (2024)](https://www.frontiersin.org/journals/nanotechnology/articles/10.3389/fnano.2024.1364985/full)
- [Low-temperature cotunneling electron transport in photo-switchable molecule-nanoparticle networks, J. Appl. Phys. 138, 074304 (2025)](https://doi.org/10.1063/5.0284541)
- [Non-linear reconfigurable threshold logic gates based on nanostructured metallic films, npj Unconventional Computing 2, 23 (2025), Fig. 4](https://www.nature.com/articles/s44335-025-00037-1)
- [Unveiling single-electron tunneling in nanogranular ultrathin films for sensor applications via hyperspectral conductive AFM, Mater. Lett. 382, 137932 (2025)](https://doi.org/10.1016/j.matlet.2024.137932)

Boseらの図3の温度変化と、総容量10 aFの単一島の例を分離。e²/(2CΣ)と添加エネルギーの間隔を区別した。透過の比はexp(−2)、操作図は誘起電荷0〜0.50 eでのE₁−E₀と5 KのkTを示す。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第8章 第2節　同じ材料がANDにもXORにもなるのはなぜか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/and-xor/) ／ [English](https://features.bussei.jp/en/memory/and-xor/)

- [S. K. Bose et al., Evolution of a designless nanoparticle network into reconfigurable Boolean logic, Nature Nanotechnology 10, 1048–1052 (2015), Figs. 1–4 and Methods. DOI 10.1038/nnano.2015.207](https://ris.utwente.nl/ws/files/6469975/nnano.2015.207.pdf)
- [T. Chen et al., Classification with a disordered dopant-atom network in silicon, Nature 577, 341–345 (2020), Figs. 1–3](https://research.tue.nl/files/146447006/s41586_019_1901_0.pdf)
- [J. Mensing, W. G. van der Wiel and A. Heuer, A kinetic Monte Carlo approach for Boolean logic functionality in gold nanoparticle networks, Front. Nanotechnol. 6, 1364985 (2024)](https://www.frontiersin.org/journals/nanotechnology/articles/10.3389/fnano.2024.1364985/full)
- [J. Weis, Electrical Transport Through Quantum Dot Systems (2002), ch. 1, Electrostatic model of Coulomb blockade](https://www.fkf.mpg.de/6511936/Weis_Habilitation.pdf#page=17)
- [H. Tertilt et al., Hopping-Transport Mechanism for Reconfigurable Logic in Disordered Dopant Networks, Phys. Rev. Applied 17, 064025 (2022)](https://ris.utwente.nl/ws/portalfiles/portal/296202311/Tertilt_2022_Hopping_transport_mechanism_for_rec.pdf)
- [H. Tertilt et al., Critical nonlinear aspects of hopping transport for reconfigurable logic in disordered dopant networks, Table I, arXiv:2312.16037v1. Published in Phys. Rev. Applied 22, 024063 (2024)](https://ris.utwente.nl/ws/portalfiles/portal/480252904/2312.16037v1.pdf)
- [T. Chen et al., 1/f Noise and Machine Intelligence in a Nonlinear Dopant Atom Network, Small Science 1, 2000014 (2021), Fig. 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC11935790/)
- [Non-linear reconfigurable threshold logic gates based on nanostructured metallic films, npj Unconventional Computing 2, 23 (2025), Figs. 1–6](https://www.nature.com/articles/s44335-025-00037-1)
- [A Polymorphic Reconfigurable Multi-Electrode Device Based on Electrically Bistable Nanostructured Metallic Films, Adv. Electron. Mater. 12, e00636 (2026), abstract](https://doi.org/10.1002/aelm.202500636)

真理値と二出力の半加算器はBoseらの図2、4を参照。10、46、42、78 pAは架空の基準値。11だけを0〜72 pA下げ、四入力の最小高電流と最大低電流の差を比較した。Tertiltらの著者稿の表1のD1で五次元の体積比を再計算。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第8章 第3節　同じ構造を二度作れなくても計算機になるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/device-variation/) ／ [English](https://features.bussei.jp/en/memory/device-variation/)

- [S. K. Bose et al., Evolution of a designless nanoparticle network into reconfigurable Boolean logic, Nature Nanotechnology 10, 1048–1052 (2015), Figs. 1–4 and Methods. DOI 10.1038/nnano.2015.207](https://ris.utwente.nl/ws/files/6469975/nnano.2015.207.pdf)
- [R. J. C. Cool et al., Tenfold power consumption reduction in reconfigurable nonlinear-processing units through capacitive control, Front. Nanotechnol. 8, 1823858 (2026), Figs. 2–4](https://www.frontiersin.org/journals/nanotechnology/articles/10.3389/fnano.2026.1823858/full)
- [T. Chen et al., Classification with a disordered dopant-atom network in silicon, Nature 577, 341–345 (2020), Figs. 1–3](https://research.tue.nl/files/146447006/s41586_019_1901_0.pdf)
- [J. Mensing, W. G. van der Wiel and A. Heuer, A kinetic Monte Carlo approach for Boolean logic functionality in gold nanoparticle networks, Front. Nanotechnol. 6, 1364985 (2024)](https://www.frontiersin.org/journals/nanotechnology/articles/10.3389/fnano.2024.1364985/full)
- [T. Chen et al., 1/f Noise and Machine Intelligence in a Nonlinear Dopant Atom Network, Small Science 1, 2000014 (2021), Fig. 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC11935790/)
- [H. Tertilt et al., Critical nonlinear aspects of hopping transport for reconfigurable logic in disordered dopant networks, Table I, arXiv:2312.16037v1. Published in Phys. Rev. Applied 22, 024063 (2024)](https://ris.utwente.nl/ws/portalfiles/portal/480252904/2312.16037v1.pdf)
- [NIST, Dataplot Reference Manual, Proportion Confidence Interval, Wilson score method](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm)
- [Gradient descent in materia through homodyne gradient extraction, Nature Communications 16, 10272 (2025), Fig. 4 and Methods](https://www.nature.com/articles/s41467-025-65155-7)
- [M. Escudero et al., Physical Analogue Kolmogorov-Arnold Networks based on Reconfigurable Nonlinear-Processing Units, arXiv:2602.07518 (2026), preprint, Fig. 2d,e](https://arxiv.org/abs/2602.07518)
- [An in-materia neural-network hardware accelerator, npj Unconventional Computing (2026), RNPU architecture, local buffers and control](https://www.nature.com/articles/s44335-026-00101-4)

金粒子のNAND探索11/12とシリコン12素子の電界効果を区別。素子の合否20個は仮定。独立な試行で少なくとも一回成功する確率を各群で計算。Wilson 95%区間は0.6461–0.9851。室温の活性化エネルギー差の例は300 K。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第9章 第1節　小さな刺激を繰り返すと、なぜ突然発火するのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/phase-change-neuron/) ／ [English](https://features.bussei.jp/en/memory/phase-change-neuron/)

- [T. Tuma et al., Stochastic phase-change neurons, Nature Nanotechnology 11, 693–699 (2016), Fig. 2](https://www.nature.com/articles/nnano.2016.70)
- [IBM Research, Stochastic phase-change neurons, research abstract (2016)](https://research.ibm.com/publications/stochastic-phase-change-neurons)
- [IBM Research, IBM Scientists Imitate the Functionality of Neurons with a Phase-Change Device, 3 August 2016](https://uk.newsroom.ibm.com/2016-Aug-03-IBM-Scientists-Imitate-the-Functionality-of-Neurons-with-a-Phase-Change-Device)
- [G. Pedretti et al., A Spiking Recurrent Neural Network With Phase-Change Memory Neurons and Synapses for the Accelerated Solution of Constraint Satisfaction Problems, IEEE JXCDC (2020), Figs. 1–3, DOI 10.1109/JXCDC.2020.2992691](https://re.public.polimi.it/retrieve/e0c31c0f-fe5a-4599-e053-1705fe0aef77/jxcdc20.pdf#page=3)
- [Temporal correlation detection using computational phase-change memory, Nature Communications (2017), Fig. 2](https://www.nature.com/articles/s41467-017-01481-9.pdf)
- [Device-scale atomistic modelling of phase-change memory materials, Nature Electronics 6, 746–754 (2023), Fig. 2d, DOI 10.1038/s41928-023-01030-x](https://ora.ox.ac.uk/objects/uuid%3Abdc68242-81aa-45ef-b9d9-2c41f72cc66b/files/r8049g613z)
- [Y. Zhou et al., Full-cycle device-scale simulations of memory materials with a tailored atomic-cluster-expansion potential, Fig. 4 in the author manuscript (2025), DOI 10.1038/s41467-025-63732-4](https://arxiv.org/pdf/2502.08393#page=16)
- [Mignerot et al., Crystallization Investigations of Ge-Rich GST Cells Using In Situ Thermal Pulses Coupled With STEM–EDX and HR-TEM Analyses, Phys. Status Solidi RRL (2026)](https://onlinelibrary.wiley.com/doi/10.1002/pssr.202500481)
- [Signal and noise extraction from analog memory elements for neuromorphic computing, Nature Communications (2018)](https://www.nature.com/articles/s41467-018-04485-1.pdf)

Tumaら図2のパルス条件、Pedrettiらの実測手順、Zhouら著者稿図4の計算を別々に記載。操作図の距離は例示、0.7 nm/nsを仮定し整数比で切り上げ。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第9章 第2節　電流の流れやすさを変えると、なぜ学習できるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/synaptic-weights/) ／ [English](https://features.bussei.jp/en/memory/synaptic-weights/)

- [S. R. Nandakumar et al., Mixed-Precision Deep Learning Based on Computational Memory, Frontiers in Neuroscience (2020), Fig. 3 and Appendix A.2](https://arxiv.org/abs/2001.11773)
- [T. Gokmen and W. Haensch, Algorithm for Training Neural Networks on Resistive Device Arrays, Front. Neurosci. 14, 103 (2020)](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2020.00103/full)
- [Stanford CS168, The Modern Algorithmic Toolbox, Gradient Descent and Stochastic Gradient Descent, lecture notes (2016)](https://web.stanford.edu/class/cs168/l/stochDesc16.pdf)
- [Signal and noise extraction from analog memory elements for neuromorphic computing, Nature Communications (2018)](https://www.nature.com/articles/s41467-018-04485-1.pdf)
- [S. B. Hamid et al., Low-Energy Spiking Neural Network Using Ge₄Sb₆Te₇ Phase Change Memory Synapses, IEEE Electron Device Letters 45 (2024), Figs. 1–2](https://poplab.stanford.edu/pdfs/Hamid-LowEnergyNNwithPCM-edl24.pdf)
- [Impact of Asymmetric Weight Update on Neural Network Training With Tiki-Taka Algorithm, Front. Neurosci. 15, 767953 (2021)](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2021.767953/pdf)
- [Open-loop analog programmable electrochemical memory array, Nature Communications (2023), Figs. 1–2, DOI 10.1038/s41467-023-41958-4](https://www.nature.com/articles/s41467-023-41958-4.pdf)
- [L. Xu et al., Quantification of Variability and Symmetry of Protonic Electrochemical Random-access Memory for Hardware Neural Network Training, MIT Microsystems Annual Research Report 2026, p. 118](https://www.mtl.mit.edu/sites/default/files/media/documents/2026/2026AnnualReport_final.pdf)
- [Organic synapses with programmable linearity for neuromorphic computing, Nature Materials (2026), abstract](https://www.nature.com/articles/s41563-026-02689-1)

2 µS起点の定幅と飽和の例を対比。往復は20/20と20/18 nSで計算。2023年の酸素型と2026年の水素型は別素子。混合精度学習のパルス条件と画像認識はNandakumarらの実験を参照。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第9章 第3節　信号が届く順番で、結合の強さはどう変わるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/spike-timing/) ／ [English](https://features.bussei.jp/en/memory/spike-timing/)

- [M. Prezioso et al., Spike-timing-dependent plasticity learning of coincidence detection with passively integrated memristive circuits, Nature Communications 9, 5311 (2018), Figs. 2–5.](https://www.nature.com/articles/s41467-018-07757-y)
- [G. Q. Bi & M. M. Poo, Synaptic modifications in cultured hippocampal neurons, Journal of Neuroscience 18, 10464–10472 (1998).](https://pubmed.ncbi.nlm.nih.gov/9852584/)
- [R. C. Froemke & Y. Dan, Spike-timing-dependent synaptic modification induced by natural spike trains, Nature 416, 433–438 (2002).](https://pubmed.ncbi.nlm.nih.gov/11919633/)
- [P. Stoliar et al., Spike-shape dependence of the spike-timing dependent synaptic plasticity in ferroelectric-tunnel-junction synapses, Scientific Reports 9, 17740 (2019), Figs. 2–5.](https://www.nature.com/articles/s41598-019-54215-w)
- [S. Boyn et al., Learning through ferroelectric domain dynamics in solid-state synapses, Nature Communications 8, 14736 (2017), Figs. 1–2.](https://pmc.ncbi.nlm.nih.gov/articles/PMC5382254/)
- [Institute of Science Tokyo, Area dependence of tunnel electroresistance in 25 nm ferroelectric tunnel junctions (7 January 2026, in Japanese).](https://www.isct.ac.jp/ja/news/jgpwzf7bnbvn)
- [T. Yamamoto et al., Spinodal Magnetoresistive Memristors, Advanced Functional Materials, e23154, doi 10.1002/adfm.202523154.](https://doi.org/10.1002/adfm.202523154)
- [AIST, Nanoscale magnetic memristors emulate synaptic function (20 February 2026), Fig. 3.](https://www.aist.go.jp/aist_e/list/latest_research/2026/20260220/en20260220.html)
- [B. Dang et al., Spiking neural networks with fatigue spike-timing-dependent plasticity learning using hybrid memristor arrays, Nature Electronics 9, 213–224 (2026).](https://www.nature.com/articles/s41928-025-01554-4)

二相パルス（−0.6 Vを1 ms、+0.6 Vを3 ms）の重なりと16区画の並列電流は独自の計算例。変化量は後−前とし、StoliarらのFig. 3とは逆。同期入力を切り替えた実験はPreziosoらのFig. 5。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第9章 第4節　発火のばらつきは、計算の邪魔になるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/firing-variability/) ／ [English](https://features.bussei.jp/en/memory/firing-variability/)

- [T. Tuma et al., Stochastic phase-change neurons, Nature Nanotechnology 11, 693–699 (2016), Figs. 2, 5](https://www.nature.com/articles/nnano.2016.70)
- [IBM Research, Stochastic phase-change neurons, research abstract (2016)](https://research.ibm.com/publications/stochastic-phase-change-neurons)
- [G. Pedretti et al., A Spiking Recurrent Neural Network With Phase-Change Memory Neurons and Synapses for the Accelerated Solution of Constraint Satisfaction Problems, IEEE JXCDC (2020), Figs. 1–3, DOI 10.1109/JXCDC.2020.2992691](https://re.public.polimi.it/retrieve/e0c31c0f-fe5a-4599-e053-1705fe0aef77/jxcdc20.pdf#page=3)
- [Y. Dong et al., Compact photonic spiking neuron with inherent stochasticity based on phase-change material for probabilistic computing, Nature Communications (2026), Fig. 3.](https://www.nature.com/articles/s41467-026-73070-8)
- [Huazhong University of Science and Technology, Photonic probabilistic computing with a phase-change neuron (26 May 2026, in Chinese).](https://ismd.hust.edu.cn/info/1041/2917.htm)
- [Kim et al., Noise-Tunable Memristor Enabling Programmable Probabilistic Neurons for Frequency-Selective Time-Series Signal Encoding, Advanced Materials (2026), Fig. 4.](https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.74529)
- [R. Moreno-Bote et al., Information-limiting correlations, Nature Neuroscience 17, 1410–1417 (2014).](https://pubmed.ncbi.nlm.nih.gov/25195105/)
- [G. Mahuas et al., Strong, but not Weak, Noise Correlations are Beneficial for Population Coding, PRX Life 3, 033012 (2025).](https://doi.org/10.1103/nhvz-6grt)
- [Signal and noise extraction from analog memory elements for neuromorphic computing, Nature Communications (2018)](https://www.nature.com/articles/s41467-018-04485-1.pdf)

初回の発火数は16回の仮想例。集団は同一発火確率で独立または正の等相関を仮定。光素子はDongらの図3と付記された温度計算、三角波の実験はTumaらの図5を参照。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第10章 第1節　材料は、少し前の刺激をどこまで覚えているのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/fading-memory/) ／ [English](https://features.bussei.jp/en/memory/fading-memory/)

- [C. Du et al., Reservoir computing using dynamic memristors for temporal information processing, Nature Communications 8, 2204 (2017), Fig. 1.](https://www.nature.com/articles/s41467-017-02337-y)
- [H. Jaeger, Short Term Memory in Echo State Networks, GMD Report 152 (2002).](https://www.researchgate.net/publication/247514367_Short_Term_Memory_in_Echo_State_Networks)
- [J. Dambre et al., Information Processing Capacity of Dynamical Systems, Scientific Reports 2, 514 (2012).](https://doi.org/10.1038/srep00514)
- [A.-H. Wang et al., Temporal dynamics of TiOx memristor for reservoir computing applications, Journal of Physics D 59, 015101 (2026), Fig. 2.](https://doi.org/10.1088/1361-6463/ae23de)
- [Two Orders of Magnitude Reduction in Computational Load Achieved by Ultrawideband Responses of an Ion-Gating Reservoir, ACS Nano (2025), doi 10.1021/acsnano.5c06174.](https://pubmed.ncbi.nlm.nih.gov/41084209/)
- [NIMS, Tokyo University of Science, Kobe University & JST, Ion gel and graphene for low-computation AI devices (14 October 2025, in Japanese).](https://www.jst.go.jp/pr/announce/20251014/index.html)
- [S. K. Shim et al., Monolithic three-dimensionally integrated memristor-thin-film transistor for electrically programmable multimode reservoir computing, Nature Communications 17, 11306 (2026).](https://www.nature.com/articles/s41467-026-78364-5)

DuらのFig. 1の条件を参照し、指数緩和を仮定。現入力を含めた単一状態からの二乗相関を独立入力の等比級数より導出。TiOxは刺激間隔、Shimらは20 pF時の放電時定数を記載。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第10章 第2節　非線形な応答があると、なぜ信号を区別できるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/nonlinear-response/) ／ [English](https://features.bussei.jp/en/memory/nonlinear-response/)

- [K. Vandoorne et al., Experimental demonstration of reservoir computing on a silicon photonics chip, Nature Communications 5, 3541 (2014), Figs. 1, 2 and 5.](https://www.nature.com/articles/ncomms4541)
- [Hamamatsu Photonics, Photodiodes explained, operating principle and linearity of Si photodiodes (2024), Fig. 5.](https://www.hamamatsu.com/eu/en/news/featured-products_and_technologies/2024/photodiodes-exposed-unlocking-the-characteristics-of-these-crucial-sensors.html)
- [J. Dambre et al., Information Processing Capacity of Dynamical Systems, Scientific Reports 2, 514 (2012).](https://doi.org/10.1038/srep00514)
- [A. Aadhi et al., Scalable photonic reservoir computing for parallel machine learning tasks, Nature Communications 17, 1225 (2026, online 31 December 2025), Fig. 2.](https://www.nature.com/articles/s41467-025-67983-z)
- [R. Van Assche et al., Real-time optical signal equalization with a silicon photonic spatially distributed reservoir computer, Nature Photonics 20, 1062–1069 (2026).](https://www.nature.com/articles/s41566-026-01968-2)
- [R. Daniels et al., On the Role of Preprocessing and Memristor Dynamics in Reservoir Computing for Image Classification, Advanced Electronic Materials (2026).](https://doi.org/10.1002/aelm.202500866)
- [Tokyo University of Science, A high-performance transistor using lithium-ion redox reactions, dual reservoir demonstration (2023, in Japanese).](https://www.tus.ac.jp/today/archive/20230602_1436.html)
- [A cascaded interferometer-microresonator structure for photonic reservoir computing, Scientific Reports (2026), numerical analysis.](https://www.nature.com/articles/s41598-026-39410-w)

同一偏光・同一波形を仮定し、振幅1、2、3の全9組を等重みで比較。逆位相からのずれで余弦項を再計算。Aadhiらの検証時の報告値から誤りの割合を算出。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第10章 第3節　磁石の中の模様で、時系列を読み取れるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/magnetic-patterns/) ／ [English](https://features.bussei.jp/en/memory/magnetic-patterns/)

- [T. Yokouchi et al., Pattern recognition with neuromorphic computing using magnetic field–induced dynamics of skyrmions, Science Advances 8, eabq5652 (2022), Figs. 1–2.](https://pmc.ncbi.nlm.nih.gov/articles/PMC9524829/)
- [Institute for Solid State Physics, University of Tokyo, A skyrmion device for image recognition (2022, in Japanese), Figs. 1–3.](https://www.issp.u-tokyo.ac.jp/maincontents/news2.html?pid=16669)
- [Y. Sun et al., Experimental demonstration of a skyrmion-enhanced strain-mediated physical reservoir computing system, Nature Communications 14, 3434 (2023), Figs. 1–3, 5, Eq. 1 and Methods.](https://www.nature.com/articles/s41467-023-39207-9)
- [D. Maccariello et al., Electrical detection of single magnetic skyrmions in metallic multilayers at room temperature, Nature Nanotechnology 13, 233–237 (2018).](https://www.nature.com/articles/s41565-017-0044-4)
- [K. Zeissler et al., Discrete Hall resistivity contribution from Néel skyrmions in multilayer nanodiscs, Nature Nanotechnology 13, 1161–1166 (2018), Fig. 3.](https://www.nature.com/articles/s41565-018-0268-y)
- [J. Zhou et al., Harnessing spatiotemporal transformation in magnetic domains for nonvolatile physical reservoir computing, Science Advances 11, eadr5262 (2025).](https://pmc.ncbi.nlm.nih.gov/articles/PMC11721694/)
- [J. Lu et al., Physical reservoir computing via a unified spin–orbit torque device, Applied Physics Letters 129, 232403 (9 December 2026).](https://doi.org/10.1063/5.0352746)
- [S. Qiao et al., Task-adaptive physical reservoir computing through collective-mode selection in skyrmion spring oscillator, arXiv:2612.20724 (13 December 2026, preprint), simulations.](https://arxiv.org/abs/2612.20724)
- [S. D. Pollard et al., Observation of stable Néel skyrmions in cobalt/palladium multilayers with Lorentz transmission electron microscopy, Nature Communications 8, 14761 (2017).](https://pmc.ncbi.nlm.nih.gov/articles/PMC5353624/)

図3の5分割交差検証を周期別に比較。99.3−94.4＝4.9ポイント。最大450 Vを15 kV/cmで割ると0.30 mm。3 µVと1.5 µVをそれぞれ0.5 mAで割ると6 mΩと3 mΩ。操作図は均一な感度と二値磁化を仮定。半径をnmでrとして、面積率4πr²/10⁶、電圧変化の絶対値は面積率の50倍（µV）。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第7回　第10章 第4節　材料を作り替えずに、どう学習させるのか（2027-01-01確認）

[日本語](https://features.bussei.jp/memory/readout-learning/) ／ [English](https://features.bussei.jp/en/memory/readout-learning/)

- [Google Research, HDR+ with Bracketing on Pixel Phones (23 April 2021), capture strategy and example burst.](https://research.google/blog/hdr-with-bracketing-on-pixel-phones/)
- [TDK, Analog reservoir AI chip prototype developed with Hokkaido University (2 October 2025, in Japanese), CEATEC demonstration.](https://www.tdk.com/ja/news_center/press/20251002_01.html)
- [Y. Sun et al., Experimental demonstration of a skyrmion-enhanced strain-mediated physical reservoir computing system, Nature Communications 14, 3434 (2023), Fig. 4, Eq. 3, Discussion and Methods, pp. 4–8.](https://www.nature.com/articles/s41467-023-39207-9)
- [S. Zhang et al., Bipolar loop-like non-volatile strain in the (001)-oriented Pb(Mg₁/₃Nb₂/₃)O₃-PbTiO₃ single crystals, Scientific Reports 4, 4591 (2014), Figs. 2–4.](https://www.nature.com/articles/srep04591)
- [K. D. Stenning et al., Neuromorphic overparameterisation and few-shot learning in multilayer physical neural networks, Nature Communications 15, 7377 (2024), Figs. 1–2.](https://www.nature.com/articles/s41467-024-50633-1)
- [J. Chen et al., Spectral dynamics reservoir computing: High-performance neuromorphic computation from coarse spectra, Science Advances 12, eaei3204 (2026), Figs. 2, 4–6 and Methods, Speech-recognition task.](https://doi.org/10.1126/sciadv.aei3204)
- [National Institute for Materials Science, Reading spectral fluctuations with simple circuits (28 November 2026, in Japanese), research announcement accompanying Chen et al.](https://www.nims.go.jp/press/2026/11/202611280.html)
- [Y. Guo, R. Degraeve and P. Saraza Canflanca, One-transistor reservoir computer using floating body effect, WO 2026/131096 A1 (25 June 2026), read pulses and feature vectors, published patent application.](https://patents.google.com/patent/WO2026131096A1/en)
- [A. E. Hoerl and R. W. Kennard, Ridge Regression: Biased Estimation for Nonorthogonal Problems, Technometrics 12, 55–67 (1970), §2.](https://homepages.math.uic.edu/~lreyzin/papers/ridge.pdf)
- [H. Hewamalage, K. Ackermann and C. Bergmeir, Forecast evaluation for data scientists: common pitfalls and best practices, Data Mining and Knowledge Discovery 37, 788–832 (2023), data leakage and naïve benchmarks.](https://pmc.ncbi.nlm.nih.gov/articles/PMC9718476/)
- [J. Donald et al., Matching of signal, noise and hardware timescales for filtering and forecasting of correlated noise signals, arXiv:2610.10037 (7 October 2026, preprint), Fig. 2.](https://arxiv.org/abs/2610.10037)

撮影は序章と同じ合成例。先読みは仮想課題。内積−1、長さ√3から分極回転109.47°を計算。図4は無次元の自作例で学習・検証・試験の順に四組ずつ。重み0.4/(0.04+λ)を学習用から求め、二乗誤差の平均の平方根を表示。λは0、0.04、0.06、0.16から検証用で選択し0.06に固定。試験用RMSEは√0.1、正則化なしは√2.875、直近値の持続は1。Sunらの図4と方法・考察を照合。原著の0.1秒×50＝5秒、50×(30+1)＝1,550、2,500−600−1,220＝680。原著の式3に基づき、全評価組の二乗誤差の平均の平方根を正解の標準偏差で割った。Chenらの話者分類は7×8＝56、500録音、20回の平均で、時系列予測とは別の指標。 原著の図表は転載せず、模式図と試算を独自に作成した。

## 第8回　常温核融合は起こるのか　序章　金属から余分な熱が出たら、何を疑うか

2027年1月2日確認。表紙：[Palladium crystals](https://commons.wikimedia.org/wiki/File:Palladium_crystals.jpg) · Hi-Res Images of Chemical Elements (2010) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。原写真を掲載枠で切り抜き、紺色を重ねた。本文の解説図は独自作図。原著記載の数値・書誌事項のみを引用し、技術報告は著者による検証範囲を明記した。

- [Project Callisto · Technical reports, Electrochemical loading: replication tests and 60-day experiment (8 September 2026)](<https://callisto.report/>)
- [NIST Chemistry WebBook · Water, condensed phase thermochemistry, ΔfH° (liquid), Chase (1998)](<https://webbook.nist.gov/cgi/formula?ID=C7732185&Mask=2>)
- [Analysis of the published calorimetric evidence for electrochemical fusion of deuterium in palladium · Science (1989)](<https://pubmed.ncbi.nlm.nih.gov/17748706/>)
- [Fleischmann & Pons · Electrochemically induced nuclear fusion of deuterium (1989)](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [Jones et al. · Observation of cold nuclear fusion in condensed matter, Nature (1989)](<https://doi.org/10.1038/338737a0>)
- [Neutron-diffraction observations on the palladium-hydrogen and palladium-deuterium systems · β phase (1957)](<https://doi.org/10.1016/0022-3697(57)90033-1>)
- [Structure of a seeded palladium nanoparticle and its dynamics during the hydride phase transformation · Communications Chemistry (2021), lattice expansion and strain maps](<https://doi.org/10.1038/s42004-021-00500-7>)
- [National Bureau of Standards · Measurements of heat capacity and heat of vaporization of water in the range 0° to 100° C (1939), values at 25 °C](<https://nvlpubs.nist.gov/nistpubs/jres/23/jresv23n2p197_a1b.pdf>)
- [ARPA-E · LENR Workshop (2021), Greco, slide 3: D–D reaction energies](<https://arpa-e.energy.gov/sites/default/files/migrated/2021LENR_workshop_Greco.pdf#page=3>)
- [NIST · CODATA electron volt–joule relationship (exact)](<https://physics.nist.gov/cgi-bin/cuu/Value?Revj>)
- [Upper limits on neutron and γ-ray emission from cold fusion · Nature (1989)](<https://doi.org/10.1038/340029a0>)
- [Electrochemical loading enhances deuterium fusion rates in a metal target · Nature (2025), Fig. 3 and Methods](<https://doi.org/10.1038/s41586-025-09042-7>)
- [Enhanced nuclear fusion in the sub-keV energy regime · Nature Communications (2026), yield plateau and beam-off controls](<https://doi.org/10.1038/s41467-026-74421-1>)
- [Revisiting the cold case of cold fusion · Nature (2019), abstract and conclusions](<https://doi.org/10.1038/s41586-019-1256-6>)

10 W入力と11 W出力は仮想例。軽水の生成熱は0.23/18.0×285830/3600 W。格子の自由膨張は1.035³。図3は比熱4.18 J/(g K)、質量流量m（g/s）、温度差1/(4.18m) K、0.10 Kの偏りによる誤差0.418m W。図4はD–Dの主な2分岐を等確率と仮定し、平均放出エネルギー3.65 MeVに1.602176634×10⁻¹³ J/MeVを乗じた。図5はNature (2025) Fig. 3に伴う本文の飽和値を転記。増加率は100×(後/前−1)、単純平均15.198％。最初の標的の差21.2 n/sからの概算は2×21.2×3.65×1.602176634×10⁻¹³ W。熱出力の実測や利得ではない。 図3は1、2 g/sを並べ、図4の核子は反応前後で陽子と中性子各2個。図5の断面は原著の条件に基づく概念図で、濃度分布や実寸を表さない。

## 第8回 第1章　フライシュマンとポンズは何を測ったのか（2027-01-02確認）

- [M. Fleischmann & S. Pons · Electrochemically induced nuclear fusion of deuterium, J. Electroanal. Chem. 261 (1989), pp. 301–308, experiments 1–3, Tables 1–2](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [M. Fleischmann, S. Pons & M. Hawkins · Errata, J. Electroanal. Chem. 263 (1989), pp. 187–188, items 1–3, 7–8 and 10–11](<https://doi.org/10.1016/0022-0728(89)80141-X>)
- [New Energy Times · Facsimiles of the 1989 paper and errata, pp. 302–305 and 187–188](<https://newenergytimes.com/v2/library/1989/1989FPH/1989FPH.shtml>)
- [原子力百科事典ATOMICA · 常温核融合研究騒動（07-05-06-02）、発表の経緯](<https://atomica.jaea.go.jp/data/detail/dat_detail_07-05-06-02.html>)
- [M. Fleischmann et al. · Calorimetry of the palladium-deuterium-heavy water system, J. Electroanal. Chem. 287 (1990), abstract and calorimeter model](<https://doi.org/10.1016/0022-0728(90)80009-U>)
- [J. Divisek, L. Fürst & J. Balej · Energy balance of D₂O electrolysis with a palladium cathode, Part II, J. Electroanal. Chem. 278 (1990), pp. 99–117, abstract](<https://doi.org/10.1016/0022-0728(90)85126-P>)
- [G. M. Miskelly et al. · Analysis of the published calorimetric evidence for electrochemical fusion of deuterium in palladium, Science 246 (1989), abstract](<https://pubmed.ncbi.nlm.nih.gov/17748706/>)
- [T. I. Quickenden & T. A. Green · A calorimetric study of the electrolysis of D₂O and H₂O at palladium cathodes, J. Electroanal. Chem. 344 (1993), pp. 167–185, abstract](<https://doi.org/10.1016/0022-0728(93)80054-L>)
- [Project Callisto · Electrochemical loading, replication tests, Figs. 7.1(a–b) and 7.4 (8 September 2026)](<https://callisto.report/>)

原図の転載なし。図1と4は原著表1の棒の行を使用。512 mA/cm²の26.8 Wを10/1.25で除して3.35 W、体積π×0.2²×1.25 cm³で除して21.33 W/cm³（原表21.4）。端面を除き0.512×π×0.4×1.25 Aに1.54 Vを乗じて1.239 W。10 W×120 h×3600 s/h＝4.32 MJは閾値の計算で、3.35 Wの持続時間は不明。図2は速報の実験2と訂正、図3は気体放出と再結合の両極限。熱容量200 J/K、温度勾配0.30 K/min、電力5 Wの例はいずれも仮定。1990年続報の実験方法（電流変更・補給・ヒーター加熱）と1993年の全20槽の総時間を区別。

## 第8回 第1章　ジョーンズらが捉えた中性子の信号（2027-01-02確認）

- [S. E. Jones et al. · Observation of cold nuclear fusion in condensed matter, Nature 338 (1989), pp. 737–740, Figs. 1–4 and Eq. 4](<https://doi.org/10.1038/338737a0>)
- [M. Fleischmann & S. Pons · Electrochemically induced nuclear fusion of deuterium, J. Electroanal. Chem. 261 (1989), pp. 301–308, experiments 1–3, Tables 1–2](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [Electrochemical loading enhances deuterium fusion rates in a metal target · Nature (2025), reaction energies and Extended Data Fig. 1](<https://doi.org/10.1038/s41586-025-09042-7>)
- [NIST/SEMATECH · e-Handbook of Statistical Methods, §1.3.6.6.19, Poisson distribution, mean and standard deviation](<https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm>)
- [NIST · Combining uncertainty components, law of propagation of uncertainty](<https://physics.nist.gov/cuu/Uncertainty/combination.html>)
- [D. E. Williams et al. · Upper bounds on ‘cold fusion’ in electrolytic cells, Nature 342 (1989), abstract](<https://doi.org/10.1038/342375a0>)
- [E. Kashy et al. · Search for neutron emission from deuterium-loaded palladium, Phys. Rev. C 40 (1989), abstract](<https://doi.org/10.1103/PhysRevC.40.R1>)
- [D. Aberdam et al. · Limits on neutron emission following deuterium absorption into palladium and titanium, Phys. Rev. Lett. 65 (1990), abstract](<https://doi.org/10.1103/PhysRevLett.65.1196>)
- [M. E. Karahadian & J. N. Munday · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications (2026), controls and background measurements](<https://doi.org/10.1038/s41467-026-74421-1>)

図1–3は原著pp.738–740の記述から独自に描いた概念図。波形・スペクトルは手順の説明で測定値の複製ではない。図2は同時計数の20 µs窓。図3の0.46は全範囲、0.44は両側の領域。仮想例500−1000a、標準偏差√(500＋1000a²)は独立・係数既知の場合のみ。原著の第8測定は統合スペクトルに不算入。図4は第6測定の正味0.0041 s⁻¹、1/0.0041/60＝4.07分、効率0.010で除して発生率0.41 s⁻¹。検出率と放出率、質量当たりの上限は別の量。 図3の模式曲線は345点の仮想背景Bに対し、0.44Bに総面積0.02ΣBの局所的な山を加えた。全域と山の外側で係数を別々に算出できるようにしており、縦軸に実測目盛りは付していない。

## 第8回 第1章　世界の研究室で追試の結果はなぜ分かれたのか（2027-01-02確認）

- [M. H. Miles, K. H. Park & D. E. Stilwell · Electrochemical calorimetric evidence for cold fusion in the palladium–deuterium system, J. Electroanal. Chem. 296 (1990), abstract and discussion of Figs. 3–4](<https://doi.org/10.1016/0022-0728(90)87246-G>)
- [M. Fleischmann & S. Pons · Electrochemically induced nuclear fusion of deuterium, J. Electroanal. Chem. 261 (1989), pp. 301–308, experiments 1–3, Tables 1–2](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [G. M. Miskelly et al. · Analysis of the published calorimetric evidence for electrochemical fusion of deuterium in palladium, Science 246 (1989), abstract](<https://pubmed.ncbi.nlm.nih.gov/17748706/>)
- [J. Divisek, L. Fürst & J. Balej · Energy balance of D₂O electrolysis with a palladium cathode, Part II, J. Electroanal. Chem. 278 (1990), pp. 99–117, abstract](<https://doi.org/10.1016/0022-0728(90)85126-P>)
- [T. A. Green & T. I. Quickenden · Electrolytic preparation of highly loaded deuterides of palladium, J. Electroanal. Chem. 368 (1994), abstract](<https://doi.org/10.1016/0022-0728(93)03067-Y>)
- [C. P. Berlinguette et al. · Revisiting the cold case of cold fusion, Nature 570 (2019), hydrogen loading and Fig. 3](<https://doi.org/10.1038/s41586-019-1256-6>)
- [電力中央研究所 · 常温核融合の基礎的検討（2）パラジウム陰極中の重水素吸蔵率測定系の開発、T94017（1995年4月）、概要](<https://criepi.denken.or.jp/hokokusho/pb/reportDetail?reportNoUkCode=T94017>)
- [T. A. Green & T. I. Quickenden · Calorimetric studies of highly loaded deuterides and hydrides of palladium, J. Electroanal. Chem. 389 (1995), abstract](<https://doi.org/10.1016/0022-0728(95)03925-7>)
- [Project Callisto · Electrochemical Loading Research Final Report, replication scope and Fig. 7.12, 60-day test (September 2026)](<https://callisto.report/>)
- [T. I. Quickenden & T. A. Green · A calorimetric study of the electrolysis of D₂O and H₂O at palladium cathodes, J. Electroanal. Chem. 344 (1993), pp. 167–185, abstract](<https://doi.org/10.1016/0022-0728(93)80054-L>)
- [Callisto Review · Peer Review of the Project Callisto Reports on Cold Fusion (October 2026), commentary by researchers in the field, summary and introduction](<https://callisto.review/review.html>)

図1は円柱側面の面積比を1、直径比を2とした幾何例。論文の直径比6.35/1.4=4.54、逆数22％。図2の計測原理は電中研T94017から独自作図、分布例(0.94+0.80)/2=0.87は仮定。図3はGreenら1994年と1995年の別実験。図4は熱容量の効果。MilesらのFigs.3–4に対応する平均0.14 W×9×86400秒＝108864 J。発熱の核起源は仮定しない。Callistoと研究者の論評は立場を区別。

## 第8回 第1章　米国エネルギー省は何を評価したのか（2027-01-02確認）

- [US DOE, Office of Science · Report of the Review of Low Energy Nuclear Reactions (1 December 2004), pp. 1–5, Review and Process, Charge Elements 1–3. Archived copy, New Energy Times](<https://www.newenergytimes.com/v2/government/DOE2004/DOE-CF-Final-120104.pdf>)
- [US DOE, Energy Research Advisory Board · Cold Fusion Research, DOE/S-0073 (November 1989), Executive Summary and Recommendations 1–6, pp. 1–4](<https://www.osti.gov/servlets/purl/5144772>)
- [Fleischmann & Pons · Electrochemically induced nuclear fusion of deuterium (1989), calorimetry](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [Jones et al. · Observation of cold nuclear fusion in condensed matter, Nature (1989), neutron spectra](<https://doi.org/10.1038/338737a0>)
- [Hagelstein et al. · New Physical Effects in Metal Deuterides (2004), introduction, Figs. 5 and 7, conclusions. Submission to DOE, archived by New Energy Times](<https://newenergytimes.com/v2/library/2004/2004Hagelstein-NewPhysicalEffects.pdf>)
- [NIST · 2022 CODATA adjustment, Energy Equivalents, eV to J, p. 1](<https://physics.nist.gov/cuu/pdf/factors_2022.pdf>)
- [US DOE, ARPA-E · Funding for projects studying low-energy nuclear reactions (2023), eight selections](<https://arpa-e.energy.gov/news-and-events/news-and-insights/us-department-energy-announces-10-million-funding-projects-studying-low-energy-nuclear-reactions>)
- [ARPA-E · LENR project descriptions, p. 1, University of Michigan, Ionizing Radiation Detection for Exploratory Experiments](<https://arpa-e.energy.gov/sites/default/files/2025-01/Project%20Descriptions_LENR.pdf>)
- [Electrochemical loading enhances deuterium fusion rates in a metal target · Nature (2025), Fig. 3](<https://doi.org/10.1038/s41586-025-09042-7>)
- [Enhanced nuclear fusion in the sub-keV energy regime · Nature Communications (2026), abstract and Fig. 3d](<https://doi.org/10.1038/s41467-026-74421-1>)

1989年勧告4と2004年設問1〜3を照合。提案者資料と省の評価を区別。表は審査回答を要約し、回答者数の推定はしない。模式図は独自作図。仮想出力差0.20 W×1800 sと−0.05 W×7200 sの和を比較。360 J/(23.8×10⁶×1.602176634×10⁻¹⁹ J)＝9.44×10¹³。

## 第8回 第2章　新水素エネルギー計画と札幌の実験（2027-01-02確認）

- [H. Kamimura et al. · Excess Heat in Fuel Cell Type Cells from Pure Pd Cathodes Annealed at High Temperatures, ICCF-6 (1996), pp. 45–50, Tables 1–2, Eq. 1 and Figs. 1–9](<https://lenr-canr.org/acrobat/NEDOthesixthin.pdf#page=60>)
- [A. Kubota et al. · Development and Experiments on a Flow Calorimetry System, ICCF-6 (1996), pp. 52–58, §§2.4–3.3 and Figs. 1–6](<https://lenr-canr.org/acrobat/NEDOthesixthin.pdf#page=67>)
- [J. Kasagi & Y. Iwamura · Country History of Japanese Work on Cold Fusion, ICCF-14 (2008), §2 and Fig. 2, retrospective account of the final assessment](<https://lenr-canr.org/acrobat/KasagiJcountryhis.pdf#page=3>)
- [日本原子力研究所「常温核融合」検討グループ · レビュー「常温核融合」、JAERI-Review 95-003（1995年）、2.3節、4章のNHEラボの研究](<https://jopss.jaea.go.jp/pdfdata/JAERI-Review-95-003.pdf#page=14>)
- [Y. Iwamura · Current Status of Research and Development of Condensed Matter Nuclear Science in Japan, J. Condensed Matter Nucl. Sci. 41 (2026), §1.2](<https://jcmns.org/article/163334.pdf#page=3>)
- [N. Asami et al. · Material Behaviour of Highly Deuterium Loaded Palladium by Electrolysis, ICCF-6 (1996), p. 67, abstract and microstructural observations](<https://lenr-canr.org/acrobat/NEDOthesixthin.pdf#page=82>)
- [T. Senjuh et al. · Experimental Study of Electrochemical Deuterium Loading of Pd Cathodes in the LiOD/D₂O System, J. Alloys Compd. 253–254 (1997), §§2–3.2, Figs. 1–4](<https://www.lenr-canr.org/acrobat/SenjuhTexperiment.pdf>)
- [電力中央研究所 · 常温核融合の基礎的検討（2）パラジウム陰極中の重水素吸蔵率測定系の開発、T94017（1995年）、概要](<https://criepi.denken.or.jp/hokokusho/pb/reportDetail?reportNoUkCode=T94017>)
- [T. A. Green & T. I. Quickenden · Calorimetric studies of highly loaded deuterides and hydrides of palladium, J. Electroanal. Chem. 389 (1995), abstract](<https://doi.org/10.1016/0022-0728(95)03925-7>)

ICCF-6印刷頁47–50の式1・表2・図5、54–58の2.4節・図3〜6を原表で確認。試料1–8をエッチング有無別に再集計、横線を0にしない。最大吸蔵比と同時刻値を区別。10×0.983=9.83 W、10.2×0.983=10.0266 W。予算は計画と回顧資料を区別し、終了時の総括は笠木・岩村の回顧による。模式図は独自作図。

## 第8回 第2章　パラジウムからニッケルへ、何が変わったのか（2027-01-02確認）

- [S. Focardi, R. Habel & F. Piantelli · Anomalous Heat Production in Ni-H Systems, Nuovo Cimento A 107 (1994), §§2–4, Figs. 1–5](<https://www.lenr-canr.org/acrobat/FocardiSanomaloush.pdf>)
- [Fleischmann & Pons · Electrochemically induced nuclear fusion of deuterium (1989), calorimetry](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [E. Cerron-Zeballos et al. · Investigation of anomalous heat production in Ni-H systems, Nuovo Cimento A 109 (1996), §§1–7, Figs. 3–4](<https://www.lenr-canr.org/acrobat/CerronZebainvestigat.pdf>)
- [J. Divisek, L. Fürst & J. Balej · Energy balance of D₂O electrolysis with a palladium cathode, Part II, J. Electroanal. Chem. 278 (1990), abstract](<https://doi.org/10.1016/0022-0728(90)85126-P>)
- [H₂ Dissociation on H Precovered Ni(111) Surfaces: Coverage Dependence, Lattice Motion, and Arrangement Effects · J. Phys. Chem. C 122 (2018), pp. 574–583, calculations, abstract](<https://doi.org/10.1021/acs.jpcc.7b10166>)
- [A. D. Johnson et al. · The Chemistry of Bulk Hydrogen: Reaction of Hydrogen Embedded in Nickel with Adsorbed CH₃, Science 257 (1992), pp. 223–225, abstract](<https://doi.org/10.1126/science.257.5067.223>)
- [CIAAW · Hydrogen, isotopic abundance intervals and sources of variation](<https://ciaaw.org/hydrogen.htm>)
- [S. Focardi et al. · Large excess heat production in Ni-H systems, Nuovo Cimento A 111 (1998), Eq. 1, Figs. 1 and 6 and results for cell B on p. 1241](<https://www.lenr-canr.org/acrobat/FocardiSlargeexces.pdf>)
- [T. Kawarada et al. · Heat Measurement in Hydrogen Absorption into Metal Composite Powder and Thin Films, J. Condensed Matter Nucl. Sci. 41 (2026), Figs. 10–13 and conclusions](<https://jcmns.org/article/163336.pdf>)

1994年と1998年の装置の違い、CERNの比較実験を区別。44×24×86400＝91,238,400 J。CERN §1の仮定による一回の充填量からの概算は約1 MJ。セルBは室温との差、61.8×8.5/22.9＝22.94 W（比例近似）。2026年の照射比較は測温点別の推定変化で、合算しない。独自図。

## 第8回 第2章　常温核融合、LENR、凝縮系核科学の違い（2027-01-02確認）

- [RIKEN Accelerator Progress Report 58 (2025), p. 252, ²⁰⁹Bi(⁷⁰Zn,n)²⁷⁸113 and the 20th anniversary of the first observation](<https://www.nishina.riken.jp/researcher/APR/APR058/pdf/252.pdf>)
- [理化学研究所 仁科加速器研究センター · 113番元素はどのようにして発見されたのか？　合成と崩壊系列](<https://www.nishina.riken.jp/113/approach.html>)
- [T. Cap, M. Kowal & K. Siwek-Wilczyńska · The Fusion-by-Diffusion model as a tool to calculate cross sections for the production of superheavy nuclei, EPJ A (2022), introduction, cold and hot fusion](<https://doi.org/10.1140/epja/s10050-022-00891-8>)
- [Fleischmann & Pons · Electrochemically induced nuclear fusion of deuterium (1989), calorimetry](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [CF研究会 · CF（固体内核反応）研究会設立趣意書（1999年4月1日）、第1段落](<https://jcfrs.org/reasons-for-establishing-jcf/>)
- [ICCF-12, Yokohama (2005) · Condensed Matter Nuclear Science, preface and conference details](<https://newenergytimes.com/v2/conferences/2005/ICCF12/ICCF12-Front-Matter-TOC.pdf#page=2>)
- [International Society for Condensed Matter Nuclear Science · About the Society, founding purpose and publications](<https://iscmns.org/about-the-society/>)
- [NIST · 2022 CODATA adjustment, Boltzmann constant in eV/K, electron volt and elementary charge](<https://physics.nist.gov/cuu/pdf/all.pdf>)
- [Electrochemical loading enhances deuterium fusion rates in a metal target · Nature (2025), Fig. 3](<https://doi.org/10.1038/s41586-025-09042-7>)
- [Enhanced nuclear fusion in the sub-keV energy regime · Nature Communications (2026), abstract, proton spectra and Fig. 3](<https://doi.org/10.1038/s41467-026-74421-1>)
- [US DOE, Office of Science · Report of the Review of Low Energy Nuclear Reactions (1 December 2004), pp. 1–5, Review and Process, Charge Elements 1–3. Archived copy, New Energy Times](<https://www.newenergytimes.com/v2/government/DOE2004/DOE-CF-Final-120104.pdf>)
- [ARPA-E · LENR project descriptions, Massachusetts Institute of Technology, Neutron Emission from Laser-Stimulated Metal Hydrides](<https://arpa-e.energy.gov/sites/default/files/2025-01/Project%20Descriptions_LENR.pdf>)
- [NASA Glenn · Lattice Confinement Fusion, description of the fuel and neutron source](<https://www.nasa.gov/glenn/glenn-expertise-space-exploration/lattice-confinement-fusion/>)
- [B. M. Steinetz et al. · Novel Nuclear Reactions Observed in Bremsstrahlung-Irradiated Deuterated Metals, NASA/TP-20205001616 (2020), abstract and conclusions](<https://ntrs.nasa.gov/api/citations/20205001616/downloads/TP-20205001616.pdf#page=7>)

名称は当事者の資料から採り、機構の証拠と区別。ICCF-12序文の呼称とJCFの設立趣意書を照合。30＋83＝113、70＋209−1＝278。300 K×8.617333262×10⁻⁵ eV/K＝0.025852 eV。1 keVはこの約3.87万倍。2020年NASA報告の経路は仮説を含む模式図で、分解と融合の中性子を区別。既存図の転載なし。

## 第8回 第2章　国際会議ICCFがつないだ研究者たち（2027-01-02確認）

- [ICCF-27, Niagara Falls (2026) · Programme, Aug 31 session 2, panel and presentations by Takahashi and Celani](<https://www.iccf-27.org/program/>)
- [J. Kasagi et al. (2025) · Photon radiation calorimetry, JCMNS 39, 210–219, abstract and Fig. 1](<https://jcmns.org/article/134004.pdf>)
- [J. Kasagi et al. (2026) · Radiant spectra of NiCu and Ni, JCMNS 41, 62–72, §§4.2–4.3, Eqs. (1)–(3) and Figs. 3–5](<https://jcmns.org/article/163335.pdf>)
- [M. McKubre (2015) · A Brief History and Introduction to the International Conference Series, table and ICCF-1](<https://www.lenr-canr.org/acrobat/McKubreMCHabriefhist.pdf>)
- [ICCF-27 · Welcome from the chair, origins and venue](<https://www.iccf-27.org/welcome/>)
- [J. Kasagi & Y. Iwamura (ICCF-14) · Country History of Japanese Work on Cold Fusion, ICCF3 and Table 1](<https://www.lenr-canr.org/acrobat/KasagiJcountryhis.pdf>)
- [CF研究会（1999年4月1日）設立趣意書](<https://jcfrs.org/reasons-for-establishing-jcf/>)
- [ICCF-12 (2005) · Yokohama proceedings, organising and international advisory committees](<https://newenergytimes.com/v2/conferences/2005/ICCF12/ICCF12-Front-Matter-TOC.pdf#page=3>)
- [S. Narita (2026) · Preface, ICCF26 proceedings, JCMNS 41](<https://jcmns.org/article/162972-preface/attachment/347950.pdf>)
- [東北大学電子光理学研究センター・クリーンプラネット（2015年3月30日）共同研究部門設立](<https://www.tohoku.ac.jp/japanese/newimg/pressimg/tohokuuniv-press20150330_01web.pdf>)
- [北村晃・高橋亮人（2015年）ICCF19報告、研究体制・組織の改編](<https://jcfrs.org/file/iccf19-report.pdf#page=3>)
- [T. Itoh et al. (2022) · Optical observation of spontaneous heat bursts, JCMNS 36, 274–284, abstract and Fig. 3](<https://jcmns.org/article/72601.pdf>)

ICCF27の第2セッションと各会議の名簿に基づく独自図表。参加人数132+37=169、発表44+35=79。2026年論文pp.68–69の式(2)と図5(a)を直接照合。10 Wは検算点で、合計22.914 W、支持具12.914 W。直前の係数を記載順で使うと36.773 W。原データの再解析ではない。資料の転載なし。

## 第8回 第3章　原子核を隔てるクーロン障壁（2027-01-02確認）

- [R. Finger, T. C. Hansen & H. Kohlmann (2022) · In situ neutron diffraction, J. Appl. Cryst. 55, 67–73, Table 2](<https://journals.iucr.org/j/issues/2022/01/00/tu5015/>)
- [J. E. Worsham Jr., M. K. Wilkinson & C. G. Shull (1957) · Neutron diffraction of palladium–hydrogen and palladium–deuterium, abstract](<https://www.sciencedirect.com/science/article/pii/0022369757900331>)
- [NIST · 2022 CODATA, deuteron rms charge radius, elementary charge, Boltzmann and fine-structure constants, ℏc](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [D. Boal, Simon Fraser University · PHYS 390, Lecture 18, pp. 1–2: Coulomb repulsion and turning points](<https://www.sfu.ca/~boal/390lecs/390lec18.pdf>)
- [M. E. Karahadian et al. (2026) · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845, Fig. 2 and Methods: Beam-only runs](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)

図は独自作成。Fingerらの表2の360 K、β相、格子定数4.03749 Åと4.04788 Å、重水素組成0.560と0.626を比較。格子間隔はa/√2。2022 CODATAのαℏc=1.43996455 MeV fm、kT=0.0310224 eV。古典的な正面衝突、遮蔽なし、250、1000、6500 eVでの距離を計算。5 fmは比較用、実測の閾値ではない。

## 第8回 第3章　トンネル効果は核融合の確率をどう変えるか（2027-01-02確認）

- [C. Wilhelmer et al. (2026) · Electron trapping in silicon nitride, Fig. 1(a), doi:10.1088/1361-648X/ae8b4d](<https://ir.arcnl.nl/pub/596/00432publishedVersion.pdf#page=2>)
- [B. Zwiebach, MIT 8.06 (2018) · Semiclassical approximation, §§3.2–3.5: matching and tunnelling](<https://www.ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/bf207c35150e1f5d93ef05d4664f406d_MIT8_06S18ch3.pdf>)
- [D. Boal, Simon Fraser University · PHYS 390, Lecture 18, pp. 1–2: Coulomb repulsion and turning points](<https://www.sfu.ca/~boal/390lecs/390lec18.pdf>)
- [NIST · CODATA 2022, deuteron–electron mass ratio, deuteron mass energy equivalent and fine-structure constant](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [M. E. Karahadian et al. (2026) · Nature Communications 17, 8845, Methods, Eqs. (7)–(8) and thick-target yields](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)
- [D. S. Leonard et al. · Precision measurements of D–D cross sections at Big-Bang nucleosynthesis energies, §§II–III, Tables I and III](<https://arxiv.org/pdf/nucl-ex/0601035>)

すべて独自図。電子の障壁と波は模式図。裸のD-DにEG=1875612.945×(π/137.035999177)² keV、転回点は1440/E fm（EはkeV）。Leonardらの表III下3行でEd/2をEに採り、陽子分岐のみσE/Gを再計算。断面積の1σのみを同じ倍率で換算、エネルギー誤差や点間の共分散は含めず。

## 第8回 第3章　重水素の核融合で何が飛び出すのか（2027-01-02確認）

- [IAEA · Fusion Physics, Table 1.1, D–D reaction energies and approximate branching fractions](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [TUNL · Energy Levels of Light Nuclei, A = 4 (1992TI02), reactions 1, 3 and 4](<https://nucldata.tunl.duke.edu/nucldata/HTML/A=4/04He_1992.shtml>)
- [J. Fein, E. Brubaker & P. Marleau · Light Output for EJ309 Liquid Scintillator, Fig. 3 and pulse-shape discrimination](<https://www.osti.gov/servlets/purl/1120212>)
- [M. E. Karahadian et al. (2026) · Nature Communications 17, 8845, Fig. 1 and Methods: particle detection, background and calibration](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)
- [NIST · CODATA 2022, deuteron, proton, triton, neutron, helion and alpha particle mass energy equivalents](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [D. S. Leonard et al. · Precision measurements of D–D cross sections, Fig. 4, Tables I, III and V](<https://arxiv.org/pdf/nucl-ex/0601035>)
- [US DOE, Energy Research Advisory Board (1989) · Cold Fusion, §B.1, The D + D Branching Ratios](<https://www.osti.gov/servlets/purl/5144772#page=29>)

転載なし。核質量からQp=4.032664、Qn=3.268857 MeV。低速での二体分配は相手の質量に比例、図の数値はIAEA表示。Leonard表IIIの21.07/(21.07+19.77)。2026年原著の検出器と較正を整理、3.02−0.224−0.030 MeV、4時間の背景期待値を計算。

## 第8回 第3章　ミューオンはなぜ核融合を促すのか（2027-01-02確認）

- [Y. Toyama et al. (2026) · Direct observation of muonic molecules in resonance states critical to muon catalyzed fusion, Science Advances 12, ead3321, Figs. 1–4 and Discussion](<https://doi.org/10.1126/sciadv.aed3321>)
- [NIST · CODATA 2022, muon–electron and deuteron–electron mass ratios, Bohr radius, Rydberg energy](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [S. E. Jones et al. (1986) · Observation of unexpected density effects in muon-catalyzed d-t fusion, Phys. Rev. Lett. 56, 588, abstract and conclusion](<https://physics.byu.edu/docs/publication/1970>)
- [理化学研究所ほか（2026年4月16日）ミュオン触媒核融合を駆動するミュオン分子の直接観測](<https://www.riken.jp/press/2026/20260416_3/index.html>)
- [B. Zwiebach, MIT 8.06 · Semiclassical approximation, §3.5, tunnelling](<https://www.ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/bf207c35150e1f5d93ef05d4664f406d_MIT8_06S18ch3.pdf>)
- [MIT 3.024 · Lecture 9, hydrogen, reduced mass, energy levels and Bohr radius](<https://ocw.mit.edu/courses/3-024-electronic-optical-and-magnetic-properties-of-materials-spring-2013/5c2116c92a8c7204af60846da432d6b5_MIT3_024S13_2012lec9.pdf>)
- [IAEA · Fusion Physics, Table 1.1, D–T reaction products and energies](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [C. Petitjean · Review of Muon-Catalyzed Deuterium-Tritium Experiments, effective sticking](<https://theor.jinr.ru/~mcf07/abstracts/Petitjean.pdf>)
- [S. E. Jones et al. (1989) · Observation of cold nuclear fusion in condensed matter, Nature 338, 737–740](<https://doi.org/10.1038/338737a0>)
- [NIST · Microcalorimeter Detector, transition-edge sensor principle](<https://www.nist.gov/laboratories/tools-instruments/microcalorimeter-detector>)

図解は全て独自。原子半径はa₀mₑ/mᵣ、mᵣ/mₑ=195.742、270.34 fm、遷移エネルギーの非相対論的概算1.9974 keV。Jonesらの150回とToyamaらのX線強度比0.64は異なる標的。損失例0.995の100乗と200乗、崩壊を除いた計算。

## 第8回 第4章　パラジウムはなぜ水素を大量に吸蔵できるのか（2027-01-02確認）

- [T. Graham (1869) · On the Relation of Hydrogen to Palladium, Proc. R. Soc. Lond. 17, 212–220, Expt. 1](<https://upload.wikimedia.org/wikipedia/commons/b/b5/On_the_Relation_of_Hydrogen_to_Palladium_%28IA_jstor-112377%29.pdf#page=1>)
- [CIAAW · Abridged Standard Atomic Weights, H and Pd](<https://ciaaw.org/abridged-atomic-weights.htm>)
- [M. Schwarzer et al. (2022) · Adsorption and Absorption Energies of Hydrogen with Palladium, J. Phys. Chem. C, isotope-specific energies](<https://doi.org/10.1021/acs.jpcc.2c04567>)
- [R. Finger, T. C. Hansen & H. Kohlmann (2022) · In situ neutron diffraction, J. Appl. Cryst. 55, 67–73, Table 2](<https://journals.iucr.org/j/issues/2022/01/00/tu5015/>)
- [L. J. Bannenberg et al. (2026) · Influence of Hydrogen-Incorporation on the Bulk Electronic Structure and Chemical Bonding in Palladium, Advanced Science 13, e22098, Figs. 2 and 5](<https://doi.org/10.1002/advs.202522098>)
- [T. Scheler et al. (2011) · Synthesis and properties of platinum hydride, Phys. Rev. B 83, 214106](<https://doi.org/10.1103/PhysRevB.83.214106>)

GrahamのExpt. 1（pp. 212–213）のガス質量と針金質量から原子数比0.719、質量分率0.677％を再計算。936倍は0 ℃・760 mmHg換算。Fig. 2はH₂ 1分子に統一した始終状態の差（−0.98＋2×0.41 eV）で、遷移障壁ではない。Fig. 3は通常の面心立方単位胞と辺の投影、Fig. 4は原著Fig. 2の反射率解析に基づく模式図。面間隔と膜厚を区別。

## 第8回 第4章　水素化物の相転移と格子膨張（2027-01-02確認）

- [R. Finger et al. (2022) · A double-walled sapphire single-crystal gas-pressure cell (type III) for in situ neutron diffraction, Table 2 and Figs. 8–9](<https://journals.iucr.org/j/issues/2022/01/00/tu5015/>)
- [L. J. Bannenberg et al. (2026) · Influence of Hydrogen-Incorporation on the Bulk Electronic Structure and Chemical Bonding in Palladium, Fig. 2](<https://doi.org/10.1002/advs.202522098>)
- [T. C. Narayan et al. (2017) · Direct visualization of hydrogen absorption dynamics in individual palladium nanoparticles, Figs. 1–4](<https://doi.org/10.1038/ncomms14020>)
- [C. Atlan et al. (2025) · Probing Strain in Individual Palladium Nanocrystals during Electrochemically Induced Phase Transitions, JACS 147, 25417–25428](<https://doi.org/10.1021/jacs.5c05102>)
- [IUCr · Online Dictionary of Crystallography, Bragg’s law](<https://dictionary.iucr.org/Bragg%27s_law>)
- [C. Andersson et al. (2025) · Hydride formation pressures and kinetics in individual Pd nanoparticles with systematically varied levels of plastic deformation, Figs. 2–4](<https://doi.org/10.1038/s41467-025-64311-3>)
- [C. Andersson (2025) · Data for hydrogenation of compressed nanoparticles, Zenodo v1](<https://zenodo.org/records/15553768>)

Fingerらの表2を採用。図8説明の0.518と図9・表2の0.560の差は理由を推定せず感度を併記。格子体積比1.10374、1.540 Åと仮定した111の2θは39.921、38.577度。平均0.30は仮定。Narayanらの図1の時間列と動画解析による推移を模式化。D=2×10⁻¹² m²/s、L=43 nmでL²/(2D)=0.462 ms。光学測定のデータセットは発表と同じ一組。

## 第8回 第4章　金属中の水素はどう量子拡散するのか（2027-01-02確認）

- [T. Ozawa et al. (2025) · Observation of proton tunneling correlated with phonons and electrons in Pd, Science Advances 11, ady8495, Figs. 1–5](<https://doi.org/10.1126/sciadv.ady8495>)
- [東京大学生産技術研究所（2025）見えない水素の動きを捉えた](<https://www.iis.u-tokyo.ac.jp/ja/news/4928/>)
- [J. Völkl et al. (1971) · Reversed Isotope Dependence for Hydrogen Diffusion in Palladium, Z. Naturforsch. A 26, 922–923](<https://doi.org/10.1515/zna-1971-0522>)
- [Y. de Ribaupierre & F. D. Manchester (1973) · Isotope dependence for hydrogen diffusion in palladium at low temperatures](<https://doi.org/10.1088/0022-3719/6/21/002>)
- [H. Kimizuka et al. (2018) · Mechanism of fast lattice diffusion of hydrogen in palladium, Phys. Rev. B 97, 014102, Figs. 2 and 8](<https://doi.org/10.1103/PhysRevB.97.014102>)
- [M. Kofu et al. (2016) · Hydrogen diffusion in bulk and nanocrystalline palladium: A quasielastic neutron scattering study](<https://doi.org/10.1103/PhysRevB.94.064303>)
- [J. Völkl · The Gorsky Effect, Jülich conference proceedings, relaxation time and specimen size](<https://juser.fz-juelich.de/record/884712/files/J%C3%BCl_Conf_006%2C2.pdf?subformat=pdfa#page=73>)
- [H. Kimizuka et al. (2025) · Ab initio path-integral simulations of hydrogen-isotope diffusion in face-centred cubic metals, Figs. 1–4](<https://doi.org/10.1088/1361-648X/adc060>)
- [T. Zhang et al. (2026) · Inverse isotope effect in Pd: First-principles insights into hydrogen isotope diffusion, dissolution, and permeation](<https://doi.org/10.1016/j.comptc.2026.115710>)
- [H. Kimizuka et al. (2019) · Unraveling anomalous isotope effect on hydrogen diffusivities in fcc metals from first principles including nuclear quantum effects](<https://doi.org/10.1103/PhysRevB.100.024104>)

Völklらの原式はcm²/sをm²/sに換算。300 Kの比は0.68 exp(0.020/kT)=1.474。H/Dの測定とH/Tの経路積分計算を区別。小澤らの単結晶による位置同定、多結晶膜での速度評価は別試料。T→Oの緩和を長距離拡散と同一視しない。独自作図。

## 第8回 第4章　空孔・転位・粒界に集まる水素（2027-01-02確認）

- [B. J. Heuser et al. (2014) · Direct Measurement of Hydrogen Dislocation Pipe Diffusion in Deformed Polycrystalline Pd Using Quasielastic Neutron Scattering, Phys. Rev. Lett. 113, 025504](<https://doi.org/10.1103/PhysRevLett.113.025504>)
- [O. Yu. Vekilova et al. (2009) · First-principles study of vacancy-hydrogen interaction in Pd, Tables II–III](<https://doi.org/10.1103/PhysRevB.80.024101>)
- [B.-L. Ma et al. (2020) · Effects of Monovacancy and Divacancies on Hydrogen Solubility, Trapping and Diffusion Behaviors in fcc-Pd by First Principles, §3.2, Figs. 2–3](<https://doi.org/10.3390/ma13214876>)
- [D. R. Trinkle et al. (2011) · Nanoscale hydride formation at dislocations in palladium: Ab initio theory and inelastic neutron scattering measurements](<https://doi.org/10.1103/PhysRevB.83.174116>)
- [X. Zhou et al. (2016) · Chemomechanical Origin of Hydrogen Trapping at Grain Boundaries in fcc Metals](<https://doi.org/10.1103/PhysRevLett.116.075502>)
- [N. Tuchinda, M. Wagih & C. A. Schuh (2025) · Interstitial solute segregation at triple junctions, Phys. Rev. Materials 9, 056002](<https://doi.org/10.1103/PhysRevMaterials.9.056002>)
- [H. Khanchandani et al. · Hydrogen and deuterium charging of lifted-out specimens for atom probe tomography, version 2](<https://doi.org/10.12688/openreseurope.14176.2>)
- [C. Huang et al. (2026) · Towards observing interstitial hydrogen in solution in metal lattices, Nature 659, 357–364, Fig. 1](<https://doi.org/10.1038/s41586-026-11238-4>)
- [Y.-S. Chen et al. (2020) · Observation of hydrogen trapping at dislocations, grain boundaries, and precipitates, Science 367, 171–175](<https://doi.org/10.1126/science.aaz0122>)

Vekilovaらの表II・IIIは空孔の形成エネルギーと捕獲エネルギーを区別。−0.23、−0.24、−0.16、−0.16、−0.19、−0.18 eV。6個までの計算と別モデルでの8個を区別。Heuserらの通常D₀=0.005、転位のD₀≈10⁻⁵ cm²/sをSI換算、200、250 Kで比較。粒径依存は相似体、Huangらの近接距離は検出原子の統計であり核間距離の下限ではない。

## 第8回 第5章　電子は原子核どうしの反発をどこまで弱めるか（2027-01-02確認）

- [A. Kowalska et al. (2025) · Electron Screening in Deuteron–Deuteron Reactions on a Zr Target with Oxygen and Carbon Contamination, Table 1, Fig. 7 and §5](<https://doi.org/10.3390/ma18061331>)
- [NIST · CODATA 2022, deuteron mass energy equivalent, fine-structure constant and ℏc](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [H. J. Assenbaum, K. Langanke & C. Rolfs (1987) · Effects of electron screening on low-energy fusion cross sections](<https://doi.org/10.1007/BF01289572>)
- [A. Huke et al. (2008) · Enhancement of deuteron-fusion reactions in metals and experimental implications, Phys. Rev. C 78, 015803](<https://doi.org/10.1103/PhysRevC.78.015803>)
- [M. E. Karahadian et al. (2026) · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845, Fig. 3 and Methods](<https://doi.org/10.1038/s41467-026-74421-1>)
- [A. Kowalska et al. (2023) · Crystal Lattice Defects in Deuterated Zr in Presence of O and C Impurities Studied by PAS and XRD for Electron Screening Effect, Table 1](<https://www.mdpi.com/1996-1944/16/18/6255>)
- [K. Czerski et al. (2016) · Screening and resonance enhancements of the ²H(d, p)³H reaction yield in metallic environments, EPL 113, 22001](<https://doi.org/10.1209/0295-5075/113/22001>)
- [Electron Screening in Laboratory Nuclear Reactions (2024) · Review of deuterated zirconium experiments, refs. 20–21](<https://www.mdpi.com/2571-712x/7/3/50>)

Uₑ=100 eVの例は障壁透過の指数因子のみ。P(E)=exp[−√(986/E)]、Eは重心系keV。4 keVの正面衝突は1440/4、1440/4.1 fm。Kowalskaら表1のÅからnmに換算、図7の本文に示した概数は比較系列の初期値を保持。2016年の共鳴仮説を含む値と混同しない。2026年の実験は第9章で詳述。

## 第8回 第5章　ナノ粒子と異種金属界面の役割（2027-01-02確認）

- [L. P. Matte et al. · Direct Observation of Phase Change Accommodating Hydrogen Uptake in Bimetallic Nanoparticles, ACS Nano 19 (2025), Figs. 2–6, Discussion and Methods (XAS, AP-GIXS, hydrogen storage)](<https://doi.org/10.1021/acsnano.4c18013>)
- [T. Kawarada et al. · Heat Measurement in Hydrogen Absorption into Metal Composite Powder and Thin Films, J. Condensed Matter Nucl. Sci. 41 (2026), Figs. 10–13](<https://jcmns.org/article/163336.pdf>)
- [M. Yamauchi et al. · Nanosize Effects on Hydrogen Storage in Palladium, J. Phys. Chem. C 112 (2008), abstract and particle diameters](<https://doi.org/10.1021/jp710447j>)
- [Hydrogen Absorption in the Core/Shell Interface of Pd/Pt Nanoparticles · JACS 130 (2008), pp. 1818–1819, abstract](<https://doi.org/10.1021/ja078126k>)
- [H. Kobayashi et al. · Atomic-Level Pd-Pt Alloying and Largely Enhanced Hydrogen-Storage Capacity in Bimetallic Nanoparticles Reconstructed from Core/Shell Structure by a Process of Hydrogen Absorption/Desorption, JACS 132 (2010), abstract](<https://doi.org/10.1021/ja1013163>)
- [CIAAW · Abridged Standard Atomic Weights, H and Pd](<https://ciaaw.org/abridged-atomic-weights.htm>)
- [R. Gao et al. · Interfacial stress decoupling enables stable palladium-based hydrogen sensing, Nature Communications (2026), Figs. 1 and 4d–e](<https://doi.org/10.1038/s41467-026-69499-6>)

図は転載せず構造・測定原理を独自に模式化。球の面積πD²、内側の体積率(1−2t/D)³。t=0.25 nmは説明用。Pd比は金属の原子分率、担持量は質量分率。MatteらFig.5dとMethodsのガス条件を区別。100 g中1 gの純Pdを仮定し1.008/106.42 gと比較、局所への帰属はしない。

## 第8回 第5章　格子振動と核反応を結ぶ仮説（2027-01-02確認）

- [A. Nazeeri et al. · Coupling of a Nuclear Transition to a Surface Acoustic Wave, Physical Review Letters 136, 183801 (2026), Figs. 1–3 and Eq. 1](<https://doi.org/10.1103/tc97-98f7>)
- [N. Dauphas et al. · SciPhon: a data analysis software for nuclear resonant inelastic X-ray scattering, J. Synchrotron Rad. 25 (2018), §§2.8–2.9, detailed balance and recoil energy](<https://journals.iucr.org/s/issues/2018/05/00/fv5085/index.html>)
- [NIST · CODATA 2022, Planck constant in eV/Hz, speed of light, deuteron and alpha particle mass energy equivalents](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [V. E. Antonov et al. · Neutron spectroscopy of H impurities in PdD: Covibrations of the H and D atoms, Physical Review B 80, 134302 (2009), abstract, optical spectra at 5 K](<https://doi.org/10.1103/PhysRevB.80.134302>)
- [P. L. Hagelstein et al. · Models for nuclear fusion in the solid state, arXiv:2501.08338 (2025), preprint, abstract: generalized nuclear Dicke model](<https://arxiv.org/abs/2501.08338>)
- [I. Chaudhary & P. Hagelstein · Inclusion of phonon exchange in a nuclear matrix element, cond-mat/0606585 (2006), introduction and matrix elements](<https://arxiv.org/abs/cond-mat/0606585>)
- [F. Metzler, P. L. Hagelstein & S. Lu · Developing Phonon–Nuclear Coupling Experiments with Vibrating Plates and Radiation Detectors, JCMNS 24 (2017), pp. 98–113, abstract and vibration measurements](<https://jcmns.org/article/72439-developing-phonon-nuclear-coupling-experiments-with-vibrating-plates-and-radiation-detectors.pdf>)

論文の図は転載せず模式図を作成。h×97.9 MHz = 404.88 neV、ドップラー速度8.43 mm/s。Fig. 3は一様な変位でJₙ(β)²、n=0,±1,±2を百分率小数一位に丸めた。反応エネルギーは2×1875.612945−3727.3794118 MeV、37 meVで割る。増強率の適用例は説明用の仮定。

## 第8回 第5章　多体核反応モデルは何を説明できるか（2027-01-02確認）

- [NIST · CODATA 2022, Planck constant in eV/Hz, speed of light, deuteron and alpha particle mass energy equivalents](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [A. Takahashi · Physics of Cold Fusion by TSC Theory, JCMNS 13 (2014), pp. 565–578, §§1–2, Figs. 1–4](<https://jcmns.org/article/72286.pdf>)
- [A. Takahashi · Nuclear Products of Cold Fusion by TSC Theory, JCMNS 15 (2015), pp. 11–22, Fig. 5 and Table 2](<https://jcmns.org/article/72320-nuclear-products-of-cold-fusion-by-tsc-theory.pdf>)
- [A. Takahashi · Dynamic Mechanism of TSC Condensation Motion, JCMNS 2 (2009), pp. 33–44, one-dimensional model](<https://jcmns.org/article/72113-dynamic-mechanism-of-tsc-condensation-motion.pdf>)
- [D. R. Tilley et al. · Energy levels of light nuclei A = 8, 9, 10, Nuclear Physics A 745 (2004), ⁸Be, α + α threshold](<https://nucldata.tunl.duke.edu/nucldata/ourpubs/08_2004.pdf>)
- [D. Fernández Ruiz et al. · First determination of the isospin mixing in the ⁸Be 2⁺ doublet via ⁸B beta decay, Physics Letters B 880 (2026), 140791, Fig. 1 and coincidence analysis](<https://doi.org/10.1016/j.physletb.2026.140791>)
- [L. Fu et al. · Identification for Ground-state ⁸Be in ¹²C + ²⁰⁹Bi Reaction Based on Kinematic Reconstruction, Atomic Energy Science and Technology 59 (2025), pp. 2393–2399, abstract](<https://doi.org/10.7538/yzk.2025.youxian.0049>)

図は独自作図。TSCは仮説、1.4 fsは初期条件付きの計算。Q=4×1875.612945−2×3727.3794118 MeV、励起はさらに0.09184 MeVを引く。47.693 MeV×1.602176634×10⁻¹³ J/MeVで1 Wを割り、分岐と検出確率の仮定を掛けた。Fig.5は等質量・非相対論、1 MeV×(1−cosθ)。

## 第8回 第6章　三菱重工が報告した元素変換の検証（2027-01-02確認）

- [D. Kidwell et al. · Evaluation of the Claim of Transmutation of Cesium to Praseodymium with the MHI Structure, Part 2, ICCF-15 (2009), split foils and conclusions](<https://newenergytimes.com/v2/conferences/2009/ICCF15/Pres/b24-S3_06_Kidwell-EvaluationClaimTransmutation.pdf>)
- [Y. Iwamura, M. Sakano & T. Itoh · Elemental Analysis of Pd Complexes: Effects of D₂ Gas Permeation, JJAP 41 (2002), pp. 4642–4650, Figs. 2–4 and Eq. 1](<https://doi.org/10.1143/JJAP.41.4642>)
- [NIST · Atomic Weights and Isotopic Compositions for Cesium, ¹³³Cs](<https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=Cs>)
- [NIST · Atomic Weights and Isotopic Compositions for Praseodymium, ¹⁴¹Pr](<https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=Pr>)
- [C. J. Powell · Practical Guide for Inelastic Mean Free Paths, Effective Attenuation Lengths, Mean Escape Depths, and Information Depths in X-ray Photoelectron Spectroscopy (2020), Eq. 4](<https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=929257>)
- [N. Takahashi et al. · Detection of Pr in Cs Ion-implanted Pd/CaO Multilayer Complexes with and without D₂ Gas Permeation, JCMNS 13 (2014), pp. 579–585, Figs. 3–6 and Table 2](<https://jcmns.org/article/72283.pdf>)
- [T. Hioki et al. · Inductively Coupled Plasma Mass Spectrometry Study on the Increase in the Amount of Pr Atoms for Cs-Ion-Implanted Pd/CaO Multilayer Complex with Deuterium Permeation, JJAP 52 (2013), 107301, abstract](<https://doi.org/10.7567/JJAP.52.107301>)
- [Y. Iwamura · Current Status of Research and Development of Condensed Matter Nuclear Science in Japan, JCMNS 41 (2026), Fig. 7 and discussion of Ref. 16](<https://jcmns.org/article/163334.pdf>)
- [NIST · CODATA 2022, Avogadro constant, atomic mass constant energy equivalent and electron volt](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [Y. Iwamura · Response to Kidwell at ICCF-15, Rome, 6 October 2009, conference transcript, sample preparation and depth profile](<https://www.newenergytimes.com/v2/news/2010/35/35pdf/Transcript-Iwamura-RebuttalToKidwell-ICCF15..pdf>)
- [NIST · Atomic Weights and Isotopic Compositions for Hydrogen, ²H](<https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=H>)

図は転載なし。原報のÅを0.1 nmに換算し層順を図示。減衰長2 nmは比較モデル。中性原子質量で(132.905451961+4×2.01410177812−140.9076576)×931.494 MeV、1 eV=1.602176634×10⁻¹⁹ J、120 hで割る。2013年最大値と2014年の対照を区別。2009年は会議発表と応答記録、2026年の総説は当事者評価。

## 第8回 第6章　大阪大学と神戸大学のナノ複合金属研究（2027-01-02確認）

- [Y. Iwamura, T. Itoh & J. Kasagi · Replication Experiments at Tohoku University on Anomalous Heat Generation Using Nickel-based Binary Nanocomposites and Hydrogen Isotope Gas, JCMNS 24 (2017), Eqs. 1–2, Fig. 8 and Table 2](<https://jcmns.org/article/72441-replication-experiments-at-tohoku-university-on-anomalous-heat-generation-using-nickel-based-binary-nanocomposites-and-hydrogen-isotope-gas.pdf>)
- [Y. Iwamura · Current Status of Research and Development of Condensed Matter Nuclear Science in Japan, JCMNS 41 (2026), NEDO collaboration and Figs. 10–11](<https://jcmns.org/article/163334.pdf>)
- [Y. Arata & Y.-C. Zhang · A New Energy caused by “Spillover-Deuterium”, Proc. Japan Acad. B 70 (1994), p. 106, double structure](<https://www.jstage.jst.go.jp/article/pjab1977/70/7/70_7_106/_pdf>)
- [荒田吉明・張月嫦「『固体核融合』実用炉の達成」高温学会誌34巻（2008年）、図1–2](<https://doi.org/10.7791/jhts.34.85>)
- [A. Kitamura et al. · Anomalous Effects in Charging of Pd Powders with High Density Hydrogen Isotopes (2009), §§2–3, abstract and Fig. 1](<https://lenr-canr.org/acrobat/KitamuraAanomalouse.pdf>)
- [A. Kitamura et al. · Excess heat evolution from nanocomposite samples under exposure to hydrogen isotope gases, International Journal of Hydrogen Energy 43 (2018), pp. 16187–16200, abstract and experiment](<https://doi.org/10.1016/j.ijhydene.2018.06.187>)
- [NIST · CODATA 2022, Avogadro constant, atomic mass constant energy equivalent and electron volt](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [A. Takahashi et al. · Latest Progress in Research on AHE and Circumstantial Nuclear Evidence by Interaction of Nano-Metal and H(D)-Gas, JCMNS 33 (2020), pp. 14–32, sample preparation and Fig. 1](<https://jcmns.org/article/72548.pdf>)
- [Project Callisto · Gas-phase calorimetry, pressure and temperature ranges, 8 September 2026](<https://callisto.report/>)

全図独自。2017年Table 2の範囲を別の軸で比較、PNZ室温値も同表に限定。2026年Fig.10の数値と混合しない。回収率0.75→0.79は仮定。1.86 MJ/(0.29 mol×96485 J/mol)=66.47 eV/H、原報67.8との差を明示。

## 第8回 第6章　東北大学の金属多層膜と異常発熱の報告（2027-01-02確認）

- [J. Kasagi, T. Itoh & Y. Iwamura · Photon Radiation Calorimetry for Anomalous Heat Generation in NiCu Multilayer Thin Film During Hydrogen Gas Desorption, JCMNS 39 (2025), Table 1 and Fig. 2](<https://jcmns.org/article/134004-photon-radiation-calorimetry-for-anomalous-heat-generation-in-nicu-multilayer-thin-film-during-hydrogen-gas-desorption/attachment/275442.pdf>)
- [J. Kasagi et al. · Measurement of Radiant Spectrum for Excess Heat Generation in NiCu and Ni Thin Film During Hydrogen Gas Desorption, JCMNS 41 (2026), §§2–4, Figs. 1–6 and Eqs. 1–4](<https://jcmns.org/article/163335.pdf>)
- [伊藤岳彦・笠木治郎太「輻射熱量観測による異常発熱エネルギー生成」プラズマ・核融合学会誌101巻（2025年）、図6–7](<https://www.jspf.or.jp/Journal/PDF_JSPF/jspf2025_09/jspf2025_09-344.pdf>)
- [岩村康弘「ナノ構造複合金属薄膜からの異常発熱と試料分析」プラズマ・核融合学会誌101巻（2025年）、図2](<https://www.jspf.or.jp/Journal/PDF_JSPF/jspf2025_09/jspf2025_09-339.pdf>)
- [NIST · System for infrared spectral emittance of materials, measurement principle](<https://www.nist.gov/laboratories/tools-instruments/system-infrared-spectral-emittance-materials>)
- [NIST · CODATA 2022, Planck and Boltzmann constants, speed of light, electron volt and Stefan–Boltzmann constant](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)

原図の転載なし。膜厚の和、2025年表1の灰色体放射比、1000 Kのエネルギー分布 E³/[exp(E/kT)−1]、215時間で平均1 Wの積算を独自に計算。2026年の図6の観測区間と外挿を区別。

## 第8回 第6章　クリーンプラネットの量子水素エネルギーとは（2027-01-02確認）

- [NIST Chemistry WebBook · Hydrogen, molecular weight](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C1333740&Mask=1>)
- [NIST Chemistry WebBook · Water, gas-phase thermochemistry, CODATA review value](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1>)
- [クリーンプラネット「QHeの発熱現象とは？」エネルギー密度と長期発熱実験例](<https://www.cleanplanet.co.jp/technology/>)
- [国際公開 WO2018230447A1「発熱装置および発熱方法」（2018年）、発熱体と多層膜](<https://patents.google.com/patent/WO2018230447A1/ja>)
- [東北大学・クリーンプラネット「凝縮系核反応に関する共同研究部門設立」（2015年3月30日）](<https://www.tohoku.ac.jp/japanese/2015/03/press20150330-01.html>)
- [岩村康弘「ナノ構造複合金属薄膜からの異常発熱と試料分析」プラズマ・核融合学会誌101巻（2025年）、要旨・図1–2と試料分析](<https://www.jspf.or.jp/Journal/PDF_JSPF/jspf2025_09/jspf2025_09-339.pdf>)
- [東京大学生産技術研究所ほか「見えない水素の動きを捉えた」（2025年）、図2–3、Science Advances 11, ady8495](<https://www.iis.u-tokyo.ac.jp/ja/news/4928/>)
- [クリーンプラネット「エネルギー量」比較図、注記の単位はkJ/g](<https://www.cleanplanet.co.jp/cms/wp-content/themes/cleanplanet/images/technology/ja/fig_02-light.png>)
- [NIST Chemistry WebBook · Methane, molecular weight and standard enthalpy of combustion](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C74828&Mask=1>)
- [NIST · CODATA 2022, Avogadro constant, atomic mass constant energy equivalent and electron volt](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [クリーンプラネット「長期発熱実験例」測温部温度とヒーター温度、横軸0〜500日](<https://www.cleanplanet.co.jp/cms/wp-content/themes/cleanplanet/images/technology/ja/fig_04-light.png>)
- [特許第7810453号「発熱装置」（2026年）、導線部の熱伝導と図1–6](<https://patents.google.com/patent/JP7810453B2/ja>)
- [J. Kasagi et al. · Measurement of Radiant Spectrum for Excess Heat Generation in NiCu and Ni Thin Film During Hydrogen Gas Desorption, JCMNS 41 (2026), §§2–4, Figs. 1–6 and Eqs. 1–4](<https://jcmns.org/article/163335.pdf>)
- [クリーンプラネット「量子水素エネルギー（QHe）の開発拠点を新横浜に拡張移転」（2026年12月16日）](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2026/12/20261216_Press-Release_Clean-Planet-expands-RD-lab-to-Shin-Yokohama_jp.pdf>)
- [三浦工業「量子水素エネルギー」共同開発の状況](<https://www.miuraz.co.jp/csr/environment/towards2050/06.html>)

公開特許の記載をもとに独自作図。企業図の数値は試算の出発点であり第三者実証ではない。水蒸気の生成熱と水素の分子量を用い原子当たりと30日平均へ独自に換算。図版転載なし。

## 第8回 第7章　Googleが支援した常温核融合の再検証（2027-01-02確認）

- [C. P. Berlinguette et al. · Revisiting the cold case of cold fusion, Nature 570 (2019), pp. 45–51, Figs. 2–5](<https://www.nature.com/articles/s41586-019-1256-6>)
- [Google Research · Revisiting the cold case of cold fusion (2019), abstract](<https://research.google/pubs/revisiting-the-cold-case-of-cold-fusion/>)
- [D. K. Fork · Calorimeter Design and Validation, ARPA-E workshop (2021), high-pressure metal hydride example](<https://arpa-e.energy.gov/sites/default/files/migrated/2021LENR_workshop_Fork.pdf>)
- [University of British Columbia · Scientists revisit the cold case of cold fusion (2019), participating laboratories](<https://news.ubc.ca/2019/05/scientists-revisit-the-cold-case-of-cold-fusion/>)
- [J. D. Benck et al. · Producing High Concentrations of Hydrogen in Palladium via Electrochemical Insertion from Aqueous and Solid Electrolytes, arXiv:1808.01555, Figs. 4–8](<https://arxiv.org/pdf/1808.01555>)
- [B. P. MacLeod et al. · High-temperature high-pressure calorimeter for studying gram-scale heterogeneous chemical reactions, Rev. Sci. Instrum. 88 (2017), 084101, calibration pulses](<https://research.google/pubs/high-temperature-high-pressure-calorimeter-for-studying-gram-scale-heterogeneous-chemical-reactions/>)
- [B. P. MacLeod et al. · Calorimetry under non-ideal conditions using system identification, model calibration and validation](<https://research.google/pubs/calorimetry-under-non-ideal-conditions-using-system-identification/>)
- [T. Schenkel et al. · Investigation of light ion fusion reactions with plasma discharges, J. Appl. Phys. 126 (2019), 203302, abstract](<https://arxiv.org/abs/1905.03400>)
- [Berlinguette Research Group, UBC · Thunderbird Reactor, 20 August 2025, prior programme and rate measurement](<https://groups.chem.ubc.ca/cberling/thunderbird-reactor/>)
- [Project Callisto · Experimental programme and reports released on 8 September 2026](<https://callisto.report/>)

2019年の共同報告にある三実験を区別。薄膜と箔の厚さ比、電力パルスの積算、COPの幅を再計算。放熱曲線は単一時定数5分を仮定し独自計算。原図転載なし。

## 第8回 第7章　NASAの格子閉じ込め核融合（2027-01-02確認）

- [B. M. Steinetz et al. · Novel nuclear reactions observed in bremsstrahlung-irradiated deuterated metals, Phys. Rev. C 101 (2020), 044610](<https://journals.aps.org/prc/abstract/10.1103/PhysRevC.101.044610>)
- [B. M. Steinetz et al. · NASA/TP-20205001616 (2020), Tables I–III, §§2.5.2 and 3.1–3.6, Figs. 4–7](<https://ntrs.nasa.gov/api/citations/20205001616/downloads/TP-20205001616.pdf>)
- [NASA Glenn Research Center · Lattice Confinement Fusion, deuteron recoil and reaction pathways](<https://www.nasa.gov/glenn/glenn-expertise-space-exploration/lattice-confinement-fusion/>)
- [NIST · CODATA 2022, neutron, proton and deuteron masses, nuclear radii and Boltzmann constant](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [IAEA · Fusion Physics, Table 1.1, D–D branches and product energies](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [J. Fein, E. Brubaker & P. Marleau · Light Output for EJ309 Liquid Scintillator in the Neutron Scatter Camera, Figs. 1–3](<https://www.osti.gov/servlets/purl/1120212>)
- [L. P. Forsley et al. · Lattice Confinement Fusion & Fast Fission for Space, NASA technical presentation, January 2025](<https://ntrs.nasa.gov/citations/20250000180>)
- [Astral Systems · Fusion’s next bottleneck isn’t building reactors. It’s access, 27 August 2026, DT operation](<https://www.astralsystems.com/news/fusions-next-bottleneck-isnt-building-reactors-its-access>)
- [University of Bristol · Bristol-linked company raises £23 million to advance cancer treatment technology, 25 June 2026](<https://www.bristol.ac.uk/news/2026/june/bristol-linked-company-raises-23million-to-advance-cancer-treatment-technology.html>)

実験論文とNASA報告は同じ研究で、独立追試とは数えない。報告表Iの数値、質量欠損、弾性散乱上限、密度と総量の換算を照合。図は独自作図。

## 第8回 第7章　米国のLENR研究助成（2027-01-02確認）

- [US Department of Energy · ARPA-E LENR selection announcement, 17 February 2023](<https://arpa-e.energy.gov/news-and-events/news-and-insights/us-department-energy-announces-10-million-funding-projects-studying-low-energy-nuclear-reactions>)
- [ARPA-E · Low Energy Nuclear Reactions, Project Descriptions, pp. 1–2](<https://arpa-e.energy.gov/sites/default/files/2025-01/Project%20Descriptions_LENR.pdf>)
- [ARPA-E · Low-Energy Nuclear Reactions Workshop, 21 October 2021, agenda](<https://arpa-e.energy.gov/news-and-events/events/low-energy-nuclear-reactions-workshop>)
- [S. Hsu · LENR Workshop Introduction, ARPA-E (2021)](<https://arpa-e.energy.gov/sites/default/files/migrated/2021LENR_workshop_Hsu.pdf>)
- [M. Schwarzer et al. · Adsorption and Absorption Energies of Hydrogen with Palladium, J. Phys. Chem. C (2022)](<https://doi.org/10.1021/acs.jpcc.2c04567>)
- [IAEA · Fusion Physics, Table 1.1, D–D branches and product energies](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [NIST · CODATA 2022, Avogadro constant, atomic mass constant energy equivalent and electron volt](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [V. Fondement et al. · Digital Pulse Processing for Mixed-Field Ionizing Radiation Detection in Rare Event Nuclear Experiments, Fusion Science and Technology (2026), abstract](<https://doi.org/10.1080/15361055.2026.2732349>)
- [Particle Data Group · Statistics (2025), Poisson confidence limits](<https://pdg.lbl.gov/2025/reviews/rpp2025-rev-statistics.pdf#page=31>)
- [Berkeley Lab · Ion Beam Technology, Low Energy Nuclear Reaction](<https://www-ibt.lbl.gov/projects/low-energy-nuclear-reaction>)
- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Fig. 1, Methods and Acknowledgements](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)
- [Berkeley Lab · When It Comes to Fusion, Materials Matter, 23 July 2026](<https://newscenter.lbl.gov/2026/07/23/when-it-comes-to-fusion-materials-matter/>)

採択額は公表時点。模式図は計測原理を示し、装置の再現ではない。背景ゼロのポアソン上限、球の表面積、D–D反応数は独自計算。

## 第8回 第7章　欧州の水素・金属研究（2027-01-02確認）

- [HERMES · Horizon 2020, grant 952184, periodic report 3, objectives and results](<https://cordis.europa.eu/project/id/952184/reporting>)
- [CleanHME · Horizon 2020, grant 951974, periodic report 4, objectives and results](<https://cordis.europa.eu/project/id/951974/reporting>)
- [K. Pyyhtiä et al. · Investigation of CR-39 damaging mechanisms in electrochemical environments, Journal of Electroanalytical Chemistry 1013 (2026), 120104, Figs. 3, 5–7 and Table 4](<https://doi.org/10.1016/j.jelechem.2026.120104>)
- [University of Turku · Pyyhtiä et al., full text, §3 and §4, optical depth limits](<https://www.utupub.fi/server/api/core/bitstreams/1b095b9a-cd05-4169-8d76-5e49d0231b6f/content#page=7>)
- [J.-P. Biberian et al. · Excess Heat in Nanoparticles of Nickel Alloys in Hydrogen, J. Condensed Matter Nucl. Sci. 38 (2024), 186–195, Figs. 1–8 and §5.3](<https://jcmns.org/api/v1/articles/124956-excess-heat-in-nanoparticles-of-nickel-alloys-in-hydrogen.pdf>)
- [CIAAW · Atomic Weight of Copper, isotope abundances and natural variability](<https://www.ciaaw.org/copper.htm>)
- [B. P. MacLeod et al. · High-temperature high-pressure calorimeter for studying gram-scale heterogeneous chemical reactions, Rev. Sci. Instrum. 88 (2017), 084101, calibration pulses](<https://research.google/pubs/high-temperature-high-pressure-calorimeter-for-studying-gram-scale-heterogeneous-chemical-reactions/>)
- [C. P. Berlinguette et al. · Revisiting the cold case of cold fusion, Nature 570 (2019), pp. 45–51, Figs. 2–5](<https://www.nature.com/articles/s41586-019-1256-6>)

EU掲載の自己報告を原著の図6・7と照合。穴は処理後の残存深さ、銅は元素比と同位体比を区別。溶解速度は説明用の仮定、同位体分率は再計算。

## 第8回 第8章　QHeの産業用ボイラ開発（2027-01-02確認）

- [プラズマ・核融合学会誌 101（2025年9月）QHe IKAROS 24の開発計画、図1](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2025/10/413cb8f715c49781e711d0084bafb67e-1.pdf#page=25>)
- [三浦工業「量子水素エネルギー」共同開発の状況](<https://www.miuraz.co.jp/csr/environment/towards2050/06.html>)
- [三浦工業・クリーンプラネット「量子水素エネルギーを利用した産業用ボイラの共同開発契約を締結」（2021年）](<https://www.miuraz.co.jp/news/newsrelease/2021/1131.php>)
- [クリーンプラネット「QHeの発熱現象とは？」エネルギー密度と長期発熱実験例](<https://www.cleanplanet.co.jp/technology/>)
- [クリーンプラネット「量子水素エネルギー（QHe）の開発拠点を新横浜に拡張移転」（2026年12月16日）](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2026/12/20261216_Press-Release_Clean-Planet-expands-RD-lab-to-Shin-Yokohama_jp.pdf>)
- [三浦工業「水素専焼小型貫流蒸気ボイラ AN-2000BS」（2023年10月25日）製品仕様、注2・6](<https://www.miuraz.co.jp/news/newsrelease/2023/1474.php>)
- [小型貫流ボイラー性能表示ガイドライン（2017年）熱出力と相当蒸発量、式1](<https://www.kanryu-boiler.jp/seinoguidelines2.pdf>)
- [NIST Chemistry WebBook · Water, gas-phase thermochemistry, CODATA review value](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1>)
- [NIST Chemistry WebBook · Water, condensed phase thermochemistry, CODATA review value](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2>)
- [NISTIR 5078 · Saturation properties by pressure, Table 2, 0.60 MPa](<https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab2.pdf#page=2>)
- [NISTIR 5078 · Saturation properties by temperature, Table 1, 20 °C](<https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab1.pdf#page=1>)

モジュールの目標値と燃焼機の既存仕様を区別。相当蒸発量・乾き度・伝熱面積・高位換算は独自試算。

## 第8回 第8章　ブリルアン社の水素発熱管（2027-01-02確認）

- [Brillouin Energy · Science & Technology, Hydrogen Hot Tube and research agreement with SRI](<https://brillouinenergy.com/science-technology>)
- [F. Tanzella, R. George and R. Godes · Nanosecond Pulse Stimulation in the Ni–H₂ System, J. Condensed Matter Nucl. Sci. 29 (2019), 202–210, Figs. 1–6, Eqs. 1–3 and Table 1](<https://jcmns.org/article/72501-nanosecond-pulse-stimulation-in-the-ni-h2-system/attachment/150530.pdf>)
- [SRI International · Final Progress Report, Project P21429 (2018), executive summary, Table E.1 and p. 5](<https://www.brillouinenergy.com/wp-content/uploads/2019/04/Brillouin-SRI-Technical-Progress-Report-Final-Public-2018.pdf>)
- [Brillouin Energy · Test Results, highlights and definitions](<https://brillouinenergy.com/test-results>)
- [Tektronix · Measuring Power Supply Switching Loss with an Oscilloscope, timing errors and waveform multiplication](<https://www.tek.com/en/documents/application-note/measuring-power-supply-switching-loss-oscilloscope>)
- [Brillouin Energy · FAQ, proposed origin of heat](<https://brillouinenergy.com/faq>)
- [Brillouin Energy · Greg Knight Joins Brillouin Energy as Executive Chairman, 6 May 2026, development platform](<https://brillouinenergy.com/wp-content/uploads/2026/05/Brillouin-Press-Release-Greg-Knight-Exec-Chair-Final-5-6-26.pdf>)

SRI最終報告の表E.1と2019年の定常測定の表1を区別。論文式3の比をRとした。時刻ずれと装置境界の数値は仮想例。

## 第8回 第8章　ENG8とHylenrの熱源開発（2027-01-02確認）

- [ENG8 · Independent validation of EnergiCell by IEP, company summary of August 2023 tests](<https://eng8.energy/independent-validation-of-energicell-by-iep-2/>)
- [Hylenr · Check us, evidence, controls, test chronology and TAPAS field testing](<https://hylenr.com/>)
- [ENG8 · Frequently asked questions, Gas and Water EnergiCell](<https://eng8.energy/faq/>)
- [Instituto Electrotécnico Português · Relatório 117-2023, pp. 4–7, original version, archived copy](<https://www.lenr-forum.com/attachment/25799-iep-report-117-augst-2023-signed-pdf/>)
- [A. Aftab · ENG8 EnergiCell Q Value Revised Down, 21 September 2023, archived company notice](<https://www.lenr-forum.com/attachment/25800-eng8-energicell-q-value-revised-down-pdf/>)
- [ENG8 · Validation & Testing timeline, August 2023 entry](<https://eng8.energy/wp-content/uploads/2024/12/EnergiCell-Validations-Timeline2.pdf>)
- [NIST Chemistry WebBook · Nitrogen, Shomate coefficients at 100–500 and 500–2000 K](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=1>)
- [NIST Chemistry WebBook · Oxygen, Shomate coefficients at 100–700 K](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782447&Mask=1>)
- [Particle Data Group · Statistics (2025), Poisson confidence limits](<https://pdg.lbl.gov/2025/reviews/rpp2025-rev-statistics.pdf#page=31>)
- [ENG8 · Industrial prototyping and energy targets, 21 March 2026](<https://eng8.energy/eng8-advances-energicell-lenr-technology-from-lab-trl-4-industrial-prototyping-trl-7/>)
- [ENG8 · Tech Foundry Portugal and proposed industrial trial, 27 August 2026](<https://eng8.energy/eng8-selected-for-tech-foundry-portugal-as-first-industrial-trial-begins/>)
- [NISTIR 5078 · Saturation properties by temperature, Table 1, 20 °C](<https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab1.pdf#page=1>)

旧版報告書（保存コピー）の試験A・第4測定と訂正公表値を区別。NISTのShomate式で窒素・酸素の比熱を合成、0.01 K間隔の中点則。流量・対照・背景の数値例は独自検討。

## 第8回 第8章　常温核融合の研究開発資金（2027-01-02確認）

- [クリーンプラネット「総額11.2億円の資金調達」2026年12月11日、シリーズ累計と開発計画](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2026/12/20261211_Press-Release_Clean-Planet-raises-1.12-billion_jp.pdf>)
- [クリーンプラネット「量子水素エネルギー（QHe）の開発拠点を新横浜に拡張移転」（2026年12月16日）](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2026/12/20261216_Press-Release_Clean-Planet-expands-RD-lab-to-Shin-Yokohama_jp.pdf>)
- [クリーンプラネット「ゼロエミッション東京」採択発表（2025年4月10日）補助限度額](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2025/04/187c7a2c6e6eb64f51dda09c036aa699.pdf>)
- [東京都「採択プロジェクト・株式会社クリーンプラネット」試作機の開発](<https://www.zeroemiinnovation.metro.tokyo.lg.jp/projects/clean-planet.html>)
- [東京都産業労働局補助事業事務局「令和6年度申請募集」ゼロエミッション枠、対象経費と補助率](<https://prtimes.jp/main/html/rd/p/000000002.000123757.html>)
- [クリーンプラネット「戦略的資本参画」2026年1月29日、肥銀ベンチャー3号ファンド](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2026/01/Press-release_Clean-Planet_jp.pdf>)
- [サンケイビル・クリーンプラネット「出資」2026年3月11日、第三者割当増資](<https://www.sankeibldg.co.jp/news/files/fdf812b56f9bf9188480eb642cc08bb31ee00800.pdf>)
- [三浦工業・クリーンプラネット「量子水素エネルギーを利用した産業用ボイラの共同開発契約を締結」（2021年）](<https://www.miuraz.co.jp/news/newsrelease/2021/1131.php>)
- [東北大学・クリーンプラネット「凝縮系核反応に関する共同研究部門設立」（2015年3月30日）](<https://www.tohoku.ac.jp/japanese/2015/03/press20150330-01.html>)
- [J. Kasagi et al. · Measurement of Radiant Spectrum for Excess Heat Generation in NiCu and Ni Thin Film During Hydrogen Gas Desorption, JCMNS 41 (2026), §§2–4, Figs. 1–6 and Eqs. 1–4](<https://jcmns.org/article/163335.pdf>)
- [ARPA-E · Low Energy Nuclear Reactions, Project Descriptions, pp. 1–2](<https://arpa-e.energy.gov/sites/default/files/2025-01/Project%20Descriptions_LENR.pdf>)
- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Fig. 1, Methods and Acknowledgements](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)
- [CleanHME · Horizon 2020, grant 951974, periodic report 4, objectives and results](<https://cordis.europa.eu/project/id/951974/reporting>)
- [プラズマ・核融合学会誌 101（2025年9月）QHe IKAROS 24の開発計画、図1](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2025/10/413cb8f715c49781e711d0084bafb67e-1.pdf#page=25>)

累計と当回分、補助上限と入金、研究費と製造資金を区別。膜厚と25本の同時合格率は試算。

## 第8回 第9章　2025年の実験で15％増えたのは何か（2027-01-02確認）

- [K.-Y. Chen et al. · Electrochemical loading enhances deuterium fusion rates in a metal target, Nature 644 (2025), 640–645, Figs. 1–3](<https://www.nature.com/articles/s41586-025-09042-7>)
- [Berlinguette Research Group, UBC · Thunderbird Reactor, 20 August 2025, prior programme and rate measurement](<https://groups.chem.ubc.ca/cberling/thunderbird-reactor/>)
- [University of California eScholarship · Chen et al., text on pp. 642–644, Fig. 3 and conclusion](<https://escholarship.org/uc/item/9r65z0pt>)
- [Chen et al. · Extended Data Figs. 2–7, water control, X-ray diffraction and current cycling](<https://pmc.ncbi.nlm.nih.gov/articles/PMC12367529/>)
- [C. P. Berlinguette et al. · Revisiting the cold case of cold fusion, Nature 570 (2019), pp. 45–51, Figs. 2–5](<https://www.nature.com/articles/s41586-019-1256-6>)
- [T. Schenkel et al. · Investigation of light ion fusion reactions with plasma discharges, J. Appl. Phys. 126 (2019), 203302, abstract](<https://arxiv.org/abs/1905.03400>)
- [J. D. Benck et al. · Producing High Concentrations of Hydrogen in Palladium via Electrochemical Insertion from Aqueous and Solid Electrolytes, arXiv:1808.01555, Figs. 4–8](<https://arxiv.org/pdf/1808.01555>)
- [IAEA · Fusion Physics, Table 1.1, D–D branches and product energies](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [NIST · CODATA 2022, Avogadro constant, atomic mass constant energy equivalent and electron volt](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Fig. 1, Methods and Acknowledgements](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)

本文の飽和値とFig. 3記載値を区別。照射と電解、別測定の格子定数と照射中の局所濃度、相対増加とエネルギー利得を混同しない。

## 第8回 第9章　低エネルギー核融合の収率（2027-01-02確認）

- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Figs. 2–3](<https://www.nature.com/articles/s41467-026-74421-1>)
- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Fig. 1, Methods and Acknowledgements](<https://pmc.ncbi.nlm.nih.gov/articles/PMC13500673/>)
- [Berkeley Lab · When It Comes to Fusion, Materials Matter, 23 July 2026](<https://newscenter.lbl.gov/2026/07/23/when-it-comes-to-fusion-materials-matter/>)
- [K.-Y. Chen et al. · Electrochemical loading enhances deuterium fusion rates in a metal target, Nature 644 (2025), 640–645, Figs. 1–3](<https://www.nature.com/articles/s41586-025-09042-7>)
- [IAEA · Fusion Physics, Table 1.1, D–D branches and product energies](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [H. J. Assenbaum, K. Langanke & C. Rolfs (1987) · Effects of electron screening on low-energy fusion cross sections](<https://doi.org/10.1007/BF01289572>)
- [A. Huke et al. (2008) · Enhancement of deuteron-fusion reactions in metals and experimental implications, Phys. Rev. C 78, 015803](<https://doi.org/10.1103/PhysRevC.78.015803>)
- [A. Kowalska et al. (2025) · Electron Screening in Deuteron–Deuteron Reactions on a Zr Target with Oxygen and Carbon Contamination, Table 1 and Fig. 7](<https://doi.org/10.3390/ma18061331>)
- [NIST · CODATA 2022, Boltzmann constant in eV/K](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)

重心系・実験室系、電気量当たりの収率の基準化と裸の原子核に対する増強率を区別。Fig. 2 の傾向のみ独自に模式化。0.007件/hから一日換算、熱エネルギー比、走査順序を変える提案は編集部による。

## 第8回 第9章　カリスト計画の熱量測定（2027-01-02確認）

- [Project Callisto · Findings, gas and electrochemical loading, experiments BE3141 and BE585, Electrochemistry Fig. 7.12. Technical reports released 8 September 2026](<https://callisto.report/>)
- [Summary of the Callisto Electrochemical Research Effort · pp. 2–4, electrical resistance and loading; pp. 5–8, HTCal and calibration](<https://callisto.report/reports/callisto-electrochemical-loading-summary.pdf>)
- [Project Callisto · Electrochemical summary, pp. 9–10, open cells, foam and four-cell comparison, Fig. 2](<https://callisto.report/reports/callisto-electrochemical-loading-summary.pdf#page=9>)
- [J.-P. Biberian et al. · Peer Review of the Project Callisto Reports on Cold Fusion, October 2026, §§5–7.3, authors’ commentary](<https://callisto.review/review.html>)
- [M. R. Staker · J. Condensed Matter Nuclear Science 29 (2019), 129–168, p. 146, Fig. 20, liquid level and calibration](<https://www.lenr-canr.org/acrobat/StakerMRpreprintco.pdf#page=18>)
- [M. Fleischmann & S. Pons · Electrochemically induced nuclear fusion of deuterium, J. Electroanal. Chem. 261 (1989), pp. 301–308, experiments 1–3, Tables 1–2](<https://doi.org/10.1016/0022-0728(89)80006-3>)
- [M. Fleischmann, S. Pons & M. Hawkins · Errata, J. Electroanal. Chem. 263 (1989), pp. 187–188, items 1–3, 7–8 and 10–11](<https://doi.org/10.1016/0022-0728(89)80141-X>)
- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Figs. 2–3](<https://www.nature.com/articles/s41467-026-74421-1>)

計画公式の測定例と電気化学要約、原著、外部の論評を分けた。温度差と出力の段差は説明用の仮定であり実測の転載ではない。最高圧と熱量測定圧を区別した。

## 第8回 第9章　1 Wの熱とヘリウムの量（2027-01-02確認）

- [M. H. Miles & P. Hagelstein · Consistency of helium production with the excess power in the palladium-D₂O electrochemical system, J. Electroanal. Chem. (2025), 118786, abstract and highlights](<https://doi.org/10.1016/j.jelechem.2024.118786>)
- [TUNL · Energy Levels of Light Nuclei, A = 4 (1992TI02), reactions 1, 3 and 4](<https://nucldata.tunl.duke.edu/nucldata/HTML/A=4/04He_1992.shtml>)
- [IAEA · Fusion Physics, Table 1.1, D–D reaction energies and approximate branching fractions](<https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1562_web.pdf#page=45>)
- [NIST · CODATA 2022, electron volt, elementary charge, Avogadro constant and molar gas constant](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)
- [NIST · Atomic Weights and Isotopic Compositions for Hydrogen, deuterium](<https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=H>)
- [NIST · Atomic Weights and Isotopic Compositions for Helium, helium-4](<https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=He>)
- [Vacuum · Separation of helium and deuterium signals using different ionization energies, EAST measurements](<https://www.sciencedirect.com/science/article/abs/pii/S0042207X19307584>)
- [P. L. Hagelstein et al. · New Physical Effects in Metal Deuterides, submission to DOE (2004), §3.1, pp. 7–10, cell M4 and Fig. 7](<https://newenergytimes.com/v2/library/2004/2004Hagelstein-NewPhysicalEffects.pdf#page=7>)
- [US DOE · Report of the Review of Low Energy Nuclear Reactions (2004), charge elements 1 and 2, archived copy](<https://newenergytimes.com/v2/government/DOE2004/DOE-CF-Final-120104.pdf>)
- [US DOE, Energy Research Advisory Board (1989) · Cold Fusion, §B.1, The D + D Branching Ratios](<https://www.osti.gov/servlets/purl/5144772#page=29>)

23.847 MeVの放射捕獲と全量熱化の仮説を区別。1 W一日、気体流量と希釈、質量差、混合の計算は独自。M4の収支は提案側の報告値。

## 第8回 第10章　熱量測定と独立した追試（2027-01-02確認）

- [B. P. MacLeod et al. · System identification calorimetry, Figs. 3–5, 9–10 and Table 3, arXiv:1808.04518](<https://arxiv.org/pdf/1808.04518>)
- [B. P. MacLeod et al. · Calorimetry under non-ideal conditions using system identification, model calibration and validation](<https://research.google/pubs/calorimetry-under-non-ideal-conditions-using-system-identification/>)
- [B. P. MacLeod et al. · High-temperature high-pressure calorimeter for studying gram-scale heterogeneous chemical reactions, Rev. Sci. Instrum. 88 (2017), 084101, calibration pulses](<https://research.google/pubs/high-temperature-high-pressure-calorimeter-for-studying-gram-scale-heterogeneous-chemical-reactions/>)
- [NIST · Combining uncertainty components, propagation of uncertainty and uncorrelated inputs](<https://physics.nist.gov/cuu/Uncertainty/combination.html>)
- [NIST · Expanded uncertainty and coverage factors](<https://physics.nist.gov/cuu/Uncertainty/coverage.html>)
- [NIST/SEMATECH e-Handbook · Type A evaluations of time-dependent effects, §2.5.3.1.1](<https://itl.nist.gov/div898/handbook/mpc/section5/mpc5311.htm>)
- [NIST Technical Note 1297 · Appendix D.1, repeatability and reproducibility](<https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology>)
- [Project Callisto · Findings, gas and electrochemical loading, experiments BE3141 and BE585, Electrochemistry Fig. 7.12. Technical reports released 8 September 2026](<https://callisto.report/>)
- [NISTIR 5078 · Saturation properties by temperature, Table 1, 20 °C](<https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab1.pdf#page=1>)

MacLeodらの表3から入力電力のRMSと積算の推定値を採用。NISTの不確かさの合成と包含係数を適用。研究室間の試験は提案で、実施済みの実験ではない。

## 第8回 第10章　発熱材料の寿命と出力（2027-01-02確認）

- [J. Kasagi et al. · Measurement of Radiant Spectrum for Excess Heat Generation in NiCu and Ni Thin Film During Hydrogen Gas Desorption, JCMNS 41 (2026), §§2–4, Figs. 1–6 and Eqs. 1–4](<https://jcmns.org/article/163335.pdf>)
- [岩村康弘「ナノ構造複合金属薄膜からの異常発熱と試料分析」プラズマ・核融合学会誌101巻（2025年）、図2](<https://www.jspf.or.jp/Journal/PDF_JSPF/jspf2025_09/jspf2025_09-339.pdf>)
- [クリーンプラネット「QHeの発熱現象とは？」エネルギー密度と長期発熱実験例](<https://www.cleanplanet.co.jp/technology/>)
- [クリーンプラネット「長期発熱実験例」測温部温度とヒーター温度、横軸0〜500日](<https://www.cleanplanet.co.jp/cms/wp-content/themes/cleanplanet/images/technology/ja/fig_04-light.png>)
- [特許第7810453号「発熱装置」（2026年）、導線部の熱伝導と図1–6](<https://patents.google.com/patent/JP7810453B2/ja>)
- [US DOE · Metal Hydride Storage Materials, sorption enthalpy and equilibrium, updated June 2026](<https://www.energy.gov/cmei/fuels/metal-hydride-storage-materials>)
- [B. P. MacLeod et al. · System identification calorimetry, Figs. 3–5, 9–10 and Table 3, arXiv:1808.04518](<https://arxiv.org/pdf/1808.04518>)
- [NIST Chemistry WebBook · Water, condensed phase thermochemistry, CODATA review value](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2>)
- [NIST · CODATA 2022, electron volt, elementary charge, Avogadro constant and molar gas constant](<https://physics.nist.gov/cuu/Constants/Table/allascii.txt>)

Kasagiらの式(4)を印刷値で計算。時間刻み0.01 hの中点則と指数関数の解析積分で215 hは0.762163 MJ、4000 hは4.125100 MJ。論文の4.26 MJと区別。2000、3000 hは感度解析で信頼区間ではない。

## 第8回 第10章　工場の熱源になれるか（2027-01-02確認）

- [プラズマ・核融合学会誌 101（2025年9月）QHe IKAROS 24の開発計画、図1](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2025/10/413cb8f715c49781e711d0084bafb67e-1.pdf#page=25>)
- [三浦工業「量子水素エネルギー」共同開発の状況](<https://www.miuraz.co.jp/csr/environment/towards2050/06.html>)
- [クリーンプラネット「量子水素エネルギー（QHe）の開発拠点を新横浜に拡張移転」（2026年12月16日）](<https://www.cleanplanet.co.jp/cms/wp-content/uploads/2026/12/20261216_Press-Release_Clean-Planet-expands-RD-lab-to-Shin-Yokohama_jp.pdf>)
- [NISTIR 5078 · Saturation properties by pressure, Table 2, 0.60 MPa](<https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab2.pdf#page=2>)
- [NISTIR 5078 · Table 1, saturation properties by temperature, 20 and 80 °C](<https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab1.pdf#page=2>)
- [US DOE · Best Management Practice #8: Steam Boiler Systems, condensate return and blowdown](<https://www.energy.gov/cmei/femp/best-management-practice-8-steam-boiler-systems>)
- [三浦工業「SQ-3000B」蒸気圧力、負荷率と乾き度、注14（2016年）](<https://www.miuraz.co.jp/news/newsrelease/2016/806.php>)
- [神戸製鋼所ほか「スチームグロウヒートポンプ」SGH120発表時の性能と温度条件、注1（2011年）](<https://www.kobelco.co.jp/releases/2011/1184033_14781.html>)
- [IEA · Can low-temperature heat in factories be electrified competitively? Lifetime heat costs and hybrid systems](<https://www.iea.org/commentaries/can-low-temperature-heat-in-factories-be-electrified-competitively>)
- [M. E. Karahadian et al. · Enhanced nuclear fusion in the sub-keV energy regime, Nature Communications 17, 8845 (2026), Figs. 2–3](<https://www.nature.com/articles/s41467-026-74421-1>)
- [Project Callisto · Findings, gas and electrochemical loading, experiments BE3141 and BE585, Electrochemistry Fig. 7.12. Technical reports released 8 September 2026](<https://callisto.report/>)
- [J. Kasagi et al. · Measurement of Radiant Spectrum for Excess Heat Generation in NiCu and Ni Thin Film During Hydrogen Gas Desorption, JCMNS 41 (2026), §§2–4, Figs. 1–6 and Eqs. 1–4](<https://jcmns.org/article/163335.pdf>)

最終回。0.60 MPa絶対、80℃給水、300/500 kWの架空の需要から必要台数と乾き度、蓄熱を再計算。公称目標、試作、実証を区別。外部加速と熱源の差、核反応の証拠に立ち返る。

## 第9回　半導体はどこまで進化するのか ― 2 nmの先へ

表紙：[ウエハー上のMIPS R4000プロセッサー](https://commons.wikimedia.org/wiki/File:MIPS_R4000_die.JPG)、Pauli Rautakorpi、2013年、Wikimedia Commons、[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。2027年1月2日確認。配信版1280 × 979 pxを用い、表示時に一部を切り出して紺色を重ねる。2 nm製品の写真ではない。

### 序章　半導体のどこが2 nmなのか

2027年1月2日確認。図はすべて独自作図。IBM試作とTSMC量産、装置の公称解像度とRu試験配線のピッチを区別。2/0.543102 ≈ 3.68、9/8 = 1.125、100 × (2/3)² ≈ 44.4、100/1.15 ≈ 87.0、0.9² = 0.81。密度比からの面積換算は回路構成を固定した試算。図5は二つの異なる比較条件。

- [IBM Research · Introducing the world’s first 2 nm node chip (6 May 2021), gate length, sheet width and node designation](https://research.ibm.com/blog/2-nm-chip)
- [P. J. Mohr et al. · CODATA recommended values of the fundamental physical constants: 2022, Rev. Mod. Phys. 97, 025002 (2025), lattice parameter of Si at 22.5 °C](https://physics.nist.gov/cuu/pdf/RevModPhys.97.025002.pdf#page=50)
- [AMD · Ryzen 9 9950X specifications, CPU cores, I/O die and package die count](https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9950x.html)
- [Computer History Museum · The Silicon Engine, 1959: Practical monolithic integrated circuit concept patented, oxide and aluminium interconnects](https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/)
- [R. H. Dennard et al. · Design of ion-implanted MOSFET’s with very small physical dimensions, IEEE J. Solid-State Circuits 9, 256–268 (1974), Fig. 1 and Table I, DOI 10.1109/JSSC.1974.1050511](https://www.cs.sfu.ca/~ashriram/Courses/CS7ARCH/papers/dennard-1967.pdf)
- [IBM · Inner spacer for nanosheet transistors, US 11,195,912 B2 (2021), Figs. 5–10](https://patents.google.com/patent/US11195912B2/en)
- [ASML · TWINSCAN EXE:5000, key features: numerical aperture and single-exposure resolution](https://www.asml.com/en/products/euv-lithography-systems/twinscan-exe-5000)
- [Samsung, imec and ASML · High NA EUV single patterning of curvilinear metal layouts at 18 nm pitch (14 December 2026), Figs. 1–2; S. Dastidar et al., IEDM 2026, paper 21-1](https://www.imec-int.com/en/press/samsung-imec-and-asml-demonstrate-high-na-euv-single-patterning-curvilinear-metal-layouts)
- [G. Yeap et al. · 2nm platform technology featuring energy-efficient nanosheet transistors and interconnects co-optimized with 3DIC, IEDM 2024, paper 2-1, abstract](https://doi.org/10.1109/IEDM50854.2024.10873475)
- [TSMC · Q2 2025 earnings call, 17 July 2025, p. 6, N2 versus N3E, corrected transcript](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2025-07/1f4f86c935f1de837672a6973154e64b26bdae57/TSMC%202Q25%20Transcript.pdf#page=6)
- [TSMC · 2026 annual shareholders’ meeting minutes, business report for 2025, N2 high-volume manufacturing](https://investor.tsmc.com/sites/ir/shareholders-meeting/2026-06-04/2026AGM_Minutes_wmn_0.pdf#page=8)
- [Rapidus「一部報道について」（2026年12月3日）、量産開始の目標](https://www.rapidus.inc/news_topics/news-info/20261203-2/)
- [Rapidus「Rapidus COREを拡充」（2026年12月8日）、5分野と参画企業](https://www.rapidus.inc/news_topics/news-info/20261208-1/)
- [Rapidus「NEDO、Rapidusの2026年度の計画・予算を承認」（2026年）、集積化技術とチップレットパッケージ](https://www.rapidus.inc/news_topics/information/nedo-approves-rapidus-fy2026-plan-and-budget-for-2nm-semiconductor-projects/)
- [Ayar Labs · UCIe optical chiplet for AI scale-up architectures (2025), TeraPHY and SuperNova](https://ayarlabs.com/news/ayar-labs-unveils-worlds-first-ucie-optical-chiplet-for-ai-scale-up-architectures)
- [ASML, TSMC and imec · 2D-material transistors on 300 mm wafers (15 June 2026), Fig. 2, MoS₂ and WSe₂ devices](https://www.imec-int.com/en/press/asml-tsmc-and-imec-bring-industry-ready-2d-material-transistors-closer-breakthrough-300mm)
- [T. A. Fjeldly and M. Shur · Threshold voltage modeling and the subthreshold regime of operation of short-channel MOSFET’s, IEEE Trans. Electron Devices 40 (1993), Fig. 1](https://hasler.ece.gatech.edu/Courses/ECE3400/Proj1/Paper_DIBL_detailed.pdf#page=2)

### 第1章　真空管はなぜトランジスタに置き換わったのか

2027年1月2日確認。図は独自作図。CK503AXは出力管の計算例で、Sonotone 1010の部品ではない。1.25 × 0.030 × 12 = 0.45 Wh、10/(2 × 0.0025) = 2,000 Ω、1/2,000 = 0.50 mA、20 dBは電力比100。試料ごとの測定条件と回路例を分け、1952年の現物は所蔵個体に限定。

- [Computer History Museum · Amplifying History (2024), Sonotone 1010 and photographs of its interior](https://computerhistory.org/blog/amplifying-history/)
- [Transistor Museum · 1952 Hybrid Hearing Aids, preservation collection fact sheet, Sonotone 1010, serial 305766](https://semiconductormuseum.com/PreservationCollection/Transistor_Museum_Hybrid_Hearing_Aids_Preservation_Collection_Fact_Sheet.pdf#page=1)
- [University of Illinois · TRIOPAR laboratory experiment, thermionic emission, control grid and triode characteristics](https://courses.physics.illinois.edu/phys406/sp2017/Lab_Handouts/TRIOPAR_Lab_Experiment.pdf#page=2)
- [Raytheon · Radio Tube Data and Substitution Chart (1945), CK503AX, filament ratings and power output](https://frank.pocnet.net/other/Raytheon/Raytheon_RTSaSC_1945.pdf)
- [Computer History Museum · The Silicon Engine, 1947: Invention of the point-contact transistor, December experiments](https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/)
- [J. Bardeen · Semiconductor research leading to the point contact transistor, Nobel lecture (1956), surface states and pp. 339–341](https://www.nobelprize.org/uploads/2018/06/bardeen-lecture.pdf)
- [J. Bardeen and W. H. Brattain · The transistor, a semi-conductor triode, Phys. Rev. 74, 230–231 (1948), Figs. 1–2 and power gain](https://journals.aps.org/pr/pdf/10.1103/PhysRev.74.230)
- [W. H. Brattain and J. Bardeen · Nature of the forward current in germanium point contacts, Phys. Rev. 74, 231–232 (1948), spreading resistance and Fig. 1](https://doi.org/10.1103/PhysRev.74.231)
- [J. Bardeen and W. H. Brattain · Three-electrode circuit element utilizing semiconductive materials, US 2,524,035 A (1950), bias and load connections](https://patents.google.com/patent/US2524035A/en)
- [Computer History Museum · The Silicon Engine, 1951: First grown-junction transistors fabricated, melt doping and base formation](https://www.computerhistory.org/siliconengine/first-grown-junction-transistors-fabricated/)
- [Computer History Museum · The Silicon Engine, 1952: Transistorized consumer products appear, Sonotone and Maico](https://www.computerhistory.org/siliconengine/transistorized-consumer-products-appear/)
- [C. H. Yoon et al. · Field emission control via work function modulation in semimetallic graphene edge cathodes, Small 22, e11742 (2026), abstract, DOI 10.1002/smll.202511742](https://pubmed.ncbi.nlm.nih.gov/41470018/)

### 第1章　MOSFETは電圧でどう電流を制御するのか

2027年1月2日確認。独自図と仕様比較。2N7002BK表7の温度・パルス条件で50 mA × 1.3 Ω = 65 mV。電荷0.5 nCを50 nsで送る平均は10 mA。長チャネル仮定の16 µAは市販素子を予測した値ではない。imecの上段nFETのしきい値変化を仮に60 mV/decの平行移動とすれば10^(30/60) ≈ 3.16。

- [Nexperia · 2N7002BK, 60 V, 350 mA N-channel Trench MOSFET, 17 October 2024, Table 7 and Figs. 7, 12, 14–15](https://assets.nexperia.com/documents/data-sheet/2N7002BK.pdf)
- [Computer History Museum · The Silicon Engine, 1960: Metal oxide semiconductor (MOS) transistor demonstrated, fabrication and demonstration dates](https://www.computerhistory.org/siliconengine/metal-oxide-semiconductor-mos-transistor-demonstrated/)
- [D. Kahng · Electric field controlled semiconductor device, US 3,102,230 A, filed 31 May 1960, description and Fig. 1](https://patents.google.com/patent/US3102230A/en)
- [MIT · 6.012, Spring 1998, Lecture 7, The MOS capacitor in inversion, sections I and F](https://web.mit.edu/course/6/6.012/SPR98/www/lectures/S98_Lecture7.pdf)
- [MIT OpenCourseWare · 6.012, Spring 2009, Recitation 8, MOS electrostatics under bias](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-spring-2009/cfc348b1eb02bfb01df533be730e0cb2_MIT6_012S09_rec08.pdf)
- [MIT OpenCourseWare · 6.012, Fall 2009, The gradual channel approximation for the MOSFET, pp. 1–5](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/eeb94eab00ebb62a3fde0eec1484bc08_MIT6_012F09_lec11_gradual.pdf)
- [Long Channel MOSFET, EE 531, University of Washington course materials, subthreshold currents and inverse subthreshold slope](https://dunham.ece.uw.edu/ee531/Long_Channel_MOSFET.pdf#page=21)
- [MIT OpenCourseWare · 6.012, Spring 2009, Recitation 12, CMOS noise margin, Fig. 1 and transfer characteristic](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-spring-2009/645f8389cfdb1018da932ff15110edd0_MIT6_012S09_rec12.pdf)
- [L. Balogh · Fundamentals of MOSFET and IGBT gate driver circuits, Texas Instruments SLUA618A, Fig. 6 and Eq. 9](https://www.ti.com/lit/ml/slua618a/slua618a.pdf#page=12)
- [imec · Advancing the CFET-based device roadmap, part 1, Figs. 5–6; H. Arimura et al., dipole-middle gate integration, VLSI 2026](https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell)

### 第2章　ゲルマニウムに勝ったシリコンの強み

2027年1月2日確認。300 KでIoffe表の有効状態密度・ギャップからSi 9.39×10⁹、Ge 1.98×10¹³ cm⁻³。MorinとMaitaの低温側の経験式からGe 2.33×10¹³、350 Kで2.57×10¹⁴ cm⁻³。独自図。脱離の対照は鳥海（2012）図1、再結合はTheeuwesら図1の温度系列に限る。

- [Computer History Museum · Switching to Silicon, Gordon Teal’s demonstration](https://www.computerhistory.org/revolution/digital-logic/12/274)
- [Computer History Museum · The Silicon Engine, 1954: Silicon transistors offer superior operating characteristics, Bell Labs and Texas Instruments](https://www.computerhistory.org/siliconengine/silicon-transistors-offer-superior-operating-characteristics/)
- [Ioffe Institute · NSM Archive, Silicon: Electrical properties, electron mobility and doping dependence](https://www.ioffe.ru/SVA/NSM/Semicond/Si/electric.html)
- [Ioffe Institute · NSM Archive, Germanium: Electrical properties, electron mobility and doping dependence](https://www.ioffe.ru/SVA/NSM/Semicond/Ge/electric.html)
- [Ioffe Institute · NSM Archive, Silicon: Band structure and carrier concentration, 300 K and temperature dependence](https://www.ioffe.ru/SVA/NSM/Semicond/Si/bandstr.html)
- [Ioffe Institute · NSM Archive, Germanium: Band structure and carrier concentration, 300 K and temperature dependence](https://www.ioffe.ru/SVA/NSM/Semicond/Ge/bandstr.html)
- [F. J. Morin and J. P. Maita · Conductivity and Hall effect in the intrinsic range of germanium, Phys. Rev. 94, 1525 (1954), empirical relation below 500 K](https://doi.org/10.1103/PhysRev.94.1525)
- [P. P. Altermatt et al. · Reassessment of the intrinsic carrier density in crystalline silicon in view of band-gap narrowing, J. Appl. Phys. 93, 1598 (2003), Figs. 1–2](https://iis-people.ee.ethz.ch/~schenk/nijap.pdf)
- [J. A. Hoerni · Method of manufacturing semiconductor devices, US 3,025,589 A (filed 1959), oxide masking and junction protection](https://patents.google.com/patent/US3025589A/en)
- [Computer History Museum · The Silicon Engine, 1959: Invention of the planar manufacturing process](https://www.computerhistory.org/siliconengine/invention-of-the-planar-manufacturing-process/)
- [Computer History Museum · The Silicon Engine, 1959: Practical monolithic integrated circuit concept patented, oxide and aluminium interconnects](https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/)
- [鳥海 明「CMOSゲートスタック応用へ向けたGeO₂/Ge界面反応制御」表面科学 33, 622（2012）、図1と第3節](https://www.jstage.jst.go.jp/article/jsssj/33/11/33_622/_pdf)
- [R. J. Theeuwes et al. · Excellent passivation of germanium surfaces by POₓ/Al₂O₃ stacks, Appl. Phys. Lett. 123, 091604 (2023), Fig. 1](https://pure.tue.nl/ws/portalfiles/portal/306643993/091604_1_5.0164028.pdf)
- [K. Nozawa et al. · Hydrogen passivation effects on polycrystalline germanium thin films, NPG Asia Materials (2025), Fig. 2 and supplementary Fig. S2](https://www.nature.com/articles/s41427-025-00611-w)

### 第3章　ムーアの法則はなぜ続いたのか

2027年1月2日確認。1965年の費用最小点と1975年の掲載例は別の系列。独自模型c=F/N+b exp(λN)をF=100で1〜200個の整数について比較。b=1, λ=0.01とb=0.5, λ=0.005の最小点は70個と141個。歴史上の費用ではない。2^4.2 ≈ 18.38、20×32×100 ≈ 64,000。Blackwellの公表総数をダイ枚数で割った値は算術平均。

- [G. E. Moore · Cramming more components onto integrated circuits, Electronics 38(8), 19 April 1965, cost curves and projection](https://web.stanford.edu/class/cs114/readings/moore.pdf)
- [D. Laws · Madeleine Moment Connects Moore’s Law Artifacts, Computer History Museum (18 January 2019), Figs. 4–5](https://computerhistory.org/blog/madeleine-moment-connects-moore-s-law-artifacts/)
- [R. D. Lohman · Cost factors in integrated circuits, RCA Engineer 10(3), October–November 1964, fabrication cost and yield](https://electronicsandbooks.com/edt/manual/Magazine/R/RCA%20Engineer%20NL/1964-10-11%20%5B84%5D.pdf#page=4)
- [G. E. Moore · Progress in digital integrated electronics, IEDM 1975, pp. 11–13, Figs. 1–5](https://www.lithoguru.com/scientist/CHE323/Moore1975.pdf)
- [R. N. Noyce · Semiconductor device-and-lead structure, US 2,981,877 A (1961), oxide insulation and deposited metal strips](https://patents.google.com/patent/US2981877A/en)
- [Computer History Museum · The Silicon Engine, 1959: Invention of the planar manufacturing process](https://www.computerhistory.org/siliconengine/invention-of-the-planar-manufacturing-process/)
- [imec · Advancing the CFET-based device roadmap, part 2, Figs. 2–3, layout efficiency and standard cells, VLSI 2026](https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell-2)
- [NVIDIA · Blackwell platform announcement (18 March 2024), two-die GPU and transistor count](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Blackwell-Platform-Arrives-to-Power-a-New-Era-of-Computing/)
- [TSMC · A13 technology at the 2026 North America Technology Symposium, area relative to A14 and production schedule](https://pr.tsmc.com/english/news/3302)

### 第3章　クロック周波数はなぜ伸び悩むのか

2027年1月2日確認。4→5 GHz、0.8→1.0 Vの試算は同じαC・仕事量で電力比1.953125、電力量比1.5625。IBM 1974年表I、Schuchartほかの表1・図1–3を参照。0.398/119.6と8/380の変動係数を再計算。実効周波数と要求周波数、RAPLの範囲と壁コンセントを区別。

- [Intel · Core i9-14900KS, CPU specifications, Performance-core base frequency and Thermal Velocity Boost frequency](https://www.intel.com/content/www/us/en/products/sku/237504/intel-core-i9-processor-14900ks-36m-cache-up-to-6-20-ghz/specifications.html)
- [Intel · Pentium 4 processors 570/571 through 520/521, datasheet 302351-004, revision history and clock frequencies](https://www.intel.com/content/dam/support/us/en/documents/processors/pentium4/sb/30235104.pdf)
- [Intel · What is Intel Turbo Boost Technology?, base and maximum turbo frequencies and operating limits](https://www.intel.com/content/www/us/en/gaming/resources/turbo-boost.html)
- [University of Washington · CSE 369, Spring 2026, Lecture 6, The critical path and timing constraints](https://courses.cs.washington.edu/courses/cse369/26sp/lectures/06/CSE369-Sp26-06-TimingConstraints.pdf#page=15)
- [R. H. Dennard et al. · Design of ion-implanted MOSFET’s with very small physical dimensions, IEEE J. Solid-State Circuits 9, 256–268 (1974), Fig. 1 and Table I, DOI 10.1109/JSSC.1974.1050511](https://www.cs.sfu.ca/~ashriram/Courses/CS7ARCH/papers/dennard-1967.pdf)
- [Long Channel MOSFET, EE 531, University of Washington course materials, subthreshold currents and inverse subthreshold slope](https://dunham.ece.uw.edu/ee531/Long_Channel_MOSFET.pdf#page=21)
- [AMD · EPYC 9006 Series Server CPUs BIOS and Workload Tuning Guide, 73203 (November 2026), §3.1.3 Core Performance Boost](https://docs.amd.com/api/khub/documents/dNOpQjtHSfbynrypmJ2idg/content#page=14)
- [WO 2017/146870 A1 · Processors, methods, and systems to adjust maximum clock frequencies based on instruction type (2017), description](https://patents.google.com/patent/WO2017146870A1/en)
- [J. Schuchart et al. · The shift from processor power consumption to performance variations: Fundamental implications at scale, Table 1, Figs. 1–3; author manuscript, DOI 10.1007/s00450-016-0327-2](https://arxiv.org/pdf/1808.08106)
- [Linux kernel documentation · Power capping framework, package and subdomain energy counters, energy_uj and max_energy_range_uj](https://docs.kernel.org/power/powercap/powercap.html)
- [H. Esmaeilzadeh et al. · Dark silicon and the end of multicore scaling, ISCA 2011, technology and power assumptions](https://www.cs.cmu.edu/afs/cs/academic/class/15740-f18/www/papers/isca11-esmaeilzadeh-darksilicon.pdf)

### 第4章　プロセスノードは何を表しているのか

2027年1月2日取得。ASAP7研究用1×R版、ASU/OpenROADのLEF（7.5T 97f13d4 / 6T 390b499）。各MACROのSIZEをµmから整数nmへ。_ASAP7_75t_Rと_ASAP7_6t_Rの末尾だけを取り、完全一致した161組を各1票として算出。幅は縮小9、不変124、増加28。面積は縮小151、不変3、増加7。版間の差を高さの因果効果としない。原ファイル転載なし。

- [IBM Research · Introducing the world’s first 2 nm node chip (6 May 2021), gate length, sheet width and node designation](https://research.ibm.com/blog/2-nm-chip)
- [Arizona State University · Predictive PDK (ASAP), scope and release notes](https://asap.asu.edu/)
- [ASU · ICCAD 2017 embedded tutorial ASAP7, Gate scaling assumptions and Gear ratio and cell height, slides 12–16](https://asap.asu.edu/wp-content/uploads/sites/47/2021/11/iccad17_asu_asap7_171115c.pdf#page=12)
- [L. T. Clark et al. · Design flows and collateral for the ASAP7 7nm FinFET predictive process design kit, §III and Fig. 1, M2 tracks and pin access](https://pages.hmc.edu/harris/research/asap7.pdf)
- [imec · Entering the nanosheet transistor era, logic standard cell layout and track height](https://www.imec-int.com/en/articles/entering-nanosheet-transistor-era-0)
- [ASU / OpenROAD · ASAP7 7.5T library 28, R 1×, 220121a, commit 97f13d4, MACRO and SIZE entries](https://raw.githubusercontent.com/The-OpenROAD-Project/asap7sc7p5t_28/97f13d43256d3c43e76688d90e6d4f708669351c/LEF/asap7sc7p5t_28_R_1x_220121a.lef)
- [ASU / OpenROAD · ASAP7 6T library 26, R 1×, 210923b, commit 390b499, MACRO and SIZE entries](https://raw.githubusercontent.com/The-OpenROAD-Project/asap7sc6t_26/390b49923f5e9acb4f0a945c2590c5627c89bcdb/LEF/asap7sc6t_26_R_1x_210923b.lef)
- [M. Bohr · Let’s clear up the node naming mess, Intel (2017), NAND2 and scan flip-flop density metric](https://download.intel.com/newsroom/2021/archive/2017-03-28-editorials-lets-clear-up-node-naming-mess.pdf)
- [Circuit cell for a standard cell semiconductor device, US 2023/0361205 A1, cell 300 and tracks T1–T3](https://patents.google.com/patent/US20230361205A1/en)
- [Samsung, imec and ASML · High NA EUV single patterning of curvilinear metal layouts at 18 nm pitch (14 December 2026), Figs. 1–2; S. Dastidar et al., IEDM 2026, paper 21-1](https://www.imec-int.com/en/press/samsung-imec-and-asml-demonstrate-high-na-euv-single-patterning-curvilinear-metal-layouts)

[再計算スクリプト](scripts/check-asap7.mjs)で公開版二資料から集計を再現できる。座標比較はNAND2x1の入力2端子のみ。図はデータから再構成。
