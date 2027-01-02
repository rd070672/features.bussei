import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import previews from '../preview-plan.json' with {type:'json'}

const read=file=>readFileSync('dist/'+file,'utf8')
for(const prefix of ['','en/'])test('第4〜6回は序章と全章を公開 /'+prefix,()=>{
  const hub=read(prefix+'index.html')
  const paths=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
  assert.deepEqual(previews.map(p=>p.id),['products','ai-discovery','industry','memory','cold-fusion','semiconductors'])
  for(const [i,{id,art,photo,chapters}] of previews.slice(0,3).entries()){
    const url='/'+prefix+id+'/'
    const live=chapters.flatMap(c=>c.article?[c]:c.articles?.map(article=>({id:article.slice(id.length+1)}))??[])
    const count={products:5,'ai-discovery':4,industry:6}[id]
    assert.equal(live.length,count*3)
    assert.deepEqual(paths.filter(p=>p.startsWith(url)).sort(),[url,url+'introduction/',...live.map(c=>url+c.id+'/')].sort())
    assert.doesNotMatch(hub,/class="shortcuts|章から探す|Browse by chapter/)
    const main=read(prefix+id+'/index.html').split('<main ')[1].split('</main>')[0]
    assert.equal(readFileSync('dist/'+art).toString('ascii',8,12),'WEBP')
    for(const value of [photo.source,photo.terms,photo.author,photo.license])assert.ok(main.includes(value))
    const label='<strong>'+(prefix?'Feature '+(i+4):'第'+(i+4)+'回')+'</strong>'
    for(const html of [hub,main]){
      assert.ok(html.includes(label)&&html.includes('src="/'+art+'"'))
    }
    assert.ok(hub.includes('href="'+url+'"'))
    assert.equal(main.includes(prefix?'In preparation':'準備中'),false)
    assert.ok(main.includes('href="'+url+'introduction/"'))
    assert.doesNotMatch(main,/undefined|NaN|<article/)
    assert.ok(main.includes('<time'))
    if(prefix)assert.doesNotMatch(main,/[ぁ-んァ-ヶ一-龥]/)
    assert.deepEqual(chapters.map(c=>c.topics.length),Array(count).fill(3))
    assert.equal(main.match(/<h3>/g).length,count*3)
    assert.doesNotMatch(hub,/全5章公開中|序章＋全|予告|All 5 chapters available|View preview/)
    if(id==='products'){
      assert.equal(chapters[4].id,'smartphone')
      assert.ok(main.includes(prefix?'Taking apart a smartphone':'スマートフォンを分解する'))
      assert.ok(main.includes('href="#smartphone"'))
    }
    for(const c of chapters){
      assert.ok(main.includes('href="#'+c.id+'"'))
      if(c.article){
        const body=read(prefix+id+'/'+c.id+'/index.html')
        assert.ok(main.includes('href="'+url+c.id+'/"'))
        assert.equal(c.anchors.length,c.topics.length)
        for(const anchor of c.anchors){
          assert.ok(main.includes('href="'+url+c.id+'/#'+anchor+'"'))
          assert.ok(body.includes('id="'+anchor+'"'))
        }
      }else if(c.articles){
        assert.equal(c.articles.length,c.topics.length)
        for(const article of c.articles)assert.ok(main.includes('href="'+url+article.slice(id.length+1)+'/"'))
      }else assert.ok(!main.includes('href="'+url+c.id+'/'))
      assert.ok(main.includes('id="'+c.id+'"'))
    }
  }
})

test('第5〜7回の各序章は日英同じ構成で、章案内と操作図から独立して参照できる',()=>{
  for(const issue of previews.slice(1,4)){
    const {id,chapters}=issue
    const spec=JSON.parse(readFileSync('introductions/'+id+'.json','utf8'))
    assert.deepEqual(spec.ja.map(s=>s.match(/^[@=].*$/)?.[0]),spec.en.map(s=>s.match(/^[@=].*$/)?.[0]))
    assert.deepEqual(spec.ja.map(s=>s.match(/\{.+?\}$/)?.[0]),spec.en.map(s=>s.match(/\{.+?\}$/)?.[0]))
    for(const prefix of ['','en/']){
      const path=prefix+id+'/introduction/'
      const page=read(path+'index.html')
      const article=page.split('<article>')[1].split('</article>')[0]
      assert.equal(article.match(/<section id="section-/g).length,7)
      assert.equal(article.match(/<figure id="fig-/g).length,id==='ai-discovery'?4:5)
      assert.equal(article.match(/<input type="range"/g).length,id==='ai-discovery'?1:2)
      assert.equal(article.match(/<li id="ref-/g).length,id==='memory'?16:12)
      assert.equal(article.match(/class="numbered-eq"/g).length,4)
      assert.match(page,/src="\/introduction-ui\.mjs\?v=/)
      assert.doesNotMatch(page,/確認稿|Unpublished draft|noindex|proof56|editorial\//)
      for(const ch of chapters)assert.ok(page.includes('href="/'+prefix+id+'/#'+ch.id+'"'))
      const meta=JSON.parse(page.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1])
      assert.equal(meta.isPartOf[0].url,'https://features.bussei.jp/'+prefix+id+'/')
    }
  }
})

for(const prefix of ['','en/'])test('Four latest covers in reverse issue order, then the archive /'+prefix,()=>{
  const [recent,past]=read(prefix+'index.html').split('<section id="past-features"')
  const covers=html=>[...html.matchAll(/<a class="series-cover [^"]+" href="([^"]+)"/g)].map(m=>m[1])
  const paths=keys=>keys.map(key=>'/'+prefix+key+'/')
  assert.deepEqual(covers(recent),paths(['semiconductors','cold-fusion','memory','industry']))
  assert.deepEqual(covers(past),paths(['ai-discovery','products','future','nobel','metals']))
  assert.ok(recent.includes('href="#past-features"'))
  const issue=read(prefix+'cold-fusion/index.html').split('<main ')[1].split('</main>')[0]
  assert.equal(issue.match(/<h3>/g).length,39)
  assert.equal(issue.match(/class="chapter"/g).length,10)
  assert.doesNotMatch(issue,/undefined|NaN/)
  if(prefix)assert.doesNotMatch(issue,/[ぁ-んァ-ヶ一-龥]/)
})
