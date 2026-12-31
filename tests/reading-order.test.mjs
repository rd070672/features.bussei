import {route,standalone} from '../routes.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {cdteKg,companionKg,cumulative,ratio} from '../models.mjs'
import {perGram,quotes} from '../materials.mjs'
import {render} from '../views.mjs'

const read=path=>readFileSync(path,'utf8')
const plan=JSON.parse(read('plan.json'))
const data=JSON.parse(read('minerals.json'))
const slugs=plan.flatMap(group=>group.topics.map(row=>row[2]))
const number=slug=>String(slugs.indexOf(slug)+1).padStart(2,'0')
const methods=read('SOURCES.md')
test('資料と再現方法は分野順。各記事の照合先に同じ番号・題名・URLを付ける',()=>{
  const anchors=[...methods.matchAll(/<a name="source-([a-z-]+)"/g)].map(m=>m[1])
  const added=JSON.parse(read('copper-archive.json')).map(c=>c.slug).filter(id=>!slugs.includes(id))
  assert.deepEqual(anchors,[...slugs,...added,...JSON.parse(read('mineral-plan.json')).flatMap(g=>g.articles||[]),'nobel-introduction','future-introduction','future-fusion','future-tandem','future-electrolysis','future-solid-cell','future-pipeline','future-cable','future-cooling','future-quantum','future-photonics','future-orion','future-moon','future-venus',...standalone])
  for(const group of plan)for(const [title,,slug] of group.topics){
    assert.ok(methods.includes('### '+number(slug)+'　['+title+'](https://features.bussei.jp/'+route(slug)+'/)'))
  }
})
for(const en of [false,true]){
  const prefix=en?'/en/':'/'
  const html=slug=>read('dist'+prefix+(slug?route(slug)+'/':'')+'index.html')
  const titles=en?['The Science of Metal Resources','Discoveries That Changed How We See Matter']:['金属資源の科学','物質の常識を変えた発見']
  test('特集名と記事番号を分離し、分野内目次で現在の記事を示す '+prefix,()=>{
    const hub=html('')
    for(const [i,key] of ['materials','nobel-materials'].entries()){
      const collection=html(key)
      assert.ok(hub.includes('<h2>'+titles[i]+'</h2>'))
      assert.ok(collection.includes('<title>'+titles[i]+' | Bussei Features</title>'))
      assert.ok(collection.includes('<h1>'+titles[i]+'</h1>'))
      assert.ok(collection.includes((en?'Feature '+(2-i):'第'+(2-i)+'回')+' '+titles[1-i]))
      assert.ok(collection.includes(en?'Feature '+(i+1)+' · Introduction':'特集 第'+(i+1)+'回　序章＋全4章'))
    }
    for(const group of plan)for(const [,,slug] of group.topics){
      const story=html(slug)
      if(slug==='nobel'){
        assert.ok(story.includes('data-number="26"><span>'+(en?'Feature 2 · Chapter 2':'特集 第2回 ｜ 第2章')))
        assert.ok(story.includes('class="atlas-rail"'))
        continue
      }
      if(slug==='atlas'){
        assert.ok(story.includes('data-number="01"><span>'+(en?'Feature 1 · Introduction':'特集 第1回 ｜ 序章')))
        assert.ok(story.includes('SOURCES.md#source-atlas"'))
        assert.ok(story.includes('class="atlas-rail"'))
        continue // The prologue has its own outline tests in atlas.test.mjs.
      }
      const reader=plan.indexOf(group)<2
      const menu=story.split(reader?'<details class="rail-group" open>':'<details class="field-index">')[1].split('</details>')[0]
      if(reader){
        const index=story.split('<details class="series-index">')[1].split('<details class="outline">')[0]
        assert.equal(index.match(/class="rail-group"/g).length,6)
        assert.equal(index.match(/aria-current="page"/g).length,1)
        const toc=story.split('<details class="outline">')[1].split('</details>')[0]
        const anchors=[...toc.matchAll(/href="#([^"]+)"/g)].map(m=>m[1])
        assert.deepEqual(anchors,['figure',...articles(en,data)[slug].sections.map((_,i)=>'section-'+(i+1)),'related','sources'])
        for(const id of anchors)assert.equal(story.split(' id="'+id+'"').length,2)
      }else assert.ok(!story.includes('reader-tools'))
      const links=[...menu.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1])
      assert.deepEqual(links,group.topics.filter(r=>r[2]!==slug).map(r=>prefix+route(r[2])+'/'))
      assert.equal((menu.match(/aria-current="page"/g)||[]).length,1)
      assert.ok(menu.includes('aria-current="page"><span>'))
      assert.doesNotMatch(menu,/<small>\d+<\/small>/)
      assert.ok(story.includes('data-number="'+number(slug)+'"><span>'+(en?'Materials archive':'材料データ')+'</span>'))
      assert.ok(story.includes('SOURCES.md#source-'+slug+'"'))
      assert.doesNotMatch(story,/特集[１２12]|Series [12]\b|Browse Feature [12]\b/)
    }
  })
  test('第1・第2分野の本文と図に出典を置き、計算と検証案も段落ごとに区別する '+prefix,()=>{
    const a=articles(en,data)
    for(const [,,slug] of plan.slice(0,2).flatMap(g=>g.topics)){
      const story=a[slug]
      assert.match(story.refs,/href="https:/)
      assert.match(story.credit,/href="https:/)
      for(const row of story.sections){
        assert.equal(row.length,5,slug)
        assert.ok(row.every(x=>x.trim()))
        for(const j of [1,3]){
          assert.ok(row[j].length>50)
          assert.doesNotMatch(row[j],/<a href=/)
        }
      }
      for(const [,ref] of JSON.stringify(story).matchAll(/<a href=\\"https:.*?\\">(.*?) ↗<\/a>/g)){
        // A four-digit article number (e.g. Materials Art. 1903) is not a publication year.
        assert.doesNotMatch(ref.replace(/Art\. \d+\b/g,''),/\b(19\d\d|20[01]\d|202[0-3])\b/)
      }
    }
    const cu=render('byproducts',{key:'Cu',ppm:10,recovery:80},en,data)
    assert.match(cu,/15\.05 kg/)
    assert.doesNotMatch(render('byproducts',{key:'Zn',ppm:10,recovery:80},en,data),/class="cdte"/)
  })
}
test('資源7本の試算を原表の値から再計算する',()=>{
  assert.equal((100*data.Cu.rows.CHN[2]/data.Cu.rows.WLD[2]).toFixed(1),'48.3')
  const [a,b]=quotes.Rh.slice(-2).map(x=>perGram(x)*0.1)
  assert.deepEqual([a,b,b-a].map(x=>x.toFixed(2)),['14.98','18.65','3.66'])
  assert.equal((243.6/21.3).toFixed(1),'11.4')
  assert.equal((254000/84761).toFixed(2),'3.00')
  assert.equal((36502000*35/1e8).toFixed(2),'12.78')
  assert.equal((254*15627000/1e8).toFixed(2),'39.69')
  assert.equal(1000*.25*.96*.20,48)
  assert.equal(cdteKg(companionKg(1000,10,80)).toFixed(2),'15.05')
  assert.equal(cdteKg(0),0)
  assert.deepEqual([31,32].map(n=>(100*cumulative(n,.02)/ratio(data,'Cu')).toFixed(1)),['99.5','103.8'])
})
