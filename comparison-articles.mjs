export function comparisons(en,t,link,notes,app){
  const refs=(...a)=>a.join(' · ')
  const doi=(id,title)=>link('https://doi.org/'+id,title)
  const story=(id,ja,eng)=>link((en?'/en/':'/')+id+'/',t(ja,eng))
  const dated=(url,ja,eng)=>link(url,t(ja,eng+' (in Japanese)'))
  const cc=link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')
  const cu=notes('29-cu',t('銅','Copper'))
  const magnets=story('magnets','ネオジム磁石の粒界拡散','Grain boundary diffusion in Nd–Fe–B')
  const ev=story('ev-minerals','電気自動車に必要な鉱物','Minerals in electric cars')
  const wire=story('wire','銅線とアルミ線','Copper and aluminium wire')
  const fy8=dated('https://www.meti.go.jp/main/zeisei/zeisei_fy2026/zeisei_r/chihouzei.pdf#page=60','経産省「令和8年度税制改正要望」地方税、PDF p. 60、政策目標の達成状況','METI · FY2026 local tax requests, PDF p. 60')
  const fy7=dated('https://www.meti.go.jp/main/zeisei/zeisei_fy2025/zeisei_k/chihozei.pdf#page=31','経産省「令和7年度税制改正要望」地方税、PDF p. 31、政策目標の達成状況','METI · FY2025 local tax requests, PDF p. 31')
  const evaluation=dated('https://www.meti.go.jp/policy/policy_management/seisaku_hyoka/2025/tax/04-kaigaitoshi2.pdf#page=8','経産省「租税特別措置等に係る政策評価」2025年、海外投資、PDF p. 8','METI · Tax policy evaluation (2025), overseas investment, PDF p. 8')
  const discontinuity=dated('https://www.meti.go.jp/main/zeisei/zeisei_fy2025/zeisei_k/kokuzei.pdf#page=63','経産省「令和7年度税制改正要望」国税、PDF p. 63、注2','METI · FY2025 national tax requests, PDF p. 63, note 2')
  const panel=dated('https://www.meti.go.jp/shingikai/sankoshin/seizo_sangyo/mining/pdf/001_03_00.pdf#page=19','経産省「ベースメタルの自給率目標の推移と評価」2024年10月28日、鉱業小委員会資料3、p. 19','METI · Base metal targets, mining committee paper 3, 28 October 2024, p. 19')
  const white=dated('https://www.enecho.meti.go.jp/about/whitepaper/2025/pdf/2_1.pdf#page=3','資源エネルギー庁「エネルギー白書2025」第3部第1章第1節','ANRE · Energy White Paper 2025, Part 3, Ch. 1, §1')
  const refining=link('https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=5','International Copper Association · Life Cycle Assessment Summary Report, Global 2026, p. 5')
  const heat=link('https://www.mdpi.com/2079-4991/16/11/693','Qu et al. · Nanomaterials 16 (2026) 693, Table 1')
  const ablate=link('https://www.mdpi.com/2075-4701/15/8/925','Zheng et al. · Metals 15 (2025) 925, §2, Table 1')
  const oxides=link('https://www.mdpi.com/2075-4701/15/8/925','Zheng et al. · Metals 15 (2025) 925, §§3–4')
  const iea=link('https://www.iea.org/data-and-statistics/charts/minerals-used-in-electric-cars-compared-to-conventional-cars','IEA (2021) · Minerals used in electric cars compared to conventional cars, Paris, 5 May')
  const summary=link('https://www.iea.org/reports/the-role-of-critical-minerals-in-clean-energy-transitions/executive-summary','IEA · The Role of Critical Minerals in Clean Energy Transitions (2021), executive summary')
  const pencea=link('https://www.globeco.ro/wp-content/uploads/vol/split/vol_11_no_1/geo_2023_vol11_no1_art_007.pdf#page=5','Pencea · Global Economic Observer 11 (2023), Table 4, p. 65')
  const mca=link('https://minerals.org.au/wp-content/uploads/2023/10/Future-Critical_Meeting-the-minerals-investment-challenge_2023.pdf#page=31','Minerals Council of Australia · Future Critical (2023), Fig. 20, p. 31')
  const outlook=link('https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries','IEA · Global EV Outlook 2026, Electric vehicle batteries')
  const motor=link('https://www.iea.org/files/0b32e014-f1c6-43f6-9c9f-ee9bfc8c2e65/Whatnextfortheglobalcarindustry.pdf#page=132','IEA · What Next for the Global Car Industry?, p. 132')
  const wiring=link('https://www.energy.gov/sites/default/files/2023-07/doe-critical-material-assessment_07312023.pdf#page=41','US DOE · Critical Materials Assessment (2023), §2.1.3.1')
  const chemistry=link('https://www.iea.org/files/ffd2a83b-8c30-4e9d-980a-52b6d9a86fdc/TheRoleofCriticalMineralsinCleanEnergyTransitions.pdf#page=91','IEA · The Role of Critical Minerals in Clean Energy Transitions (2021), pp. 90–91')
  const nv=link('https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/','NVIDIA · 800 VDC Architecture (20 May 2025), Copper overload')
  const system=link('https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories/','NVIDIA · Building the 800 VDC Ecosystem, power conversion stages')
  const ti=link('https://www.ti.com/lit/ta/ssztd83b/ssztd83b.pdf#page=1','Morroni · Texas Instruments SSZTD83B, p. 1')
  const circuit=link('https://openstax.org/books/physics/pages/19-key-equations','OpenStax · Physics, Ch. 19, Key Equations')
  const review=doi('10.3390/electronics15235508','Zhang &amp; Feng · Electronics 15 (2026) 5508, §§2.1–2.3')
  const sagawa=doi('10.1063/1.333572','Sagawa et al. · J. Appl. Phys. 55 (1984) 2083–2087, abstract')
  const kaneko=link('https://www.jstage.jst.go.jp/article/jjspm1947/47/2/47_2_139/_pdf#page=5','Kaneko et al. · J. Jpn. Soc. Powder Powder Metall. 47 (2000), Fig. 12')
  const rodewald=doi('10.1109/TMAG.2002.803075','Rodewald et al. · IEEE Trans. Magn. 38 (2002) 2955–2957, abstract')
  const kuni=link('https://www.jstage.jst.go.jp/article/jjspm1947/51/9/51_9_698/_pdf#page=4','Kuniyoshi et al. · J. Jpn. Soc. Powder Powder Metall. 51 (2004), §4, Fig. 7')
  const fundamentals=dated('https://www.magnetics.jp/wp-content/uploads/PermanentMagnets_1.pdf#page=8','日本磁気学会「永久磁石と応用」第1回、図1-13','Magnetics Society of Japan · Permanent magnets, Part 1, Fig. 1-13')
  return {
    'self-sufficiency':{
      description:t('日本のベースメタル自給率に輸入した鉱石が入る理由を、銅精鉱の品位と鉱山権益から解説。4鉱種の公表値を資料の版ごとに比較する。','Why do imported ores count in Japan’s base metal self-sufficiency ratio? Follow a copper concentrate example and compare official figures across editions.'),
      question:t('海外の鉱山から輸入した鉱石も、自給率に含まれる？','How can imported ore count towards self-sufficiency?'),
      lead:t('2023年度の日本のベースメタル自給率は34.2%。経済産業省の令和8年度税制改正要望に載る、銅・鉛・亜鉛・スズをまとめた値だ。国内スクラップから再生した地金のほか、日本企業が権益を持つ海外鉱山から輸入した鉱石に由来する地金も、権益に応じて分子に入る。','Japan’s base metal self-sufficiency ratio was 34.2% in fiscal 2023 according to the Ministry of Economy, Trade and Industry (METI) in its FY2026 tax requests. The figure covers copper, lead, zinc and tin. It counts metal from domestic scrap and a share of metal obtained from imported ore from mines in which Japanese firms own stakes.'),
      refs:refs(fy8,panel,evaluation),
      figure:t('資料の版を変えて年度別の自給率を見る','Compare fiscal years across two editions'),
      guide:t('2022年度の値に注目して資料を切り替えよう。表の列は要望資料の版、行は集計対象の年度を表す。','Switch editions and compare the figures for FY2022. Columns identify the tax request and rows the fiscal year measured.'),
      caption:t('経産省の地方税制改正要望に収録された各5年分を別々に表示。破線は資料に掲げた2030年までの目標（80%以上）の下限。グラフの線は同じ版の公表値を結ぶ。','Each request lists five fiscal years. The dashed line marks the lower bound of the stated target of at least 80% by 2030. Lines connect values within one edition only.'),
      credit:refs(fy8,fy7,white),
      sections:[
        [t('残りの65.8%が輸入分なのか','Is the other 65.8% imported?'),
         t('海外から同じ量の精鉱を買い続けても、その鉱山の権益を新たに取得すれば、自給率に算入できる量は変わり得る。輸入と自給には重なりがある。したがって100%から34.2%を引いても、輸入依存度は求められない。','A company can keep importing the same concentrate and acquire an interest in its source mine. This changes how much may qualify, even if shipments stay constant. Since imports and self-supply overlap, subtracting 34.2% from 100% cannot give import dependence.'),
         refs(fy8,panel),
         t('経産省の鉱業小委員会資料では、海外鉱山の権益分や国内の市中スクラップは算入する一方、海外から輸入したリサイクル原料は除いている。銅を何t回収できるかという技術的な問いに加えて、どこから、どの契約で原料を得たかが効く。','The mining committee paper includes equity-linked mine supply and domestic scrap, but excludes imported recycling feedstock under the formula it describes. Along with the tonnes of copper a process can recover, the source and ownership of the feed matter.'),
         panel],
        [t('銅精鉱1,000 tから得られる銅のうち権益分は何tか','How much copper does a stake represent?'),
         t('乾燥した銅精鉱1,000 tを輸入し、銅品位を25%、製錬・精製を通した銅の回収率を96%と仮定する。精鉱中の銅は250 t、得られる電気銅に含まれる銅は240 tだ。権益比率を20%として単純に按分すると、そのうち48 tが権益に相当する。','Suppose a smelter imports 1,000 dry tonnes of concentrate grading 25% copper. The feed contains 250 tonnes of copper. At an assumed 96% recovery across smelting and refining, the cathodes contain 240 tonnes. Allocating 20% of this output to a hypothetical equity stake gives 48 tonnes of copper.'),
         t('品位の範囲はICAを参照。量・品位・歩留まり・持分を仮定した試算','Illustrative mass, grade, yield and equity share. See ICA for typical grades')+' · '+refs(refining,panel),
         t('精鉱の重量に20%を掛けた200 tとは単位の中身が違う。この例は銅だけの計算で、国の自給率の再現でもない。小委員会資料によると、4鉱種の自給率は価格ベースで加重平均するため、鉱種をまたいで地金の重量を単純に足す方法では一致しない。','Multiplying the shipment by 20% gives 200 tonnes of concentrate, a different quantity. The equity share is held fixed throughout this example, which covers copper alone. The committee combines the four ratios using price-based weights. Simply pooling the four metal tonnages cannot reproduce that procedure.'),
         panel],
        [t('同じ2022年度に37.7%と37.0%がある','Two different estimates for FY2022'),
         t('令和7年度の要望資料と『エネルギー白書2025』は37.7%、令和8年度の要望資料と2025年の政策評価は37.0%を掲げる。差の0.7ポイントは同じ年度の値を比べたもので、1年間の減少幅ではない。','The FY2025 request and Energy White Paper 2025 report 37.7%. The FY2026 request and the 2025 policy evaluation give 37.0%. The 0.7 percentage point difference is between publications covering the same fiscal year.'),
         refs(fy7,white,fy8,evaluation),
         t('さらに令和8年度の要望資料では分母を「金属需要」、小委員会資料の算式では「国内の地金生産量」と記している。公表された内訳では同じ入力値で両方を再計算できず、分母の違いで0.7ポイントの差が生じたかは判断できない。図では版をまたいで数値を結んでいない。','The FY2026 request names metal demand as the denominator. The committee formula uses domestic production of refined metal. Without matching inputs we cannot recompute both ratios or attribute the discrepancy to the denominators. The chart therefore keeps the editions separate.'),
         refs(fy8,panel)],
        [t('調達の変化と統計の変更をどう分けるか','Separating supply changes from changes in measurement'),
         t('令和8年度の要望資料では2019年度の52.1%から2023年度の34.2%へ17.9ポイント低下した。一方、経産省は算出に用いた統計が2020年度で終了し、一部を代替データに切り替えた影響にも言及している。','Within the FY2026 series the ratio fell 17.9 percentage points, from 52.1% in FY2019 to 34.2% in FY2023. METI also notes a change to substitute inputs after a statistical series ended in FY2020.'),
         refs(fy8,discontinuity),
         t('調達の実態を確かめるには、権益相当分と国内再生分を鉱種ごとに分け、分母の定義と価格の重みを固定して集計する。新旧の統計を同じ年度に適用できれば、データの切り替えによる差も見積もれる。','A useful check would separate equity and recycling inputs by metal, hold weights and definitions constant, and calculate both methods for an overlapping year. This would isolate the effect of substituting data sources.'),
         t('再集計の提案。統計変更に関する注記','Proposed sensitivity check based on METI’s note')+' · '+discontinuity]
      ],
      see:[story('atlas','元素資源の世界地図','World map of mineral resources'),story('urban','都市鉱山の金属','Urban mining'),cu],
      sources:refs(fy8,fy7,panel,evaluation,white,discontinuity,refining)
    },
    melting:{
      description:t('炭化ハフニウムなど4種の融点と、タングステン複合材の2,800℃での貫通時間を比較。酸化層と気孔に注目し、融点から使用温度を決められない理由を解説する。','Compare melting points for four carbides with burn-through times for W–HfC at 2,800 °C. Explore the roles of oxides, porosity and specimen thickness.'),
      question:t('融点が約3,900℃の炭化ハフニウムを増やすと、熱に耐える時間は延びるか。','Will adding more hafnium carbide, which melts near 3,900 °C, extend time to failure?'),
      lead:t('タングステン（W）に炭化ハフニウム（HfC）を加えた板を2,800℃で加熱した。HfCが質量の10%を占める板は、貫通するまで302秒もった。同じ試験でHfCを20%に増やすと、貫通までの時間は224秒に短くなった。融点が約3,900℃の成分を増やしても、板が長持ちしなかったのはなぜだろう。','A tungsten plate containing 10% hafnium carbide (HfC) by mass lasted 302 seconds in a burn-through test at 2,800 °C. A plate with 20% HfC lasted only 224 seconds. Why did adding more of a constituent that melts near 3,900 °C fail to extend the life of the plate?'),
      refs:refs(heat,ablate),
      figure:t('炭化物の融点と複合材の貫通時間','Carbide melting points and composite burn-through times'),
      guide:t('上の図で炭化物を選び、融点を℃とKで切り替えよう。下の表は別の試験で、Wに加えたHfCの質量割合を変えた。厚さを貫通時間で割った値を論文の報告値と比べられる。','Select a carbide and toggle °C and K. The separate table varies the mass fraction of HfC in tungsten. Compare published rates with thickness divided by burn-through time.'),
      caption:t('上図は総説の代表値。換算は K = ℃ + 273.15 とし整数に丸めた。下表はZhengらの表1。再計算には公表桁の厚さと時間を使った。各炭化物の融点と複合材の試験温度を区別したい。','Survey values rounded to whole degrees after conversion using K = °C + 273.15. Rates are recalculated from the displayed thicknesses and times in Zheng et al., Table 1. Only the composites underwent the ablation test.'),
      credit:refs(heat,ablate),
      sections:[
        [t('融点と部品が機能を失う温度','Melting and loss of function'),
         t('Quらが2026年の総説にまとめた融点は、HfCが3,900℃、炭化タンタル（TaC）が3,800℃、炭化ジルコニウム（ZrC）が3,530℃、炭化チタン（TiC）が3,067℃だ。複数の文献を集めた代表値で、同じ装置で一斉に測った結果ではない。HfCとTaCの差を100℃ちょうどの精度で保証する表でもない。','A 2026 review by Qu and colleagues lists HfC at 3,900 °C, tantalum carbide at 3,800 °C, zirconium carbide at 3,530 °C and titanium carbide at 3,067 °C. These are representative values from several sources. The 100 °C gap between HfC and TaC has no assigned uncertainty from a common measurement campaign.'),
         heat,
         t('融点は、所定の圧力や組成で固体と液体が共存できる温度の目安になる。これに対し、高温の流れにさらした板では、表面の化学反応や生成物の脱落によっても厚さが減る。こうした損耗をアブレーションと呼ぶ。板の裏側まで穴が開けば、周囲に固体が残っていても遮熱板の役割は果たせない。','Melting describes coexistence of solid and liquid at specified pressure and composition. In a hot gas stream, surface reactions and removal of reaction products can also consume a plate. Such loss of material is called ablation. A thermal shield can be perforated while much of it is still solid.'),
         refs(heat,ablate)],
        [t('厚さの違いを補って比べる','Accounting for different thicknesses'),
         t('ZhengらはWにHfCを5、10、15、20質量%加え、加熱中心の温度を放射温度計で測った。設定は2,800℃、報告された変動幅は±25℃だ。論文の抄録には酸素・アセチレン炎、実験方法にはアルゴンと水素のプラズマ噴流と記載されている。雰囲気を再現するには、この食い違いを著者に確認する必要がある。','Zheng and colleagues tested 5, 10, 15 and 20 wt% HfC, monitoring the heated centre by infrared thermometry at 2,800 °C with fluctuations of ±25 °C. The abstract specifies an oxyacetylene flame but the methods describe an argon–hydrogen plasma jet. Reproducing the atmosphere requires clarification from the authors.'),
         ablate,
         t('10%材は厚さ5.3 mm、20%材は5.2 mmだ。厚さを貫通時間で割ると、それぞれ毎秒0.0175 mmと0.0232 mm。厚さの差を考慮しても、20%材の平均損耗速度は約32%大きい。この比は表の丸め前の割り算から求めた。試験中のどの瞬間も一定の速さで削れたことまでは意味しない。15%材では、表の厚さと時間から求めた0.0212 mm/sと報告値の0.0211 mm/sに末尾1桁の差がある。','Divide 5.3 mm by 302 s for the 10% plate and 5.2 mm by 224 s for the 20% plate. The rates are 0.0175 and 0.0232 mm/s. Using the unrounded quotients, the second plate lost thickness about 32% faster. These averages over the full test cannot resolve changes in rate as the surface evolved. For the 15% plate, 5.1 mm divided by 241 s rounds to 0.0212 mm/s. The published rate is 0.0211 mm/s. The displayed precision does not justify correcting either column to force agreement.'),
         ablate],
        [t('表面で生じた酸化物を追う','What formed on the surface?'),
         t('著者らは10%材で、酸化物HfW₂O₈の緻密な層にHfO₂の粒子が分散していることに注目した。HfCをさらに増やした試料では酸化物が層状に分かれる。二つの酸化物は温度が変わったときの伸び縮みが違うため、その境界に微小な亀裂が生じやすくなると著者らは解釈した。','The authors highlight a dense HfW₂O₈ layer with dispersed HfO₂ particles at 10% HfC. At higher additions the oxides separated into layers. The team proposes that mismatch in thermal expansion promotes microcracking where the two oxides meet.'),
         oxides,
         t('もう一つの違いは焼結後の密度だ。理論密度に対する割合は10%材で99.9%、20%材で97.1%だった。添加量だけの効果を調べるには、相対密度と厚さをそろえ、途中で加熱を止めた試料の断面で亀裂と気孔を数えたい。今回の結果が示すのは、実験した4条件のうち10%材の損耗が最も遅かったことだ。','Relative density also differed, at 99.9% for the 10% plate and 97.1% for the 20% plate. A follow-up could match thickness and density and count pores and cracks in cross-sections after interrupted exposures. The 10% plate had the slowest loss among the four tested conditions.'),
         refs(ablate,oxides)]
      ],
      see:[story('hardness','ダイヤモンドの硬さ','Diamond hardness'),story('thermal','低温の熱伝導率','Low-temperature thermal conductivity'),app('ai','equilibrium','Data &amp; AI · '+t('有限温度の相平衡','Finite-temperature phase equilibria'))],
      sources:refs(heat,ablate)
    },
    'ev-minerals':{
      description:t('EVはエンジン車の約6倍の鉱物を使うというIEAの比較を再計算。黒鉛・銅など8品目の内訳と、電池の種類によって変わる条件を図解します。','Recalculate the IEA comparison of mineral inputs for an electric car and a conventional car. Change the list of minerals and examine the battery assumptions.'),
      question:t('車1台の材料を比べるとき、鉄鋼やアルミは入っている？','Does the sixfold comparison include the steel and aluminium in the car?'),
      lead:t('国際エネルギー機関（IEA）が2021年に示した比較で、8品目の掲載値を合計すると電気自動車（EV）が206.7 kg、エンジン車が33.6 kg。比は6.15倍です。集計には電池もモーターも含まれますが、鉄鋼とアルミニウムは対象外です。車両全体の重さを比べた数字ではありません。','Adding the eight listed mineral inputs in the International Energy Agency’s 2021 comparison gives 206.7 kg for an electric car and 33.6 kg for a conventional car, a ratio of 6.15. The comparison covers the battery and motor but excludes steel and aluminium. It tells us little about the ratio of total vehicle weights.'),
      refs:refs(iea,pencea,summary),
      figure:t('数える品目を変えて1台分の使用量を比べる','Change the list of minerals per car'),
      guide:t('黒鉛を外すと、倍率はどこまで下がるでしょうか。さらに、両方の車で数値が示される銅・マンガン・亜鉛だけに絞れます。','Try removing graphite. Then keep only copper, manganese and zinc, the three inputs with quantities listed for both cars.'),
      caption:t('IEAの75 kWh・NMC622正極・黒鉛負極の比較例。表は車1台あたりのkgで、棒の長さは全条件で66.3 kgを最大とします。希土類は複数元素の合計です。用途の例には永久磁石式モーターを想定しました。','IEA example with a 75 kWh battery, NMC622 cathode and graphite anode. ICE denotes the internal combustion engine car. Bars share a 66.3 kg scale. Rare earths are grouped. The sketch illustrates a permanent magnet motor.'),
      credit:refs(iea,cc+' · '+t('掲載値を再集計し独自に作図','Recalculated and redrawn'),pencea,motor,wiring),
      sections:[
        [t('黒鉛を外すと6.15倍から4.18倍へ','Removing graphite brings the ratio down to 4.18'),
        t('電池の負極に使う黒鉛は、比較例のEVで66.3 kg。8品目の合計の約32%です。集計から黒鉛の行を外すと、EV側は140.4 kgになり、比は4.18倍に下がります。同じ2台でも、何を数えるかで答えが変わります。','The electric car uses 66.3 kg of graphite, the material used for its battery anode. That is about 32% of the eight-input total. Omitting that row leaves 140.4 kg on the EV side, bringing the ratio down to 4.18 for the same pair of cars.'),refs(iea,pencea),
        t('両車で値が示された3品目なら77.8 kgと33.6 kgで2.32倍です。この操作は集計範囲の影響を確かめるためのものです。黒鉛を使わない電池に設計変更した場合の試算ではありません。','For the three shared entries, the comparison becomes 77.8 versus 33.6 kg, or 2.32 times as much. This calculation isolates the effect of the accounting boundary. A redesigned battery without graphite would require a new material inventory.'),refs(pencea,mca)],
        [t('銅はどこにあり、希土類は何をするか','Where do copper and rare earths go?'),
        t('銅の掲載値はEVが53.2 kg、エンジン車が22.3 kgで、差は30.9 kgです。銅は配線のほか、駆動用モーターの巻線などにも使われます。車両全体の比較表だけでは、差のうち何kgがモーターによるものかは分かりません。','The copper entries are 53.2 kg for the EV and 22.3 kg for the conventional car, a difference of 30.9 kg. Copper goes into wiring and traction motor windings, among other uses. This table cannot allocate the difference to individual components.'),refs(pencea,motor,wiring),
        t('永久磁石同期モーターでは、回転子の磁石が磁界をつくります。ネオジム磁石を使う設計なら、ここが希土類の用途の一つです。誘導モーターなど別方式もあるため、表の0.5 kgをすべてのEVに当てはめることはできません。','In a permanent magnet synchronous motor, magnets supply the rotor field. A neodymium magnet is one possible use of rare earths. Alternatives include induction motors, so the 0.5 kg entry cannot be applied to every EV.'),refs(motor,pencea)],
        [t('2025年に売れたEVには何が載っていたか','How representative is that battery today?'),
        t('IEAの2026年版によると、2025年に世界の新規登録EVに搭載された電池は、容量ベースでリン酸鉄リチウム系（LFP）が55%を超えました。この集計にはマンガンを含むLMFPも入り、二輪・三輪車は除かれます。','The IEA’s 2026 outlook puts lithium iron phosphate (LFP) above 55% of battery capacity in newly registered EVs worldwide in 2025. The category includes lithium manganese iron phosphate (LMFP). Two- and three-wheelers are excluded.'),outlook,
        t('車種をそろえて正極の違いを調べるなら、電池容量、負極、駆動方式を固定し、電極以外の部材も含む部品表を比べます。正極活物質の組成比だけから、車1台の鉱物使用量を換算することはできません。','To isolate cathode chemistry, compare bills of materials for the same vehicle class, battery capacity, anode and motor type, including components outside the electrodes. A cathode formula alone cannot predict the car’s mineral inventory.'),refs(iea,chemistry)]
      ],
      see:[story('batteries','電池の正極材料を組成から比べる','Comparing cathode compositions'),story('energy-product','ネオジム磁石の進化','Progress in neodymium magnets'),cu],
      sources:refs(iea,summary,pencea,mca,motor,wiring,chemistry,outlook)
    },
    'rack-power':{
      description:t('AIデータセンターの直流54 Vと800 Vで、銅の母線に流れる電流と発熱を比較。1 MWラックを例に、電圧と電力損失の関係を調べます。','Compare 54 V and 800 V DC for a 1 MW AI rack. Vary load and copper busbar resistance to examine current, heat and the limits of the comparison.'),
      question:t('1 MWを送るとき、銅の配線で発生する熱はどれだけ減る？','For a 1 MW load, how much less heat would the same copper path produce?'),
      lead:t('1 MWの電力を直流で受け取るには、54 Vなら約18,500 A、800 Vなら1,250 Aが必要です。電流は約15分の1。同じ抵抗の配線なら、発熱は電流の二乗に比例するため約220分の1になります。この差は配線だけに限った計算です。','Delivering 1 MW of DC power requires about 18,500 A at 54 V or 1,250 A at 800 V. That is roughly a fifteenfold drop in current. For the same wiring resistance, heat scales with current squared, so the wiring dissipates about one part in 220 of the original heat.'),
      refs:refs(review,circuit),
      figure:t('同じ電力を銅の母線で送るときの発熱','Heat in a copper busbar at equal load power'),
      guide:t('まず負荷電力を1,000 kWから500 kWへ半分にし、発熱が何分の一になるか見てください。図の各部を選ぶと、材料の役割と計算の対象が分かります。','Halve the load from 1,000 to 500 kW and check how the heat changes. Select a rack component to see the materials involved and what the model covers.'),
      caption:t('負荷端の電圧を54 Vと800 Vに固定。直流定常状態で、電源から負荷までの往復抵抗を同じとした計算です。抵抗は仮定値。損失率の分母は負荷電力です。図は機能別の模式図で、実機の配線順序や寸法は表しません。','Steady DC at 54 or 800 V at the load. The two paths have the same assumed loop resistance. The loss percentage uses load power as the denominator. The illustration groups functions without prescribing physical layout or circuit order.'),
      credit:refs(review,circuit,nv,system,ti),
      sections:[
        [t('銅の板が電力を運ぶ','Why use a copper bar?'),
        t('電力を何枚もの演算基板に分配する太い導体を母線（バスバー）と呼びます。NVIDIAは従来の54 V方式を1 MW級のラックに拡張すると、銅製母線だけで最大200 kgが必要になると試算しました。これは仮想の構成に対するメーカーの見積もりです。','A busbar is a substantial conductor that distributes power to multiple compute trays. NVIDIA estimated that extending its 54 V approach to a 1 MW rack could require up to 200 kg of copper busbars. This is a manufacturer’s estimate for a projected configuration.'),nv,
        t('電力 P と電圧 V が決まると電流は I = P/V。母線の往復抵抗を仮に10 µΩとすると、1 MW時の発熱 I²R は54 Vで約3,429 W、800 Vで約15.6 Wです。負荷電力を半分にすると、どちらの発熱も4分の1になります。','The current is I = P/V for load power P and voltage V. With an assumed loop resistance of 10 µΩ, heating I²R at 1 MW is about 3,429 W at 54 V and 15.6 W at 800 V. Halving the load cuts heating to one quarter at either voltage.'),circuit],
        [t('800 Vはどこまで届くのか','Where does the 800 V go?'),
        t('NVIDIAが紹介する従来構成では、ラック内の電源が交流を直流54 Vに変換し、基板側でさらに降圧します。提案された800 V方式では、高い電圧で演算素子の近くまで電力を運び、そこで必要な電圧に変換します。','In the conventional layout described by NVIDIA, rack supplies convert AC to 54 V DC and the boards step the voltage down further. The proposed 800 V architecture takes high-voltage distribution closer to the processors before conversion to lower voltages.'),system,
        t('配電方式が変わると、電圧を変換する半導体の選択も課題になります。Texas Instrumentsは窒化ガリウム（GaN）を例に挙げています。母線の抵抗損失に加え、変換器での損失や、絶縁に必要な空間も設計に影響します。','The change also affects the choice of semiconductor switches. Texas Instruments identifies gallium nitride (GaN) as one candidate. Converter losses and space for insulation matter alongside the resistive losses in copper.'),refs(ti,review)],
        [t('銅の量も220分の1にできるか','Could copper mass fall by the same factor?'),
        t('上の比較は配線抵抗を固定しています。銅の断面積を小さくすると、長さと温度が同じなら抵抗は増えます。軽量化すると、計算上の発熱低減分の一部を使うことになります。発熱比をそのまま銅の削減率にはできません。','The comparison holds resistance constant. Reducing the cross-section of a copper bar at fixed length and temperature raises resistance. A lighter design would spend some of the thermal advantage, so the heat ratio does not predict copper savings.'),refs(circuit,review),
        t('設備全体の省電力効果を調べるなら、同じ計算処理を同じ時間で実行し、受電点、変換器の前後、演算基板で各々の電力を測ります。冷却系の消費電力も別に記録すれば、低減した損失がどの区間に由来するかを切り分けられます。','To test facility-wide savings, run the same workload in the same time and meter power at the facility input, on either side of the converters and at the boards. Meter cooling separately to locate the source of any reduction.'),review]
      ],
      see:[wire,story('high-k','半導体チップの絶縁膜','Gate dielectrics'),app('tools','tools/electromagnetics','Tools · '+t('電磁界シミュレーション','Electromagnetic fields')),cu],
      sources:refs(review,nv,system,ti,circuit)
    },
    'energy-product':{
      description:t('焼結ネオジム磁石の最大エネルギー積はなぜ大きくなったのか。1984〜2004年の原著4報と、減磁曲線に描く長方形で読み解きます。','Trace four reports on sintered Nd–Fe–B magnets from 1984 to 2004 and explore the rectangle that defines maximum energy product.'),
      question:t('残留磁束密度の伸びは約25%。最大エネルギー積が約59%も伸びたのはなぜ？','How did a 25% increase in remanence accompany a 59% rise in maximum energy product?'),
      lead:t('焼結ネオジム磁石の最大エネルギー積は、佐川らが1984年に報告した試料で290 kJ/m³、國吉らが2004年に報告した試料で460 kJ/m³でした。二つの値を結ぶ手がかりは、磁石の減磁曲線に描ける長方形の面積です。','Sagawa and colleagues reported a maximum energy product of 290 kJ/m³ for a sintered Nd–Fe–B magnet in 1984. Kuniyoshi and colleagues reported 460 kJ/m³ for a specimen in 2004. A rectangle drawn under a demagnetisation curve helps explain the difference.'),
      refs:refs(sagawa,kuni,fundamentals),
      figure:t('減磁曲線に長方形を描く','Find the largest rectangle under the line'),
      guide:t('論文を選び、動作点を動かしてください。長方形の面積が最大になるのは、磁束密度 B が残留磁束密度 Bᵣ の何%のときでしょうか。','Choose a paper and move the operating point. At what percentage of the remanent flux density Bᵣ does the rectangle reach its largest area?'),
      caption:t('横軸は磁化と逆向きの磁界の大きさ、縦軸は磁束密度です。論文の Bᵣ を使い、磁気分極が一定と仮定した直線を描きました。表の右2列は最大エネルギー積（kJ/m³）の論文値とモデル値。年は論文の発表年です。','The axes give opposing field magnitude and flux density. The line assumes constant magnetic polarisation and uses the reported Bᵣ. The last two columns compare published and model maximum energy products in kJ/m³. Years refer to publication.'),
      credit:refs(sagawa,kaneko,rodewald,kuni,fundamentals),
      sections:[
        [t('磁界を強くすれば面積は増えるか','Does a stronger opposing field help?'),
        t('十分に磁化した後、磁界をゼロに戻したときに残る磁束密度が Bᵣ です。ここでは B が大きくても磁界 H はゼロなので、積もゼロです。逆向きの磁界を強めると長方形の幅 |H| が増え、高さ B は減ります。面積 B|H| の最大値が最大エネルギー積です。','After magnetisation to saturation, Bᵣ is the flux density remaining when the field returns to zero. At that point B is large but H is zero, giving zero product. As the opposing field grows, the rectangle widens while its height falls. Its largest area B|H| defines the maximum energy product.'),fundamentals,
        t('この図では真空の透磁率を μ₀ とし、B = Bᵣ − μ₀|H| と近似しています。よって面積は B(Bᵣ − B)/μ₀。B が Bᵣ の半分のときに最大となり、その値は Bᵣ²/(4μ₀) です。磁石が途中で磁化反転する場合、この直線を最後までたどることはできません。','The model uses B = Bᵣ − μ₀|H|, where μ₀ is the vacuum permeability. The rectangle has area B(Bᵣ − B)/μ₀, which peaks at B = Bᵣ/2. The peak is Bᵣ²/(4μ₀). A magnet that reverses earlier cannot follow this idealised line all the way down.'),fundamentals],
        [t('1984年と2004年の磁石を比べる','Comparing the 1984 and 2004 specimens'),
        t('Bᵣ は1.23 Tから1.533 Tへ約24.6%増えています。二乗の比を取ると (1.533/1.23)² ≈ 1.55。論文の最大エネルギー積の比は460/290 ≈ 1.59で、近いものの一致はしません。','Bᵣ rises from 1.23 to 1.533 T, an increase of about 24.6%. Squaring their ratio gives (1.533/1.23)² ≈ 1.55. The published energy products give 460/290 ≈ 1.59, close to the model ratio but distinct from it.'),refs(sagawa,kuni),
        t('直線モデルでは2004年の試料の最大値は約467.5 kJ/m³。実際の減磁曲線には傾きや曲がり方の違いがあり、Bᵣ だけから正確な最大値を復元することはできません。論文の曲線そのものは國吉らの図7で確認できます。','For the 2004 specimen the model gives about 467.5 kJ/m³. Real demagnetisation curves differ in slope and curvature. The exact peak cannot be recovered from remanence alone. Figure 7 of Kuniyoshi and colleagues shows the measured curve.'),refs(kuni,fundamentals)],
        [t('磁石の中で何をそろえたのか','Aligning the grains'),
        t('焼結磁石には多数の結晶粒があります。各粒の磁化しやすい方向がそろうほど、同じ方向に足し合わされる磁化の成分が増えます。金子らは主相の割合と配向に取り組み、Rodewaldらは向きを交互に変える磁場パルスを調べました。國吉らは不純物の低減と合金組織の制御に加え、磁場に勾配を持たせて配向を改善しました。','In a sintered magnet, better alignment of the grains’ easy axes increases the magnetisation component along a common direction. Kaneko and colleagues studied the main-phase fraction and alignment. Rodewald’s group investigated alternating field pulses. Kuniyoshi’s team combined impurity reduction and microstructure control with a spatially varying alignment field.'),refs(kaneko,rodewald,kuni),
        t('4報は研究試料の例です。市販品の平均的な性能や、毎年の最高記録を示す系列ではありません。配向の効果を切り分けるには、組成・密度・測定温度をそろえ、結晶方位分布と減磁曲線を同じ試料で比較する必要があります。','These four research specimens cannot establish a market average or an annual record series. To isolate the effect of alignment, match composition, density and measurement temperature, then measure grain orientation distributions and demagnetisation curves on the same specimens.'),refs(kaneko,rodewald,kuni)]
      ],
      see:[magnets,ev,notes('60-nd',t('ネオジム','Neodymium')),app('ai','magnets','Data &amp; AI · '+t('永久磁石の候補探索','Permanent magnet screening')),app('tools','tools/micromagnetics','Tools · '+t('マイクロ磁気シミュレーション','Micromagnetics'))],
      sources:refs(sagawa,kaneko,rodewald,kuni,fundamentals)
    }
  }
}
