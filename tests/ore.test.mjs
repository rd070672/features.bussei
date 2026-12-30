import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {articles} from '../articles.mjs'
import {mill,copper,factors} from '../copper-mine-output.mjs'
const read=f=>readFileSync(f,'utf8'),plan=JSON.parse(read('mineral-plan.json')),data=JSON.parse(read('minerals.json'))
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} ≠ ${b}`)
test('マントス・ブランコスの年計と四半期、対数平均の寄与、粉砕と実収率の仮定',()=>{
  for(const i of [0,1]){
    const rows=mill.slice(2+i*4,6+i*4)
    for(const k of [1,4])assert.equal(rows.reduce((s,r)=>s+r[k],0),mill[i][k])
  }
  close(copper(mill[1]),54734.6943)
  assert.deepEqual(factors(mill[0],mill[1]).map(Math.round),[9940,6307,857])
  assert.deepEqual(factors(mill[7],mill[8]).map(Math.round),[-2092,1736,68])
  for(const a of mill)for(const b of mill)close(factors(a,b).reduce((s,v)=>s+v,0),copper(b)-copper(a))
  assert.equal(((1/Math.sqrt(250)-1/Math.sqrt(11000))/(1/Math.sqrt(250)-1/Math.sqrt(4000))).toFixed(2),'1.13')
  assert.equal((80.7*.93/.81).toFixed(1),'92.7')
})
for(const en of [false,true])test('公開済み順に序章と各論を結ぶ。本文とリンクの照合 '+(en?'en':'ja'),()=>{
  const path=en?'/en/metals/':'/metals/',html=id=>read('dist'+path+id+'/index.html')
  const index=read('dist'+path+'index.html').split('class="metal-chapters">')[1].split('id="library"')[0]
  const rows=plan.flatMap(c=>c.articles||[]),all=['atlas',...rows],stories=articles(en,data)
  assert.deepEqual([...index.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]),rows.map(id=>path+id+'/'))
  for(const [i,id] of all.entries()){
    const content=html(id).split('<main ')[1].split('</main>')[0]
    const refs=content.split('class="atlas-rail">')[1].split('</nav>')[0]
    assert.equal(refs.match(/aria-current="page"/g).length,1)
    for(const name of all)assert.equal(refs.includes('href="'+path+name+'/"'),name!==id)
    for(const [k,r] of [[i-1,'prev'],[i+1,'next']]){
      if(all[k])assert.ok(content.includes('rel="'+r+'" href="'+path+all[k]+'/"'))
      else assert.ok(!content.includes('rel="'+r+'"'))
    }
    const a=stories[id],txt=[a.lead,...a.sections.flatMap(r=>[r[1],r[3]])].join('').replace(/<math.*?<\/math>/g,'').replace(/<[^>]+>|\s/g,'')
    assert.ok(en?txt.length>=6200:txt.length>=4700&&txt.length<=5450,`${id} ${txt.length}`)
    assert.ok(read('editorial/materials-review.md').includes(txt.length.toLocaleString('en-US')))
    for(const row of a.sections)for(const k of [2,4])assert.match(row[k],/href="https:/)
    assert.doesNotMatch(content,/type="range"|undefined|NaN|Infinity|準備中|In preparation/)
    if(en)assert.doesNotMatch(content,/[ぁ-んァ-ヶ一-龥]/)
    assert.ok((content.match(/<math display="block" aria-label=/g)||[]).length>=2)
    assert.ok((content.match(/<figcaption>/g)||[]).length>=4)
    assert.match(content,/<figcaption>.*href="#ref-/)
    for(const [,anchor] of content.matchAll(/href="#([^"]+)"/g))assert.equal(content.split(' id="'+anchor+'"').length,2)
    for(const [,href] of content.matchAll(/href="(\/[^"]+)"/g)){
      const u=new URL(href,'https://features.bussei.jp')
      if(u.hash)assert.ok(read('dist'+u.pathname+'index.html').includes('id="'+u.hash.slice(1)+'"'),href)
    }
  }
})

import {abu,toTa} from '../rare-metal-scarcity.mjs'
test('Sn/Taの分母、酸化物と元素の質量、二段の分配と精鉱量を照合',()=>{
  assert.equal(data.Sn.rows.WLD[0]/data.Ta.rows.WLD[0],116)
  close(252*toTa,206.381153894)
  assert.deepEqual(abu.map(r=>(r[3]*r[4]*100).toFixed(2)),['81.18','80.47'])
  assert.deepEqual(abu.map((r,i)=>(r[0]*[.8118,.8047][i]*1000/r[2]).toFixed(3)),['3.289','3.233'])
  assert.equal((243.6/21.3).toFixed(1),'11.4')
})

import {recovered,absorber} from '../tellurium-supply.mjs'
test('テルルの回収上限と原単位、粒子から薄膜までの基準を区別',()=>{
  assert.deepEqual([.5,1.9,4].map(g=>recovered(1e5,g,100).toFixed(2)),['2.45','9.31','19.60'])
  close(recovered(100000,1.9,45),4.189375304)
  close(.8816*.992,.8745472)
  close(absorber(3,20),46.65180617)
  close(absorber(2,20)/absorber(3,20),2/3)
  assert.equal(Math.round(1000*recovered(1e5,1.9,45)/absorber(3,20)),90)
  assert.equal(Math.round(100*(1-Math.exp(-3))),95)
})

import {aus,editions,cutOff,diffusionTime,fits,cumulative,horizon} from '../metal-reserve-life.mjs'
test('豪州の集計範囲と銅の版別の可採年数、内部限界品位、拡散律速、年産比、固定在庫モデル',()=>{
  const {mines,all,measuredIndicated,inferred,output}=aus
  assert.deepEqual([mines,measuredIndicated,measuredIndicated+inferred,all].map(v=>Math.round(v/output)),[26,113,149,34])
  const versions=editions(data.Cu.rows.WLD),[,p,r]=versions[2]
  assert.deepEqual(versions.map(([,p,r])=>(r/p).toFixed(1)),['45.5','42.6','42.6'])
  close(cutOff(.8514),.03048166)
  assert.deepEqual([.8514,.8,.75].map(e=>cutOff(e).toFixed(4)),['0.0305','0.0324','0.0346'])
  close(diffusionTime(.8)/diffusionTime(.4),5.67858517)
  assert.deepEqual(fits.map(([,b])=>(2**b).toFixed(2)),['1.70','1.49','1.84'])
  assert.equal((2**(1-fits[0][1])).toFixed(2),'1.18')
  assert.deepEqual([0,.01,.02].map(g=>horizon(p,r,g).toFixed(1)),['42.6','35.7','31.1'])
  for(const g of [0,1e-10,.01,.02]){
    const n=horizon(p,r,g)
    close(cumulative(p,g,n),r)
    let total=0,years=0
    while(total<r)total+=p*(1+g)**years++
    assert.equal(years,Math.ceil(n))
    close(cumulative(p,g,years),total)
  }
})

import {mines,previous,netCu,equalReturn,baseGrade,baseRecovery,feedValue,prices} from '../copper-cost-price.mjs'
test('第2章 鉱山別原価の再計算、製錬条件と二つの銅価での等価曲線',()=>{
  assert.deepEqual(mines.map(([,q,c,a])=>[c/q,a/q].map(x=>x.toFixed(2))),[['2.16','4.05'],['2.35','3.22'],['3.72','5.22'],['1.32','1.93']])
  assert.equal((previous[1]/previous[0]).toFixed(2),'3.01')
  assert.equal((previous[1]/mines[0][1]).toFixed(2),'2.17')
  close(mines.reduce((s,m)=>s+m[1],0),481.368)
  assert.equal([10.5,19,10.2,9].reduce((x,y)=>x+y),48.7)
  const pay=prices.map(p=>[feedValue(baseGrade,baseRecovery,p),feedValue(.25,.85,p)])
  assert.deepEqual(pay.map(r=>r.map(x=>x.toFixed(2))),[['30.55','30.73'],['48.60','48.40']])
  assert.deepEqual(pay.map(([x,y])=>(y-x).toFixed(2)),['0.17','-0.21'])
  assert.deepEqual(prices.map(p=>(100*equalReturn(.25,p)).toFixed(2)),['84.52','85.36'])
  for(const p of prices)for(let c=200;c<=300;c++){
    const g=c/1000,r=equalReturn(g,p)
    assert.ok(r>.82&&r<.89)
    close(feedValue(g,r,p),feedValue(baseGrade,baseRecovery,p))
    const mass=.0065*r/g
    close((p-.10)*Math.min(.965*g,g-.01)*mass*1000/.45359237-100*mass-40*mass/.91,feedValue(g,r,p))
  }
  assert.throws(()=>netCu(.15,3),RangeError)
})

import {pgm,metalUSD,ratios,shells,solution} from '../three-way-catalyst.mjs'
test('第2章 貴金属費の上限、温度感度、劣化後の浄化温度と劣化前の貯蔵量を区別',()=>{
  assert.deepEqual([.5,.2].map(g=>metalUSD('Rh',g,1).toFixed(2)),['93.24','37.30'])
  close(metalUSD('Rh',.2,0)/metalUSD('Rh',.5,0),.4)
  assert.equal((pgm.Pd[1]/pgm.Pt[1]).toFixed(2),'0.92')
  assert.ok(pgm.Pd[0]>pgm.Pt[0]&&pgm.Pd[1]<pgm.Pt[1])
  for(const e of [150,78,104]){
    close(ratios(e,200),1)
    for(const d of [180,220])close(ratios(e,d),Math.exp(-e*1000/8.314/(273.15+d))/Math.exp(-e*1000/8.314/473.15))
  }
  assert.deepEqual([150,78,104].map(e=>ratios(e,220).toFixed(2)),['4.69','2.23','2.92'])
  assert.deepEqual(shells.map(s=>s[0]),[0,.1,.2,.3,.5])
  assert.deepEqual(solution.slice(1).map((v,i)=>v-shells[1][i+1]),[13,25,19])
  for(let i=1;i<=3;i++)assert.equal(Math.min(...shells.map(row=>row[i])),shells[1][i])
  for(let i=4;i<=5;i++)assert.equal(Math.max(...shells.map(row=>row[i])),shells[1][i])
  assert.equal((shells[1][3]-shells[1][1])/2,18.5)
  close(3600/142500,.0252631579)
})

import {origins,concentration,relativeSD,retained} from '../japan-metal-supply.mjs'
test('電気銅の収支と精鉱の輸入集中度、相関仮定、権益、二鉱物の分配',()=>{
  assert.equal(1273+231+63,1567)
  assert.equal(530+288+24,842)
  assert.equal(1567+5-741,831)
  assert.equal((29400/831).toFixed(1),'35.4')
  const a=origins.map(concentration)
  assert.deepEqual(a.map(x=>x.sum),[1172,1230])
  assert.deepEqual(a.map(x=>(1/x.high).toFixed(2)),['5.12','3.95'])
  assert.ok(a[0].high<a[1].low)
  assert.deepEqual([0,.5,1].map(r=>(100*relativeSD(a[1].high,r)).toFixed(1)),['50.3','79.1','100.0'])
  close(.4*306300,122520)
  close(.4*715000,286000)
  close(retained(.1),.706)
  close(retained(.3),.578)
})

import {barMetal,equalResistanceArea,allowance,crossover,measured,watts} from '../copper-aluminium-joints.mjs'
test('母線の抵抗・質量・価格と両端の許容増分、タブ溶接試験の電力',()=>{
  const cu=barMetal('Cu',100),eq=barMetal('Al',equalResistanceArea),al=barMetal('Al',200)
  close(cu.resistance,50.4)
  close(eq.resistance,cu.resistance)
  close(al.resistance,42.3)
  close(eq.kg,.135964285714)
  close(al.kg,.162)
  close(cu.usd-al.usd,2.2473696)
  close(allowance(300),8.1)
  close(6-allowance(100),3.3)
  close(6-allowance(300),-2.1)
  assert.equal(crossover(6,100),null)
  assert.equal(crossover(6,equalResistanceArea),null)
  for(const r of [3,6,12])close(allowance(crossover(r)),r)
  assert.equal(Math.round(crossover(6)),222)
  assert.deepEqual(measured.slice(1,3).map(r=>watts(r[2],200).toFixed(2)),['3.02','3.73'])
  assert.deepEqual(measured.slice(1,3).map(r=>watts(r[1],150).toFixed(2)),['1.54','1.90'])
})

import {impact31,chileGrid,fuelCO2,mill31,oreRatio,gridChange,pathways} from '../copper-emission-sources.mjs'
test('精鉱の質量基準、燃料の酸化、電力排出係数、選鉱の境界条件、シナリオを検算',()=>{
  const [wet,metal,cathode]=impact31[0]
  close(metal-cathode,19.70)
  assert.equal((metal/wet).toFixed(2),(1/.2406).toFixed(2))
  close(fuelCO2(20.2,.99),73.326)
  assert.equal(Math.round(102307/3.6*chileGrid[6]),5732)
  assert.deepEqual(oreRatio.map(v=>v.toFixed(1)),['124.7','162.9'])
  assert.ok(mill31.every(([feed,cu,g])=>cu<feed*g/100))
  assert.deepEqual([1,1.2,1.3].map(q=>(100+gridChange(q)).toFixed(1)),['83.3','100.0','108.3'])
  assert.deepEqual(pathways.slice(1).map(row=>Math.round(100*(1-row[0]/pathways[0][0]))),[39,37])
})

import {detour,phone,partitionAu,sizeShares,assay,recoveryCases,netAu,mrn,japanOutput} from '../urban-mine-grades.mjs'
test('携帯本体の金品位・分配・二産物収支と、基板から回収した金の実収率・純度を検算',()=>{
  close(detour.oreMt*detour.grade*detour.recovery,21.570606)
  assert.equal(Math.round(phone.grade/detour.grade),172)
  close(phone.body+phone.battery+phone.cover,1)
  close(phone.body*phone.grade,99.71676)
  close(phone.battery*phone.cellGrade,11.15348)
  close(sizeShares.reduce((a,b)=>a+b),99.8)
  close(sizeShares.at(-1)/100,phone.fine)
  const {grade:f,fineGrade:c,fine:w}=phone
  const {inFines,share,otherGrade:t,enrichment}=partitionAu(phone)
  close(inFines,13.9328)
  close(t,137.9929752066)
  close(enrichment,2.951664294)
  close(share,.0944532574)
  close(w*c+(1-w)*t,f)
  close(c*(f-t)/(f*(c-t)),share)
  close(Math.SQRT2*t/Math.abs(f-t),20.505519455)
  assert.equal(Math.round(1000/inFines),72)
  assert.equal((assay.recovered/assay.initial*100).toFixed(1),'96.1')
  assert.equal((assay.recovered/assay.product*100).toFixed(1),'89.3')
  assert.ok(assay.recovered+assay.silver<assay.product)
  assert.deepEqual(recoveryCases.map(s=>(100*netAu(s)).toFixed(2)),['19.22','19.80','30.75'])
  assert.deepEqual(mrn.map(([,n,m])=>(1000*m/n).toFixed(1)),['118.2','103.2'])
  close(japanOutput,2.9966612)
})

import {scrap33,copper33,dilution33,length33,D33} from '../copper-in-steel-scrap.mjs'
test('鉄スクラップの出口質量、銅の持込み、希釈、粒界拡散を原報と照合',()=>{
 const {keep,miss,eject,hit,iron,other}=scrap33
 close(keep+eject,490.92)
 close(hit+iron+other,eject)
 assert.equal((100*(1-miss/keep)).toFixed(3),'99.907')
 assert.equal(copper33(.25,.001).toFixed(3),'0.123')
 assert.deepEqual([0,.02,.05,.08].map(x=>+dilution33(.30,.1,x).toFixed(1)),[2,2.5,4,10])
 assert.deepEqual(D33.slice(0,2).map(d=>length33(d,60).toFixed(2)),['0.12','10.51'])
 assert.equal((D33[2]/D33[1]).toFixed(1),'6.5')
 assert.equal(Math.round(8.314*1873*Math.log(100)/1000),72)
})

import {iron34,hydrogen34,oxygen34,electric34,inputs34,grid34,target34,pellet34} from '../hydrogen-steel-emissions.mjs'
test('水素還元の理論収支・水蒸気の時間比・電力と排出の境界条件',()=>{
 close(iron34,111.69)
 close(oxygen34+hydrogen34,483.88396454)
 assert.equal(hydrogen34.toFixed(1),'54.1')
 close(electric34[0],1356.2)
 close(inputs34[1][1],2.7218)
 close(pellet34[0][1]/pellet34[0][0],3.6)
 close(58.3-5.3-50.2,2.8)
 assert.ok(Math.abs(inputs34[1][1]/3.6*91.42+76.20-145.19)<.2)
 assert.ok(Math.abs(grid34(29.5)-203.6)<1)
 assert.deepEqual([2200,1100,220].map(x=>target34(x).toFixed(1)),['547.5','262.2','33.9'])
 for(const x of [220,1100,2200])close(grid34(target34(x)),x)
})

import {cuCharge,energy41,output41,pooled41,gradient41,plants41} from '../copper-electrowinning.mjs'
test('ラ・カリダの直列電圧、銅の電気量と日産、電流効率の合算を検算',()=>{
 close(94*2.13,200.22)
 close(cuCharge,843.53007725)
 assert.equal(output41(35000,.90).toFixed(2),'84.25')
 assert.equal(Math.round(energy41(2,.9)),1875)
 close(energy41(2,.9),energy41(1.90,.855))
 assert.equal(Math.round(gradient41*1000),31)
 close(64.26*1000/15/24,178.5)
 close(plants41.reduce((s,p)=>s+p[1],0),87555)
 close(pooled41,.643071534)
 assert.equal((1855.1*.916/cuCharge).toFixed(2),'2.01')
})

import {alCharge,alDay,mass42,heat42,power42} from '../aluminium-electricity.mjs'
test('アルミニウムの物質収支、電解量、電力原単位と原報の表3を照合',()=>{
 close(mass42[0]+mass42[1],mass42[2]+mass42[3])
 close(alCharge,2979.9289687)
 close(alCharge/cuCharge,3.53268846)
 assert.equal(Math.round(alDay(600000,.94)),4542)
 assert.equal(Math.round(power42(3.88,.94)),12300)
 assert.equal(Math.round(power42(.05,.94)),159)
 assert.equal(heat42(256,128).toFixed(2),'4.13')
 assert.equal(heat42(215,112).toFixed(2),'4.03')
})

import {mol43,capacity43,inventory43,activeLi43,lifetime43,mass43} from '../battery-mineral-demand.mjs'
test('正極の比容量、ICCTの丸めた係数と寿命換算を別に検算',()=>{
 close(mol43[0],97.2795)
 close(mol43[1],157.755)
 close(capacity43(mol43[0]),275.5100627)
 close(capacity43(mol43[1]),169.8930693)
 close(activeLi43[0],99.0844822)
 close(activeLi43[1],83.3186865)
 assert.equal(mass43(inventory43[0][1],60),mass43(inventory43[0][2],75))
 assert.equal(mass43(.1,60,100000),mass43(.08,60,125000))
 assert.equal((21.6*(3*1.008+30.974+4*15.999)/30.974).toFixed(1),'68.3')
 close(lifetime43(.08,1000,.9),.088888889)
})

import {current44,area44,kg44,rho44,loop44,split44,loss44} from '../data-centre-copper.mjs'
test('MGXの片道抵抗と往復インダクタンス、分岐・温度・電流変動を検算',()=>{
 close(current44(75.6,54),1400)
 close(current44(1000,800),1250)
 close(loop44(20)*1e6,60)
 close(1400*loop44(20),.084)
 close(area44*1e6,520.91743247)
 close(kg44,8.243101635)
 for (const [i,w] of [117.6,55.125,29.4].entries())close(loss44(split44[i]),w)
 close(loss44(split44[0],65),135.730456529)
 close(rho44(65)/rho44(25),135.730456529/117.6)
 close((700**2+1400**2)*loop44(20)/2,73.5)
 close(8.3e-9*20*700/100e-6,1.162)
})
