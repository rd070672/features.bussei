import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {metalRates,metalSummary,carbides,interval,vehicleTotals,rack,magnetHistory,operatingPoint} from '../comparisons.mjs'
import {comparisonDefaults,comparisonPlot} from '../comparison-views.mjs'
import {controls} from '../views.mjs'

test('資料の版を接続せず、対象年度と差を版ごとに集計',()=>{
  for(const [key,expected] of [['fy2026',[52.1,50.4,46,37,34.2]],['fy2025',[50.2,52.1,50.4,45.8,37.7]]])
    assert.deepEqual(Object.values(metalRates[key]),expected)
  assert.equal(metalRates.fy2026[2018],undefined)
  assert.equal(metalRates.fy2025[2023],undefined)
  const {year,change,gap}=metalSummary('fy2026')
  assert.equal(year,'2023')
  assert.equal(change.toFixed(1),'-17.9')
  assert.equal(gap.toFixed(1),'45.8')
  assert.equal((metalRates.fy2025[2022]-metalRates.fy2026[2022]).toFixed(1),'0.7')
})
test('5組成の不確かさと単位換算で差を保存',()=>{
  assert.equal(Object.keys(carbides).length,5)
  for(const key of Object.keys(carbides)){
    const a=interval(key,0),b=interval(key,1)
    assert.equal(a.u,b.u)
    assert.equal((a.center-b.center).toFixed(2),'273.15')
    assert.ok(Math.abs((b.hi-b.lo)-2*a.u)<1e-9)
  }
  assert.equal(Math.round(interval('Hf',1).center),3959)
  assert.equal(interval('Hf',0).lo,4148)
  assert.equal(interval('Ta80',0).hi,4260)
  assert.equal(interval('Hf',0).center-interval('Ta80',0).center,54)
  assert.ok(interval('Ta',0).hi<interval('Hf',0).lo)
})
test('EVの品目選択を双方に適用してから合計と倍率を計算',()=>{
  for(const [key,len,total,ratio] of [['all',8,206.7,'6.15'],['nonGraphite',7,140.4,'4.18'],['both',3,77.8,'2.32']]){
    const v=vehicleTotals(key)
    assert.equal(v.keys.length,len)
    assert.equal(v.ev,total)
    assert.equal(v.ice,33.6)
    assert.equal(v.ratio.toFixed(2),ratio)
  }
  assert.deepEqual(vehicleTotals('both').keys,['Cu','Mn','Zn'])
})
test('直流母線の受電端電力と損失の分母',()=>{
  const a=rack(54,1000,10),b=rack(800,1000,10)
  assert.equal(b.amps,1250)
  assert.equal(b.watts,15.625)
  assert.equal(b.percent,0.0015625)
  assert.equal(a.watts.toFixed(2),'3429.36')
  assert.equal((100*b.watts/a.watts).toFixed(2),'0.46')
  for(const v of [54,800])for(let kw=100;kw<=1000;kw+=50){
    assert.equal(rack(v,kw,10).watts/4,rack(v,kw/2,10).watts)
    assert.equal(rack(v,kw,10).watts*2,rack(v,kw,20).watts)
  }
})
test('減磁直線の下の面積は両端で0、Bᵣの半分で最大',()=>{
  assert.deepEqual(Object.values(magnetHistory).map(r=>r[2]),[290,444,451,460])
  for(const key of Object.keys(magnetHistory)){
    const samples=Array.from({length:101},(_,i)=>operatingPoint(key,i).product)
    assert.equal(samples[0],0)
    assert.equal(samples[100],0)
    assert.equal(Math.max(...samples),samples[50])
    assert.ok(Math.abs(operatingPoint(key,50).maximum-samples[50])<1e-9)
  }
  assert.equal(operatingPoint(2004,50).maximum.toFixed(1),'467.5')
})
test('第20〜24回の日英図表、全選択肢、共有条件、出典',()=>{
  for(const en of [true,false])for(const [id,initial] of Object.entries(comparisonDefaults)){
    const t=(ja,eng)=>en?eng:ja
    const form=controls(id,initial,en)
    const html=readFileSync('dist/'+(en?'en/':'')+id+'/index.html','utf8')
    assert.ok(html.includes(comparisonPlot(id,initial,t)))
    assert.ok(html.includes('<figcaption>'))
    assert.ok(html.split('<article>')[1].split('</article>')[0].match(/class="refs"/g).length>=9)
    for(const [,key] of form.matchAll(/<option value="([^"]+)"/g)){
      const states=[{...initial,key}]
      if(id==='melting')states.push({...initial,key,celsius:1})
      for(const [,name,min,max] of form.matchAll(/name="(\w+)" type="range".*?min="(\d+)" max="(\d+)"/g))
        for(const v of [min,max])states.push({...initial,key,[name]:+v})
      for(const state of states){
        const out=comparisonPlot(id,state,t)
        assert.doesNotMatch(out,/NaN|null|undefined|Infinity/)
        if(en)assert.doesNotMatch(out,/[ぁ-んァ-ヶ一-龥]/)
      }
    }
  }
})
