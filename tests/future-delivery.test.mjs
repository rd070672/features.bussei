import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {balance} from '../future-energy-ui.mjs'
import {initialCapacity,crackCycles,growth,heatBudget,coldPower,heatFlow,conventional,plantPower} from '../future-delivery-plots.mjs'

test('拘束圧の面積換算・1 Cの容量',()=>{
  assert.deepEqual(initialCapacity,[[25,125,125],[1,90,50]])
  assert.deepEqual([5,10,20].map(balance['solid-cell']),[6250,25000,100000])
})
test('水素混合率とCT試験の区間平均を分ける',()=>{
  assert.deepEqual(crackCycles.map(r=>r[0]),[0,10,25,75,100])
  for(const i of [1,2])assert.equal(Math.round(100*(1-crackCycles[1][i]/crackCycles[0][i])),i===1?6:32)
  assert.deepEqual(growth.map(x=>x.toFixed(1)),['5.7','44.1'])
  assert.equal(balance.pipeline(8.8).toFixed(2),'3.16')
})
test('熱負荷、補機の消費電力、CVケーブルの損失を別々に照合',()=>{
  assert.equal(heatBudget.reduce((a,b)=>a+b),1400)
  assert.equal(Math.round(heatFlow(2.3)),1667)
  assert.equal(coldPower.reduce((a,b)=>a+b).toFixed(1),'118.1')
  assert.equal((100*(1-plantPower/conventional)).toFixed(1),'95.3')
  assert.deepEqual([100,50,25].map(balance.cable),[612,153,38.25])
})
for(const base of ['/','/en/'])test('第2章の通し番号・親子リンク・旧記事からの導線 '+base,()=>{
  const read=path=>readFileSync('dist'+base+path+'index.html','utf8')
  assert.ok(read('future/electrolysis/').includes('rel="next" href="'+base+'future/solid-cell/"'))
  assert.ok(read('future/').includes('href="'+base+'future/solid-cell/"'))
  for(const [i,name] of ['solid-cell','pipeline','cable'].entries()){
    const html=read('future/'+name+'/')
    assert.ok(html.includes('data-number="0'+(i+4)+'"'))
    assert.ok(html.includes((base==='/'?'第2章':'Chapter 2')+' '))
    assert.ok(html.includes('#source-future-'+name))
    assert.equal(html.match(/class="energy-calc"/g).length,1)
    assert.equal(html.match(/<figure /g).length,name==='solid-cell'?4:5)
    for(const link of html.split('<article>')[1].split('</article>')[0].matchAll(/href="(\/[^"#]+)(?:#[^"]+)?"/g)){
      assert.ok(link[1].startsWith(base))
      assert.ok(read(link[1].split('?')[0].slice(base.length)).includes('<main'))
    }
  }
})
