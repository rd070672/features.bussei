// Sources, definitions and rounding tests are in SOURCES.md and tests/copper.test.mjs.
// Rates in %, except for dimensionless fractions in returned balances.
export const market={
  2024:{cu:9142,al:2419,fx:151.4551},
  2025:{cu:9947,al:2632,fx:149.5686}
}
export const sen=[0.4187,0.4056,0.3834,0.3907,0.3006,0.2421,0.2017] // kg CO2e/kWh, 2018–24
export const cathode={total:3638.01/1000,fossil:3515.23/1000,resources:41840.09/1000}
export const faraday=1.602176634e-19*6.02214076e23
export const charge=z=>z*faraday/0.063546 // C/kg
export const electricity=(volts,eff,z=2)=>charge(z)*volts/(3.6e6*eff/100)
export function oreBalance(grade,recovery,kg=1){
  const feed=kg/(recovery/100),ore=feed/(grade/100)
  return {ore,feed,lost:feed-kg,kg,concentrate:kg/.25}
}
export function wireCost(length,area,year=2025){
  // mm² × m gives cm³. Use matched DC resistances at 20 °C.
  const {cu,al,fx}=market[year]
  const cuKg=length*area*8.96/1000,alArea=area*2.82/1.68,alKg=length*alArea*2.70/1000
  return {cuKg,alKg,alArea,ohm:.0168*length/area,cuCost:cuKg*cu*fx/1000,alCost:alKg*al*fx/1000}
}
export function priceEffect(){
  const a=market[2024],b=market[2025]
  return {metal:(b.cu-a.cu)*(a.fx+b.fx)/2000,fx:(b.cu+a.cu)*(b.fx-a.fx)/2000}
}
export const rates=(mass,grade)=>[oreBalance(grade,90,mass).ore,mass*market[2025].cu/1000,mass*cathode.total,mass*cathode.resources]
export const cuFigures={
  atlas:{grade:0.50,recovery:90},
  'copper-price':{length:100,area:2,year:2025},
  'copper-footprint':{kwh:2.2,grid:2024},
  'copper-energy':{voltage:2,eff:90}
}
const digits=(x,d)=>x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
export const indicatorText=(m,g)=>rates(m,g).map((v,i)=>digits(v,[1,3,2,2][i]))
export function copperControls(id,t){
  const initial=cuFigures[id]
  function slider(name,label,unit,min,max,step){
    const v=initial[name]
    return `<div class="sliding"><label for="${name}">${label}</label><output for="${name}">${v} ${unit}</output><input id="${name}" name="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-unit="${unit}" aria-valuetext="${v} ${unit}"></div>`
  }
  if(id==='atlas')return slider('grade',t('鉱石の銅品位','Ore grade'),'%','0.2',1.5,.05)+slider('recovery',t('選鉱の銅回収率','Mill recovery'),'%',60,98,1)
  if(id==='copper-price')return slider('length',t('導体の長さ','Conductor length'),'m',10,300,10)+slider('area',t('銅線の断面積','Copper cross-section'),'mm²',.5,10,.5)+slider('year',t('価格と為替の年','Price and FX year'),'',2024,2025,1)
  if(id==='copper-footprint')return slider('kwh',t('仮定する電力量','Assumed electricity use'),'kWh/kg',.5,5,.1)+slider('grid',t('チリの系統係数の年','Chilean grid year'),'',2018,2024,1)
  return slider('voltage',t('槽電圧','Cell voltage'),'V',1.5,2.5,.05)+slider('eff',t('電流効率','Current efficiency'),'%',75,100,1)
}
export function copperChart(id,s,t){
  const v=(n,u,d=2)=>`${digits(n,d)} <small>${u}</small>`
  const stat=(label,value)=>`<div><span>${label}</span><b>${value}</b></div>`
  const bars=(rows,max,unit,d,hot)=>rows.map(([label,value],i)=>`<div class="cu-bar${i===hot?' chosen':''}"><span>${label}</span><i><b style="width:${100*value/max}%"></b></i><strong>${v(value,unit,d)}</strong></div>`).join('')
  const plot=(metrics,name,body,desc)=>`<div class="cu-stats" role="status" aria-atomic="true">${metrics}</div><div class="cu-plot"><b>${name}</b>${body}<p>${desc}</p></div>`
  function comparison(points,value,label,calc,unit,d){
    const xs=[...new Set([...points,value])].sort((a,b)=>a-b)
    const rows=xs.map(x=>[(x===value?t('設定 ','Selected '):'')+label(x),calc(x)])
    return bars(rows,Math.max(...rows.map(r=>r[1])),unit,d,xs.indexOf(value))
  }
  if(id==='atlas'){
    const {grade,recovery}=s
    const x=oreBalance(grade,recovery)
    return plot(stat(t('必要な鉱石','Ore feed'),v(x.ore,'kg',1))+stat(t('原料中の銅','Copper in feed'),v(x.feed,'kg',3))+stat(t('回収できない銅','Copper lost'),v(x.lost*1000,'g',1)),
      t('品位別の鉱石量','Ore feed by grade')+' · '+recovery+'%',
      comparison([.25,.5,1],grade,g=>digits(g,2)+'%',g=>oreBalance(g,recovery).ore,'kg',1),
      t('精鉱中に銅1 kgを回収する試算。乾燥精鉱の品位を25%とすると精鉱は4 kg。製錬以降の損失は含まない。','For 1 kg of Cu recovered in concentrate. At 25% Cu, that is 4 kg of dry concentrate. Losses after the mill are excluded.'))
  }
  if(id==='copper-price'){
    const {length,area,year}=s,x=wireCost(length,area,year)
    const yen=t('円','JPY')
    const rows=[['Cu · '+digits(area,2)+' mm²',x.cuCost],['Al · '+digits(x.alArea,2)+' mm²',x.alCost]]
    return plot(stat(t('抵抗（共通）','Resistance of each'),v(x.ohm,'Ω',3))+stat(t('銅の質量','Copper mass'),v(x.cuKg,'kg',3))+stat(t('アルミの質量','Aluminium mass'),v(x.alKg,'kg',3)),
      t('同じ抵抗にそろえた金属代','Metal cost at equal resistance')+' · '+year,bars(rows,x.cuCost,yen,1,0),
      t('20℃の導体1本。銅とアルミそれぞれの年平均価格に同年の平均為替を掛けた試算。被覆や端子の費用は含まない。','One conductor at 20 °C. Annual mean metal prices multiplied by the same year’s mean exchange rate. Insulation and terminations excluded.'))
  }
  if(id==='copper-footprint'){
    const {grid,kwh}=s,i=grid-2018
    return plot(stat(t('電力の排出係数','Grid factor'),v(sen[i],'kg CO₂e/kWh',4))+stat(t('電力由来の排出量','From electricity'),v(kwh*sen[i],'kg CO₂e',3))+stat(t('2018年比の減少量','Reduction vs 2018'),v(kwh*(sen[0]-sen[i]),'kg CO₂e',3)),
      t('銅1 kgに同じ電力量を使う場合','Fixed electricity use per kg of copper'),
      bars(sen.map((f,j)=>[j+2018,kwh*f]),sen[0]*kwh,'kg CO₂e',3,i),
      t('チリの全国電力系統（SEN）の年別係数を使った仮想工程。実際の製品の総排出量とは区別する。','A hypothetical process using annual Chilean grid factors (SEN). These bars cover electricity alone.'))
  }
  const {voltage,eff}=s,k=electricity(voltage,eff)
  return plot(stat(t('通電量','Charge passed'),v(charge(2)/3600/(eff/100),'Ah',1))+stat(t('直流電力量','DC energy'),v(k,'kWh',3))+stat(t('0.10 Vの差に相当','Per 0.10 V'),v(electricity(.1,eff)*1000,'Wh',1)),
    t('槽電圧と電力量','Cell voltage and energy')+' · Cu²⁺ · '+eff+'%',comparison([1.5,2,2.5],voltage,u=>digits(u,2)+' V',u=>electricity(u,eff),'kWh',3),
    t('銅1 kgの電解採取に必要な電力量。電流効率を固定した感度分析で、すべての組み合わせが操業できるとは限らない。','DC energy for electrowinning 1 kg of copper. A sensitivity test at fixed current efficiency. Some combinations may be infeasible.'))
}
