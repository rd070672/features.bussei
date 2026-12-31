import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {future,futureChapters} from '../future.mjs'
const read=file=>readFileSync('dist/'+file,'utf8')
const topics=futureChapters.flatMap(c=>c.topics)
for(const prefix of ['','en/'])test('3特集の回次と序章を除くテーマ数 /'+prefix,()=>{
  const hub=read(prefix+'index.html')
  for(const [i,slug] of ['metals','nobel','future'].entries()){
    const count=[16,12,12][i]
    const label=prefix?`Feature ${i+1} · ${count} topics`:`特集 第${i+1}回 ${count}テーマ`
    assert.ok(hub.includes(label)&&read(prefix+slug+'/index.html').includes(label))
  }
  for(const path of ['future/','future/introduction/']){
    const html=read(prefix+path+'index.html')
    assert.ok(html.includes('src="/west-cover.jpg"')&&html.includes('Christophe Roux')&&html.includes('creativecommons.org/licenses/by/4.0/'))
  }
})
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
  assert.equal(JSON.parse(hub.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1]).hasPart.length,7)
  assert.ok(page.includes('id="locale" href="'+(prefix?'/':'/en/')+'future/"'))
  assert.doesNotMatch(main,/issue-filter|future-ui|data-issues|12の技術を材料の課題から探す/)
  assert.ok(main.includes('id="overview"')&&main.includes('id="topics"'))
  assert.ok(main.includes('src="/'+future.art+'"'))
  const article=read(prefix+"future/introduction/index.html")
  assert.ok(main.includes('href="/'+prefix+'future/introduction/"'))
  assert.deepEqual([...article.matchAll(/data-flux="(\d+)"/g)].map(m=>Number(m[1])*100),[1000,2000,3000])
  assert.equal((main.match(/<small>(準備中|In preparation)<\/small>/g)||[]).length,0)
  for(const {id,topics} of futureChapters){
    assert.ok(main.includes('href="#'+id+'"')&&main.includes('id="'+id+'"'))
    for(const row of topics){
      const item=main.split('<li id="'+row.id+'"')[1].split('</li>')[0]
      assert.ok(item.includes('href="'+row.url+'"'))
      if(row.article){
        assert.ok(item.includes('href="/'+prefix+'future/'+row.id+'/"'))
        assert.doesNotMatch(item,/準備中|In preparation/)
      }else assert.doesNotMatch(item,/<h3><a|href="\/|<time|<img/)
    }
  }
  if(prefix)assert.doesNotMatch(main,/[ぁ-んァ-ヶ一-龥]/)
})
