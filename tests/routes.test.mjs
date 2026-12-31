import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {metals,routes,moved,pagePath} from '../routes.mjs'
import {attenuation,acGHz,photon,height,junction,transmon,wafer} from '../quantum-tunneling.mjs'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const origin='https://features.bussei.jp'
const locations=Array.from(read('dist/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
const html=path=>read('dist'+path+'index.html')
const pages=new Map(locations.map(url=>[new URL(url).pathname,html(new URL(url).pathname)]))
const metalIds=['atlas',...metals.flatMap(ch=>ch.articles)]
const quantum='nobel/quantum-tunneling/'

test('全公開ページに言語に応じた先頭・末尾のボタンを各1つ置く',()=>{
  for(const [path,html] of pages){
    const en=path.startsWith('/en/')
    assert.equal(html.match(/class="page-scroll"/g)?.length,1,path)
    const controls=html.split('<div class="page-scroll"')[1].split('</div>')[0]
    assert.ok(controls.includes('aria-label="'+(en?'Page controls':'ページ操作')+'"'),path)
    assert.deepEqual([...controls.matchAll(/<button type="button" data-scroll="(\w+)" aria-label="([^"]+)"/g)].map(m=>m.slice(1)),[
      ['up',en?'Top':'ページの先頭へ'],['down',en?'Bottom':'ページの末尾へ']
    ],path)
  }
})

test('一覧のタイトルは個別の特集名に依存せず、目次は各記事の正規URLにリンクする',()=>{
  assert.equal(metalIds.length,17)
  assert.equal(pagePath('nobel'),quantum)
  assert.equal(pagePath('nobel-materials'),'nobel/')
  assert.equal(pagePath('materials'),'metals/')
  assert.equal(pagePath('numbers'),'materials/')
  assert.ok(!moved.includes('materials'))
  for(const prefix of ['/','/en/']){
    const title=prefix==='/'?'特集一覧':'All features'
    const hub=pages.get(prefix)
    assert.ok(hub.includes('<title>'+title+' | Bussei Features</title>'))
    for(const parent of ['metals/','nobel/'])assert.ok(hub.includes('href="'+prefix+parent+'"'))
    for(const id of metalIds){
      assert.equal(pagePath(id),'metals/'+id+'/')
      assert.ok(pages.get(prefix+'metals/').includes('href="'+prefix+pagePath(id)+'"'),id)
    }
    const toc=pages.get(prefix+'nobel/')
    assert.ok(toc.includes('href="'+prefix+quantum+'"'))
    assert.ok(toc.includes('id="N05"'))
    assert.ok(toc.includes("addEventListener('hashchange',followOldArticle)"))
    assert.ok(pages.get(prefix+quantum).includes('href="'+prefix+'nobel/#N05"'))
  }
})

test('サイトマップ、正規URL、構造化データ、言語別リンクとページ内の移動先を全件照合',()=>{
  assert.equal(pages.size,locations.length)
  assert.ok(pages.size>=120)
  for(const [path,body] of pages){
    const slug=path.replace(/^\/en\//,'/')
    const url=origin+path
    assert.ok(body.includes('<link rel="canonical" href="'+url+'">'),path)
    assert.ok(body.includes('property="og:url" content="'+url+'"'),path)
    assert.equal(JSON.parse(body.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]).url,url)
    for(const [lang,pre] of [['ja',''],['en','/en']]){
      assert.ok(body.includes('hreflang="'+lang+'" href="'+origin+pre+slug+'"'),path)
      assert.ok(pages.has(pre+slug),path)
    }
    for(const [,value] of body.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)){
      const dest=new URL(value.replaceAll('&amp;','&'),url)
      if(dest.origin!==origin)continue
      const target=dest.pathname.endsWith('.txt')?read('dist'+dest.pathname):pages.get(dest.pathname)
      const info=path+' → '+value
      assert.ok(target,info)
      if(dest.hash)assert.ok(target.includes('id="'+decodeURIComponent(dest.hash.slice(1))+'"'),info)
    }
  }
})

test('旧URLはクエリ・アンカーを維持し、サイトマップには載せない。旧記事のパスには目次を置く',()=>{
  assert.equal(new Set(routes.values()).size,routes.size)
  assert.ok(!moved.includes('nobel'))
  for(const id of ['nobel-materials',...metalIds])assert.ok(moved.includes(id),id)
  for(const id of moved)for(const prefix of ['/','/en/']){
    const source=prefix+id+'/',dest=prefix+pagePath(id),body=html(source)
    assert.ok(pages.has(dest)&&!pages.has(source),source)
    assert.ok(body.includes('name="robots" content="noindex"'))
    assert.ok(body.includes('rel="canonical" href="'+origin+dest+'"'))
    assert.ok(body.includes('location.replace("'+dest+'"+location.search+location.hash)'))
    assert.ok(body.includes('content="0;url='+dest+'"'))
    assert.ok(body.includes('href="'+dest+'"'))
  }
})

test('量子トンネル効果は段落ごとに出典を示す。分量から式、図、見出し、出典を除外',()=>{
  const data=JSON.parse(read('minerals.json'))
  for(const en of [false,true]){
    const a=articles(en,data).nobel
    const story=pages.get((en?'/en/':'/')+quantum)
    const plain=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('').replace(/<math\b.*?<\/math>/gs,'').replace(/<[^>]+>|\s/g,'')
    assert.ok(plain.length>=(en?7000:5000))
    assert.ok(a.sections.length>=15)
    for(const [title,,refs,,more] of a.sections){
      assert.match(refs,/href="https:\/\//,title)
      assert.match(more,/href="https:\/\//,title)
    }
    assert.equal(story.match(/<figure\b/g).length,9)
    assert.equal(story.match(/<math\b/g).length,15)
    if(!en)assert.ok(plain.length<=5500,'Japanese body exceeds 5,500 characters')
    assert.equal(story.match(/<li id="ref-\d+"/g).length,22)
    for(const item of ['PhysRevLett.55.1543','PhysRevLett.55.1908','s41598-026-46352-w','nano16100569','s41598-026-70944-1','PMC13260367','4.39 kΩ','3.92 kΩ'])assert.ok(story.includes(item),item)
  }
})

test('障壁、光子、ジョセフソン周波数、トランズモンの単位換算と原著の表1を照合',()=>{
  const close=(v,ref)=>assert.ok(Math.abs(v-ref)<1e-5,[v,ref].join(' ≈ '))
  close(Math.log(.50)/Math.log(.90),6.57881348)
  close(attenuation(.1),.128829315)
  close(acGHz(10),4.835978484)
  const [energy,temperature]=photon(2)
  close(energy,8.27133539)
  close(temperature,95.984861)
  close(height(.5),.684853256)
  close(height(1),0)
  for(const [current,mK,ghz] of [[9.34,839.8797398,4.50576735],[9.42,264.5621386,3.72087256]]){
    const [barrier,f]=junction(current)
    close(barrier,mK)
    close(f,ghz)
  }
  const [nanoamp,ej,f01]=transmon(6)
  close(nanoamp,41.364303272)
  close(ej,20.54496737)
  close(f01,6.040631923)
  assert.deepEqual(wafer[2],['Dry etch',4.39,2.42,4.73,4.6,28.5])
})
