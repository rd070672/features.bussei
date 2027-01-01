// Original diagrams for the opening article. Values in Fig. 5 are production rates, not detector counts.
export function fusionFigure(id,c,fig,slider){
 const svg=(label,body)=>`<svg viewBox="0 0 340 218" role="img" aria-label="${label}" class="fusion-diagram">${body}</svg>`
 const label=(x,y,s)=>`<text x="${x}" y="${y}" fill="currentColor" text-anchor="middle" font-size="14">${s}</text>`
 const atom=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="var(--paper)" stroke-width="1.5"/>`
 if(id==='boundary'){
  const name=c('熱量計の内側と外側','What crosses the calorimeter boundary?')
  return fig(name,svg(name,`
  <rect x="54" y="37" width="232" height="146" rx="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
  <path d="M80 67V159H260V67" stroke="#56acca" stroke-width="17" fill="none" stroke-linejoin="round"/>
  <path d="M9 154H79M260 73H329" fill="none" stroke="#56acca" stroke-width="9"/>
  <path d="M40 144l15 10-15 10m275-101 15 10-15 10" fill="none" stroke="var(--sea)" stroke-width="3"/>
  <path d="M100 65V140H240V65" stroke="currentColor" stroke-width="2" fill="none"/>
  <rect x="102" y="94" width="136" height="45" fill="#5aa7c9" opacity=".23"/>
  <path d="M124 126V16H108M216 126V16H232" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="117" y="74" width="14" height="53" fill="#849bb5"/><rect x="209" y="74" width="14" height="53" fill="#849bb5"/>
  <path d="M175 82V26" stroke="var(--amber)" stroke-width="3"/><path d="M169 32L175 21L181 32" fill="var(--amber)"/>
  ${[[138,117],[145,98],[151,84],[195,108],[189,92],[170,66]].map(([x,y])=>atom(x,y,4,'#d49049')).join('')}
  ${label(81,20,c('電力','Power'))}${label(175,13,c('気体','Gas'))}${label(35,134,c('入口','Inlet'))}${label(308,103,c('出口','Outlet'))}
  ${label(171,207,c('破線：測定の境界','Dashed line: system boundary'))}`),
  c('水色は冷却水の流路。気体が境界のどちら側で水に戻るかで、回収する熱が変わる。電極と配管の配置は模式的に示した。','Blue marks the cooling circuit. Heat recovery depends on which side of the boundary the gases recombine on. Schematic, not to scale.'),'callisto water')
 }
 if(id==='interstitial'){
  const name=c('水素を囲む六つのパラジウム原子','Six palladium atoms around a hydrogen atom')
  const ring=[[56,78],[163,70],[211,139],[104,147]],ends=[[134,25],[134,193]]
  return fig(name,svg(name,`
    <g stroke="var(--sea)" stroke-width="1.6" fill="none">
    <polygon points="${ring.join(' ')}" fill="#73afcb" fill-opacity=".14"/>
    ${ends.map(([a,b])=>ring.map(([x,y])=>`<path d="M${a} ${b}L${x} ${y}"/>`).join('')).join('')}
    <path stroke-dasharray="4 3" d="M134 25V193M56 78L211 139M163 70L104 147"/></g>
    ${[...ring,...ends].map(([x,y])=>atom(x,y,18,'#6187a9')).join('')}
    ${atom(134,109,10,'#e4942a')}
    ${atom(256,80,13,'#6187a9')}${label(296,85,'Pd')}
    ${atom(256,120,8,'#e4942a')}${label(296,125,'H, D')}`),
    c('青は各面の中心にあるPd。橙は八面体位置にある軽水素または重水素。線は位置関係を示し、化学結合を表さない。','Blue: Pd atoms at the face centres. Orange: hydrogen or deuterium at the octahedral site. Lines show geometry, not bonds.'),'pd strain')
 }
 if(id==='waterflow')return fig(c('流量を変えて1 Wの差を読む','Change the flow to resolve one watt'),
   slider('mass-flow',0.5,3,0.1,1,c('水の質量流量','Water mass flow'),[c('1 Wに相当する温度差','Temperature rise for 1 W'),c('0.10 Kのずれによる誤差','Power error for a 0.10 K offset')],['0.50 K','1.30 W'],c('流量を増やすと、電力の誤差はどう変わるだろう。','Which quantity grows as the flow increases?')),
   c('比熱を4.18 J/(g·K)とした定常流の計算。熱の漏れはなく、温度差だけに一定の偏りがあると仮定した。','Steady flow with a specific heat capacity of 4.18 J/(g·K), no heat leakage and a constant bias in the temperature difference.'),'cp')
 if(id==='branches'){
   const name=c('重水素どうしの核融合で生じる粒子','Two main branches of deuterium fusion')
   return fig(name,svg(name,`
    <path d="M94 110H121L166 47H194M121 110L166 169H194" stroke="var(--sea)" stroke-width="2.5" fill="none"/>
    <path d="M186 41l12 6-12 6m0 110 12 6-12 6" fill="var(--sea)"/>
    ${label(49,115,'D + D')}${label(251,52,'³He + n')}${label(251,81,'3.27 MeV')}
    ${label(251,174,'T + p')}${label(251,203,'4.03 MeV')}
    ${label(247,23,c('中性子を放出','Neutron branch'))}${label(247,145,c('陽子を放出','Proton branch'))}`),
    c('Tは三重水素、nは中性子、pは陽子。数値は各経路の全放出エネルギーで、粒子一個の運動エネルギーではない。','T denotes tritium, n a neutron and p a proton. Each value is the total release for that branch, not the kinetic energy of a single particle.'),'dd')
 }
 if(id==='targets'){
   const rows=[['135.5(5)','156.7(4)'],['142.9(5)','159.2(5)'],['138.6(3)','164.3(13)']]
   const head=[c('標的','Target'),c('補給前','Before'),c('補給後','After'),c('増加率','Rise')]
   const body=rows.map(([a,b],j)=>`<tr><th scope="row">${j+1}</th><td>${a}</td><td>${b}</td><td>${(100*(parseFloat(b)/parseFloat(a)-1)).toFixed(1)}%</td></tr>`).join('')
   return fig(c('重水素の補給前後での中性子発生率','Neutron production before and after loading'),
    `<table class="fusion-targets"><thead><tr>${head.map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead><tbody>${body}</tbody></table>`,
    c('単位は個/秒。括弧は末尾の桁の不確かさ。原論文の図3に対応する本文の飽和値を使い、各標的の補給前を基準に増加率を計算した。両条件ともイオンを照射している。','Rates in neutrons per second. Parentheses give uncertainties in the last digits. Increases use each target’s initial rate and the plateau values reported with Fig. 3. The beam was on in both phases.'),'beam')
 }
 throw Error('Unknown cold fusion figure: '+id)
}
