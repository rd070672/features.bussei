import {route,standalone,numberStories} from '../routes.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {ratioKeys,ratio,crossing,cumulative,composition,companionKg,formulas,metals,chartData} from '../models.mjs'
import {atlas,defaults} from '../views.mjs'
const read=f=>readFileSync(f,'utf8')
const [data,names,land,plan]=['minerals','countries','land','plan'].map(f=>JSON.parse(read(f+'.json')))
test('原表、脚注、換算、欠測の区別',()=>{
  assert.deepEqual(data.Cu.rows.WLD,[23000000,980000000,29000000])
  assert.deepEqual(data.Cu.rows.CHN,[1800000,41000000,14000000])
  assert.deepEqual(data.Co.rows.COD,[230000,6000000])
  assert.equal(data.Li.rows.USA[0],'W')
  assert.equal(data.Li.rows.WLD[0],290000)
  assert.deepEqual(data.Pt.rows.USA,[1.8,null])
  assert.deepEqual(data.Pd.rows.WLD,[190,null])
  assert.equal(data.REO.rows.IND[1],'NA')
  assert.deepEqual(data.REO.rows.MYS,[110,710000])
  assert.equal(data.REO.rows.WLD[1],'>85000000')
  assert.equal(data.Ta.rows.AUS[1],120000)
  assert.equal(data.Cu.rows.JPN[0],0)
  assert.equal(chartData(data).length,15)
  assert.deepEqual(Object.fromEntries(chartData(data).map(([k,v])=>[k,v.ppm])),
    {Li:20,V:120,Mn:950,Co:25,Ni:84,Cu:60,Zn:70,Nb:20,Mo:1.2,Pd:0.015,Ag:0.075,Sn:2.3,Ta:2,Pt:0.005,Au:0.004})
  assert.equal(data.Sn.ppm,2.3)
  assert.equal(data.Ta.ppm,2)
  assert.equal(data.Sn.rows.WLD[0]/data.Ta.rows.WLD[0],116)
})
test('地図の全系列で国名と図形が一致し、下限をシェアにしない',()=>{
  assert.equal(metals.length,16)
  for(const key of metals){
    const {rows}=data[key]
    for(const c of Object.keys(rows)){
      assert.equal(names[c].length,2)
      if(!['WLD','OTH'].includes(c))assert.ok(land[c],c)
    }
    rows.WLD.forEach((v,metric)=>{
      if(v===null)return
      const html=atlas(data,names,land,{key,metric},false)
      assert.doesNotMatch(html,/NaN|undefined|Infinity/)
      if(typeof v!=='number')assert.doesNotMatch(html.split('<tbody>')[1],/\d%/)
    })
  }
})
test('静的比と累積量、閾値の前後',()=>{
  assert.equal(ratioKeys(data).length,8)
  for(const k of ['Li','Pt','Pd','Ta','Sn','Ni','Nb','REO'])assert.throws(()=>ratio(data,k))
  assert.equal(ratio(data,'Cu').toFixed(1),'42.6')
  assert.equal(Math.ceil(crossing(980/23,.02)),32)
  for(const key of ratioKeys(data))for(let i=0;i<=10;i++){
    const r=ratio(data,key),g=i/200,n=Math.ceil(crossing(r,g)-1e-9)
    assert.ok(cumulative(n-1,g)<r && cumulative(n,g)>=r-1e-9)
  }
})
test('回収量と正極の質量収支',()=>{
  assert.equal(companionKg(1000,10,60),6)
  assert.equal(companionKg(1000,10,0),0)
  for(const id of Object.keys(formulas)){
    const sum=Object.values(composition(id,100).parts).reduce((a,b)=>a+b,0)
    assert.ok(Math.abs(sum-100)<1e-10)
  }
  assert.equal(composition('NMC111',100).parts.Co.toFixed(2),'20.37')
  assert.equal(composition('NMC811',100).parts.Co.toFixed(2),'6.06')
  assert.equal(composition('NMC811',100).parts.Ni.toFixed(2),'48.27')
  assert.equal(composition('LFP',100).parts.Co,undefined)
})
test('公開済みのみ日英の記事、出典、言語切替、サイトマップを生成',()=>{
  const ids=[...plan.flatMap(g=>g.topics).map(a=>a[2]).filter(id=>!numberStories.includes(id)),'atlas','nobel']
  assert.deepEqual(ids,Object.keys(defaults).sort((a,b)=>ids.indexOf(a)-ids.indexOf(b)))
  const sitemap=read('dist/sitemap.xml')
  const all=new Set(['products-introduction',...JSON.parse(read('preview-plan.json'))[0].chapters.flatMap(ch=>ch.articles??[ch.article]),...standalone,'future-introduction','future-fusion','future-tandem','future-electrolysis','future-solid-cell','future-pipeline','future-cable','future-cooling','future-quantum','future-photonics','future-orion','future-moon','future-venus','nobel-introduction',...ids,...numberStories,...JSON.parse(read('mineral-plan.json')).flatMap(g=>g.articles||[]),...JSON.parse(read('copper-archive.json')).map(c=>c.slug)])
  assert.equal(sitemap.match(/<loc>/g).length,2*(8+all.size))
  for(const id of all)for(const en of [true,false]){
    const url=(en?'/en/':'/')+route(id)+'/'
    const html=read('dist'+url+'index.html')
    assert.ok(html.includes('id="locale" href="'+(en?'/':'/en/')+route(id)+'/"'))
    assert.ok(sitemap.includes('https://features.bussei.jp'+url+'</loc>'))
    assert.match(html,/<figcaption>.*href="#ref-/)
    assert.doesNotMatch(html,/undefined|NaN|`|準備中|In preparation/)
    if(en)assert.doesNotMatch(html.split('<article>')[1].split('</article>')[0],/[ぁ-んァ-ヶ一-龥]/)
  }
})
