import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {balance} from '../future-energy-ui.mjs'
import {depths,steps,pores,losses} from '../future-energy-plots.mjs'
import {futureStories,pagePath,moved} from '../routes.mjs'

test('第1章の測定条件と計算の照合',()=>{
  assert.equal(balance.fusion(20),2000)
  assert.deepEqual(depths.map(r=>r[2]),[null,23.60,78.03,61.40])
  assert.equal(balance.tandem(0.5),-1.5)
  assert.deepEqual(steps.map(x=>x.toFixed(2)),['-1.70','-3.40','-5.10','-6.80','-8.50'])
  assert.deepEqual([0.4,0.2,0.1].map(balance.electrolysis),[7.5,15,30])
  assert.equal(losses.reduce((x,y)=>x+y).toFixed(1),'30.4')
  assert.deepEqual(pores,[[12.4,8.8],[13,12.6]])
})
const ids=['introduction','fusion','tandem','electrolysis','solid-cell','pipeline','cable','cooling','quantum','photonics','orion','moon','venus']
for(const base of ['/','/en/'])test('第1〜4章は /future/ 内の個別記事。親・図・前後・言語切替 '+base,()=>{
  const page=id=>base+'future/'+(id?id+'/':'')
  const read=id=>readFileSync('dist'+page(id)+'index.html','utf8')
  const directory=read(''),intro=read('introduction')
  assert.notEqual(pagePath('electrolysis'),pagePath('future-electrolysis'))
  for(const [i,id] of ids.entries()){
    if(!i)continue
    const slug='future-'+id
    assert.ok(futureStories.some(t=>t.article===slug)&&!moved.includes(slug))
    assert.equal(base+pagePath(slug),page(id))
    for(const parent of [directory,intro])assert.ok(parent.includes('href="'+page(id)+'"'))
    const html=read(id)
    const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    assert.equal(data['@type'],'Article')
    assert.equal(data.isPartOf[0].url,'https://features.bussei.jp'+page(''))
    assert.equal(data.url,'https://features.bussei.jp'+page(id))
    assert.ok(html.includes('href="'+page('')+(i<4?'#generate"':i<7?'#delivery"':i<10?'#computing"':'#extremes"')))
    assert.ok(html.includes('rel="prev" href="'+page(ids[i-1])+'"'))
    if(i<ids.length-1)assert.ok(html.includes('rel="next" href="'+page(ids[i+1])+'"'))
    assert.ok(html.includes('data-balance="'+id+'"'))
    const comparison=['pipeline','tandem','electrolysis','cable','cooling','quantum','orion','moon'].includes(id)
    assert.equal((html.match(/<figure /g)||[]).length,(i>=3?4:3)+Number(comparison))
    if(comparison){
      assert.match(html,/<table aria-labelledby="comparison-title">/)
      assert.match(html,/<th scope="row">/)
      assert.ok((html.match(/id="ref-\d+"/g)||[]).length>=8)
    }
    assert.ok((html.match(/<math /g)||[]).length>=2)
    assert.match(html,/<figcaption>.*href="#ref-/)
    for(const anchor of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+anchor[1]+'"'),anchor[1])
    if(base==='/'){
      const text=Array.from(html.split('<article>')[1].split('<aside>')[0].matchAll(/<p>(.*?)<\/p>/gs),m=>m[1].replace(/<sup class="data-cite">.*?<\/sup>/g,'')).join('')
      assert.ok(text.length>4500&&text.length<5500)
    }
  }
})
