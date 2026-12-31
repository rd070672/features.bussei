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
for(const prefix of ['/','/en/'])test('第1・2章の旧URLと6つのしおりを保存する '+prefix,()=>{
 const parent=prefix+'products/'
 for(const [id,links] of [['writing',{ink:'ballpoint',pencil:'pencil',rubber:'eraser'}],['kitchen',{flask:'flask',pan:'pan',glass:'glass'}]]){
  const old=readFileSync('dist'+parent+id+'/index.html','utf8')
  assert.ok(old.includes('url='+parent+'#'+id))
  assert.ok(old.includes('noindex'))
  for(const [hash,slug] of Object.entries(links)){
   assert.ok(old.includes(JSON.stringify(['#'+hash,parent+slug+'/'])))
   const html=readFileSync('dist'+parent+slug+'/index.html','utf8')
   const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
   assert.equal(schema.isPartOf[0].url,'https://features.bussei.jp'+parent)
   const body=html.split('<article>')[1].split('</article>')[0]
   assert.ok(body.includes('href="'+parent+'#'+id+'"'))
   assert.equal(body.match(/<figure\b/g).length,5)
   assert.doesNotMatch(body,/原稿案|MICROPHOTO|PENPHOTO|\$\{/)
  }
 }
})

test('6記事の計算を本文の代表条件で検算する',()=>{
 for(const [key,x,expected] of [['ball',1.6,[2.9842,103.881997]],['stacked',3,[60,20]],['erasing',.8,[10,90]],['bottle',3,[80,81.5]],['pan',2,[142,3/(2/205+1/16)]],['plate',4,[6.16966667]]]){
  for(const en of [true,false]) {
   const numbers=measurements(key,x,en).map(r=>r[1])
   assert.equal(numbers.length,expected.length)
   numbers.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<.001,key+' '+i))
  }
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
    for(const id of ['eraser','pan','sole','towel','graphite-sheet'])assert.ok(chapters.includes('href="'+root+id+'/"'))
    assert.ok(article.includes('rel="next" href="'+root+'ballpoint/"'))
    assert.ok(readFileSync('dist'+root+'ballpoint/index.html','utf8').includes('rel="prev" href="'+root+'introduction/"'))
    assert.equal(article.match(/<figure>/g).length,5)
    assert.equal(article.match(/<li id="ref-/g).length,13)
    assert.equal(article.match(/class="numbered-eq"/g).length,4)
    assert.ok(article.includes('data-model="pull"'))
  }
})
