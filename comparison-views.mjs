import {metalRates,goal,metalSummary,carbides,interval,carInputs,vehicleTotals,rack,magnetHistory,operatingPoint} from './comparisons.mjs'
import {read,note,plot,table,row} from './evidence-views.mjs'

export const comparisonDefaults={
  'self-sufficiency':{key:'fy2026'},melting:{key:'Ta80',celsius:0},
  'ev-minerals':{key:'all'},'rack-power':{key:'bus',kw:1000,resistance:10},
  'energy-product':{key:'1984',level:50}
}
const editions=t=>({fy2026:t('令和8年度要望 · 2019〜23年度','FY2026 request · FY2019–23'),fy2025:t('令和7年度要望 · 2018〜22年度','FY2025 request · FY2018–22')})
const scopes=t=>({all:t('全8品目','All eight inputs'),nonGraphite:t('黒鉛を除く7品目','Seven inputs excluding graphite'),both:t('双方に数値がある3品目','Three inputs listed for both cars')})
const stages=t=>({
  bus:[t('銅の母線','Copper busbar'),t('抵抗 R のある導体で電流 I を運ぶと、I²R の電力が熱に変わります。図の計算対象はこの区間です。','A conductor of resistance R dissipates power I²R at current I. Only this section enters the loss calculation.')],
  converter:[t('電力変換器','Power converter'),t('配電電圧を負荷に合わせて変換します。窒化ガリウム（GaN）はスイッチング素子の材料候補です。変換損失は計算に含めません。','Converters adapt the distribution voltage to the load. Gallium nitride (GaN) is a candidate switching material. Conversion losses are outside the model.')],
  load:[t('演算基板','Compute board'),t('GPUなどが使う電圧まで基板上でも降圧します。800 Vは配電区間の電圧です。','The board steps voltage down for processors such as GPUs. The 800 V rating refers to distribution.')],
  cooling:[t('冷却系','Cooling'),t('配線や変換器、演算素子で生じる熱を運び出します。配線の発熱量だけでは冷却設備の消費電力は決まりません。','Cooling carries away heat from wiring, converters and processors. Electrical demand for cooling depends on more than wiring losses.')]
})
export function comparisonControls(id,state,t,slider){
  const select=(label,list)=>`<label>${label}<select name="key">${Object.entries(list).map(([key,v])=>`<option value="${key}"${state.key===key?' selected':''}>${v}</option>`).join('')}</select></label>`
  switch(id){
    case 'self-sufficiency':return select(t('資料の版と対象年度','Edition and fiscal years'),editions(t))
    case 'melting':return select(t('比較する組成','Composition'),Object.fromEntries(Object.entries(carbides).map(([k,r])=>[k,r[0]])))+
      `<div class="f-modes">${['K','°C'].map((s,i)=>`<button name="celsius" type="button" value="${i}" aria-pressed="${i===state.celsius}">${s}</button>`).join('')}</div>`
    case 'ev-minerals':return select(t('集計する範囲','Scope of the calculation'),scopes(t))
    case 'rack-power':return select(t('ラックの構成要素','Rack component'),Object.fromEntries(Object.entries(stages(t)).map(([k,r])=>[k,r[0]])))+
      slider('kw',t('負荷電力','Load power'),'kW',100,1000,50)+slider('resistance',t('往復の抵抗（仮定）','Assumed loop resistance'),'µΩ',1,30,1)
    case 'energy-product':return select(t('論文の発表年・筆頭著者','Year and first author'),Object.fromEntries(Object.entries(magnetHistory).map(([y,r])=>[y,y+' · '+r[0]])))+
      slider('level',t('動作点の磁束密度 B / Bᵣ','Flux density at operating point, B / Bᵣ'),'%',0,100,1)
  }
}
const xy=(x,y,text,anchor='middle',size=13)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}">${text}</text>`
const pct=x=>x===undefined?'—':x.toFixed(1)+'%'
const num=(n,d=0)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
function supply({key},t){
  const {points,firstYear,year,last,change,gap}=metalSummary(key)
  const x=v=>48+55*(v-2018),y=v=>217-v*2.2
  const dots=points.map(([a,v])=>`<circle cx="${x(a)}" cy="${y(v)}" r="5" fill="var(--paint)" stroke="var(--paper)"/>${xy(x(a),y(v)-12,v.toFixed(1))}`).join('')
  const years=Array.from({length:6},(_,i)=>2018+i)
  const drawing=`<g class="lab-grid">${[0,20,40,60,80].map(v=>`<path d="M40 ${y(v)}H339"/>${xy(34,y(v)+4,v+'%','end',12)}`).join('')}</g>
    <path d="M40 ${y(goal)}H339" stroke="var(--pulse)" stroke-dasharray="5 4" stroke-width="2"/>
    ${xy(335,29,t('2030年目標の下限','2030 target threshold'),'end')}
    <path d="${points.map(([a,v],i)=>(i?'L':'M')+x(a)+' '+y(v)).join('')}" stroke="var(--paint)" stroke-width="2.4" fill="none"/>${dots}
    ${years.map(a=>xy(x(a),236,a,'middle',12)).join('')}${xy(180,259,t('対象年度','Fiscal year'))}`
  return read(t(`${year}年度 · ${pct(last)}`,`FY${year} · ${pct(last)}`),t(`${firstYear}年度から${Math.abs(change).toFixed(1)}ポイント低下`,`Down ${Math.abs(change).toFixed(1)} percentage points since FY${firstYear}`))+
    `<div class="two lab-pair">${plot(editions(t)[key],drawing,267)}
    <div>${table([t('対象年度','Data year'),...Object.keys(metalRates).map(k=>`<span class="${key===k?'active-col':''}">${t(k==='fy2026'?'令和8年度版':'令和7年度版',k==='fy2026'?'FY2026':'FY2025')}</span>`)],
    years.map(a=>row([a,...Object.entries(metalRates).map(([k,v])=>`<span class="${key===k?'active-col':''}">${pct(v[a])}</span>`)])))}</div></div>`+
    note(t(`${year}年度の値は目標の下限（80%）を <b>${gap.toFixed(1)}ポイント</b>下回っています。「—」はその版の表に掲載のない年度です。`,
      `Plot · ${editions(t)[key]}. The last value is <b>${gap.toFixed(1)} percentage points</b> below the 80% threshold. A dash marks a year outside that table.`))
}
function melting({key,celsius},t){
  const unit=celsius?'°C':'K',offset=celsius?273.15:0
  const x=v=>111+(v+offset-3900)*0.51
  const ticks=celsius?[3700,3800,3900,4000]:[3900,4000,4100,4200,4300]
  const lines=ticks.map(v=>`<path d="M${x(v)} 20V215" stroke="var(--edge)"/>${xy(x(v),236,v,'middle',12)}`).join('')
  const marks=Object.entries(carbides).map(([k,[name]],i)=>{
    const {center,u,lo,hi}=interval(k,celsius),y=40+i*39
    return `<g data-choose="${k}">${xy(100,y+4,name,'end',14)}
      <path d="M${x(lo)} ${y}H${x(hi)}M${x(lo)} ${y-6}v12M${x(hi)} ${y-6}v12" stroke="var(--${k===key?'pulse':'paint'})" stroke-width="2.5"/>
      <circle cx="${x(center)}" cy="${y}" r="${k===key?6:4.5}" fill="var(--${k===key?'pulse':'paint'})"><title>${Math.round(center)} ± ${u} ${unit}</title></circle></g>`
  }).join('')
  const {center,u,lo,hi}=interval(key,celsius)
  const delta=carbides.Hf[1]-carbides[key][1]
  return read(carbides[key][0]+' · '+Math.round(center)+' ± '+u+' '+unit,t('不確かさの範囲','Uncertainty range')+' '+Math.round(lo)+'–'+Math.round(hi)+' '+unit)+
    `<div class="two lab-pair">${plot(t('融点と不確かさ','Melting points and uncertainty'),lines+marks+xy(222,258,t('融点','Melting point')+' ('+unit+')'),265)}
    <div>${table([t('組成','Carbide'),unit,'± ('+unit+')'],Object.entries(carbides).map(([k,[name,,u]])=>row([name,Math.round(interval(k,celsius).center),u],k,key)))}
    ${note(key==='Hf'?t('この実験で中心値が最も高い試料です。','This sample has the highest central value in the study.'):
      t(`HfC₀.₉₈ との中心値の差は <b>${delta} K</b>。横線は${hi>=interval('Hf',celsius).lo?'重なります':'重なりません'}。`,
      `Difference from HfC₀.₉₈ · <b>${delta} K</b>. The bars ${hi>=interval('Hf',celsius).lo?'overlap':'do not overlap'}.`))}</div></div>`
}

function ev({key},t){
  const {keys,ev,ice,ratio}=vehicleTotals(key)
  const car=`<g stroke-linejoin="round">
    <path d="M16 162V133Q15 116 54 113L104 76Q112 70 139 70H190Q212 71 261 111L316 119Q339 125 342 146V162Z" fill="var(--soft)" stroke="var(--paint)" stroke-width="2"/>
    <path d="M78 111L118 81H154V111ZM166 81H191Q201 81 240 111H166Z" fill="var(--edge)"/>
    <path d="M76 132H260V147M178 132V143" fill="none" stroke="var(--pulse)" stroke-width="3"/>
    <rect x="109" y="141" width="134" height="17" rx="3" fill="var(--paint)"/>
    <circle cx="269" cy="132" r="13" fill="var(--paper)" stroke="var(--paint)" stroke-width="6"/>
    ${[65,293].map(x=>`<circle cx="${x}" cy="162" r="26" fill="var(--paper)" stroke="currentColor" stroke-width="5"/><circle cx="${x}" cy="162" r="11" fill="var(--edge)"/>`).join('')}
    <path d="M96 132H36V60M269 115V60H302M177 160V200" stroke="currentColor" fill="none"/>
    ${xy(35,32,t('配線','Wiring'),'start',15)}${xy(35,51,'Cu','start')}
    ${xy(310,32,t('モーター','Motor'),'end',15)}${xy(310,51,t('銅・希土類など','Cu, rare earths'),'end')}
    ${xy(177,219,t('電池 · NMC622／黒鉛','Battery · NMC622 / graphite'),'middle',15)}
    </g>`
  const mass=v=>v===null?'—':(v/10).toFixed(1)
  const cell=(v,i)=>v===null?'—':`<span class="amount24 v${i}" style="--bar:${100*v/663}%">${mass(v)}</span>`
  return read(t(`鉱物の合計は${ratio.toFixed(2)}倍`,`Mineral input ratio · ${ratio.toFixed(2)}×`),t(`EV ${ev.toFixed(1)} kg ／ エンジン車 ${ice.toFixed(1)} kg`,`EV ${ev.toFixed(1)} kg / conventional car ${ice.toFixed(1)} kg`))+
    `<div class="two lab-pair">${plot(t('EVで使う材料の例','Examples of material uses in an EV'),car,243)}
    <div class="mineral24">${table([t('品目','Input'),'EV (kg)',t('エンジン車 (kg)','ICE (kg)')],keys.map(k=>{
      const [ja,en,a,b]=carInputs[k]
      return row([t(ja,en),cell(a,0),cell(b,1)])
    }))}</div></div>`+note(t('集計対象','Selection')+' · '+scopes(t)[key]+'<br>'+t(
      '「—」は比較表で個別の値が示されない品目です。車体の図は用途の例で、棒は車両全体の使用量を示します。',
      'A dash means no separate amount is given in the comparison. The sketch shows example uses. Bars cover the whole vehicle.'))
}
function power({key,kw,resistance},t){
  const parts=stages(t),[a,b]=[54,800].map(v=>rack(v,kw,resistance))
  const blocks=Object.entries(parts).map(([k,[name]],i)=>{
    const y=24+i*55
    const glyph=[
      '<path d="M-19 -6H19M-19 6H19" stroke-width="5"/>',
      '<path d="M-15 -12H15V12H-15ZM-15 12L15 -12M-10 -6h8M3 6h8"/>',
      '<path d="M-13 -12H13V12H-13ZM-6 -6H6V6H-6ZM-18 6h5m-5-12h5m26 0h5m-5 12h5"/>',
      '<path d="M-17 -10H10q10 0 10 5T10 0H-10q-10 0-10 5t10 5H17"/>'
    ][i]
    return `<g data-choose="${k}" class="rack-layer${key===k?' selected':''}">
      <rect x="43" y="${y}" width="275" height="43" rx="4"/>
      <g class="glyph24" transform="translate(87 ${y+21})" stroke-width="2" fill="none">${glyph}</g>
      ${xy(128,y+27,name,'start',15)}</g>`
  }).join('')
  return read(t(`配線の発熱は約 ${(100*b.watts/a.watts).toFixed(2)}% に`,`Wiring loss falls to ${(100*b.watts/a.watts).toFixed(2)}%`),t('54 Vから800 Vへ · 同一抵抗','54 V to 800 V · same resistance'))+
    `<div class="two lab-pair">${plot(t('ラックの構成要素','Rack components'),`<rect x="29" y="10" width="303" height="236" fill="none" stroke="var(--edge)" stroke-width="3" rx="6"/>`+blocks,255)}
    <div>${table([t('計算値','Model'),'54 V','800 V'],[
       row([t('電流 (A)','Current (A)'),num(a.amps),num(b.amps)]),
       row([t('発熱 (W)','Heat (W)'),num(a.watts,2),num(b.watts,2)]),
       row([t('負荷に対する損失','Loss / load'),a.percent.toPrecision(3)+'%',b.percent.toPrecision(3)+'%'])
    ])}${note('<b>'+parts[key][0]+'</b><br>'+parts[key][1])}</div></div>`
}
function energy({key,level},t){
  const {br,b,h,product,maximum}=operatingPoint(key,level)
  const x=v=>46+280*v/1300,y=v=>210-175*v/1.6
  const intercept=operatingPoint(key,0).h
  const curve=`<g class="lab-grid">
    ${[0,300,600,900,1200].map(v=>`<path d="M${x(v)} 35V210"/>${xy(x(v),229,v)}`).join('')}
    ${[0,0.4,0.8,1.2,1.6].map(v=>`<path d="M46 ${y(v)}H326"/>${xy(39,y(v)+4,v.toFixed(1),'end')}`).join('')}</g>
    <rect x="46" y="${y(b)}" width="${x(h)-46}" height="${210-y(b)}" fill="var(--pulse)" fill-opacity=".20" stroke="var(--pulse)" stroke-width="1.6"/>
    <path d="M46 ${y(br)}L${x(intercept)} 210" stroke-width="2.5" stroke="var(--paint)" fill="none"/>
    <circle cx="${x(h)}" cy="${y(b)}" r="6" fill="var(--pulse)" stroke="var(--paper)"/>
    ${xy(46,20,'B (T)','start')+xy(185,250,'|H| (kA/m)')+xy(326,20,t('直線モデル','Linear model'),'end')}`
  return read(t('長方形の面積','Rectangle area')+' · '+product.toFixed(1)+' kJ/m³',`B = ${b.toFixed(3)} T · |H| ≈ ${num(h)} kA/m`)+
    `<div class="two lab-pair">${plot(t('減磁曲線上の動作点','Operating point on the demagnetisation line'),curve,260)}
    <div>${table([t('発表年','Year'),'Bᵣ (T)',t('報告値','Reported'),t('計算上の最大値','Model peak')],Object.entries(magnetHistory).map(([k,[,br,value]])=>row([k,br,value,operatingPoint(k,50).maximum.toFixed(1)],k,key)))}
    ${note(`<b>${key} · ${magnetHistory[key][0]}</b><br>${t('直線モデルの最大値','Linear model peak')} · ${maximum.toFixed(1)} kJ/m³<br>${t('論文の最大エネルギー積','Published maximum')} · ${magnetHistory[key][2]} kJ/m³`)}</div></div>`
}
const charts={'self-sufficiency':supply,melting,'ev-minerals':ev,'rack-power':power,'energy-product':energy}
export const comparisonPlot=(id,state,t)=>charts[id](state,t)
