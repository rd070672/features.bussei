import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {conductivities} from '../products-ui.mjs'
import {measurements} from '../product-models.mjs'

test('熱伝導率の両端・方向・面内平均と厚さ方向の直列抵抗',()=>{
  assert.deepEqual(conductivities(0),[16,16])
  assert.deepEqual(conductivities(3),[205,205])
  const [along,across]=conductivities(2)
  assert.equal(along,142)
  assert.equal(across.toFixed(1),'41.5')
  for(let n=1;n<30;n++){
    const [a,b]=conductivities(n/10)
    assert.ok(a>b&&a<205&&b>16)
  }
})
for(const prefix of ['/','/en/'])test('製品の2章に共通の親目次、相互リンク、図と表を付ける '+prefix,()=>{
 const parent=prefix+'products/'
 for(const [id,other,count] of [['writing','kitchen',5],['kitchen','writing',4]]){
  const html=readFileSync('dist'+parent+id+'/index.html','utf8')
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(schema.isPartOf[0].url,'https://features.bussei.jp'+parent)
  const body=html.split('<article>')[1].split('</article>')[0]
  assert.ok(body.includes('href="'+parent+other+'/"'))
  assert.equal(body.match(/<figure\b/g).length,count)
  assert.equal(body.match(/<table>/g).length,1)
  assert.doesNotMatch(body,/原稿案|MICROPHOTO|PENPHOTO|\$\{/)
  if(prefix==='/')assert.ok(body.replace(/<[^>]+>|\s/g,'').length<5000)
 }
})

test('第4回序章は力と仕事を区別し、日英の5章につながる',()=>{
  for(const [x,value] of [[1,6],[4,24],[8,48],[10,60]]){
    for(const en of [false,true])assert.deepEqual(measurements('pull',x,en).map(row=>row[1]),[24,value])
  }
  for(const prefix of ['/','/en/']){
    const root=prefix+'products/'
    const html=readFileSync('dist'+root+'introduction/index.html','utf8')
    const article=html.split('<article>')[1].split('</article>')[0]
    const chapters=article.split('id="section-7"')[1].split('</section>')[0]
    for(const id of ['writing','kitchen','sole','towel','graphite-sheet'])assert.ok(chapters.includes('href="'+root+id+'/"'))
    assert.ok(article.includes('rel="next" href="'+root+'writing/"'))
    assert.ok(readFileSync('dist'+root+'writing/index.html','utf8').includes('rel="prev" href="'+root+'introduction/"'))
    assert.equal(article.match(/<figure>/g).length,5)
    assert.equal(article.match(/<li id="ref-/g).length,13)
    assert.equal(article.match(/class="numbered-eq"/g).length,4)
    assert.ok(article.includes('data-model="pull"'))
  }
})
