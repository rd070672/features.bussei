import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read=path=>readFileSync('dist/'+path,'utf8')
test('全記事の題目画像から表示言語の題名と正規URLをXで共有できる',()=>{
  for(const [,url] of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)){
    const path=new URL(url).pathname
    const html=read(path.slice(1)+'index.html')
    const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    const links=[...html.matchAll(/<a class="article-share-x" href="([^"]+)"([^>]*)>/g)]
    assert.equal(links.length,schema['@type']==='Article'?1:0,path)
    if(!links.length)continue
    const [tag,href,attrs]=links[0]
    const cover=html.split('<div class="feature-cover">')[1].split('<div class="column')[0]
    assert.ok(cover.includes(tag),path)
    assert.match(attrs,/target="_blank" rel="noopener noreferrer"/)
    assert.ok(attrs.includes('aria-label="'+(path.startsWith('/en/')?'Share on X':'Xで共有')+'"'),path)
    const intent=new URL(href.replaceAll('&amp;','&'))
    assert.equal(intent.origin+intent.pathname,'https://x.com/intent/tweet')
    assert.equal(intent.searchParams.get('url'),url)
    assert.equal(intent.searchParams.get('text'),schema.headline)
    assert.equal(schema.url,url)
  }
})
