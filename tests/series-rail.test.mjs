import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import {metals,discoveries,introId,futureIntro,productIntro,productChapters,pagePath} from '../routes.mjs'
import {futureChapters} from '../future.mjs'

const plan=JSON.parse(readFileSync('plan.json','utf8'))
const series=[
  ['numbers',null,plan.map(g=>({...g,articles:g.topics.map(row=>row[2])}))],
  ['materials','atlas',metals],
  ['nobel-materials',introId,discoveries],
  ['future',futureIntro,futureChapters],
  ['products',productIntro.article,productChapters]
]
const english=JSON.parse(readFileSync('en.json','utf8'))

for(const prefix of ['/','/en/'])for(const [key,intro,chapters] of series){
  test('序章と各記事で章と記事名を同じ順で表示し、枝番を付けない '+prefix+key,()=>{
    const path=id=>prefix+pagePath(id)
    const groups=chapters.map(ch=>ch.articles??(ch.article?[ch.article]:ch.topics.map(row=>row.article).filter(Boolean)))
    const pages=[intro,...groups.flat()].filter(Boolean)
    for(const current of pages){
      const html=readFileSync('dist'+path(current)+'index.html','utf8')
      const rail=html.split('<details class="series-index">')[1].split('</details>')[0]
      assert.equal(rail.match(/aria-current="page"/g)?.length,1,current)
      assert.doesNotMatch(rail,/<small>|>\d\d<|>\d+-\d+</)
      const rows=rail.split('<div class="rail-chapter">').slice(1)
      if(intro){
        const first=rows.shift()
        assert.ok(first.includes(prefix==='/'?'序章':'Introduction'))
        assert.equal(first.match(/<li>/g).length,1)
      }
      assert.equal(rows.length,chapters.length,current)
      for(const [i,ch] of chapters.entries()){
        const row=rows[i]
        const n=prefix==='/'?'第'+(i+1)+'章':'Chapter '+(i+1)
        const name=prefix==='/'?ch.name:english[ch.name]
        assert.ok(row.includes('<span>'+n+'</span> '+name),row)
        assert.ok(row.includes('aria-labelledby="rail-'+ch.id+'"'))
        const items=row.split('<li>').slice(1)
        const ids=ch.anchors??groups[i]
        assert.equal(items.length,ids.length)
        ids.forEach((target,j)=>{
          const dest=ch.anchors?(current===ch.article?'':path(ch.article))+'#'+target:path(target)
          assert.ok(items[j].includes(target===current?'aria-current="page"':'href="'+dest+'"'),current+' '+dest)
        })
      }
    }
  })
}
