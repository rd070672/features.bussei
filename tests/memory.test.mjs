import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import plans from '../preview-plan.json' with {type:'json'}
const issue=plans.find(p=>p.id==='memory')
const read=f=>readFileSync('dist/'+f,'utf8')
const english=JSON.parse(readFileSync('en.json','utf8'))
test('The memory feature keeps the first seven chapters and extends the plan to 35 topics',()=>{
 assert.equal(issue.title,'1ビットの材料科学')
 assert.equal(english[issue.title],'The Materials Science of One Bit')
 assert.deepEqual(issue.chapters.map(c=>c.topics.length),[3,3,4,3,4,4,3,3,4,4])
 assert.deepEqual(issue.chapters.slice(0,7).map(c=>c.articles.length),[3,3,4,3,4,4,3])
 assert.deepEqual(issue.chapters[6].articles,['memory-in-memory-computing','memory-inference-drift','memory-energy-per-image'])
 assert.deepEqual(issue.parts.map(p=>p.start),['working','archives','computing'])
 assert.equal(new Set(issue.chapters.map(c=>c.id)).size,10)
 assert.equal(new Set(issue.chapters.flatMap(c=>c.topics)).size,35)
 for(const c of issue.chapters){
  assert.ok(c.articles.length<=c.topics.length)
  assert.equal(c.dates.length,c.articles.length)
 }
})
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
 const label=s=>prefix?english[s]:s
 for(const html of [hub,page]){
  assert.ok(html.replaceAll('<wbr>','').includes(label(issue.title)))
  assert.ok(html.includes(label(issue.description)))
 }
 const published=issue.chapters.flatMap(c=>c.articles)
 const planned=35-published.length
 const counts=body.split('<p class="series-counts">')[1].split('</p>')[0]
 assert.ok(counts.includes(prefix?'10 chapters · 36 articles':'全10章・36本'))
 assert.ok(counts.includes(prefix?(published.length+1)+' published, including the introduction':'公開済み '+(published.length+1)+'本（序章を含む）'))
 if(planned)assert.ok(counts.includes(prefix?planned+' more planned':'追加予定 '+planned+'本'))
 const guide=body.split('<nav class="jump-links chapter-guide"')[1].split('</nav>')[0]
 const parts=guide.split('<div class="chapter-part">').slice(1)
 assert.deepEqual(parts.map(p=>p.match(/href="#/g).length),[5,1,4])
 issue.parts.forEach((p,j)=>assert.ok(parts[j].includes(label(p.name))))
 assert.equal((body.match(/<h3>/g)||[]).length,35)
 assert.equal((body.match(/<h3><a /g)||[]).length,published.length)
 assert.equal(body.split(prefix?'In preparation':'準備中').length-1,planned)
 for(const ch of issue.chapters){
  assert.ok(guide.includes('href="#'+ch.id+'"'))
  const section=body.split('<section class="chapter" id="'+ch.id+'">')[1].split('</section>')[0]
  assert.ok(section.includes(label(ch.name))&&section.includes(label(ch.focus)))
  const rows=section.split('<li>').slice(1).map(s=>s.split('</li>')[0])
  assert.equal(rows.length,ch.topics.length)
  rows.forEach((row,j)=>{
   assert.ok(row.includes(label(ch.topics[j])))
   if(!ch.articles[j]){
    assert.ok(row.includes(prefix?'<small>In preparation</small>':'<small>準備中</small>'))
    assert.doesNotMatch(row,/<a\b|href=|<time\b|\d{4}[.-]\d\d[.-]\d\d/)
   }
  })
 }
 const routes=[url,url+'introduction/',...published.map(id=>url+id.slice('memory-'.length)+'/')]
 const pages=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
 assert.deepEqual(pages.filter(p=>p.startsWith(url)).sort(),routes.sort())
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
