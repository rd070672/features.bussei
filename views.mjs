import {archiveDefaults,archiveControls,archivePlot} from './archive-views.mjs'
import {comparisonDefaults,comparisonControls,comparisonPlot} from './comparison-views.mjs'
import {evidenceDefaults,evidenceControls,evidencePlot} from './evidence-views.mjs'
import {studyDefaults,studyControls,studyPlot} from './study-plots.mjs'
import {extraDefaults,extraControls,panel} from './panels.mjs'
import {metricAllowed,elements,metals,finite,amount,num,ratioKeys,ratio,cumulative,crossing,companionKg,cdteKg,composition,formulas,chartData,sources,mcs,sourceName} from './models.mjs'

export const defaults={
  atlas:{key:'Cu',metric:0,place:''},rarity:{key:'Ta'},reserves:{key:'Cu',growth:2},
  byproducts:{key:'Cu',ppm:10,recovery:60},batteries:{key:'NMC811',kg:100},...extraDefaults,...studyDefaults,...evidenceDefaults,...comparisonDefaults,...archiveDefaults
}
const txt=(en)=> (ja,english)=>en?english:ja
const scale=(a,m)=>100*a/m
const bar=(label,x,max,caption,active=false)=>`<div class="bar${active?' hot':''}"><b>${label}</b><i><em style="width:${scale(x,max)}%"></em></i><span>${caption}</span></div>`
const fmt=(v,t)=>finite(v)?amount(v):v===null?t('白金族合計のみ','PGM total only'):v[0]==='>'?'&gt;'+amount(Number(v.slice(1))):({W:t('非開示','Withheld'),NA:t('値なし','N/A'),Small:t('少量','Small')})[v]
const categories=(en)=>en?['Mine output','Reserves','Refinery output']:['鉱山生産量','埋蔵量','精製量']
export function controls(id,state,en,data){
  const t=txt(en)
  function select(label,keys){
    return `<label>${label}<select name="key">${keys.map(k=>`<option value="${k}"${k===state.key?' selected':''}>${elements[k]?k+' · '+elements[k][+en]:k==='Al'?t('Al · アルミニウム','Al · Aluminium'):k}</option>`).join('')}</select></label>`
  }
  const slider=(name,label,unit,min,max,step)=>{
    const value=state[name]+(unit&&unit!=='年'?' ':'')+unit
    return `<div class="sliding"><label for="${name}">${label}</label><output for="${name}" aria-hidden="true">${value}</output><input id="${name}" name="${name}" type="range" value="${state[name]}" min="${min}" max="${max}" step="${step}" data-unit="${unit}" aria-valuetext="${value}"></div>`
  }
  if(archiveDefaults[id])return archiveControls(id,state,t,slider)
  if(comparisonDefaults[id])return comparisonControls(id,state,t,slider)
  if(evidenceDefaults[id])return evidenceControls(id,state,t,slider)
  if(studyDefaults[id])return studyControls(id,state,t,slider)
  if(extraDefaults[id])return extraControls(id,state,en,t,slider)
  if(id==='atlas'){
    const grid=metals.map(k=>{
      const [ja,eng,z,period,group]=elements[k]
      return `<button type="button" name="key" value="${k}" title="${en?eng:ja}" aria-label="${k} ${en?eng:ja}" aria-pressed="${state.key===k}" style="grid-row:${period?period-1:1};grid-column:${group||'5 / span 5'}">${z?'<small>'+z+'</small>'+k:t('希土類合計','Rare earths')}</button>`
    }).join('')
    return `<div class="periods" role="group" aria-label="${t('元素を選択','Select an element')}">${grid}</div><div class="tabs">${categories(en).map((c,i)=>`<button type="button" name="metric" value="${i}" aria-pressed="${state.metric===i}" ${metricAllowed(state.key,i)?'':'disabled'}>${c}${i===2?' · Cu':''}</button>`).join('')}</div>`
  }
  if(id==='rarity')return select(t('注目する元素','Element to highlight'),chartData(data).map(([k])=>k))
  if(id==='reserves')return select(t('元素','Element'),ratioKeys(data))+slider('growth',t('生産量の年増加率','Annual growth in output'),'%',0,5,.5)
  if(id==='batteries')return select(t('正極活物質','Cathode material'),Object.keys(formulas))+slider('kg',t('正極活物質の質量','Mass of active material'),'kg',10,1000,10)
  return select(t('主産物の金属','Host metal'),Object.keys(sources))+slider('ppm',t('原料中の濃度（仮定）','Assumed concentration'),'ppm',1,100,1)+slider('recovery',t('回収率（仮定）','Assumed recovery'),'%',0,100,5)
}
export function atlasRows(data,key,metric){
  const rows=Object.entries(data[key].rows).map(([code,row])=>[code,row[metric]])
  return rows.filter(([c])=>c!=='OTH'&&c!=='WLD').sort((a,b)=>(finite(b[1])?b[1]:-1)-(finite(a[1])?a[1]:-1))
}
export function copperPair(data,code,en){
  const row=data.Cu.rows[code],world=data.Cu.rows.WLD
  if(!row)return ''
  const share=i=>row[i]>0&&row[i]/world[i]<.001?'<0.1%':num(100*row[i]/world[i],1)+'%'
  return (en?'Mining ':'鉱山 ')+share(0)+'　'+(en?'Refining ':'精製 ')+share(2)
}
export function atlas(data,names,land,{key,metric,place=''},en){
  const t=txt(en), m=data[key], world=m.rows.WLD[metric], rows=atlasRows(data,key,metric)
  const unit=key==='REO'?'t REO':'t'
  const total=fmt(world,t)+(world==='NA'?'':' '+unit)
  const name=c=>names[c][+en], max=rows[0][1], shares=finite(world)
  // Use the same denominator for the map and the bars. Never divide by a lower bound.
  const base=shares?world:max
  const limits=shares?[.01,.05,.2]:[.1,.3,.6]
  const band=v=>!finite(v)?0:v===0?1:2+limits.filter(bound=>v/base>=bound).length
  const selected=rows.filter(([,v])=>finite(v)&&v>0).slice(0,5)
  const ratioOf=v=>shares&&finite(v)?(v>0&&v/world<.001?'&lt;0.1':num(100*v/world,1))+'%':'—'
  const noData=t('個別の掲載なし','Not listed separately')
  const detail=(c,v)=>name(c)+' · '+(v===undefined?noData:fmt(v,t))+(finite(v)?' '+unit:'')+(shares&&finite(v)?' · '+ratioOf(v):'')
  const paths=Object.entries(land).map(([code,d])=>
    `<path data-code="${code}" class="level${band(m.rows[code]?.[metric])}" d="${d}" data-info="${detail(code,m.rows[code]?.[metric])}"/>`
  ).join('')
  const options=codes=>codes.map(c=>`<option value="${c}" ${place===c?'selected':''}>${name(c)}</option>`).join('')
  const other=Object.keys(land).filter(c=>!m.rows[c]).sort((a,b)=>name(a).localeCompare(name(b),en?'en':'ja'))
  const choice=place||rows[0][0]
  const [a,b,c]=limits.map(x=>Math.round(x*100))
  const legend=['0 &lt; x &lt; '+a+'%',a+'% ≤ x &lt; '+b+'%',b+'% ≤ x &lt; '+c+'%',c+'% ≤ x']
  const extra=key==='Li'&&metric===0?t('米国の生産量は非開示。世界計も米国分を除く（脚注8）。','US output is withheld and excluded from the total (note 8).'):
    key==='REO'?t('ランタノイドとYを含む酸化物換算。Scの大部分を除く。Nd単体の量には換算できない。','Oxide equivalent, including lanthanides and Y, excluding most Sc. This cannot be assigned to Nd.'):
    ['Pt','Pd'].includes(key)?t('埋蔵量は白金族の合計でしか掲載されていない。','Reserves are reported only for the platinum group.'):
    !shares?t('世界計が下限または不明のため、国別シェアを表示しない。','World total is a lower bound or unavailable. No shares are calculated.'):
    key==='Co'&&metric===0?t('コンゴ民主共和国の74.2%は表の丸め値から再計算。原文の概算73%とは異なる。','The 74.2% for DR Congo uses rounded table values. The source text estimates 73%.'):''
  return `<div class="readout"><strong>${key}　${elements[key][+en]}</strong><span>${categories(en)[metric]} · ${metric===1?t('2026年版','2026 edition'):t('2025年推計','2025 estimate')}</span></div>
  <div class="maprow"><div>
    <svg class="atlas-map" viewBox="0 0 1000 400" role="img" aria-label="${elements[key][+en]} · ${categories(en)[metric]}">${paths}</svg>
    <div class="legend">${[t('数値なし','No numeric value'),'0',...legend].map((v,i)=>`<span><i class="level${i}"></i>${v}</span>`).join('')}</div>
    <p class="minor">${shares?t('地図の色と棒の長さは、原表の世界計に対する各国・地域の割合（x）を示す。','Map colours and bar lengths show each country or territory’s share (x) of the published world total.'):t('地図の色と棒の長さは、国・地域別で最大の','For both colours and bars, the largest reported value sets the scale. ')+name(rows[0][0])+' ('+amount(max)+' '+unit+')'+t(' を100%とした相対値（x）を示す。',' represents 100%. Each value (x) is relative to that maximum.')}</p>
    <div class="place-picker" hidden>
      <label for="place">${t('国・地域を選択','Country or territory')}</label>
      <select name="place" id="place">
        <option value="">${t('自動（公表値が最大の国・地域）','Automatic (highest reported value)')}</option>
        <optgroup label="${t('原表に掲載','Listed in the table')}">${options(rows.map(([c])=>c))}</optgroup>
        <optgroup label="${noData}">${options(other)}</optgroup>
      </select>
    </div>
    <div class="inspect" data-auto="${rows[0][0]}" aria-live="polite">${detail(choice,m.rows[choice]?.[metric])}</div>
    ${key==='Cu'&&metric!==1?`<div class="map-pair">${copperPair(data,choice,en).replaceAll('<','&lt;')}</div>`:''}
  </div><div class="ranking"><small>${t('世界計','World total')}${key==='Li'&&metric===0?t('（米国を除く）',' (excluding the US)'):''}</small><strong>${total}</strong>
    <h3>${shares?t('世界シェアの上位国・地域','Largest shares of the world total'):t('上位の国・地域','Leading countries and territories')}</h3>
    ${selected.map(([code,v])=>`<div data-rank="${code}"><span>${name(code)}</span><b>${shares?ratioOf(v):amount(v)+' '+unit}</b><i><em style="width:${scale(v,base)}%"></em></i></div>`).join('')}
    <p class="minor">${extra}${!shares&&key==='REO'?t(' 世界計は下限値のためシェアは算出しない。',' Shares unavailable for a lower bound.'):''}</p></div></div>
  <details><summary>${t('国・地域別の数値を見る','View country values')}</summary>
  <table><thead><tr><th>${t('国・地域','Country or territory')}</th><th>${unit}</th><th>${t('世界シェア','World share')}</th></tr></thead><tbody>
  ${[...rows,...['OTH','WLD'].filter(c=>m.rows[c]).map(c=>[c,m.rows[c][metric]])].map(([c,v])=>`<tr><td>${name(c)}</td><td>${fmt(v,t)}</td><td>${ratioOf(v)}</td></tr>`).join('')}
  </tbody></table><p class="minor">${t('「—」はシェアを計算できない項目。合計は四捨五入の影響を受ける。','A dash means the share cannot be calculated. Totals are subject to rounding.')}</p></details>
  <a class="source" href="${mcs(m.page)}">${sourceName}, p. ${m.page-4} · World Mine ${key==='Cu'?'and Refinery ':''}Production ${key==='Mn'?'(manganese content) ':''}and Reserves ↗</a>`
}
function rarity(data,key,en){
  const t=txt(en)
  const pointX=x=>42+Math.log10(x*1000)*46
  const pointY=y=>246-Math.log10(y/100)*37
  const grid=Array.from({length:7},(_,i)=>`<path d="M${42+i*46} 24V246 M42 ${246-i*37}H318"/><text x="${42+i*46}" y="263" text-anchor="middle">10<tspan dy="-4" font-size="8">${i-3}</tspan></text><text x="32" y="${250-i*37}" text-anchor="end">10<tspan dy="-4" font-size="8">${i+2}</tspan></text>`).join('')
  // Preserve the measured coordinates and offset labels for neighbouring points.
  const offsets={Li:[-13,-9],Nb:[-22,12],Co:[8,-4],Sn:[-7,-8],Ta:[8,4],V:[7,5],Mn:[-25,-7],
    Pt:[-19,0],Pd:[8,0],Au:[7,4],Ag:[8,4],Mo:[-27,8],Cu:[-25,-4],Zn:[9,-2],Ni:[9,7]}
  const points=chartData(data).toSorted(([a],[b])=>(a===key)-(b===key)).map(([s,{ppm,rows}])=>{
    const [dx,dy]=offsets[s]
    return `<g data-choose="${s}" transform="translate(${pointX(ppm)} ${pointY(rows.WLD[0])})" class="${key===s?'chosen':''}"><circle r="${s===key?4:2.8}"/><text x="${dx}" y="${dy}">${s}</text></g>`
  }).join('')
  const m=data[key]
  return `<div class="scatter"><svg viewBox="0 0 350 290" role="img" aria-label="${t('地殻存在度と鉱山生産量の両対数図','Mine output versus crustal abundance on logarithmic axes')}"><text x="42" y="12">${t('鉱山生産量（t/年）','Mine output (t/year)')}</text><g class="grid">${grid}</g>${points}<text x="180" y="285" text-anchor="middle">${t('地殻存在度（質量ppm）','Crustal abundance (ppm by mass)')}</text></svg>
  <div class="reading"><strong>${key} · ${elements[key][+en]}</strong><p>${m.ppm} ppm</p><p>${amount(m.rows.WLD[0])} t ${key==='Li'?t('（米国除く）','(excl. US)'):''}</p>
  <a href="${mcs(m.page)}">USGS 2026 · p. ${m.page-4} ↗</a>
  <p>${t('縦軸も横軸も1目盛りで10倍。点を選ぶと数値が切り替わる。','Each grid interval spans a factor of ten. Select a point for values.')}</p></div></div>
  <details><summary>${t('全15元素の数値を見る','View all 15 elements')}</summary>
  <table><thead><tr><th>${t('元素','Element')}</th><th>ppm</th><th>2025 (t)</th></tr></thead>
  <tbody>${chartData(data).map(([s,d])=>`<tr><td>${s} · ${elements[s][+en]}</td><td>${d.ppm}</td><td>${amount(d.rows.WLD[0])}${s==='Li'?t('（米国除く）',' (excl. US)'):''}</td></tr>`).join('')}</tbody></table></details>`
}
function reserves(data,{key,growth},en){
  const t=txt(en), r=ratio(data,key),g=growth/100
  const n=Math.ceil(crossing(r,g)-1e-9)
  const progress=y=>{
    const fraction=cumulative(y,g)/r
    // Keep a small overshoot or shortfall visible when rounding to one decimal place.
    const val=num(100*fraction,1)
    const text=val==='100.0' && Math.abs(fraction-1)>1e-9 ? (fraction>1?'&gt;':'&lt;')+'100' : val
    return bar(t(y+'年目','Year '+y),fraction,1.15,text+'%')
  }
  const [p,R]=data[key].rows.WLD
  const compare=ratioKeys(data).sort((a,b)=>ratio(data,b)-ratio(data,a))
  const max=ratio(data,compare[0])
  return `<div class="readout"><strong>${elements[key][+en]} · ${num(r,1)} ${t('年分','years')}</strong><span>${amount(R)} t ÷ ${amount(p)} t/${t('年','year')}</span></div>
  <div class="two"><div><h3>${t('生産量を固定した場合の R/P（年）','R/P at constant production (years)')}</h3>${compare.map(k=>bar(k,ratio(data,k),max,num(ratio(data,k),1),k===key)).join('')}</div>
  <div class="reading"><h3>${t('累積生産量が現在の埋蔵量に届く年','First year cumulative output reaches current reserves')}</h3><strong>${t(n+'年目','Year '+n)}</strong>
  <p>${t('年率 ','Annual growth ')}+${growth}% · ${t('埋蔵量の追加なし','no additions')}</p>
  <div class="crossing">${progress(n-1)}${progress(n)}</div>
  <p>${t('縦線は初期埋蔵量の100%。各年末までの累積生産量が縦線を超える分だけ、計画の達成には追加の埋蔵量が必要になる。','The vertical line marks 100% of initial reserves. Any planned cumulative output beyond that line would require additional reserves.')}</p>
  <a href="${mcs(data[key].page)}">USGS 2026 · p. ${data[key].page-4} ↗</a></div></div>`
}
function companions({key,ppm,recovery},en){
  const t=txt(en),routes=sources[key]
  const names={Te:['テルル','Tellurium'],Se:['セレン','Selenium'],Ag:['銀','Silver'],In:['インジウム','Indium'],Ge:['ゲルマニウム','Germanium'],Ga:['ガリウム','Gallium'],Cd:['カドミウム','Cadmium']}
  const host={Cu:t('銅','Copper'),Zn:t('亜鉛','Zinc'),Al:t('アルミニウム','Aluminium'),Au:t('金','Gold')}[key]
  const [note,ref]={
    Cu:[t('銅を電解精製するときに生じる陽極泥から、テルルを回収できる。','Tellurium can be recovered from the anode slimes left by copper electrorefining.'),193],
    Zn:[t('インジウムの主な供給源は、亜鉛の鉱石に含まれる閃亜鉛鉱だ。','Most indium is recovered from sphalerite, a zinc sulphide mineral.'),103],
    Al:[t('ガリウムの多くは、アルミニウムの原料となるボーキサイトを処理する際に回収される。','Most primary gallium is recovered during the processing of bauxite, an aluminium ore.'),86],
    Au:[t('金鉱山では、金とともに銀も採れることがある。','Some gold mines also produce silver.'),177]
  }[key]
  const total=companionKg(1000,ppm,100),kg=companionKg(1000,ppm,recovery)
  return `<div class="two"><div class="host"><div class="routes"><strong>${key}<small>${host}</small></strong><div>${routes.map(([s,p])=>`<a href="${mcs(p)}"><b>${s}</b> ${names[s][+en]}<small>p. ${p-4} ↗</small></a>`).join('')}</div></div>
  <p class="minor">${note} <a href="${mcs(ref)}">USGS 2026 · p. ${ref-4} ↗</a></p></div>
  <div class="reading"><h3>${t('原料1,000 tからの回収量（試算）','Estimated recovery from 1,000 t of feed')}</h3><strong>${num(kg,2)} kg</strong>
  <p>${t('含有量','Contained')} ${total} kg × ${recovery}%</p>
  <div class="massline"><i style="width:${recovery}%"></i></div>
  <p>${t('未回収','Unrecovered')} ${num(total-kg,2)} kg</p>
  ${key==='Cu'?`<p class="cdte">${t('回収したTeにCdを加えた場合','With enough Cd for all recovered Te')}<br><b>CdTe　${num(cdteKg(kg),2)} kg</b> ${t('（理論量）','(theoretical)')}</p>`:''}
  <p>${t('この試算はどの主産物でも同じ仮定を使う。特定の鉱山や製錬所の実績を示すものではない。','The calculation uses the same assumptions for every host metal. It does not use data from a particular mine or refinery.')}</p></div></div>`
}
function batteries({key,kg},en){
  const t=txt(en), {mass,parts}=composition(key,kg)
  const keys=Object.keys(formulas)
  const formula=Object.entries(formulas[key]).map(([symbol,n])=>symbol+(n===1?'':'<sub>'+(n===1/3?'⅓':n)+'</sub>')).join('')
  return `<div class="readout"><strong>${key} · ${kg} kg</strong><span class="formula">${formula}</span><span>${t('モル質量','Molar mass')}　M ≈ ${num(mass,2)} g/mol</span></div>
  <div class="two"><div><h3>${t('元素別の質量（kg）','Mass per element (kg)')}</h3>${Object.entries(parts).map(([k,x])=>bar(k,x,kg,num(x,2),k==='Co')).join('')}</div>
  <div><h3>${t('同じ質量の活物質に含まれるCo（kg）','Cobalt in '+kg+' kg of each active material (kg)')}</h3>${keys.map(k=>{const v=composition(k,kg).parts.Co||0;return bar(k,v,kg*.22,num(v,2),key===k)}).join('')}<p class="minor">${t('棒の全幅は、元素別の図では活物質の全質量、Coの比較図ではその22%に相当する。','The full bar width represents 100% of the active material’s mass in the element chart and 22% in the cobalt chart.')}</p></div></div>`
}
export function render(id,state,en,data,names,land){
  if(archiveDefaults[id])return archivePlot(id,state,txt(en),land)
  if(comparisonDefaults[id])return comparisonPlot(id,state,txt(en))
  if(evidenceDefaults[id])return evidencePlot(id,state,txt(en))
  if(studyDefaults[id])return studyPlot(id,state,txt(en))
  if(extraDefaults[id])return panel(id,state,en,txt(en))
  if(id==='atlas')return atlas(data,names,land,state,en)
  if(id==='rarity')return rarity(data,state.key,en)
  if(id==='reserves')return reserves(data,state,en)
  if(id==='byproducts')return companions(state,en)
  return batteries(state,en)
}
