import {route} from '../routes.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
const plan=JSON.parse(readFileSync('plan.json','utf8'))
test('企画原簿の分野・題名・図表案',()=>{
  assert.equal(plan.length,6)
  assert.equal(new Set(plan.map(g=>g.id)).size,plan.length)
  const topics=plan.flatMap(g=>g.topics)
  assert.equal(topics.length,38)
  assert.equal(new Set(topics.map(([title])=>title)).size,topics.length)
  assert.ok(topics.every(([title,visual])=>title && visual))
  assert.equal(topics[0][0],'元素資源の世界地図')
  assert.ok(!existsSync('dist/AGENTS.md'))
  assert.equal(readFileSync('dist/CNAME','utf8').trim(),'features.bussei.jp')
})
const prizes=JSON.parse(readFileSync('nobel-plan.json','utf8'))
const inventory=readFileSync('editorial/nobel-1901-2026.csv','utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(','))
const slugs=plan.flatMap(g=>g.topics.map(r=>r[2]))
const main=html=>html.split('<main ')[1].split('</main>')[0]
const read=path=>readFileSync('dist/'+path+'index.html','utf8')
test('物質の常識を変えた発見の章と受賞年は公式記録の調査台帳と一致',()=>{
  assert.equal(prizes.length,4)
  const topics=prizes.flatMap(c=>c.topics)
  assert.equal(topics.length,12)
  assert.equal(new Set(topics.map(t=>t.id)).size,topics.length)
  assert.equal(topics.find(t=>t.id==='N05').article,'nobel')
  assert.deepEqual(topics.filter(t=>t.article).map(t=>t.id),[...new Set(inventory.filter(r=>r[3]==='既刊参照').map(r=>r[4]))].sort())
  for(const topic of topics){
    const keys=inventory.filter(row=>row[4]===topic.id).map(([year,subject])=>subject[0]+year)
    assert.deepEqual(keys.toSorted(),topic.prizes.toSorted())
    assert.ok(keys.length>0)
  }
})
for(const prefix of ['','en/'])test('特集一覧と二つの目次、既刊・準備中・公式記録 /'+prefix,()=>{
  const html=read(prefix)
  const base='/'+prefix
  const first=main(read(prefix+'metals/')), second=main(read(prefix+'nobel/'))
  for(const section of ['metals','nobel']){
    assert.ok(main(html).includes('href="'+base+section+'/"'))
    const directory=read(prefix+section+'/')
    assert.ok(directory.includes('id="locale" href="'+(prefix?'/':'/en/')+section+'/"'))
    assert.doesNotMatch(directory,/interactive\.mjs|undefined|NaN/)
    assert.ok(directory.includes('href="'+base+'"'))
  }
  const links=[...first.matchAll(/class="story-link" href="([^"]+)"/g)].map(m=>m[1])
  const archived=JSON.parse(readFileSync('copper-archive.json','utf8')).map(c=>c.slug)
  assert.deepEqual(links,[...slugs,...archived].map(k=>base+route(k)+'/'))
  for(const g of plan){
    assert.ok(main(html).includes('id="'+g.id+'" data-subject href="'+base+'metals/#'+g.id+'"'))
    assert.ok(first.includes('href="#'+g.id+'"')&&first.includes('id="'+g.id+'"'))
    for(const [,,id] of g.topics){
      const chapter=id==='nobel'?'nobel/#electrons':'metals/#'+(id==='atlas'?'ore':g.id)
      assert.ok(main(read(prefix+route(id)+'/')).includes('href="'+base+chapter+'"'))
    }
  }
  assert.equal((second.match(/<small>(準備中|In preparation)<\/small>/g)||[]).length,prizes.flatMap(c=>c.topics).filter(r=>!r.article).length)
  for(const chapter of prizes){
    assert.ok(main(html).includes('href="'+base+'nobel/#'+chapter.id+'"'))
    for(const item of chapter.topics){
      const block=second.split('<li id="'+item.id+'"')[1].split('</li>')[0]
      if(item.article){
        assert.ok(block.includes('href="'+base+route(item.article)+'/"'))
        assert.ok(main(read(prefix+route(item.article)+'/')).includes('href="'+base+'nobel/#'+item.id+'"'))
      }else{
        assert.doesNotMatch(block,/href="\/|<h3><a|<time|<img/)
        assert.match(block,/<small>(準備中|In preparation)<\/small>/)
      }
      for(const r of inventory.filter(r=>r[4]===item.id))assert.ok(block.includes('href="'+r[5]+'"'))
    }
  }
  assert.equal(second.match(/class="prize"/g).length,19)
  if(prefix)assert.doesNotMatch(first+second,/[ぁ-んァ-ヶ一-龥]/)
  for(const site of ['features','jobs','statics','llm','ai','review','notes','tools']){
    const body=html.slice(html.indexOf('<body>'))
    assert.equal(body.split('href="https://'+site+'.bussei.jp/'+prefix+'"').length-1,2,site)
  }
  assert.match(html,/popovertarget="bussei-menu"/)
  if(prefix)assert.doesNotMatch(html.replace('hreflang="ja" aria-label="日本語"',""),/[ぁ-んァ-ヶ一-龥]/)
})
