import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {recovery,share,urbanTotals,quotes,perGram,properties,change,slices,boardMg} from '../materials.mjs'
import {extraDefaults,panel} from '../panels.mjs'
test('都市鉱山の総量と掲載区分との差を保持、kgとトンの換算',()=>{
  const kg=Object.values(recovery).reduce((s,r)=>s+r[2],0)
  assert.equal(kg,43714377)
  assert.equal(urbanTotals[0]-kg,45623)
  assert.equal(share('Fe',0).toFixed(1),'83.4')
  assert.equal(share('Au',0).toFixed(5),'0.00058')
  assert.equal(share('Au',1).toFixed(1),'42.4')
  assert.equal(share('Cu',1).toFixed(1),'26.5')
})
test('基板の質量分率をmgに換算',()=>{
  assert.deepEqual([.009,.017,.25,.79].map(p=>boardMg(10,p).toFixed(2)),['0.90','1.70','25.00','79.00'])
})
test('白金族5金属の順位、換算、原典の前年比',()=>{
  assert.equal(Object.keys(quotes).length,5)
  for(const [k,n] of Object.entries({Pd:11,Pt:25,Ru:53,Rh:24,Ir:-9})){
    assert.equal(quotes[k].length,5)
    assert.equal(Math.round(change(...quotes[k].slice(-2))),n)
  }
  assert.equal((quotes.Ir[3]-quotes.Rh[3]).toFixed(2),'149.96')
  assert.ok(quotes.Ir[4]<quotes.Rh[4])
  assert.equal(perGram(quotes.Rh[4]).toFixed(2),'186.47')
})
test('磁石全体の変化率と切片間の差を区別',()=>{
  assert.deepEqual(Object.values(properties).map(v=>change(v[4],v[5]).toFixed(2)),['42.80','-0.85','-1.00'])
  assert.equal(slices.A-slices.D,307)
  assert.equal(slices.G-slices.D,295)
})
test('表示の言語、公開番号、記事内リンクと新図表',()=>{
  const ids=['atlas','rarity','byproducts','reserves','batteries','urban','phone','prices','magnets','wire','thermal','superconductivity','nobel','discovery','hardness','carbon-fiber','element-history','high-k','solar','self-sufficiency','melting','ev-minerals','rack-power','energy-product','airframes','motor-core','materials-timeline','bit-density','chip-scaling','aluminium-energy','steel','electrolysis','scrap','research-map','title-trends','alloy-space','lattice','data-bias']
  for(const en of [true,false]){
    const base=en?'/en/':'/'
    for(const [i,id] of ids.entries()){
      const text=readFileSync('dist'+base+id+'/index.html','utf8').split('<article>')[1].split('</article>')[0]
      assert.ok(text.includes('data-number="'+String(i+1).padStart(2,'0')+'"'))
      assert.ok(text.includes('href="'+base+'materials/#article-'+id+'"'))
      assert.ok(text.includes('href="'+base+ids[(i+1)%ids.length]+'/"'))
      for(const link of text.matchAll(/href="(\/[^"]*)"/g))assert.ok(link[1]===base||ids.some(k=>link[1]===base+k+'/')||link[1]===base+'materials/#article-'+id||
        (id==='nobel'&&link[1]===base+'nobel-materials/#N05'),link[1])
      if(id in extraDefaults){
        const body=panel(id,extraDefaults[id],en,(ja,eng)=>en?eng:ja)
        assert.ok(text.includes(body))
        assert.doesNotMatch(body,/NaN|undefined|Infinity/)
      }
    }
  }
})
