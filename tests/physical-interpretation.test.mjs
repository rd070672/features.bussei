// Numerical cross-checks for worked examples and the figure that motivates the STM comparison.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

function check(path,markers){
  for(const prefix of ['', 'en/']){
    const html=readFileSync('dist/'+prefix+path+'/index.html','utf8')
    for(const marker of markers)assert.ok(html.includes(marker),prefix+path+' — '+marker)
  }
}

test('粒径と密度の相殺、粉砕動力と尾鉱銅の増分',()=>{
  const speed=(rho,um)=>rho*9.81*(um*1e-6)**2/(18*1e-3)*1e3
  assert.equal(speed(6000,10),speed(1500,20))
  check('metals/rare-metal-scarcity',[speed(6000,10).toFixed(3)+' mm/s','2075-163X/7/10/194'])
  const work=10*15*(1/Math.sqrt(100)-1/Math.sqrt(200))
  check('metals/atlas',[work.toFixed(2)+' kWh',Math.round(work*100)+' kW'])
  const gain=2*0.6*0.75
  check('metals/copper-mine-output',[gain.toFixed(2)+' kg',(80+gain).toFixed(1)+'%','1.22%','98.78%','S2666821126001432'])
})

test('同じ金品位を与える膜厚と部品質量、水蒸気による還元の自由エネルギー差',()=>{
  const gold=19.32*0.5e-4*1000
  check('metals/urban-mine-grades',[gold.toFixed(3)+' mg',(gold/2).toFixed(3)+' mg',Math.round(gold/0.002)+' mg/kg',(147.51-32*0.4354).toFixed(1)+' g'])
  const ratio=(0.15/0.85)/(0.05/0.95)
  check('metals/hydrogen-steel-emissions',[ratio.toFixed(2),(8.314462618*Math.log(ratio)).toFixed(1)+' kJ','ISIJINT-2025-089','s11669-026-01262-2'])
})

test('同じ視野での電流設定と接触抵抗を含む板の温度差',()=>{
  check('nobel/introduction',['−0.8 V','2.0 nA','0.4 nA','/11/50/80134/','10.1016/j.susc.2014.10.016'])
  const drop=mm=>Math.round(1000*1e4*(mm*1e-3/100+2e-6))
  check('future/introduction',[drop(1)+' K',drop(0.1)+' K','2076-3417/16/9/4411'])
})

// Compare the independently calculated examples to both language editions.
test('凝固層の熱収支、ラックの銅と電池の放電量',()=>{
  check('metals/aluminium-electricity',[(10/8).toFixed(2),'ad778f'])
  const R=60*1050**2/((700**2+1400**2)/2)
  check('metals/data-centre-copper',[R+' µΩ',(60/R).toFixed(2),Math.round(100*((60-20)/(R-20)-1))+'%'])
  const slow=150*3.6,fast=135*3.3
  check('metals/battery-mineral-demand',[fast.toFixed(1)+' Wh',(slow/fast).toFixed(2)])
})

test('光子の回収率、側壁、電圧反転と吸着熱',()=>{
  const absorption=1-Math.sqrt(0.04)
  check('metals/tellurium-supply',[Math.round(100*0.48/absorption)+'%', '4πκ/λ'])
  check('nobel/blue-led',[((2*(5+20))/(4*10)).toFixed(2)])
  check('nobel/giant-magnetoresistance',[(102+98)/2+' µV',(102-98)/2+' µV'])
  const heat=ratio=>(8.314462618*Math.log(ratio)/(1/300-1/320)/1000).toFixed(1)
  check('nobel/mof-adsorption',[heat(2)+' kJ/mol',heat(1.8)+' kJ/mol'])
  check('nobel/semiconductor-heterostructures',['n₀','nᵢ','<msubsup><mi>n</mi><mn>0</mn><mn>2</mn>'])
})

test('試料数と待機電力を考慮した比較',()=>{
  check('future/fusion',[Math.round(100*0.8**4)+'%'])
  const power=128*0.1+8*0.9
  check('future/photonics',[power+' mW',(power/6).toFixed(2)+' pJ/bit',(128/60).toFixed(2)+' pJ/bit'])
})

test('油膜の換算と、同じ200例から求めた二つの判定条件',()=>{
  check('products/smudge',[Math.round(9e-6/0.9*1e7)+' nm'])
  const drops=[88,10,2], fingers=[3,12,85]
  for(const prefix of ['', 'en/']){
    const page=readFileSync('dist/'+prefix+'products/touch-panel/index.html','utf8')
    const figure=page.split('<figure>').at(-1).split('</figure>')[0]
    for(const [i,cutoff] of [30,50].entries()){
      const falseTouches=drops.slice(i+1).reduce((a,b)=>a+b)
      const missed=fingers.slice(0,i+1).reduce((a,b)=>a+b)
      assert.ok(figure.includes('>'+cutoff+'</th><td>'+falseTouches+'%</td><td>'+missed+'%</td>'))
    }
  }
})
