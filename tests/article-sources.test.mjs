import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {formatReferences} from '../references.mjs'

const read=path=>readFileSync('dist/'+path,'utf8')

test('日英全記事で出典の重複を防ぎ、図と引用値の番号を文献に対応させる',()=>{
  for(const [,url] of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)){
    const path=new URL(url).pathname
    const html=read(path.slice(1)+'index.html')
    if(!html.includes('<article>'))continue
    const [body,aside]=html.split('<article>')[1].split('</article>')[0].split('<aside>')
    const en=path.startsWith('/en/'),heading=en?'Sources':'出典'
    assert.ok(aside.includes('<h2 id="sources">'+heading+'</h2>'),path)
    if(html.includes('class="outline"'))assert.ok(html.includes('href="#sources">'+heading+'</a>'),path)
    assert.doesNotMatch(html,/出典と再計算|Sources and calculations|<!--bibliography-->/)
    assert.doesNotMatch(body,/<div class="refs">|<\/p>\s*<sup class="data-cite">/,path)
    const list=aside.split('<ol class="refs source-list">')[1].split('</ol>')[0]
    const entries=[...list.matchAll(/<li id="ref-(\d+)">(.*?)<\/li>/gs)]
    const seen=new Set(),documents=new Map()
    const markers=[...body.matchAll(/href="#ref-(\d+)"/g)].map(m=>+m[1])
    assert.ok(markers.length&&markers.every(n=>n>=1&&n<=entries.length),path)
    assert.equal(new Set(markers).size,markers.length,path)
    const figures=new Set()
    entries.forEach(([,id,entry],i)=>{
      assert.equal(+id,i+1,path)
      assert.match(entry,/<a href="https:/,path)
      for(const [,href] of entry.matchAll(/href="([^"]+)"/g)){
        const key=href.replace(/#page=\d+$/,'')
        if(documents.has(key))assert.equal(documents.get(key),id,path+' '+key)
        documents.set(key,id)
        assert.ok(!seen.has(href),path+' '+href)
        seen.add(href)
      }
      const label=entry.match(/class="source-figures">([^<]+)/)?.[1]
      if(!label)return
      assert.ok(markers.includes(+id),path+' '+id)
      for(const [,start,end] of label.matchAll(/(\d+)(?:–(\d+))?/g)){
        for(let n=+start;n<=+(end||start);n++)figures.add(n)
      }
    })
    const count=body.match(/<figcaption>/g).length
    assert.deepEqual([...figures].sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),path)
  }
})

test('同じ報告書を使う図をまとめ、別ページへのリンクと仮定の注記を残す',()=>{
  const ref=n=>'<div class="refs"><a href="https://example.org/report.pdf#page='+n+'">Report · p. '+n+'</a></div>'
  const p='<p>例</p>'+ref(1)
  const cap=n=>'<figcaption>説明'+ref(n)+'</figcaption>'
  const html=formatReferences(p+p+cap(1)+cap(2)+'<p>計算例</p><div class="refs">仮定値</div><aside><!--bibliography--></aside>',false)
  assert.ok(html.includes('図1–2の出典'))
  assert.equal(html.match(/href="#ref-1"/g).length,1)
  assert.equal(html.match(/<li /g).length,1)
  assert.match(html,/#page=1.*#page=2/)
  assert.ok(html.includes('仮定値'))
})
