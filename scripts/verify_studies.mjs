// Offline comparison with the original NIST and Nobel files. See SOURCES.md for URLs.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {fits,awards,conductivity} from '../physics.mjs'
const read=name=>readFileSync('.cache/'+name,'utf8')
const cases=[['al',0,1,.5],['ss',1,1,2],['cu50',2,1,2],['cu300',2,4,1]]
for(const [id,index,col,error] of cases){
  const text=read('thermal'+index+'.html')
  const rows=[...text.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(row=>
    [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(c=>c[1].replace(/<[^>]+>|&nbsp;|\s/g,'').trim()))
  const coeffs=[...'abcdefghi'].map(label=>Number(rows.find(row=>row[0]===label)[col]))
  assert.deepEqual(coeffs,fits[id],id)
  const err=rows.find(row=>row[0]?.toLowerCase().includes('error'))
  assert.equal(Number(err[col]),error)
  for(let T=4;T<=300;T++){
    const [a,b,c,d,e,f,g,h,i]=coeffs
    const result=index===2?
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
console.log('NIST 36 coefficients, 4 fit errors and 1188 values OK. Nobel years 7, laureate names',names)
