import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {future,futureChapters} from '../future.mjs'
const read=file=>readFileSync('dist/'+file,'utf8')
const topics=futureChapters.flatMap(c=>c.topics)
test('第3特集の調査項目と比較条件',()=>{
  assert.deepEqual(futureChapters.map(c=>c.topics.length),[3,3,3,3])
  assert.equal(new Set(topics.map(x=>x.id)).size,12)
  for(const row of topics){
    assert.ok(row.tags.length&&row.focus&&row.source&&row.title)
    assert.equal(new URL(row.url).protocol,'https:')
  }
})
for(const prefix of ['','en/'])test('第3特集の序章、目次、原典と日英切替 /'+prefix,()=>{
  const hub=read(prefix+'index.html')
  const page=read(prefix+'future/index.html')
  const main=page.split('<main ')[1].split('</main>')[0]
  assert.ok(hub.includes('href="/'+prefix+'future/"'))
  assert.equal(JSON.parse(hub.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1]).hasPart.length,3)
  assert.ok(page.includes('id="locale" href="'+(prefix?'/':'/en/')+'future/"'))
  assert.ok(main.includes('id="overview"')&&main.includes('id="topics"'))
  assert.ok(main.includes('src="/'+future.art+'"'))
  const article=read(prefix+"future/introduction/index.html")
  assert.ok(main.includes('href="/'+prefix+'future/introduction/"'))
  assert.deepEqual([...article.matchAll(/data-flux="(\d+)"/g)].map(m=>Number(m[1])*100),[1000,2000,3000])
  assert.equal((main.match(/<small>(準備中|In preparation)<\/small>/g)||[]).length,12)
  for(const {id,topics} of futureChapters){
    assert.ok(hub.includes('href="/'+prefix+'future/#'+id+'"')&&main.includes('id="'+id+'"'))
    for(const row of topics){
      const item=main.split('<li id="'+row.id+'"')[1].split('</li>')[0]
      assert.ok(item.includes('href="'+row.url+'"'))
      assert.doesNotMatch(item,/<h3><a|href="\/|<time|<img/)
    }
  }
  if(prefix)assert.doesNotMatch(main,/[ぁ-んァ-ヶ一-龥]/)
})
