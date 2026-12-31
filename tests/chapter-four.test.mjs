import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {discoveries,route} from '../routes.mjs'
import {chain,scattering,tau,twoTheta,traceOfRotation,magneticQC} from '../crystals-and-quasicrystals.mjs'
import {wavelength,transfer,decay,current,height,project,amorphous} from '../imaging-atoms.mjs'
import {wzDots,brus,attraction,kinetic,photon,yuCdSe,dotRates} from '../quantum-dot-colour.mjs'

const read=f=>readFileSync(f,'utf8')
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)

test('散乱角、五回回転と二種類の点列の回折強度',()=>{
  near(twoTheta(.15),60)
  near(twoTheta(.1),97.18076,.00001)
  near(traceOfRotation(5),tau)
  for(const n of [1,2,3,4,6])near(traceOfRotation(n),Math.round(traceOfRotation(n)))
  assert.equal(chain(14).slice(1).map((x,i)=>x-chain(14)[i]>1.2?'L':'S').join(''),'LSLLSLSLLSLLS')
  for(const n of [34,89]){
    const a=chain(n),b=chain(n,false)
    near(a.at(-1),b.at(-1))
    near(scattering(a,0),1)
    near(scattering(b,1/b[1]),1)
    near(scattering(b,1/b[1]+1/(n*b[1])),0)
    for(const u of [.02,.3,.52,1.2,1.895]){
      near(scattering(a,u),scattering(a,-u))
      near(scattering(b,u),(Math.sin(n*Math.PI*b[1]*u)/(n*Math.sin(Math.PI*b[1]*u)))**2)
    }
  }
  const peaks=[.72375,1.17125,1.895]
  for(const [i,u] of peaks.entries()){
    if(i)near(u/peaks[i-1],tau,.002)
    for(const du of [-.00125,.00125])assert.ok(scattering(chain(89),u)>scattering(chain(89),u+du))
  }
  for(const [,c] of magneticQC)near(c.split('/').map(Number).reduce((a,b)=>a+b)+14.5,100)
  assert.deepEqual(magneticQC.map(r=>r.slice(-2)),[[28.3,26.67],[16.5,13.18],[9.7,7.84]])
})

test('相対論的波長、像のコントラスト、投影、探針変位と電流の関係',()=>{
  near(wavelength(200),2.507934,.000001)
  near(transfer(5,10),.92,.005)
  near(transfer(5,16),-.00997,.00001)
  near(transfer(5,1000/(25*wavelength(200))),0)
  for(const f of [0,1,5,7.5])near(transfer(f,10),-transfer(f,-10))
  near(project(0,30,30),15)
  near(project(4,30,30)-project(4,30,-30),30)
  near(Math.hypot(...amorphous.slice(0,3).map(r=>r[1])),amorphous[3][1],.5)
  near(decay(4),10.246,.002)
  near(current(100),.129,.001)
  near(height(2),33.825,.01)
  for(const w of [3,4,5])for(const r of [1,2,3,4])near(current(height(r,w),w)*r,1)
})

test('ウルツ鉱型CdSeの表1、直径と半径、吸収と寿命の検算',()=>{
  assert.deepEqual(wzDots.map(([e,d,,m])=>[e,d,m]),[[2.27,3.1,3.4],[2.22,3.5,3.8],[2.09,4.2,5],[2.04,4.5,5.1]])
  assert.deepEqual(wzDots.map(([e])=>Math.round(photon(e))),[546,558,593,608])
  near(kinetic(4),.93204,.00001)
  near(attraction(4),.13642,.00001)
  near(kinetic(3),4*kinetic(6))
  near(attraction(3),2*attraction(6))
  near(brus(4),2.53562,.00001)
  near(brus(3.1)-2.27,.85,.005)
  near(yuCdSe(photon(2.04)),4.95,.005)
  near(yuCdSe(551)-yuCdSe(546),.10,.005)
  near(yuCdSe(613)-yuCdSe(608),.26,.005)
  for(const q of [.2,.8]){
    const [kr,kn]=dotRates(q,10)
    near(kr+kn,.1)
    near(kr/(kr+kn),q)
  }
})

const ids=["crystals-and-quasicrystals","imaging-atoms","quantum-dot-colour"]
test('序章と12本の日英の掲載、特集に準備中のリンクが残らない',()=>{
  const plan=discoveries.flatMap(x=>x.topics)
  assert.equal(plan.length,12)
  assert.equal(new Set(plan.map(x=>x.article)).size,12)
  for(const p of ['', 'en/']){
    const html=read('dist/'+p+'nobel/index.html')
    assert.doesNotMatch(html,/準備中|in preparation/i)
    assert.doesNotMatch(html,/prize-note|All 13 articles available|序章を含む全13本を公開中|受賞年のリンク/)
    assert.ok(html.includes(p?'From publication to the Nobel Prize':'論文発表からノーベル賞までの時間'))
    assert.ok(html.includes(p?'40 for quantum tunnelling':'量子トンネル効果は40年'))
    for(const id of ['nobel-introduction',...plan.map(x=>x.article)])assert.ok(html.includes('href="/'+p+route(id)+'/"'))
  }
})
for(const en of [false,true])test('第4章の公開順・日英記事・段落と図の出典・共有画像 '+(en?'en':'ja'),()=>{
  const url=id=>(en?'/en/':'/')+route(id)+'/'
  const page=id=>read('dist'+url(id)+'index.html')
  const catalog=articles(en,JSON.parse(read('minerals.json')))
  const nav=['mof-adsorption',...ids]
  assert.deepEqual(discoveries[3].topics.map(t=>t.article),ids)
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
    assert.equal((html.match(/<figure\b/g)||[]).length,[8,8,9][i])
    assert.ok((body.match(/<math /g)||[]).length>=[8,7,7][i])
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
