import {extremesPlots} from './future-extremes-plots.mjs'
import {computingPlots} from './future-computing-plots.mjs'
import {deliveryPlots} from './future-delivery-plots.mjs'
const mono=(x)=>`<mi mathvariant="normal">${x}</mi>`
const sub=(v,s)=>`<msub><mi>${v}</mi>${mono(s)}</msub>`
const ratio=(n,d)=>`<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`
const op=x=>`<mo>${x}</mo>`
const plus=op('+'),eq=op('=')
const formulas={
 exposure:'<mi>H</mi>'+eq+op('∫')+'<mi>q</mi>'+op('(')+'<mi>t</mi>'+op(')')+'<mspace width="0.2em"/>'+mono('d')+'<mi>t</mi>',
 permeability:'<mi>Δ</mi><mi>p</mi>'+eq+ratio('<mi>μ</mi><mi>L</mi><mi>u</mi>','<mi>k</mi>'),
 particles:'<mi>N</mi>'+eq+ratio('<mn>6</mn><mi>M</mi>','<mi>π</mi><mi>ρ</mi><msup><mi>d</mi><mn>3</mn></msup>'),
 retained:'<mi>R</mi>'+op('(')+op('%')+op(')')+eq+'<mn>100</mn>'+op('×')+ratio(sub('S','8'),sub('S','0')),
 ring:'<mi>f</mi>'+op('≈')+ratio('<mn>1</mn>','<mn>2</mn><mi>N</mi><mi>τ</mi>'),
 success:sub('P','all')+eq+'<msup><mi>p</mi><mi>n</mi></msup>',
 resistance:sub('R','max')+eq+ratio(sub('T','max')+op('−')+sub('T','in'),'<mi>q</mi>'),
 hydraulic:sub('P','hyd')+eq+'<mi>Δ</mi><mi>p</mi><mover><mi>V</mi><mo>˙</mo></mover>',
 decay:sub('P','1')+op('(')+'<mi>t</mi>'+op(')')+eq+'<msup><mi>e</mi><mrow>'+op('−')+ratio('<mi>t</mi>',sub('T','1'))+'</mrow></msup>',
 quality:sub('Q','1')+eq+'<mn>2</mn><mi>π</mi><mi>f</mi>'+sub('T','1'),
 bit:sub('E','bit')+eq+ratio('<mi>C</mi><msubsup><mi>V</mi><mi mathvariant="normal">pp</mi><mn>2</mn></msubsup>','<mn>4</mn>'),
 modulation:sub('P','mod')+eq+sub('E','bit')+'<mi>R</mi>',
 cellvoltage:sub('V','cell')+eq+sub('E','+')+op('−')+sub('E','−'),
 force:'<mi>F</mi>'+eq+'<mi>p</mi><mi>A</mi>',
 stress:'<mi>Δ</mi><mi>K</mi>'+eq+'<mi>Y</mi><mi>Δ</mi><mi>σ</mi><msqrt><mi>π</mi><mi>a</mi></msqrt>',
 period:'<mi>t</mi>'+eq+ratio('<mi>N</mi>','<mi>f</mi>')+'<mspace width="1em"/><mi>N</mi>'+eq+'<mn>100000</mn>',
 heat:'<mover><mi>Q</mi><mo>˙</mo></mover>'+eq+'<mover><mi>m</mi><mo>˙</mo></mover>'+sub('c','p')+'<mi>Δ</mi><mi>T</mi>',
 cop:mono('COP')+eq+ratio('<msub><mover><mi>Q</mi><mo>˙</mo></mover><mi>cold</mi></msub>',sub('P','in')),
 water:`<mi>q</mi><mo>≈</mo>${ratio('<mover><mi>m</mi><mo>˙</mo></mover>'+sub('c','p')+'<mo>(</mo>'+sub('T','out')+op('−')+sub('T','in')+'<mo>)</mo>','<mi>A</mi>')}`,
 interface:`<mi>Δ</mi>${sub('T','int')}${eq}${ratio(sub('q','int'),'<mi>h</mi>')}`,
 voltage:sub('V','ext')+eq+sub('V','PVK')+plus+sub('V','Si'),
 power:sub('P','abs')+eq+op('−')+'<mi>I</mi>'+sub('V','shade')+'<mspace width="1em"/>'+op('(')+sub('V','shade')+op('&lt;')+'<mn>0</mn>'+op(')'),
 field:'<msub><mi>ε</mi><mn>1</mn></msub>'+sub('E','1⊥')+eq+'<msub><mi>ε</mi><mn>2</mn></msub>'+sub('E','2⊥'),
 mass:ratio('<mi>I</mi>',sub('m','Ir'))+eq+ratio('<mi>j</mi>',sub('L','Ir')),
 loss:sub('V','cell')+op('−')+sub('E','onset')+eq+['kin','ohm','mt'].map(s=>sub('η',s)).join(plus)
}
export function equation(key){
  if(key==='reaction')return '<div class="energy-formula">2H₂O → O₂ + 4H⁺ + 4e⁻<br>4H⁺ + 4e⁻ → 2H₂</div>'
  if(!formulas[key])throw Error(key)
  return `<div class="energy-formula"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML">${formulas[key]}</math></div>`
}
export const depths=[[20,500,null],[20,1000,23.60],[20,1500,78.03],[25,500,61.40]]
export const pores=[[12.4,8.8],[13,12.6]]
export const steps=Array.from({length:5},(_,i)=>-(i+1)*1.70)
export const losses=[20.4,8.8,1.2]
export function plots(id,L,ref){
  let count=0
  function figure(title,visual,note,keys){
    count++
    return `<figure class="probe-plot energy-plot" id="${count===1?'figure':'figure-'+count}"><h3>${L('図','Fig. ')}${count}　${title}</h3>${visual}<figcaption>${note}<span class="refs">${ref(keys)}</span></figcaption></figure>`
  }
  function bars(unit,rows,max){
    return `<div class="energy-bars"><small>${unit}</small>${rows.map(([label,value,fmt,highlight])=>`<div><span>${label}</span><i>${value==null?'':`<b class="${highlight?'hot':'cool'}" style="width:${100*value/max}%"></b>`}</i><strong>${fmt}</strong></div>`).join('')}</div>`
  }
  const calc=(name,min,max,step,x,unit,output,y,result)=>`<div class="energy-calc" data-balance="${id}" hidden><label>${name} <b data-x>${x}</b> ${unit}<input type="range" min="${min}" max="${max}" step="${step}" value="${x}"></label><div>${output} <output><b data-y>${y}</b> ${result}</output></div></div>`
  const extremes=extremesPlots(L,figure,bars,calc)
  if(extremes[id])return {...extremes,path:extremes[id]}
  const computing=computingPlots(L,figure,bars,calc)
  if(computing[id])return {...computing,path:computing[id]}
  const delivery=deliveryPlots(L,figure,bars,calc)
  if(delivery[id])return {...delivery,path:delivery[id]}
  function path(){
    const [title,parts,note,src]={
      fusion:[L('熱が逃げる順序','How heat travels'),['W',L('無酸素銅','Cu'),'CuCrZr',L('冷却水','Water')],L('表紙の断面図では、上が加熱面。中央の青い水路の周囲に銅合金管と銅の中間層がある。矢印は熱の流れる順。寸法は模式的。','In the opening cross-section the heated face is at the top. A copper alloy tube and a copper interlayer surround the blue coolant channel. The sequence follows heat flow. Not to scale.'),'fan'],
      tandem:[L('光が入る側から見た積層順','Layers from the illuminated side'),['C₆₀',L('ペロブスカイト','Perovskite'),L('中間接合','Junction'),'Si'],L('表紙の橙色は電子輸送層、緑は上部の光吸収層、青はシリコン。一部の薄膜は省略。上と下の発電層は直列につながる。','In the opening diagram, orange is the electron transport layer, green the upper absorber and blue the silicon. Some layers are omitted. The subcells are in series.'),'wang,zhang'],
      electrolysis:[L('水素イオンの通り道','Proton path'),[L('陽極','Anode'),'H⁺',L('高分子膜','PEM'),L('陰極','Cathode')],L('表紙は電解セルの断面。左の橙色が被覆した触媒、中央の緑が膜。左に酸素、右に水素が出る。模式図であり、粒径や気泡の数は実測値を表さない。','In the opening cross-section the orange rings indicate coated catalyst, green the membrane. Oxygen exits on the left and hydrogen on the right. Particle sizes and bubble counts are schematic.'),'kim']
    }[id]
    return figure(title,`<div class="energy-flow">${parts.map(p=>`<b>${p}</b>`).join('<span>→</span>')}</div>`,note,src)
  }
  return {
   path,
   cycles:()=>figure(L('ITER向け試作品の直線部','Straight section of the ITER prototype'),
     bars(L('加熱回数（回）','Heating cycles'),[['10 MW/m²',5000,'5,000'],['20 MW/m²',1000,'1,000',true]],5000)+
     calc(L('熱流束','Heat flux'),1,25,1,20,'MW/m²',L('1 cm²に入る熱','Power on 1 cm²'),2000,'W'),
     L('20 MW/m²は当初300回と追加700回の合計。棒は試験回数。下の計算は面積換算で、寿命は予測しない。','The 20 MW/m² bar combines 300 and 700 cycles. The calculator converts flux to power, without predicting life.'),'q'),
   cracks:()=>figure(L('断面で最も深かったき裂','Deepest observed crack'),
     bars(L('熱流束（MW/m²）と加熱回数　｜　最大深さ（µm）','Flux (MW/m²) and cycles · Maximum depth (µm)'),depths.map(([flux,n,d])=>[flux+' × '+n,d,d===null?L('未検出','N.D.'):d.toFixed(2),flux===25]),80),
     L('圧延W–K、各行は別のブロック。未検出は原表の「/」。各条件1個の断面最大値で、ばらつきは評価できない。','Rolled W–K, a different block in each row. N.D. denotes no detected crack. One sectional maximum per condition gives no estimate of variability.'),'fan'),
   split:()=>figure(L('外から見えない電圧の分担','Sharing the terminal voltage'),
     bars(L('逆電圧の大きさ（V）｜ 計算例','Magnitude of reverse voltage (V) · Example'),[[L('端子間','Terminals'),1,'1.0'],[L('上の層','Top cell'),1.5,'1.5',true]],1.5)+
     calc(L('Si側の電圧','Si voltage'),-1,0.6,0.1,0.5,'V',L('上の層の電圧','Top voltage'),-1.5,'V'),
     L('棒は外部−1.0 V、Si側＋0.5 Vの例。下の計算では外部だけを固定。実際の動作点は両層の電流電圧特性に従う。','Bars show −1.0 V externally and +0.5 V on silicon. The calculator fixes only the former. Real operating points depend on both current–voltage curves.'),'zhang'),
   steps:()=>figure(L('1時間ずつ逆電圧を増やす','Five one-hour stress steps'),
     bars(L('各区間の印加電圧（V）｜ 棒の長さは絶対値','Applied bias (V) · Bars show magnitude'),steps.map((v,i)=>[i+'–'+(i+1)+' h',-v,'−'+(-v).toFixed(2),i===4]),8.5),
     L('開放電圧1.70 Vから再計算した試験手順。効率の経時変化を描いたものではない。','Stress protocol calculated from the 1.70 V open-circuit voltage. Bar lengths do not represent efficiency.'),'zhang'),
   loading:()=>figure(L('イリジウム1 mgの負担','Current per milligram of Ir'),
     bars('mg-Ir/cm²　｜　A/mg-Ir',[0.4,0.2,0.1].map(x=>[x,3/x,(3/x).toFixed(1),x===0.1]),30)+
     calc(L('担持量','Loading'),0.1,1,0.1,0.4,'mg-Ir/cm²',L('必要な電流','Required current'),7.5,'A/mg-Ir'),
     L('3.0 A/cm²を維持する仮定で計算。各担持量で実現した性能を示す棒ではない。','Calculated requirements at 3.0 A/cm². These are not measured performances at each loading.'),'kim'),
   losses:()=>figure(L('未処理の陽極で増えた損失','Additional losses with the bare anode'),
     bars(L('1,000時間の運転前後での過電圧の変化（mV）','Overpotential change over 1,000 h (mV)'),losses.map((v,i)=>[[L('反応','Kinetics'),L('物質移動','Transport'),L('抵抗','Ohmic')][i],v,v.toFixed(1),i===0]),22),
     L('127 µm膜、未処理IrO₂。試験前後の解析による内訳。3項の和は30.4 mV。','127 µm membrane with bare IrO₂. Beginning-to-end differences from component analysis sum to 30.4 mV.'),'kim'),
   pores:()=>figure(L('断面に残った空隙','Pores in the cross-section'),
     bars(L('画像の空隙面積率（％）','Pore area fraction (%)'),pores.flatMap(([a,b],i)=>[[i?'ALD-7 · 0 h':L('未処理 · 0 h','Bare · 0 h'),a,a.toFixed(1)],[i?'ALD-7 · 1,100 h':L('未処理 · 1,000 h','Bare · 1,000 h'),b,b.toFixed(1),true]]),14),
     L('同じ127 µm膜を使用。透過電子顕微鏡の二次元画像を解析した代表値。観察時点が異なる。','Both used a 127 µm membrane. Values from two-dimensional TEM analysis at different endpoints.'),'kim')
  }
}
