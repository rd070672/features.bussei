import {route} from '../routes.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {metricAllowed,ratioKeys,cumulative,ratio,crossing} from '../models.mjs'
import {render,defaults} from '../views.mjs'
const read=f=>readFileSync(f,'utf8')
const [data,names,land]=['minerals','countries','land'].map(k=>JSON.parse(read(k+'.json')))
const figure=(id,values,en=false)=>render(id,{...defaults[id],...values},en,data,names,land)

test('地図と棒の分母、ゼロと未掲載の区別、選択できる系列',()=>{
  const copper=figure('atlas',{place:'CHN'},true)
  assert.match(copper,/data-code="CHN" class="level4"/)
  assert.match(copper,/China · 1,800,000 t · 7\.8%/)
  assert.match(copper,/data-rank="CHN".+width:7\.82/)
  assert.match(copper,/data-code="JPN" class="level1"/)
  assert.match(figure('atlas',{key:'Co',place:'JPN'},true),/Japan · Not listed separately/)
  assert.match(figure('atlas',{key:'Li'},true),/United States · Withheld/)
  for(const en of [true,false]){
    for(const c of Object.keys(land))assert.ok(names[c][+en]?.trim(),c)
    const lower=figure('atlas',{key:'REO',metric:1},en)
    assert.match(lower,/&gt;85,000,000 t REO/)
    assert.doesNotMatch(lower.split('<div class="ranking">')[1].split('<details>')[0],/<b>[^<]*%/)
  }
  for(const key of Object.keys(data)){
    assert.equal(metricAllowed(key,0),true)
    assert.equal(metricAllowed(key,1),!['Pt','Pd'].includes(key))
    assert.equal(metricAllowed(key,2),key==='Cu')
  }
})
test('埋蔵量の到達年、表示の丸め、100%線と棒の範囲',()=>{
  for(const key of ratioKeys(data))for(let i=0;i<=10;i++){
    const r=ratio(data,key),g=i/200,n=Math.ceil(crossing(r,g)-1e-9)
    const chart=figure('reserves',{key,growth:i/2},true).split('class="crossing"')[1]
    const progress=[...chart.matchAll(/<b>Year (\d+)<\/b>.*?<span>([^<]*)<\/span>/g)]
    assert.equal(progress.length,2)
    for(const [j,[,label,value]] of progress.entries()){
      assert.equal(+label,n-1+j)
      const fraction=cumulative(+label,g)/r
      assert.ok(fraction<1.15)
      if(Math.abs(fraction-1)>1e-9)assert.notEqual(value,'100.0%')
    }
  }
  assert.match(figure('reserves',{key:'V',growth:0}),/&gt;100%/)
})
test('主産物と原料の名称、正極組成、価格の比較年',()=>{
  assert.match(figure('byproducts',{key:'Al'}),/Al<small>アルミニウム<\/small>.*\n.*ボーキサイト/)
  assert.match(figure('batteries',{key:'LFP'}),/LiFePO<sub>4<\/sub>/)
  assert.match(figure('batteries',{key:'NMC811'}),/Ni<sub>0\.8<\/sub>Mn<sub>0\.1<\/sub>Co<sub>0\.1<\/sub>/)
  assert.match(figure('prices',{year:2025},true),/Year-on-year change \+24\.5%/)
  assert.doesNotMatch(figure('prices',{year:2021},true),/Year-on-year change/)
})
test('日英各記事の図の名前、スライダーのラベル、関連記事の言語',()=>{
  for(const id of Object.keys(defaults))for(const prefix of ['','en/']){
    const html=read('dist/'+prefix+route(id)+'/index.html')
    assert.match(html,/aria-labelledby="chart-title">\s*<h2 id="chart-title">/)
    assert.match(html,/<noscript>[^<]+<\/noscript>/)
    for(const [,name] of html.matchAll(/<input id="(\w+)" name="\w+" type="range"/g)){
      assert.ok(html.includes('<label for="'+name+'">'))
      assert.ok(html.includes('aria-valuetext='))
    }
    if(prefix)for(const [,url,text] of html.matchAll(/href="https:\/\/notes\.bussei\.jp(\/[^"]+)">([^<]+)<\/a>/g)){
      assert.equal(text.includes('(in Japanese)'),!url.startsWith('/en/'))
    }
  }
})
