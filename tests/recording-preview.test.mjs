import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read=f=>readFileSync('dist/'+f,'utf8')
for(const prefix of ['','en/'])test('Feature 7 has an undated preview and no public articles /'+prefix,()=>{
 const hub=read(prefix+'index.html')
 const page=read(prefix+'memory/index.html')
 const previous=read(prefix+'industry/index.html')
 const url='/'+prefix+'memory/'
 assert.ok(hub.includes('class="recording-cover" href="'+url+'"'))
 assert.ok(previous.includes('id="recording" data-subject href="'+url+'"'))
 assert.doesNotMatch(previous,/class="recording-plans"/)
 for(const html of [hub,page]){
   assert.ok(html.includes(prefix?'Feature 7':'特集 第7回'))
   assert.ok(html.includes(prefix?'Release date to be announced':'公開日未定'))
   assert.doesNotMatch(html,/2027-01-08|1月8日 公開予定|Coming 8 January 2027/)
 }
 const body=page.split('<main ')[1].split('</main>')[0]
 assert.equal(body.match(/<li>/g).length,8)
 assert.match(body,/HfO₂/)
 assert.doesNotMatch(body,/<article|<time|<li><a/)
 if(prefix)assert.doesNotMatch(body,/[ぁ-んァ-ヶ一-龥]/)
 assert.ok(read('sitemap.xml').includes('https://features.bussei.jp'+url+'</loc>'))
 for(const file of ['catalog.json','search-content.json','digest.json','sitemap.xml']){
   assert.doesNotMatch(read(file),/\/(industry|memory)\/(heat-assisted-recording|magnetic-tape|nand-flash|optical-discs|phase-change-memory)\//)
 }
})
