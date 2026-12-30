import {archive} from './archive-articles.mjs'
import {comparisons} from './comparison-articles.mjs'
import {evidence} from './evidence-articles.mjs'
import {studies} from './studies.mjs'
import {more} from './more.mjs'
import {mcs,sourceName,chartData,ratioKeys} from './models.mjs'
export const checked='2026-12-30'
const link=(url,label)=>`<a href="${url}">${label} ↗</a>`
const page=(n,label)=>link(mcs(n),label+' · p. '+(n-4))
const crust=link('https://pubs.usgs.gov/pp/1802/a/pp1802a.pdf#page=13','USGS Professional Paper 1802–A (2017), Table A1, p. A7')
const land=link('https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/','Natural Earth · Admin 0, 1:110m, v5.1.2')
const outlook=link('https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries','IEA · Global EV Outlook 2025, Electric vehicle batteries')
const atomic=link('https://ciaaw.org/abridged-atomic-weights.htm','CIAAW · Abridged Standard Atomic Weights 2024')
const doe=link('https://www.energy.gov/sites/default/files/2022-02/Energy%20Storage%20Supply%20Chain%20Report%20-%20final_0.pdf#page=17','US DOE · Grid Energy Storage (2022), §1.1.1, p. 2')
const review=link('https://pubmed.ncbi.nlm.nih.gov/26601159/','Nassar, Graedel &amp; Harper · Science Advances (2015), e1400180')
export function articles(en,data){
  const t=(ja,eng)=>en?eng:ja
  const notes=(num,label)=>{
    const translated=en&&['3-li','27-co','6-c','14-si','60-nd'].includes(num)
    return link('https://notes.bussei.jp/'+(translated?'en/':'')+'elem/'+num,'Notes · '+label+(en&&!translated?' (in Japanese)':''))
  }
  const app=(site,path,label)=>link('https://'+site+'.bussei.jp/'+(en?'en/':'')+path,label)
  const annual=link('https://doi.org/10.3133/mcs2026',sourceName)
  const tables=keys=>keys.map(k=>page(data[k].page,k)).join(' · ')
  return {
    ...more(en,t,link,notes,app),
    ...studies(en,t,link,notes,app),
    ...evidence(en,t,link,notes,app),
    ...archive(en,t,link,notes,app),
    ...comparisons(en,t,link,notes,app),
    atlas:{
      question:t('銅の鉱山生産量と精製量で、世界一の国は同じだろうか。','Do the countries that mine the most copper also refine the most?'),
      lead:t('2025年、世界で最も多く銅を採掘したのはチリで、世界の鉱山生産量の約23%を占めた。精製量の首位は中国だ。中国の世界シェアは鉱山生産では7.8%、精製では48.3%に達する。いずれも米国地質調査所（USGS）の推計値から計算した。','Chile mined more copper than any other country in 2025, accounting for about 23% of world output. China led in refining. It accounted for 7.8% of copper mined worldwide and 48.3% of copper refined, based on US Geological Survey (USGS) estimates.'),
      refs:page(77,'USGS 2026 · Copper'),
      figure:t('15元素と希土類の生産量・埋蔵量','Production and reserves for 15 elements and the rare earths as a group'),
      guide:t('銅（Cu）を選び、鉱山生産量と精製量を切り替えてみよう。地図か一覧で国・地域を選ぶと、同じ場所で二つの値を比較できる。精製量を掲載したのは銅のみ。','Choose copper (Cu) and select a country on the map or from the list. Switch between mining and refining to compare the two figures for that country. Refinery data are available for copper only.'),
      caption:t('世界シェアは各国・地域の値を原表の世界計で割った。公表値は丸められているため、合計が100%にならない場合がある。灰色は未掲載、非開示、下限値などで、白のゼロとは区別した。順位は数値を個別に確認できる国・地域に限る。地図は正距円筒図法で南極を省き、境界はNatural Earthに従った。','Shares use the world total in the source table. Rounding can cause them to sum to more or less than 100%. Grey covers missing, withheld or otherwise unquantified entries and lower bounds. White indicates zero. Rankings include only countries and territories with individual numeric values. The equirectangular map omits Antarctica and uses Natural Earth boundaries.'),
      credit:land,
      sections:[
        [t('採掘量と精製量の世界計が違う理由','Why does refined output exceed mine output?'),
         t('鉱山生産量は、採掘した鉱石の重さではなく、そこから回収できる銅の量で表す。2025年の推計は世界で2,300万t、うちチリが530万t、中国が180万tだった。精製量は世界で2,900万t、うち中国が1,400万t。中国のシェアを計算するときは、分子と分母の両方を同じ工程にそろえる。','Mine output measures the copper recoverable from ore. In 2025, mines worldwide produced an estimated 23 million tonnes (t) of copper, including 5.3 million t in Chile and 1.8 million t in China. Refineries produced 29 million t worldwide, including 14 million t in China. Each share compares China’s output with the world total for the same stage.'),
         page(76,'USGS 2026 · Copper')+' · '+page(77,'World production'),
         t('精製にはスクラップも使われる。例えば米国の精製量85万tのうち、鉱石由来が79万t、スクラップ由来が6万tだった。世界の精製量と鉱山生産量の差を、そのまま再生銅の量とみなすことはできない。原料の在庫変動や工程間の時間差に加え、国別の流れを知るには輸出入の記録も必要になる。','Refineries also process scrap. Of the 850,000 t refined in the United States, 790,000 t came from ore and 60,000 t from scrap. The global gap between mining and refining alone cannot measure recycled output. A material balance would also need changes in inventories and the time between processing stages. Tracing copper between countries requires trade data.'),page(76,'USGS 2026 · US refinery production')],
        [t('コンゴ民主共和国のコバルトは生産で約74%、埋蔵量で50%','DR Congo accounts for 74% of cobalt output and 50% of reserves'),
         t('2025年のコンゴ民主共和国のコバルト鉱山生産量は23万t、世界計は31万t。表に掲載された値から計算すると世界シェアは74.2%となる。USGSの本文では約73%とされており、丸める前の値が分からないため、差の理由は特定できない。埋蔵量は同国が600万t、世界が1,200万tで、同国のシェアは50%だ。','In 2025 the Democratic Republic of the Congo mined an estimated 230,000 t of cobalt out of a world total of 310,000 t. The published figures give a share of 74.2%. The USGS text estimates 73%. The rounded figures do not establish why the two differ. The country held 6 million t of the world’s 12 million t of reserves, or 50%.'),
         page(75,'Cobalt'),
         t('鉱山生産量は1年間に採れた量、埋蔵量は評価時点の条件で経済的に採掘できると見積もった量だ。集計する元素の範囲にも注意が要る。例えば、USGSは白金とパラジウムの生産量を別々に掲載しているが、埋蔵量は白金族の合計しか示していない。','Mine output measures extraction over a year. Reserves estimate what can be mined economically under the conditions at the time of assessment. The reporting unit also matters. USGS lists platinum and palladium production separately but gives only a combined reserve figure for the platinum group.'),page(149,'Platinum-group metals')+' · '+page(221,'Appendix C')]
      ],
      see:[notes('27-co','Co'),notes('29-cu','Cu'),app('ai','magnets','Data &amp; AI · '+t('磁石','Magnets'))],sources:annual
    },
    rarity:{
      question:t('地殻に同じくらい含まれている元素でも、鉱山での生産量に差がつくのはなぜか。','Why can two metals with similar abundances in the crust have such different mine outputs?'),
      lead:t('スズ（Sn）とタンタル（Ta）の地殻中の平均濃度は、それぞれ2.3 ppmと2 ppm。ほぼ同じ濃度なのに、2025年の世界の鉱山生産量は、推計でスズがタンタルの約116倍だった。','Tin (Sn) and tantalum (Ta) have estimated average concentrations of 2.3 and 2 parts per million (ppm) in Earth’s crust. Yet mines produced about 116 times as much tin as tantalum worldwide in 2025.'),
      refs:crust+' · '+tables(['Sn','Ta']),
      figure:t('地殻存在度と2025年の鉱山生産量','Crustal abundance and estimated mine production in 2025'),
      guide:t('スズとタンタルの点を選んでみよう。横軸は地殻中の平均濃度、縦軸は世界の鉱山生産量。どちらも1目盛り増えると値が10倍になる。','Select tin and tantalum to compare their abundance in the crust (horizontal axis) and global mine output (vertical axis). A step of one grid interval represents a tenfold change on either axis.'),
      caption:t('資源地図の15元素のうち、米国地質調査所（USGS）の表A1にも掲載されている9元素を比較した。質量で1 ppmは岩石1 t当たり1 gに相当する。リチウムの生産量は米国を除く。','Of the 15 individual elements in the atlas, nine also appear in Table A1 of the US Geological Survey (USGS) report. One ppm by mass equals one gram per tonne of rock. Lithium output excludes the United States.'),
      credit:crust+' · '+annual+' · '+tables(chartData(data).map(([s])=>s)),
      sections:[
        [t('平均濃度が近くても、生産量は二桁違う','Similar concentrations, a hundredfold difference in output'),
         t('2025年のスズの推計生産量は29万t、タンタルは2,500 t。生産量の比は116倍だが、平均濃度の比は1.15倍にすぎない。リチウムとニオブも地殻中の平均濃度はともに20 ppmで、生産量はそれぞれ29万t（米国を除く）と11万2,000 tだった。','Global mine output was estimated at 290,000 t of tin and 2,500 t of tantalum in 2025. The ratio is 116 to 1 for output and just 1.15 to 1 for abundance. Lithium and niobium both occur at 20 ppm, yet their reported outputs were 290,000 t (excluding US lithium) and 112,000 t, respectively.'),
         tables(['Sn','Ta','Li','Nb'])+' · '+crust,
         t('鉱山で問題になるのは、鉱石中の目的元素の濃度、すなわち品位だ。仮に岩石1 tにタンタルが2 gしか含まれなければ、1 kgを得るには全量を回収しても500 tの岩石が要る。同じ回収率で品位が100倍なら、処理する岩石は5 tで済む。','A mine works with the concentration in its ore, called the grade. At 2 g of tantalum per tonne of rock, obtaining 1 kg would require processing 500 t even with complete recovery. At a grade 100 times higher, the same recovery would require just 5 t of rock.')],
        [t('何をレアメタルと呼ぶのか','What counts as a rare metal in Japan?'),
         t('日本の鉱業審議会の定義では、存在量が少ない金属に加え、技術やコストの面で取り出しにくい金属も候補になる。そのうち、産業での需要があり、安定供給を確保する必要性が高いものがレアメタルだ。環境省の資料ではタンタルは対象に含まれ、比較に使ったスズは含まれていない。','Japan’s Mining Council considered both natural scarcity and the technical or economic difficulty of extraction. Its definition also considers industrial demand and the importance of securing a stable supply. The classification shown by Japan’s Ministry of the Environment includes tantalum. Tin serves here as a comparison outside that group.'),
         link('https://www.env.go.jp/council/former2013/03haiki/y030-48/mat02_3.pdf#page=3',t('環境省 資料2-3「レアメタルとは」p. 3','Japan · Ministry of the Environment, document 2-3, p. 3 (in Japanese)'))+' · '+link('https://www.jogmec.go.jp/activities/stockpiling/metal/rare-meta.html',t('JOGMEC「レアメタル備蓄とは」','JOGMEC · Rare metal stockpiling (in Japanese)')),
         t('USGSによると、米国のタンタル資源は品位が低く、鉱物組成の複雑なものもある。生産量の差を調べるなら、鉱山ごとの鉱石処理量に品位と回収率を掛けて合計し、さらに需要や価格の推移と照合する必要がある。地殻の平均濃度だけでは、供給が途絶えやすいかどうかは分からない。','USGS reports low grades and complex mineralogy in some US tantalum deposits. To investigate the gap in production, calculate the amount recovered at each mine from ore throughput, grade and recovery, then compare total output with trends in demand and prices. Crustal abundance alone cannot tell us how vulnerable a supply chain is.'),page(190,'USGS 2026 · Tantalum')]
      ],see:[notes('73-ta','Ta'),app('tools','tools/elements','Tools · '+t('元素','Elements'))],sources:annual+' · '+crust
    },
    byproducts:{
      question:t('テルルの供給を考えるとき、なぜ銅の精製工程が重要なのか。','Why does copper refining matter for the supply of tellurium?'),
      lead:t('銅を電解精製すると、陽極の銅は溶け出し、一部の不純物は「陽極泥」と呼ばれる残渣に集まる。米国地質調査所（USGS）によると、これまでに生産されたテルルの90%超はこの陽極泥に由来する。','As copper dissolves from the anode during electrolytic refining, some impurities collect in a residue called anode slime. The US Geological Survey (USGS) reports that this residue has historically supplied more than 90% of the world’s tellurium.'),
      refs:page(193,'USGS 2026 · Tellurium'),
      figure:t('副産物はどこから、どれだけ回収できるか','Which metals can be recovered together, and how much can the feed yield?'),
      guide:t('主産物を選ぶと、採掘や製錬の過程で回収できる副産物の例が表示される。副産物名から原典を開ける。回収量の試算では、原料中の濃度と回収率を変えてみよう。','Choose a host metal to see examples of by-products. Each by-product links to the source. In the separate calculation, vary the concentration in the feed and the fraction recovered.'),
      caption:t('線は回収経路を示し、量の大小は表さない。回収量（kg）＝原料の質量（t）× 濃度（質量ppm）× 0.001 × 回収率（60%なら0.60）。','Lines show examples of recovery routes. Recovered mass (kg) = feed mass (t) × concentration (ppm by mass) × 0.001 × recovery fraction (0.60 for 60%).'),
      credit:annual+' · '+review,
      sections:[
        [t('陽極泥から太陽電池へ','From anode slimes to solar cells'),
         t('銅の陽極泥からは、テルルのほかにセレンも回収できる。テルルの主な用途は、テルル化カドミウム（CdTe）を使った薄膜太陽電池だ。USGSは、2025年に世界で消費されたテルルの70%が太陽電池向けだったと推計している。','Copper anode slimes yield selenium as well as tellurium. A major use of tellurium is in thin-film cadmium telluride (CdTe) solar cells. USGS estimates that solar cells accounted for 70% of global tellurium consumption in 2025.'),
         page(192,'Tellurium')+' · '+page(172,'Selenium'),
         t('冒頭の90%超は過去のテルル生産量に占める銅精製由来の割合、70%は2025年の消費量に占める太陽電池向けの割合だ。両者を掛けても、銅の精製で得たテルルのうち何割が太陽電池に使われたかは分からない。','The first percentage describes how tellurium was produced over time. The second describes where it was used in one year. Multiplying them cannot establish what fraction of the tellurium from copper refineries went into solar cells.')],
        [t('原料1,000 tから目的の元素を8 kg取り出せるか','Can 1,000 tonnes of feed yield 8 kg?'),
         t('仮に原料1,000 tに目的の元素が10 ppm含まれていると、元素の総量は10 kgになる。回収率を60%から80%に上げれば、回収量は6 kgから8 kgに増える。ところが濃度が5 ppmに下がれば、すべて回収しても5 kgにしかならない。','Suppose the target element is present at 10 ppm in 1,000 tonnes of feed. That makes 10 kg available. Raising recovery from 60% to 80% increases the yield from 6 to 8 kg. At 5 ppm, even perfect recovery yields only 5 kg.'),
         t('原料量・濃度・回収率は計算例として設定した仮定値。','Feed mass, concentration and recovery are assumptions for this example.'),
         t('実際の工程では、同じ期間に処理した原料、回収物、残渣のそれぞれに含まれる目的元素の質量を測り、工程内に残る量の変化も調べる。こうして収支をとると、原料中の含有量と回収工程の損失のどちらが増産を制約しているかを検討できる。','At a plant, measure the amount of the target element in feed, products and residues over the same period. Account for changes in material held within the plant. This mass balance helps distinguish a shortage of incoming metal from losses during recovery.')]
      ],see:[notes('52-te','Te'),notes('29-cu','Cu')],sources:annual+' · '+review
    },
    reserves:{
      question:t('銅の埋蔵量は「42.6年分」。この数字から何が分かるのか。','What does it mean to have 42.6 years of copper reserves?'),
      lead:t('世界の銅の埋蔵量9億8,000万tを、2025年の鉱山生産量2,300万tで割ると約42.6年分になる。この比をR/Pと呼ぶ。現在の生産規模を物差しにした値で、銅が尽きる時期を示すものではない。','Dividing world copper reserves of 980 million tonnes by estimated 2025 mine output of 23 million tonnes gives 42.6 years. This reserve-to-production ratio (R/P) measures the size of reserves at a given rate of extraction. It cannot predict when copper will run out.'),
      refs:page(77,'USGS 2026 · Copper'),
      figure:t('埋蔵量と累積生産量の比較','How does cumulative production compare with reserves?'),
      guide:t('元素を選び、生産量の年増加率を変えてみよう。一定の生産量を前提とするR/Pは変わらず、累積生産量が初期埋蔵量に達する年が変わる。','Select a metal and change the annual growth rate. R/P stays fixed because it uses the first year’s output. The year when cumulative production reaches the initial reserves can change.'),
      caption:t('米国地質調査所（USGS）2026年版の世界埋蔵量Rと2025年の世界鉱山生産量の推計値Pを使用。対象は両方を同じ範囲で比較できる8元素。生産量に米国分を含まないリチウム、世界計が下限値または不明の元素、複数元素の合計は除いた。','R is the world reserve estimate in the 2026 US Geological Survey (USGS) report. P is estimated global mine output for 2025. Eight elements have comparable totals. We excluded lithium because its production total omits the US, along with grouped elements and totals that are unknown or given only as lower bounds.'),
      credit:annual+' · '+tables(ratioKeys(data)),
      sections:[
        [t('生産量が毎年2%増えるとどうなるか','What if annual output grows by 2%?'),
         t('初年の生産量をP、毎年の増加率をgとする。年2%増ならgは0.02だ。2年目の生産量はP(1+g)、3年目はP(1+g)²となる。これをn年分足した累積生産量は、gが正なら P × {(1+g)<sup>n</sup> − 1} / g、増加率がゼロなら nP になる。','Let P be first-year output and g the annual growth rate, expressed as a fraction (0.02 for 2%). Production is P(1+g) in year two and P(1+g)² in year three. The total over n years is P × {(1+g)<sup>n</sup> − 1} / g for positive growth and nP for zero growth.'),
         t('銅の生産が毎年2%増えると仮定すると、累積量は31年目の末に初期埋蔵量の99.5%、32年目の末に103.8%に相当する。したがって、初期埋蔵量を使い切る計算になるのは32年目だ。生産量が一定なら43年目になる。100%を超えた分は、追加の埋蔵量が必要になる分を表す。','At 2% annual growth, planned cumulative copper output reaches 99.5% of the initial reserves at the end of year 31 and 103.8% at the end of year 32. The plan reaches the initial stock during year 32, compared with year 43 at constant output. The excess over 100% would require additional reserves.'),
         t('USGSの公表値に基づく試算','Calculations based on USGS data')+' · '+page(77,'Copper')],
        [t('1970年の埋蔵量を超えて採掘できた理由','How did copper production exceed the 1970 reserve estimate?'),
         t('USGSの付録Cによると、1970年時点の世界の銅埋蔵量は約2億8,000万tだった。その後の累積生産量は約7億1,200万tに達し、2024年の埋蔵量は約9億8,000万tと推計された。探査が進み、価格や採掘技術が変われば、経済的に採掘できると評価される範囲も変わる。','USGS Appendix C reports about 280 million tonnes of world copper reserves in 1970. Subsequent production totalled about 712 million tonnes, yet reserves in 2024 were estimated at 980 million tonnes. Exploration, prices and mining technology all affect how much copper can be extracted economically.'),
         page(221,'Appendix C')+' · '+link('https://pubs.usgs.gov/publication/70192155','Meinert et al. · Resources 5 (2016), 14'),
         t('年末の埋蔵量から前年末の値を引き、その年の生産量を足すと、埋蔵量への追加と評価の見直しを合わせた純増減を概算できる。新鉱床の発見量を知るには、既存鉱床の再評価や集計範囲の変更を切り分ける必要がある。','Subtract the previous year’s closing reserves from this year’s and add annual output. The result approximates net additions and revisions. Estimating new discoveries separately requires accounting for revaluations of known deposits and changes in statistical coverage.')]
      ],see:[notes('29-cu','Cu'),notes('27-co','Co')],sources:annual+' · '+page(221,'Appendix C')
    },
    batteries:{
      question:t('正極材料100 kgをNMC111からNMC811に替えると、ニッケルは何kg増えるのか。','How much more nickel is in 100 kg of NMC811 than in 100 kg of NMC111?'),
      lead:t('リチウムイオン電池では、充放電時にリチウムイオンをやり取りする正極の材料を正極活物質と呼ぶ。活物質100 kgをNMC111からNMC811に替えると、理想組成ではコバルトが約14 kg減り、ニッケルが約28 kg増える。ニッケルの増加量がコバルトの減少量の約2倍になるのは、マンガンの量も減るためだ。','The active material in a lithium-ion cathode takes up and releases lithium ions. Replacing 100 kg of NMC111 with 100 kg of NMC811 saves about 14 kg of cobalt but requires about 28 kg more nickel, assuming ideal compositions. The change in manganese content helps explain the difference.'),
      refs:atomic+' · '+doe,
      figure:t('正極の組成から元素別の質量を求める','How much of each element is in the cathode material?'),
      guide:t('材料と質量を選び、ニッケル（Ni）、マンガン（Mn）、コバルト（Co）の内訳を比べる。負極、電解液、集電箔、外装などは計算に含めていない。','Choose a material and mass to compare nickel (Ni), manganese (Mn) and cobalt (Co) requirements. The calculation excludes the anode, electrolyte, current collectors and casing.'),
      caption:t('リチウムが理想組成の量まで入った状態を仮定した。NMCは LiNi<sub>x</sub>Mn<sub>y</sub>Co<sub>z</sub>O₂（x + y + z = 1）、リン酸鉄リチウム（LFP）は LiFePO₄。元素iの質量分率は nᵢAᵢ / Σⱼ(nⱼAⱼ) で求めた。nは化学式の係数、Aは簡略標準原子量。表示値は個別に丸めている。','The model assumes fully lithiated, ideal compositions. NMC is LiNi<sub>x</sub>Mn<sub>y</sub>Co<sub>z</sub>O₂ (x + y + z = 1) and lithium iron phosphate (LFP) is LiFePO₄. The mass fraction of element i is nᵢAᵢ / Σⱼ(nⱼAⱼ), where n is the stoichiometric coefficient and A the abridged standard atomic weight. Individual values are rounded.'),
      credit:atomic+' · '+doe+' · '+link('https://www.osti.gov/pages/servlets/purl/1579926#page=3','Li et al. · OSTI 1579926, p. 3')+' · '+link('https://doi.org/10.1149/1.1837571','Padhi et al. · J. Electrochem. Soc. 144 (1997), 1188'),
      sections:[
        [t('「811」は質量比だろうか','What does the ratio 8∶1∶1 mean?'),
         t('NMCはニッケル（Ni）、マンガン（Mn）、コバルト（Co）を含む正極材料で、続く3桁の数字はこの順に原子数の比を表す。111なら1：1：1、622なら6：2：2、811なら8：1：1だ。NMC811の1 molにはCoが0.1 mol、質量にして約5.89 g含まれる。これを化合物1 molの質量約97.28 gで割ると、Coの質量分率は約6.1%になる。','The letters NMC stand for nickel, manganese and cobalt. The three digits give their atomic ratio in that order. It is 1∶1∶1 in NMC111, 6∶2∶2 in NMC622 and 8∶1∶1 in NMC811. One mole of NMC811 contains 0.1 mole of cobalt, about 5.89 g. Dividing by the mass of a mole of the compound, about 97.28 g, gives a cobalt mass fraction of about 6.1%.'),
         atomic+' · '+doe,
         t('100 kg当たりで見ると、NMC111からNMC811への変更でCoは20.37 kgから6.06 kgに、Mnは18.98 kgから5.65 kgに減る。Niはこの両方に置き換わるため、20.28 kgから48.27 kgに増える。LFPの理想組成にはNiもCoも含まれない。','For 100 kg of active material, changing from NMC111 to NMC811 reduces cobalt from 20.37 to 6.06 kg and manganese from 18.98 to 5.65 kg. Nickel replaces both and rises from 20.28 to 48.27 kg. Ideal LFP contains neither nickel nor cobalt.')],
        [t('同じ航続距離で比べるには','How can we compare packs for the same driving range?'),
         t('国際エネルギー機関（IEA）の2025年版報告書によると、LFP電池パックのエネルギー密度はNMC電池パックに比べ、質量当たり（Wh/kg）で約2割、体積当たり（Wh/L）で約3分の1低い。ここで比較しているのはパック全体の性能だ。','The International Energy Agency (IEA) reports that LFP packs have about 20% less energy per kilogram (Wh/kg) and about one-third less energy per litre (Wh/L) than NMC packs. These figures describe complete battery packs.'),
         outlook,
         t('車両の電費が同じなら、航続距離をそろえるには、実際に使える電力量をそろえる必要がある。正極活物質の搭載量（kg）に各元素の質量分率を掛け、パックの使用可能な電力量（kWh）で割ると、正極に必要な元素の量をkg/kWhで比較できる。計算には実機の搭載量と使用可能な電力量が必要だ。','For vehicles that use the same energy per kilometre, equal range requires equal usable energy. Multiply the installed mass of active cathode material by each elemental mass fraction and divide by the pack’s usable energy in kWh. Comparing cathode requirements in kg/kWh therefore needs two measurements from the actual pack.')]
      ],see:[notes('3-li','Li'),app('tools','tools/composition','Tools · '+t('組成','Composition'))],sources:atomic+' · '+doe+' · '+outlook
    }
  }
}
