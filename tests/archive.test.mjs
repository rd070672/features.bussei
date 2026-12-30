import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {archiveDefaults,archivePlot} from '../archive-views.mjs'
import {countries,trends,alloys,lattice,systems} from '../archive-data.mjs'
import {articles} from '../articles.mjs'
import {controls} from '../views.mjs'
const json=path=>JSON.parse(readFileSync(path+'.json','utf8'))
const land=json('land')
const render=(id,state={},en=false)=>archivePlot(id,{...archiveDefaults[id],...state},(a,b)=>en?b:a,land)
const sum=a=>a.reduce((s,v)=>s+v,0)

test('機体の比率は2資料を分離、回転数と極数、紀元、面記録密度の単位',()=>{
  assert.match(render('airframes'),/\+39ポイント/)
  assert.match(render('airframes',{key:'gao'}),/\+38ポイント/)
  for(const poles of [2,4,6,8,10,12]){
    const s=render('motor-core',{key:String(poles)})
    assert.ok(s.includes(50*poles+'.0 Hz'))
    assert.equal(s.match(/class="pole-label"/g).length,poles)
  }
  assert.match(render('materials-timeline'),/紀元前900年 – 西暦43年/)
  assert.match(render('bit-density',{key:'RAMAC'}),/567,961.3 nm/)
  assert.match(render('bit-density'),/25.4 nm/)
})

test('数値の型番も年代順に並び、CPU全6点が作図範囲に入る',()=>{
  const html=render('chip-scaling')
  const points=[...html.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)]
  assert.equal(points.length,6)
  assert.deepEqual(points.map(m=>+m[1]),[1971,1978,1982,1985,1989,1993].map(y=>46+280*(y-1971)/22))
  assert.ok(points.every(m=>+m[2]>=42&&+m[2]<=190))
  assert.match(html,/1,347.8/)
  assert.match(html,/156.3/)
})

test('アルミのエネルギー換算、粗鋼統計と電力試算の独立性、PEMの両極',()=>{
  assert.match(render('aluminium-energy'),/97.15 MJ/)
  assert.match(render('aluminium-energy',{setting:100}),/95.5%/)
  assert.match(render('aluminium-energy',{key:'electric'}),/26.99 kWh/)
  assert.match(render('steel'),/1.392 t CO₂/)
  assert.match(render('steel',{setting:0}),/0.000 t CO₂/)
  for(const k of ['2023','2024','2025'])assert.match(render('steel',{key:k}),/1.392 t CO₂/)
  assert.match(render('electrolysis'),/80.0 kg PGM.*1,818 kg H₂\/h/)
  assert.match(render('electrolysis',{key:'target'}),/10.0 kg PGM.*1,961 kg H₂\/h/)
})

test('銅の分離後は全質量も減少し、追加の鉄に含まれる銅も収支に入る',()=>{
  for(const [setting,key,want] of [[0,'clean','3,000.0'],[50,'clean','1,002.0'],[50,'more','2,004.0'],[100,'clean','0.0']]){
    assert.ok(render('scrap',{setting,key}).includes('+'+want+' kg'))
  }
  assert.ok(render('scrap',{setting:75}).includes('+3.0 kg'))
})

test('所属国の重複、代表年と材料名の検索条件、地図の上位10か国',()=>{
  assert.deepEqual(Object.values(countries).map(r=>[r.total,r.summed]),[[18787,27519],[18588,25403],[85650,110512]])
  for(const key of Object.keys(countries)){
    const s=render('research-map',{key})
    assert.equal(s.match(/data-geo="[A-Z]{3}" class="band[012]"/g).length,10)
    assert.equal(s.match(/data-geo=/g).length,Object.keys(land).length)
  }
  assert.deepEqual(Object.values(trends).map(sum),[154573,74156,18267])
  assert.match(render('title-trends'),/103.57.*4,308/)
  assert.match(render('title-trends',{setting:2020}),/3.59/)
  assert.match(render('title-trends',{key:'perovskite'}),/8,822/)
})

test('合金の行数と組成数、格子定数の正負の相殺、未収録の結晶系',()=>{
  for(const [key,d] of Object.entries(alloys)){
    assert.equal(sum(d.distribution.map(r=>r[1])),d.unique)
    assert.ok(render('alloy-space',{key,setting:0}).includes('1 / '+d.unique))
    assert.ok(render('alloy-space',{key,setting:25}).includes(d.unique+' / '+d.unique))
  }
  assert.deepEqual([alloys.Co.rows,alloys.Co.unique,alloys.Co.equal],[53,2,47])
  assert.match(render('alloy-space'),/6 \/ 44/)
  assert.deepEqual(lattice.Cu,[3.595,3.517,3.628,3.562])
  assert.match(render('lattice'),/MAE 0.031 Å.*-0.001 Å/)
  assert.equal(sum(systems.map(r=>r[0])),1181)
  assert.deepEqual(systems[0],[0,null,null])
  assert.match(render('data-bias'),/136.26 GPa.*131.74 GPa/)
  assert.match(render('data-bias',{key:'G'}),/67.54 GPa.*67.58 GPa/)
})

test('全14本の日英の段落別出典、図表、選択肢、スライダーと共有画像',()=>{
  assert.equal(Object.keys(archiveDefaults).length,14)
  for(const en of [true,false]){
    const stories=articles(en,json('minerals'))
    for(const [id,initial] of Object.entries(archiveDefaults)){
      const s=stories[id],dir='dist/'+(en?'en/':'')+id+'/'
      const body=readFileSync(dir+'index.html','utf8').split('<article>')[1].split('</article>')[0]
      assert.ok(body.includes(render(id,{},en)))
      assert.ok(s.sections.length>=2 && s.see.length>=2)
      for(const cite of [s.refs,s.credit,s.sources,...s.sections.flatMap(r=>[r[2],r[4]])])assert.match(cite,/href="https:\/\//)
      assert.doesNotMatch(body,/NaN|Infinity|undefined|\[object Object\]/)
      if(en)assert.doesNotMatch(body,/[ぁ-んァ-ヶ一-龥]/)
      const form=controls(id,initial,en)
      const keys=[...form.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1])
      const range=form.match(/type="range"[^>]*min="(\d+)" max="(\d+)"/)
      assert.ok(keys.length>1 && keys.includes(initial.key))
      for(const key of keys)for(const setting of range?[+range[1],+range[2]]:[undefined]){
        const result=render(id,{key,setting},en)
        assert.doesNotMatch(result,/NaN|Infinity|undefined|null/)
        assert.match(result,/class="readout"/)
        if(en)assert.doesNotMatch(result,/[ぁ-んァ-ヶ一-龥]/)
      }
      const card=readFileSync('dist/cards/'+id+'-'+(en?'en':'ja')+'.png')
      assert.deepEqual([card.readUInt32BE(16),card.readUInt32BE(20)],[1200,630])
    }
  }
})
