import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {productPages} from '../routes.mjs'
import {measurements} from '../product-models.mjs'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
const details=productPages.filter(p=>p.chapter)
test('第4回の全5章は各3記事。日英で掲載順・前後の記事・図表・式・原典が一致する',()=>{
  assert.deepEqual(details.map(p=>p.chapter),['writing','kitchen','movement','surfaces','smartphone'].flatMap(k=>[k,k,k]))
  for(const page of details){
    const at=productPages.indexOf(page)
    const {id,chapter}=page
    const sources=read('products/'+id+'.sources.txt').trim().split(/\r?\n/).map(row=>row.split('|')[0])
    const summaries=[]
    for(const lang of ['/','/en/']){
      const base=lang+'products/'
      const chapterSection=read('dist'+base+'index.html').split('id="'+chapter+'"')[1].split('</section>')[0]
      assert.ok(chapterSection.includes('href="'+base+id+'/"'),id)
      const html=read('dist'+base+id+'/index.html').split('<article>')[1].split('</article>')[0]
      for(const [rel,adjacent] of [['prev',productPages[at-1]],['next',productPages[at+1]]]){
        const target=html.match(new RegExp('rel="'+rel+'" href="([^"]+)"'))?.[1]
        assert.equal(target,adjacent?base+adjacent.id+'/':undefined,id+' '+rel)
      }
      assert.ok(html.includes('href="'+base+'#'+chapter+'"'))
      assert.equal(html.match(/<section id="section-\d+">/g)?.length,id==='pan'?9:8)
      const figs=[...html.matchAll(/<figure>(.*?)<\/figure>/gs)]
      assert.equal(figs.length,id==='touch-panel'?6:5,id)
      for(const [,body] of figs)assert.match(body,/<figcaption>.*?href="#ref-\d+"/s,id)
      const eq=html.match(/class="numbered-eq"/g).length
      const sliders=[...html.matchAll(/data-model="([^"]+)"/g)].map(m=>m[1])
      assert.equal(sliders.length,1)
      assert.ok(eq>=4)
      const urls=[...html.matchAll(/class="source-detail"><a href="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'))
      assert.deepEqual(urls.sort(),sources.slice().sort(),id)
      summaries.push([eq,...sliders])
    }
    assert.deepEqual(summaries[0],summaries[1])
  }
})
test('身近な製品の9つの操作図で本文の代表値を再現する',()=>{
  const cases=[
    ['foam',20,8,8],['air',400,10,60],['arm',1.2,.5184,.09],
    ['rain',10,6,10.25424],['yarn',10,12.64397,17.7793],['edge',69,3,.049351],
    ['glass',5,174.096,474.096],['centre',3,6,6.66667],['flow',25,25,.020833]
  ]
  for(const [model,x,a,b] of cases){
    const values=en=>measurements(model,x,en).map(row=>row[1])
    const result=values(false)
    assert.deepEqual(result,values(true))
    for(const [i,v] of [a,b].entries())
      assert.ok(Math.abs(result[i]-v)<.0001*Math.max(1,v),model+' '+result[i]+' vs '+v)
  }
  assert.equal(measurements('glass',20)[0][3],measurements('glass',20)[1][3])
  assert.throws(()=>measurements('unknown',0))
})
