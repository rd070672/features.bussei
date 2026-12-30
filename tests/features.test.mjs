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
for(const prefix of ['','en/'])test('特集の予告、分野リンク、共通ナビ /'+prefix,()=>{
  const html=readFileSync('dist/'+prefix+'index.html','utf8')
  assert.equal(html.match(/<small>(?:準備中|In preparation)<\/small>/g)?.length??0,plan.flatMap(g=>g.topics).filter(row=>!row[2]).length)
  for (const row of html.match(/<li>.*?<\/li>/g)) assert.equal(row.includes("<a "),!row.includes("<small>"))
  for(const g of plan){
    assert.match(g.id,/^[a-z-]+$/)
    assert.ok(html.includes('href="#'+g.id+'"') && html.includes('id="'+g.id+'"'))
  }
  for(const site of ['features','jobs','statics','llm','ai','review','notes','tools']){
    const body=html.slice(html.indexOf('<body>'))
    assert.equal(body.split('href="https://'+site+'.bussei.jp/'+prefix+'"').length-1,2,site)
  }
  assert.match(html,/popovertarget="bussei-menu"/)
  if(prefix)assert.doesNotMatch(html.replace('hreflang="ja" aria-label="日本語"',""),/[ぁ-んァ-ヶ一-龥]/)
})
