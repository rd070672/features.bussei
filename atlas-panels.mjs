import {compare,distribution,testResults} from './atlas-metrics.mjs'

// Text labels and complete values stay visible with scripts disabled.
export function atlasPanels(data,t,en,refs){
  const {cu,study,au,ni,co,ree,jp}=refs
  const fig=(id,heading,body,note,source)=>`<figure class="atlas-plot" aria-labelledby="plot-${id}">
    <h3 id="plot-${id}"><span>FIG. 0${id}</span>${heading}</h3>
    ${body}
    <figcaption>${note}<div class="refs">${source}</div></figcaption></figure>`
  const strip=(label,value,display,extra='')=>`<div class="strip ${extra}"><span>${label}</span><i><b style="width:${value}%"></b></i><strong>${display}</strong></div>`
  const names={CHN:t('中国','China'),JPN:t('日本','Japan'),CHL:t('チリ','Chile'),COD:t('コンゴ民主共和国','DR Congo'),PER:t('ペルー','Peru')}
  const stages=[t('鉱山','Mining'),t('精製','Refining')]
  const dual=['CHL','CHN','COD','JPN'].map(code=>{
    const pair=[0,2].map((col,i)=>{
      const share=data.Cu.rows[code][col]/data.Cu.rows.WLD[col]*100
      return strip(stages[i],2*share,share.toFixed(1)+'%',i?'warm':'')
    })
    return `<div class="dual"><strong>${names[code]}</strong><div>${pair.join('')}</div></div>`
  }).join('')
  const recovery=Object.entries({[t('全固体','Solids')]:testResults.solids,Cu:testResults.Cu,Fe:testResults.Fe,Au:testResults.Au,Ag:testResults.Ag}).map(([name,v])=>strip(name,v,v.toFixed(2)+'%',name==='Cu'?'warm':'')).join('')
  const ore=`<div id="balance" class="ore-path">
    <div>${t('原鉱','Feed')}<strong>1,000 kg</strong><small>Cu 0.65%</small></div><span aria-hidden="true">→</span>
    <div>${t('精鉱','Concentrate')}<strong>28.4 kg</strong><small>Cu 20.08%</small></div>
    <div>${t('尾鉱','Tailings')}<strong>971.6 kg</strong><small>Cu 0.084%</small></div>
  </div>`
  const mine=distribution(data.Cu),refined=distribution(data.Cu,2)
  const {distance,changes}=compare(mine.p,refined.p)
  const changeCodes=['CHL','PER','COD','JPN','CHN']
  const moves=changeCodes.map(code=>{
    const d=100*changes[code]
    return `<div class="shift"><span>${names[code]}</span><i><b class="${d>0?'rise':'fall'}" style="width:${Math.abs(d)}%"></b></i><strong>${d>0?'+':'−'}${Math.abs(d).toFixed(1)}</strong></div>`
  }).join('')
  const ranges=[[t('金鉱山','Gold mines'),distribution(data.Au)],[t('銅鉱山','Cu mines'),mine],[t('銅精製','Cu refining'),refined],[t('ニッケル鉱山','Ni mines'),distribution(data.Ni)],[t('コバルト鉱山','Co mines'),distribution(data.Co)]].map(([name,{known,upper}])=>`<div class="interval"><span>${name}</span><i><b style="left:${100*known/.6}%;width:${100*(upper-known)/.6}%"></b></i><strong>${known.toFixed(3)}–${upper.toFixed(3)}</strong></div>`).join('')
  const rare=[[t('採掘','Mining'),60],[t('分離・精製','Refining'),91],[t('焼結磁石','Sintered magnets'),94]].map(([stage,v],i)=>strip(stage,v,v+'%',i===2?'warm':'')).join('')
  const imports=[[names.CHL,543],[names.PER,204],[t('インドネシア','Indonesia'),136],[t('カナダ','Canada'),110],[t('その他','Other'),1230-543-204-136-110]]
  const flows=`<div class="imports"><div aria-hidden="true">${imports.map(([,v])=>`<i style="flex:${v}"></i>`).join('')}</div>
    ${imports.map(([name,v])=>`<span>${name} <b>${en?v:(v/10).toFixed(1)}</b></span>`).join('')}</div>`
  return {
    0:fig(2,t('銅の世界シェアを工程別に比べる','Copper shares by production stage'),dual,
      t('2025年推計。棒の右端は世界計の50%。同じ国の二つの棒は、それぞれの工程で世界の何割を担うかを示す。','2025 estimates. Each track ends at 50% of the corresponding world total.'),cu),
    2:fig(3,t('原鉱から精鉱に移る割合','What reaches the concentrate?'),ore+recovery,
      t('普洱の鉱石を使った閉回路浮選試験。上段は乾燥原鉱1トンに換算した質量と銅品位。下段は原鉱中の各成分をそれぞれ100%とした分配率。商業鉱山の平均値ではない。','Closed-circuit flotation of Pu’er ore. Dry masses scaled to one tonne of feed, with copper grades. Bars give the percentage of each feed component reaching the concentrate. These results are specific to this test.'),study),
    4:fig(4,t('銅の精製シェアと鉱山シェアの差','Refinery share minus mine share'),
      `<div class="atlas-scale shift-head"><span>${t('← 鉱山','← Mining')}</span>0<span>${t('精製 →','Refining →')}</span></div>${moves}<div class="gap-result">${t('全18区分の全変動距離','Total variation across all 18 groups')}<strong>${distance.toFixed(3)}</strong></div>`,
      t('単位はパーセントポイント。中央は差がゼロ、両端は±50。図には5か国を抜粋。距離は「その他」を含む全区分で計算した。','Percentage points, from −50 to +50. Five countries shown. Distance uses every row including “Other”.'),cu),
    6:fig(5,t('国別の生産集中度が取り得る範囲','Bounds on production concentration'),
      `<div class="atlas-scale"><span>0</span><span>0.2</span><span>0.4</span><span>0.6</span></div>${ranges}`,
      t('2025年推計に基づくHHI。線の両端は「その他」の内訳が不明なことによる上下限。統計的な信頼区間ではない。表示は小数第3位まで。','HHI calculated from 2025 estimates. The intervals reflect unidentified shares in “Other”, not statistical uncertainty. Rounded to three decimals.'),au+' · '+cu+' · '+ni+' · '+co),
    8:fig(6,t('磁石の製造工程で中国が占める割合','China’s share at each stage of magnet production'),
      `<div class="ree-shares">${rare}</div>`,
      t('2024年。上の2本は磁石用の4元素、最後の1本は焼結永久磁石。各工程の世界計を100%とした。工程間の歩留まりは示さない。','2024. The first two bars cover four magnet rare earths, the third covers sintered permanent magnets. Each denominator is the global output of that stage. These are not process yields.'),ree),
    9:fig(7,t('日本が輸入した銅精鉱はどこから来たか','Origins of Japanese copper ore and concentrate imports'),flows,
      t('2024年、銅純分で計123万トン。数値の単位は万トン。「その他」は合計から上位4か国を除いた分。','2024, in thousand tonnes of contained copper. Total 1,230. “Other” is the total less the top four origins.'),jp)
  }
}
