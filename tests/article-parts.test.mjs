import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import titles from '../title-breaks.json' with {type:'json'}
import {articleTitle,sourceCheck} from '../article-parts.mjs'

const read=file=>readFileSync('dist/'+file,'utf8')
const catalog=JSON.parse(read('catalog.json'))

test('日本語の改行候補は登録した題名のみに使い、本文見出しと図題には入れない',()=>{
  const marked=new Set()
  for(const line of titles){
    const title=line.replaceAll('|','')
    assert.ok(line.includes('|')&&!marked.has(title),line)
    assert.doesNotMatch(line,/^\||\|$|\|[|、。？！]/)
    marked.add(title)
  }
  for(const [path,title] of catalog){
    const article=read(path.slice(1)+'index.html').split('<article>')[1].split('</article>')[0]
    const h1=article.match(/<h1>(.*?)<\/h1>/)[1]
    assert.equal(h1,articleTitle(title),path)
    assert.equal(h1.replaceAll('<wbr>','').replaceAll('&nbsp;',' '),title,path)
    if(marked.delete(title))assert.ok(h1.includes('<wbr>'),path)
    for(const [,heading] of article.matchAll(/<h[23]\b[^>]*>(.*?)<\/h[23]>/gs))
      assert.doesNotMatch(heading,/<(?:wbr|br)\b|\u200b/,path)
  }
  assert.deepEqual([...marked],[])
})

test('出典の資料確認文は確認日を残した共通の短文にする',()=>{
  const sample=sourceCheck('2026年12月31日')
  assert.ok(sample.length<=40)
  for(const [path] of catalog){
    const sources=read(path.slice(1)+'index.html').split('id="sources">')[1].split('</aside>')[0]
    for(const [,note] of sources.matchAll(/<p>(資料は.*?)<\/p>/gs)){
      const date=note.match(/^資料は(\d{4}年\d{1,2}月\d{1,2}日)に確認/)?.[1]
      assert.ok(date,path)
      assert.equal(note,sourceCheck(date,note.includes('図表')?'図表':'図'),path)
    }
  }
})
