// Original diagrams for the opening article. Values in Fig. 5 are production rates, not detector counts.
export function fusionFigure(id,c,fig){
 const svg=(label,body,height=218)=>`<svg viewBox="0 0 340 ${height}" role="img" aria-label="${label}" class="fusion-diagram">${body}</svg>`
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
 if(id==='waterflow'){
  const name=c('同じ1 Wを、どれだけの水が運ぶか','How much water carries the extra watt?')
  const panel=(y,m)=>{
   const rise=(1/(4.18*m)).toFixed(3),bias=(.10*4.18*m).toFixed(3)
   const lane=dy=>`<path d="M23 ${dy}H205" stroke="#51a6c7" stroke-width="15" stroke-linecap="round" opacity=".32"/>
    <path d="M25 ${dy}H199m-7 -5 7 5-7 5" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <path d="M126 ${dy}H183" stroke="#e99336" stroke-width="${10/m}" stroke-linecap="round"/>`
   return `<g transform="translate(0 ${y})">
    <rect x="2" y="2" width="336" height="144" rx="13" fill="var(--frost)"/>
    ${label(47,26,m+' g/s')}${label(144,26,'+1 W')}${label(272,26,c('温度上昇','True rise'))}
    <path d="M98 15v21l-5 -6m5 6 5 -6" stroke="var(--amber)" stroke-width="2.5" fill="none"/>
    ${m===1?lane(59):lane(47)+lane(71)}
    <rect x="85" y="38" width="26" height="42" rx="5" fill="#cc631c"/>
    <path d="M91 46l14 6-14 7 14 7-14 6" stroke="white" stroke-width="2" fill="none"/>
    <text x="272" y="66" fill="currentColor" text-anchor="middle" font-size="19" font-weight="650">+${rise} K</text>
    <path d="M17 94H323" stroke="currentColor" opacity=".25" stroke-dasharray="4 3"/>
    <path d="M25 108v16" stroke="var(--sea)" stroke-width="5" stroke-linecap="round"/>${atom(25,128,6,'var(--sea)')}
    ${label(99,123,c('ずれ +0.10 K','Offset +0.10 K'))}
    <path d="M169 118h25l-6 -5m6 5-6 5" fill="none" stroke="currentColor" stroke-width="1.8"/>
    ${label(267,123,'+'+bias+' W')}
   </g>`
  }
  return fig(name,svg(name,panel(0,1)+panel(156,2),304),
   c('水色の線1本は毎秒1 gの水、橙は熱を表す。上段と下段で加える熱は同じ。各破線の下は、発熱とは別に、出口温度の読みが0.10 K高い場合の電力の誤差。比熱4.18 J/(g·K)、熱漏れのない定常流を仮定した。','Each blue stream represents 1 g/s of water. The orange heater adds the same power in both panels. Below each dashed line is a separate effect: the power error if the outlet reads 0.10 K high. Steady flow, no losses, specific heat 4.18 J/(g·K).'),'cp')
 }
 if(id==='branches'){
  const name=c('二つの重水素核から生じる粒子','Where the four nucleons go in D–D fusion')
  const nucleon=(x,y,p)=>`<circle cx="${x}" cy="${y}" r="11" fill="${p?'#ad481c':'#236690'}" stroke="var(--paper)" stroke-width="1.2"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="600" fill="white">${p?'p':'n'}</text>`
  const d=x=>nucleon(x-10,36,true)+nucleon(x+10,36,false)
  const branch=(x,upper)=>`<g transform="translate(${x} 0)">
    <rect x="-78" y="104" width="156" height="139" rx="11" fill="var(--frost)"/>
    ${label(0,127,upper?c('中性子を放出','Neutron emitted'):c('陽子を放出','Proton emitted'))}
    ${nucleon(-37,158,true)}${nucleon(-17,158,false)}${nucleon(-27,176,upper)}
    ${label(10,169,'+')}${nucleon(45,164,!upper)}
    ${label(-27,205,upper?'³He':'T')}${label(45,205,upper?'n':'p')}
    ${label(0,231,upper?'3.27 MeV':'4.03 MeV')}
  </g>`
  return fig(name,svg(name,`
    ${d(123)}${d(217)}${label(170,41,'+')}${label(123,15,'D')}${label(217,15,'D')}
    <path d="M123 53L170 63L217 53M170 63V77L83 96m9 -9-9 9 13 2M170 77L257 96m-9 -9 9 9-13 2" stroke="var(--sea)" stroke-width="2.5" fill="none"/>
    ${branch(84,true)}${branch(256,false)}`,248),
    c('陽子（p）2個と中性子（n）2個の組み合わせを追う。左はヘリウム3と中性子、右は三重水素（T）と陽子。数値は各経路の全放出エネルギー。核子の位置や軌道を示す図ではない。','Follow two protons (p) and two neutrons (n). The products are helium-3 and a neutron, or tritium (T) and a proton. Energies are totals for each branch. Positions and paths are schematic.'),'dd')
 }
 if(id==='targets'){
   const station=(offset,on)=>`<g transform="translate(${offset} 0)">
    <rect x="1" y="2" width="161" height="192" rx="8" fill="var(--frost)"/>
    ${label(81,24,on?c('補給中','Loading on'):c('補給前','Loading off'))}
    <rect x="96" y="42" width="60" height="116" fill="#5ab5cf" opacity=".23"/>
    <rect x="76" y="37" height="126" width="20" rx="2" fill="#5682a5"/>
    <path d="M9 107H72m-9 -5 9 5-9 5M9 126H72m-9 -5 9 5-9 5" stroke="var(--amber)" fill="none" stroke-width="2.8"/>
    ${label(34,94,'D⁺')}${label(127,63,'D₂O')}${label(86,184,'Pd')}
    <path d="M78 104L35 50l1 11m-1 -11 11 3" stroke="currentColor" stroke-dasharray="4 2" fill="none" stroke-width="1.8"/>${label(22,52,'n')}
    ${[65,94,123].map(y=>atom(85,y,3.7,'#ffcf76')).join('')}
    ${on?[82,110,138].map(y=>`<path d="M143 ${y}h-44l7 -5m-7 5 7 5" stroke="var(--sea)" fill="none" stroke-width="2.2"/>${atom(89,y,3.7,'#ffcf76')}`).join(''):''}
   </g>`
   const diagram=svg(c('イオン照射を続けたまま、右から重水素を補給する','Ion bombardment continues as deuterium loading starts from the right'),station(2,false)+station(176,true),200)
   const rows=[['135.5(5)','156.7(4)'],['142.9(5)','159.2(5)'],['138.6(3)','164.3(13)']]
   const head=[c('標的','Target'),c('補給前','Before'),c('補給後','After'),c('増加率','Rise')]
   const body=rows.map(([a,b],j)=>`<tr><th scope="row">${j+1}</th><td>${a}</td><td>${b}</td><td>${(100*(parseFloat(b)/parseFloat(a)-1)).toFixed(1)}%</td></tr>`).join('')
   return fig(c('重水素の補給前後での中性子発生率','Neutron production before and after loading'),
    diagram+`<table class="fusion-targets"><thead><tr>${head.map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead><tbody>${body}</tbody></table>`,
    c('左からのイオン照射は両条件で共通。板の右側からの重水素の補給だけを切り替える。点の数は濃度を表さない。表の単位は個/秒。括弧は末尾の桁の不確かさ。原論文の図3に対応する本文の飽和値を使い、各標的の補給前を基準に増加率を計算した。','Ions strike from the left in both panels. Only the supply from the right changes. Dots do not encode concentrations. Rates in neutrons per second. Parentheses give uncertainties in the last digits. Increases use each target’s initial rate and the plateau values reported with Fig. 3.'),'beam')
 }
 throw Error('Unknown cold fusion figure: '+id)
}
