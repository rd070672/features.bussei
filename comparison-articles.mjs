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
  const panel=dated('https://www.meti.go.jp/shingikai/sankoshin/seizo_sangyo/mining/pdf/001_03_00.pdf#page=19','経産省「ベースメタルの自給率目標の推移と評価」資料3、p. 19','METI · Base metal targets, committee paper 3, p. 19')
  const white=dated('https://www.enecho.meti.go.jp/about/whitepaper/2025/pdf/2_1.pdf#page=3','資源エネルギー庁「エネルギー白書2025」第3部第1章第1節','ANRE · Energy White Paper 2025, Part 3, Ch. 1, §1')
  const heat=doi('10.1038/srep37962','Cedillos-Barraza et al. · Sci. Rep. 6 (2016) 37962, Table 1 &amp; Fig. 4a')
  const heatMethods=link('https://pmc.ncbi.nlm.nih.gov/articles/PMC5131352/','Cedillos-Barraza et al. (2016) · Methods &amp; Fig. 3')
  const oxidation=doi('10.1111/jace.18941','Scott et al. · J. Am. Ceram. Soc. 106 (2023) 3116–3126, abstract')
  const units=link('https://www.nist.gov/pml/owm/si-units-temperature','NIST · SI Units, Temperature')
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
      description:t('日本のベースメタル自給率34.2%とは何を数えた値か。銅・鉛・亜鉛・スズの海外権益とリサイクル、資料による数値の違いを読み解きます。','What goes into Japan’s 34.2% base metal self-sufficiency rate? Compare two editions of the statistics on copper, lead, zinc and tin.'),
      question:t('海外の鉱山から輸入した鉱石も、自給率に含まれる？','How can imported ore count towards self-sufficiency?'),
      lead:t('日本企業が権益を持つ海外鉱山からの輸入鉱石は、その権益に応じた分が自給率に入ります。国内のスクラップから回収した金属なども対象です。経済産業省の令和8年度税制改正要望では、銅・鉛・亜鉛・スズの4鉱種をまとめた自給率は2023年度に34.2%でした。','Imported ore from mines in which Japanese companies hold stakes can contribute to Japan’s self-sufficiency rate in proportion to those stakes. Metal recovered from domestic scrap also counts. In its FY2026 tax requests, Japan’s Ministry of Economy, Trade and Industry (METI) puts the combined rate for copper, lead, zinc and tin at 34.2% in FY2023.'),
      refs:refs(fy8,panel,evaluation),
      figure:t('資料の版を変えて年度別の自給率を見る','Compare fiscal years across two editions'),
      guide:t('2022年度の値に注目して資料を切り替えてください。表の列は資料の版、行は集計対象の年度です。','Switch editions and look at FY2022. Each column identifies the request year, while each row gives the fiscal year measured.'),
      caption:t('経産省の地方税制改正要望に収録された各5年分を別々に表示。破線は2030年までに80%以上という目標の下限です。グラフの線は同じ版の公表値を結んでいます。','Each request lists five years. The dashed line marks the lower bound of the target of at least 80% by 2030. The line through the data connects values within one edition.'),
      credit:refs(fy8,fy7,white),
      sections:[
        [t('34.2%の残りは輸入分なのか','Does the remaining 65.8% represent imports?'),
        t('仮に海外から同じ量の鉱石を買い続けても、その鉱山の権益を新たに取得すれば、指標の対象になる量は変わり得ます。輸入と自給の両方に入る分があるので、100%から34.2%を引いても輸入依存度は求められません。','Suppose a firm keeps buying the same volume of imported ore but acquires an interest in the mine. The amount that qualifies for the indicator may change. Some supply counts both as imports and as self-supply, so subtracting 34.2% from 100% cannot give import dependence.'),refs(fy8,panel),
        t('4鉱種をまとめるときも注意が必要です。経産省の審議会資料では、各鉱種の自給率を価格ベースで加重平均しています。銅だけの自給率や、4鉱種のトン数を足したときの比率とは区別する必要があります。','METI’s committee paper describes a price-weighted average of four metal-specific rates. It cannot tell us the rate for copper alone or the ratio we would get by pooling tonnes of the four metals.'),panel],
        [t('同じ2022年度に37.7%と37.0%がある','Why two figures appear for FY2022'),
        t('令和7年度の要望資料と「エネルギー白書2025」は37.7%、令和8年度の要望資料と2025年の政策評価は37.0%です。資料間の差は0.7ポイント。同じ年度の値なので、1年間に供給が減ったことを意味しません。','The FY2025 requests and the 2025 Energy White Paper give 37.7%. The FY2026 requests and a 2025 evaluation give 37.0%. These observations refer to the same year, so the 0.7 percentage point gap cannot measure an annual decline.'),refs(fy7,white,fy8,evaluation),
        t('さらに、令和8年度の要望資料では分母を「金属需要」と説明し、審議会資料の算式には「国内の地金生産量」とあります。資料上の定義が違い、同じ入力値で両方を再計算できる内訳もありません。差の原因は特定せず、図では版をまたいで系列を接続していません。','The FY2026 requests describe the denominator as metal demand. The committee formula specifies domestic production of refined metal. The published breakdowns are insufficient to recalculate both using identical inputs. We cannot attribute the gap to the wording alone, so the chart keeps the editions separate.'),refs(fy8,panel)],
        [t('低下のうち、調達の変化はどこまでか','How much of the decline reflects procurement?'),
        t('令和8年度の要望資料では、2019年度の52.1%から2023年度の34.2%へ17.9ポイント低下しています。一方、経産省は算出に用いた統計が2020年度で終了し、一部を代替データに切り替えた影響にも言及しています。','The FY2026 edition shows a decline of 17.9 percentage points, from 52.1% in FY2019 to 34.2% in FY2023. METI also notes the effect of substituting data after one underlying statistical series ended in FY2020.'),refs(fy8,discontinuity),
        t('供給の変化を確かめるには、鉱種ごとに権益相当分と国内再生分を分け、分母と価格の重みを固定して再集計する方法があります。さらに新旧の統計を同じ年に適用できれば、集計方法だけで生じる差も見積もれます。','One way to test the trend is to separate equity-linked supply and domestic recovery by metal, then recalculate with a common denominator and fixed price weights. Applying both statistical methods to an overlapping year would help quantify the effect of the change in measurement.'),refs(fy8,discontinuity)]
      ],
      see:[story('atlas','元素資源の世界地図','World map of mineral resources'),story('urban','都市鉱山の金属','Urban mining'),cu],
      sources:refs(fy8,fy7,panel,evaluation,white,discontinuity)
    },
    melting:{
      description:t('炭化ハフニウムと炭化タンタルの融点をレーザー加熱実験の原表から比較。測定の不確かさと酸化試験から、耐熱温度との違いを解説します。','Compare laser melting data for hafnium and tantalum carbides. Explore uncertainty and see what an oxidation test reveals about service temperature.'),
      question:t('炭化ハフニウムの融点は約3,959 ℃。酸素があるとどうなる？','Hafnium carbide melts near 3,959 °C. What changes in oxygen?'),
      lead:t('炭化ハフニウム HfC₀.₉₈ の融点は、レーザー加熱実験で4,232 ± 84 K、摂氏で約3,959 ± 84 ℃と報告されました。一方、組成の異なる炭化ハフニウムを酸素にさらした別の実験では、1,300 ℃で表面に酸化物の層ができました。固体のままでも材料は変化します。','A laser heating study reported a melting point of 4,232 ± 84 K, about 3,959 ± 84 °C, for HfC₀.₉₈. In a separate experiment, hafnium carbides with different carbon contents formed oxide layers in oxygen at 1,300 °C. A solid can change long before it melts.'),
      refs:refs(heat,units,oxidation),
      figure:t('炭化物の融点を不確かさとともに比べる','Compare melting points with their uncertainties'),
      guide:t('組成を選ぶと、測定の中心値が最も高い試料との差が出ます。Kと℃を切り替え、横線の幅も比べてください。','Choose a composition to compare its central value with the highest one. Switch between K and °C and watch the widths of the bars.'),
      caption:t('2016年の同一論文の実験値5件。点は中心値、横線は著者が示した±の範囲。摂氏は K の数値から273.15を引き、整数に丸めています。組成式の下付き数字は原子数の比を示します。','Five experimental values from one 2016 study. Points mark central values and bars show the authors’ uncertainty ranges. We subtract 273.15 and round to the nearest degree for °C. Subscripts give atomic ratios.'),
      credit:refs(heat,units,cc+' · '+t('表1の実験値を抜粋し、単位換算・作図','Experimental row of Table 1, converted and replotted')),
      sections:[
        [t('54 Kの差をどう読むか','What does a gap of 54 K tell us?'),
        t('タンタルとハフニウムの比が4対1の Ta₀.₈Hf₀.₂C は4,178 ± 82 Kです。HfC₀.₉₈ との差は54 Kですが、前者の範囲は4,096〜4,260 K、後者は4,148〜4,316 K。二つの範囲には重なりがあります。','Ta₀.₈Hf₀.₂C, with four tantalum atoms per hafnium atom on average, gave 4,178 ± 82 K. Its central value is 54 K below that for HfC₀.₉₈. Their ranges, 4,096–4,260 K and 4,148–4,316 K, overlap.'),heat,
        t('この5組成で最高の中心値を示したのは HfC₀.₉₈ です。範囲の重なりだけで差の有意性は判定できません。共通の校正誤差が差を取ると相殺されるか、試料ごとに放射率の誤差がどう異なるかで、差の不確かさが変わるためです。','HfC₀.₉₈ has the highest central value of the five. Overlap alone cannot establish statistical significance. Uncertainty in the difference depends on which calibration errors cancel and how the emissivity errors vary between samples.'),refs(heat,heatMethods)],
        [t('まぶしい試料の温度をどう決めるか','Reading temperature from a glowing sample'),
        t('Cedillos-Barrazaらはアルゴン圧0.3 MPaで試料の表面をレーザー加熱しました。冷却中、液体が固まるときの潜熱で温度低下が一時的に緩みます。この変化と、表面で反射する光の信号を組み合わせて相変化を調べました。','Cedillos-Barraza and colleagues heated the surface with a laser in argon at 0.3 MPa. As liquid solidifies, latent heat slows cooling. The team examined this feature in the cooling curve alongside changes in reflected light.'),heatMethods,
        t('放射温度計で同じ明るさを観測しても、光を放射しやすい表面とそうでない表面では温度が異なります。著者らは放射率に相対10%の不確かさを仮定し、測定値のばらつき、温度計の校正と合わせて温度の不確かさを算出しました。','Two surfaces can appear equally bright to a pyrometer at different temperatures if their emissivities differ. The authors assumed 10% relative uncertainty in spectral emissivity and propagated it alongside variation in the data and uncertainty in the instrument calibration.'),heatMethods],
        [t('使用温度を決めるには何が足りないか','What would establish a service temperature?'),
        t('Scottらは炭素とハフニウムの原子数比が0.65、0.81、0.94の試料を、酸素圧0.8 mbar、1,300 ℃で酸化させました。すべての試料で多層の酸化皮膜が生じ、最外層には多孔質の酸化ハフニウムが見られました。','Scott and colleagues oxidised samples with carbon-to-hafnium atomic ratios of 0.65, 0.81 and 0.94 at 1,300 °C and an oxygen pressure of 0.8 mbar. All formed multilayer scales with porous hafnium oxide at the surface.'),oxidation,
        t('1,300 ℃はこの試験の温度であり、酸化が始まる温度でも、使用できる上限でもありません。同じ組成・気孔率で試験片をそろえ、雰囲気と保持時間を変えて、酸化層の厚さと残存強度の両方を測る必要があります。','The 1,300 °C test establishes neither the onset of oxidation nor an operating limit. A follow-up could hold composition and porosity constant, vary atmosphere and exposure time, and measure both oxide thickness and retained strength.'),oxidation]
      ],
      see:[story('hardness','ダイヤモンドの硬さ','Diamond hardness'),story('thermal','低温の熱伝導率','Low-temperature thermal conductivity'),app('ai','equilibrium','Data &amp; AI · '+t('有限温度の相平衡','Finite-temperature phase equilibria'))],
      sources:refs(heat,heatMethods,oxidation,units)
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
