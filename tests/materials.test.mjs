import {route} from '../routes.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {recovery,share,urbanTotals,quotes,perGram,properties,change,boardMg} from '../materials.mjs'
import {extraDefaults,panel} from '../panels.mjs'
test('都市鉱山の総量と掲載区分との差を保持、kgとトンの換算',()=>{
  const kg=Object.values(recovery).reduce((s,r)=>s+r[2],0)
  assert.equal(kg,43714377)
  assert.equal(urbanTotals[0]-kg,45623)
  assert.equal(share('Fe',0).toFixed(1),'83.4')
  assert.equal(share('Au',0).toFixed(5),'0.00058')
  assert.equal(share('Au',1).toFixed(1),'42.4')
  assert.equal(share('Cu',1).toFixed(1),'26.5')
})
test('基板の質量分率をmgに換算',()=>{
  assert.deepEqual([.009,.017,.25,.79].map(p=>boardMg(10,p).toFixed(2)),['0.90','1.70','25.00','79.00'])
})
test('白金族5金属の順位、換算、原典の前年比',()=>{
  assert.equal(Object.keys(quotes).length,5)
  for(const [k,n] of Object.entries({Pd:11,Pt:25,Ru:53,Rh:24,Ir:-9})){
    assert.equal(quotes[k].length,5)
    assert.equal(Math.round(change(...quotes[k].slice(-2))),n)
  }
  assert.equal((quotes.Ir[3]-quotes.Rh[3]).toFixed(2),'149.96')
  assert.ok(quotes.Ir[4]<quotes.Rh[4])
  assert.equal(perGram(quotes.Rh[4]).toFixed(2),'186.47')
})
test('粒界拡散と焼鈍の順に処理前と直前を区別',()=>{
  const changes=(a,b)=>Object.values(properties).map(v=>change(v[a],v[b]).toFixed(2))
  assert.deepEqual(changes(4,6),['170.84','-2.07','-0.67'])
  assert.deepEqual(changes(5,6),['4.48','-0.56','-1.38'])
  assert.deepEqual(Object.values(properties).map(v=>v[7]),[.03,.01,.16])
})
test('表示の言語、公開番号、記事内リンクと新図表',()=>{
  const plan=JSON.parse(readFileSync('plan.json','utf8'))
  const ids=plan.flatMap(g=>g.topics.map(row=>row[2]))
  assert.equal(ids[0],'ore-to-port')
  assert.equal(plan.find(g=>g.id==='history').topics.at(-1)[2],'light-loss')
  for(const en of [true,false]){
    const base=en?'/en/':'/'
    for(const [i,id] of ids.entries()){
      const text=readFileSync('dist'+base+route(id)+'/index.html','utf8').split('<article>')[1].split('</article>')[0]
      assert.ok(text.includes('data-number="'+String(i+1).padStart(2,'0')+'"'))
      assert.ok(text.includes('href="'+base+'materials/#article-'+id+'"'))
      const pager=text.split('<nav class="trail"')[1].split('</nav>')[0]
      for(const [rel,j] of [['prev',i-1],['next',i+1]]){
        if(!ids[j])assert.ok(!pager.includes('rel="'+rel+'"'))
        else {
          const label=rel==='prev'?(en?'← Previous article':'← 前の記事'):(en?'Next article →':'次の記事 →')
          assert.ok(pager.includes('rel="'+rel+'" href="'+base+route(ids[j])+'/"><small>'+label+'</small>'))
        }
      }
      for(const [,link] of text.matchAll(/href="(\/[^"]*)"/g)){
        const url=new URL(link,'https://features.bussei.jp')
        assert.ok(url.pathname.startsWith(base),link)
        const target=readFileSync('dist'+url.pathname+'index.html','utf8')
        if(url.hash)assert.ok(target.includes('id="'+url.hash.slice(1)+'"'),link)
      }
      for(const link of text.matchAll(/href="(\/[^"]*)"/g))assert.ok(link[1]===base||link[1].startsWith(base+'?tag=')&&link[1].endsWith('#catalog')||ids.some(k=>link[1]===base+route(k)+'/')||link[1]===base+'materials/#article-'+id||
        (text.split('class="related-links">')[1].split('</div>')[0].includes(link[0]))||
        (['superconductivity','high-k'].includes(id)&&link[1]===base+route('nobel')+'/')||
        (id==='bit-density'&&link[1]===base+route('giant-magnetoresistance')+'/')||
        (id==='light-loss'&&link[1]===base+'future/photonics/'),link[1])
      if(id in extraDefaults){
        const body=panel(id,extraDefaults[id],en,(ja,eng)=>en?eng:ja)
        assert.ok(text.includes(body))
        assert.doesNotMatch(body,/NaN|undefined|Infinity/)
      }
    }
  }
})
