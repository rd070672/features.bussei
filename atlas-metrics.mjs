// The map uses the official (rounded) world total. A probability distribution
// instead needs entries that sum to one. Keep the published 'other' group.
export function distribution(series,column=0){
  const rows=Object.entries(series.rows).filter(([code])=>code!=='WLD').map(([code,row])=>[code,row[column]])
  if(rows.some(([,x])=>!Number.isFinite(x)||x<0))throw new Error('Incomplete national breakdown')
  const total=rows.reduce((s,[,v])=>s+v,0)
  if(!total)throw new Error('Empty breakdown')
  const p=Object.fromEntries(rows.map(([code,v])=>[code,v/total]))
  const known=Object.entries(p).reduce((s,[code,v])=>code==='OTH'?s:s+v*v,0)
  const upper=known+(p.OTH??0)**2
  return {p,total,known,upper}
}

export function compare(p,q){
  const codes=Object.keys(p)
  if(codes.length!==Object.keys(q).length||codes.some(c=>!Object.hasOwn(q,c)))throw new Error('Unmatched groups')
  const changes=Object.fromEntries(codes.map(c=>[c,q[c]-p[c]]))
  const distance=Object.values(changes).reduce((s,d)=>s+Math.abs(d),0)/2
  return {changes,distance}
}

// Two-product balance. Grades share a mass basis. Keep published yield and
// the yield inferred from rounded assays separate, even when they are close.
export function twoProduct(f,c,t){
  if(!(0<=t&&t<f&&f<c))throw new Error('Expected tailings < feed < concentrate')
  const yieldRatio=(f-t)/(c-t)
  return {yieldRatio,recovery:yieldRatio*c/f}
}
export const testResults={feed:.65,grade:20.08,tail:.084,solids:2.84,Cu:87.73,Au:9.22,Ag:26.66,Fe:7.27,S:8.86}
