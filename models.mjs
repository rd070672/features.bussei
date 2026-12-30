export const elements = {
  Li:['リチウム','Lithium',3,2,1], V:['バナジウム','Vanadium',23,4,5], Mn:['マンガン','Manganese',25,4,7],
  Co:['コバルト','Cobalt',27,4,9], Ni:['ニッケル','Nickel',28,4,10], Cu:['銅','Copper',29,4,11],
  Zn:['亜鉛','Zinc',30,4,12], Nb:['ニオブ','Niobium',41,5,5], Mo:['モリブデン','Molybdenum',42,5,6],
  Pd:['パラジウム','Palladium',46,5,10], Ag:['銀','Silver',47,5,11], Sn:['スズ','Tin',50,5,14],
  Ta:['タンタル','Tantalum',73,6,5], Pt:['白金','Platinum',78,6,10], Au:['金','Gold',79,6,11],
  REO:['希土類（酸化物換算）','Rare earths (oxide equivalent)']
}
export const metals = Object.keys(elements)
export const finite = Number.isFinite
export const mcs = page => 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026_ver.1.2.pdf#page='+page
export const ratioKeys = data => metals.filter(k=>k!=='Li' && data[k].rows.WLD.slice(0,2).every(finite))
export function ratio(data,key) {
  if (!ratioKeys(data).includes(key)) throw Error('Incompatible totals')
  const [production,reserve]=data[key].rows.WLD
  return reserve/production
}
// First year P, then compound annual change. No reserve additions or feedbacks.
export const cumulative = (years,growth) => growth===0 ? years : Math.expm1(years*Math.log1p(growth))/growth
export const crossing = (rp,growth) => growth===0 ? rp : Math.log1p(rp*growth)/Math.log1p(growth)
export const weights={Li:6.94,Ni:58.693,Mn:54.938,Co:58.933,Fe:55.845,P:30.974,O:15.999}
export const formulas={
  NMC111:{Li:1,Ni:1/3,Mn:1/3,Co:1/3,O:2},
  NMC622:{Li:1,Ni:.6,Mn:.2,Co:.2,O:2},
  NMC811:{Li:1,Ni:.8,Mn:.1,Co:.1,O:2},
  LFP:{Li:1,Fe:1,P:1,O:4}
}
export function composition(id,kg){
  const masses=Object.entries(formulas[id]).map(([s,n])=>[s,weights[s]*n])
  const mass=masses.reduce((sum,[,v])=>sum+v,0)
  return {mass,parts:Object.fromEntries(masses.map(([s,v])=>[s,kg*v/mass]))}
}
// Stoichiometric CdTe, sufficient Cd, complete conversion. CIAAW 2024.
export const cdteKg = teKg => teKg*(112.41+127.60)/127.60
export const companionKg = (tonnes,ppm,recovery) => tonnes*ppm/1000*recovery/100
export const sources = {
  Cu:[['Se',172],['Te',192],['Ag',177]],
  Zn:[['In',103],['Ge',92],['Ga',86],['Cd',64],['Ag',177]],
  Al:[['Ga',86]],
  Au:[['Ag',177]]
}
export const num=(n,d=0)=>n.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d})
export const amount=n=>num(n,Number.isInteger(n)?0:1)
export const sourceName = 'USGS · Mineral Commodity Summaries 2026 · v1.2'
export const metricAllowed=(key,metric)=>metric===0 || (metric===1&&!['Pt','Pd'].includes(key)) || (metric===2&&key==='Cu')
export const chartData = d => Object.entries(d).filter(([,m])=>m.ppm)
