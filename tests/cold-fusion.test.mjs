import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import plans from '../preview-plan.json' with {type:'json'}
import intro from '../introductions/cold-fusion.json' with {type:'json'}

const issue=plans.find(p=>p.id==='cold-fusion')
test('The two editions follow the same evidence and figures',()=>{
  const markers=rows=>rows.map(line=>line.match(/^[@=].*|\{[\w ]+\}$/)?.[0]??(line.startsWith('## ')?'##':''))
  assert.deepEqual(markers(intro.ja),markers(intro.en))
  assert.deepEqual(issue.chapters.map(c=>c.topics.length),[4,4,4,4,4,4,4,4,4,3])
  for(const lang of ['ja','en']){
    const prefix=lang==='ja'?'':'en/'
    const contents=readFileSync('dist/'+prefix+'cold-fusion/index.html','utf8')
    const page=readFileSync('dist/'+prefix+'cold-fusion/introduction/index.html','utf8')
    assert.ok(contents.includes('href="/'+prefix+'cold-fusion/introduction/"'))
    const article=page.split('<article>')[1].split('</article>')[0]
    assert.equal(article.match(/class="fusion-diagram"/g).length,3)
    assert.equal(article.match(/<figure id=/g).length,5)
    assert.equal(article.match(/<li id="ref-/g).length,Object.keys(intro.sources).length)
    assert.ok(article.includes('id="mass-flow"'))
    for(const value of ['15.6%','11.4%','18.5%'])assert.ok(article.includes('>'+value+'</td>'))
    for(const ch of issue.chapters)assert.ok(page.includes('href="/'+prefix+'cold-fusion/#'+ch.id+'"'))
    assert.doesNotMatch(article,/Wikimedia Commons|undefined|NaN/)
    if(lang==='en')assert.doesNotMatch(article,/[ぁ-んァ-ヶ一-龥]/)
  }
})
