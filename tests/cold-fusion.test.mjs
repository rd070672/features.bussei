import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import plans from '../preview-plan.json' with {type:'json'}
import intro from '../introductions/cold-fusion.json' with {type:'json'}

const issue=plans.find(p=>p.id==='cold-fusion')
for(const chapter of issue.chapters)for(const key of chapter.articles??[]){
  const slug=key.slice(issue.id.length+1)
  test('Check bilingual figures and citations: '+slug,()=>{
    const data=JSON.parse(readFileSync('introductions/'+slug+'.json','utf8'))
    const markers=rows=>rows.map(s=>s.match(/^[@=].*|\{[\w ]+\}$/)?.[0]??(s.startsWith('## ')?'##':''))
    assert.deepEqual(markers(data.ja),markers(data.en))
    assert.ok(Object.values(data.figures).filter(f=>f.kind==='diagram').length>=2)
    for(const prefix of ['','en/']){
      const page=readFileSync('dist/'+prefix+'cold-fusion/'+slug+'/index.html','utf8')
      const article=page.split('<article>')[1].split('</article>')[0]
      for(const id of Object.keys(data.figures))assert.ok(article.includes('id="fig-'+id+'"'))
      // Conference papers can have separate page links within one proceedings volume.
      const urls=Object.values(data.sources).map(([url])=>url)
      const documents=new Set(urls.map(url=>url.replace(/#page=\d+$/i,'')))
      assert.equal(article.match(/<li id="ref-/g).length,documents.size)
      const refs=article.match(/<li id="ref-.*?<\/li>/gs).join('')
      for(const url of urls)assert.ok(refs.includes('href="'+url+'"'),url)
      assert.doesNotMatch(article,/undefined|NaN/)
      if(prefix)assert.doesNotMatch(article,/[ぁ-んァ-ヶ一-龥]/)
    }
  })
}
test('The two editions follow the same evidence and figures',()=>{
  const markers=rows=>rows.map(line=>line.match(/^[@=].*|\{[\w ]+\}$/)?.[0]??(line.startsWith('## ')?'##':''))
  for(const slug of ['introduction',...issue.chapters.flatMap(c=>c.articles??[]).map(key=>key.slice(issue.id.length+1))]){
    const html=readFileSync('dist/cold-fusion/'+slug+'/index.html','utf8')
    assert.doesNotMatch(html.match(/<h1>.*?<\/h1>/)[0],/<wbr>|<br>/)
    assert.ok(html.includes('src="/'+issue.art+'"'))
  }
  assert.deepEqual(markers(intro.ja),markers(intro.en))
  assert.deepEqual(issue.chapters.map(c=>c.topics.length),[4,4,4,4,4,4,4,4,4,3])
  for(const lang of ['ja','en']){
    const prefix=lang==='ja'?'':'en/'
    const contents=readFileSync('dist/'+prefix+'cold-fusion/index.html','utf8')
    const page=readFileSync('dist/'+prefix+'cold-fusion/introduction/index.html','utf8')
    assert.ok(contents.includes('href="/'+prefix+'cold-fusion/introduction/"'))
    const article=page.split('<article>')[1].split('</article>')[0]
    assert.equal(article.match(/class="fusion-diagram"/g).length,5)
    assert.equal(article.match(/<figure id=/g).length,5)
    assert.equal(article.match(/<li id="ref-/g).length,Object.keys(intro.sources).length)
    assert.doesNotMatch(article,/type="range"|mass-flow/)
    for(const m of [1,2]){
      assert.ok(article.includes('+'+(1/(4.18*m)).toFixed(3)+' K'))
      assert.ok(article.includes('+'+(.418*m).toFixed(3)+' W'))
    }
    const fusion=article.split('id="fig-branches"')[1].split('</figure>')[0]
    for(const particle of ['p','n'])assert.equal(fusion.split('>'+particle+'</text>').length-1,7)
    for(const value of ['15.6%','11.4%','18.5%'])assert.ok(article.includes('>'+value+'</td>'))
    for(const ch of issue.chapters)assert.ok(page.includes('href="/'+prefix+'cold-fusion/#'+ch.id+'"'))
    assert.doesNotMatch(article,/undefined|NaN/)
    assert.ok(article.includes(issue.photo.source)&&article.includes(issue.photo.terms))
    assert.ok(contents.includes(issue.photo.source)&&contents.includes(issue.photo.terms))
    if(lang==='en')assert.doesNotMatch(article,/[ぁ-んァ-ヶ一-龥]/)
  }
})
