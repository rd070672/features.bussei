import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {discoveries,route,standalone} from '../routes.mjs'
import {coating,hallResistivity,internal,lightRates,sideRatio} from '../blue-led.mjs'
import {mix,slope,boundary,relativeMV,lcoCharge,socPoints} from '../lithium-ion-voltage.mjs'
import {rhoSat,rhoZero,fractionMR,channels,gmr,fieldMR,angular,amr} from '../giant-magnetoresistance.mjs'

const read=file=>readFileSync(file,'utf8')
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,x+' ≠ '+y)

test('青色LEDのホール測定、光子数、効率の極大、側壁と被膜の測定点',()=>{
  near(hallResistivity(2e16,8),39.01,.01)
  near(hallResistivity(3e17,10),2.08,.01)
  const [ne,np]=lightRates(1.5,20,450)
  near(ne/1e17,1.2483,.0001)
  near(np/1e15,3.398,.002)
  near(np/ne*100,2.722,.001)
  for(const r of [.1,.3]){
    near(internal(1,r),1/(1+2*r))
    for(const x of [.25,.5,2,4])assert.ok(internal(x,r)<internal(1,r))
  }
  near(sideRatio(6),2*sideRatio(12))
  assert.deepEqual(coating,[['SiO₂',8,16,3],['SU-8',17.4,6,4]])
})

test('電池の容量、化学ポテンシャル、共通接線、平坦部、誤差伝播',()=>{
  near(lcoCharge(1),273.84,.02)
  near(lcoCharge(.5),136.92,.02)
  near(relativeMV(.1,0)-relativeMV(.9,0),112.91,.02)
  const x=boundary(3)
  near(x,.07072,.00001)
  near(mix(x,3),mix(1-x,3))
  near(slope(x,3),0)
  near(slope(1-x,3),0)
  for(const z of [.1,.5,.9]){
    near(relativeMV(z,3),0)
    assert.ok(mix(z,3)>mix(x,3))
  }
  near(relativeMV(.03,3),-relativeMV(.97,3))
  near(socPoints(2,.2),10)
})

test('GMRの規格化、二電流、磁化の角度と飽和、両端の出力差',()=>{
  near(fractionMR(rhoZero,rhoSat,rhoZero),.42593,.00001)
  near(fractionMR(rhoZero,rhoSat,rhoSat),.74194,.00001)
  near(gmr(1,1),0)
  for(const s of [0,1,2,4]){
    const p=channels(1,4,s)[2],ap=channels(1,4,s,true)[2]
    near(gmr(1,4,s),fractionMR(ap,p,p))
    assert.ok(ap>p)
  }
  near(amr(0),amr(180))
  near(angular(180)-angular(0),1)
  near((angular(100)-angular(80))*1000,173.65,.01)
  near(fieldMR(-.5),.75)
  near(fieldMR(2),0)
  for(const h of [-1,-.5,0,.5,1])near(fieldMR(h),angular(360*Math.acos(h)/Math.PI))
})

const slugs=['blue-led','lithium-ion-voltage','giant-magnetoresistance']
for(const en of [false,true])test('第1章の本文、出典、図表、関連記事と順路 '+(en?'en':'ja'),()=>{
  const base=en?'/en/':'/'
  const url=id=>base+route(id)+'/'
  const page=id=>read('dist'+url(id)+'index.html')
  const nav=['nobel-introduction',...slugs,'semiconductor-heterostructures']
  const catalog=articles(en,JSON.parse(read('minerals.json')))
  assert.deepEqual(discoveries[0].topics.map(t=>t.article),slugs)
  assert.ok(page('bit-density').includes('href="'+url(slugs[2])+'"'))
  for(const [i,id] of slugs.entries()){
    const a=catalog[id],html=page(id)
    assert.ok(standalone.includes(id))
    assert.equal(url(id),base+'nobel/'+id+'/')
    assert.ok(page('nobel-materials').includes('href="'+url(id)+'"'))
    assert.ok(page('nobel-introduction').includes('href="'+url(id)+'"'))
    assert.ok(html.includes('rel="prev" href="'+url(nav[i])+'"'))
    assert.ok(html.includes('rel="next" href="'+url(nav[i+2])+'"'))
    assert.doesNotMatch(html,/src="\/interactive.mjs"|NaN|undefined|Infinity/)
    assert.ok(html.includes('https://features.bussei.jp'+url(id)))
    const body=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('')
    const plain=body.replace(/<math.*?<\/math>/gs,'').replace(/<[^>]+>|\s/g,'')
    assert.ok(plain.length>=(en?8000:5000),id+' '+plain.length)
    assert.ok((body.match(/<math /g)||[]).length>=8)
    assert.match(a.sources,/2026/)
    assert.match(a.sources,/nobelprize\.org\/prizes\//)
    assert.match(a.refs,/href="https:\/\//)
    const shown=[a.refs,...a.sections.flatMap(r=>[r[2],r[4]]),a.primary,...Object.values(a.panels)]
    for(const r of shown)assert.match(r,/href="https:\/\//)
    for(const [,url] of a.sources.matchAll(/href="([^"]+)"/g))assert.ok(shown.some(block=>block.includes(url)),url)
    assert.equal((html.match(/<figure\b/g)||[]).length,[7,8,8][i])
    for(const f of [a.primary,...Object.values(a.panels)])assert.match(f,/<figcaption>.*?class="refs"><a href="https:/s)
  }
})
