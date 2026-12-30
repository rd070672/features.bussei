import {mcs,sourceName} from './models.mjs'
export function more(en,t,link,notes,app){
  const survey=link('https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=23',t('環境省・経産省「小型家電リサイクル制度の施行状況について（令和6年度）」2026年3月10日、p.22','MOE &amp; METI Japan · FY2024 small appliance recycling, 10 March 2026, p. 22 (in Japanese)'))
  const process=link('https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=22',t('同資料 p.21、認定事業者の処理実績','MOE &amp; METI · Processing by certified operators, p. 21 (in Japanese)'))
  const device=link('https://pubs.usgs.gov/gip/0167/gip167.pdf#page=1','USGS · A World of Minerals in Your Mobile Device (2016), GIP 167, p. 1')
  const assay=link('https://doi.org/10.1016/j.wasman.2015.06.002','Vats &amp; Singh · Waste Management 45 (2015), 280–288, abstract')
  const pgm=link(mcs(148),sourceName+' · Platinum-group metals, p. 144')
  const prices=link(mcs(149),'USGS 2026 · p. 145, Events, Trends, and Issues, note 6')
  const lu=link('https://www.mdpi.com/1996-1944/12/23/3881','Lu et al. · Materials 12 (2019), 3881, §§2–3, Table 1, Figs. 1–2, 6–7')
  const terms=link('https://www.magnetics.jp/wp-content/uploads/PermanentMagnets_1.pdf#page=8',t('日本磁気学会「永久磁石と応用」第1回「磁石の種類とその評価」§3.3','Magnetics Society of Japan · Permanent Magnets and Applications, Part 1, §3.3 (in Japanese)'))
  const related=(id,name)=>link((en?'/en/':'/')+id+'/',name)
  return {
    urban:{
      question:t('小型家電から最も多く回収された金属は、金額でも首位だろうか。','Is the metal recovered in the largest quantity also worth the most?'),
      lead:t('使用済みの製品に含まれる金属を資源と捉え、都市を鉱山に見立てるのが「都市鉱山」だ。日本で2024年度に小型家電のリサイクル認定事業者が再資源化した金属を調べると、重量の83.4%を鉄が、換算額の42.4%を金が占めた。','Urban mining recovers resources from discarded products. In Japan’s small appliance recycling programme, iron accounted for 83.4% of the metal mass recovered by certified operators in fiscal 2024. Gold accounted for 42.4% of the estimated value.'),
      refs:survey,
      figure:t('回収した金属の重量と換算額','Recovered metals by mass and estimated value'),
      guide:t('金属を選ぶと、重量と換算額のグラフで同じ金属が強調される。2024年度に再資源化した量を、2025年6月1日の価格で評価した。','Select a material to highlight it in both charts. The quantities recovered in fiscal 2024 are valued at prices on 1 June 2025.'),
      caption:t('割合は公表総量43,760 tと換算総額93.8億円を分母に計算した。掲載7区分の重量は合計43,714.377 tで、差の約45.6 tの内訳は示されていない。ステンレス・真鍮の金額の割合は、公表額から計算すると約2.0%（1.9億円÷93.8億円）、原表の記載は2.1%だ。','Shares use the reported totals of 43,760 t and ¥9.38 billion. The seven listed categories add up to 43,714.377 t. The source gives no breakdown for the remaining 45.6 t. For stainless steel and brass, the published amounts give about 2.0% (¥190 million divided by ¥9.38 billion). The table reports 2.1%.'),
      credit:survey,
      sections:[
        [t('金254 kgの換算額は、鉄36,502 tの約3.2倍','254 kg of gold was worth over three times as much as 36,502 t of iron'),
         t('鉄は36,502 t、金は254 kg。鉄の重量は金の約14万倍だ。ところが、価格を掛けて金額に換算すると、鉄は12.6億円、金は39.8億円となり、金が鉄の約3.2倍になる。','Operators recovered 36,502 t of iron and 254 kg of gold, about 140,000 times as much iron as gold by mass. At the prices used in the report, the iron was worth ¥1.26 billion and the gold ¥3.98 billion, about 3.2 times as much.'),
         survey,
         t('同じ量を2024年6月の価格で評価した場合、金属全体の換算額は89.0億円となり、2025年6月の価格で評価した場合より4.8億円低い。換算額は金属そのものの価値を見積もった数字だ。事業の採算を調べるには、実際の売却額と収集、選別、製錬などの費用が必要になる。','The same metals would have been worth ¥8.90 billion at June 2024 prices, ¥480 million less than at June 2025 prices. These figures estimate the value of the metal alone. To assess profitability, we would need actual sales revenue and the costs of collection, sorting, refining and other operations.'),survey],
        [t('処理量の51.6%という値から、金の回収率は分かるか','What does the 51.6% figure tell us about gold recovery?'),
         t('認定事業者が処理した小型家電84,761 tのうち、金属として再資源化されたのは43,760 tで、処理量の約51.6%に当たる。分母にはプラスチックなども含まれる。金の回収率を知るには、回収した金の質量を、処理前の機器に含まれていた金の質量で割る必要がある。','Certified operators recovered 43,760 t of metals from 84,761 t of appliances. That is 51.6% of the input mass, which includes plastics and other materials. To calculate the gold recovery rate, divide the mass of gold recovered by the mass of gold originally present in the same devices.'),
         process,
         t('例えば、基板を取り分けて製錬する工程なら、機器中の金のうち基板とともに製錬へ送られた割合と、製錬に送った金のうち回収できた割合を別々に測る。どの工程でどれだけの金が失われたかを追跡できる。','Consider a process that separates circuit boards for refining. First measure the fraction of the incoming gold that reaches the refinery with the boards. Then measure the fraction of that gold recovered by refining. The two measurements help locate losses.')]
      ],
      see:[related('phone',t('スマホの中で元素は何をしているか','Elements in mobile phones')),notes('79-au','Au'),related('byproducts',t('副産物の回収','By-product recovery'))],
      sources:survey+' · '+process
    },
    phone:{
      question:t('画面の透明電極と、基板のはんだに共通する元素は何だろう。','Which element can be found in both a transparent display electrode and the solder on a circuit board?'),
      lead:t('答えはスズ（Sn）だ。画面では、光を通しながら電気を流す酸化インジウムスズ（ITO）の成分になる。基板では、電子部品を接合するはんだに使われる。','Tin (Sn) serves both purposes. In the display, it forms part of indium tin oxide (ITO), a material that lets light through and conducts electricity. On the circuit board, tin is used in the solder that joins electronic components.'),
      refs:device,
      figure:t('部品から探す元素の役割','Find elements by component'),
      guide:t('図か選択欄で部品を選び、使われている元素を見てみよう。金と銀の含有量は、選んだ部品にかかわらず、スライダーで指定した質量の基板について試算する。','Choose a component in the diagram or the menu to explore its materials. The gold and silver calculation always uses the circuit board mass set by the slider, regardless of which component you select.'),
      caption:t('模式図は米国地質調査所（USGS）が2016年に紹介した材料の使用例に基づく。部品の位置や縮尺は説明用。金と銀の含有量は2015年に報告された携帯電話の基板の分析値に基づく概算で、現行機種の仕様やリサイクルで回収できる量とは異なる。','The diagram, based on examples published by the US Geological Survey (USGS) in 2016, shows the components schematically and is not to scale. Gold and silver estimates use analyses of mobile phone circuit boards published in 2015. They do not predict the composition of current models or the amount recoverable through recycling.'),
      credit:device+' · '+assay,
      sections:[
        [t('ガラスとチップにも共通点がある','What glass and chips have in common'),
         t('画面を覆うガラスの主原料は、ケイ素と酸素からなるシリカ（SiO₂）だ。一方、集積回路に使うのは半導体のケイ素（Si）。どちらからもケイ素が検出されるが、検出した元素名だけでは、ガラスと半導体のどちらに由来するか分からない。','Cover glass is made mainly from silica (SiO₂), a compound of silicon and oxygen. Integrated circuits use silicon (Si) as a semiconductor. Detecting silicon in a whole phone cannot tell us how much came from the glass and how much from the chips.'),
         device,
         t('スズについても、機器全体を分析すると透明電極とはんだの寄与が混ざる。画面を分けて分析し、スズとインジウムが同じ薄膜に分布しているかを調べれば、スズがITOに由来するという仮説を検証できる。','A whole-device assay also combines tin from electrodes and solder. To test whether some of the tin comes from ITO, isolate the display and check whether tin and indium occur together in the same thin film.')],
        [t('10 gの基板に含まれる金は何mgか','How much gold is in a 10 g circuit board?'),
         t('VatsとSinghは携帯電話の基板試料を溶解し、原子吸光法で金と銀を分析した。報告された質量分率は金が0.009〜0.017%、銀が0.25〜0.79%。仮に基板が10 gなら、金は0.9〜1.7 mg、銀は25〜79 mgに相当する。','Vats and Singh dissolved samples from mobile phone circuit boards and analysed them using atomic absorption spectroscopy. They reported 0.009–0.017% gold and 0.25–0.79% silver by mass. For an assumed 10 g board this gives 0.9–1.7 mg of gold and 25–79 mg of silver.'),
         assay,
         t('例えば、金の質量分率が0.009%のとき、10 g × 0.00009 = 0.0009 g、つまり0.9 mgだ。ここに端末全体の質量を入れると、電池やガラスにも基板と同じ割合で金が含まれると仮定してしまう。機種ごとの含有量を知るには、部品ごとに質量と組成を調べる必要がある。','At 0.009% gold by mass, the calculation is 10 g × 0.00009 = 0.0009 g, or 0.9 mg. Substituting the mass of the whole phone would assume that its battery and glass contain the same proportion of gold as the board. A model-specific estimate requires the masses and compositions of the individual parts.')]
      ],
      see:[related('urban',t('都市鉱山を重さと金額で比べる','Urban mining')),related('batteries',t('電池材料の組成','Battery compositions')),notes('73-ta','Ta')],sources:device+' · '+assay
    },
    prices:{
      question:t('ロジウムとイリジウムの価格は、1年でどれだけ変わったか。','How much did the prices of rhodium and iridium change in a year?'),
      lead:t('2024年は、イリジウムの年平均価格がロジウムより1トロイオンス当たり約150ドル高かった。2025年の推計では、逆にロジウムが1,400ドル高い。米国地質調査所（USGS）の年報から、白金族のうち価格が掲載された5金属の推移をたどる。','In 2024, iridium cost about US$150 more per troy ounce than rhodium on average. In 2025, rhodium was an estimated US$1,400 more expensive. We trace the prices of the five platinum-group metals for which the US Geological Survey (USGS) reports annual averages.'),
      refs:pgm,
      figure:t('白金族5金属の年平均価格','Annual average prices of five platinum-group metals'),
      guide:t('金属を選ぶと5年間の推移が、比較する年を選ぶとその年の価格順位が表示される。','Select a metal to see its five-year price history. Use the slider to rank all five metals in a given year.'),
      caption:t('2021〜2025年の未加工金属の年平均価格（名目米ドル）。2025年は推計。USGSが掲載したEngelhardの価格（原資料はS&amp;P Global Platts Metals Week）を使った。1トロイオンスは約31.1 g。','Annual average prices for unfabricated metals in nominal US dollars, 2021–2025. The final year is an estimate. USGS cites Engelhard quotations from S&amp;P Global Platts Metals Week. One troy ounce is about 31.1 g.'),
      credit:pgm+' · '+prices+' · '+link(mcs(95),'USGS 2026 · p. 91, note 1'),
      sections:[
        [t('比較する年で結論が変わる','Why the year matters'),
         t('2024年の年平均価格は1トロイオンス当たりイリジウムが4,810.40ドル、ロジウムが4,660.44ドルで、差は149.96ドルだった。2025年の推計では、イリジウムは前年比約9%安の4,400ドル、ロジウムは約24%高の5,800ドルとなった。','In 2024, iridium averaged $4,810.40 per troy ounce and rhodium $4,660.44, a gap of $149.96. USGS estimates that in 2025 the iridium price fell about 9% to $4,400 while the rhodium price rose about 24% to $5,800.'),
         pgm+' · '+prices,
         t('一方、ロジウムの2021年の年平均価格は20,254.10ドルだった。2025年の推計値は前年より高いが、2021年と比べれば約71%低い。上昇か下落かを述べるときには、何年と比べたかが欠かせない。','Rhodium averaged $20,254.10 per troy ounce in 2021. Its estimated 2025 price was therefore about 71% below its 2021 level, despite the increase from 2024. The direction of the change depends on the starting year.'),pgm],
        [t('材料を選ぶとき、単価の次に何を見るか','From price per gram to cost per component'),
         t('2025年のロジウムの推計価格は、1 g当たり約186ドルに相当する。ただし、原表からは純度や取引量の条件が各金属で同一かどうかを確認できない。白金族のうちオスミウムの価格は掲載されていないため、図の順位は掲載5金属の中での比較に限られる。','The estimated 2025 rhodium price is equivalent to about $186 per gram. The table does not specify whether purity and order size are comparable across metals. It also lacks a price for osmium, so the rankings cover only the five metals shown.'),
         pgm+' · '+link(mcs(95),'USGS 2026 · p. 91, note 1'),
         t('例えば自動車の排ガス浄化触媒で、どの組成が低コストかを調べるとしよう。同じ浄化性能と耐久性を満たす触媒を選び、1個に使う各金属の質量に同じ時点の単価を掛けて合計する。金属1 gの価格が低くても、必要な量が多ければ、触媒1個当たりの材料費は高くなり得る。','Consider a catalytic converter, a major US application of platinum-group metals. Compare formulations that meet the same emissions and durability requirements. Multiply the mass of each metal in one converter by its price on a common date, then add the costs. A cheaper metal per gram can cost more per converter if the design requires more of it.'),pgm]
      ],
      see:[notes('77-ir','Ir'),related('atlas',t('元素資源の世界地図','Mineral atlas'))],sources:pgm+' · '+prices
    },
    magnets:{
      question:t('磁化の向きが反転しにくい磁石ほど、最大エネルギー積も大きいのだろうか。','Does a magnet that resists magnetisation reversal also have a higher maximum energy product?'),
      lead:t('Luらはネオジム・鉄・ホウ素（Nd–Fe–B）系の焼結磁石に、結晶粒の境界を通じてテルビウム（Tb）を拡散させた。300 Kで比べると、磁化の反転しにくさを表す固有保磁力は42.8%増えた。一方、最大エネルギー積はほぼ変わらず、測定値の差は約1%だった。','Lu and colleagues diffused terbium (Tb) along grain boundaries in sintered neodymium–iron–boron (Nd–Fe–B) magnets. At 300 K, intrinsic coercivity, a measure of resistance to magnetisation reversal, increased by 42.8%. The maximum energy product changed little. The two reported values differed by about 1%.'),
      refs:lu,
      figure:t('粒界拡散処理の前後で比べる磁気特性','Magnetic properties before and after diffusion'),
      guide:t('磁気特性を選ぶと、磁石全体の処理前後の値を比較できる。切片の図には、どの指標を選んでも処理後の固有保磁力を表示する。','Choose a property to compare the whole magnet before and after treatment. The slice diagram always shows intrinsic coercivity after treatment.'),
      caption:t('Luらは市販のN-48焼結磁石（30 mm × 30 mm × 7 mm）にTb₂O₃を含む混合物を塗り、950 ℃で10時間、続いて500 ℃で2時間熱処理した。変化率（%）＝（処理後の値 − 処理前の値）÷ 処理前の値 × 100。表1の値から計算した変化率で、統計的有意性を示すものではない。','Lu et al. coated commercial N-48 sintered magnets (30 mm × 30 mm × 7 mm) with a mixture containing Tb₂O₃. They heated the magnets for 10 h at 950 °C and then 2 h at 500 °C. Percentage change = (after − before) / before × 100. Changes calculated from Table 1 do not establish statistical significance.'),
      credit:lu+' · '+link('https://creativecommons.org/licenses/by/4.0/',t('CC BY 4.0 · 数値から再作図','CC BY 4.0 · replotted from data')),
      sections:[
        [t('減磁曲線で読み分ける三つの指標','Reading three properties from demagnetisation curves'),
         t('着磁後に磁界Hをゼロに戻したときの磁束密度Bが、残留磁束密度 B<sub>r</sub> だ。逆方向に磁界を強めると、Bがゼロになる点と、磁気分極Jがゼロになる点がある。前者での磁界の大きさを H<sub>cB</sub>、後者を固有保磁力 H<sub>cJ</sub> と呼ぶ。最大エネルギー積は、B–H曲線の第2象限で |BH| がとる最大値だ。','Remanence B<sub>r</sub> is the flux density B remaining when the field H returns to zero after magnetisation. With increasing reverse field, the field magnitudes at which B and magnetic polarisation J reach zero are denoted H<sub>cB</sub> and H<sub>cJ</sub>, respectively. The latter is intrinsic coercivity. The maximum energy product is the largest |BH| in the second quadrant of the B–H curve.'),
         terms,
         t('固有保磁力は1,180から1,685 kA/mへ増えた。一方、残留磁束密度は1.407から1.395 T、最大エネルギー積は351.48から347.98 kJ/m³へと、差はどちらも約1%以内にとどまった。変化の大きさはこの材料と処理条件での結果であり、組成や製法を変えた磁石でも同じになるとは限らない。','Intrinsic coercivity rose from 1,180 to 1,685 kA/m. Remanence changed from 1.407 to 1.395 T, and the maximum energy product from 351.48 to 347.98 kJ/m³. Both decreases were about 1% or less. The size of these changes may differ for magnets with other compositions or processing histories.'),lu],
        [t('表面側の切片Aと中央の切片Dで307 kA/mの差','A gap of 307 kA/m within one magnet'),
         t('著者らは磁石の中央部から一辺7 mmの立方体を切り出し、拡散方向に沿って7枚に分けた。両端の切片AとGの固有保磁力は、それぞれ1,816 kA/mと1,804 kA/m。中央の切片Dは1,509 kA/mだった。磁石全体で測った1,685 kA/mという値だけでは、こうした位置による違いは見えてこない。','The authors cut a 7 mm cube from the centre of the magnet and divided it into seven slices along the direction of diffusion. The outer slices A and G had intrinsic coercivities of 1,816 and 1,804 kA/m. The central slice D measured 1,509 kA/m. The difference between A and D was 307 kA/m. The value for the whole magnet, 1,685 kA/m, masks this variation.'),
         lu,
         t('論文の元素分布像には、表面に近い結晶粒の外周にTbが集まる様子が示されている。位置による固有保磁力の違いをどこまで説明できるかを調べるには、各切片で粒界と主相のTb濃度を別々に定量し、試料の寸法と測定方向をそろえて比較する方法が考えられる。','The authors’ elemental maps show Tb enrichment at the edges of grains near the surface. To test how much this explains the variation in coercivity, one could measure Tb concentrations in the grain boundaries and the main phase separately for each slice, keeping specimen dimensions and measurement direction constant.'),lu]
      ],
      see:[notes('65-tb','Tb'),app('ai','magnets','Data &amp; AI · '+t('永久磁石','Permanent magnets')),link('https://review.bussei.jp/topic/2604/2026-04_GB-exchange-soft-magnet','Review · '+t('軟磁性材料の粒界','Grain boundaries in soft magnets (in Japanese)'))],sources:lu+' · '+terms
    }
  }
}
