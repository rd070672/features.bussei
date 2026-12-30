import {more} from './more.mjs'
import {mcs,sourceName,chartData,ratioKeys} from './models.mjs'
export const checked='2026-12-30'
const link=(url,label)=>`<a href="${url}">${label} ↗</a>`
const page=(n,label)=>link(mcs(n),label+' · p. '+(n-4))
const notes=(num,label)=>link('https://notes.bussei.jp/elem/'+num,'Notes · '+label)
const crust=link('https://pubs.usgs.gov/pp/1802/a/pp1802a.pdf#page=13','USGS Professional Paper 1802–A (2017), Table A1, p. A7')
const land=link('https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/','Natural Earth · Admin 0, 1:110m, v5.1.2')
const outlook=link('https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries','IEA · Global EV Outlook 2025, Electric vehicle batteries')
const atomic=link('https://ciaaw.org/abridged-atomic-weights.htm','CIAAW · Abridged Standard Atomic Weights 2024')
const doe=link('https://www.energy.gov/sites/default/files/2022-02/Energy%20Storage%20Supply%20Chain%20Report%20-%20final_0.pdf#page=17','US DOE · Grid Energy Storage (2022), §1.1.1, p. 2')
const review=link('https://pubmed.ncbi.nlm.nih.gov/26601159/','Nassar, Graedel &amp; Harper · Science Advances (2015), e1400180')
export function articles(en,data){
  const t=(ja,eng)=>en?eng:ja
  const annual=link('https://doi.org/10.3133/mcs2026',sourceName)
  const tables=keys=>keys.map(k=>page(data[k].page,k)).join(' · ')
  return {
    ...more(en,t,link,notes),
    atlas:{
      question:t('鉱山の所在地と、金属を精製する場所はどれほど違うのか。','Where are metals mined, and where are they refined?'),
      lead:t('2025年、世界の銅のうち中国で採掘されたのは推計7.8%。精製量でみると中国のシェアは48.3%に上がる。工程を切り替えて、地図の色がどう変わるか確かめよう。','In 2025, China accounted for an estimated 7.8% of copper mine output and 48.3% of refinery output. Changing the production stage shifts the centre of the map.'),
      refs:page(77,'USGS 2026 · Copper'),
      figure:t('15元素と希土類合計の資源地図','Resource atlas of 15 elements and rare earths as a group'),
      guide:t('まず銅（Cu）の「鉱山生産量」と「精製量」を切り替える。国を選ぶと数量を確認できる。精製量は銅のみ収録。','Select a symbol, then tap a country. Choose Cu to compare refining with mining.'),
      caption:t('国別シェアは原表の丸め済み世界計を分母とする。掲載国の合算とは一致しない場合がある。非開示、値なし、少量、未掲載は白で示すゼロとは区別し、下限値も色分けと順位から除外した。地図は正距円筒図法で南極を省略。国境は底図に従う。','Shares use rounded world totals, which can differ from country sums. Withheld, unavailable, small, missing and lower-bound figures are excluded from colours and rankings. Zero is separate. Equirectangular base map without Antarctica. Boundaries follow the base map.'),
      credit:land,
      sections:[
        [t('銅を追うと、二つの世界計が見える','Two different world totals for copper'),
         t('2025年の推計で、チリの鉱山は銅純分で530万tを生産した。世界の2,300万tの約23%に当たる。中国の鉱山は180万t。一方、中国の精製量は1,400万tで、こちらの分母は世界の精製量2,900万tだ。','In 2025 Chile mined an estimated 5.3 million tonnes of contained copper, about 23% of the world’s 23 million tonnes. China mined 1.8 million tonnes. Its refineries produced 14 million tonnes against a separate world total of 29 million tonnes.'),
         page(77,'Copper'),
         t('チリの鉱山から中国の製錬所に何t届いたのか。この表には原料の送り先がない。輸送経路を検証するには、精鉱・粗銅・スクラップを分け、貿易統計の重量を銅純分にそろえる必要がある。','How much copper went from Chilean mines to Chinese plants? The tables do not record destinations. Testing that link requires bilateral trade data for concentrates, blister copper and scrap on a common copper-content basis.')],
        [t('コバルトの74%と50%は何が違うか','Why cobalt has two different shares'),
         t('コンゴ民主共和国の鉱山生産は23万t、世界計は31万t。表からは74.2%と計算できるが、USGS本文は約73%と記す。表の桁数からこの差の理由は確定できない。同じ国の埋蔵量は600万tで、世界1,200万tの50%だ。','DR Congo produced an estimated 230,000 t out of 310,000 t. The table yields 74.2%, whereas USGS prose reports about 73%. The published precision cannot resolve the discrepancy. The country’s reserves are 6 million of 12 million tonnes, or 50%.'),
         page(75,'Cobalt'),
         t('年に採れた量と、現時点の条件で経済的に採れると評価された量とでは時間の意味が違う。白金とパラジウムでは埋蔵量の報告単位も異なり、白金族合計を各元素に振り分ける根拠がない。','One quantity measures a year of extraction. The other estimates what can be economically extracted under current conditions. Platinum and palladium reserves are reported for their group, so element-specific shares cannot be inferred.'),page(149,'Platinum-group metals')+' · '+page(221,'Appendix C')]
      ],
      see:[notes('27-co','Co'),notes('29-cu','Cu'),link('https://ai.bussei.jp/magnets','Data &amp; AI · '+t('磁石','Magnets'))],sources:annual
    },
    rarity:{
      question:t('地殻に同じくらい含まれる元素は、同じくらい採れるのか。','Do similarly abundant elements have similar mine output?'),
      lead:t('地殻中の平均濃度はスズが2.3 ppm、タンタルが2 ppmと近い。ところが、2025年の世界の鉱山生産量は推計でスズがタンタルの約116倍だった。','Tin and tantalum occur at 2.3 and 2 ppm in the crust. Yet mines produced about 116 times as much tin as tantalum in 2025.'),
      refs:crust+' · '+tables(['Sn','Ta']),
      figure:t('地殻存在度と2025年の鉱山生産量','Crustal abundance and estimated mine production in 2025'),
      guide:t('点を選んで、横方向の差と縦方向の差を比べる。','Pick a point to compare horizontal and vertical distances.'),
      caption:t('資源地図の単元素でUSGSの表A1に地殻存在度がある9元素。1 ppmは岩石1 t当たり1 gに相当。Liの生産量は米国を除く。','Nine individual elements present in both the atlas and Table A1. One ppm corresponds to 1 g per tonne of rock. Lithium output excludes the US.'),
      credit:crust+' · '+annual+' · '+tables(chartData(data).map(([s])=>s)),
      sections:[
        [t('散布図で縦に並ぶ二つの点','Reading two vertically aligned points'),
         t('スズの推計生産量29万tをタンタルの2,500 tで割ると116になる。横軸の濃度比はわずか1.15。別の組では、リチウムとニオブはいずれも20 ppmだが、生産量はそれぞれ29万t（米国除く）と11万2,000 tだった。','Dividing 290,000 t of tin by 2,500 t of tantalum gives 116. Their horizontal ratio is only 1.15. Lithium and niobium both sit at 20 ppm but their output was 290,000 t (excluding the US) and 112,000 t respectively.'),
         tables(['Sn','Ta','Li','Nb'])+' · '+crust,
         t('横軸の地殻存在度は、地殻全体で平均した質量濃度の推定値だ。目的の元素を2 ppm含む岩石からその元素を1 kg取り出すには、全量回収でも500 tの岩石が要る。この計算を実際の採掘量と結びつけるには、鉱床の品位と回収率が要る。','The horizontal axis estimates an average across the crust. At 2 ppm, extracting 1 kg would require 500 t of rock even at full recovery. A mine-specific calculation needs the deposit grade and recovery rate.')],
        [t('「レア」を検証できる問いに変える','What would test scarcity?'),
         t('USGSは、希土類が地殻には比較的豊富でも採掘できる濃集部は少ないと述べている。タンタルについては米国の鉱床で低品位や鉱物組成の複雑さを挙げる。','USGS describes rare earths as relatively abundant in the crust but rarely concentrated in mineable deposits. It also reports low grades and complex mineralogy in US tantalum deposits.'),
         page(157,'Rare earths')+' · '+page(190,'Tantalum'),
         t('では、生産量の差をどこまで鉱床の違いで説明できるか。鉱山別に粗鉱量・品位・回収率の積を集計し、需要や価格の時系列とも比較したい。選んだ9点の位置だけで供給リスクの順位は決まらない。','How much of the production gap can deposits explain? Sum ore throughput times grade times recovery across mines and compare the result with demand and price histories. These nine points alone cannot rank supply risk.')]
      ],see:[notes('73-ta','Ta'),link('https://tools.bussei.jp/tools/elements','Tools · '+t('元素','Elements'))],sources:annual+' · '+crust
    },
    byproducts:{
      question:t('テルルを増産したいとき、なぜ銅の精製工程に注目するのか。','Why look at copper refining when trying to produce more tellurium?'),
      lead:t('銅の電解精製では、陽極から「陽極泥」と呼ばれる残渣が生じる。米国地質調査所（USGS）によると、これまでに生産されたテルルの90%超はこの陽極泥から回収された。','Historically, over 90% of tellurium production came from anode slimes in electrolytic copper refining, according to USGS. Where trace elements collect matters for supply.'),
      refs:page(193,'USGS 2026 · Tellurium'),
      figure:t('主産物と副産物の関係、回収量の試算','Host and companion metals, with a recovery calculation'),
      guide:t('主産物を選ぶと回収経路の例が変わる。副産物名から原典を開ける。','Choose a host for example pathways. Select a companion to open the source.'),
      caption:t('鉱山・製錬・精製での随伴例を示す。線の太さに量の意味はない。回収量（kg）＝原料（t）× 品位（質量ppm）× 0.001 × 回収率（小数）。','Examples span mining, smelting and refining. Lines are unweighted. Recovered kg = feed in tonnes × grade in mass ppm × 0.001 × fractional recovery.'),
      credit:annual+' · '+review,
      sections:[
        [t('陽極泥から太陽電池へ','From anode slimes to solar cells'),
         t('銅の電解精製で生じる陽極泥からはテルルやセレンを回収できる。テルルの用途の一つがテルル化カドミウム（CdTe）太陽電池だ。2025年の世界のテルル消費量のうち、太陽電池向けは推計70%を占める。','Copper anode slimes can yield tellurium and selenium. Tellurium is used in cadmium telluride (CdTe) solar cells. Solar cells accounted for an estimated 70% of global tellurium consumption in 2025.'),
         page(192,'Tellurium')+' · '+page(172,'Selenium'),
         t('冒頭の90%超は過去の生産経路、70%は単年の消費用途。対象期間も分母も異なる。この二つを掛けても銅由来のテルルが太陽電池に入った量は求められない。','The historical share tracks production routes. The single-year share tracks end uses. Multiplying them cannot identify how much copper-derived tellurium reached solar cells.')],
        [t('回収率を上げる余地はどこにあるか','How much can better recovery deliver?'),
         t('仮に原料1,000 t中の目的元素が10 ppmなら、含まれるのは10 kg。回収率60%で得られる6 kgを、原料量を変えずに8 kgにするには80%まで上げる必要がある。逆に原料の品位が半分になれば、全量回収でも5 kgにしかならない。','At 10 ppm, 1,000 t of feed contains 10 kg. Raising output from 6 to 8 kg at fixed feed requires raising recovery from 60% to 80%. Halving the grade caps output at 5 kg even with full recovery.'),
         review,
         t('工場でこの仮説を試すなら、同一期間の原料、回収物、残渣に含まれる目的元素を測り、工程内の在庫変動も差し引く。回収率と、精製工程に流入する元素量のどちらが制約かを分けられる。','Test the bottleneck by assaying feed, products and residues over the same interval and accounting for changes in process inventory. This separates recovery losses from limits on incoming metal.')]
      ],see:[notes('52-te','Te'),notes('29-cu','Cu')],sources:annual+' · '+review
    },
    reserves:{
      question:t('銅の埋蔵量を年間生産量で割った「42.6年」をどう読むか。','What does a copper reserve-to-production ratio of 42.6 years mean?'),
      lead:t('銅の世界埋蔵量9億8,000万tは、2025年の鉱山生産量2,300万tの約42.6年分。生産量の伸びと埋蔵量の再評価で、答えは変わる。','World copper reserves of 980 million tonnes cover about 42.6 years at the 2025 mine rate of 23 million tonnes. Growth and reserve revisions change that comparison.'),
      refs:page(77,'USGS 2026 · Copper'),
      figure:t('現在の埋蔵量と、仮定した生産量の積算','Current reserves versus a hypothetical production path'),
      guide:t('元素と年間増加率を変え、一定生産の比と比較する。','Vary the element and growth rate. Compare the result with the constant-rate ratio.'),
      caption:t('2026年版の埋蔵量Rと2025年推計生産量P。世界計が数値で示され、集計範囲がそろう8元素に限定。米国を除くLi、下限値、未公表値、複数元素の合計を除いた。','Reserves R from the 2026 edition and estimated 2025 output P. Eight elements have comparable numeric totals. Excludes lithium (US output omitted), lower bounds, missing values and grouped elements.'),
      credit:annual+' · '+tables(ratioKeys(data)),
      sections:[
        [t('年2%増なら、何年目に届くか','What changes at 2% annual growth?'),
         t('初年の生産量をP、年間増加率を小数で表した値をg（年2%なら0.02）と置く。2年目はP(1+g)、3年目はP(1+g)²。n年間の合計は等比数列の和 P{(1+g)ⁿ−1}/g となる。gがゼロなら nP だ。','With output P in year one and annual growth g, the next years yield P(1+g) and P(1+g)². The geometric sum over n years is P{(1+g)ⁿ−1}/g, or nP when g is zero.'),
         page(77,'Copper'),
         t('銅の生産を毎年2%増やすと、累積生産量は31年目末で初期埋蔵量の99.5%、32年目末で103.8%に相当する。計画上の累積量が初期埋蔵量に達するのは32年目。生産量が一定なら43年目だ。ここでは途中で価格が変わらず、新しい鉱床も加わらず、生産を計画どおり続けられると仮定した。枯渇時期の予測には使えない。','At 2% growth, cumulative copper output reaches the initial stock during year 32, compared with year 43 at a constant rate. The model assumes unchanged prices, no reserve additions and unconstrained planned output. It cannot forecast depletion.')],
        [t('1970年の銅で確かめる','A historical check using copper'),
         t('USGSの付録Cによると、1970年時点で銅の埋蔵量は約2億8,000万tと推定された。その後の累積生産量は約7億1,200万tに達し、当初の推計を上回った。経済的に採掘できる範囲は探査や価格、技術の変化で更新される。','USGS Appendix C puts 1970 copper reserves at about 280 million tonnes. Subsequent production reached about 712 million tonnes, well above the initial estimate. Exploration, prices and technology change what can economically be mined.'),
         page(221,'Appendix C')+' · '+link('https://www.usgs.gov/publications/mineral-resources-reserves-peak-production-and-future','USGS · Mineral resources, reserves, peak production and the future'),
         t('各年版の埋蔵量の前年差にその年の生産量を足すと、追加と改訂の純効果を概算できる。新鉱床の発見量として読む前に、統計の対象国や定義の変更も照合したい。','Add annual production to the change in reported reserves to approximate net additions and revisions. Check changes in national coverage and definitions before attributing the balance to discoveries.')]
      ],see:[notes('29-cu','Cu'),notes('27-co','Co')],sources:annual+' · '+page(221,'Appendix C')
    },
    batteries:{
      question:t('正極のコバルトを減らすと、どの元素がどれだけ増えるのか。','When a cathode uses less cobalt, which element takes its place?'),
      lead:t('電池の正極でリチウムを出し入れする材料を「正極活物質」と呼ぶ。100 kgの活物質をNMC111からNMC811に替えると、理想組成でコバルトは約20 kgから約6 kgへ減り、ニッケルは約20 kgから約48 kgへ増える。','For 100 kg of active cathode, switching from NMC111 to NMC811 reduces cobalt from about 20 to 6 kg and increases nickel from about 20 to 48 kg. We calculate this from ideal compositions.'),
      refs:atomic+' · '+doe,
      figure:t('正極の組成から元素別の質量を求める','Element masses from cathode composition'),
      guide:t('材料と活物質の質量を変える。電解液、負極、集電箔、外装などは含まない。','Change the material and active mass. Electrolyte, anode, current collectors and housing are excluded.'),
      caption:t('完全リチウム化を仮定。NMCはLiNi<sub>x</sub>Mn<sub>y</sub>Co<sub>z</sub>O₂（x+y+z=1）、LFPはLiFePO₄。元素iの質量分率は nᵢAᵢ / ΣⱼnⱼAⱼ。nは化学量論係数、Aは標準原子量の簡略値。表示は個別に丸めた。','Assumes fully lithiated NMC, LiNi<sub>x</sub>Mn<sub>y</sub>Co<sub>z</sub>O₂ (x+y+z=1), and LFP, LiFePO₄. Mass fraction of element i = nᵢAᵢ / ΣⱼnⱼAⱼ, using stoichiometric coefficients and abridged atomic weights. Values rounded independently.'),
      credit:atomic+' · '+doe+' · '+link('https://www.osti.gov/pages/servlets/purl/1579926#page=3','Li et al. · OSTI 1579926, p. 3')+' · '+link('https://doi.org/10.1149/1.1837571','Padhi et al. · J. Electrochem. Soc. 144 (1997), 1188'),
      sections:[
        [t('「811」は質量比だろうか','What do the digits in 811 count?'),
         t('NMC811の8、1、1はニッケル、マンガン、コバルトの原子数の比を表す。LiNi₀.₈Mn₀.₁Co₀.₁O₂の1 molにはCoが0.1 mol、質量にして約5.89 g含まれる。これを酸素やリチウムを含む正極活物質1 molの質量（約97.28 g）で割ると、Coの質量分率は約6.1%となる。','The digits give the atomic ratio of nickel, manganese and cobalt. One mole of LiNi₀.₈Mn₀.₁Co₀.₁O₂ contains 0.1 mol of cobalt, about 5.89 g. Dividing by the mass of one mole of the full compound, about 97.28 g, gives a cobalt mass fraction of about 6.1%.'),
         atomic+' · '+doe,
         t('LFPの理想式にはNiもCoも現れない。一方で鉄、リン、リチウムを使う。材料を置き換えると、必要な資源の組合せも変わる。','Ideal LFP contains neither nickel nor cobalt. It requires iron, phosphorus and lithium. Changing chemistry shifts the mix of resources required.')],
        [t('同じ距離を走る電池で比べるには','Comparing batteries for the same driving range'),
         t('IEAの2025年版は、LFP電池パックのエネルギー密度がNMCに比べ、質量当たりで約5分の1、体積当たりで約3分の1低いと報告した。比較対象はパック全体だ。','The IEA’s 2025 report puts LFP pack energy density about one-fifth lower by mass and one-third lower by volume than NMC. These differences apply to whole packs.'),
         outlook,
         t('車両の電費を固定して比べるなら、同じ使用可能電力量にそろえたい。実際の活物質搭載量に上の質量分率を掛け、パックの使用可能容量で割れば、元素ごとのkg/kWhを比較できる。上の計算だけではこの値は決まらない。','Hold vehicle consumption fixed and match usable energy. Multiply installed active mass by each fraction and divide by usable pack capacity to compare kg/kWh. Composition alone leaves both pack quantities unknown.')]
      ],see:[notes('3-li','Li'),link('https://tools.bussei.jp/tools/composition','Tools · '+t('組成','Composition'))],sources:atomic+' · '+doe+' · '+outlook
    }
  }
}
