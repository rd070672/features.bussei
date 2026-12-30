// Values are rounded as reported, except the explicitly reconstructed X70 baseline.
export const initialCapacity=[[25,125,125],[1,90,50]]
export const crackCycles=[[0,281,199+95],[10,264,199],[25,228,178],[75,207,162],[100,202,140]]
export const growth=[1e6*(10.03-8.43)/281000,1e6*(11.43-10.03)/(312717-281000)]
export const heatBudget=[400,600,100,300]
export const coldPower=[45.3,23.6,48.9,0.33]
export const heatFlow=(deltaT,rate=0.355)=>2042*rate*deltaT
export const conventional=612
export const plantPower=28.8

export function deliveryPlots(L,figure,bars,calc){
  const pair=(headers,rows,maximum)=>`<div class="delivery-pairs"><div>${headers.map(h=>`<strong>${h}</strong>`).join('')}</div>${rows.map(([label,...values])=>`<div><span>${label}</span>${values.map(x=>`<span><i style="width:${100*x/maximum}%"></i>${x}</span>`).join('')}</div>`).join('')}</div>`
  const flow=(title,labels,note,keys)=>figure(title,`<div class="energy-flow">${labels.map(p=>`<b>${p}</b>`).join('<span>→</span>')}</div>`,note,keys)
  return {
    'solid-cell':()=>flow(L('充電中のリチウムイオンの道','Lithium ions during charging'),
       [L('正極粒子','Particles'),L('接点','Contact'),L('固体電解質','Electrolyte'),L('負極','Anode')],
       L('表紙は積層体の模式図。上下の板を押しても、粒子の下に隙間が残ればイオンの通路は限られる。','The cover shows the stack. Gaps beneath particles restrict ion transport even under load.'),'sch'),
    capacity:()=>figure(L('押す力を緩めると初期容量に差が出る','Initial capacities diverge at low pressure'),
       pair(['MPa',L('パウチ型','Pouch'),L('プレス型','Press')],initialCapacity,125),
       L('初期の放電容量の概数（mAh/g、正極活物質基準）。25 ℃、1 C、2 mAh/cm²。プレス型はペレット正極。異なる圧力で試験したセルを比較。','Approximate early capacities in mAh/g of positive active material. Separate tests at 25 °C, 1 C and 2 mAh/cm². Press cells used pellet cathodes.'),'sch'),
    hold:()=>figure(L('100回目のパウチセルに残った容量','Pouch capacity at cycle 100'),
       bars(L('放電容量の概数（mAh/g）','Approximate discharge capacity (mAh/g)'),[['1 MPa',80,'≈80'],['0 MPa',25,'≈25',true]],100),
       L('25 ℃、1 C。0 MPaは追加の拘束圧がない状態。25 MPaでは120 mAh/g超と報告され、厳密な値がないため棒に含めていない。','25 °C and 1 C. Zero means no additional pressure. At 25 MPa the authors report above 120 mAh/g, omitted here as a lower bound.'),'sch'),
    force:()=>figure(L('一辺を2倍にすると、力は4倍','Twice the side, four times the force'),
       bars(L('2.5 MPaで押す力（N）','Force at 2.5 MPa (N)'),[[5,6250],[10,25000],[20,100000]].map(([x,y])=>[x+' cm',y,y.toLocaleString('en-US')]),100000)+
       calc(L('正方形の一辺','Square side'),1,20,1,10,'cm',L('必要な力','Force'),25000,'N'),
       L('一様に加圧する計算例。上の棒は寸法の異なる3例。下で一辺を変えられる。板の曲げや摩擦は考慮しない。','Uniform loading without bending or friction. Bars show three examples. Change the side length below.'),'sang,mass'),
    pipeline:()=>flow(L('試験片のどこを測るか','Where crack length is measured'),
       [L('荷重線','Load line'),L('切欠き','Notch'),L('予き裂','Precrack'),L('先端','Tip')],
       L('表紙の a はピン中心を結んだ線から先端まで。矢印は荷重方向、同心線は先端付近の応力集中の概念図。実測応力の等高線ではない。','On the cover, a runs from the pin centreline to the crack tip. Arrows show loading. The rings indicate stress concentration schematically.'),'ahmed'),
    threshold:()=>figure(L('き裂長さ約10 mmまでの繰り返し回数','Cycles to a crack length of about 10 mm'),
       pair(['H₂ (%)','X52','X70'],crackCycles,300),
       L('単位は千回。全圧6.9 MPa、室温、8.8 Hz。各条件1個。X70の0％は199＋95で復元。X52の0％は10.03 mm時。50％は本文に両鋼の値がそろわず除外。','Thousands of cycles at 6.9 MPa, room temperature and 8.8 Hz. One specimen per condition. X70 at 0% is 199 + 95. X52 at 0% uses 10.03 mm. No paired text values at 50%.'),'ahmed'),
    advance:()=>figure(L('同じX52でも、進む速さが変わる','Two intervals on the same X52 curve'),
      bars(L('区間平均（nm/回）','Interval average (nm/cycle)'),growth.map((x,i)=>[i?'10.03–11.43 mm':'8.43–10.03 mm',x,x.toFixed(1),i===1]),50),
      L('天然ガス中。前半は約281,000回、後半は約31,717回。丸めた長さと回数からの概算で、原論文の図7の局所速度とは異なる。','Natural gas. The intervals span roughly 281,000 and 31,717 cycles. Averages from rounded endpoints differ from the local slopes in Fig. 7.'),'ahmed'),
    clock:()=>figure(L('10万回にかかる時間','Time to apply 100,000 cycles'),
      bars(L('経過時間（時間）','Elapsed time (h)'),[[1,100000/3600],[8.8,100000/(3600*8.8)]].map(([f,t])=>[f+' Hz',t,t.toFixed(2)]),30)+
      calc(L('周波数','Frequency'),0.1,10,0.1,8.8,'Hz',L('所要時間','Duration'),3.16,'h'),
      L('休止なしで毎秒一定回数を繰り返す算術例。試験時間を計算するもので、配管の寿命を示さない。','Continuous cycling at constant frequency. This is elapsed test time, not pipe life.'),'ahmed,nist'),
    cable:()=>flow(L('熱は外からも入る','Heat also enters from outside'),
       [L('外気','Air'),L('断熱管','Cryostat'),L('導体部','Conductors'),L('液体窒素','Liquid N₂')],
       L('表紙の三つの色は三相の導体。中央は冷媒流路。熱の経路の一例で、終端部からも熱が入る。','The cover shows three conductor phases and a central coolant channel. Heat also enters through the terminations.'),'adachi'),
    heat:()=>figure(L('200 mの線路で予想された熱の内訳','Design heat load for 200 m'),
       bars(L('設計計算（W）','Design estimates (W)'),heatBudget.map((x,i)=>[[L('終端部','Ends'),L('電流リード','Leads'),L('交流損失','AC loss'),L('断熱管','Pipe')][i],x,x,i<2]),600),
       L('戸塚の設計値の合計は1,400 W。流量と温度差から求めた1,667 Wについては、各部への配分を示す測定値がない。','The Totsuka model totals 1,400 W. The measured heat balance of 1,667 W cannot be assigned to these individual components.'),'adachi'),
    cold:()=>figure(L('石狩の冷却設備はどこで電力を使ったか','Where the Ishikari cooling power went'),
       bars(L('2号線の平均消費電力（kW）','Line 2 average electrical input (kW)'),coldPower.map((x,i)=>[[L('冷凍機1','Unit 1'),L('冷凍機2','Unit 2'),L('チラー','Chillers'),L('窒素ポンプ','Pumps')][i],x,x,i===2]),50),
       L('内訳の和は118.13 kW。報告の合計118.1 kWとは丸めの差。低温側熱負荷2.6 kWをここへ加算しない。','Components sum to 118.13 kW, rounding to the reported 118.1 kW. The 2.6 kW cold load is not another electrical input.'),'noe'),
    compare:()=>figure(L('電流を下げると、比較はどう変わるか','How current changes the comparison'),
      bars(L('1 kmあたりの電力（kW）','Power per kilometre (kW)'),[[L('CVの発熱','CV heating'),conventional,612],[L('冷凍機案','Refrigerator'),47.9,47.9,true],[L('冷熱利用','Cold reuse'),plantPower,28.8,true]],612)+
      calc(L('基準電流に対する割合','Fraction of reference current'),5,100,5,100,'%',L('CVの発熱','CV heating'),612,'kW'),
      L('技術報告の30 MWの例。上は基準電流時の従来側の発熱と二通りの冷却電力。下は抵抗と冷却電力を固定し、従来側の発熱だけを再計算する。','The 30 MW paper example compares resistive loss with two cooling inputs at reference current. Below, only the resistive loss is recalculated. Resistance and cooling inputs are fixed.'),'adachi')
  }
}
