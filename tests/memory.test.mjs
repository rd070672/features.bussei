import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import plans from '../preview-plan.json' with {type:'json'}
const issue=plans.find(p=>p.id==='memory')
const read=f=>readFileSync('dist/'+f,'utf8')
for(const prefix of ['','en/'])test('Feature 7 links only published articles /'+prefix,()=>{
 const hub=read(prefix+'index.html'),page=read(prefix+'memory/index.html')
 const previous=read(prefix+'industry/index.html'),url='/'+prefix+'memory/'
 assert.ok(previous.includes('id="recording" data-subject href="'+url+'"'))
 assert.doesNotMatch(previous,/class="recording-plans"/)
 for(const html of [hub,page]){
   assert.ok(html.includes(prefix?'Feature 7':'特集 第7回'))
   assert.doesNotMatch(html,/公開日未定|Release date to be announced|1月8日 公開予定|Coming 8 January 2027/)
 }
 const body=page.split('<main ')[1].split('</main>')[0]
 assert.ok(body.includes(prefix?'Ferroelectric Memory and Polarization Switching':'強誘電体メモリと分極反転'))
 assert.match(body,/HfO₂/)
 assert.deepEqual(issue.chapters.map(c=>c.topics.length),[3,3,4,3,4,4,3])
 assert.equal((body.match(/<h3>/g)||[]).length,24)
 const published=issue.chapters.flatMap(c=>c.articles)
 assert.equal((body.match(/<h3><a /g)||[]).length,published.length)
 assert.equal(body.split(prefix?'In preparation':'準備中').length-1,24-published.length)
 assert.ok(body.includes('href="'+url+'introduction/"'))
 const intro=read(prefix+'memory/introduction/index.html')
 assert.match(intro,/data-power/)
 assert.match(intro,/class="mem-table"/)
 assert.equal((intro.match(/<svg role="img" aria-label=/g)||[]).length,6)
 assert.ok(read('sitemap.xml').includes('https://features.bussei.jp'+url+'introduction/</loc>'))
 for(const file of ['catalog.json','search-content.json','digest.json','sitemap.xml']){
   assert.doesNotMatch(read(file),/\/industry\/(heat-assisted-recording|magnetic-tape|nand-flash|optical-discs|phase-change-memory)\//)
 }
})

// Every chapter grows by one independently checked article, with its own date.
for (const chapter of issue.chapters) {
 assert.equal(chapter.dates?.length??0,chapter.articles.length)
 for(const [index,id] of chapter.articles.entries()){
  const slug=id.slice(issue.id.length+1)
  test('Memory article · '+slug,()=>{
   const data=JSON.parse(readFileSync('introductions/'+slug+'.json','utf8'))
   const markers=lines=>lines.map(l=>l.startsWith('## ')?'##':/^[@=]/.test(l)?l:l.match(/\{[\w ]+\}$/)?.[0])
   assert.deepEqual(markers(data.ja),markers(data.en))
   assert.ok(Object.values(data.figures).filter(f=>f.kind==='diagram').length>=2)
   const count=data.ja.filter(l=>!/^[@=#]/.test(l)).join('').replace(/\s|\{[^}]*\}/gu,'').length
   assert.ok(count>=4500&&count<=5500,String(count))
   assert.match(chapter.dates[index],/^\d{4}-\d\d-\d\d$/)
   for(const prefix of ['','en/']){
    const path=prefix+'memory/'+slug+'/'
    const article=read(path+'index.html').split('<article>')[1].split('</article>')[0]
    assert.ok(article.includes('<b>'+chapter.dates[index].replaceAll('-','.')+'</b>'))
    assert.ok(read(prefix+'memory/index.html').includes('href="/'+path+'"'))
    assert.equal((article.match(/<li id="ref-/g)||[]).length,Object.keys(data.sources).length)
    assert.doesNotMatch(article,/[。？！.?!\s]<sup class="data-cite"|<\/sup>\s+<sup class="data-cite"|undefined|NaN|editorial\//)
    for(const name of Object.keys(data.figures))assert.ok(article.includes('id="fig-'+name+'"'))
   }
  })
 }
}
