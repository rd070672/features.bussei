import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {solarRows,solarNotice} from '../records.mjs'
import {indents,equivalentDiagonal,vickers,fibers,specific,historyTable,datedCount,physicalThickness,solarSeries,outputMW} from '../evidence.mjs'
import {evidenceDefaults,evidencePlot} from '../evidence-views.mjs'
import {controls} from '../views.mjs'

test('圧痕の面積換算、表の表示桁と感度',()=>{
  assert.equal(Object.keys(indents).length,5)
  for(const [f,a,d,h,c] of Object.values(indents)){
    assert.equal(+equivalentDiagonal(a).toFixed(2),d)
    assert.ok(Math.abs(vickers(f,d,c)-h)<0.1)
    assert.equal((100*(vickers(f,d*1.05,c)/vickers(f,d,c)-1)).toFixed(1),'-9.3')
  }
  assert.equal(vickers(4.91,10.96,1.9501).toFixed(1),'79.7')
  assert.equal(vickers(4.91,13.06,1.9501).toFixed(1),'56.1')
  assert.equal(vickers(1.96,8.84,1.9184).toFixed(1),'48.1')
  assert.equal(equivalentDiagonal(81.40).toFixed(2),'12.76')
})
test('炭素繊維の密度換算と6品種の引張特性',()=>{
  assert.equal(Object.keys(fibers).length,6)
  assert.equal(fibers.T300[1],fibers.T700S[1])
  assert.equal(Math.round(100*(fibers.T700S[0]/fibers.T300[0]-1)),39)
  const [s,m]=specific('T1100G'),[s2,m2]=specific('M60J')
  assert.deepEqual([s,m,s2,m2].map(Math.round),[3911,181,1979,305])
  assert.deepEqual([(s/s2).toFixed(2),(m2/m).toFixed(2)],['1.98','1.68'])
})
test('118元素の座標、Ancientの除外、Nhの初合成年',()=>{
  assert.equal(new Set(historyTable.map(r=>r.key)).size,118)
  assert.equal(new Set(historyTable.map(r=>r.position.join())).size,118)
  assert.ok(historyTable.every(({position:[y,x],ja})=>x>=1&&x<=18&&y>=1&&y<=9&&ja))
  assert.equal(historyTable.filter(o=>o.year===null).length,13)
  assert.equal(historyTable[12].year,null)
  assert.deepEqual(historyTable[112],{z:113,key:'Nh',ja:'ニホニウム',name:'Nihonium',year:2004,position:[7,13]})
  assert.deepEqual([1669,1869,1900,2004,2010].map(datedCount),[1,51,70,103,105])
})
test('EOTと単層膜厚の換算',()=>{
  assert.equal(physicalThickness(3.9),1)
  assert.equal(physicalThickness(20).toFixed(2),'5.13')
  assert.equal(physicalThickness(20,0.6).toFixed(2),'3.08')
})
test('研究セルの識別子、測定条件、欠測と出力',()=>{
  assert.equal(new Set(solarRows.map(r=>r[0])).size,44)
  assert.equal(solarRows.filter(r=>!r[5]).length,3)
  assert.deepEqual(solarSeries('all',2026).map(s=>[s.rows.length,s.peak[0],s.peak[3]]),[[26,560,28],[18,567,35.5]])
  assert.deepEqual(solarSeries('da',2026).map(s=>s.rows.length),[11,14])
  assert.deepEqual(solarSeries('near',2026).map(s=>[s.rows.length,s.peak[0],s.peak[1]]),[[4,477,2019],[10,567,2026]])
  assert.deepEqual(solarSeries('near',2013).map(s=>s.peak),[null,null])
  assert.equal(solarSeries('all',2020)[1].peak[3],29.5)
  assert.equal(solarSeries('da',2020)[1].peak[3],29.15)
  assert.equal(outputMW(35.5,1.003).toFixed(1),'35.6')
  for(const lang of ['','en/']){
    const html=readFileSync('dist/'+lang+'solar/index.html','utf8')
    assert.ok(html.includes(solarNotice))
    assert.ok(html.includes('DOE/NLR/ALLIANCE'))
  }
  assert.equal(readFileSync('dist/solar-notice.txt','utf8').trim(),solarNotice)
})
test('日英各図の選択肢、原表の欠測と年の両端',()=>{
  for(const en of [true,false])for(const [id,initial] of Object.entries(evidenceDefaults)){
    const t=(ja,eng)=>en?eng:ja
    const form=controls(id,initial,en)
    for(const [,key] of form.matchAll(/<option value="([^"]+)"/g)){
      const settings=[{...initial,key}]
      for(const [,name,min,max] of form.matchAll(/name="(\w+)" type="range".*?min="(-?\d+)" max="(\d+)"/g))
        for(const v of [min,max])settings.push({...initial,key,[name]:+v})
      if(id==='carbon-fiber')settings.push({...initial,key,quantity:1})
      for(const state of settings){
        const out=evidencePlot(id,state,t)
        assert.doesNotMatch(out,/undefined|Infinity|NaN|null/)
        if(en)assert.doesNotMatch(out,/[ぁ-んァ-ヶ一-龥]/)
      }
    }
  }
})
