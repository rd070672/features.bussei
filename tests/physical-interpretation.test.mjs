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
