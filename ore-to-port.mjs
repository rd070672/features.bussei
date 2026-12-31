import text from './ore-to-port.json' with {type:'json'}
import {storyKit} from './numbers-story.mjs'
import {settling} from './numbers-models.mjs'

export const copperSources=[
  [
    "https://www.mmc.co.jp/corporate/en/news/2024/news20241028.html",
    "Mitsubishi Materials · First shipment from Mantoverde to Naoshima, 28 Oct 2024, opening paragraphs"
  ],
  [
    "https://capstonecopper.com/operations/mantoverde/",
    "Capstone Copper · Mantoverde, Operations, ore types and process routes"
  ],
  [
    "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page=77",
    "USGS · Mineral Commodity Summaries 2026, v1.2, Copper, pp. 72–73, world production table and symbols"
  ],
  [
    "https://doi.org/10.3390/met11060873",
    "V. Quezada et al. · Metals 11 (2021) 873, §§2.3, 3.3, Fig. 15a"
  ],
  [
    "https://capstonecopper.com/news/capstone-copper-reports-third-quarter-2026-results/",
    "Capstone Copper · Q3 2026 Results, Production Summary and Mantoverde Mine (100% basis)"
  ],
  [
    "https://capstonecopper.com/news/capstone-announces-mantoverde-optimized-feasibility-study/",
    "Capstone Copper · Mantoverde Optimized Feasibility Study (2024), Exhibit 1, Cu Concentrate Grade, 2026 column"
  ],
  [
    "https://doi.org/10.3390/colloids6030039",
    "A. Marmur · Colloids and Interfaces 6 (2022) 39, Fig. 1 and Young’s equation"
  ],
  [
    "https://doi.org/10.3390/min16070689",
    "L. Sun et al. · Minerals 16 (2026) 689, §§2.3–2.8, 3.1–3.8, Figs. 6, 11, 12, 15, Tables 2 and 4"
  ],
  [
    "https://doi.org/10.3390/min14060609",
    "L. M. Faustino et al. · Minerals 14 (2024) 609, abstract and induction time measurements"
  ],
  [
    "https://patents.google.com/patent/JP7707099B2/ja",
    "JX · JP7707099B2 (2025), claim 1 and examples, Figs. 2–5"
  ],
  [
    "https://www.mmc.co.jp/naoshima/process/smelting_plant.html",
    "Mitsubishi Materials · Naoshima Smelter, copper smelting plant, feedstocks and product streams"
  ],
  [
    "https://doi.org/10.3390/met11071098",
    "J. Isaksson et al. · Metals 11 (2021) 1098, Eq. 1, Tables 1 and 3, Figs. 3–5"
  ],
  [
    "https://news.mmc.co.jp/corporate/ja/newsroom/press/news20261001.html",
    "Mitsubishi Materials · Production plan for the second half of FY2026, 1 Oct 2026, copper row and comparison table"
  ]
]

function wetting(angle){
  const rad=angle*Math.PI/180, r=52/Math.sin(rad)
  return `<svg viewBox="0 0 140 64" aria-hidden="true"><path d="M18 54 A${r} ${r} 0 0 1 122 54Z" fill="var(--m-water)" fill-opacity=".3" stroke="var(--m-water)" stroke-width="1.7"/><path d="M5 54H135" stroke="currentColor" stroke-width="3"/><path d="M18 54L${18+42*Math.cos(rad)} ${54-42*Math.sin(rad)}" stroke="var(--m-accent)" stroke-width="2" stroke-dasharray="3 2"/><path d="M38 54 A20 20 0 0 0 ${18+20*Math.cos(rad)} ${54-20*Math.sin(rad)}" stroke="var(--m-accent)" fill="none" stroke-width="1.8"/></svg>`
}
export function portArticle({t,link,notes,en}){
  const {fig,eq,table,controls,story}=storyKit(t,copperSources)
  const heading=t('銅を掘る国と精製する国','Where copper is mined and refined')
  const countries=[[t('チリ','Chile'),5300,1700],[t('日本','Japan'),0,1400],[t('中国','China'),1800,14000]]
  const bar=(label,v,i)=>`<div class="cu-mass"><span>${label}</span><i class="mass-${i}" style="--amount:${v/140}%"></i><b>${v.toLocaleString('en-US')}</b></div>`
  const primary=fig(1,heading,
    '<div class="cu-mine">'+countries.map(([country,m,r])=>`<div><strong>${country}</strong><div>${bar(t('鉱山','Mine'),m,1)}${bar(t('精製','Refinery'),r,2)}</div></div>`).join('')+'</div>'+
    '<div class="cu-world">'+t('世界計　鉱山 23,000 ／ 精製 29,000','World totals　Mine 23,000 / Refinery 29,000')+'</div>',
    t('2025年推計。単位は銅純分千t。各棒の原点は0、右端は14,000。日本の鉱山生産の「—」は原表の注でゼロ。世界計は丸め値。','2025 estimates, thousand tonnes of contained copper. All bars run from 0 to 14,000. The source defines the dash for Japan as zero. World totals are rounded.'),[3])
  const panels={
    2:fig(2,t('品位と実収率で変わる船荷','How grade and recovery change the cargo'),
      '<div class="cu-feed">'+t('乾燥原料 1,000 t × 銅品位 0.65％ ＝ 銅 6.50 t','Dry feed 1,000 t × 0.65% copper = 6.50 t copper')+'</div>'+
      controls('cargo',[[t('精鉱の銅品位','Concentrate grade'),20,32,.5,28.5,'%'],[t('銅実収率','Copper recovery'),75,95,.1,87.7,'%']],
        [t('乾燥精鉱','Dry concentrate'),t('精鉱中の銅','Copper recovered'),t('尾鉱中の銅','Copper lost')]),
      t('原料品位と初期実収率は2026年第3四半期実績、初期精鉱品位28.5％は計画値。二産物の乾燥質量収支。各条件を独立に動かす感度計算で、現場で達成できる組合せを保証しない。','Feed grade and initial recovery are Q3 2026 results. Initial concentrate grade (28.5%) is a planning assumption. The two-product balance varies the inputs independently, without assuming all settings are attainable.'),[5,6]),
    5:fig(3,t('酸化した黄銅鉱の上に水滴を置く','Water on chalcopyrite before and after oxidation'),
      '<div class="measure-row">'+[60.2,25.3,54].map((v,i)=>`<div>${wetting(v)}<strong>${v.toFixed(1)}°</strong>${[t('研磨後','Polished'),t('酸化後','Oxidised'),t('膜除去後','Film removed')][i]}</div>`).join('')+'</div>',
      t('水側の角度を示す模式図。底面幅をそろえ、報告された平均角から円弧を作図した。体積は比較できない。各3回測定。標準偏差は原著図12を参照。','Circular caps drawn from the reported mean water-side angles at equal base width. Drop volumes are not comparable. Three measurements per surface. See original Fig. 12 for standard deviations.'),[7,8]),
    7:fig(4,t('原料中の銅10 tを二つの工程で比べる','Two circuits on a common basis of 10 t of feed copper'),
      table([t('指標','Measure'),t('通常工程','Standard'),t('前処理あり','With pre-flotation')],[
        [t('銅実収率','Recovery'),'83.19%','87.32%'],[t('精鉱品位','Grade'),'21.51%','24.30%'],
        [t('回収した銅','Copper recovered'),'8.319 t','8.732 t'],[t('乾燥精鉱','Dry concentrate'),'38.68 t','35.93 t']]),
      t('普朗鉱石の試験。上2行は原著表4の合算値。下2行はこの比率を使った換算値。試料量は各試験1 kg。マントベルデの操業結果とは区別する。','Pulang ore, 1 kg experimental feed. The first two rows are combined results from Table 4. The last two are calculated on a common basis. These are separate from the Mantoverde results.'),[8]),
    9:fig(5,t('スラグ中を滴が沈む距離','Settling distance in slag'),
      '<div class="measure-row settling">'+[50,100,200].map(d=>`<div>${d} µm<div class="cu-settle"><i style="--depth:${settling(d)*3600/0.35*100}%;--dia:${d*.085}px"></i></div><strong>${(settling(d)*360000).toFixed(1)} cm</strong></div>`).join('')+'</div>',
      t('上段は滴径、下段は1時間の沈降距離。破線は深さ20 cm。Δρ＝2,000 kg/m³、η＝0.50 Pa·s、g＝9.81 m/s²の仮定。原著式（1）と同じストークス近似を直径で表した。','Diameter above, calculated distance in one hour below. The dashed line is at 20 cm. Assumptions: Δρ = 2,000 kg/m³, η = 0.50 Pa·s, g = 9.81 m/s². Stokes approximation in terms of diameter, following Eq. 1 of the source.'),[12])
  }
  const gamma=sub=>'<msub><mi>γ</mi><mtext>'+sub+'</mtext></msub>'
  return story({text,heading,primary,panels,
    summary:t('同じ鉱山から銅板と粉が出荷される。鉱物の表面での水滴の広がり方が、船荷の重さにどう関わるのか。','One mine ships both cathodes and powder. What does a film of water on a mineral grain have to do with the weight of the cargo?'),
    parts:{1:t('鉱石と船荷','Ore and cargo'),5:t('鉱物の表面と気泡','Mineral surfaces and bubbles'),10:t('炉内の分離','Separation in the furnace'),12:t('輸送と操業の判断','Shipping and plant decisions')},
    refs:[[1,2],[[3],[3,11]],[[2],[2,4]],[[5],[5,6]],[[5,6],[5]],[[7,8,9],[7]],[[8],[7,8]],[[9],[9]],[[8],[8]],[[8],[10]],[[11,12],[12]],[[12],[12]],[[6],[5]],[[11,13],[1,8]]],
    equations:{
      3:eq('C / F = f R / c','<mfrac><mi>C</mi><mi>F</mi></mfrac><mo>=</mo><mfrac><mrow><mi>f</mi><mi>R</mi></mrow><mi>c</mi></mfrac>'),
      5:eq('cos θ = (γSV − γSL) / γLV','<mi mathvariant="normal">cos</mi><mi>θ</mi><mo>=</mo><mfrac><mrow>'+gamma('SV')+'<mo>−</mo>'+gamma('SL')+'</mrow>'+gamma('LV')+'</mfrac>'),
      10:eq('v = Δρ g d² / (18 η)','<mi>v</mi><mo>=</mo><mfrac><mrow><mi>Δρ</mi><mi>g</mi><msup><mi>d</mi><mn>2</mn></msup></mrow><mrow><mn>18</mn><mi>η</mi></mrow></mfrac>')
    },
    see:[link((en?'/en/':'/')+'atlas/',t('元素資源の世界地図','World atlas of mineral resources')),link((en?'/en/':'/')+'self-sufficiency/',t('輸入鉱石と自給率','Imported ore and self-sufficiency')),notes('29-cu',t('銅','Cu'))]
  })
}
