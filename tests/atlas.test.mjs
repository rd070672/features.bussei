import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {distribution,compare,twoProduct,testResults} from '../atlas-metrics.mjs'
import {copperPair} from '../views.mjs'
const read=f=>readFileSync(f,'utf8')
const data=JSON.parse(read('minerals.json')),plan=JSON.parse(read('mineral-plan.json'))
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} ≠ ${y}`)

test('普洱の閉回路試験。精鉱の報告歩留まり、三品位からの推定、固体と銅の保存',()=>{
  const {feed,grade,tail,solids,Cu}=testResults
  const {yieldRatio:y,recovery:r}=twoProduct(feed,grade,tail)
  close(y*grade+(1-y)*tail,feed)
  close(r*feed,y*grade)
  assert.equal((100*y).toFixed(2),'2.83')
  assert.equal((100*r).toFixed(2),'87.44')
  assert.equal((solids*grade/feed).toFixed(2),'87.73')
  assert.equal(Cu,87.73)
  assert.throws(()=>twoProduct(.65,.60,.084))
})
test('世界計に対する銅のシェアと、全変動距離に使う分母を区別する',()=>{
  const a=distribution(data.Cu),b=distribution(data.Cu,2)
  assert.deepEqual([a.total,b.total],[23013000,28970000])
  assert.match(copperPair(data,'CHN',false),/7\.8%.*48\.3%/)
  assert.equal(copperPair(data,'ISL',true),'')
  const {distance,changes}=compare(a.p,b.p)
  const plus=Object.keys(changes).filter(c=>changes[c]>0)
  assert.deepEqual(plus.sort(),['CHN','DEU','IND','JPN','KOR','POL'])
  close(plus.reduce((s,c)=>s+changes[c],0),distance)
  close(distance,.5173966070804992)
  close(compare(a.p,a.p).distance,0)
  close(compare(b.p,a.p).distance,distance)
  close(compare({a:0,b:1},{a:1,b:0}).distance,1)
  assert.throws(()=>compare({a:1},{b:1}))
})
test('HHIの上下限、その他の分割、欠測の取り扱い',()=>{
  const mine=distribution(data.Cu),refine=distribution(data.Cu,2),gold=distribution(data.Au)
  close(mine.upper,.12059979195283058)
  close(refine.known,.25367570442)
  assert.ok(mine.upper<refine.known)
  assert.ok(gold.known<mine.upper&&mine.known<gold.upper)
  close(distribution({rows:{A:[50],B:[50]}}).upper,.5)
  const split=structuredClone(data.Cu)
  split.rows.X=[1000000]
  split.rows.OTH[0]-=1000000
  assert.ok(distribution(split).upper<mine.upper)
  assert.throws(()=>distribution(data.Li))
  assert.throws(()=>distribution(data.Pt,1))
})
for(const en of [false,true])test('金属資源の科学の序章・章目次と図表、数式、出典 '+(en?'en':'ja'),()=>{
  const base=en?'/en/':'/',url=slug=>base+(slug==='materials'?'metals':'metals/'+slug)+'/'
  const page=slug=>read('dist'+url(slug)+'index.html')
  const index=page('materials').split('<main ')[1].split('id="library"')[0]
  const body=page('atlas').split('<main ')[1].split('</main>')[0]
  assert.equal(plan.length,4)
  assert.ok(plan.every(row=>row.topics.length===4))
  assert.equal(index.match(/<small>(準備中|In preparation)<\/small>/g)?.length??0,16-plan.flatMap(c=>c.articles||[]).length)
  assert.ok(index.includes('id="prologue" href="'+url('atlas')+'"'))
  assert.doesNotMatch(index.split('class="metal-chapters">')[1],/type="range"/)
  for(const [i,row] of plan.entries()){
    assert.ok(body.includes('href="'+url('materials')+'#'+row.id+'"'))
    assert.ok(index.includes('id="'+row.id+'"'))
    const chapter=index.split('<section id="'+row.id+'">')[1].split('</section>')[0]
    assert.equal(chapter.match(/<li>/g).length,4)
    assert.doesNotMatch(chapter,/<span>\d+-\d+<\/span>/)
  }
  assert.doesNotMatch(body,/type="range"|data-cu=|rel="prev"/)
  assert.equal(body.match(/<math display="block" aria-label=/g).length,6)
  for(const value of ['4.39 kWh','439 kW','2075-163X/10/9/817'])assert.ok(body.includes(value),value)
  assert.equal(body.match(/<figure /g).length,7)
  assert.equal(body.match(/<figcaption>/g).length,7)
  assert.match(body,/<figcaption>.*href="#ref-/)
  assert.equal(body.match(/aria-current="page"/g).length,1)
  const a=articles(en,data).atlas
  const outline=body.split('<details class="outline">')[1].split('</details>')[0]
  const ids=[...outline.matchAll(/href="#([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(ids,['opening','figure',...a.sections.map((_,i)=>'section-'+(i+1)),'related','sources'])
  for(const id of [...ids,'balance'])assert.equal(body.split(' id="'+id+'"').length,2)
  const prose=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('').replace(/<math.*?<\/math>/g,'').replace(/<[^>]+>|\s/g,'')
  assert.ok(en?prose.length>8000:prose.length>=4750&&prose.length<=5300)
  for(const value of ['87.44%','87.73%','0.517','0.104–0.121','0.254–0.259','0.047–0.142','60%','91%','94%'])assert.ok(body.includes(value),value)
  for(const part of ['mineng.2024.108729','14/10/1026','300805605.pdf#page=13','mcs2026_ver.1.2.pdf#page=77','78f969ed-en.pdf','Rareearthelements','ASP24'])assert.ok(a.sources.includes(part),part)
  assert.ok(read('editorial/materials-review.md').includes(prose.length.toLocaleString('en-US')))
})
