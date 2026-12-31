import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {formatReferences} from '../references.mjs'

const read=path=>readFileSync('dist/'+path,'utf8')

test('日英全記事で本文・各図・出典一覧の表示番号と移動先を照合する',()=>{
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
    function numbers(fragment){
      const ids=[...fragment.matchAll(/<a href="#ref-(\d+)"[^>]*>(.*?)<\/a>/g)].flatMap(([,id,label])=>{
        const end=+(label.match(/–(\d+)\]$/)?.[1]||id)
        assert.equal(label,'['+id+(end>+id?'–'+end:'')+']',path)
        assert.ok(+id>=1&&end<=entries.length,path)
        return Array.from({length:end-id+1},(_,i)=>+id+i)
      })
      assert.ok(ids.length,path)
      assert.deepEqual(ids,[...new Set(ids)].sort((a,b)=>a-b),path)
      return ids
    }
    const paragraphs=[...body.matchAll(/<sup class="data-cite">(.*?)<\/sup>/g)]
    assert.ok(paragraphs.length,path)
    for(const [,marks] of paragraphs)numbers(marks)
    const figures=[...body.matchAll(/<figcaption>(.*?)<\/figcaption>/gs)].map(([,caption])=>{
      assert.match(caption,/ <span class="refs figure-sources">.*(?:出典|Sources?)&nbsp;<a href="#ref-/s,path)
      return numbers(caption)
    })
    const expected=figures.map(()=>[])
    entries.forEach(([,id,entry],i)=>{
      assert.equal(+id,i+1,path)
      assert.ok(entry.startsWith('<span class="source-number">['+id+']</span>'),path)
      assert.match(entry,/<a href="https:/,path)
      for(const [,href] of entry.matchAll(/href="([^"]+)"/g)){
        if(href.startsWith('#cite-')){
          assert.ok(body.includes('id="'+href.slice(1)+'"'),path)
          continue
        }
        const key=href.replace(/#page=\d+$/,'')
        if(documents.has(key))assert.equal(documents.get(key),id,path+' '+key)
        documents.set(key,id)
        assert.ok(!seen.has(href),path+' '+href)
        seen.add(href)
      }
      const label=entry.match(/class="source-figures">([^<]+)/)?.[1]
      if(!label)return
      for(const [,start,end] of label.matchAll(/(\d+)(?:–(\d+))?/g)){
        for(let n=+start;n<=+(end||start);n++)expected[n-1].push(+id)
      }
    })
    assert.deepEqual(figures,expected,path)
  }
})

test('同じ報告書を各段落と各図で再引用し、末尾では別ページへのリンクを1件にまとめる',()=>{
  const ref=n=>'<div class="refs"><a href="https://example.org/report.pdf#page='+n+'">Report · p. '+n+'</a></div>'
  const p='<p>例</p>'+ref(1)
  const cap=n=>'<figcaption>説明'+ref(n)+'</figcaption>'
  const equation='<p>式を示す。<math display="block"><mi>x</mi></math></p>'+ref(1).replace('</div>','<a href="https://example.org/report.pdf#page=2">p. 2</a></div>')
  const html=formatReferences(p+equation+cap(1)+cap(2)+'<p>計算例</p><div class="refs">仮定値</div><aside><!--bibliography--></aside>',false)
  assert.match(html,/<\/sup><math display="block">/)
  assert.equal(html.match(/href="#ref-1"/g).length,4)
  assert.equal(html.match(/<li /g).length,1)
  assert.match(html,/#page=1.*#page=2/)
  assert.ok(html.includes('仮定値'))
})
