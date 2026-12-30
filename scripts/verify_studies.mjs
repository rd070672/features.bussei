// Offline comparison with the CryoHeatFlow and Nobel files. See SOURCES.md for URLs.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {fits,awards,conductivity} from '../physics.mjs'
const read=name=>readFileSync('.cache/'+name,'utf8')
// Read the text of conductivity.py from the published sdist without executing it.
const src=read('conductivity.py')
for(const [id,fn] of Object.entries({al:'al6061',ss:'ss',cu50:'cu_rrr50',cu100:'cu_rrr100'})){
  const def=src.split('def k_'+fn+'(')[1].split('\ndef ')[0]
  const coeffs=def.match(/a,b,c,d,e,f,g,h,i\s*=\s*\[([^\]]+)\]/)[1].split(',').map(Number)
  assert.deepEqual(coeffs,fits[id],id)
  for(let T=4;T<=300;T++){
    const [a,b,c,d,e,f,g,h,i]=coeffs
    const result=id.startsWith('cu')?
      (a+c*T**.5+e*T+g*T**1.5+i*T*T)/(1+b*T**.5+d*T+f*T**1.5+h*T*T):
      coeffs.reduce((s,v,n)=>s+v*Math.log10(T)**n,0)
    assert.ok(Math.abs(conductivity(id,T)/10**result-1)<1e-9)
  }
}
const {nobelPrizes}=JSON.parse(read('awards.json'))
let names=0
for(const [year,entry] of Object.entries(awards)){
  const prize=nobelPrizes.find(p=>p.awardYear===year&&p.category.en==='Physics')
  assert.deepEqual(prize.laureates.map(l=>l.knownName.en),entry[2])
  names+=entry[2].length
}
console.log('CryoHeatFlow 1.1.0, 36 coefficients and 1188 values OK. Nobel years',Object.keys(awards).length,'laureate entries',names)
