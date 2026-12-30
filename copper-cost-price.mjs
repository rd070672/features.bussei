import {formula,sub,fraction,bars,columns,modes,figure,refs,digits} from './chapter-figures.mjs'
import {testResults} from './atlas-metrics.mjs'

// FY 2025 reconciliation. Payable Mlb, C1 and AISC in USD million, credits as positive deductions.
export const mines=[
  ['Mantos Blancos',132.400,286.2,536.5,3.4],
  ['Mantoverde',205.022,481.4,660.8,108.9],
  ['Pinto Valley',90.321,335.9,471.8,13.6],
  ['Cozamin',53.625,70.6,103.7,34.6]
]
export const previous=[95.439,286.9,455.9]
const lb=1000/.45359237,feed=testResults.feed/100
export const baseGrade=testResults.grade/100,baseRecovery=testResults.Cu/100
export const prices=[3,451.095/100]
// Hypothetical combination of Pu'er feed and selected Golpu study terms. Fractions throughout.
export function netCu(c,p){
  if(!(c>=.20&&c<=.30))throw RangeError('Grade outside comparison')
  const payable=Math.min(.965,1-.01/c)
  return lb*(p-.10)*payable-(100+40/(1-.09))/c
}
export const equalReturn=(c,p)=>baseRecovery*netCu(baseGrade,p)/netCu(c,p)
export const feedValue=(c,r,p)=>feed*r*netCu(c,p)

function frontier(p,t){
  const x=g=>43+(g-20)*27,y=r=>169-(r-82)*20
  const ticks=[20,22,24,26,28,30],levels=[82,84,86,88]
  const curve=Array.from({length:101},(_,i)=>[20+i/10,equalReturn((200+i)/1000,p)*100])
  const points=curve.map(([g,r])=>x(g)+','+y(r)).join(' ')
  const h=100*equalReturn(.25,p)
  const label=t('品位25%で同じ受取額を保つ回収率は','Recovery needed at 25% grade is ')+digits(h,2)+'%'
  return `<strong>${label}</strong><svg role="img" aria-label="${label}" width="100%" viewBox="0 0 340 222">
   <g font-size="13" text-anchor="middle" fill="currentColor">
    <text x="43" y="16" text-anchor="start">${t('必要回収率','Required recovery')} (%)</text>
    ${levels.map(k=>`<text x="29" y="${y(k)+5}">${k}</text><path d="M43 ${y(k)}h270" stroke="currentColor" opacity=".25"/>`).join('')}
    ${ticks.map(k=>`<text x="${x(k)}" y="187">${k}</text>`).join('')}
    <text x="178" y="211">${t('精鉱の銅品位','Concentrate grade')} (%)</text>
    <polygon points="43,30 313,30 ${curve.slice().reverse().map(([g,r])=>x(g)+','+y(r)).join(' ')}" fill="var(--sea)" opacity=".09"/>
    <polyline points="${points}" stroke="var(--sea)" fill="none" stroke-width="2.4"/>
    <path d="M43 ${y(85)}h270M178 169V30" stroke="currentColor" stroke-dasharray="4 4" opacity=".68"/>
    <circle cx="${x(baseGrade*100)}" cy="${y(baseRecovery*100)}" r="3.6" fill="var(--sea)"/>
    <circle cx="178" cy="${y(h)}" r="4" fill="var(--sea)"/>
    <path d="M178 ${y(85)-4}l4 4-4 4-4-4Z" fill="currentColor"/>
    <text x="238" y="66">${t('受取額が増える','Higher return')}</text>
   </g></svg>`
}
export function costArticle({t,link,notes,en}){
  const cap=(n,what)=>link('https://capstonecopper.com/wp-content/uploads/2026/03/2025-Q4-Report-to-Shareholders-1.pdf#page='+n,'Capstone Copper · FY 2025, '+what+', PDF p. '+n)
  const c1=cap(40,'C1 &amp; AISC'),prev=cap(42,'FY 2024'),def=cap(38,'definitions'),ops=cap(17,'Mantos Blancos'),bridge=cap(18,'cost drivers'),mix=cap(9,'group costs')
  const qp=cap(27,'provisional pricing'),sold=cap(28,'realized price'),head=cap(8,'operating highlights')
  const {terms,trial,cl,lme,jog,wb}=refs(link,{
    terms:['Harmony · Wafi-Golpu TRS (2024), Tables 12-3–4, Sec. 16.4','https://www.sec.gov/Archives/edgar/data/1023514/000162828024044479/wafi-golpuxsxk1300trs2024.htm'],
    trial:['Geng et al. · Minerals 14 (2024), 1026, Fig. 11 &amp; Table 5','https://www.mdpi.com/2075-163x/14/10/1026'],
    cl:['COCHILCO · LME, 31 Dec 2025, Contado &amp; Año a la fecha','https://www.cochilco.cl/web/download/1002/diciembre-2025/15254/rueda-31-12-2025.pdf'],
    lme:['LME · Official Prices','https://www.lme.com/en/Market-data/Reports-and-data/LME-Official-Prices'],
    jog:[t('JOGMEC（2026）26-01「中国における製精錬能力の急拡大と銅TC/RCの低下」','JOGMEC · Current Topics 26-01 (2026), TC/RC (in Japanese)'),'https://journal.jogmec.go.jp/metal/current-topics/current-topics_01146.html'],
    wb:['Khadan &amp; Temaj · World Bank, 16 Dec 2025','https://blogs.worldbank.org/en/opendata/metal-prices-poised-to-strengthen-further']
  })
  const price=p=>'$'+digits(p,p===3?2:5)+'/lb'
  const title=t('どちらの鉱山が低コストかは、何を費用に含めるかで変わる','Which mine costs less depends on the costs included')
  const primary=figure(1,title,modes('basis',t('費用の範囲','Cost basis'),[2,3].map(k=>[
    k===2?t('操業費用 C1','Cash cost · C1'):t('維持費用を含む AISC','Sustaining cost · AISC'),
    bars(mines.map((m,i)=>[m[0],m[k]/m[1],i===0]),5.5,2,' $/lb')
  ])),t('2025年通期、支払い対象となる生産銅量1ポンド当たりの米ドル。鉱山別の公表総額と数量で再計算し、同じ目盛りで表示。色を変えたのは第1章のマントス・ブランコス鉱山。','FY 2025, US dollars per payable pound produced. Calculated from mine totals and quantities on a common scale. The highlighted mine is Mantos Blancos from Chapter 1.'),c1)
  const name=t('マントス・ブランコスの二年間','Two years at Mantos Blancos')
  const panels={
    0:figure(2,name,columns([t('年計','Full year'),'2024','2025'],[
      [t('支払対象銅量¹','Payable¹'),digits(previous[0],3),digits(mines[0][1],3)],
      [t('C1総額²','Total C1²'),previous[1],mines[0][2]],
      [t('C1単価³','Unit C1³'),'3.01','2.16'],
      [t('硫化鉱系³','Sulphides³'),'2.85','1.92'],[t('電気銅系³','Cathodes³'),'3.41','3.94']
    ]),t('¹ 百万ポンド。² 百万米ドル。³ 米ドル／ポンド。単価は会社公表値。下の2行は工程別で、両者の単純平均は鉱山全体の単価にならない。','¹ Million pounds. ² US$ million. ³ US$/lb, as published. The mine-wide cost reflects the mix of output from the two routes.'),ops+' · '+c1+' · '+prev),
    1:figure(3,t('副産物を差し引くと、単価はどこまで下がるか','The effect of by-product credits'),columns([t('鉱山','Mine'),t('控除前','Before'),t('控除額','Credit'),t('C1','C1')],mines.map(([name,q,c,,d])=>[name,...[c+d,d,c].map(v=>digits(v/q,2))])),
      t('2025年、米ドル／ポンド。控除前はC1総額に副産物控除を戻した比較値。各列を独立に丸めた。','US$/lb in 2025. Before credits restores the reported deduction to total C1 for comparison. Columns rounded separately.'),c1+' · '+mix),
    2:figure(4,t('二つの鉱山の順位を変えた費用','What reversed the order of two mines?'),
      columns([t('百万米ドル','US$ million'),'Mantos Blancos','Mantoverde'],[
        ['C1',286.2,481.4],[t('剝土費¹','Stripping¹'),113.3,72.9],[t('維持投資','Sustaining capital'),103.3,90.5],[t('その他²','Other²'),33.7,'16.0'],['AISC',536.5,660.8]
      ]),t('¹ 生産段階で資産に計上した剝土費。² 使用料、リース、原状回復関係など。その他は調整額から前2項を除いた残額。2025年の鉱山別集計で、分母の生産量も異なる。','¹ Capitalised production stripping. ² Remainder of the adjustments, including leases, applicable royalties and reclamation items. These 2025 totals cover different output volumes.'),c1),
    4:figure(5,t('乾いた精鉱と船に積む精鉱','Dry concentrate and wet cargo'),
      columns([t('乾燥原鉱1 t当たり','Per t of feed'),'20.08%','25%'],[
        [t('乾燥精鉱','Dry solids'),... [baseGrade,.25].map(c=>digits(1000*feed*baseRecovery/c,2)+' kg')],
        [t('湿った精鉱','Wet cargo'),... [baseGrade,.25].map(c=>digits(1000*feed*baseRecovery/c/.91,2)+' kg')],
        [t('含有銅量','Copper'),... [1,2].map(()=>digits(1000*feed*baseRecovery,2)+' kg')]
      ]),t('原鉱品位0.65%、銅回収率87.73%を共通とする。20.08%は普洱の試験値、25%は仮定。両方に別案件の水分9%を仮置きした。','Feed grade 0.65% Cu and recovery 87.73%. The 20.08% grade comes from Pu’er, the 25% grade is hypothetical. Both assume 9% moisture from a different project.'),trial+' · '+terms),
    6:figure(6,t('精鉱品位を上げたときに許容できる回収率の低下','How much recovery can a higher grade give up?'),
      modes('settlement',t('試算に使う銅価','Copper price for the model'),prices.map(p=>[price(p),frontier(p,t)])),
      t('本記事の試算。曲線は基準の品位20.08%、回収率87.73%と銅の受取額が等しくなる条件。◆は仮想の25%・85%。同じ銅価で比べると、曲線より上なら受取額が増える。横軸は20%、縦軸は82%から。','Calculated at each price relative to 20.08% grade and 87.73% recovery. Above the curve, the copper return exceeds that reference. The diamond marks 25% and 85%. Axes start at 20% and 82%.'),terms+' · '+trial+' · '+cl),
    7:figure(7,t('二つの選鉱条件の比較','The preferred operating point changes with price'),
      columns([t('銅価（米ドル／lb）','Price ($/lb)'),t('基準','Reference'),t('仮想案','Alternative')],prices.map(p=>[digits(p,p===3?2:5),digits(feedValue(baseGrade,baseRecovery,p),2),digits(feedValue(.25,.85,p),2)])),
      t('乾燥原鉱1トン当たりの銅分の受取額（米ドル）。差額は丸める前の値で計算。金銀、不純物による減額、鉱山内の費用を含まない。3ドルは開発計画の仮定、4.51095ドルはチリ銅委員会が示す2025年のLME現物年平均。','Copper return in US dollars per dry tonne of feed. Differences calculated before rounding. Gold, silver, penalties and mine-site costs excluded. The prices are a project assumption and the 2025 LME cash average reported by COCHILCO.'),trial+' · '+terms+' · '+cl),
    9:figure(8,t('年をまたいで価格が決まる銅','Copper awaiting final pricing at year-end'),
      bars([10.5,19,10.2,9].map((q,i)=>[t('2026年'+(i+1)+'月',['Jan 2026','Feb 2026','Mar 2026','Apr 2026'][i]),q,i===1]),20,1,' kt'),
      t('2025年末時点で最終価格が未確定の販売銅量を、価格を決める月別に集計。全社計48,700トン。ヘッジ前の契約数量であり、価格変動にさらされる純額とは異なる。','Tonnes awaiting final pricing across the group at year-end 2025, by quotation month. The 48.7 kt total precedes hedging and does not measure net price exposure.'),qp)
  }
  const ratio=formula('q(c) = min(0.965, 1 − 0.01/c)','<mi>q</mi><mo>(</mo><mi>c</mi><mo>)</mo><mo>=</mo><mi mathvariant="normal">min</mi><mo>(</mo><mn>0.965</mn><mo>,</mo><mn>1</mn><mo>−</mo>'+fraction('<mn>0.01</mn>','<mi>c</mi>')+'<mo>)</mo>')
  const net=formula('K(c) = B(p − r)q(c) − D/c','<mi>K</mi><mo>(</mo><mi>c</mi><mo>)</mo><mo>=</mo><mi>B</mi><mo>(</mo><mi>p</mi><mo>−</mo><mi>r</mi><mo>)</mo><mi>q</mi><mo>(</mo><mi>c</mi><mo>)</mo><mo>−</mo>'+fraction('<mi>D</mi>','<mi>c</mi>'))
  const root=formula('R* = R₀ K(c₀) / K(c)','<msup><mi>R</mi><mo>∗</mo></msup><mo>=</mo>'+sub('R',0)+fraction('<mi>K</mi><mo>(</mo>'+sub('c',0)+'<mo>)</mo>','<mi>K</mi><mo>(</mo><mi>c</mi><mo>)</mo>'))
  return {figure:title,primary,panels,
    question:t('銅の相場が上がった年に、なぜ鉱山の原価は下がったのか。','Why did mine costs fall as copper prices rose?'),
    lead:t('チリのマントス・ブランコス鉱山で、銅1ポンドの生産にかかる費用は、2024年の3.01ドルから2025年の2.16ドルに下がった。ところが、同じ費用を鉱山全体で集計すると、2億8,690万ドルから2億8,620万ドルへ、ほとんど変わっていない。しかも、鉱山の操業を維持するための投資まで含めると、隣に並ぶ別の鉱山との順位が逆転する。銅の値段をめぐる話は、まず、何を1ポンドと数えたかを確かめるところから始まる。','At Mantos Blancos in Chile, the cost of producing a pound of copper fell from $3.01 in 2024 to $2.16 in 2025. Yet the mine spent almost the same amount on that measure, $286.9 million and $286.2 million. Include investment to sustain operations and the ranking against another mine reverses. Understanding the price of copper starts with the question of which pounds count.'),
    refs:c1+' · '+prev,sections:[
      [t('費用総額が横ばいでも、単価は28%下がった','Almost unchanged spending, 28% lower unit cost'),
        t('第1章で見たように、マントス・ブランコスでは硫化鉱を砕いて浮選にかけ、精鉱に銅を集める。別の工程では、鉱石から溶かし出した銅を電極の上に析出させる。2025年は精鉱中の銅が54,793トン、電気銅が7,126トンで、合計61,919トンの銅を生産した。ここで原価の表に移ると、分母の銅は60,055トンに減っている。会社が採用したのは、精鉱などに含まれる銅のうち、契約上代金が支払われる量に換算した生産量だからだ。','As Chapter 1 showed, Mantos Blancos concentrates sulphide ore by flotation. A separate route leaches copper and deposits it on cathodes. In 2025 it produced 54,793 tonnes of copper in concentrate and 7,126 tonnes of cathode, or 61,919 tonnes in all. The cost denominator is only 60,055 tonnes. It counts the payable portion of production under sales terms.'),ops,
        t('この支払対象銅量は前年の約9,544万ポンドから1億3,240万ポンドへ約39%増えた。仮に費用総額を前年のままにしても、増産後の量で割ると単価は約2.17ドルになる。実績の2.16ドルに近い。これは増産の効果だけを切り出した比較である。実際には、精鉱の処理費や軽油価格が下がる一方、動かす岩石や選鉱量が増え、酸やエネルギーなどの消費は増えたと会社は説明している。選鉱設備の処理能力を引き上げ、原鉱の銅品位も0.81%から0.93%へ上がった硫化鉱の工程が増産を支えた。電気銅の工程だけを見ると単価はむしろ上がっている。二つの工程で一様に節約が進んだという説明では、この動きは捉えられない。','Payable output rose about 39%, from 95.439 million to 132.4 million pounds. Even at the old total cost, the new volume gives $2.17/lb, close to the actual $2.16. This isolates the effect of volume. In practice Capstone reports offsetting changes, including lower treatment costs and diesel prices but more acid and energy consumed. Increased mill capacity and a rise in feed grade from 0.81% to 0.93% supported sulphide output. Cathode unit costs actually rose. A story of uniform savings across both routes misses this change in mix.'),ops+' · '+bridge+' · '+c1+' · '+prev],
      [t('金や銀が値上がりすると銅の原価が下がる','Why rising gold and silver prices can lower copper costs'),
        t('ここまで使った単価は、運営会社のキャプストーン・カッパーがC1と呼ぶ操業費用の指標である。2025年の同鉱山では、現金ベースの生産費が2億7,000万ドル。製錬・販売関係の費用と販売地点までの輸送費を含め、副産物による控除を反映すると、冒頭の2億8,620万ドルになる。銅と銀が同じ岩石に含まれ、同じ設備で処理される場合、発破や粉砕に要した費用のどこまでを銀が負担するかは、電力計を読んだだけでは決められない。','Capstone Copper calls this operating measure C1. At Mantos Blancos, cash production costs of $270 million in 2025 became $286.2 million after treatment and selling costs, freight to the point of sale and by-product credits. When copper and silver pass through the same equipment, an electricity meter cannot say how much of the grinding cost should be charged to silver.'),def+' · '+c1,
        t('同社は、副産物から得られる価値を銅の費用から差し引く。メキシコのコサミン鉱山では、支払対象の銅1ポンド当たり約0.65ドルがこの控除にあたり、マントス・ブランコスの約0.03ドルよりずっと大きい。全社では、前年より副産物控除が増えたことで銅の単価が0.20ドル下がったと説明している。マントベルデ鉱山の金生産の増加に加え、金と銀の値上がりが効いた。C1の低下だけから、粉砕機の効率が改善したとは判断できない。','Capstone subtracts credits for by-products from the cost assigned to copper. At Cozamin in Mexico the credit was about $0.65 per payable pound, against $0.03 at Mantos Blancos. The group attributed $0.20/lb of its year-on-year reduction to higher credits, notably from greater gold production at Mantoverde and higher gold and silver prices. A lower C1 alone cannot demonstrate better milling efficiency.'),mix+' · '+c1],
      [t('露天掘りで、次の鉱石にたどり着く費用','Paying for access to the next ore'),
        t('図1をC1からAISCに切り替えると、マントス・ブランコスは2.16ドルから4.05ドルに、マントベルデは2.35ドルから3.22ドルに変わる。順位を変えた大きな要因は、将来掘る鉱石の上を覆う岩石をあらかじめ取り除く剝土と、設備などを維持するための投資だ。前者には、生産段階の支出のうち資産として計上された分が入る。今日積み出した銅の量と、次に採掘する区画を開くために今日動かした岩石の量は、必ずしも比例しない。','Switch Figure 1 from C1 to all-in sustaining cost (AISC). Mantos Blancos rises from $2.16 to $4.05, Mantoverde from $2.35 to $3.22. Important drivers include capitalised stripping to uncover future ore and investment to maintain operations. The amount of waste removed today for access to the next pit phase need not track the copper shipped today.'),c1+' · '+def,
        t('マントス・ブランコスではこの二項目だけで2億1,660万ドル、支払対象銅量1ポンドに換算して約1.64ドルになる。マントベルデで同じ二項目を合計すると約0.80ドル。投資額の差に加えて、費用を配分する生産量がマントベルデのほうが大きい。しかも、使用料のように鉱山ごとに扱いが異なる項目がある。報告書の脚注によれば、マントベルデのロイヤルティーは税として扱われ、AISCに含まれない。C1もAISCも会社が定めた会計基準外の指標である。既存の設備を動かし続ける費用を調べる目的には役立つが、鉱山を一から建設して資金を回収できる銅価を求めるには、投資時期と資金の時間価値も必要になる。','At Mantos Blancos these two items alone were $216.6 million, about $1.64 per payable pound. The corresponding figure at Mantoverde is about $0.80. It has both a smaller numerator and a larger output denominator. A footnote also matters. Mantoverde royalties are classified as taxes and excluded from AISC. Both C1 and AISC are company-defined non-GAAP measures. To assess a new project’s break-even price one would also need the timing of initial investment and the time value of money.'),def+' · '+c1],
      [t('精鉱のなかにあっても代金がつかない銅','Copper in the cargo that earns no payment'),
        t('冒頭で残った疑問に戻ろう。生産した銅と代金がつく銅の差を、どのように見積もるのか。ここからは個別鉱山の非公開の売買契約を推測せず、パプアニューギニアのワフィ・ゴルプ開発計画の技術報告書を使う。同書は、銅品位20〜30%の精鉱について、含有銅量の96.5%を支払対象とし、少なくとも品位1ポイント分を差し引く取引条件を紹介している。これを例にとると、二つの条件のどちらが効くかは精鉱の品位で決まる。','How should we interpret the gap between produced and payable copper? To avoid inferring confidential sales terms, consider a separate source, the Wafi-Golpu project in Papua New Guinea. Its technical report discusses a 96.5% payable rate subject to a minimum deduction of one grade unit for concentrates grading 20–30% copper. The binding condition depends on grade.'),terms,
        t('乾いた精鉱に占める銅の質量分率を <i>c</i> とし、含有銅量のうち代金がつく割合を <i>q</i> とすると、次の式になる。minは括弧内の小さいほうを採る記号だ。品位25%なら、乾燥精鉱1トンに含まれる銅250 kgのうち、品位1ポイントにあたる10 kgを引き、240 kgが支払対象になる。含有銅量の96%である。たとえば銅の品位が20%だと、同じ10 kgの控除が含有銅量に占める割合は5%に増える。精鉱品位が低いほど、銅を同じだけ回収しても支払対象になる割合は小さくなる。この10 kgは契約で評価から外す量で、製錬工程で物理的に失われる銅の実測値ではない。','Write <i>c</i> for copper mass fraction in dry concentrate and <i>q</i> for the payable share of its copper. The min operator selects the smaller value. At 25% grade, one dry tonne contains 250 kg of copper. A grade unit removes 10 kg, leaving 240 kg payable, or 96%. At 20% grade the same 10 kg accounts for 5% of the copper. A lower grade can therefore reduce the share paid for at identical recovery. The deduction is a contract convention and does not measure physical losses at the smelter.')+ratio,terms],
      [t('製錬費と運賃は、どの重さにかかるのか','Three different weights on one invoice'),
        t('製錬所が鉱山から精鉱を買うとき、銅の評価額から、精鉱を処理する溶錬費（TC）と、金属を精製する精錬費（RC）を差し引く。TCは乾燥精鉱1トン当たり、RCは支払対象の銅1ポンド当たりで示される。さらに海上運賃が船に積んだ湿った精鉱の重さで決まる場合は、水を運ぶ分にも費用がかかる。水分が湿った貨物の質量の9%なら、乾いた固体1トンを届けるために約1.099トンの貨物を運ぶことになる。','A buyer can deduct a treatment charge (TC) per dry tonne of concentrate and a refining charge (RC) per payable pound of copper. Ocean freight can depend on wet cargo weight, charging the shipper for moving water as well. At 9% moisture on a wet basis, delivering one tonne of dry solids requires about 1.099 tonnes of cargo.'),terms+' · '+jog,
        t('序章で紹介した雲南省普洱の浮選試験では、原鉱の銅品位は0.65%、回収率は87.73%、精鉱の銅品位は20.08%だった。この回収率のまま精鉱品位を25%にできれば、乾燥原鉱1トンから出荷する精鉱の乾燥質量は28.40 kgから22.81 kgへ減る。黄銅鉱のほかに泡に乗っていた黄鉄鉱などを選別できれば、同じ量の銅をもっと軽い荷物で運べる。ただし、銅鉱物と黄鉄鉱が一つの粒に残っていれば、黄鉄鉱を除いたときに銅も失う。','The Pu’er experiment in the introduction had 0.65% feed grade, 87.73% recovery and 20.08% concentrate grade. Raising grade to 25% at the same recovery would reduce dry shipments from 28.40 to 22.81 kg per tonne of feed. Rejecting pyrite can lighten the load. Rejecting grains that still contain both pyrite and chalcopyrite also loses copper.'),trial+' · '+terms],
      [t('銅だけの受取額を、鉱石の品位と結ぶ','Valuing the copper in a tonne of feed'),
        t('では、回収量を少し犠牲にしても品位を上げたほうがよいのは、どんな場合だろう。鉱山では、製錬費などを差し引いた後に手元に残る価値を、鉱石の評価に用いる。これをネット・スメルター・リターン（NSR）という。ここではそのうち銅の寄与に絞り、精鉱中に含まれる銅1トン当たりの受取額を <i>K</i> と書く。銅価 <i>p</i> と精錬費 <i>r</i> は米ドル／ポンド、<i>B</i> は1メートルトン当たりのポンド数で約2,204.62である。','When is extra grade worth a loss of recovery? Net smelter return (NSR) measures value after specified downstream charges. We isolate the copper component and express the return <i>K</i> per tonne of copper contained in concentrate. The copper price <i>p</i> and refining charge <i>r</i> are in US dollars per pound. <i>B</i> converts a metric tonne to about 2,204.62 pounds.'),terms,
        t('溶錬費と海上運賃を乾燥精鉱1トン当たりの米ドルにそろえ、合計を <i>D</i> とする。含有銅1トンを運ぶのに必要な乾燥精鉱は品位の逆数になるので、式の右端には品位が分母に入る。ワフィ・ゴルプの埋蔵量評価に使われた溶錬費100ドル、湿量基準の運賃40ドル、水分9%なら、<i>D</i> は約143.96ドル。精錬費は0.10ドル／ポンドとする。金の価値や不純物による減額などは除外しており、開発計画全体の採算評価とは範囲が異なる。','Combine TC and ocean freight in <i>D</i>, dollars per dry tonne of concentrate. Shipping one tonne of contained copper takes the reciprocal of the grade in dry tonnes, hence the denominator. Using the reserve study inputs of $100 TC, $40 per wet tonne freight and 9% moisture gives $143.96. RC is $0.10/lb. Gold, penalties and other terms are excluded, so this covers only part of the project economics.')+net,terms],
      [t('品位25%なら、どれだけの銅を残す必要があるか','What recovery would a 25% concentrate need?'),
        t('同じ量の原鉱を二つの条件で浮選する。原鉱中の銅量に回収率を掛ければ精鉱に入った銅量がわかり、さらに <i>K</i> を掛けると銅の受取額が求まる。基準の精鉱品位を <i>c₀</i>、回収率を <i>R₀</i> とし、両条件の受取額が等しくなるように式を解くと、新しい品位で必要になる回収率 <i>R</i><sup>∗</sup> が得られる。原鉱に含まれる銅の量は比較する二つの式に共通なので消える。選鉱場で追加の費用がかからず、処理量も変わらない場合の境界である。','Compare two flotation conditions for the same feed. Multiplying feed copper by recovery gives copper in concentrate. Multiplying again by <i>K</i> gives its return. Equate this to the reference at grade <i>c₀</i> and recovery <i>R₀</i>. The common feed copper cancels, leaving the required recovery <i>R*</i>. This boundary assumes unchanged throughput and no extra plant costs.')+root,trial+' · '+terms,
        t('まず開発計画の評価銅価3ドル／ポンドを使う。普洱の試験結果を出発点にすると、品位25%で必要な回収率は約84.52%となる。もとの87.73%から約3.21ポイントまでの低下なら、受取額をほぼ保てる計算だ。図の曲線が右へ行くほど緩くなるのは、品位が高くなるにつれて、さらに1ポイント上げても節約できる精鉱の重さが小さくなるためである。品位が約28.57%を超えると、支払対象の割合もこの例では96.5%で頭打ちになる。','At the study price of $3/lb a 25% concentrate needs about 84.52% recovery. The loss relative to 87.73% can reach about 3.21 percentage points before erasing the gain. The curve flattens because an extra grade point saves less mass at higher grades. Above roughly 28.57% copper the payable fraction also reaches its assumed ceiling of 96.5%.'),terms+' · '+trial],
      [t('銅が高くなると、選鉱の判断が逆転する','A copper price that changes the preferred separation'),
        t('次に銅価だけを変えてみよう。チリ銅委員会の2025年12月31日付の資料では、ロンドン金属取引所（LME）の現物価格の年初来平均は1ポンド当たり451.095米セントだった。これを使うと、必要な回収率は約85.36%まで上がる。仮に品位25%、回収率85%の選鉱条件が見つかったとしよう。銅価が3ドルなら原鉱1トン当たりの受取額は基準より約0.17ドル増えるが、4.51095ドルでは約0.21ドル減る。高く売れる銅を尾鉱に逃す損失が、運賃などの節約を上回るからだ。','Now change only the price. Chile’s copper commission reported a year-to-date LME cash average of 451.095 US cents/lb on 31 December 2025. Required recovery rises to about 85.36%. A hypothetical point at 25% grade and 85% recovery gains about $0.17 per tonne of feed at $3/lb but loses $0.21 at $4.51095. At the higher price, copper lost in tailings outweighs the savings in freight and other charges.'),cl+' · '+terms+' · '+trial,
        t('受取額の差が小さいだけに、測定のばらつきが結論に影響しうる。試すなら、よく混ぜた同じ原鉱を分け、精選の回数や抑制剤の添加量を変える。精鉱と尾鉱の乾燥質量、銅と金銀の品位を繰り返し測り、受取額の差にどれだけ幅があるかを見る。さらに増えた粉砕電力や薬剤の費用が原鉱1トン当たり0.18ドルかかれば、低い銅価で見えた利点も消える。図の二点のうち実験で得られたのは基準点だけで、もう一つは試験で目指す性能を考えるための仮定だ。','This small difference calls for replicated tests. Split homogenised feed, vary cleaning stages or depressant dosage, then weigh dried products and assay copper, gold and silver in both streams. Estimate uncertainty in the return difference and charge for additional power and reagents. An extra $0.18 per tonne would consume the low-price gain. Only the reference point is experimental.'),trial+' · '+terms],
      [t('銅の相場と製錬所の取り分は別々に動く','The copper price and the smelter’s share'),
        t('ここまで銅価を外から与えてきた。LMEの公式価格は現物取引の基準になる取引所価格で、午前の第2回の立会取引での最終の買い気配と売り気配に基づく。電力網の建設が進んで銅の注文が増えるときにも、大規模鉱山の操業が止まり原料の供給に不安が生じたときにも、取引参加者がいくらで売買したいかは変わる。世界銀行が2025年に金属市況を分析した際には、電化に伴う需要と、インドネシアのグラスベルグ鉱山での操業障害の双方に注目している。','LME Official Prices are exchange benchmarks for physical transactions based on the final bids and offers of the second Ring session. Both new grid orders and interruptions at large mines can change buyers’ and sellers’ willingness to trade. The World Bank’s December 2025 discussion highlights electrification demand alongside disruptions at Indonesia’s Grasberg mine.'),lme+' · '+wb,
        t('一方、精鉱を買い付ける製錬所どうしが原料を取り合う局面では、鉱山にとって条件のよい、低いTCやRCを提示する動機が生じる。JOGMECは、中国の製錬能力の急拡大を背景に、2025年にはTCやRCがマイナスの水準にまで落ち込んだ例を報告している。負のTCなら、精鉱代金から通常は引く金額が、逆に加算される。炉を動かす燃料代や人件費まで負になるわけではない。鉱山側で費用が減ったのと同じ条件が、製錬所側では採算を圧迫しうる。','Smelters competing for scarce feed have an incentive to offer lower charges. JOGMEC documented negative TC/RC levels in 2025 amid rapid expansion of Chinese smelting capacity. A negative TC adds to the payment for concentrate. The fuel and labour needed to run the furnace still cost money. A reduction in the mine’s charges can squeeze the smelter’s earnings.'),jog+' · '+terms],
      [t('12月に出荷しても、価格が決まるのは翌年','A December shipment can be priced next year'),
        t('相場がわかっても、鉱山会社の売上高を直ちには再現できない。キャプストーンの説明によれば、出荷時には仮の価格で請求し、通常は引き渡しの1〜4か月後に指定した期間のLME月平均価格を使って精算する契約がある。2025年末には、販売した銅のうち48,700トンがまだ最終価格の変わりうる状態だった。そのうち26,600トンは年末までに、残りの22,100トンも翌年1月に価格変動を抑えるヘッジを行っている。','An exchange quote cannot reproduce a company’s revenue on its own. Capstone describes provisional invoices followed by pricing against a specified monthly LME average, typically one to four months after delivery. At year-end 2025, 48,700 tonnes of sales remained subject to price changes. The company had hedged 26,600 tonnes by year-end and hedged the other 22,100 in January.'),qp,
        t('同社の2025年の銅の実現価格は、価格と数量の調整を示す明細表と売上高の説明では4.65ドル／ポンドだが、同じ報告書の冒頭の一覧には4.66ドルとある。また明細表の「LME平均」は4.57ドルで、先ほどのチリ銅委員会の年平均とは一致しない。資料だけでは差の原因まで特定できない。ここでは市場の暦年平均にはチリ銅委員会、会社の販売価格の説明には明細表を使った。後者の実現価格には、過去の出荷分の調整も入り、製錬費は含まれていない。','The detailed reconciliation and revenue discussion give a 2025 realised price of $4.65/lb, while the highlights show $4.66. The reconciliation’s LME average of $4.57 also differs from COCHILCO’s annual cash average. The disclosures do not establish why. We use COCHILCO for the calendar-year benchmark and the reconciliation for company sales. The latter includes shipment adjustments and excludes TC/RC.'),sold+' · '+qp+' · '+head+' · '+cl],
      [t('精鉱をもう一度選び直す価値はあるか','Is one more cleaning stage worthwhile?'),
        t('最初の疑問には、いまなら別々の数字で答えられる。マントス・ブランコスの単位コストが下がった大きな理由は、同程度の費用で代金のつく銅を多く生産したことにある。市場価格には、ほかの鉱山の供給や、電線や機器をつくる側の需要も反映される。さらに、企業の実現価格は、いつの相場でどれだけ精算したかにも左右される。全社の販売価格から一鉱山のC1を引いた金額を、その鉱山が銅1ポンドで稼いだ利益と読むことはできない。','At Mantos Blancos, more payable production at almost unchanged total C1 explains much of the fall in unit cost. The market also reflects supplies elsewhere and demand from users of copper. Company prices depend on quotation periods and settlement volumes. Subtracting one mine’s C1 from the group’s realised price cannot establish that mine’s profit per pound.'),ops+' · '+c1+' · '+sold+' · '+wb,
        t('選鉱場で次の実験を決めるなら、「もっと銅品位を上げられるか」という問いにもう一つ加えたい。「その操作で失う銅の価値を、運ぶ岩石が減ることで補えるか」。今回の試算では、精鉱品位25%という同じ目標に対して、必要な回収率が銅価によって約0.84ポイント動いた。精鉱の分析表と売買条件を並べると、材料の分離技術をどの精度で比較すべきかまで見えてくる。','A flotation trial should ask how much lost copper can be justified by carrying less waste. In this example, the required recovery at a fixed target grade of 25% changes by about 0.84 percentage points between the prices. Reading the assay sheet alongside commercial terms helps establish the precision needed to distinguish two separation methods.'),terms+' · '+trial+' · '+cl]
    ],see:[link(en?'/en/copper-mine-output/':'/copper-mine-output/',t('銅鉱山の生産量を決めるもの','What determines a copper mine’s output?')),link(en?'/en/atlas/':'/atlas/',t('元素資源の世界地図','A world map of mineral resources')),notes('29-cu','Cu')],
    sources:[ops,bridge,c1,prev,def,mix,qp,sold,head,terms,trial,cl,lme,wb,jog].join('<br>')}
}
