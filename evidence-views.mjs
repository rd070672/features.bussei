import {indents,equivalentDiagonal,loadSeries,vickers,fibers,specific,historyTable,datedCount,physicalThickness,solarSeries,outputMW} from './evidence.mjs'

export const evidenceDefaults={
  hardness:{key:'diamond',delta:0},
  'carbon-fiber':{key:'T1000G',quantity:0},
  'element-history':{key:'Nh',year:2004},
  'high-k':{key:'insulator',k:20},
  solar:{key:'all',year:2026}
}
const samples=()=>({diamond:'HSD-1',SCD:'SCD (100)',PCD:'PCD',HSD2:'HSD-2',HSD3:'HSD-3',HSD4:'HSD-4'})
const quantities=t=>[t('引張強度','Tensile strength'),t('引張弾性率','Tensile modulus')]
const parts=t=>({
  silicon:[t('Si · チャネル','Si · Channel'),t('ゲート電圧で、ソースとドレインの間を流れる電流を調節します。','The gate voltage controls current between source and drain.')],
  insulator:[t('Hf系 · ゲート絶縁膜','Hf-based gate dielectric'),t('電極とチャネルを隔て、電界でチャネルの電荷を制御します。','The dielectric separates the gate from the channel. An electric field controls charge in the channel.')],
  gate:[t('金属 · ゲート電極','Metal gate'),t('電圧をかける電極です。2007年1月の発表では金属の種類は非公表です。','This electrode sets the gate voltage. Intel did not name the metals in its January 2007 release.')],
  copper:[t('Cu · 配線','Cu · Interconnect'),t('トランジスタをつなぐ配線です。報告された9層のうち、模式図では1層だけを示します。','Wiring links transistors. One of the nine reported layers is shown.')]
})
const filters=t=>({
  all:t('全記録（面積区分の空欄を含む）','All records, including unclassified areas'),
  da:t('指定照射面積（da）のみ','Designated area (da) only'),
  near:t('da かつ 0.95〜1.05 cm²','da, 0.95 to 1.05 cm²')
})
export function evidenceControls(id,state,t,slider){
  const select=(label,list)=>`<label>${label}<select name="key">${Object.entries(list).map(([k,v])=>`<option value="${k}"${k===state.key?' selected':''}>${v}</option>`).join('')}</select></label>`
  switch(id){
    case 'hardness':return select(t('試料（9.8 N）','Sample at 9.8 N'),samples(t))+slider('delta',t('対角線の変化率（仮定）','Assumed change in diagonal'),'%',-10,10,1)
    case 'carbon-fiber':return select(t('炭素繊維の品種','Carbon fibre grade'),Object.fromEntries(Object.keys(fibers).map(k=>[k,k])))+
      `<div class="f-modes">${quantities(t).map((q,i)=>`<button type="button" name="quantity" value="${i}" aria-pressed="${i===state.quantity}">${q}</button>`).join('')}</div>`
    case 'element-history':return select(t('原子番号と元素名','Atomic number and element'),Object.fromEntries(historyTable.map(r=>[r.key,r.z+' · '+r.key+' '+t(r.ja,r.name)])))+
      slider('year',t('この年まで','Through year'),t('年',''),1669,2010,1)+
      '<div class="year-marks">'+[1669,1869,1900,2004,2010].map(y=>`<button type="button" name="year" value="${y}" aria-pressed="${y===state.year}">${y}</button>`).join('')+'</div>'
    case 'high-k':return select(t('断面のどこを見る？','Layer to highlight'),Object.fromEntries(Object.entries(parts(t)).map(([k,v])=>[k,v[0]])))+
      slider('k',t('絶縁膜の比誘電率 k（仮定）','Assumed dielectric constant k'),'',4,30,1)
    case 'solar':return select(t('比較する面積の条件','Area filter'),filters(t))+slider('year',t('測定年の上限','Last measurement year'),t('年',''),2013,2026,1)
  }
}
export const read=(a,b)=>`<div class="readout"><strong>${a}</strong><span>${b}</span></div>`
export const note=s=>`<div class="lab-note">${s}</div>`
export const plot=(desc,body,h=240)=>`<svg class="lab-plot" role="img" aria-label="${desc}" viewBox="0 0 360 ${h}">${body}</svg>`
const grid=(x,y,xs,ys,f=v=>v)=>`<g class="lab-grid">${xs.map(a=>`<path d="M${x(a)} 25V205"/><text text-anchor="middle" x="${x(a)}" y="222">${f(a)}</text>`).join('')}
  ${ys.map(b=>`<path d="M44 ${y(b)}H339"/><text text-anchor="end" x="37" y="${y(b)+4}">${b}</text>`).join('')}</g>`
export const table=(head,rows)=>`<table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`
export const row=(values,k,current)=>`<tr${k?' data-choose="'+k+'"':''}${k&&k===current?' class="match"':''}><th scope="row">${values[0]}</th>${values.slice(1).map(v=>`<td>${v}</td>`).join('')}</tr>`

function hardness({key,delta},t){
  const label=samples(),f=9.8,d=equivalentDiagonal(f,indents[key][0])
  const diagonal=d*(1+delta/100),hv=vickers(f,diagonal),shift=100*((d/diagonal)**2-1)
  const outline=(a,reference)=>{
    const r=a*5.5
    return `<path d="M-${r} 0L0 -${r}L${r} 0L0 ${r}Z" stroke="var(--${reference?'paint':'pulse'})" stroke-width="${reference?3:2}" ${reference?'fill="var(--soft)"':'fill="none" stroke-dasharray="5 3"'}/>`
  }
  return read(label[key]+t(' · 再計算 ',' · Calculated ')+hv.toFixed(1)+' GPa',t('計算値の変化','Calculated change')+' '+(shift>0?'+':'')+shift.toFixed(1)+'%')+
    `<div class="two lab-pair">${plot(t('平均硬さから逆算した対角線と仮定した対角線','Inferred diagonal and trial diagonal'),
      `<g transform="translate(180 109)">${outline(d,true)}${outline(diagonal,false)}
        <path d="M-${diagonal*5.5} 0H${diagonal*5.5}" stroke="currentColor"/>
        <text y="-10" text-anchor="middle" font-size="16" font-weight="600">${diagonal.toFixed(2)} µm</text></g>
        <path d="M15 225H42" stroke="var(--paint)" stroke-width="3"/><path d="M194 225H222" stroke-dasharray="5 3" stroke="var(--pulse)" stroke-width="2"/>
        <text x="50" y="229">${t('逆算した対角線','Inferred diagonal')}</text><text x="230" y="229">${t('仮定した対角線','Trial diagonal')}</text>`)}
    <div>${table([t('試料','Sample'),'GPa ± SD',t('逆算 µm','Inferred µm')],Object.entries(indents).map(([k,[h,sd]])=>row([label[k],h.toFixed(1)+' ± '+sd.toFixed(1),equivalentDiagonal(f,h).toFixed(2)],k,key)))}
    ${note(t('試験力はすべて9.8 N。実線は平均硬さから逆算した圧痕で、写真の実測値ではない。','All at 9.8 N. The solid outline is inferred from mean hardness. It is not a measured impression.'))}</div></div>`+
    table(['HSD-1 · N',t('平均硬さ（GPa）','Mean hardness (GPa)'),'SD (GPa)'],loadSeries.map(([n,h,sd])=>row([n,h.toFixed(1),sd.toFixed(1)])))
}
function fiber({key,quantity:q},t){
  const unit=q?'GPa':'MPa',label=quantities(t)[q]
  const x=r=>44+(r-1.75)*1475,y=v=>205-v*180/(q?600:8000)
  const text=label+' ('+unit+')'
  const data=Object.entries(fibers)
  const points=data.map(([k,values])=>{
    const right=k==='M60J'||k==='T1000G',selected=key===k
    return `<g data-choose="${k}" transform="translate(${x(values[2])} ${y(values[q])})">
       <circle r="${selected?7:5}" fill="var(--${selected?'pulse':'paint'})" stroke="var(--paper)"/>
       <text x="${right?-10:11}" text-anchor="${right?'end':'start'}" y="4" font-size="13" font-weight="${selected?750:500}">${k}</text></g>`
  }).join('')
  const [s,m]=specific(key)
  return read(key+' · '+fibers[key][q]+' '+unit,t('密度','Density')+' '+fibers[key][2].toFixed(2)+' g/cm³')+
    `<div class="two lab-pair">${plot(text,`<text x="44" y="14">${text}</text>`+
    grid(x,y,[1.75,1.80,1.85,1.90,1.95],q?[0,150,300,450,600]:[0,2000,4000,6000,8000],v=>v.toFixed(2))+points+
    `<text x="190" y="245" text-anchor="middle">${t('密度','Density')} (g/cm³)</text>`,250)}
    <div>${table([t('品種','Grade'),'g/cm³','MPa','GPa'],data.map(([k,[s,m,d]])=>row([k,d.toFixed(2),s,m],k,key)))}
    ${note(`<b>${key}</b> · ${t('比強度','Specific strength')} ${s.toFixed(0)} kN·m/kg<br>${t('比弾性率','Specific modulus')} ${m.toFixed(0)} MN·m/kg<br>${t('100 MPaでのひずみ','Strain at 100 MPa')} ${(10/fibers[key][1]).toFixed(3)}%`)}</div></div>`
}

function periodic({key,year},t){
  const count=datedCount(year),all=datedCount(2010)
  const display=r=>r.year===null?'Ancient':r.year+t('年','')
  const kind=r=>r.year===null?'old':r.year<=year?'past':'future'
  const name=r=>r.z+' · '+t(r.ja,r.name)+' ('+r.key+')'
  const r=historyTable.find(row=>row.key===key)
  const cells=historyTable.map(o=>`<span data-choose="${o.key}" class="${kind(o)}${o===r?' focus':''}" title="${name(o)} · ${display(o)}" style="grid-area:${o.position.join(' / ')}">${o.key}</span>`)
  return read(t(`${year}年までに ${count} / ${all} 元素`,`Through ${year} · ${count} of ${all} dated elements`),name(r)+' · '+display(r))+
    `<div class="chronology" aria-hidden="true">${cells.join('')}<i style="grid-area:6 / 3">*</i><i style="grid-area:7 / 3">**</i><i style="grid-area:8 / 3">*</i><i style="grid-area:9 / 3">**</i></div>
    <div class="era-key"><span class="past">${t('指定年まで','Through selected year')} · ${count}</span><span class="future">${t('指定年より後','Later')} · ${all-count}</span><span class="old">Ancient · ${historyTable.length-all}</span></div>
    <details><summary>${t('118元素を原子番号順に見る','All 118 elements in atomic number order')}</summary>
    ${table([t('原子番号・元素','Number and element'),'YearDiscovered'],historyTable.map(o=>row([name(o),display(o)],o.key,key)))}</details>`
}
function chip({key,k},t){
  const nm=physicalThickness(k)
  const [label,role]=parts(t)[key]
  const group=(id,body)=>`<g data-choose="${id}" class="cross-layer${id===key?' active':''}">${body}</g>`
  const scale=(name,n)=>`<div class="thick-name">${name} <b>${n.toFixed(2)} nm</b></div><div class="thick-line"><i style="width:${n*12.5}%"></i></div>`
  return read(label,t('絶縁膜の計算値','Model dielectric thickness')+' · '+nm.toFixed(2)+' nm')+
    `<div class="two lab-pair">${plot(t('断面の模式図。寸法は任意','Schematic cross-section, not to scale'),
    `<g font-size="14" font-weight="600" text-anchor="middle">
    ${group('copper',`<rect x="20" y="10" width="320" height="32" rx="3"/><text x="180" y="31">Cu · ${t('配線','Interconnect')}</text>`)}
    <path d="M174 42V81H186V42" fill="var(--edge)"/>
    ${group('gate',`<rect x="94" y="80" width="172" height="44" rx="3"/><text x="180" y="107">${t('金属ゲート','Metal gate')}</text>`)}
    ${group('insulator',`<rect x="94" y="129" width="172" height="29" rx="2"/><text x="180" y="149">${t('Hf系絶縁膜','Hf-based dielectric')}</text>`)}
    ${group('silicon',`<rect x="20" y="163" width="320" height="67" rx="3"/><text x="180" y="187">Si · ${t('チャネル','Channel')}</text>`)}
    <g fill="var(--paper)" stroke="var(--edge)"><rect x="24" y="166" width="68" height="34"/><rect x="268" y="166" width="68" height="34"/></g>
    <text x="58" y="188">${t('ソース','Source')}</text><text x="302" y="188">${t('ドレイン','Drain')}</text></g>
    <text x="180" y="251" text-anchor="middle">${t('模式図・縮尺は任意','Schematic, not to scale')}</text>`,258)}
    <div>${role}<div class="lab-note">${t('同じ面積・同じ静電容量での膜厚','Thickness at equal area and capacitance')}
    ${scale('SiO₂ · k = 3.9',1)}${scale(t('仮想膜','Model film')+' · k = '+k,nm)}
    ${t('単層モデル','Single-layer model')} · 1.0 × ${k} / 3.9 ≈ ${nm.toFixed(2)} nm</div></div></div>`
}
function pv({key,year},t){
  const names=[t('ペロブスカイト','Perovskite'),t('ペロブスカイト / Si','Perovskite / Si')]
  const x=y=>44+(y-2013)*295/13,y=e=>205-(e-10)*180/30
  const series=solarSeries(key,year)
  const marks=series.map(({rows,peak},i)=>rows.map(r=>
    `<g transform="translate(${x(r[1])} ${y(r[3])})" fill="var(--${i?'pulse':'paint'})" stroke="var(--paper)" stroke-width="0.6">
    <title>${r[1]} · ${r[6]} · ${r[3]}% (#${r[0]})</title>${i?'<path d="M0 -6L6 0L0 6L-6 0Z"/>':'<circle r="4.6"/>'}
    ${r===peak?'<circle r="9" stroke="currentColor" stroke-width="1" fill="none"/>':''}</g>`).join('')).join('')
  const detail=series.map(({peak:p,rows},i)=>`<div class="pv-max">
    <b><i class="pv${i}">${i?'◆':'●'}</i> ${names[i]} · n = ${rows.length}</b>
    ${p?`<strong>${Number.isInteger(p[3])?p[3].toFixed(1):p[3]}% · ${p[1]}</strong>
    <span>${p[6]} (#${p[0]})<br>${p[4]} cm² · ${p[5]||t('区分不明','unclassified')} · ≈ ${+outputMW(p[3],p[4]).toPrecision(3)} mW</span>`:t('該当記録なし','No matching record')}</div>`).join('')
  const data=series.flatMap(a=>a.rows).sort((a,b)=>b[1]-a[1]||b[0]-a[0])
  const [a,b]=series.map(s=>s.peak)
  const gap=a&&b?t(`最高値の差 ${+(b[3]-a[3]).toFixed(2)} ポイント`,`Difference between peaks · ${+(b[3]-a[3]).toFixed(2)} percentage points`):t('差は計算できません','Gap unavailable')
  return read(gap,filters(t)[key]+' · 2013–'+year)+
    `<div class="two lab-pair">${plot(t('測定年と変換効率','Efficiency by year of measurement'),
    `<text x="44" y="14">${t('変換効率','Efficiency')} (%)</text>`+grid(x,y,[2013,2016,2019,2022,2026],[10,15,20,25,30,35,40])+
    `<path class="cursor-line" d="M${x(year)} 25V205"/>${marks}
    <text x="190" y="245" text-anchor="middle">${t('測定年','Measurement year')}</text>`,252)}
    <div class="pv-panel">${detail}</div></div>
    <details><summary>${t(`抽出した${data.length}件の測定値を見る`,`View ${data.length} matching records`)}</summary>
    ${data.length?table(['ID',t('年','Year'),'%', 'cm²',t('区分','Area type')],data.map(([id,y,i,e,a,d])=>row([`<i class="pv${i}">${i?'◆':'●'}</i> ${id}`,y,e,a,d||'—']))):t('該当記録なし','No matching record')}</details>`
}
const charts={hardness,'carbon-fiber':fiber,'element-history':periodic,'high-k':chip,solar:pv}
export const evidencePlot=(id,state,t)=>charts[id](state,t)
