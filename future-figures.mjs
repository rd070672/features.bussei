import {formula,fraction,digits,modes} from './chapter-figures.mjs'
import {forceN,signalMW} from './future-calc.mjs'

export const loads=[10,20,3000/100]
const span=(n,html)=>`<span class="fig-no">FIG. 0${n}</span>${html}`
const plate=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const down=(x,y,h,color='#ec8144')=>`<path d="M${x} ${y}v${h}m-5 -6 5 6 5 -6" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`
const svg=body=>`<svg viewBox="0 0 280 144" aria-hidden="true">${body}</svg>`
const cooling=[
  svg(repeat(5,i=>plate(13+i*51,38,49,88,'#526884')+plate(13+i*51,38,49,7,'#f7bc72')+down(37+i*51,8,23))+
   plate(3,73,274,32,'#d08759')+plate(3,79,274,20,'#56cfef')+repeat(4,i=>`<path d="M${17+i*65} 89h38l-6 -5m6 5-6 5" stroke="#104564" stroke-width="2.5" fill="none"/>`)),
  svg(plate(18,11,244,115,'#4a6883')+plate(18,119,244,8,'#ff9b5a')+plate(7,24,266,22,'#56cfef')+
  repeat(5,i=>plate(33+i*48,42,20,52,'#56cfef')+plate(23+i*48,84,40,24,'#56cfef')+down(43+i*48,48,49,'#154b6e')+
  `<path d="M${28+i*48} 109l4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5" stroke="#4a6883" stroke-width="3" fill="none"/>`))
]
function shield(vent){
  return svg(plate(8,110,264,23,'#6e829f')+plate(8,63,264,47,'#bb784a')+plate(8,32,264,32,'#394454')+
    repeat(6,i=>down(24+i*46,4,20))+
    repeat(vent?13:35,i=>`<circle cx="${20+i*41%240}" cy="${70+i*13%33}" r="${2+i%3}" fill="#ffe6ac"/>`)+
    (vent?repeat(3,i=>`<path d="M${44+i*90} 81q-12 -10 0 -22t0 -24v-22m-6 7 6 -7 6 7" stroke="#fff4b6" stroke-width="3" fill="none"/>`):
     `<path d="M74 66l23 -12 -8 -14 30 -9 13 -9 40 1 10 9 26 16 -16 13 14 6" fill="#0c233c" stroke="#ffc37b" stroke-width="2"/><path d="M110 18l28 -10 34 5 10 8 -55 -3" fill="#758697"/>`))
}
function platePair(a,b){
  return `<div class="cutaways">${[a,b].map(([drawing,label])=>`<div>${drawing}<b>${label}</b></div>`).join('')}</div>`
}
export function figures(L,refs,chapters,t,index){
  const fig=(n,title,body,note,keys)=>`<figure class="probe-plot" id="plot-${n}"><h3>${span(n,title)}</h3>${body}<figcaption>${note} <span class="refs">${refs(keys)}</span></figcaption></figure>`
  const labels=[L('ITER・5,000回','ITER · 5,000 cycles'),L('ITER・1,000回','ITER · 1,000 cycles'),L('水冷試験チップ・上限','Test chip · maximum')]
  const flux=fig(1,L('表面を毎秒通る熱を面積で比べる','Heat flow per unit area'),
    platePair([cooling[0],L('タングステンから冷却管へ','Tungsten to cooling tube')],[cooling[1],L('シリコンの裏から水を噴射','Water jets behind the silicon')])+
    modes('flux',L('熱流束の単位','Heat flux units'),['MW/m²','W/cm²'].map((unit,j)=>[unit,loads.map((q,i)=>`<div class="pulse-bar"><span>${labels[i]}</span><b${j?'':' data-flux="'+q+'"'}>${digits(q*(j?100:1))} ${unit}</b><div><i style="width:${100*q/30}%"></i></div></div>`).join('')])),
    L('断面は模式図。橙色は加熱側、水色は冷却水。1 MW/m²＝100 W/cm²。棒は受熱部直線部への負荷と試験チップの除熱量を面積あたりで示します。試験時間と面積は異なります。','Schematic sections. Orange marks the heated side, blue the water. 1 MW/m² = 100 W/cm². The bars show applied loads on the straight section and heat removed on the chip per unit area. Test areas and durations differ.'),'fusion cooling')
  const thermal=`<div class="probe-eq">${formula('q = Q dot / A, ΔT = q R double prime',`<mi>q</mi><mo>=</mo>${fraction('<mover><mi>Q</mi><mo>˙</mo></mover>','<mi>A</mi>')}<mspace width="2em"/><mi>ΔT</mi><mo>=</mo><mi>q</mi><msup><mi>R</mi><mo>″</mo></msup>`)}
    <p>${L('単位時間に移動する熱量 Q̇（W）を面積 A（m²）で割ると、熱流束 q が得られます。熱が一方向に定常的に流れる近似では、表面と冷却水の温度差 ΔT は、熱流束と面積基準の熱抵抗 R″（m² K/W）の積です。','Divide the heat transfer rate Q̇ (W) by area A (m²) for heat flux q. For steady one-dimensional flow, the surface-to-coolant temperature rise ΔT equals the heat flux times the area-specific thermal resistance R″ (m² K/W).')}</p></div>`
  const contact=formula('ΔT = q (L/k + R″c)',
    '<mi>Δ</mi><mi>T</mi><mo>=</mo><mi>q</mi><mo>(</mo>'+fraction('<mi>L</mi>','<mi>k</mi>')+
    '<mo>+</mo><msubsup><mi>R</mi><mi>c</mi><mo>″</mo></msubsup><mo>)</mo>')
  const press=fig(2,L('一辺を変えると、押さえる力は？','Change the side length and find the force'),
    `<div class="press-demo">
      <div class="press-grid" aria-hidden="true"><i></i></div>
      <div><small>${L('正方形の面を均一に押す試算','Model · uniform pressure on a square')}</small>
      ${formula('F = p A = p L squared','<mi>F</mi><mo>=</mo><mi>p</mi><mi>A</mi><mo>=</mo><mi>p</mi><msup><mi>L</mi><mn>2</mn></msup>')}
      <output id="newtons" for="side stack">${digits(forceN(10,2.5))} N</output><span id="patch-area">100 cm²</span></div></div>
      <div class="press-fields" hidden>
       <label for="side">${L('一辺 L','Side L')} <output for="side" id="side-reading">10 cm</output><input type="range" id="side" min="1" max="20" value="10" step="1"></label>
       <label for="stack">${L('圧力 p','Pressure p')} <output for="stack" id="stack-reading">2.5 MPa</output><input type="range" id="stack" min="0.5" max="10" value="2.5" step="0.5"></label>
      </div>`,L('色の付いた正方形が加圧面です。1目盛りは1 cm。圧力の初期値はSangらの試験条件から取り、寸法は説明用に仮定しました。1 MPa＝1 N/mm²。','The coloured square is the loaded face, with a 1 cm grid. Initial pressure follows Sang et al. Dimensions are hypothetical. 1 MPa = 1 N/mm².'),'solid-cell penalty')
  const bits=fig(3,L('光変調器の先にも電力が要る','What is included in the power estimate?'),
    `<div class="signal-chain">${[L('光源','Laser'),L('光変調器','Modulator'),L('光配線','Optical path'),L('受信器','Receiver')].map(s=>`<span>${s}</span>`).join('')}</div>
    ${formula('P = E bit × r','<mi>P</mi><mo>=</mo><msub><mi>E</mi><mtext>bit</mtext></msub><mi>r</mi>')}
    ${modes('bitrate',L('通信速度 r','Data rate r'),[110,130].map(rate=>[rate+' Gbit/s',`<div class="bit-power">5.9 fJ/bit × ${rate} Gbit/s = <b>${digits(signalMW(rate),3)} mW</b></div>`]))}`,
    L('色の付いた光変調器だけの試算です。原著の2つの通信速度 r に対して1ビットあたりのエネルギーを一定としました。光配線の損失を補う光源の電力などは別途必要です。','The estimate covers the highlighted modulator only. Energy per bit is held constant at the two reported rates r. Laser power to compensate for optical losses is outside this calculation.'),'photonics')
  const gas=fig(4,L('ガスが外へ抜けるか、内部に残るか','Can the gas escape?'),platePair([shield(true),L('炭化層を通ってガスが抜ける','Gas passes through the char')],[shield(false),L('ガスがたまり、き裂が生じる','Trapped gas opens cracks')]),
    L('NASAの調査をもとにした機構の模式図。橙の矢印が加熱、濃い灰色が炭化層、黄色がガスです。粒子数やき裂の形は測定値を表しません。','Schematic based on the NASA investigation. Orange arrows show heating, grey the char and yellow the gas. Dots and crack shapes are illustrative.'),'orion flight')
  const clock=fig(5,L('回路の動作を確認した期間','How long were the circuits observed working?'),
    [[L('発振回路','Ring oscillator'),521,'521 h ≈ 21.7 d'],[L('クロック回路','Clock circuits'),60*24,'60 d']].map(([label,hours,display])=>`<div class="pulse-bar duration"><span>${label}</span><b>${display}</b><div><i style="width:${hours/14.4}%"></i></div></div>`).join(''),
    L('棒の右端は動作を確認した時点。いずれも実験室で金星地表の環境を模擬した試験で、棒の長さは故障寿命を表しません。1日は地球の24時間。','Bars end at the reported operating times in simulated Venus surface conditions. Neither is a measured lifetime. One Earth day is 24 hours.'),'venus clock')
  const probes=[
    ['核融合','冷却管の漏れ','Fusion','Coolant leakage'],['太陽電池','逆電圧後の効率','Solar cells','Efficiency after reverse bias'],['水電解','運転中の電圧変化','Electrolysis','Voltage drift'],
    ['全固体電池','面内の圧力分布','Batteries','Pressure distribution'],['水素配管','き裂の進展速度','Pipelines','Crack growth rate'],['超電導送電','冷却を含む損失','Power cables','Losses including cooling'],
    ['チップ冷却','局所の温度上昇','Cooling','Local temperature rise'],['量子回路','マイクロ波損失','Qubits','Microwave loss'],['光通信','受信時の誤り率','Optics','Bit error rate'],
    ['耐熱材','ガスの通りやすさ','Heat shield','Permeability'],['宇宙服','粒径ごとの摩耗','Spacesuits','Wear by grain size'],['金星探査','故障までの時間','Venus','Time to failure']]
  const atlas=`<div class="probe-atlas">${chapters.map((c,i)=>`<div><h3>${i+1}　${t(c.name)}</h3>${c.topics.map((item,j)=>{
    const [a,b,x,y]=probes[3*i+j]
    return `<a href="${index}#${item.id}"><b>${L(a,x)}</b><span>${L(b,y)} →</span></a>`
  }).join('')}</div>`).join('')}</div>`
  return {flux,thermal,contact,press,bits,gas,clock,atlas}
}
