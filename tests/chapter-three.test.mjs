import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {discoveries,route} from '../routes.mjs'
import {carbonNet,faceCounts,flightRatio,isotope,sheetN,fermiMeV,hallKOhm,landauMeV} from '../carbon-cages-and-sheets.mjs'
import {polymerBand,polymerData,powerFactor,edgeSheet,ohmsSquare} from '../conducting-polymers.mjs'
import {methane,tanks,delivered,bestB,langmuir,pressureFactor,gasCorrection,betUptake} from '../mof-adsorption.mjs'

const read=f=>readFileSync(f,'utf8')
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)

test('C60の投影図を構成する頂点と辺、面の数、飛行時間と同位体分布',()=>{
  const {sites,edges}=carbonNet()
  assert.equal(sites.length,60)
  assert.equal(edges.length,90)
  sites.forEach((_,i)=>assert.equal(edges.filter(pair=>pair.includes(i)).length,3))
  for(const n of [60,70,72,84]){
    const [v,e,p,h]=faceCounts(n)
    assert.equal(v-e+p+h,2)
    assert.equal(2*e,5*p+6*h)
    assert.equal(3*v,2*e)
    near(Array.from({length:n+1},(_,k)=>isotope(n,k)).reduce((a,b)=>a+b),1)
  }
  near(flightRatio(70),1.08012,.00001)
  near(flightRatio(120,2),1)
  near(isotope(60,0),.5244,.001)
  near(isotope(60,1),.340,.002)
})

test('単層グラフェンのゲート、フェルミ準位、ランダウ準位と量子ホール抵抗',()=>{
  near(sheetN(1)/1e10,7.18,.01)
  near(sheetN(1,150),2*sheetN(1))
  near(fermiMeV(sheetN(10)),99,.2)
  near(fermiMeV(sheetN(-40)),-2*fermiMeV(sheetN(10)))
  near(landauMeV(0,1),0)
  near(landauMeV(1,.002),1.62,.01)
  near(landauMeV(-1,4),-2*landauMeV(1,1))
  near(hallKOhm(2),12.9064,.00001)
  near(hallKOhm(10),hallKOhm(2)/5)
})

test('SSH模型の端点、膜厚換算、ファン・デル・パウ方程式と熱電出力因子',()=>{
  for(const b of [1,.8,.6]){
    const a=2-b
    near(polymerBand(0,a,b),a+b)
    near(polymerBand(-1,a,b),a-b)
    near(polymerBand(.4,a,b),polymerBand(-.4,b,a))
  }
  near(edgeSheet(10,10),10*Math.PI/Math.LN2)
  const rs=edgeSheet(5,15)
  near(Math.exp(-5*Math.PI/rs)+Math.exp(-15*Math.PI/rs),1)
  assert.ok(rs<edgeSheet(10,10))
  assert.deepEqual(polymerData.map(row=>row[1]),[.000437,2.2,46.67,13.7])
  const [,s,alpha]=polymerData[2]
  near(s/polymerData[1][1],21.21,.01)
  near(ohmsSquare(s,12),17.856,.01)
  near(powerFactor(s,alpha),126.90511,.00001)
  near(100*(127.4-powerFactor(s,alpha))/127.4,.39,.01)
})

test('BETの直線化、過剰量、親和性の極大と圧力比、実験の体積基準',()=>{
  for(const x of [.02,.05,.1,.15,.2])near(x/(betUptake(x,40)*(1-x)),(1+39*x)/40)
  near(gasCorrection(2.5,.5),1.25)
  for(const hi of [35,65,100]){
    const b=bestB(hi)
    near(langmuir(Math.sqrt(hi*5),b),.5)
    near(delivered(b,hi),(Math.sqrt(hi)-Math.sqrt(5))/(Math.sqrt(hi)+Math.sqrt(5)))
    for(const ratio of [.01,.99,1.01,10])assert.ok(delivered(b*ratio,hi)<delivered(b,hi))
  }
  near(pressureFactor(303),1)
  near(pressureFactor(313),1.934,.001)
  assert.deepEqual(methane.map(v=>v[1]),[190,225,227])
  assert.deepEqual(tanks,[['Zn(dpt)',219,133],['HKUST-1',139,49]])
})

const ids=['carbon-cages-and-sheets','conducting-polymers','mof-adsorption']
for(const en of [false,true])test('第3章の公開順・日英記事・段落と図の出典・共有画像 '+(en?'en':'ja'),()=>{
  const url=id=>(en?'/en/':'/')+route(id)+'/'
  const page=id=>read('dist'+url(id)+'index.html')
  const catalog=articles(en,JSON.parse(read('minerals.json')))
  const nav=['cuprate-superconductivity',...ids]
  assert.deepEqual(discoveries[2].topics.map(t=>t.article),ids)
  for(const [i,id] of ids.entries()){
    const a=catalog[id],html=page(id)
    for(const from of ['nobel-materials','nobel-introduction'])assert.ok(page(from).includes('href="'+url(id)+'"'),from+' → '+id)
    assert.ok(page(nav[i]).includes('rel="next" href="'+url(id)+'"'))
    assert.ok(html.includes('rel="prev" href="'+url(nav[i])+'"'))
    assert.match(html,new RegExp('https://features.bussei.jp'+url(id)))
    assert.ok(existsSync('dist/cards/'+id+'-'+(en?'en':'ja')+'.png'))
    assert.doesNotMatch(html,/NaN|undefined|Infinity|�|\u00a7|\u00a4/)
    const body=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('')
    const plain=body.replace(/<math.*?<\/math>/gs,'').replace(/<[^>]+>|\s/g,'')
    assert.ok(plain.length>=(en?8000:5000),id+' '+plain.length)
    assert.equal((html.match(/<figure\b/g)||[]).length,[8,9,9][i])
    assert.ok((body.match(/<math /g)||[]).length>=[7,8,7][i])
    assert.match(a.sources,/2026/)
    assert.match(a.sources,/nobelprize\.org/)
    const shown=[a.refs,...a.sections.flatMap(r=>[r[2],r[4]]),a.primary,...Object.values(a.panels)]
    for(const r of shown)assert.match(r,/href="https:\/\//)
    for(const [,href] of a.sources.matchAll(/href="([^"]+)"/g))assert.ok(shown.some(block=>block.includes(href)),href)
    for(const [,href] of html.matchAll(/href="(\/(?!\/)[^?#"]*)\/(?=["#?])/g)){
      if(href.includes('.'))continue
      assert.ok(existsSync('dist'+href+'/index.html'),id+' → '+href)
    }
  }
})
