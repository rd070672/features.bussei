import {extraDefaults,extraControls,panel} from './panels.mjs'
import {elements,metals,finite,amount,num,ratioKeys,ratio,cumulative,crossing,companionKg,composition,formulas,chartData,sources,mcs,sourceName} from './models.mjs'

export const defaults={
  atlas:{key:'Cu',metric:0},rarity:{key:'Ta'},reserves:{key:'Cu',growth:2},
  byproducts:{key:'Cu',ppm:10,recovery:60},batteries:{key:'NMC811',kg:100},...extraDefaults
}
const txt=(en)=> (ja,english)=>en?english:ja
const scale=(a,m)=>100*a/m
const bar=(label,x,max,caption,active=false)=>`<div class="bar${active?' hot':''}"><b>${label}</b><i><em style="width:${scale(x,max)}%"></em></i><span>${caption}</span></div>`
const fmt=(v,t)=>finite(v)?amount(v):v===null?t('白金族合計のみ','PGM total only'):v[0]==='>'?'&gt;'+amount(Number(v.slice(1))):({W:t('非開示','Withheld'),NA:t('値なし','N/A'),Small:t('少量','Small')})[v]
const categories=(en)=>en?['Mine output','Reserves','Refinery output']:['鉱山生産量','埋蔵量','精製量']
export function controls(id,state,en,data){
  const t=txt(en)
  function select(label,keys){
    return `<label>${label}<select name="key">${keys.map(k=>`<option value="${k}"${k===state.key?' selected':''}>${elements[k]?k+' · '+elements[k][+en]:k==='Al'?t('Al · ボーキサイト','Al · Bauxite'):k}</option>`).join('')}</select></label>`
  }
  const slider=(name,label,unit,min,max,step)=>`<label class="sliding">${label}<output for="${name}">${state[name]} ${unit}</output><input id="${name}" name="${name}" type="range" value="${state[name]}" min="${min}" max="${max}" step="${step}" data-unit="${unit}" aria-valuetext="${state[name]} ${unit}"></label>`
  if(extraDefaults[id])return extraControls(id,state,en,t,slider)
  if(id==='atlas'){
    const grid=metals.map(k=>{
      const [ja,eng,z,period,group]=elements[k]
      return `<button type="button" name="key" value="${k}" title="${en?eng:ja}" aria-label="${k} ${en?eng:ja}" aria-pressed="${state.key===k}" style="grid-row:${period?period-1:1};grid-column:${group||'5 / span 5'}">${z?'<small>'+z+'</small>'+k:t('希土類合計','Rare earths')}</button>`
    }).join('')
    return `<div class="periods" role="group" aria-label="${t('元素を選択','Select an element')}">${grid}</div><div class="tabs">${categories(en).map((c,i)=>`<button type="button" name="metric" value="${i}" aria-pressed="${state.metric===i}" ${i===2&&state.key!=='Cu'?'disabled':''}>${c}${i===2?' · Cu':''}</button>`).join('')}</div>`
  }
  if(id==='rarity')return select(t('注目する元素','Highlight'),chartData(data).map(([k])=>k))
  if(id==='reserves')return select(t('元素','Element'),ratioKeys(data))+slider('growth',t('年間増加率','Annual growth'),'%',0,5,.5)
  if(id==='batteries')return select(t('正極活物質','Cathode'),Object.keys(formulas))+slider('kg',t('活物質の質量','Active mass'),'kg',10,1000,10)
  return select(t('主な金属','Host'),Object.keys(sources))+slider('ppm',t('仮定した品位','Assumed grade'),'ppm',1,100,1)+slider('recovery',t('仮定した回収率','Assumed recovery'),'%',0,100,5)
}
export function atlasRows(data,key,metric){
  const rows=Object.entries(data[key].rows).map(([code,row])=>[code,row[metric]])
  return rows.filter(([c])=>c!=='OTH'&&c!=='WLD').sort((a,b)=>(finite(b[1])?b[1]:-1)-(finite(a[1])?a[1]:-1))
}
export function atlas(data,names,land,{key,metric},en){
  const t=txt(en), m=data[key], world=m.rows.WLD[metric], rows=atlasRows(data,key,metric)
  const unit=key==='REO'?'t REO':'t'
  const total=fmt(world,t)+(world==='NA'?'':' '+unit)+(key==='Li'&&metric===0?t('（米国除く）',' (excl. US)'):'')
  const name=c=>names[c][+en], max=rows[0][1], shares=finite(world)
  const band=v=>!finite(v)?0:v===0?1:v/max<.1?2:v/max<.3?3:v/max<.6?4:5
  const selected=rows.filter(([,v])=>finite(v)&&v>0).slice(0,5)
  const ratioOf=v=>shares&&finite(v)?(v>0&&v/world<.0005?'&lt;0.1':num(100*v/world,1))+'%':'—'
  const detail=(c,v)=>name(c)+' · '+fmt(v,t)+(finite(v)?' '+unit:'')+(shares&&finite(v)?' · '+ratioOf(v):'')
  const paths=Object.entries(land).map(([code,d])=>{
    const value=m.rows[code]?.[metric]
    const a=value===undefined?` data-info="${t('個別の掲載値なし','No individual value reported')}"`:` data-info="${detail(code,value)}"`
    return `<path data-code="${code}" class="level${band(value)}" d="${d}"${a}/>`
  }).join('')
  const extra=key==='Li'&&metric===0?t('米国の生産量は非開示。世界計も米国分を除く（脚注8）。','US output is withheld and excluded from the total (note 8).'):
    key==='REO'?t('ランタノイドとYを含む酸化物換算。Scの大部分を除く。Nd単体の量には換算できない。','Oxide equivalent, including lanthanides and Y, excluding most Sc. This cannot be assigned to Nd.'):
    ['Pt','Pd'].includes(key)?t('埋蔵量は白金族の合計でしか掲載されていない。','Reserves are reported only for the platinum group.'):
    !shares?t('世界計が下限または不明のため、国別シェアを表示しない。','World total is a lower bound or unavailable. No shares are calculated.'):
    key==='Co'&&metric===0?t('コンゴ民主共和国の74.2%は表の丸め値から再計算。原文の概算73%とは異なる。','The 74.2% for DR Congo uses rounded table values. The source text estimates 73%.'):''
  return `<div class="readout"><strong>${key}　${elements[key][+en]}</strong><span>${categories(en)[metric]} · ${metric===1?t('2026年版','2026 edition'):t('2025年推計','2025 estimate')}</span></div>
  <div class="maprow"><div>
    <svg class="atlas-map" viewBox="0 0 1000 400" role="img" aria-label="${elements[key][+en]} · ${categories(en)[metric]}">${paths}</svg>
    <div class="legend">${[t('個別値なし','No figure'),'0','&lt;10%','10–&lt;30%','30–&lt;60%','≥60%'].map((v,i)=>`<span><i class="level${i}"></i>${v}</span>`).join('')}</div>
    <p class="minor">${t('色は掲載国・地域の最大値を100%とした比。区間は正の値に適用。','Colour is relative to the largest listed country or territory. Bins apply to positive values.')}</p>
    <div class="inspect">${detail(...rows[0])}</div>
  </div><div class="ranking"><small>${t('世界計','World total')}</small><strong>${fmt(world,t)}${world==='NA'?'':' '+unit}</strong>
    <h3>${shares?t('上位の国・地域と世界シェア','World shares by country or territory'):t('上位の国・地域','Leading countries and territories')}</h3>
    ${selected.map(([code,v])=>`<div><span>${name(code)}</span><b>${shares?ratioOf(v):amount(v)+' '+unit}</b><i><em style="width:${scale(v,shares?world:max)}%"></em></i></div>`).join('')}
    <p class="minor">${extra}${!shares&&key==='REO'?t(' 世界計は下限値のためシェアは算出しない。',' Shares unavailable for a lower bound.'):''}</p></div></div>
  <details><summary>${t('国・地域別の数値を見る','View country values')}</summary>
  <table><thead><tr><th>${t('国・地域','Country or territory')}</th><th>${unit}</th><th>${t('世界シェア','World share')}</th></tr></thead><tbody>
  ${[...rows,...['OTH','WLD'].filter(c=>m.rows[c]).map(c=>[c,m.rows[c][metric]])].map(([c,v])=>`<tr><td>${name(c)}</td><td>${fmt(v,t)}</td><td>${ratioOf(v)}</td></tr>`).join('')}
  </tbody></table><p class="minor">${t('世界計','World total')} · ${total}</p></details>
  <a class="source" href="${mcs(m.page)}">${sourceName}, p. ${m.page-4} · World Mine ${key==='Cu'?'and Refinery ':''}Production ${key==='Mn'?'(manganese content) ':''}and Reserves ↗</a>`
}
function rarity(data,key,en){
  const t=txt(en)
  const pointX=x=>42+Math.log10(x*1000)*46
  const pointY=y=>246-Math.log10(y/100)*37
  const grid=Array.from({length:7},(_,i)=>`<path d="M${42+i*46} 24V246 M42 ${246-i*37}H318"/><text x="${42+i*46}" y="263" text-anchor="middle">10<tspan dy="-4" font-size="8">${i-3}</tspan></text><text x="32" y="${250-i*37}" text-anchor="end">10<tspan dy="-4" font-size="8">${i+2}</tspan></text>`).join('')
  const points=chartData(data).map(([s,{ppm,rows}])=>{
    const dx={Li:-21,Nb:-20,Co:9,Sn:-19,Ta:7,V:7,Mn:-22,Pt:-17,Pd:7}[s]
    const dy={Li:-5,Nb:13,Co:-9,Sn:-6,Ta:4,V:4,Mn:-6,Pt:-6,Pd:-4}[s]
    return `<g data-choose="${s}" transform="translate(${pointX(ppm)} ${pointY(rows.WLD[0])})" class="${key===s?'chosen':''}"><circle r="${s===key?6:4}"/><text x="${dx}" y="${dy}">${s}</text></g>`
  }).join('')
  const m=data[key]
  return `<div class="scatter"><svg viewBox="0 0 350 290" role="img" aria-label="${t('地殻存在度と鉱山生産量の両対数図','Crustal abundance against mine production on log scales')}"><text x="42" y="12">${t('鉱山生産量（t/年）','Mine output (t/year)')}</text><g class="grid">${grid}</g>${points}<text x="180" y="285" text-anchor="middle">${t('地殻存在度（質量ppm）','Crustal abundance (ppm by mass)')}</text></svg>
  <div class="reading"><strong>${key} · ${elements[key][+en]}</strong><p>${m.ppm} ppm</p><p>${amount(m.rows.WLD[0])} t ${key==='Li'?t('（米国除く）','(excl. US)'):''}</p>
  <a href="${mcs(m.page)}">USGS 2026 · p. ${m.page-4} ↗</a>
  <p>${t('縦横ともに1目盛で10倍。点を選ぶと数値が切り替わる。','Each grid interval spans a factor of ten. Select a point for values.')}</p></div></div>
  <details><summary>${t('全9元素の数値を見る','View all nine elements')}</summary>
  <table><thead><tr><th>${t('元素','Element')}</th><th>ppm</th><th>2025 (t)</th></tr></thead>
  <tbody>${chartData(data).map(([s,d])=>`<tr><td>${s} · ${elements[s][+en]}</td><td>${d.ppm}</td><td>${amount(d.rows.WLD[0])}${s==='Li'?t('（米国除く）',' (excl. US)'):''}</td></tr>`).join('')}</tbody></table></details>`
}
function reserves(data,{key,growth},en){
  const t=txt(en), r=ratio(data,key),g=growth/100
  const n=crossing(r,g)
  const [p,R]=data[key].rows.WLD
  const compare=ratioKeys(data).sort((a,b)=>ratio(data,b)-ratio(data,a))
  const max=ratio(data,compare[0])
  return `<div class="readout"><strong>${elements[key][+en]} · ${num(r,1)} ${t('年分','years')}</strong><span>${amount(R)} t ÷ ${amount(p)} t/${t('年','year')}</span></div>
  <div class="two"><div><h3>${t('生産量を固定した場合の R/P（年）','R/P at constant production (years)')}</h3>${compare.map(k=>bar(k,ratio(data,k),max,num(ratio(data,k),1),k===key)).join('')}</div>
  <div class="reading"><h3>${t('累積生産量が現在の埋蔵量に届く年','First year cumulative output reaches current reserves')}</h3><strong>${t('第','Year ')}${Math.ceil(n-1e-9)}${t('年目','')}</strong>
  <p>${t('年率 ','Annual growth ')}+${growth}% · ${t('埋蔵量の追加なし','no additions')}</p>
  ${[Math.ceil(n-1e-9)-1,Math.ceil(n-1e-9)].map(y=>bar(y+t('年目',' y'),cumulative(y,g)/r,1.15,num(100*cumulative(y,g)/r,1)+'%')).join('')}
  <p>${t('棒は計画上の累積生産量を初期埋蔵量で割った値。100%を超える部分も計画に含めた。','The two bars show cumulative planned output divided by initial reserves, including any overshoot.')}</p>
  <a href="${mcs(data[key].page)}">USGS 2026 · p. ${data[key].page-4} ↗</a></div></div>`
}
function companions({key,ppm,recovery},en){
  const t=txt(en),routes=sources[key]
  const names={Te:['テルル','Tellurium'],Se:['セレン','Selenium'],Ag:['銀','Silver'],In:['インジウム','Indium'],Ge:['ゲルマニウム','Germanium'],Ga:['ガリウム','Gallium'],Cd:['カドミウム','Cadmium']}
  const host={Cu:t('銅','Copper'),Zn:t('亜鉛','Zinc'),Al:t('ボーキサイト','Bauxite'),Au:t('金','Gold')}[key]
  const total=companionKg(1000,ppm,100),kg=companionKg(1000,ppm,recovery)
  return `<div class="two"><div class="routes"><strong>${key}<small>${host}</small></strong><div>${routes.map(([s,p])=>`<a href="${mcs(p)}"><b>${s}</b> ${names[s][+en]}<small>p. ${p-4} ↗</small></a>`).join('')}</div></div>
  <div class="reading"><h3>${t('仮想の原料1,000 tからの回収量','Recovery from 1,000 t of hypothetical feed')}</h3><strong>${num(kg,2)} kg</strong>
  <p>${t('含有量','Contained')} ${total} kg × ${recovery}%</p>
  <div class="massline"><i style="width:${recovery}%"></i></div>
  <p>${t('未回収','Unrecovered')} ${num(total-kg,2)} kg</p>
  <p>${t('金属の選択は関係図だけを変更する。計算は共通の仮定で、特定の鉱山や製錬所の実績を表さない。','Selecting a host changes only the diagram. The independent mass balance uses assumptions, not plant data.')}</p></div></div>`
}
function batteries({key,kg},en){
  const t=txt(en), {mass,parts}=composition(key,kg)
  const keys=Object.keys(formulas)
  return `<div class="readout"><strong>${key} · ${kg} kg</strong><span>${t('モル質量','Molar mass')} ≈ ${num(mass,2)} g/mol</span></div>
  <div class="two"><div><h3>${t('元素別の質量（kg）','Mass per element (kg)')}</h3>${Object.entries(parts).map(([k,x])=>bar(k,x,kg,num(x,2),k==='Co')).join('')}</div>
  <div><h3>${t('活物質の質量をそろえたときのCo（kg）','Cobalt for equal active mass (kg)')}</h3>${keys.map(k=>{const v=composition(k,kg).parts.Co||0;return bar(k,v,kg*.22,num(v,2),key===k)}).join('')}<p class="minor">${t('それぞれの棒はゼロ起点。上限は元素別では全質量、Co比較では全質量の22%。','Both scales start at zero and extend to 100% and 22% of active mass respectively.')}</p></div></div>`
}
export function render(id,state,en,data,names,land){
  if(extraDefaults[id])return panel(id,state,en,txt(en))
  if(id==='atlas')return atlas(data,names,land,state,en)
  if(id==='rarity')return rarity(data,state.key,en)
  if(id==='reserves')return reserves(data,state,en)
  if(id==='byproducts')return companions(state,en)
  return batteries(state,en)
}
