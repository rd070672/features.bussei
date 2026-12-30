import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {market,cathode,oreBalance,charge,faraday,electricity,sen,wireCost,priceEffect,cuFigures,copperChart,indicatorText} from '../copper.mjs'
import {articles} from '../articles.mjs'

const read=f=>readFileSync(f,'utf8')
const chapters=JSON.parse(read('mineral-plan.json'))
const minerals=JSON.parse(read('minerals.json'))
const slugs=chapters.map(r=>r.slug)
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} ≠ ${b}`)
test('乾式選鉱の物質収支、精鉱の銅含有量と銅純分の区別',()=>{
  const x=oreBalance(.5,90)
  near(x.ore,2000/9)
  near(x.feed,10/9)
  near(x.concentrate,4)
  near(x.lost*1000,1000/9)
  assert.equal((100*x.lost/(x.ore-x.concentrate)).toFixed(3),'0.051')
  near(oreBalance(.25,90).ore,2*x.ore)
  near(oreBalance(1,100).lost,0)
  assert.equal(Math.round(7293000*.0093*.807),54735)
  assert.equal((7293000/54793).toFixed(1),'133.1')
  assert.equal((5866000/37744).toFixed(1),'155.4')
  assert.deepEqual(indicatorText(1,.50),['222.2','9.947','3.64','41.84'])
  assert.deepEqual(indicatorText(1,.25),['444.4','9.947','3.64','41.84'])
})
test('価格の版、対称差分の完全分解と長さ・抵抗をそろえた材料費',()=>{
  assert.equal((4.4/.45359237).toFixed(3),'9.700')
  assert.equal((4.51095/.45359237).toFixed(3),'9.945')
  assert.deepEqual(market[2025],{cu:9947,al:2632,fx:149.5686})
  const {metal,fx}=priceEffect()
  near(metal+fx,9.947*149.5686-9.142*151.4551)
  assert.deepEqual([metal,fx,metal+fx].map(n=>n.toFixed(2)),['121.16','-18.01','103.16'])
  const x=wireCost(100,2)
  near(x.ohm,.84)
  near(.0282*100/x.alArea,x.ohm)
  near(x.cuKg,1.792)
  assert.equal((x.cuKg/x.alKg).toFixed(2),'1.98')
  assert.deepEqual([x.cuCost,x.alCost,x.cuCost-x.alCost,x.cuCost-wireCost(100,2,2024).cuCost].map(Math.round),[2666,357,2309,185])
})
test('ICA表5の合計、化石由来、化石資源とチリの系統電力分を混ぜない',()=>{
  assert.equal((cathode.total*1.792).toFixed(2),'6.52')
  assert.equal((cathode.total-cathode.fossil).toFixed(3),'0.123')
  assert.equal((cathode.fossil*.27).toFixed(2),'0.95')
  near(cathode.resources,41.84009)
  near(2.2*(sen[6]-sen[0]),-.4774)
  assert.equal(Math.round(102307/3.6*sen[6]),5732)
  assert.ok(sen[3]>sen[2])
})
test('電気量、電力量、価数と電流効率。溶媒系の違いを再現',()=>{
  near(faraday,96485.33212331002)
  near(charge(2),2*charge(1))
  assert.equal((charge(2)/3600).toFixed(1),'843.5')
  assert.equal((charge(2)/3600/.9).toFixed(1),'937.3')
  assert.equal(electricity(2,90).toFixed(3),'1.875')
  assert.equal((electricity(.1,90)*1000).toFixed(1),'93.7')
  near(electricity(2,90),electricity(1.90,85.5))
  assert.equal((electricity(.4,99.71,1)*1e3).toFixed(1),'169.2')
  assert.equal((13848/3600).toFixed(2),'3.85')
})
for(const en of [false,true])test('銅4記事の本文、出典、図、章間移動と全アンカー '+(en?'en':'ja'),()=>{
  const base=en?'/en/':'/'
  const index=read('dist'+base+'materials/index.html')
  const hub=read('dist'+base+'index.html')
  const stories=articles(en,minerals)
  assert.deepEqual(slugs,Object.keys(cuFigures))
  for(const [i,{id,slug,next}] of chapters.entries()){
    assert.equal(next.length,3)
    const story=stories[slug],path=base+slug+'/',html=read('dist'+path+'index.html')
    assert.ok(hub.includes('href="'+base+'materials/#'+id+'"'))
    assert.ok(index.includes('id="'+id+'"')&&index.includes('href="'+path+'"'))
    const amount=[story.lead,...story.sections.flatMap(s=>[s[1],s[3]])].join('').replace(/<span class="cu-eq">.*?<\/span>/g,'').replace(/<[^>]+>|\s/g,'').length
    assert.ok(amount>=(en?3150:1730),slug+' '+amount)
    assert.ok(read("editorial/materials-review.md").split("\n").find(l=>l.includes("| /"+slug+"/ |")).includes(amount.toLocaleString("en-US")))
    assert.ok(read("SOURCES.md").includes('name="source-'+slug+'"'))
    assert.ok(story.sections.length>=5)
    assert.ok((html.match(/class="cu-eq"/g)||[]).length>=3)
    for(const row of story.sections){
      assert.equal(row.length,5)
      assert.ok(row.every(x=>x.trim()))
      assert.match(row[2]+row[4],/href="https:/)
    }
    assert.match(story.sources,/href="https:/)
    assert.ok(html.includes('SOURCES.md#source-'+slug+'"'))
    assert.ok(html.includes(copperChart(slug,cuFigures[slug],(ja,eng)=>en?eng:ja)))
    const rail=html.split('class="cu-rail">')[1].split('</nav>')[0]
    assert.equal(rail.match(/aria-current="page"/g).length,1)
    for(const route of slugs)assert.equal(rail.includes('href="'+base+route+'/"'),slug!==route)
    const outline=html.split('<details class="outline">')[1].split('</details>')[0]
    assert.deepEqual([...outline.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]),[...(i?[]:['balance']),'figure',...story.sections.map((_,j)=>'section-'+(j+1)),'related','sources'])
    const pager=html.split('<nav class="trail"')[1].split('</nav>')[0]
    for(const [rel,k] of [['prev',i-1],['next',i+1]]){
      if(slugs[k])assert.ok(pager.includes('rel="'+rel+'" href="'+base+slugs[k]+'/"'))
      else assert.ok(!pager.includes('rel="'+rel+'"'))
    }
    for(const [,href] of html.split('<main ')[1].split('</main>')[0].matchAll(/href="([/#][^"]*)"/g)){
      const u=new URL(href,'https://features.bussei.jp'+path),dest='dist'+u.pathname+'index.html'
      assert.ok(existsSync(dest),dest)
      if(u.hash)assert.ok(read(dest).includes('id="'+u.hash.slice(1)+'"'),href)
    }
    for(const [,key] of html.matchAll(/<input id="(\w+)" name="\w+" type="range"/g))assert.ok(html.includes('<label for="'+key+'">'))
  }
})
