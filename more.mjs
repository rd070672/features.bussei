import {mcs,sourceName} from './models.mjs'
export function more(en,t,link,notes,app){
  const survey=link('https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=23',t('環境省・経産省「小型家電リサイクル制度の施行状況について（令和6年度）」2026年3月10日、p.22','MOE &amp; METI Japan · FY2024 small appliance recycling, 10 March 2026, p. 22 (in Japanese)'))
  const process=link('https://www.env.go.jp/council/content/03recycle03/000383080.pdf#page=22',t('同資料 p.21、認定事業者の処理実績','MOE &amp; METI · Processing by certified operators, p. 21 (in Japanese)'))
  const smelter=link('https://ir.mmc.co.jp/ja/sustainability/library/main/02/teaserItems1/0/linkList/0/link/Sustainability_Report_2024_japanese_compressed.pdf#page=67',t('三菱マテリアル「サステナビリティレポート2025」p. 66、スクラップのリサイクル・家電リサイクル','Mitsubishi Materials · Sustainability Report 2025, p. 66, Appliance recycling (in Japanese)'))
  const device=link('https://pubs.usgs.gov/gip/0167/gip167.pdf#page=1','USGS · A World of Minerals in Your Mobile Device (2016), GIP 167, p. 1')
  const assay=link('https://doi.org/10.1016/j.wasman.2015.06.002','Vats &amp; Singh · Waste Management 45 (2015), 280–288, abstract')
  const pgm=link(mcs(148),sourceName+' · Platinum-group metals, p. 144')
  const prices=link(mcs(149),'USGS 2026 · p. 145, Events, Trends, and Issues, note 6')
  const rhStudy=link('https://doi.org/10.1016/j.nantod.2025.102707','Tang et al. · Nano Today 62 (2025), 102707')
  const rhImages=link('https://www.nagoya-u.ac.jp/researchinfo/result/upload_images/20250318_imass.pdf#page=2',t('名古屋大学「排気ガスを吸着・分解する金属微粒子表面の動き」2025年3月18日、pp. 2–3、図2・3','Nagoya University · Rh nanoparticles, 18 March 2025, pp. 2–3, Figs. 2–3 (in Japanese)'))
  const gram=link(mcs(95),'USGS 2026 · Gold, p. 91, note 1')
  const zhang=link('https://www.mdpi.com/2075-4701/16/10/1119','Zhang et al. · Metals 16 (2026) 1119, §2, Table 1, Fig. 1')
  const shells=link('https://www.mdpi.com/2075-4701/16/10/1119','Zhang et al. · Metals 16 (2026) 1119, microstructure and discussion')
  const wang=link('https://www.mdpi.com/1996-1944/18/4/736','Wang et al. · Materials 18 (2025) 736, magnetic measurements')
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
        [t('金254 kgの換算額は鉄36,502 tの約3.2倍','Why did 254 kg of gold outweigh 36,502 tonnes of iron in value?'),
         t('鉄は金の約14万倍の重さだが、2025年6月1日の評価単価は1 kg当たり鉄が35円、金が1,562万7,000円。金の単価は鉄の約45万倍で、重さの差を上回る。公表換算額は鉄が12.6億円、金が39.8億円だった。','In kilograms, the recovered iron weighed about 144,000 times as much as the gold. On 1 June 2025, the valuation used ¥35 per kg for iron and ¥15,627,000 per kg for gold. The price ratio of about 446,000 outweighed the mass ratio. Reported values were ¥1.26 billion for iron and ¥3.98 billion for gold.'),
         survey,
         t('ただし表の重量と単価を掛けると鉄が約12.78億円、金が約39.69億円になる。差の原因は資料からは分からず、図には公表額を使った。同じ回収量でも2024年6月の価格なら、総額は93.8億円から89.0億円に下がる。','Multiplying the printed figures gives ¥1.278 billion for iron and ¥3.969 billion for gold. The report does not explain the differences. The chart uses reported values. At June 2024 prices, the total falls from ¥9.38 to ¥8.90 billion for the same quantities.'),
         survey],
        [t('小型家電を1 t処理すると、金は何gか','How much gold was recovered per tonne of appliances?'),
         t('2024年度に認定事業者が処理した小型家電は84,761 t。そのうち金属として再資源化されたのは43,760 tで、処理量の51.6%に当たる。分母には樹脂やガラスなども入る。金254 kgを同じ処理量で割ると、1 t当たり約3.00 gになる。','Certified operators processed 84,761 tonnes of appliances in fiscal 2024 and recovered 43,760 tonnes of metals, or 51.6% of input mass. The input includes plastics and glass. Dividing 254 kg of gold by the same input gives about 3.00 g per tonne.'),
         process+' · '+survey,
         t('3.00 gは多様な機器を合わせた平均だ。プリント基板だけの金品位を知るには、取り分けた基板を量り、その中の金を分析する。金の回収率なら、分母には処理前の機器に含まれた金の総量が要る。','This average covers the annual mix of equipment. To measure the gold grade of circuit boards, weigh and assay the separated boards. To estimate gold recovery, use the gold mass in all incoming devices as the denominator.'),
         t('年間の公表値から計算。254,000 g ÷ 84,761 t','Annual totals. 254,000 g ÷ 84,761 t')+' · '+survey],
        [t('金は選別と製錬のどちらで失われるか','Where can gold be lost?'),
         t('三菱マテリアルの報告によると、同社グループは家電を手作業で解体し、破砕・選別した後、銅系の回収物やプリント基板を銅製錬工程に送り、銅と貴金属を回収している。これは全国集計とは別の事例だ。','In one industrial example, Mitsubishi Materials reports manual dismantling, crushing and sorting, followed by copper smelting of copper-rich fractions and circuit boards to recover copper and precious metals. The national figures above cover many operators.'),
         smelter,
         t('仮に機器中の金の80%を製錬に送り、その90%を回収すると、全体では72%だ。選別を85%に引き上げれば76.5%になる。改善の採算は、増えた金の売却額と追加の解体費や分析費を比べて判断できる。','If sorting sends 80% of the gold to the smelter and the plant recovers 90% of that, overall recovery is 72%. Raising the first yield to 85% gives 76.5%. Compare the extra gold revenue with added labour and assay costs.'),
         t('両工程の歩留まりを仮定した計算例。公表された回収率ではない。','Illustrative yields for two consecutive stages. These are assumed values.')]
      ],
      see:[related('phone',t('スマホの中で元素は何をしているか','Elements in mobile phones')),notes('79-au','Au'),related('byproducts',t('副産物の回収','By-product recovery'))],
      sources:survey+' · '+process+' · '+smelter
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
      lead:t('2025年の推計で、ロジウムの年平均価格がイリジウムを上回った。自動車の排ガス浄化触媒では、この値動きが材料費にどの程度響くのか。米国地質調査所（USGS）が価格を掲載した5金属を比べ、使用量を仮定して試算する。','Rhodium overtook iridium in annual average price between 2024 and 2025. How much would that change add to the cost of a vehicle exhaust catalyst? We compare the five platinum-group metals priced by the US Geological Survey (USGS) and work through a hypothetical loading.'),
      refs:pgm,
      figure:t('白金族5金属の年平均価格','Annual average prices of five platinum-group metals'),
      guide:t('金属を選ぶと5年間の推移が、比較する年を選ぶとその年の価格順位が表示される。','Select a metal to see its five-year price history. Use the slider to rank all five metals in a given year.'),
      caption:t('2021〜2025年の未加工金属の年平均価格（名目米ドル）。2025年は推計。USGSが掲載したEngelhardの価格（原資料はS&amp;P Global Platts Metals Week）を使った。1トロイオンスは約31.1 g。','Annual average prices for unfabricated metals in nominal US dollars, 2021–2025. The final year is an estimate. USGS cites Engelhard quotations from S&amp;P Global Platts Metals Week. One troy ounce is about 31.1 g.'),
      credit:pgm+' · '+prices+' · '+link(mcs(95),'USGS 2026 · p. 91, note 1'),
      sections:[
        [t('ロジウムは値上がりしたのか','Did rhodium get more expensive?'),
         t('2024年の年平均価格は1トロイオンス当たりイリジウムが4,810.40ドル、ロジウムが4,660.44ドル。差は149.96ドルだった。2025年の推計ではイリジウムが約9%下落して4,400ドル、ロジウムは約24%上昇して5,800ドルとなり、差は逆向きに1,400ドルに広がった。','In 2024 iridium averaged $4,810.40 per troy ounce and rhodium $4,660.44. Iridium led by $149.96. For 2025, USGS estimated a 9% drop to $4,400 for iridium and a 24% rise to $5,800 for rhodium. Rhodium now led by $1,400.'),
         pgm+' · '+prices,
         t('ロジウムの折れ線を2021年までさかのぼると、当時は20,254.10ドルだった。2025年はその約29%にとどまる。いつ仕入れた材料と比べるかで、価格の増減は逆になる。','Select rhodium and go back to 2021. At $20,254.10 then, it cost more than three times the 2025 estimate. Depending on the purchase date, using the one-year change to estimate the cost of replacing an old stock can even get the direction wrong.'),
         pgm],
        [t('触媒1個にロジウムを0.10 g使うとしたら','What would 0.10 g of rhodium cost?'),
         t('1トロイオンスは約31.1035 g。仮に触媒1個にロジウムを0.10 g使うなら、2025年の金属代は5,800÷31.1035×0.10で約18.65ドル。2024年の約14.98ドルに比べて約3.66ドルの増加だ。差額は丸める前の単価から計算した。','One troy ounce is about 31.1035 g. For an assumed 0.10 g of rhodium, the 2025 cost is $5,800 ÷ 31.1035 × 0.10, or $18.65, up from $14.98 in 2024. Using unrounded prices gives an increase of $3.66.'),
         pgm+' · '+gram,
         t('0.10 gは計算例として仮定した使用量だ。担体や加工、他の金属の費用は含まない。原表では純度や取引量の条件がそろっているかは分からず、価格が載っていないオスミウムも順位から外れる。','This is a hypothetical loading, not a measurement of a commercial catalyst. The calculation excludes the support, processing and other metals. The table omits osmium and does not establish identical purity and purchase quantities across metals.'),
         pgm+' · '+prices],
        [t('使用量を減らすとき、何を測るか','What must a lower loading still achieve?'),
         t('唐らはジルコニア（ZrO₂）に担持したロジウム微粒子に一酸化窒素（NO）を流し、電子顕微鏡と質量分析計で表面とガスを同時に調べた。約300℃からNOの消費と窒素の生成が観測され、500℃では表面に酸化物層が現れては消える様子が捉えられた。','Tang and colleagues exposed rhodium on zirconia to nitric oxide (NO). Microscopy and mass spectrometry showed NO consumption and nitrogen formation from about 300 °C. At 500 °C a surface oxide layer repeatedly formed and disappeared.'),
         rhStudy+' · '+rhImages,
         t('この温度はモデル触媒での観察値だ。少量化の効果を調べるなら、ガス組成と流量をそろえ、温度ごとのNO転化率を熱劣化の前後で比べる。同じ浄化性能を保てる条件で初めて、触媒1個当たりの節約額を比較できる。','These temperatures apply to the model catalyst. To test lower loadings, hold gas composition and flow fixed and compare NO conversion against temperature before and after thermal ageing. Compare costs at matched performance.'),
         t('比較実験の提案。モデル触媒の条件は原著参照','Proposed comparison based on the model experiment')+' · '+rhStudy]
      ],
      see:[notes('77-ir','Ir'),related('atlas',t('元素資源の世界地図','Mineral atlas'))],sources:pgm+' · '+prices+' · '+gram+' · '+rhStudy+' · '+rhImages
    },
    magnets:{
      question:t('磁化を反転させるのに必要な磁場が約2.7倍になった。磁石を小さくできるか。','If a magnet withstands 2.7 times the reverse field, can it be made smaller?'),
      lead:t('ネオジム磁石にテルビウム（Tb）を含む合金を拡散させ、さらに熱処理を施すと、固有保磁力が8.95 kOeから24.24 kOeになった。ところが、磁石の小型化を考えるときの目安になる最大エネルギー積は、49.58 MGOeから49.25 MGOeへわずかに下がった。Zhangらの実験で二つの指標が違う動きをした理由を、減磁曲線から読み解こう。','Diffusing a terbium-bearing alloy into a neodymium magnet and then annealing it raised intrinsic coercivity from 8.95 to 24.24 kOe. The maximum energy product, often used to compare magnet sizes, edged down from 49.58 to 49.25 MGOe. Where do those numbers come from on a demagnetisation curve?'),
      refs:zhang,
      figure:t('粒界拡散と追加焼鈍で変わる三つの磁気特性','Three magnetic properties after diffusion and annealing'),
      guide:t('固有保磁力、残留磁束密度、最大エネルギー積を切り替えよう。上段は処理前から追加焼鈍後までの変化率、棒の下は直前の工程からの変化率を示す。','Switch between coercivity, remanence and energy product. The top figure compares the last stage with the original magnet. Below the bars, percentages compare successive stages.'),
      caption:t('室温で測定。GBDPは粒界拡散後、GBDPAは追加焼鈍後。各条件で試料3個を用い、各試料を3回測った中央値を採用した。単位と±の値は原表に従い、±を信頼区間と仮定していない。','Room-temperature values. GBDP follows diffusion and GBDPA includes a further anneal. Three specimens per condition, with the median of three readings per specimen. Units and ± values follow Table 1. No confidence level is assumed.'),
      credit:zhang,
      sections:[
        [t('逆磁場を強くしながら、どこを読むか','Three readings on a reverse-field sweep'),
         t('一度磁化した磁石で、内部の磁場 H をゼロに戻したときに残る磁束密度 B が残留磁束密度 Bᵣ だ。そこから磁化とは逆向きに磁場を強くし、磁気分極 J がゼロになったときの磁場の大きさを固有保磁力 HcJ と呼ぶ。B がゼロになる点と区別したい。','Magnetise a specimen and bring the internal field H back to zero. The flux density B that remains is remanence, Bᵣ. Now increase the field in the reverse direction until the magnetic polarisation J vanishes. The magnitude of that field is intrinsic coercivity HcJ. The point where B vanishes is a different intercept.'),
         zhang,
         t('H が負で B が正の領域では、曲線上の一点から両軸へ垂線を下ろすと、面積が |BH| の長方形ができる。その最大値が最大エネルギー積だ。HcJ が大きくなっても、この長方形が最も大きくなる付近で B が増えなければ、エネルギー積はほとんど変わらない。','In the second quadrant H is negative and B is positive. Drop perpendiculars from any point on the B–H curve to the axes. The rectangle has area |BH|. The largest such area is the maximum energy product. Moving the zero of J farther out need hardly change the largest rectangle if the B–H curve around it stays put.'),
         zhang],
        [t('900℃の拡散と500℃の焼鈍を分ける','Separating diffusion at 900 °C from annealing at 500 °C'),
         t('ZhangらはNd–Fe–B焼結磁石の両端面にPr、Tb、Co、Al、Gaを含む合金の薄帯を置いた。薄帯の合計質量は元の磁石の2.8%。真空炉で900℃に10時間保ち、炉内で冷却した段階で、固有保磁力はすでに23.20 kOeに達していた。','Zhang and colleagues placed alloy ribbons containing Pr, Tb, Co, Al and Ga on opposite faces of a sintered Nd–Fe–B magnet. The ribbons together weighed 2.8% of the original magnet mass. After ten hours at 900 °C in a vacuum furnace and cooling in the furnace, intrinsic coercivity had already reached 23.20 kOe.'),
         zhang,
         t('続く500℃、2時間の焼鈍による上積みは1.04 kOe。拡散直後を基準にすると4.48%の増加だ。同じ工程で残留磁束密度は14.29から14.21 kGsへ、最大エネルギー積は49.94から49.25 MGOeへと低下した。どの工程で何を得たかは、処理前と最終値だけでは分からない。','The additional two hours at 500 °C added 1.04 kOe, or 4.48% relative to the diffused state. Over that step remanence fell from 14.29 to 14.21 kGs and maximum energy product from 49.94 to 49.25 MGOe. Comparing only the initial and final values would hide the small peak in energy product after diffusion.'),
         zhang],
        [t('表面と内部で粒界の組成が違う','The microstructure changes with depth'),
         t('拡散面の近くでは、結晶粒の外周にTbが濃縮した層が見つかった。一方、Tbの濃縮が弱い内部には、Ndに富む領域と相対的にFeの多い領域が粒と粒の間に共存していた。磁石全体の保磁力の変化を、表面で見た一種類の組織だけに結び付けるのは難しい。','Near the diffusion surface, microscopy revealed Tb-rich shells around grains. Deeper inside, where less Tb accumulated, the grain boundaries contained both Nd-rich and comparatively Fe-rich regions. A surface image alone therefore cannot establish which local change accounts for the gain across the magnet.'),
         shells,
         t('モーター用の磁石を選ぶなら、実際に温度が上がったときの減磁も確かめたい。WangらはTbを含む拡散源を変え、20、90、140℃で磁気特性を調べた。今回の磁石でも各温度で減磁曲線を取り、運転中に受ける逆磁場で磁束密度がどれだけ残るかを比較するのが次の検証になる。','Temperature is another variable in a motor. Wang and colleagues varied the Tb-bearing diffusion source and measured magnetic properties at 20, 90 and 140 °C. A follow-up for the magnets in this chart could repeat those temperature steps and compare the flux density retained at the reverse field expected in operation.'),
         wang]
      ],
      see:[notes('65-tb','Tb'),app('ai','magnets','Data &amp; AI · '+t('永久磁石','Permanent magnets')),link('https://review.bussei.jp/topic/2604/2026-04_GB-exchange-soft-magnet','Review · '+t('軟磁性材料の粒界','Grain boundaries in soft magnets (in Japanese)'))],sources:zhang+' · '+wang
    }
  }
}
