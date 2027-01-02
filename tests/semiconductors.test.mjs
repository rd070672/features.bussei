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
