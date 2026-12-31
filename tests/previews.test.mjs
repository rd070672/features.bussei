import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import previews from '../preview-plan.json' with {type:'json'}

const read=file=>readFileSync('dist/'+file,'utf8')
for(const prefix of ['','en/'])test('第4〜6回は目次と章へのリンクのみを公開 /'+prefix,()=>{
  const hub=read(prefix+'index.html')
  const paths=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
  assert.deepEqual(previews.map(p=>p.id),['products','ai-discovery','industry'])
  for(const [i,{id,art,photo,chapters}] of previews.entries()){
    const url='/'+prefix+id+'/'
    assert.deepEqual(paths.filter(p=>p.startsWith(url)),[url])
    const main=read(prefix+id+'/index.html').split('<main ')[1].split('</main>')[0]
    assert.equal(readFileSync('dist/'+art).toString('ascii',8,12),'WEBP')
    for(const value of [photo.source,photo.terms,photo.author,photo.license])assert.ok(main.includes(value))
    const label=prefix?'Preview · Feature '+(4+i):'予告 · 特集 第'+(4+i)+'回'
    for(const html of [hub,main]){
      assert.ok(html.includes(label)&&html.includes('src="/'+art+'"'))
    }
    assert.ok(hub.includes('href="'+url+'"'))
    assert.ok(main.includes(prefix?'in preparation':'準備中'))
    assert.doesNotMatch(main,/undefined|NaN|<article|<time|<h3><a/)
    if(prefix)assert.doesNotMatch(main,/[ぁ-んァ-ヶ一-龥]/)
    const count=id==='products'?5:4
    assert.deepEqual(chapters.map(c=>c.topics.length),Array(count).fill(3))
    assert.equal(main.match(/<h3>/g).length,count*3)
    const summary=prefix?`${count} chapters · ${count*3} topics`:`全${count}章・${count*3}テーマ`
    assert.ok(hub.includes(summary)&&main.includes(summary))
    if(id==='products'){
      assert.equal(chapters[4].id,'smartphone')
      assert.ok(main.includes(prefix?'Taking apart a smartphone':'スマートフォンを分解する'))
      assert.ok(main.includes('href="#smartphone"'))
    }
    for(const c of chapters){
      assert.ok(hub.includes('href="'+url+'#'+c.id+'"'))
      assert.ok(main.includes('id="'+c.id+'"'))
    }
  }
})
