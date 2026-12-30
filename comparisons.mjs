// Each METI edition stays a separate series. The keys are Japanese fiscal years.
// See SOURCES.md, issues 20–24, for the exact editions and data fields.
export const metalRates={
  'fy2026':{2019:52.1,2020:50.4,2021:46.0,2022:37.0,2023:34.2},
  'fy2025':{2018:50.2,2019:52.1,2020:50.4,2021:45.8,2022:37.7}
}
export const goal=80
export function metalSummary(key){
  const points=Object.entries(metalRates[key])
  const [firstYear,first]=points[0], [year,last]=points.at(-1)
  return {points,firstYear,year,last,change:last-first,gap:goal-last}
}

// Qu et al. (2026), Table 1. Survey values, °C.
export const carbides={Hf:['HfC',3900],Ta:['TaC',3800],Zr:['ZrC',3530],Ti:['TiC',3067]}
export const meltingPoint=(key,celsius)=>carbides[key][1]+(celsius?0:273.15)
// Zheng et al. (2025), Table 1. wt% HfC, relative density %, thickness mm, time s, reported mm/s.
export const ablation=[[5,98.2,5.1,245,.0208],[10,99.9,5.3,302,.0175],[15,99.9,5.1,241,.0211],[20,97.1,5.2,224,.0232]]

// IEA (2021). Tenths of a kg per vehicle. Null denotes no separate amount listed.
export const carInputs={
  graphite:['黒鉛','Graphite',663,null],Cu:['銅','Copper',532,223],Ni:['ニッケル','Nickel',399,null],
  Mn:['マンガン','Manganese',245,112],Co:['コバルト','Cobalt',133,null],Li:['リチウム','Lithium',89,null],
  REE:['希土類','Rare earths',5,null],Zn:['亜鉛','Zinc',1,1]
}
export function vehicleTotals(scope){
  const keys=Object.keys(carInputs).filter(k=>scope==='all'||(scope==='nonGraphite'?k!=='graphite':carInputs[k][3]!==null))
  const [ev,ice]=[2,3].map(i=>keys.map(k=>carInputs[k][i]).filter(v=>v!==null).reduce((a,b)=>a+b,0)/10)
  return {keys,ev,ice,ratio:ev/ice}
}

// Voltage and power at the load. Heat is for the entire loop, at a fixed resistance.
export function rack(voltage,kw,microOhms){
  const amps=1000*kw/voltage
  const watts=amps**2*microOhms*1e-6
  return {amps,watts,percent:watts/(kw*1000)*100}
}

// Published examples: year, remanence (T), maximum energy product (kJ/m³).
export const magnetHistory={
  '1984':['Sagawa',1.23,290],'2000':['Kaneko',1.514,444],
  '2002':['Rodewald',1.519,451],'2004':['Kuniyoshi',1.533,460]
}
const mu0=4*Math.PI*1e-7 // engineering approximation, H/m
export function operatingPoint(year,percent){
  const [,br,reported]=magnetHistory[year],b=br*(percent/100)
  const h=(br-b)/mu0/1000 // |H| in kA/m
  return {br,reported,b,h,product:b*h,maximum:br**2/(4*mu0)/1000}
}
