import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {introId,route,standalone,discoveries,pagePath,moved} from '../routes.mjs'
import {articles} from '../articles.mjs'
import {experiments,photonEV,eqe,scatteringAngle} from '../nobel-intro.mjs'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const topics=discoveries.flatMap(ch=>ch.topics)
const prizeIds=topics.flatMap(topic=>topic.prizes)

test('序章の年表は各章3本ずつ。原著と受賞年は異なるデータとして保持する',()=>{
  assert.equal(pagePath(introId),'nobel/introduction/')
  assert.ok(!moved.includes(introId))
  assert.deepEqual(experiments.map(row=>row[0]),topics.map(topic=>topic.id))
  assert.equal(new Set(experiments.map(row=>row.at(-1))).size,12)
  assert.deepEqual(experiments.map(r=>r[1]),[1994,1980,1988,1948,1985,1986,1985,1977,1999,1984,1968,1993])
  assert.equal(new Set(prizeIds).size,19)
  assert.equal(prizeIds.filter(id=>id.startsWith('P')).length,11)
  assert.equal(prizeIds.filter(id=>id.startsWith('C')).length,8)
  for(const [i,[,year,key]] of experiments.entries()){
    assert.ok(topics[i].prizes.includes(key))
    assert.ok(year<+key.slice(1))
  }
})

test('外部量子効率の光子数換算とブラッグ回折の角度',()=>{
  assert.equal(photonEV(450).toFixed(4),'2.7552')
  assert.equal(eqe(1.5,20,450).toFixed(2),'2.72')
  assert.equal(eqe(1.5,20,450).toFixed(1),'2.7')
  assert.equal(scatteringAngle(.2).toFixed(2),'45.29')
  assert.ok(Math.abs(scatteringAngle(.154)-60)<1e-9)
  for(const nm of [.154,.071])assert.ok(scatteringAngle(.15,nm)>scatteringAngle(.3,nm))
})

for(const en of [false,true])test('目次、年表、12本の原著、関連記事と序章のナビゲーション '+(en?'en':'ja'),()=>{
  const base=en?'/en/':'/'
  const target=base+pagePath(introId)
  const html=read('dist'+target+'index.html')
  const parent=base+'nobel/', next=parent+'quantum-tunneling/'
  for(const path of [parent,next])assert.ok(read('dist'+path+'index.html').includes('href="'+target+'"'),path)
  assert.ok(html.includes('rel="next" href="'+base+route(standalone[0]||'nobel')+'/"'))
  assert.ok(html.includes('href="'+parent+'#introduction"'))
  assert.ok(html.includes('<link rel="stylesheet" href="/nobel-intro.css">'))
  assert.ok(!html.includes('src="/interactive.mjs"'))
  assert.ok(!html.includes('data-story='))
  assert.equal(JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]).isPartOf[0].url,'https://features.bussei.jp'+parent)
  const a=articles(en,JSON.parse(read('minerals.json')))[introId]
  assert.equal(a.sections.length,14)
  assert.equal((html.match(/<figure\b/g)||[]).length,8)
  assert.equal((html.match(/<math\b/g)||[]).length,4)
  const plain=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('').replace(/<math\b.*?<\/math>/gs,'').replace(/<[^>]+>|\s/g,'')
  assert.ok(plain.length>=(en?8000:5000))
  for(const [title,,ref,,ref2] of a.sections){
    assert.match(ref,/href="https:\/\//,title)
    assert.match(ref2,/href="https:\/\//,title)
  }
  assert.equal((html.match(/class="clock-row"/g)||[]).length,36)
  assert.doesNotMatch(html,/<small>\d-\d<\/small>|>\d-\d(?:　| · )/)
  assert.doesNotMatch(a.sources,/\d-\d　/)
  for(const row of experiments)assert.ok(a.sources.includes(row[en?4:3]+'　'))
  for(const [i,row] of experiments.entries()){
    assert.ok(a.sources.includes('https://doi.org/'+row.at(-1)))
    assert.equal(a.primary.split('href="#section-'+(i+2)+'"').length-1,3)
  }
  assert.equal((a.panels[0].match(/nobelprize\.org\/prizes\//g)||[]).length,19)
  assert.equal(new Set(a.see.map(x=>x.match(/href="(.*?)"/)[1])).size,a.see.length)
  assert.ok(a.see.at(-1).includes('href="'+parent+'"'))
})
