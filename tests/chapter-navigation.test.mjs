import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {chapterLabels} from '../chapter-labels.mjs'

const paths=['metals','nobel','future','products','ai-discovery','industry','memory','cold-fusion','semiconductors','materials']
for(const [lang,prefix] of ['','en/'].entries()){
  test('Chapter links and issue navigation /'+prefix,()=>{
    for(const [i,[issue,labels]] of Object.entries(chapterLabels).entries()){
      const page=readFileSync('dist/'+prefix+paths[i]+'/index.html','utf8').split('<main ')[1].split('</main>')[0]
      const guide=page.split('<nav class="jump-links chapter-guide"')[1].split('</nav>')[0]
      const sections=[...page.matchAll(/<section (?:class="(?:chapter|subject)" )?id="([^"]+)">\s*<h2><span>/g)]
      const links=[...guide.matchAll(/<a href="#([^"]+)" title="([^"]+)"><span>([^<]+)<\/span> ([^<]+)<\/a>/g)]
      const ids=links.map(m=>m[1])
      assert.deepEqual(ids,sections.map(m=>m[1]),issue)
      assert.deepEqual(ids,Object.keys(labels),issue)
      for(const [j,[,id,full,number,short]] of links.entries()){
        assert.equal(short,labels[id][lang])
        assert.equal(number,lang?'Chapter '+(j+1):'第'+(j+1)+'章')
        assert.equal(page.split('id="'+id+'"').length,2)
        assert.ok(page.slice(sections[j].index).split('</h2>')[0].replaceAll('<wbr>','').includes(full))
      }
      const other=page.split('<nav class="other-features"')[1].split('</nav>')[0]
      assert.ok(other.includes('href="#chapters"'))
      assert.ok(page.includes('id="chapters"'))
      for(const [j,path] of paths.entries()){
        assert.equal(other.includes('href="/'+prefix+path+'/"'),j!==i,path)
      }
    }
  })
}
