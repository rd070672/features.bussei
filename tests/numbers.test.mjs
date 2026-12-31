import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import plan from '../plan.json' with {type:'json'}
import {pagePath,numberStories} from '../routes.mjs'
import {concentrate,settling, power,resonance,instrument} from '../numbers-models.mjs'

const read=f=>readFileSync('dist/'+f,'utf8')
const paths=plan.flatMap(g=>g.topics.map(row=>pagePath(row[2])))
const catalog=JSON.parse(read('catalog.json'))
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b)
test('精鉱と尾鉱の質量収支、丸めの影響、炉内の沈降距離',()=>{
  const r=concentrate(1000,.65,87.7,28.5)
  close(r.cargo+r.tailings,1000)
  close(r.recovered+r.loss,6.5)
  close(r.cargo*.285,5.7005)
  assert.deepEqual(instrument('cargo',28.5,87.7),['20.0 t','5.70 t','0.80 t'])
  assert.deepEqual(instrument('cargo',20,87.7),['28.5 t','5.70 t','0.80 t'])
  assert.deepEqual(instrument('cargo',28.5,80),['18.2 t','5.20 t','1.30 t'])
  assert.equal(Math.round(concentrate(32975*92,.65,87.7,28.5).recovered),17294)
  assert.equal((100*17376/(32975*92*.877)).toFixed(2),'0.65')
  assert.equal((8.319/.2151-8.732/.2430).toFixed(2),'2.74')
  close(settling(100)*360000,7.848)
  close(settling(200)/settling(100),4)
  close(settling(100,1)/settling(100),.5)
})
test('光パワーと管壁の共鳴、余分な1 dBの損失による優劣の逆転',()=>{
  close(power(20,1),1)
  close(resonance(500),1050)
  close(resonance(550),1155)
  assert.equal((.091*(1550/1310)**4).toFixed(3),'0.178')
  assert.deepEqual(instrument('link',100,0),['3.93%','12.30%','4.96 dB'])
  assert.ok(power(.091,20,1)<power(.1406,20))
  assert.ok(power(.091,21,1)>power(.1406,21))
  close(power(.1406,100),power(.091,100,4.96))
})
for(const prefix of ['','en/']){
  const html=id=>read(prefix+pagePath(id)+'index.html')
  const parent=id=>JSON.parse(html(id).match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]).isPartOf.map(p=>new URL(p.url).pathname)
  test('全記事一覧と各特集の章分け・見出し・一意な所属 '+prefix,()=>{
    const hub=html(''),toc=html('numbers')
    assert.deepEqual(parent('atlas'),['/'+prefix+'metals/'])
    assert.deepEqual(parent('nobel'),['/'+prefix+'nobel/'])
    const archive=hub.split('<details class="catalog-group numbers" open>')[1].split('</details>')[0]
    assert.equal(archive.match(/<h3>/g).length,plan.length)
    assert.doesNotMatch(archive,/<small>|>\d+-\d+\s/)
    assert.doesNotMatch(hub+toc,/全6章|38題|38の問い|38 questions|six chapters|材料データ記事一覧/)
    assert.deepEqual([...archive.matchAll(/<li data-tags="[^"]+"><a href="([^"]+)"/g)].map(m=>m[1]),paths.map(p=>'/'+prefix+p))
    assert.equal(new Set([...hub.matchAll(/<li data-tags="[^"]+"><a href="([^"]+)"/g)].map(m=>m[1])).size,catalog.length)
    for(const [i,g] of plan.entries()){
      const chapter=prefix?'Chapter '+(i+1):'第'+(i+1)+'章'
      assert.ok(archive.includes('<h3>'+chapter+' '))
      assert.ok(toc.includes('<h2><span>'+chapter+'</span>'))
      for(const row of g.topics){
        assert.equal(row.length,3)
        assert.doesNotMatch(html(row[2]),/38題の目次|All 38 questions/)
      }
    }
  })
  test('新稿の日英両版で図・式・引用と本文への戻り先を照合 '+prefix,()=>{
    for(const [i,id] of numberStories.entries()){
      const s=html(id).split('<article>')[1].split('</article>')[0]
      assert.deepEqual(parent(id),['/'+prefix+'materials/'])
      assert.equal(s.match(/class="fig-no"/g).length,5)
      assert.equal(s.match(/class="numbered-eq"/g).length,3+i)
      assert.equal(s.match(/class="section-part"/g).length,4)
      assert.equal(s.match(/class="learn"/g).length,1)
      assert.ok(s.match(/data-tag=/g).length>=2)
      // A single citation link can refer to a range such as [1–4].
      const cited=[]
      for(const [,first,last=first] of s.matchAll(/id="cite-\d+"[^>]*>\[(\d+)(?:–(\d+))?\]/g)){
        for(let n=+first;n<=+last;n++)if(!cited.includes(n))cited.push(n)
      }
      assert.deepEqual(cited,Array.from({length:13+i},(_,j)=>j+1))
      for(const n of cited){
        const source=s.split('<li id="ref-'+n+'">')[1].split('</li>')[0]
        const back=source.match(/href="#(cite-\d+)"/)[1]
        assert.ok(s.includes('id="'+back+'"'))
        assert.ok(s.includes('id="ref-'+n+'"'))
      }
      assert.match(s,/patents.google.com/)
      assert.match(s,/doi.org/)
      assert.doesNotMatch(s,/<!--story-tags-->|undefined|NaN/)
    }
  })
  test('新旧特集をまたぐ本文段落の転用を検出 '+prefix,()=>{
    const paragraphs=new Map()
    for(const [path] of catalog){
      const article=read(prefix+path.slice(1)+'index.html').split('<article>')[1].split('<aside>')[0]
      for(const [,p] of article.matchAll(/<p>(.*?)<\/p>/gs)){
        const text=p.replace(/<sup class="data-cite">.*?<\/sup>/gs,'').replace(/<[^>]*>|\s/g,'')
        if(text.length<40)continue
        const earlier=paragraphs.get(text)
        if(earlier&&paths.includes(earlier.slice(1))!==paths.includes(path.slice(1)))assert.fail(earlier+' / '+path+' '+text.slice(0,48))
        paragraphs.set(text,path)
      }
    }
  })
}
