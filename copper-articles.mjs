// Paragraph-level references follow the existing article contract. Equations are
// real selectable text. Their variables and assumptions are defined in prose.
const link=(url,title)=>`<a href="${url}">${title} ↗</a>`
const eq=body=>`<span class="cu-eq">${body}</span>`
const ica=(page,where)=>link('https://internationalcopper.org/wp-content/uploads/2026/10/ICA-LCA-Global-Summary-2026.pdf#page='+page,'ICA · Global copper LCA (2026), '+where)
const route=ica(5,'p. 5'),scope=ica(2,'pp. 2, 6–7'),boundary=ica(13,'p. 13')
const allocation=ica(8,'Table 2'),impacts=ica(11,'Table 5, EF 3.1'),scopes=ica(12,'Fig. 6')
const impactDef=ica(9,'Table 3')
const mines=link('https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=77','USGS · Mineral Commodity Summaries 2026 v1.2, Copper, p. 73')
const mill=link('https://capstonecopper.com/wp-content/uploads/2026/03/2025-Q4-Report-to-Shareholders-1.pdf#page=17','Capstone Copper · FY 2025 MD&amp;A, §3.2, Mantos Blancos, table &amp; notes 2–3')
const lab=link('https://doi.org/10.3390/min15111124','Ramírez-Madrid et al. · Minerals 15 (2025), 1124, §§2–3, Figs. 1–2')
const price=link('https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Pink-Sheet-December-2026.pdf#page=2','World Bank · Pink Sheet, December 2026, pp. 2–3, Metals and Minerals')
const estimate=link('https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=76','USGS · MCS 2026 v1.2, Copper, p. 72, 2025e')
const lb=link('https://www.nist.gov/system/files/documents/2025/12/30/appc-26-HB44-20251222.pdf#page=17','NIST · Handbook 44 (2026), Appendix C, p. C-17')
const lme=link('https://www.cochilco.cl/web/download/1002/diciembre-2025/15254/rueda-31-12-2025.pdf','Cochilco · LME, 31 Dec 2025, Promedios')
const fx=link('https://www.federalreserve.gov/releases/g5a/20260105/','Federal Reserve · G.5A, 5 Jan 2026, Japan')
const wire=link('https://doi.org/10.3390/en19246019','Stamoulis et al. · Energies 19 (2026), 6019, Table 5')
const grid=link('https://www.cochilco.cl/web/download/991/2025/15305/emisiones-de-gases-de-efecto-invernadero-asociadas-a-la-mineria-del-cobre-al-ano-2024.pdf#page=14','Cochilco · Emisiones de GEI 2024 (2025), pp. 14–15, SEN &amp; Gráfico 11')
const demand=link('https://www.cochilco.cl/web/download/991/2025/15151/consumo-de-energia-en-la-mineria-del-cobre-actualizacion-ano-2024.pdf#page=27','Cochilco · Consumo energético 2024 (2025), §6.1, Fig. 18')
const intensity=link('https://www.cochilco.cl/web/download/991/2025/15151/consumo-de-energia-en-la-mineria-del-cobre-actualizacion-ano-2024.pdf#page=30','Cochilco · Consumo energético 2024 (2025), §6.3, pp. 30–32, Fig. 23')
const romania=link('https://doi.org/10.3390/su182211507','Cujba et al. · Sustainability 18 (2026), 11507, case study &amp; conclusions')
const ew=link('https://doi.org/10.3390/min15090957','Naidoo &amp; Sole · Minerals 15 (2025), 957, §1, Eqs. 1–3')
const cheng=link('https://doi.org/10.1016/j.seppur.2024.128914','Cheng et al. · Separation and Purification Technology 354 (2025), 128914, abstract')
const constants=link('https://www.bipm.org/documents/20126/41483022/SI-Brochure-9.pdf#page=125','BIPM · SI Brochure v4.01 (2026), §2.2')+' · '+link('https://ciaaw.org/abridged-atomic-weights.htm','CIAAW · Abridged Standard Atomic Weights 2024, Cu')
export function copperArticles(en,t,notes){
  const feature=(slug,title)=>link('/'+(en?'en/':'')+slug+'/',title)
  const conductor=feature('wire',t('同じ抵抗の銅線とアルミ線','Comparing wires at equal resistance'))
  const cu=notes('29-cu','Cu')
  return {
    atlas:{
      question:t('銅1 kgを得るには、鉱石が何kg必要か。鉱山と製錬所が別の国にあるとき、同じ銅はどう数えられるか。','How much ore yields a kilogram of copper? Follow the metal from a Chilean mill to the world’s refineries.'),
      lead:t('銅を1 kg集めるために、200 kgの岩石を砕く。それでも銅が足りないことがある。鉱石に含まれる銅の割合、すなわち品位が0.50%なら、200 kgの中にはちょうど1 kgの銅がある。ところが、選鉱で回収できる割合が90%なら、精鉱に移るのは900 gだけだ。残りの100 gはどこへ行くのか。銅を含む粒子の行方を追うと、世界地図に載る「生産量」の意味も変わって見える。','Crush 200 kg of rock grading 0.50% copper and there is exactly 1 kg of copper in the feed. Recover 90% of it at the mill and just 900 g reports to the concentrate. Where did the other 100 g go? Following the particles that carry the metal helps explain what a country’s copper output measures on the map.'),
      refs:t('導入は仮定した品位と回収率による試算。工程の根拠','Illustrative grade and recovery. Process description')+' · '+route,
      balance:t('銅1 kgを精鉱に回収するまで','Recovering 1 kg of copper in concentrate'),
      demo:t('品位を0.50%から0.25%に下げたとき、回収率を高めるだけで同じ鉱石量に戻せるだろうか。','Halve the grade from 0.50% to 0.25%. Can better recovery alone keep the ore requirement unchanged?'),
      basis:t('乾燥質量で計算。棒の長さは同じ回収率で必要な鉱石量に比例する。設定値は説明用で、特定鉱山の実績ではない。','Dry masses. Bar lengths compare required ore at a common recovery. Settings are illustrative and do not represent a specific mine.'),
      basisRefs:mill+' · '+route,
      sections:[
        [t('鉱石と精鉱をつなぐ二つの収支','Two balances connect ore and concentrate'),
         t('鉱山から届いた鉱石を砕き、銅鉱物の多い粒子を集めたものが精鉱、残る側が尾鉱である。水や薬剤の出入りを除き、乾いた固体がこの二つに分かれるとしよう。原鉱、精鉱、尾鉱の質量をそれぞれ F、C、T、銅の質量分率を f、c、t と書く。固体の総量と、その中の銅にはそれぞれ保存則が成り立つ。','Grinding and separation split the ore into a stream enriched in copper minerals and a residue called tailings. Consider two dry solids streams, ignoring added water and reagents. Let F, C and T be the masses of feed, concentrate and tailings, and f, c and t their copper mass fractions. Both the solids and the copper in them must balance.')+eq('F = C + T　　Ff = Cc + Tt'),
         route+' · '+t('二産物の質量保存から導出','Derived by conserving solids and copper'),
         t('銅回収率 R は、原鉱中の銅のうち精鉱に入った割合で、R = Cc/(Ff) と定義する。精鉱中に欲しい銅の質量を m とおけば、必要な原鉱量は次式になる。0.50%を代入する際は0.005に直す。回収率を90%に保って品位を半分にすると、同じ量の銅を得るのに必要な鉱石は222.2 kgから444.4 kgになる。元の鉱石量で賄うには回収率が180%必要になる。選鉱をどれほど改善しても、原鉱中の銅の総量が上限になる。','Copper recovery R = Cc/(Ff) is the fraction of the copper in the feed that reaches the concentrate. Write m for the desired mass of copper in that concentrate. Enter a grade of 0.50% as 0.005. At 90% recovery, halving the grade doubles the required feed from 222.2 to 444.4 kg per kilogram of recovered metal. Keeping feed unchanged would require 180% recovery. Even perfect separation cannot supply more copper than the ore contains.')+eq('F = m/(f R) = 1/(0.005 × 0.90) ≈ 222.2 kg'),
         t('上式で m = 1 kg とした計算','Evaluated at m = 1 kg')+' · '+mill],
        [t('精鉱は4 kg、尾鉱には銅が111 g残る','Four kilograms of concentrate leave 111 g of copper behind'),
         t('乾式製錬に送る銅精鉱の典型的な品位は20〜30%である。計算例では25%と置こう。銅1 kgを含む乾燥精鉱は4 kgだから、約222.2 kgの原鉱から約218.2 kgの尾鉱が出る。原鉱に含まれた銅は約1.111 kg。そのうち約0.111 kgが尾鉱へ移り、尾鉱の銅品位は約0.051%になる。','Concentrates for smelting typically grade 20–30% copper. At an assumed 25%, 4 kg of dry concentrate carries 1 kg of copper. From 222.2 kg of feed, this leaves about 218.2 kg of tailings. The feed contained about 1.111 kg of copper, so approximately 0.111 kg remains in the tailings at a grade of about 0.051%.')+eq('t = (Ff − Cc)/(F − C) ≈ 0.000509'),
         route+' · '+t('乾燥精鉱品位25%の計算例','Worked example at 25% Cu on a dry basis'),
         t('地図の数字を使うときは、銅をどの段階で量ったかが重要になる。精鉱からは、溶錬と転炉で粗銅をつくり、精製して陽極板に鋳造する。電解精製で陰極に析出した純度約99.99%の銅が電気銅だ。精鉱から電気銅までの銅の実収率を y とすれば、最終製品中の銅1 kgに必要な原鉱は 1/(f R y) kg になる。図はこの y を見積もる手前で止めている。','A mine and a refinery weigh copper at different points. Smelting and converting produce blister copper, subsequently refined and cast into anodes. Electrorefining deposits copper of about 99.99% purity on the cathode. If the fraction of concentrate copper reaching the cathode is y, feed per kilogram of copper in the final product becomes 1/(f R y) kg. The chart stops at the mill and makes no assumption about y.'),
         route],
        [t('チリの操業報告を電卓で検算する','Reconstructing a Chilean mill’s annual output'),
         t('チリ北部のマントス・ブランコス鉱山では、2025年に選鉱場が729万3,000 tを処理した。事業者の年次報告には、銅品位0.93%、回収率80.7%、精鉱中の銅生産量54,793 tとある。処理量を銅生産量で割ると、銅1 kg当たり約133.1 kgだ。前年は586万6,000 tから37,744 tを回収しており、同じ割り算で約155.4 kgとなる。','At Mantos Blancos in northern Chile, the mill treated 7.293 million tonnes in 2025. Capstone Copper reported a grade of 0.93%, recovery of 80.7% and 54,793 tonnes of copper in concentrate. Dividing throughput by recovered metal gives 133.1 kg of ore per kilogram of copper. In 2024 the mill recovered 37,744 tonnes from 5.866 million tonnes, or 155.4 kg of ore per kilogram of copper.'),
         mill,
         t('一方、表の三つの値を掛けると約54,735 tとなり、公表値より約58 t少ない。脚注3によれば品位と回収率は精鉱生産から推定され、過去分の精算の影響も受けうる。表示桁の丸めでも差が出る。三つの独立した測定で生産量を検証したとは言えない。さらに別系統で生産した電気銅7,126 tを足すと、選鉱場の原料と製品の対応まで崩れる。','Multiplying the three displayed inputs gives about 54,735 tonnes, some 58 tonnes below reported output. Footnote 3 says that grade and recovery were estimated from concentrate production and may reflect prior settlements. Display rounding can also cause a difference. This is a consistency check with dependent inputs. Adding the 7,126 tonnes of cathodes from a separate route would break the match between mill feed and product.')+eq('7,293,000 × 0.0093 × 0.807 ≈ 54,735 t'),
         mill],
        [t('泡を小さくしても回収率が上がらない鉱石','When smaller bubbles hinder recovery'),
         t('浮遊選鉱では、銅鉱物の表面を水になじみにくくして、気泡に付着させて回収する。微細な粒子に泡が付きやすくなるなら、ナノバブルを加えれば回収率は上がるだろうか。Ramírez-Madridらはチリ産の硫化鉱2試料を、容量2.7 Lの浮選機、固体濃度30質量%、調整時のpH 9.5という条件で調べた。','Flotation exploits differences in surface wettability. Collectors help copper minerals attach to air bubbles. If very fine particles are difficult to collect, could adding nanobubbles help? Ramírez-Madrid and colleagues tested two Chilean sulphide ores in a 2.7 L cell at 30% solids by mass, adjusting the pulp to pH 9.5 during conditioning.'),
         lab,
         t('粘土鉱物が3.8%の試料では銅の最大回収率が7.86ポイント上がったが、13.2%の試料では最終回収率が約5ポイント下がった。著者らは、粘土の微粒子が鉱物表面を覆い、気泡が付きにくくなった可能性を挙げる。原鉱の銅品位も0.55%と0.73%で異なる。同じ鉱石に粘土を段階的に加え、精鉱品位をそろえて回収率を測れば、粘土の影響をさらに絞り込める。','For the sample with 3.8% clay, maximum copper recovery rose by 7.86 percentage points. At 13.2% clay, final recovery fell by about five points. The authors propose that fine clay coated mineral surfaces, hindering attachment. Feed grades also differed, at 0.55% and 0.73% Cu. To isolate clay content, one could add controlled amounts of clay to a single ore and compare recovery at a matched concentrate grade.'),
         lab+' · '+t('末尾は追加実験の提案','The last sentence proposes a follow-up experiment')]
      ],
      sources:[mines,mill,lab,route].join('<br>')
    },
    'copper-price':{
      question:t('銅の国際価格が約9%上がった年、円で見た材料費も9%上がったのだろうか。','Copper rose by nearly 9% in dollars. How much of that rise reached a buyer paying in yen?'),
      lead:t('長さ100 m、断面積2 mm²の銅線を1本用意する。中の銅だけならいくらになるか。2025年の国際価格と為替の年平均から試算すると約2,666円。前年と同じ寸法でも約185円高い。円高が進まなければ、差はさらに大きかった。さらに、同じ電気抵抗を実現するアルミ線に替えると、必要な断面積は増えるのに金属代は約357円になる。この差額のうち、設計変更にいくらまで使えるだろう。','Take a 100 m copper conductor with a cross-section of 2 mm². The metal alone costs about ¥2,666 at the 2025 annual average copper price and exchange rate, up about ¥185 on the same dimensions a year earlier. Currency movements softened the rise. Aluminium needs a larger cross-section to match the resistance, yet the equivalent metal costs only about ¥357. How much of the difference could a designer spend on changing the assembly?'),
      refs:price+' · '+fx+' · '+wire,
      figure:t('銅とアルミで電線の金属代を比べる','Compare the metal cost of two conductors'),
      guide:t('長さと銅線の断面積を決めると、同じ長さ・直流抵抗になるアルミ線の断面積を計算する。年を切り替えて同じ設計の費用を比べてみよう。','Set the length and copper cross-section. The chart sizes an aluminium conductor for the same length and DC resistance. Change the year to price an unchanged design.'),
      caption:t('価格はロンドン金属取引所（LME）系の米ドル建て年平均。為替はニューヨーク正午の対米ドル円相場の年平均。小数表示は計算結果で、購入価格の精度を表さない。','Prices use annual LME-based dollar benchmarks. Exchange rates average daily noon buying rates in New York. Display precision is for reproducing the calculation.'),
      credit:price+' · '+fx+' · '+wire,
      sections:[
        [t('同じ2025年の銅価が二つある','Two prices for the same year'),
         t('米国地質調査所の銅の統計を開くと、LMEのグレードA現物の欄に「440」とある。単位は米セント毎ポンドで、列見出しに小さく付いた e は推計を意味する。1 lb は0.45359237 kgなので、1 kg当たりに直せば約9.70米ドルだ。ところが世界銀行の2026年12月版の価格表では、2025年の銅は1 t当たり9,947米ドル、すなわち1 kg当たり9.947米ドルとなる。','The US Geological Survey lists 440 for LME Grade A cash copper in 2025. The unit is US cents per pound and the superscript e marks an estimate. Since one pound is 0.45359237 kg, that converts to about US$9.70 per kg. The World Bank’s December 2026 table gives an annual average of US$9,947 per metric tonne for 2025, or US$9.947 per kg.')+eq('440 × 0.01 ÷ 0.45359237 ≈ 9.700 USD/kg'),
         estimate+' · '+lb+' · '+price,
         t('そこで、チリ銅委員会が12月31日に公表した相場表の年初来平均を確認する。451.095米セント毎ポンドで、同じ換算をすると約9.945米ドル/kgになる。世界銀行の年平均に近い。集計日や休日の扱いまで同じとは限らないが、通年の価格を比較する目的には、銅とアルミが同じ表に並ぶ世界銀行の年平均を使うことにした。','An independent check comes from the Chilean Copper Commission’s 31 December bulletin. Its year-to-date LME average of 451.095 US cents per pound converts to about US$9.945 per kg, close to the World Bank figure. Trading calendars and averaging conventions can differ. For a full-year comparison the World Bank table provides both metals on a common basis.'),
         lme+' · '+price],
        [t('円高は銅の値上がりをいくら相殺したか','How much did a stronger yen offset?'),
         t('銅1 kgのドル価格を P、1ドル当たりの円を E とすると、円換算額は PE である。2024年は9.142ドルと151.4551円で約1,385円、2025年は9.947ドルと149.5686円で約1,488円。ドル価格が8.8%上がる間に、1ドルを買うのに必要な円は減ったため、円換算額の上昇率は7.5%にとどまる。','Write P for dollars per kilogram and E for yen per dollar. The yen value is PE. In 2024 the two inputs were 9.142 and 151.4551, giving about ¥1,385/kg. In 2025 they were 9.947 and 149.5686, giving about ¥1,488/kg. Copper gained 8.8% in dollars, but buying a dollar took fewer yen, leaving a 7.5% rise in the yen estimate.'),
         price+' · '+fx,
         t('増加額を分解するには、どちらを先に変えるかという問題がある。先に価格を変える計算と、先に為替を変える計算の平均を取ろう。下の式でバーは2年の値の算術平均、Δは2025年から2024年を引いた差を表す。展開すると交差項が消え、銅価の寄与はプラス121.16円、為替の寄与はマイナス18.01円となる。これは金額の変化を配分したもので、相場変動の原因までは特定しない。','Changing the price before the exchange rate gives a different split from changing it afterwards. Average the two orders. A bar denotes the arithmetic mean of the two annual observations and Δ denotes 2025 minus 2024. Expanding the products recovers the exact difference. The metal contributes +¥121.16/kg and the currency −¥18.01/kg before rounding the sum. The split attributes a change in value without explaining what moved either market.')+eq('Δ(PE) = Ē ΔP + P̄ ΔE ≈ 103.16 JPY/kg'),
         t('年平均どうしの積を差分分解。各項の丸めは最後に行った。','Symmetric decomposition using unrounded terms.')+' · '+fx],
        [t('年平均を掛けても、仕入れ台帳と合わない理由','Why the purchase ledger will differ'),
         t('毎日同じ量を買う場合でも、同じ取引日の銅価と為替を掛けてから平均する計算と、それぞれを平均してから掛ける計算には差が出る。両者の差は共分散である。銅の高い日に円安が重なりやすいときは、平均どうしの積では円の負担を小さく見積もる。ここでいう共分散は、共通の観測日数で割った値とする。','Even with equal daily purchases, averaging daily yen prices can differ from multiplying two averages. The difference is the covariance, calculated over the same trading dates and divided by the number of dates. When expensive copper tends to coincide with a weaker yen, multiplying the averages understates the yen burden.')+eq('mean(PE) = mean(P) mean(E) + Cov(P, E)'),
         t('共通の日付で定義した算術平均の恒等式。公表年平均だけでは共分散は求まらない。','Identity for matched dates. Annual means alone do not identify covariance.')+' · '+price+' · '+fx,
         t('例えば二日間の銅価が8ドルと12ドル、為替が140円と160円なら、平均どうしの積は1,500円だ。同じ順番で取引すれば平均は1,520円、為替だけ順番を逆にすれば1,480円となる。実際には購入量も日によって変わる。伝票で検証するときは、約定ごとの数量を重みにして、地金の代金と加工賃、運賃、税を分けて集計したい。','Suppose the two daily prices are US$8 and US$12, and the exchange rates are 140 and 160. Multiplying means gives ¥1,500. Matching them in that order gives ¥1,520, while reversing the rates gives ¥1,480. In a procurement study, weight each trade by quantity and separate the invoices for metal, fabrication, freight and tax.'),
         t('二日間の数値は共分散を説明するための仮定。','Illustrative two-day example with assumed prices and rates.')],
        [t('重さをそろえるか、抵抗をそろえるか','Equal mass or equal resistance?'),
         t('電線の設計で欲しいのは、決められた距離に電流を流せる導体である。均一な導体の長さ L、断面積 A、電気抵抗率 ρ、密度 d を使うと、抵抗は R = ρL/A、質量は m = dAL となる。断面積を消去すると、同じ長さと抵抗で必要な質量を決める材料の指標は密度と抵抗率の積になる。単位質量当たりの価格 p を掛ければ金属代 K が得られる。','A wire must carry current over a specified distance. For a uniform conductor of length L, area A, resistivity ρ and density d, resistance is R = ρL/A and mass is m = dAL. Eliminating area shows that the product of density and resistivity determines the mass for a given length and resistance. Multiplying by price per mass p gives the metal cost K.')+eq('m = dρL²/R　　K = p dρL²/R'),
         wire+' · '+t('一様な直線導体、直流、温度一定','Uniform straight conductors at fixed temperature under DC'),
         t('20℃の代表値として銅とアルミの抵抗率をそれぞれ1.68 × 10⁻⁸、2.82 × 10⁻⁸ Ω m、密度を8,960、2,700 kg/m³とする。銅線100 m、2 mm²の抵抗は0.84 Ω、質量は1.792 kg。同じ抵抗ならアルミの断面積は約3.36 mm²まで増えるが、質量は約0.906 kgに減る。アルミの単価が銅の約1.98倍になるところで、初めて金属代が等しくなる。','Representative resistivities at 20 °C are 1.68 and 2.82 in units of 10⁻⁸ Ω m, and densities are 8,960 and 2,700 kg/m³ for copper and aluminium, respectively. The 100 m, 2 mm² copper conductor weighs 1.792 kg and has a resistance of 0.84 Ω. Aluminium needs about 3.36 mm² but weighs just 0.906 kg. Equal metal cost would require aluminium to cost about 1.98 times as much per kilogram as copper.'),
         wire+' · '+t('損益分岐の単価比は質量比の逆数','Break-even price ratio equals the inverse mass ratio')],
        [t('差額2,309円は設計変更の予算になるか','A ¥2,309 allowance for redesign?'),
         t('2025年のアルミ地金の年平均は1 t当たり2,632米ドル。両方の導体に同じ為替を使うと差額は約2,309円となる。ただし、アルミを丸線にしたときの直径は銅の約1.30倍になる。断面積比の平方根を取った値だ。既存の配線経路を通せなければ、絶縁被覆やコネクターの設計から見直す費用が加わる。','The 2025 aluminium benchmark was US$2,632 per tonne. At a common exchange rate the metal cost difference is about ¥2,309. For circular wires, however, the required aluminium diameter is about 1.30 times the copper diameter, the square root of the area ratio. A tight routing space may require redesigned insulation and connectors.'),
         price+' · '+wire,
         t('さらに、同じ電流 I と抵抗 R なら導体の発熱 I²R は等しいが、端子との接合部は別に評価する必要がある。実験で比較するなら、実際の端子を付けて熱サイクル前後の接合抵抗を四端子法で測り、温度上昇と組立費も記録する。抵抗と温度の許容範囲を満たした試料どうしで、追加費用が差額を超えるか。そこまで調べて初めて、地金の安さが製品に残る条件が分かる。','At the same current I and resistance R the two conductors dissipate equal power I²R. Their joints deserve a separate test. Fit the intended terminals and measure joint resistance with four terminals before and after thermal cycling. Record temperature rise and assembly cost. Among samples that satisfy the resistance and temperature limits, does the additional cost consume the saving on metal?'),
         wire+' · '+t('熱サイクルと費用の比較は検証案','Proposed thermal-cycling and cost comparison')]
      ],
      see:[conductor,feature('prices',t('白金族の価格','Platinum-group metal prices')),cu],
      sources:[price,fx,estimate,lme,lb,wire].join('<br>')
    },
    'copper-footprint':{
      question:t('同じ報告書に載る「3.64」と「3.52」。電気銅の温室効果ガス排出量を引用するなら、どちらを使うべきか。','One copper report gives both 3.64 and 3.52. Which figure belongs in an estimate of greenhouse gas emissions?'),
      lead:t('長さ100 m、断面積2 mm²の銅線には、銅が約1.792 kg含まれる。この量の電気銅を工場から出荷するまでの気候変動への影響は、国際銅協会（ICA）の産業平均を使うと約6.52 kg CO₂eとなる。工場の煙突でこれだけの二酸化炭素を測ったわけではない。鉱山で使う軽油や、購入した電気の発電時に出る温室効果ガスまで、製品1 kgに割り当てた結果である。では、電源が変わると何が減るのか。','A 100 m copper conductor with a 2 mm² cross-section contains about 1.792 kg of copper. Producing that much cathode up to the factory gate represents around 6.52 kg CO₂e at the International Copper Association (ICA) industry average. The estimate follows fuel burned at mines and emissions from generating purchased electricity, among other inputs. How much can a change in power supply affect the result?'),
      refs:wire+' · '+impacts+' · '+scope,
      figure:t('電力量を固定して電源の効果を調べる','Isolate the effect of the power supply'),
      guide:t('銅1 kg当たりの電力量を仮定し、チリの電力系統の排出係数を年ごとに切り替える。棒は電力の供給に伴う間接排出量を示す。','Choose an electricity requirement per kilogram and change the year of the Chilean grid factor. Each bar isolates indirect emissions from electricity.'),
      caption:t('2018〜2024年の全国電力系統の年平均係数を使用。初期値2.2 kWh/kgは電解採取の文献値を参考にした例。ICAの集計結果にこの排出量を加えると電力分が重複しうる。','Annual national grid factors for 2018–24. The default 2.2 kWh/kg illustrates an electrowinning load. Adding these results to ICA totals could double count electricity.'),
      credit:grid+' · '+ew,
      sections:[
        [t('銅1 kgの境界を工場の門に置く','Draw the boundary at the cathode factory gate'),
         t('ICAの2026年版ライフサイクル評価は、参加企業の30鉱山、40製錬所の2023年の操業データを使う。調査対象の電気銅は560万t。鉱石を出発点とする一次原料のほか、スクラップなどの二次原料も含む。乾式と湿式の両経路を扱い、純度99.99%以上の電気銅が工場を出るところを評価の終点とした。','ICA’s 2026 life cycle assessment uses 2023 operating data from 30 mines and 40 smelters belonging to participating companies. The study covers 5.6 million tonnes of cathode. Both primary feed from mining and secondary materials such as scrap enter the model. It includes pyrometallurgical and hydrometallurgical routes and ends when cathode of at least 99.99% purity leaves the factory.'),
         scope,
         t('表5で選ぶのは電気銅の列と、気候変動の合計を示す行との交点だ。製品1 t当たり3,638.01 kg CO₂eを1,000で割ると、1 kg当たり約3.64 kg CO₂eとなる。CO₂eはメタンなどの影響も含めて二酸化炭素の質量に換算した量だ。冒頭の6.52 kgは、伸線の歩留まりを100%とした材料分で、伸線や焼鈍、被覆、使用後の処理を含まない。','Read the cathode column and the total climate change row of Table 5. The value of 3,638.01 kg CO₂e per tonne becomes about 3.64 per kilogram. CO₂e expresses the climate effects of different gases, including methane, as an equivalent mass of carbon dioxide. The opening estimate assumes no metal loss in drawing. Drawing energy, annealing, insulation and end-of-life treatment lie outside that estimate.')+eq('1.792 × (3,638.01 / 1,000) ≈ 6.52 kg CO₂e'),
         impactDef+' · '+impacts],
        [t('3.52に電力の比率を掛けてよいか','Which total can be split by scope?'),
         t('同じ表の化石由来分は3,515.23 kg CO₂e/t。図6の中央にある3.52 kg CO₂e/kgは、この値を丸めたものだ。合計との差は電気銅1 kg当たり約0.123 kg CO₂eある。合計と化石由来分の区別を落とすと、同じ資料から二通りの答えが出てしまう。差額をすべて特定のガスや工程に帰属させるだけの内訳は、この表にはない。','Table 5 also gives 3,515.23 kg CO₂e per tonne for fossil climate change. This rounds to the 3.52 per kilogram in Figure 6. The total exceeds it by about 0.123 kg CO₂e per kilogram of cathode. Keeping the indicator name alongside the number resolves the apparent conflict. The table alone cannot assign that entire difference to one gas or operation.'),
         impacts+' · '+scopes,
         t('図6は化石由来分を、自社での直接排出22%、購入電力に伴う排出27%、それ以外のサプライチェーンでの間接排出51%に区分する。購入電力分の概算は約0.95 kg CO₂e/kgだ。報告書が別に記す電力消費の寄与「30%超」とは集計の切り口が違う。例えば購入した薬品の製造にも電気を使うが、その発電分は、薬品を買った会社の購入電力には入らない。','Figure 6 divides the fossil result into direct emissions (22%), purchased electricity (27%) and other indirect supply-chain emissions (51%). The rounded shares imply about 0.95 kg CO₂e/kg from purchased electricity. Elsewhere the report attributes over 30% to electricity use. The classifications differ. For instance, power used to make a purchased reagent enters the buyer’s supply chain without appearing on the buyer’s electricity bill.')+eq('3.51523 × 0.27 ≈ 0.95 kg CO₂e/kg'),
         scopes+' · '+ica(10,'p. 10, Study results')],
        [t('電力使用量が変わらなくても排出量は動く','Emissions can fall at constant electricity use'),
         t('銅1 kgの製造工程で消費する電力量を W、電力1 kWh当たりの排出係数を k とすれば、間接排出量は Wk である。チリの全国電力系統では、係数が2018年の0.4187から2024年の0.2017 kg CO₂e/kWhへと約52%低下した。途中の2021年は前年より上がっており、毎年同じ割合で減ったわけではない。','For electricity use W and a grid emissions factor k per kilowatt-hour, indirect emissions are Wk. Chile’s national factor fell from 0.4187 in 2018 to 0.2017 kg CO₂e/kWh in 2024, a drop of about 52%. The decline was uneven. In 2021 the factor rose relative to 2020.'),
         grid,
         t('同じ電解槽が銅1 kgにつき2.2 kWh使い続けたと仮定しよう。電力由来の排出量は約0.92 kgから0.44 kgへ減る。約0.48 kgの差は系統の変化だけで生じ、電解槽の効率は変わっていない。設備の省エネ効果を評価するなら、逆に係数を固定し、交換前後の電力量を同じ量の銅について比較する。','Hold electrowinning electricity at 2.2 kWh per kilogram. The power-related estimate falls from about 0.92 to 0.44 kg CO₂e. The grid accounts for all of the 0.48 kg difference even though cell efficiency is unchanged. To isolate a retrofit, hold the grid factor fixed instead and compare energy inputs for equal masses of copper before and after the change.')+eq('ΔG = W Δk = 2.2 × (0.2017 − 0.4187) = −0.4774 kg CO₂e'),
         grid+' · '+ew],
        [t('チリの年間排出量を別の報告書から再現する','Reproducing a national total across two reports'),
         t('チリ銅委員会のエネルギー報告書によると、2024年の銅鉱業の電力使用量は102,307 TJだった。1 GWhは3.6 TJなので、約28,419 GWhに相当する。これに同年の排出係数を掛けると、別に刊行された温室効果ガス報告書の間接排出量5,732 kt CO₂eを表示桁まで再現できる。','Cochilco’s energy report puts electricity consumption in Chilean copper mining at 102,307 TJ in 2024. At 3.6 TJ per GWh, this is about 28,419 GWh. Multiplication by the annual grid factor reproduces the 5,732 kt CO₂e indirect total in its separate greenhouse gas report to the reported precision.')+eq('(102,307 / 3.6) × 0.2017 ≈ 5,732 kt CO₂e'),
         demand+' · '+grid,
         t('二つの報告は共通の電力統計を使うので、この一致が確かめるのは単位と集計手順である。単一鉱山の改善策を探るには工程別に見る必要がある。ルーマニアのロシア・ポイエニ鉱山を扱ったCujbaらの推計では、積み込みが採鉱段階の排出量の42.3%を占めた。ただし工程別の値には他鉱山の資料による推定を含む。この割合を世界の電気銅に当てはめることはできない。','Because both reports draw on the same electricity statistics, the agreement checks the units and aggregation. Decisions at one mine call for a process breakdown. In a study of Romania’s Roșia Poieni mine, Cujba and colleagues attributed 42.3% of modelled mining emissions to loading. Their estimates draw partly on evidence from other mines. That share cannot be applied to the global cathode result.'),
         grid+' · '+romania],
        [t('金や硫酸も生まれる製錬所で、銅の負担をどう決めるか','Sharing burdens with gold and sulphuric acid'),
         t('銅の電解精製では陽極から溶けずに残る金などが沈み、陽極泥として集まる。銅と貴金属の両方を得る工程の負荷を、どちらの製品にいくら配分するか。ICAはこの貴金属について10年平均価格を用いた経済配分を採用した。銅とモリブデンの精鉱には金属含有量による配分を、硫酸や蒸気には代替される生産まで評価対象に入れるシステム拡張を用いた。','In electrorefining, precious metals such as gold can report to the anode slimes. How much of the shared process burden belongs to copper? ICA uses economic allocation based on ten-year average prices for those precious metals. Copper and molybdenum concentrates use metal content by mass. Sulphuric acid and steam are handled through system expansion, which accounts for displaced production.'),
         allocation+' · '+route,
         t('銅と金だけの仮想工程で、販売額をそれぞれ V とすれば、銅の配分率は下式になる。販売額比が9対1から8対2に変わると、同じ設備、同じ排出量でも銅に付く負担は90%から80%に下がる。調達先の数値を比較する前に、副産物を同じ方法で扱って再計算したときも差が残るかを調べたい。排出量そのものが減ったのか、配分が変わったのかを見分けるためだ。','Consider a hypothetical process selling only copper and gold, with sales values V. If the revenue split shifts from 9:1 to 8:2, copper receives 80% rather than 90% of the same burden. Before comparing suppliers, recalculate their results with a common treatment of co-products. Does the difference survive when the allocation method is held fixed?')+eq('a<sub>Cu</sub> = V<sub>Cu</sub> / (V<sub>Cu</sub> + V<sub>Au</sub>)'),
         allocation+' · '+boundary+' · '+t('販売額比は説明用の仮定','Illustrative sales shares')]
      ],
      see:[feature('byproducts',t('銅の副産物','Co-products of copper')),feature('steel',t('水素製鉄と排出量','Hydrogen and steelmaking')),conductor],
      sources:[scope,allocation,impacts,scopes,grid,demand,romania].join('<br>')
    },
    'copper-energy':{
      question:t('電解槽の電圧を0.10 V下げると、銅1 kg当たり何Whを節約できるだろうか。','How many watt-hours per kilogram of copper could a 0.10 V reduction in cell voltage save?'),
      lead:t('電気銅1 kgについて、ある報告書には41.84 MJ、電解採取の論文には約2.2 kWhという数字が出てくる。後者を換算すると7.92 MJ。差し引いた約34 MJは、鉱石を砕くのに使ったエネルギーだろうか。答えを出すには、電解槽につないだ電力計が数える量と、資源の採取まで遡って数える量を分ける必要がある。まずは、銅原子一つを取り出すために流れる電子の数から考えよう。','A life cycle report gives 41.84 MJ per kilogram of copper cathode. A paper on electrowinning quotes about 2.2 kWh, or 7.92 MJ. Did crushing the ore use the remaining 34 MJ? A meter at a cell and an inventory of fossil resources track different quantities. To see what the electricity meter can tell us, start with the electrons needed to deposit a single atom.'),
      refs:impacts+' · '+impactDef+' · '+ew,
      figure:t('槽電圧と電流効率から電力量を求める','From cell voltage and current efficiency to energy'),
      guide:t('硫酸酸性の水溶液から銅1 kgを析出させる。電圧だけを変えたとき、必要な電気量と電力量のどちらが変わるか、二つの表示を比べてみよう。','Deposit 1 kg of copper from acidic sulphate solution. Vary voltage alone and compare charge in ampere-hours with energy in kilowatt-hours.'),
      caption:t('電圧と電流効率は計算条件。電解槽に供給する直流電力量だけを求める。整流器の損失、循環ポンプ、温度維持のエネルギーは別途必要になる。','Voltage and current efficiency are assumptions. The model counts DC energy delivered to the cell. Rectifier losses, circulation pumps and temperature control are outside this boundary.'),
      credit:constants+' · '+ew,
      sections:[
        [t('1 kgの銅を析出させる電気量','The charge required to deposit 1 kg'),
         t('鉱石から銅を溶かし出し、溶媒抽出で銅を濃縮した液から、電気を使って金属銅を取り出す。これが電解採取である。二価の銅イオンが陰極で電子を二つ受け取ると、銅原子が一つ析出する。銅1 molについては電子2 molが必要だ。ファラデー定数 F は電子1 molの電荷の大きさで、電気素量とアボガドロ定数の積から約96,485 C/molになる。','Leaching transfers copper into solution and solvent extraction concentrates it. Electrowinning recovers metal from the resulting electrolyte. At the cathode a divalent copper ion accepts two electrons to form a copper atom. A mole of copper therefore takes two moles of electrons. The magnitude of the charge on one mole of electrons is the Faraday constant F, about 96,485 C/mol from the elementary charge and the Avogadro constant.')+eq('Cu²⁺ + 2e⁻ → Cu　　F = e N<sub>A</sub>'),
         route+' · '+ew+' · '+constants,
         t('銅のモル質量 M を0.063546 kg/molとすると、1 kgは約15.74 molに当たる。銅の質量 m と銅イオンの価数 z から求めた理論電気量 Q₀ は約304万C。1 Aの電流を1時間流したときの電気量は3,600 Cなので、約844 Ahになる。ここまでは、電圧を一度も使っていない。電子をいくつ渡すかだけで決まる量だからだ。','Using a molar mass M of 0.063546 kg/mol, a kilogram contains about 15.74 mol. For mass m and charge number z, the theoretical charge Q₀ is about 3.04 million coulombs. A current of one ampere for one hour carries 3,600 coulombs, giving roughly 844 Ah. No voltage enters this calculation. It counts the electrons transferred to copper ions.')+eq('Q₀ = z F m/M ≈ 3.037 × 10⁶ C ≈ 843.5 Ah'),
         constants+' · '+ew],
        [t('同じ電気量でも、電圧が違えば電力量は変わる','Voltage sets the work per unit charge'),
         t('通電した電気量のうち銅の析出に有効だった割合を電流効率 η と定義する。短絡や副反応で銅の析出に使われない電流があれば、実際に流す電気量は Q₀/η に増える。一定の槽電圧 U では、1 Cの電荷を移動させるために U Jの仕事をする。したがって、電気量に電圧を掛けて初めて、電力量がジュールで求まる。1 kWhは360万Jだから、kWhで表すと次式になる。','Current efficiency η is the fraction of charge that deposits copper. Short circuits and competing reactions can increase the required charge to Q₀/η. At a constant cell voltage U, transferring a coulomb requires U joules of work. Multiplying voltage by charge yields energy. Dividing the result in joules by 3.6 million converts it to kilowatt-hours.')+eq('W [kWh] = U z F m / (3.6 × 10⁶ η M)'),
         constants+' · '+ew,
         t('槽電圧2.00 V、電流効率90%と仮定すると、銅1 kgに約937.3 Ah、電力量にして約1.875 kWhが必要になる。電流効率を保ったまま1.90 Vで運転できれば、差は約93.7 Whだ。ところが、電圧を下げたときに効率も85.5%まで落ちると、U/η は元の値に戻る。電圧計だけでは省エネの成否を判定できない理由である。','At 2.00 V and an assumed 90% efficiency the cell requires about 937.3 Ah, or 1.875 kWh, per kilogram. Reducing the voltage to 1.90 V at unchanged efficiency saves about 93.7 Wh. But if efficiency falls to 85.5%, U/η returns to its starting value. A voltmeter alone cannot establish an energy saving.')+eq('2.00 / 0.900 = 1.90 / 0.855'),
         t('電流効率の変化は比較のための仮定。','Illustrative efficiencies for a break-even calculation.')+' · '+constants],
        [t('陰極が同じでも、陽極が変わる','Same cathode reaction, different anodes'),
         t('硫酸酸性の電解採取では、陽極で水が酸化されて酸素を生じる。NaidooとSoleの総説が示す標準電極電位から、標準状態で必要な可逆電圧の大きさは約0.89 Vになる。実際の槽では反応を進めるための過電圧、とくに陽極の酸素発生に伴う過電圧に加え、電解液や接続部での電圧降下もある。','In acidic sulphate electrowinning, water is oxidised at the anode to release oxygen. The standard potentials in the review by Naidoo and Sole imply a reversible voltage requirement of about 0.89 V under standard conditions. Operating cells also have kinetic overpotentials, especially for oxygen evolution, and ohmic losses through the electrolyte and electrical connections.')+eq('H₂O → ½ O₂ + 2H⁺ + 2e⁻　　1.23 − 0.34 = 0.89 V'),
         ew,
         t('これに対し、粗銅からつくった陽極を用いる電解精製では、陽極側で銅が溶け出す。両側で銅の酸化還元を行うため、水を酸化する電解採取とは電圧の成り立ちが異なる。総説にある約2.2 MWh/tは電解採取の目安である。電気銅をつくるという共通点だけを理由に、乾式製錬の後の電解精製にこの値を使うと工程を取り違える。','Electrorefining instead dissolves copper from a cast copper anode. Both electrodes then involve the copper redox couple, changing the voltage balance. The review’s figure of about 2.2 MWh/t describes electrowinning. A refinery that treats anodes from a smelter makes the same cathode product through a different electrochemical process. Its electricity requirement must be established separately.'),
         route+' · '+ew],
        [t('銅の価数が変わると、電気量は半分になるか','Can changing valence halve the charge?'),
         t('Chengらは銅とニッケルが約9対1の廃白銅を、塩化コリンとエチレングリコールからなる深共晶溶媒で処理した。銅は塩化物と錯体をつくり、一価の状態で溶ける。陰極で銅原子1個を得るのに必要な電子は一つになる。論文の要旨で報告された条件は浴電圧0.4 V、電流効率99.71%。得られた銅の純度は99.9918質量%だった。','Cheng and colleagues treated waste 90/10 cupronickel in a deep eutectic solvent made from choline chloride and ethylene glycol. Copper dissolved as Cu(I) chloride complexes. Depositing an atom of copper then requires one electron. The abstract reports a bath voltage of 0.4 V, current efficiency of 99.71% and copper purity of 99.9918% by mass.'),
         cheng,
         t('先ほどの式に z = 1 を入れると、銅1 t当たり約169.2 kWh。論文の169.18 kWh/tに近い。価数を2のままにすると約338 kWh/tになり、差は丸めでは説明できない。一方で、この数値と鉱石由来の電解採取を比べて省エネ率を出すこともできない。原料がすでに金属であり、溶媒の調製、加熱、再利用に必要なエネルギーの評価も残る。','With z = 1 the equation gives about 169.2 kWh/t, close to the reported 169.18 kWh/t. Leaving z at two would give about 338 kWh/t, far beyond a rounding difference. This check cannot establish savings against primary electrowinning. The feed is already metallic, and preparing, heating and recovering the solvent requires an inventory of its own.')+eq('0.4 × F × 1,000 / (3.6 × 10⁶ × 0.9971 × 0.063546) ≈ 169.2 kWh'),
         cheng+' · '+constants],
        [t('鉱石から数える電力と、地下から数える資源','Plant electricity and fossil resources'),
         t('チリの2024年の統計では、浸出・溶媒抽出・電解採取をまとめた工程の電力使用量は、銅純分1 t当たり13,848 MJ、すなわち約3.85 kWh/kgだった。選鉱場では精鉱中の銅純分1 t当たり13,079 MJで、2010年から46.2%増えた。二つは別の経路の数字である。選鉱の電力量を考えるには、鉱石1 tを砕く電力量と、銅1 tに何tの鉱石を処理するかを分けて測る必要がある。','Chile reported 13,848 MJ of electricity per tonne of fine copper in 2024 for leaching, solvent extraction and electrowinning together, about 3.85 kWh/kg. Concentrators used 13,079 MJ per tonne of copper in concentrate, up 46.2% since 2010. These are separate routes. To investigate mill energy, measure both electricity per tonne of ore and tonnes of ore treated per tonne of copper.'),
         intensity+' · '+route,
         t('一方、ICAの41.84 MJ/kgは、工場出荷までに一次エネルギーの生産用として採取された化石資源を表す。発電所への燃料投入を含みうるので、電解槽で消費した電力量をそこから引いても他工程の電力量は求まらない。設備の改良を試すなら、電流 I と電圧 U の積を時間積分し、実際に回収した銅の質量で割る。整流器の前後にも計器を置けば、槽の改善と電源側の損失を切り分けられる。','ICA’s 41.84 MJ/kg measures fossil resources extracted for primary energy production across the cradle-to-gate system. It can include fuel used to generate electricity. Subtracting metered cell energy cannot recover electricity use elsewhere. To test a cell modification, integrate U times current I over time and divide by the actual mass deposited. Metering both sides of the rectifier would also separate cell performance from power conversion losses.')+eq('w [J/kg] = ∫ U(t) I(t) dt / m　　(t [s])'),
         impactDef+' · '+impacts+' · '+t('末尾は測定計画の提案','Proposed measurement protocol')]
      ],
      see:[feature('aluminium-energy',t('アルミ再生とエネルギー','Aluminium recycling and energy')),feature('electrolysis',t('水電解と白金族','Water electrolysis and platinum-group metals')),cu],
      sources:[constants,ew,cheng,intensity,impactDef,impacts].join('<br>')
    }
  }
}
