import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const read=file=>readFileSync('dist/'+file,'utf8')
const catalog=JSON.parse(read('catalog.json'))
const search=JSON.parse(read('search-content.json'))
const digest=JSON.parse(read('digest.json'))

test('検索用の本文・新着・タグ目次は日英の全記事に対応する',()=>{
  const paths=new Set(catalog.map(([url])=>url))
  assert.equal(paths.size,catalog.length)
  assert.equal(search.length,paths.size*2)
  assert.equal(digest.length,30)
  for(const [i,{path,title,detail}] of digest.entries()){
    assert.deepEqual([path,title],catalog[i].slice(0,2))
    assert.match(detail,/^\d{4}年\d\d月\d\d日 ・ .+/)
  }
  for(const prefix of ['','en/']){
    const hub=read(prefix+'index.html')
    assert.equal(hub.match(/<li data-tags=/g).length,paths.size)
    assert.equal(hub.split('class="new-stories"')[1].split('</section>')[0].match(/<li>/g).length,6)
    assert.doesNotMatch(hub,/type="search"/)
    const lang=prefix?'en':'ja'
    const rows=search.filter(row=>row[1]===lang)
    for(const [path,ja,en] of catalog){
      const item=rows.find(([url])=>url===path)
      assert.equal(item[2],prefix?en:ja)
      assert.ok(item[3].length>150,path)
      assert.doesNotMatch(item[3],/undefined|<svg|<script|<a href=/)
      if(prefix)assert.doesNotMatch(item[3],/[ぁ-んァ-ヶ一-龥]/)
      assert.ok(hub.includes('href="/'+prefix+path.slice(1)+'"'))
    }
  }
})

test('冒頭の3項目・タグ・図と式の通し番号・出典の順序と戻り先',()=>{
  for(const [path] of catalog)for(const prefix of ['','en/']){
    const page=read(prefix+path.slice(1)+'index.html')
    const body=page.split('<article>')[1].split('</article>')[0]
    const overview=body.split('<div class="learn">')[1].split('</ul>')[0]
    const anchors=[...overview.matchAll(/<li><a href="#([^"]+)"/g)]
    assert.equal(anchors.length,3,path)
    for(const [,anchor] of anchors)assert.ok(body.includes('id="'+anchor+'"'),path)
    assert.ok(body.match(/data-tag="/g).length>=2,path)
    assert.doesNotMatch(page,/type="search"/)
    const figures=[...body.matchAll(/<figure\b[^>]*>\s*<h[23][^>]*><span class="fig-no">([^<]*)<\/span>/g)]
    assert.equal(figures.length,body.match(/<figure\b/g).length,path)
    figures.forEach(([,label],i)=>assert.equal(label,prefix?'Fig. '+(i+1):'FIG. '+String(i+1).padStart(2,'0'),path))
    for(const [i,[,label]] of [...body.matchAll(/class="numbered-eq">.*?<small>([^<]+)<\/small>/gs)].entries())
      assert.equal(label,prefix?'Eq. ('+(i+1)+')':'式（'+(i+1)+'）',path)
    const cited=new Set()
    for(const [,id,n,end] of body.matchAll(/id="(cite-\d+)"[^>]*>\[(\d+)(?:–(\d+))?\]/g)){
      for(let i=+n;i<=+(end||n);i++){
        if(cited.has(i))continue
        assert.equal(i,cited.size+1,path)
        const entry=body.split('<li id="ref-'+i+'">')[1].split('</li>')[0]
        assert.ok(entry.includes('href="#'+id+'"'),path)
        cited.add(i)
      }
    }
    assert.ok(cited.size,path)
  }
})
