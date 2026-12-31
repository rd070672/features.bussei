import {blueLED} from './blue-led.mjs'
import {cellVoltage} from './lithium-ion-voltage.mjs'
import {giantMR} from './giant-magnetoresistance.mjs'
import {heterojunctions} from './semiconductor-heterostructures.mjs'
import {cuprates} from './cuprate-superconductivity.mjs'
import {carbonForms} from './carbon-cages-and-sheets.mjs'
import {polymers} from './conducting-polymers.mjs'
import {adsorption} from './mof-adsorption.mjs'
import {diffraction} from './crystals-and-quasicrystals.mjs'
import {microscopy} from './imaging-atoms.mjs'
import {quantumDots} from './quantum-dot-colour.mjs'
import {story44} from './data-centre-copper.mjs'
import {story43} from './battery-mineral-demand.mjs'
import {story42} from './aluminium-electricity.mjs'
import {story41} from './copper-electrowinning.mjs'
import {story34} from './hydrogen-steel-emissions.mjs'
import {story33} from './copper-in-steel-scrap.mjs'
import {urbanGradeArticle} from './urban-mine-grades.mjs'
import {emissionsArticle} from './copper-emission-sources.mjs'
import {jointArticle} from './copper-aluminium-joints.mjs'
import {supplyArticle} from './japan-metal-supply.mjs'
import {catalystArticle} from './three-way-catalyst.mjs'
import {costArticle} from './copper-cost-price.mjs'
import {reserveArticle} from './metal-reserve-life.mjs'
import {teArticle} from './tellurium-supply.mjs'
import {rareArticle} from './rare-metal-scarcity.mjs'
import {mineArticle} from './copper-mine-output.mjs'
import {portArticle} from './ore-to-port.mjs'
import {fibreArticle} from './light-loss.mjs'
import {atlasArticle} from './atlas-article.mjs'
import {copperArticles} from './copper-articles.mjs'
import {archive} from './archive-articles.mjs'
import {comparisons} from './comparison-articles.mjs'
import {evidence} from './evidence-articles.mjs'
import {studies} from './studies.mjs'
import {more} from './more.mjs'
import {mcs,sourceName,chartData,ratioKeys} from './models.mjs'
import {pagePath,introId} from './routes.mjs'
import {introduction} from './nobel-intro.mjs'
export const checked='2026-12-30'
const link=(url,label)=>{
  // Legacy article modules refer to internal pages by their data keys.
  const dest=url.replace(/^(\/(?:en\/)?)([a-z0-9-]+)\/(?=[?#]|$)/,(_,base,key)=>base+pagePath(key))
  return `<a href="${dest}">${label} ↗</a>`
}
const page=(n,label)=>link(mcs(n),label+' · p. '+(n-4))
const crust=link('https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41467-026-73294-8/MediaObjects/41467_2026_73294_MOESM1_ESM.pdf#page=8','Teixeira et al. · Nature Communications 17 (2026), 6696, Supplementary Table 2, pp. 8–9')
const tantalum=link('https://doi.org/10.1016/j.mtcomm.2025.112980','Wang et al. · Materials Today Communications 47 (2025), 112980, abstract')
const copperRoute=link('https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page=5','International Copper Association · Life Cycle Assessment Summary Report, Global 2026, p. 5')
const land=link('https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/','Natural Earth · Admin 0, 1:110m, v5.1.2')
const outlook=link('https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries','IEA · Global EV Outlook 2025, Electric vehicle batteries')
const atomic=link('https://ciaaw.org/abridged-atomic-weights.htm','CIAAW · Abridged Standard Atomic Weights 2024')
const doe=link('https://www.energy.gov/sites/default/files/2022-02/Energy%20Storage%20Supply%20Chain%20Report%20-%20final_0.pdf#page=17','US DOE · Grid Energy Storage (2022), §1.1.1, p. 2')
const coproduct=link('https://doi.org/10.3390/resources15080104','Ibrahim et al. · Resources 15 (2026), 104, copper refining and tellurium')
const solarTe=link('https://www.energy.gov/sites/default/files/2025-01/DOE%20SETO%20CdTe%20Photovoltaics%20Perspective%20Paper.pdf#page=14','US DOE · Cadmium Telluride Photovoltaics Perspective Paper (2025), §3.2.1, pp. 14–15')
const leach=link('https://www.bhp.com/-/media/documents/media/reports-and-presentations/2024/241118_chilecoppersitetour_presentation.pdf#page=57','BHP · 2024 Chilean copper site tour, 18 November 2024, slide 57')
export function articles(en,data){
  const t=(ja,eng)=>en?eng:ja
  const notes=(num,label)=>{
    const translated=en&&['3-li','27-co','6-c','14-si','60-nd'].includes(num)
    return link('https://notes.bussei.jp/'+(translated?'en/':'')+'elem/'+num,'Notes · '+label+(en&&!translated?' (in Japanese)':''))
  }
  const app=(site,path,label)=>link('https://'+site+'.bussei.jp/'+(en?'en/':'')+path,label)
  const annual=link('https://doi.org/10.3133/mcs2026',sourceName)
  const rare=link('https://www.jogmec.go.jp/about/publish/jogmec-news-plus/plus_vol29.html',t('JOGMEC「クリティカルミネラル（重要鉱物）って何？」2025年5月15日、レアメタルの定義','JOGMEC · Critical minerals and rare metals in Japan, 15 May 2025 (in Japanese)'))
  const tables=keys=>keys.map(k=>page(data[k].page,k)).join(' · ')
  const copper=copperArticles(en,t,notes)
  return {
    'blue-led':blueLED({t,en,link}),
    'lithium-ion-voltage':cellVoltage({t,en,link}),
    'giant-magnetoresistance':giantMR({t,en,link}),
    'semiconductor-heterostructures':heterojunctions({t,en,link}),
    'cuprate-superconductivity':cuprates({t,en,link}),
    'carbon-cages-and-sheets':carbonForms({t,en,link}),
    'conducting-polymers':polymers({t,en,link}),
    'mof-adsorption':adsorption({t,en,link}),
    'crystals-and-quasicrystals':diffraction({t,en,link}),
    'imaging-atoms':microscopy({t,en,link}),
    'quantum-dot-colour':quantumDots({t,en,link}),
    [introId]:introduction({t,en,link}),
    ...more(en,t,link,notes,app),
    ...studies(en,t,link,notes,app),
    ...evidence(en,t,link,notes,app),
    ...archive(en,t,link,notes,app),
    ...comparisons(en,t,link,notes,app),
    ...copper,
    'copper-mine-output':mineArticle({t,link,page,notes,app,data,en}),
    'rare-metal-scarcity':rareArticle({t,link,page,notes,app,data,en}),
    'tellurium-supply':teArticle({t,link,page,notes,app,data,en}),
    'metal-reserve-life':reserveArticle({t,link,page,notes,app,data,en}),
    'copper-cost-price':costArticle({t,link,page,notes,app,data,en}),
    'three-way-catalyst':catalystArticle({t,link,page,notes,app,data,en}),
    'japan-metal-supply':supplyArticle({t,link,page,notes,app,data,en}),
    'copper-aluminium-joints':jointArticle({t,link,page,notes,app,data,en}),
    'copper-emission-sources':emissionsArticle({t,link,page,notes,app,data,en}),
    'urban-mine-grades':urbanGradeArticle({t,link,page,notes,app,data,en}),
    'copper-in-steel-scrap':story33({t,link,notes,en}),
    'hydrogen-steel-emissions':story34({t,link,notes,en}),
    'copper-electrowinning':story41({t,link,notes,en}),
    'aluminium-electricity':story42({t,link,notes,en}),
    'battery-mineral-demand':story43({t,link,notes,en}),
    'data-centre-copper':story44({t,link,notes,en}),
    'ore-to-port':portArticle({t,link,notes,en}),
    'light-loss':fibreArticle({t,link,notes,en}),
    atlas:atlasArticle({t,link,page,notes,app,annual,land,data,en}),
    rarity:{
      question:t('地殻に同じくらい含まれている元素でも、鉱山での生産量に差がつくのはなぜか。','Why can two metals with similar abundances in the crust have such different mine outputs?'),
      lead:t('地殻中の平均濃度はスズ（Sn）が2.3 ppm、タンタル（Ta）が2 ppm。ところが、2025年の世界の鉱山生産量は推計でスズがタンタルの116倍だった。岩石中の濃度から電子部品の使い方まで、何が希少性を左右するのだろう。','The crust contains an estimated 2.3 parts per million of tin (Sn) and 2 ppm of tantalum (Ta). Yet mines produced 116 times as much tin as tantalum in 2025. How does abundance in rocks relate to what mines can extract and what components need?'),
      refs:crust+' · '+tables(['Sn','Ta']),
      figure:t('地殻存在度と2025年の鉱山生産量','Crustal abundance and estimated mine production in 2025'),
      guide:t('スズとタンタルの点を選んでみよう。横軸は地殻中の平均濃度、縦軸は世界の鉱山生産量。どちらも1目盛り増えると値が10倍になる。','Select tin and tantalum to compare their abundance in the crust (horizontal axis) and global mine output (vertical axis). A step of one grid interval represents a tenfold change on either axis.'),
      caption:t('地殻存在度はTeixeiraらが2026年に既報値を集めた補足表2の質量濃度。1 ppmは岩石1 t当たり1 gに相当する。鉱山生産量はUSGSによる2025年推計。リチウムは米国分を除く。希土類は酸化物の合計で公表されるため、個別の15元素に限った。','Crustal abundance uses published estimates compiled by Teixeira et al. in 2026. By mass, 1 ppm is 1 g per tonne of rock. USGS mine output estimates are for 2025 and exclude US production for lithium. We compare 15 individual elements, excluding the combined rare-earth oxide series.'),
      credit:crust+' · '+annual+' · '+tables(chartData(data).map(([s])=>s)),
      sections:[
        [t('地殻の平均濃度と、鉱山で測る品位','From the crustal average to the ore grade'),
         t('スズの推計生産量は29万t、タンタルは2,500 t。横軸でほぼ重なる二つの点は、縦軸で2目盛り以上離れる。反対に、スズとリチウムの公表値はどちらも29万tだが、地殻存在度はリチウムが20 ppmと約9倍だ。リチウムの生産量には非開示の米国分を含まない。','Tin output was 290,000 tonnes and tantalum output was 2,500 tonnes. Their points are close horizontally but more than two grid intervals apart vertically. Tin and lithium both have reported output of 290,000 tonnes, yet lithium is about nine times as abundant at 20 ppm. The lithium total omits withheld US output.'),
         tables(['Sn','Ta','Li'])+' · '+crust,
         t('採掘する鉱石中の濃度を品位と呼ぶ。仮にタンタルの品位が2 ppm、回収率が80%なら、岩石1 tから回収できるのは1.6 gだ。1 kgの回収に必要な岩石は625 t。品位が200 ppmなら、同じ回収率で6.25 tまで減る。','Grade measures the metal concentration in the ore being mined. At an assumed 2 ppm and 80% recovery, a tonne yields 1.6 g of tantalum. Recovering 1 kg requires 625 tonnes of rock. At 200 ppm and the same recovery, it takes 6.25 tonnes. Neither grade describes a particular mine.'),
         t('M = 1,000 / (cη)。Mは必要な鉱石量（t）、cは品位（g/t）、ηは回収率。金属1 kgを得る試算。','M = 1,000 / (cη). Ore mass M (t) for 1 kg of metal at grade c (g/t) and recovery fraction η.')],
        [t('何をレアメタルと呼ぶのか','What does Japan call a rare metal?'),
         t('米国地質調査所（USGS）は、米国のタンタル資源は低品位で、一部は鉱物組成が複雑だと報告している。実際の生産量を説明するには、鉱山ごとに処理量と品位、回収率を調べる必要がある。地殻全体の平均から個々の鉱床の採算は分からない。','USGS describes US tantalum resources as low grade and some as mineralogically complex. Relating geology to production requires ore throughput, grade and recovery for each mine. A crustal average cannot tell us whether a deposit pays to mine.'),
         page(190,'USGS 2026 · Tantalum'),
         t('日本でレアメタルを区分する際は、存在量の少なさや抽出の難しさに加え、工業需要と供給が途絶えるリスクも考慮する。例えば同じ生産量でも、調達先が一つの国に集中する場合と複数の国に分かれる場合では、一国の供給停止が及ぼす影響は違う。','Japan’s criteria consider scarcity or difficulty of extraction alongside industrial demand and exposure to supply disruption. At a given output, the impact of losing one supplier depends on how much production is concentrated in that country.'),
         rare],
        [t('タンタル箔の表面を変えると、コンデンサーの容量はどうなるか','What does surface treatment do to a tantalum capacitor?'),
         t('Wangらはタンタル箔にタンタル粉末を付着させ、電気化学的に表面を削って微細な孔をつくった。100 Vで陽極酸化した試料の面積当たりの静電容量は243.6 nF/mm²。未処理の市販箔の21.3 nF/mm²に対して約11.4倍だった。','Wang and colleagues coated tantalum foil with tantalum powder and etched pores electrochemically. With a formation voltage of 100 V, the treated foil reached 243.6 nF/mm², about 11.4 times the 21.3 nF/mm² for untreated commercial foil.'),
         tantalum,
         t('面積当たりで11.4倍でも、必要なタンタルの質量が同じ比率で減るとは限らない。省資源効果を確かめるには、付着させた粉末を含む質量を量り、同じ耐電圧と漏れ電流の条件で、1 g当たりの容量を比較したい。','The improvement is per unit area. Adding powder can change the mass needed to make that area. To test whether it saves metal, weigh the foil including the added powder, then compare capacitance per gram at matched breakdown voltage and leakage current.'),
         t('面積基準の報告値を質量基準で検証するための提案','Proposed mass-based check of the reported areal capacitance')+' · '+tantalum]
      ],see:[notes('73-ta','Ta'),app('tools','tools/elements','Tools · '+t('元素','Elements'))],sources:annual+' · '+crust+' · '+link('https://doi.org/10.1038/s41467-026-73294-8','Teixeira et al. (2026)')+' · '+rare+' · '+tantalum
    },
    byproducts:{
      question:t('テルルの供給を考えるとき、なぜ銅の精製工程が重要なのか。','Why does copper refining matter for the supply of tellurium?'),
      lead:t('銅の製錬所の回収工程がテルルの供給を左右する。米国地質調査所（USGS）によると、これまでに生産されたテルルの90%超は、銅の電解精製で生じる残渣「陽極泥（ようきょくでい）」に由来する。','Tellurium supply depends on how copper refineries handle their residues. According to the US Geological Survey (USGS), more than 90% of tellurium produced to date has come from the anode slimes left by copper electrorefining.'),
      refs:page(193,'USGS 2026 · Tellurium'),
      figure:t('副産物はどこから、どれだけ回収できるか','Which metals can be recovered together, and how much can the feed yield?'),
      guide:t('主産物を選ぶと、回収できる副産物の例と出典が表示される。銅を選んでテルルの濃度と回収率を変え、テルル化カドミウム（CdTe）への換算量を比べよう。','Select a host to see examples and sources. For copper, vary the assumed tellurium concentration and recovery to compare theoretical yields of cadmium telluride (CdTe).'),
      caption:t('線は回収経路の例。m = 0.001 Mcη。mは回収量（kg）、Mは原料の質量（t）、cは濃度（質量ppm）、ηは回収率（60%なら0.60）。銅を選んだときだけ、回収したテルルに十分なカドミウムを加え、全量を原子数比1対1のCdTeにできた場合の質量を併記。','Lines show routes. m = 0.001 Mcη, with recovered mass m (kg), feed mass M (t), concentration c (ppm by mass) and recovery fraction η. For copper we also show the theoretical mass of CdTe assuming all recovered tellurium reacts with sufficient cadmium in a 1:1 atomic ratio.'),
      credit:annual+' · '+coproduct+' · '+atomic,
      sections:[
        [t('銅を増産すれば、テルルも増えるか','Does more copper mean more tellurium?'),
         t('銅を電解精製すると、陽極の銅が溶け出し、陰極に高純度の銅が析出する。陽極から生じる泥状の残渣には、テルルやセレンが集まる。太陽電池の材料にするには、さらにテルルを分離する必要がある。','In electrorefining, copper dissolves from the anode and deposits on the cathode. Tellurium and selenium accumulate in the residue. Collecting slimes is only one step. Refineries also need a process to separate the tellurium before it can be used in solar cells.'),
         copperRoute+' · '+coproduct+' · '+page(172,'USGS 2026 · Selenium'),
         t('米国エネルギー省は、テルルを回収する設備がまだない銅精製施設や、途中の工程で失われるテルルに着目している。銅の生産量が一定でも、未処理の陽極泥を回収工程に回せば増産の余地がある。','The US Department of Energy identifies refineries without tellurium recovery equipment and losses at intermediate steps. Treating previously unprocessed residues could raise tellurium output even at fixed copper production.'),
         solarTe],
        [t('原料1,000 tから8 kgを取り出す条件','When can 1,000 tonnes of feed yield 8 kg?'),
         t('図で原料中の濃度を10 ppmとすると、1,000 tに含まれるテルルは10 kg。回収率を60%から80%に上げると、回収量は6 kgから8 kgに増える。ところが濃度が5 ppmなら、全量回収できても5 kgだ。','At an assumed 10 ppm, 1,000 tonnes of feed contain 10 kg of tellurium. Raising recovery from 60% to 80% increases output from 6 to 8 kg. At 5 ppm even complete recovery yields only 5 kg.'),
         t('濃度と回収率は計算用の仮定値。陽極泥の実測値ではない。','Illustrative concentrations and recoveries. No measured slime grades are implied.'),
         t('設備ごとに期間をそろえ、原料、回収物、残渣に含まれるテルルと工程内の在庫変化を測る。この収支から、増産を制約するのが原料の不足か、分離工程での損失かを探れる。','A plant balance would assay tellurium in feed, products and residues over the same period and account for changes in process inventory. This helps distinguish a feed shortage from separation losses when deciding where to invest.'),
         t('物質収支による検証の提案','Proposed mass balance')+' · '+solarTe],
        [t('テルル8 kgはCdTe何kgに相当するか','How much CdTe corresponds to 8 kg of tellurium?'),
         t('薄膜太陽電池に使うCdTeでは、カドミウムとテルルの原子数比は1対1だ。標準原子量の簡略値を使うと、テルルの質量分率は127.60÷（112.41＋127.60）で約53.2%。テルル8 kgは、カドミウムを加えたCdTe約15.05 kgに相当する。','Ideal CdTe has one cadmium atom per tellurium atom. Using abridged atomic weights gives a tellurium mass fraction of 127.60 ÷ (112.41 + 127.60), or 53.2%. Adding cadmium to 8 kg of tellurium gives a theoretical 15.05 kg of CdTe.'),
         atomic+' · '+solarTe,
         t('これは製膜時の損失を含まない理論量だ。USGSが推計した2025年の太陽電池向け比率70%の分母は、その年の世界のテルル消費量である。冒頭の90%超とは対象期間も分母も違い、両者を掛けても銅製錬所から太陽電池への供給量は求められない。','This upper bound excludes deposition losses. USGS puts solar cells at 70% of global tellurium use in 2025. That share and the historical 90%-plus figure cover different periods and denominators. Multiplying them cannot trace refinery output into modules.'),
         page(192,'USGS 2026 · Tellurium, consumption')+' · '+page(193,'Production')]
      ],see:[notes('52-te','Te'),notes('29-cu','Cu')],sources:annual+' · '+coproduct+' · '+solarTe+' · '+atomic
    },
    reserves:{
      question:t('銅の埋蔵量は「42.6年分」。この数字から何が分かるのか。','What does it mean to have 42.6 years of copper reserves?'),
      lead:t('世界の銅埋蔵量9億8,000万tを2025年の鉱山生産量の推計値2,300万tで割ると、約42.6年分になる。この埋蔵量と年間生産量の比（R/P）は、現在の生産規模で埋蔵量を表したものだ。銅が尽きる年を予測する値ではない。','World copper reserves of 980 million tonnes divided by estimated 2025 mine output of 23 million tonnes give 42.6 years. This reserve-to-production ratio (R/P) measures the stock at one rate of production. It cannot predict a depletion date. Both that rate and the amount that can be mined economically can change.'),
      refs:page(77,'USGS 2026 · Copper'),
      figure:t('埋蔵量と累積生産量の比較','How does cumulative production compare with reserves?'),
      guide:t('元素を選び、生産量の年増加率を変えてみよう。一定の生産量を前提とするR/Pは変わらず、累積生産量が初期埋蔵量に達する年が変わる。','Select a metal and change the annual growth rate. R/P stays fixed because it uses the first year’s output. The year when cumulative production reaches the initial reserves can change.'),
      caption:t('米国地質調査所（USGS）2026年版の世界埋蔵量Rと2025年の世界鉱山生産量の推計値Pを使用。対象は両方を同じ範囲で比較できる8元素。生産量に米国分を含まないリチウム、世界計が下限値または不明の元素、複数元素の合計は除いた。','R is the world reserve estimate in the 2026 US Geological Survey (USGS) report. P is estimated global mine output for 2025. Eight elements have comparable totals. We excluded lithium because its production total omits the US, along with grouped elements and totals that are unknown or given only as lower bounds.'),
      credit:annual+' · '+tables(ratioKeys(data)),
      sections:[
        [t('生産量が毎年2%増えると、何年目に届くか','What if output grows by 2% a year?'),
         t('初年の生産量をP、年増加率をgと置く。年2%増ならg＝0.02だ。2年目はP(1＋g)、3年目はP(1＋g)²。各年の生産量を足すと、n年間の累積生産量はgが正なら P × {(1＋g)<sup>n</sup> − 1} ÷ g、増加率がゼロなら nP となる。','Let P be first-year output and g the annual growth rate as a fraction. For 2%, use g = 0.02. Years two and three yield P(1 + g) and P(1 + g)². Summing the series over n years gives P × {(1 + g)<sup>n</sup> − 1} / g for positive growth, or nP at zero growth.'),
         t('毎年一定の率で生産が増えると仮定した等比数列の和','Geometric sum assuming a fixed annual growth rate'),
         t('銅を選んで年2%にすると、累積量は31年目末に初期埋蔵量の99.5%、32年目末に103.8%となる。生産量が一定なら初めて100%に届くのは43年目だ。32年目の超過分3.8%は、同じ計画を年末まで続けるのに必要な追加量を表す。','Select copper and 2% growth. Cumulative output reaches 99.5% of initial reserves at the end of year 31 and 103.8% at the end of year 32. At constant output the first crossing is in year 43. The 3.8% excess is the extra stock needed to complete year 32 at the assumed rate.'),
         t('USGSの推計値に基づく試算','Scenario calculated from USGS estimates')+' · '+page(77,'USGS 2026 · Copper')],
        [t('1970年の埋蔵量を超えて採掘できた理由','How did production exceed the 1970 reserve estimate?'),
         t('米国地質調査所（USGS）の付録Cによると、1970年の世界の銅埋蔵量は約2億8,000万t。その後、累計で約7億1,200万tが採掘されたにもかかわらず、2024年の埋蔵量は約9億8,000万tと推計された。','USGS Appendix C puts world copper reserves in 1970 at about 280 million tonnes. Subsequent mine production totalled some 712 million tonnes. Even after that extraction, estimated reserves stood at 980 million tonnes in 2024.'),
         page(221,'USGS 2026 · Appendix C'),
         t('期末の埋蔵量と累積生産量を足し、期首の埋蔵量を引くと、追加と再評価などを合わせた純増分は約14億tになる。価格や技術が変われば、既知の鉱床でも採算の取れる範囲が変わる。この差を新鉱床の発見量だけに帰すことはできない。','Add cumulative production to the change in reserves. The resulting 1,412 million tonnes approximate net additions and revisions together. Prices and technology can make more of a known deposit economic. This balance cannot distinguish those changes from discoveries.'),
         t('概算。単位は百万t。980 − 280 ＋ 712','Approximate balance in million tonnes. 980 − 280 + 712')+' · '+page(221,'Appendix C')],
        [t('低品位の硫化鉱を、どこまで使えるか','Can low-grade sulphide ore become economic?'),
         t('チリのエスコンディーダ鉱山でBHPが試験したのは、硝酸塩を利用して硫化鉱から銅を溶液中に取り出す浸出法だ。2024年の報告には、高さ1〜10 mのカラムで規模を変えて試験し、実証設備を建設中とある。','At Escondida in Chile, BHP tested nitrate leaching to extract copper from sulphide ore into solution. Its 2024 presentation described trials in columns 1 to 10 metres tall and an industrial demonstration plant under construction.'),
         leach,
         t('低品位の鉱石から銅が溶け出しても、すぐに埋蔵量が増えるわけではない。回収率に加え、必要な日数と薬剤消費量を測り、回収した銅1 t当たりの費用を販売価格と比較する必要がある。図の計算には、この技術による増加分を見込んでいない。','Detecting dissolved copper is only the start. Recovery, cycle time and reagent consumption help determine cost per tonne of copper recovered. That cost must be assessed against price. The chart assumes no reserve additions from this technology.'),
         t('報告時点の試験項目に基づく評価例','Proposed evaluation using the reported test variables')+' · '+leach]
      ],see:[notes('29-cu','Cu'),notes('27-co','Co')],sources:annual+' · '+page(221,'Appendix C')+' · '+leach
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
