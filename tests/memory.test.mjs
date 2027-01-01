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
