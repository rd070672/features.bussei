import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {balance} from '../future-energy-ui.mjs'
import {pulses,sites,tensile,absorptance,delay,duration} from '../future-extremes-plots.mjs'

test('第4章の積算熱量・透過・強度保持率・遅延と日数を再計算',()=>{
 assert.deepEqual(pulses.map(row=>row.reduce((sum,q)=>sum+10*q,0)),[2000,2000])
 assert.deepEqual([10,20,50,100].map(balance.orion),[10,5,2,1])
 assert.equal((100*(1-sites[1]/sites[0])).toFixed(1),'91.3')
 assert.deepEqual(tensile.map(([a,b])=>(100*b/a).toFixed(1)),['75.2','64.5'])
 assert.equal(balance.moon(100).toFixed(2),'1.62')
 assert.equal(balance.moon(10000).toFixed(2),(1000*(absorptance[2]-absorptance[0])).toFixed(2))
 assert.equal(balance.venus(1260),delay(3,1260))
 assert.equal(delay(11,245).toFixed(1),'185.5')
 assert.deepEqual(duration.map(t=>(t/24).toFixed(1)),['21.7','60.0'])
})

for(const base of ['/','/en/'])test('全12テーマの公開・通し番号・第4章の図と導線 '+base,()=>{
 const read=path=>readFileSync('dist'+path+'index.html','utf8')
 const path=base+'future/',directory=read(path)
 assert.ok(directory.includes('href="'+path+'orion/"'))
 assert.equal((directory.match(/class="topic">/g)||[]).length,12)
 assert.doesNotMatch(directory,/準備中|In preparation/)
 for(const [i,id] of ['orion','moon','venus'].entries()){
  const html=read(path+id+'/')
  assert.ok(html.includes('data-number="'+(10+i)+'"'))
  assert.ok(html.includes('#source-future-'+id))
  assert.equal((html.match(/class="energy-calc"/g)||[]).length,1)
  assert.equal((html.match(/<math /g)||[]).length,2)
  const rail=html.split('class="atlas-rail"')[1].split('</nav>')[0]
  assert.deepEqual([...rail.matchAll(/<ul .*?>(.*?)<\/ul>/gs)].map(m=>m[1].match(/<li>/g).length),[1,3,3,3,3])
  assert.doesNotMatch(rail,/<small>/)
  const body=html.split('<article>')[1].split('</article>')[0]
  for(const link of body.matchAll(/href="(\/[^"#]+)(?:#[^"]+)?"/g)){
   assert.ok(link[1].startsWith(base))
   assert.ok(read(link[1].split('?')[0]).includes('<main'))
  }
  const text=body.replace(/<[^>]*>/g,'')
  assert.doesNotMatch(text,/undefined|NaN|�|。。|、、|。、|、。|をを|がが|にに|をが|はを|がを/)
  if(base==='/en/')assert.doesNotMatch(text,/[ぁ-んァ-ン一-龠]/)
  if(id==='venus')assert.doesNotMatch(body,/rel="next"/)
 }
})
