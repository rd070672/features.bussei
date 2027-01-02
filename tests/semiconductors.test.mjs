import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import plans from '../preview-plan.json' with {type:'json'}
const issue=plans.find(p=>p.id==='semiconductors')
for(const lang of ['','en/'])test('Semiconductor contents, credits and publication state /'+lang,()=>{
  const page=readFileSync('dist/'+lang+issue.id+'/index.html','utf8').split('<main ')[1].split('</main>')[0]
  assert.equal(issue.parts.length,5)
  assert.equal(issue.chapters.length,25)
  assert.equal(issue.chapters.flatMap(c=>c.topics).length,44)
  assert.equal(page.match(/<h3>/g).length,44)
  assert.equal(page.match(/class="chapter-part"/g).length,5)
  assert.ok(page.includes('id="epilogue"'))
  for(const s of ['2027.01.08',issue.photo.source,issue.photo.author,issue.photo.terms])assert.ok(page.includes(s))
  if(lang)assert.doesNotMatch(page,/[ぁ-んァ-ヶ一-龥]/)
  for(const ch of issue.chapters){
    assert.ok(page.includes('href="#'+ch.id+'"'))
    const section=page.split('<section class="chapter" id="'+ch.id+'">')[1].split('</section>')[0]
    assert.equal((section.match(/<h3><a /g)||[]).length,ch.articles?.length??0)
    for(const article of ch.articles??[])assert.ok(section.includes('href="/'+lang+issue.id+'/'+article.slice(issue.id.length+1)+'/"'))
  }
})

for(const key of [issue.introArticle,...issue.chapters.flatMap(c=>c.articles??[])].filter(Boolean)){
  const slug=key.slice(issue.id.length+1)
  test('Bilingual text, figures, dates and sources: '+slug,()=>{
    const data=JSON.parse(readFileSync('introductions/'+(slug==='introduction'?issue.id:slug)+'.json','utf8'))
    const markers=rows=>rows.map(s=>s.match(/^[@=].*|\{[\w ]+\}$/)?.[0]??(s.startsWith('## ')?'##':''))
    assert.deepEqual(markers(data.ja),markers(data.en))
    for(const prefix of ['','en/']){
      const html=readFileSync('dist/'+prefix+issue.id+'/'+slug+'/index.html','utf8')
      const article=html.split('<article>')[1].split('</article>')[0]
      assert.ok(article.includes('<b>2027.01.08</b>'))
      const related=article.split('<div class="related-links">')[1].split('</div>')[0]
      const paths=[...related.matchAll(/href="([^"]+)"/g)].map(m=>new URL(m[1],'https://features.bussei.jp').href)
      assert.equal(new Set(paths).size,paths.length,'Duplicate related article: '+slug)
      for(const [,path] of related.matchAll(/href="(?:https:\/\/features\.bussei\.jp)?(\/[^"]+)"/g)){
        assert.equal(path.startsWith('/en/'),!!prefix,path)
        assert.ok(readFileSync('dist'+path+'index.html','utf8').includes('<article>'),path)
      }
      if(slug==='introduction')assert.ok(related.includes('/'+prefix+'industry/photoresist/'))
      assert.ok((article.match(/class="chip-diagram"/g)??[]).length>=2)
      for(const [url] of Object.values(data.sources))assert.ok(article.includes('href="'+url+'"'),url)
      assert.equal((article.match(/class="numbered-eq"/g)??[]).length,data.ja.filter(s=>s.startsWith('=')).length)
    }
  })
}
