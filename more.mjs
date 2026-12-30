import {mcs,sourceName} from './models.mjs'
export function more(en,t,link,notes){
  const survey=link('https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=23',t('環境省・経産省「小型家電リサイクル制度の施行状況について（令和6年度）」2026年3月10日、p.22','MOE &amp; METI Japan · FY2024 small appliance recycling, 10 March 2026, p. 22'))
  const process=link('https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=22',t('同資料 p.21、認定事業者の処理実績','MOE &amp; METI · Processing by certified operators, p. 21'))
  const device=link('https://pubs.usgs.gov/gip/0167/gip167.pdf#page=1','USGS · A World of Minerals in Your Mobile Device (2016), GIP 167, p. 1')
  const assay=link('https://doi.org/10.1016/j.wasman.2015.06.002','Vats &amp; Singh · Waste Management 45 (2015), 280–288, abstract')
  const pgm=link(mcs(148),sourceName+' · Platinum-group metals, p. 144')
  const prices=link(mcs(149),'USGS 2026 · p. 145, Events, Trends, and Issues, note 6')
  const lu=link('https://www.mdpi.com/1996-1944/12/23/3881','Lu et al. · Materials 12 (2019), 3881, §§2–3, Table 1, Figs. 1–2')
  const terms=link('https://www.magnetics.jp/wp-content/uploads/PermanentMagnets_1.pdf#page=8',t('日本磁気学会「永久磁石と応用」第1回「磁石の種類とその評価」§3.3','Magnetics Society of Japan · Permanent Magnets and Applications, Part 1, §3.3'))
  const related=(id,name)=>link((en?'/en/':'/')+id+'/',name)
  return {
    urban:{
      question:t('小型家電から回収した金属を、重さと金額で比べるとどうなるか。','Which recovered metal leads by weight and which by value?'),
      lead:t('重量の83.4%を占めるのは鉄。換算額の42.4%を占めるのは金。日本の小型家電リサイクル制度で、2024年度に認定事業者が再資源化した金属を二つの尺度で比べた。','Iron accounted for 83.4% of the recovered mass. Gold accounted for 42.4% of the estimated value. Both figures describe the metals recovered by certified operators in Japan’s small appliance recycling programme in fiscal 2024.'),
      refs:survey,
      figure:t('回収した金属の重量と換算額','Recovered metals by mass and estimated value'),
      guide:t('重量と金額の順位を見比べる。2024年度の回収量を2025年6月1日の価格で評価した。','Select a material to track it across the two rankings. FY2024 quantities are valued at prices on 1 June 2025.'),
      caption:t('公表総量43,760 tと換算総額93.8億円をそれぞれ分母にした。掲載7区分の重量は計43,714.377 tで、総量との差約45.6 tの内訳は不明。換算額の割合は公表額から再計算した。ステンレス・真鍮は1.9億円÷93.8億円で約2.0%となり、原表の2.1%と異なる。','Denominators are the reported 43,760 t and ¥9.38 billion. The seven entries total 43,714.377 t. The table does not allocate the roughly 45.6 t difference. Value shares use published amounts. For stainless steel and brass, 1.9/93.8 gives about 2.0%, versus 2.1% in the source.'),
      credit:survey,
      sections:[
        [t('重さでは見えにくい254 kg','The 254 kg barely visible on the mass scale'),
         t('鉄は36,502 t、金は254 kg。単位をそろえると、金の重量は鉄の約14万分の1にすぎない。一方、資料の換算額は鉄が12.6億円、金が39.8億円。金の棒が重量の図ではほとんど見えず、金額の図で最長になるのはこのためだ。','Certified operators recovered 36,502 t of iron and 254 kg of gold. Gold weighed roughly one part in 140,000 relative to iron. At the published prices, iron was worth ¥1.26 billion and gold ¥3.98 billion. The almost invisible mass bar for gold becomes the longest value bar.'),
         survey,
         t('同じ回収物でも、前年6月の価格で評価すると総額は89.0億円になる。価格の基準日を変えるだけで4.8億円の差が生じる。採算を調べるには、さらに収集、選別、製錬の費用と実際の売却価格が必要だ。','At June 2024 prices the same material was valued at ¥8.90 billion. Changing the price date alone shifts the estimate by ¥480 million. A profit calculation would also require actual sale prices and the costs of collection, sorting and refining.'),survey],
        [t('金の回収率を求めるには何が足りないか','What would a gold recovery rate require?'),
         t('認定事業者が処理した小型家電は84,761 t。再資源化した金属43,760 tをこれで割ると約51.6%になる。分母にプラスチックなどを含むため、この割合からは、機器に含まれていた金を何割取り出せたかは分からない。','Operators processed 84,761 t of appliances. The 43,760 t of recovered metals amount to 51.6% of this input. Plastics and other materials are part of that denominator, so the ratio cannot tell us what fraction of incoming gold was recovered.'),
         process,
         t('回収率の検証には、同じ処理ロットで投入機器の金含有量と回収した金の量を対応させる。基板を分けて処理する場合は、基板に移った金の割合と、製錬で取り出した割合を別々に測ると、損失の大きい工程を特定できる。','For a matched batch, measure gold entering in devices and gold recovered. If boards are separated, measuring how much gold reaches that stream and how much survives refining can locate the larger loss.')]
      ],
      see:[related('phone',t('スマホの中で元素は何をしているか','Elements in mobile phones')),notes('79-au','Au'),related('byproducts',t('副産物の回収','By-product recovery'))],
      sources:survey+' · '+process
    },
    phone:{
      question:t('画面の透明電極と、基板のはんだ。共通する元素は何だろう。','What links a transparent display electrode to solder on a circuit board?'),
      lead:t('どちらにもスズ（Sn）が使われる。画面ではインジウムとともに透明な酸化物の電極をつくり、基板では部品をつなぐはんだの成分になる。同じ元素を、材料の形と役割から追ってみよう。','Tin (Sn) appears in both. In a display it forms part of a transparent oxide electrode with indium. On a circuit board it is an ingredient in solder. The chemical form and the role of tin differ between the two components.'),
      refs:device,
      figure:t('部品から探す元素の役割','Find elements by component'),
      guide:t('模式図の部位を選ぶ。下の金・銀の試算は基板だけが対象で、スライダーで基板の質量を変えられる。','Select a component. The separate gold and silver calculation always refers to the circuit board. Adjust its assumed mass with the slider.'),
      caption:t('部位はUSGSの2016年の使用例をもとにした模式図。大きさや位置は実機を再現していない。基板中の金・銀の質量は2015年の携帯電話基板の分析範囲を使った試算。現在の機種の仕様や回収実績は示していない。','Schematic based on 2016 USGS examples. Dimensions and placement are illustrative. The calculation uses ranges from a 2015 mobile phone board study. It gives neither specifications of recent devices nor actual recovered mass.'),
      credit:device+' · '+assay,
      sections:[
        [t('ガラスとチップにも共通点がある','What glass and chips have in common'),
         t('画面を覆うガラスの主原料は、ケイ素と酸素からなるシリカ（SiO₂）。一方、集積回路ではケイ素（Si）が半導体として使われる。元素名だけでは、その材料が光を通す部材なのか、電気信号を扱う素子なのかを判別できない。','Silica (SiO₂), made of silicon and oxygen, is a principal ingredient of cover glass. In an integrated circuit, silicon serves as a semiconductor. An element list alone cannot distinguish a light-transmitting cover from a signal-processing device.'),
         device,
         t('スズの用途を確かめる場合も、機器全体の成分分析だけでは画面と接合部の寄与が混ざる。部位を分け、スズとインジウムが同じ薄膜に分布するかを調べれば、透明電極に由来するという仮説を検証できる。','A whole-device tin assay also combines contributions from displays and joints. Separate the parts and test whether tin and indium occur together in the same thin film to investigate the electrode hypothesis.')],
        [t('基板10 gなら金は何mgか','How much gold in a 10 g board?'),
         t('VatsとSinghは携帯電話の基板試料を溶解し、原子吸光法で金と銀を分析した。報告された質量分率は金が0.009〜0.017%、銀が0.25〜0.79%。仮に基板が10 gなら、金は0.9〜1.7 mg、銀は25〜79 mgに相当する。','Vats and Singh analysed digested mobile phone board samples by atomic absorption spectroscopy. They reported 0.009–0.017% gold and 0.25–0.79% silver by mass. For an assumed 10 g board this gives 0.9–1.7 mg of gold and 25–79 mg of silver.'),
         assay,
         t('計算は基板質量（g）× 質量分率（%の数値）× 10。機器全体の質量を代入すると、電池やガラスまで基板と同じ組成だと仮定してしまう。別の機種に適用するには、基板を取り出して量り、その機種の組成も分析する必要がある。','Multiply board mass in grams by the numeric percentage and by ten to obtain milligrams. Using the whole phone mass would assign board composition to the battery and glass. Transferring this estimate to another model needs its board mass and an assay of that board.')]
      ],
      see:[related('urban',t('都市鉱山を重さと金額で比べる','Urban mining')),related('batteries',t('電池材料の組成','Battery compositions')),notes('73-ta','Ta')],sources:device+' · '+assay
    },
    prices:{
      question:t('ロジウムとイリジウム。1年で価格の順位は入れ替わるか。','Can rhodium and iridium change places in a single year?'),
      lead:t('2024年の年平均価格はイリジウムがロジウムを上回った。2025年の推計では順位が逆転する。米国地質調査所（USGS）の同じ表に並ぶ白金族5金属を、年ごとに比べた。','Iridium traded above rhodium on an annual-average basis in 2024. The 2025 estimates reverse their order. We compare five platinum-group metals in one table from the US Geological Survey.'),
      refs:pgm,
      figure:t('白金族5金属の年平均価格','Annual average prices of five platinum-group metals'),
      guide:t('金属を選ぶと5年の推移が、年を動かすと同じ年の順位が分かる。','Choose a metal to see five annual prices. Change the year to compare all five metals.'),
      caption:t('2021〜2025年、名目米ドル／トロイオンス。2025年は推計。Engelhardの未加工金属の年平均価格で、出典はS&P Global Platts Metals Week。グラム換算はUSGSの換算係数を使用。','2021–2025, nominal US dollars per troy ounce. The 2025 values are estimates. Engelhard annual average quotations for unfabricated metals via S&P Global Platts Metals Week. Gram equivalents use the USGS conversion factor.'),
      credit:pgm+' · '+prices+' · '+link(mcs(95),'USGS 2026 · p. 91, note 1'),
      sections:[
        [t('比較する年で結論が変わる','Why the year matters'),
         t('2024年のイリジウムは4,810.40ドル、ロジウムは4,660.44ドル。差は1トロイオンス当たり149.96ドルだった。2025年にはイリジウムが約9%下落して4,400ドル、ロジウムが約24%上昇して5,800ドルになったと推計された。','In 2024 iridium averaged $4,810.40 and rhodium $4,660.44, a gap of $149.96 per troy ounce. For 2025, estimated iridium fell about 9% to $4,400 and rhodium rose about 24% to $5,800.'),
         pgm+' · '+prices,
         t('比較の起点を2021年に移すと、ロジウムの年平均は20,254.10ドルだった。2025年の推計値はそこから約71%低い。直近1年の上昇と、4年間を通した下落は両立する。','Start in 2021 instead. Rhodium averaged $20,254.10 that year, leaving the 2025 estimate about 71% below it. A one-year rebound can coexist with a four-year decline.'),pgm],
        [t('材料を選ぶとき、単価の次に何を見るか','From price per gram to cost per component'),
         t('2025年推計のロジウムを1 g当たりに直すと約186ドルになる。原表には純度や取引ロットを統一した条件がなく、白金族のオスミウムも価格欄にない。この表で比較できるのは、ここに掲載された5金属の相場までだ。','The 2025 rhodium estimate works out to about $186 per gram. The table specifies no common purity or order size and omits an osmium quotation. Its ranking covers only the five listed price series.'),
         pgm+' · '+link(mcs(95),'USGS 2026 · p. 91, note 1'),
         t('USGSが米国での主要用途として挙げる自動車用触媒を考えよう。材料費を比べるには、同じ排ガス浄化性能と耐久条件を満たす試料を選び、触媒1個当たりの各金属の使用量に同じ時点の単価を掛けて合計する。価格差だけから代替の可否は決められない。','USGS identifies automotive catalysts as a leading US use. To compare material costs, first match emissions performance and durability. Then multiply each loading per catalyst by its price at a common date and sum across metals. Prices alone cannot establish substitutability.'),pgm]
      ],
      see:[notes('77-ir','Ir'),related('atlas',t('元素資源の世界地図','Mineral atlas'))],sources:pgm+' · '+prices
    },
    magnets:{
      question:t('磁化を反転しにくくすると、最大エネルギー積も増えるのか。','Does making a magnet harder to reverse also raise its maximum energy product?'),
      lead:t('ネオジム・鉄・ホウ素（Nd–Fe–B）系の焼結磁石を調べたLuらの実験では、テルビウム（Tb）の粒界拡散処理で固有保磁力が42.8%増えた。一方、最大エネルギー積は約1%低下した。「強い磁石」の意味を、同じ実験の三つの測定値から考える。','In one sintered Nd–Fe–B magnet, terbium (Tb) grain-boundary diffusion raised intrinsic coercivity by 42.8% while maximum energy product fell about 1%. Three measurements from the same experiment show why magnetic strength needs a definition.'),
      refs:lu,
      figure:t('粒界拡散処理の前後で比べる磁気特性','Magnetic properties before and after diffusion'),
      guide:t('指標を切り替え、300 Kでの測定値を比べる。切片図は処理後の固有保磁力を示す。','Switch the property to compare values at 300 K. The slice diagram always shows intrinsic coercivity after treatment.'),
      caption:t('Luらの市販N-48焼結磁石。Tb₂O₃を含む混合物を塗布し、950 ℃で10時間、500 ℃で2時間熱処理。変化率（%）＝（処理後−処理前）÷ 処理前 × 100。測定値の差を示し、統計的有意性は判定しない。','Commercial N-48 sintered magnets from Lu et al. Coated with a mixture containing Tb₂O₃ and heated for 10 h at 950 °C then 2 h at 500 °C. Change (%) = (after − before) / before × 100. These differences do not establish statistical significance.'),
      credit:lu+' · '+link('https://creativecommons.org/licenses/by/4.0/',t('CC BY 4.0 · 数値から再作図','CC BY 4.0 · replotted from data')),
      sections:[
        [t('三つの値は減磁曲線のどこを見ているか','Three readings from demagnetisation curves'),
         t('着磁した磁石で磁界をゼロに戻したときの磁束密度が残留磁束密度 Bᵣ。さらに逆向きの磁界を加え、磁気分極がゼロになるときの磁界の大きさが固有保磁力 H<sub>cJ</sub> だ。最大エネルギー積は、B–H曲線の第2象限で |BH| が最大になる点から求める。','Remanence Bᵣ is the flux density remaining at zero field after magnetisation. Intrinsic coercivity H<sub>cJ</sub> is the reverse field magnitude at which magnetic polarisation reaches zero. Maximum energy product comes from the largest |BH| in the second quadrant of the B–H curve.'),
         terms,
         t('処理後の磁石は磁気分極をゼロにするために、より大きな逆磁界を必要とした。一方、Bᵣは1.407 Tから1.395 Tへわずかに下がった。反転への抵抗が増しても、|BH| が最大となる動作点での積まで増えるとは限らない。','After treatment a stronger reverse field was needed to cancel polarisation. Yet Bᵣ slipped from 1.407 T to 1.395 T. Greater resistance to reversal need not increase the product at the operating point where |BH| peaks.'),lu],
        [t('表面と中央で307 kA/mの差','A gap of 307 kA/m within one magnet'),
         t('著者らは中央部から一辺7 mmの立方体を取り出し、拡散方向に沿って7分割した。表面側のAとGで固有保磁力はそれぞれ1,816、1,804 kA/m。中央のDでは1,509 kA/mだった。AとDの差は、磁石全体の測定値だけでは見えない。','The authors removed a 7 mm cube from the centre and divided it into seven slices along the diffusion direction. Intrinsic coercivity was 1,816 and 1,804 kA/m at the two outer slices A and G, and 1,509 kA/m at the centre D. A whole-magnet measurement hides this variation.'),
         lu,
         t('この差がTbの分布をどこまで反映しているか。論文の元素分布像を手がかりに、各切片の粒界と主相でTb濃度を別々に定量し、切片の寸法と測定方向をそろえて固有保磁力との対応を調べたい。','How much of the variation tracks Tb distribution? Building on the paper’s elemental maps, one could quantify Tb separately in grain boundaries and the main phase for each slice, then compare coercivity at matched dimensions and measurement orientation.'),lu]
      ],
      see:[notes('65-tb','Tb'),link('https://ai.bussei.jp/magnets','Data &amp; AI · '+t('永久磁石','Permanent magnets')),link('https://review.bussei.jp/topic/2604/2026-04_GB-exchange-soft-magnet','Review · '+t('軟磁性材料の粒界','Grain boundaries in soft magnets'))],sources:lu+' · '+terms
    }
  }
}
