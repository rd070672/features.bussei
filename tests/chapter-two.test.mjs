import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {discoveries,route} from '../routes.mjs'
import {vt,junctionSi,boxLevel,apparent,decades,mobility,sheet,hallSamples} from '../semiconductor-heterostructures.mjs'
import {standardPair} from '../quantum-tunneling.mjs'
import {fluxQuant,spacingNM,limitMicroOhms,oddOhms,criterion,relativeR,susceptibility,profile,screening} from '../cuprate-superconductivity.mjs'

const read=f=>readFileSync(f,'utf8')
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,x+' ≠ '+y)

test('Siの内蔵電位、逆バイアスと空乏層、量子井戸の幅と準位',()=>{
  const [v,xp,xn,w]=junctionSi(0)
  near(v,.77384,.00001)
  near(w,325.974,.001)
  near(xp+xn,w)
  near(xn/xp,10)
  near(junctionSi(-1)[3]/w,Math.sqrt(1+1/v))
  near(vt*Math.LN10,.059526,.000001)
  near(decades(.06),1.008,.001)
  near(boxLevel(10),56.12,.02)
  near(boxLevel(5),boxLevel(10,2))
})

test('GaAs系移動度、GaN系シート抵抗と二層での低磁場ホール密度',()=>{
  assert.deepEqual(mobility,[[300,8030],[77,117000],[5,244000]])
  assert.deepEqual(sheet,[[1,170],[3,65],[5,45]])
  for(const [,room,cold] of hallSamples){
    for(const [n,mu,r] of [room,cold])near(1/(1.602176634e-19*n*1e13*mu),r,.5)
  }
  assert.ok(hallSamples[0][1][2]>hallSamples[1][1][2])
  assert.ok(hallSamples[0][2][2]<hallSamples[1][2][2])
  near(mobility[1][1]/mobility[0][1],14.57,.01)
  near(apparent(1,1,.2)/2,9/13)
  for(const r of [.1,.2,1,2])near(apparent(2,1,r),apparent(1,2,1/r))
  near(apparent(2,1,1),3)
})

test('量子標準の電流。ジョセフソン電圧と量子ホール抵抗の比を Ne f から独立に検算',()=>{
  for(const n of [128,512,1024]){
    const [mv,ua]=standardPair(n)
    near(mv,n*fluxQuant*70e9*1e3)
    near(ua,n*1.602176634e-19*70e9*1e6)
    near(mv/ua,12.9064,.00001)
    near(standardPair(n,35)[1],ua/2)
  }
  near(standardPair(1024)[1],11.48,.01)
})

test('四端子電圧の反転、検出限界、抵抗の定義点の逆算',()=>{
  near(oddOhms(110e-9,90e-9,.001)*1e6,10)
  near(limitMicroOhms(10,.1),100)
  near(limitMicroOhms(10,1),10)
  for(const width of [2,8]){
    for(const fraction of [.1,.5,.9])near(relativeR(criterion(fraction,width),width),fraction)
    near(criterion(.9,width)-criterion(.1,width),width)
    near(criterion(.5,width),30)
  }
})

test('反磁場補正、ロンドン方程式の境界と平均、三角格子の磁束量子',()=>{
  near(susceptibility(-1,1/3),-1.5)
  near(susceptibility(-1,.9),-10)
  near(profile(0,5),.013475,.00001)
  for(const x of [.2,1,5]){
    near(profile(-1,x),1)
    near(profile(1,x),1)
    near(profile(-.5,x),profile(.5,x))
    let mean=0
    for(let i=0;i<10000;i++)mean+=profile((i+.5)/10000,x)/10000
    near(screening(x),1-mean)
  }
  near(fluxQuant*1e15,2.06783,.00001)
  near(spacingNM(.1),154.52,.02)
  near(spacingNM(1),48.87,.02)
  for(const b of [.1,1,5,10])near(Math.sqrt(3)/2*spacingNM(b)**2*b,fluxQuant*1e18)
})

const ids=['semiconductor-heterostructures','nobel','cuprate-superconductivity']
for(const en of [false,true])test('第2章の本文、出典、図表と順路 '+(en?'en':'ja'),()=>{
  const url=id=>(en?'/en/':'/')+route(id)+'/'
  const page=id=>read('dist'+url(id)+'index.html')
  const catalog=articles(en,JSON.parse(read('minerals.json')))
  const nav=['giant-magnetoresistance',...ids]
  assert.deepEqual(discoveries[1].topics.map(t=>t.article),ids)
  for(const [i,id] of ids.entries()){
    const a=catalog[id],html=page(id)
    for(const from of ['nobel-materials','nobel-introduction'])assert.ok(page(from).includes('href="'+url(id)+'"'),from+' → '+id)
    assert.ok(html.includes('rel="prev" href="'+url(nav[i])+'"'))
    if(i<2)assert.ok(html.includes('rel="next" href="'+url(ids[i+1])+'"'))
    assert.doesNotMatch(html,/NaN|undefined|Infinity|Klausら|Klaus et al/)
    const body=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('')
    const plain=body.replace(/<math.*?<\/math>/gs,'').replace(/<[^>]+>|\s/g,'')
    assert.ok(plain.length>=(en?8000:5000),id+' '+plain.length)
    assert.equal((html.match(/<figure\b/g)||[]).length,[8,9,9][i])
    const equations=(body.match(/<math /g)||[]).length
    if(i===1)assert.equal(equations,15, "Keep the tunnelling derivation focused on phase escape")
    else assert.ok(equations>=9)
    assert.match(a.sources,/2026/)
    assert.match(a.sources,/nobelprize\.org/)
    assert.ok((a.sources.match(/href=/g)||[]).length>=[20,22,18][i])
    const shown=[a.refs,...a.sections.flatMap(r=>[r[2],r[4]]),a.primary??a.credit,...Object.values(a.panels)]
    for(const r of shown)assert.match(r,/href="https:\/\//)
    for(const [,url] of a.sources.matchAll(/href="([^"]+)"/g))assert.ok(shown.some(block=>block.includes(url)),url)
  }
  const tunnel=page('nobel')
  assert.match(tunnel,/Lang et al/)
  assert.match(tunnel,/s41467-025-56413-9/)
  assert.match(page(ids[2]),/s41586-026-11486-4/)
})
