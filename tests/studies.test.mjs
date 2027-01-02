import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {conductivity,heatLeak,conductors,fits,wires,transitions,awards,paths,synthesis} from '../physics.mjs'
import {studyDefaults,studyPlot} from '../study-plots.mjs'
import {controls} from '../views.mjs'

test('電線の抵抗率・密度・三通りの比較と寸法',()=>{
  assert.deepEqual(conductors.Al,[.0282,2.70])
  const [cu,al]=wires('resistance',10,100)
  assert.equal(cu.mass,8.96)
  assert.equal(al.mass.toFixed(2),'4.53')
  assert.equal(al.area.toFixed(2),'16.79')
  assert.equal((al.diameter/cu.diameter).toFixed(2),'1.30')
  assert.equal((cu.mass/al.mass).toFixed(2),'1.98')
  for(const field of ['resistance','mass','area'])for(const A of [1,10,50])for(const L of [10,100,500]){
    const [c,a]=wires(field,A,L)
    assert.ok(Math.abs(a[field]-c[field])<1e-10)
    for(const w of [c,a])assert.ok(Math.abs(w.diameter**2*Math.PI/4-w.area)<1e-10)
  }
})
test('CryoHeatFlow熱伝導率、適用範囲と対数図の上下限',()=>{
  assert.throws(()=>conductivity('al',3))
  assert.throws(()=>conductivity('ss',301))
  for(const k of Object.keys(fits))for(let T=4;T<=300;T++){
    const x=conductivity(k,T)
    assert.ok(x>=.2&&x<10000)
  }
  assert.equal(conductivity('cu100',10).toFixed(1),'1539.9')
  assert.equal(conductivity('cu50',10).toFixed(1),'778.1')
  assert.equal(conductivity('al',77).toFixed(2),'83.53')
  assert.equal(conductivity('ss',77).toFixed(2),'7.92')
  assert.equal((conductivity('cu100',300)/conductivity('cu50',300)).toFixed(3),'1.010')
  assert.equal(heatLeak('cu50',300),0)
  assert.deepEqual(Object.keys(fits).map(k=>+heatLeak(k,10).toFixed(4)),[1.8781,1.5795,.3227,.0303])
})
test('超伝導の公表年・温度・圧力、受賞テーマの重複',()=>{
  assert.deepEqual(Object.values(transitions).map(([y,,k,p])=>[y,k,p]),[
    [2024,38,null],[2025,91.4,null],[2026,32.4,null],[2026,47.1,5],[2026,48.5,7],[2026,262,'195–268']
  ])
  assert.equal(new Set(Object.values(transitions).map(row=>row[5])).size,4)
  assert.equal(transitions.s35[7],5.3)
  const years=Object.values(paths).flatMap(a=>a[2])
  assert.equal(years.filter(y=>y===1973).length,2)
  assert.deepEqual([...new Set(years)].sort(),Object.keys(awards).map(Number))
  assert.equal(Object.values(awards).flatMap(a=>a[2]).length,24)
  assert.deepEqual(paths.tunnel[2],[1972,1973,1986,2025])
})
test('A-Labの物質数、XRD判定保留、試行数を区別',()=>{
  const {confirmed,flagged,targets,trials}=synthesis
  assert.deepEqual([confirmed,flagged-confirmed,targets-flagged,trials],[36,4,17,353])
  for(const key of ['targets','flagged']){
    const html=studyPlot('discovery',{key},ja=>ja)
    assert.ok(html.includes(key==='targets'?'36 / 57 = 63.2%':'36 / 40 = 90.0%'))
    assert.equal([...html.matchAll(/<span class="bin/g)].length,57)
    assert.equal([...html.matchAll(/<span class="bin2 excluded"/g)].length,key==='targets'?0:17)
  }
})
test('全選択肢の日英表示、共有画像の寸法、公開URLと構造化データ',()=>{
  for(const en of [true,false])for(const [id,initial] of Object.entries(studyDefaults)){
    for(const [,key] of controls(id,initial,en).matchAll(/<option value="([^"]+)"/g)){
      const out=studyPlot(id,{...initial,key},(ja,eng)=>en?eng:ja)
      assert.doesNotMatch(out,/undefined|Infinity|NaN/)
      if(en)assert.doesNotMatch(out,/[ぁ-んァ-ヶ一-龥]/)
    }
  }
  const pages=[...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)]
  const images=new Set()
  for(const [,url] of pages){
    const path=new URL(url).pathname
    const html=readFileSync('dist'+path+'index.html','utf8')
    const meta=JSON.parse(html.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1])
    assert.equal(meta.url,url)
    assert.equal(meta.inLanguage,path.startsWith('/en/')?'en':'ja')
    assert.equal(meta['@type'],['/','/materials/','/metals/','/nobel/','/future/','/products/','/ai-discovery/','/industry/','/memory/','/cold-fusion/','/semiconductors/'].includes(path.replace(/^\/en\//,'/'))?'CollectionPage':'Article')
    assert.ok(html.includes('property="og:image" content="'+meta.image+'"'))
    images.add(meta.image)
    const img=readFileSync('dist'+new URL(meta.image).pathname)
    assert.equal(img.toString('ascii',1,4),'PNG')
    assert.equal(img.readUInt32BE(16),1200)
    assert.equal(img.readUInt32BE(20),630)
  }
  assert.equal(images.size,pages.length)
})
