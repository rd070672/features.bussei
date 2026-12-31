import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {balance} from '../future-energy-ui.mjs'
import {pressure,resistance,internalQ,bandwidth,frontEnd} from '../future-computing-plots.mjs'

test('第3章の水力、励起確率、変調電力の単位と数値',()=>{
 assert.deepEqual(resistance.map(r=>Number((r*600).toFixed(1))),[24.6,21.6])
 assert.deepEqual(pressure.map(balance.cooling),[150.6,141,153.8,132.8])
 assert.deepEqual([0,50,500,1000].map(t=>balance.quantum(t).toFixed(1)),['100.0','90.5','36.8','13.5'])
 assert.deepEqual(internalQ.map(q=>(1e6/q).toFixed(3)),['0.244','0.040'])
 assert.equal(Math.round(16.9e6/(2*Math.PI*4e9)*1e6),672)
 assert.deepEqual(bandwidth,[59,97,null])
 assert.deepEqual([10,110,130].map(balance.photonics),[0.059,0.649,0.767])
 assert.equal(frontEnd.reduce((a,b)=>a+b)*10*80/1000,96)
})

for(const prefix of ['/','/en/'])test('第3章の目次・本文・図注・出典・式 '+prefix,()=>{
 const read=path=>readFileSync('dist'+path+'index.html','utf8')
 const path=prefix+'future/'
 assert.ok(read(path).includes('href="'+path+'cooling/"'))
 for(const [i,id] of ['cooling','quantum','photonics'].entries()){
  const html=read(path+id+'/')
  assert.ok(html.includes('data-number="0'+(7+i)+'"'))
  assert.ok(html.includes('#source-future-'+id))
  assert.equal(html.match(/class="energy-calc"/g).length,1)
  assert.equal(html.match(/<math /g).length,2)
  const body=html.split('<article>')[1].split('</article>')[0]
  for(const link of body.matchAll(/href="(\/[^"#]+)(?:#[^"]+)?"/g)){
   assert.ok(link[1].startsWith(prefix))
   assert.ok(read(link[1].split('?')[0]).includes('<main'))
  }
  const text=body.replace(/<[^>]*>/g,'')
  assert.doesNotMatch(text,/undefined|NaN|�|。。|、、|。、|、。|ののの|をを|がが|にに|をが|はを|がを/)
  if(prefix==='/en/')assert.doesNotMatch(text,/[ぁ-んァ-ン一-龠]/)
  if(id==='photonics')assert.match(body,/＞110/)
 }
})
