// Recalculate the area comparison in /semiconductors/node/ from two pinned LEFs.
// Run manually with Node 24. No network access is needed for site builds or tests.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const {sources}=JSON.parse(readFileSync(new URL('../introductions/node.json',import.meta.url),'utf8'))
async function outlines([url],suffix,height,count){
  const res=await fetch(url,{signal:AbortSignal.timeout(30000)})
  if(!res.ok)throw Error(url+': '+res.status)
  const rows=new Map()
  const nm=value=>{
    const x=Number(value)*1000
    assert.ok(Math.abs(x-Math.round(x))<1e-6,'Non-integral nm: '+value)
    return Math.round(x)
  }
  for(const block of (await res.text()).split(/^MACRO\s+/m).slice(1)){
    const name=block.split(/\s+/)[0]
    assert.ok(name.endsWith(suffix),name)
    const key=name.slice(0,-suffix.length)
    assert.ok(!rows.has(key),key)
    const [,w,h]=block.match(/^\s*SIZE\s+([\d.]+)\s+BY\s+([\d.]+)\s*;/m)
    assert.equal(nm(h),height)
    assert.equal(nm(w)%54,0)
    rows.set(key,nm(w))
  }
  assert.equal(rows.size,count)
  return rows
}
const tall=await outlines(sources.tall,'_ASAP7_75t_R',270,277)
const low=await outlines(sources.short,'_ASAP7_6t_R',216,241)
const width=[0,0,0],area=[0,0,0]
for(const [name,w] of tall){
  if(!low.has(name))continue
  const v=low.get(name)
  width[Math.sign(v-w)+1]++
  area[Math.sign(v*216-w*270)+1]++
  if(v*216>=w*270||name==='NAND2x1')console.log(name,w,v,w*270,v*216)
}
assert.deepEqual(width,[9,124,28])
assert.deepEqual(area,[151,3,7])
console.log('Reduced, unchanged, increased:',{width,area})
