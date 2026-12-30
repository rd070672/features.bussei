import {num} from './models.mjs'
import {wires,fits,conductivity,transitions,awards,paths,prizeURL,synthesis} from './physics.mjs'

export const studyDefaults={
  wire:{key:'resistance',area:10,length:100},thermal:{key:'cu300',kelvin:10},
  superconductivity:{key:'la'},nobel:{key:'tunnel'},discovery:{key:'targets'}
}
const materials=t=>({
  cu300:t('無酸素銅','OFHC copper')+' · RRR 300',cu50:t('無酸素銅','OFHC copper')+' · RRR 50',
  al:t('アルミ合金 6061-T6','6061-T6 aluminium'),ss:t('ステンレス鋼 304','304 stainless steel')
})
const sets=t=>({targets:t('すべての目標物質','All targets'),flagged:t('自動判定で成功','Automated positive calls')})
export function studyControls(id,state,t,slider){
  const pick=(title,options)=>`<label>${title}<select name="key">${Object.entries(options).map(([k,label])=>`<option value="${k}"${k===state.key?' selected':''}>${label}</option>`).join('')}</select></label>`
  if(id==='wire')return pick(t('そろえる条件','Match the wires by'),{
    resistance:t('直流抵抗','DC resistance'),area:t('断面積','Cross-sectional area'),mass:t('質量','Mass')
  })+slider('area',t('銅線の断面積','Copper cross-section'),'mm²',1,50,1)+slider('length',t('長さ','Wire length'),'m',10,500,10)
  if(id==='thermal')return pick(t('注目する材料','Highlight a material'),materials(t))+slider('kelvin',t('温度','Temperature'),'K',4,300,1)
  if(id==='superconductivity')return pick(t('公表年と材料','Year and material'),Object.fromEntries(Object.entries(transitions).map(([k,[y,m]])=>[k,y+' · '+m])))
  if(id==='nobel')return pick(t('研究テーマ','Research theme'),Object.fromEntries(Object.entries(paths).map(([k,[ja,en]])=>[k,t(ja,en)])))
  return pick(t('割合の分母','Denominator'),sets(t))
}
const metric=(a,b)=>`<div class="readout"><strong>${a}</strong><span>${b}</span></div>`
function wire({key,area,length},t){
  const pair=wires(key,area,length),[cu,al]=pair
  const ratio=al.mass/cu.mass
  const name=[t('銅','Copper'),t('アルミ','Aluminium')]
  const rules=[
    [t('断面積','Area'),'area','mm²',2],[t('直径','Diameter'),'diameter','mm',2],
    [t('直流抵抗','DC resistance'),'resistance','Ω',4],[t('質量','Mass'),'mass','kg',3]
  ]
  const cross=pair.map(({diameter},i)=>{
    const r=54*diameter/Math.max(cu.diameter,al.diameter)
    return `<g transform="translate(${i?241:79} 71)" class="metal${i}"><circle r="${r}"/>
    <path d="M${-r} 0H${r} M${-r} -5v10 M${r} -5v10"/>
    <text y="79">${i?'Al':'Cu'} · ${num(diameter,2)} mm</text></g>`
  }).join('')
  return metric(t('アルミの質量は銅の','Aluminium mass relative to copper · ')+num(100*ratio,1)+'%',length+' m · 20 °C')+
  `<div class="two lab-pair">
    <svg class="wire-plot" viewBox="0 0 320 165" aria-hidden="true">${cross}</svg>
    <table class="wire-table"><thead><tr><th>${t('比較項目','Property')}</th><th>${name[0]}</th><th>${name[1]}</th></tr></thead><tbody>
    ${rules.map(([label,field,u,d])=>`<tr class="${key===field?'match':''}"><th scope="row">${label} <small>${u}</small></th>${pair.map(s=>`<td>${num(s[field],d)}</td>`).join('')}</tr>`).join('')}
    </tbody></table>
  </div><p class="lab-note">${t('金属代が等しくなるアルミの1 kg当たりの単価は、銅の約','For equal metal cost, the price per kilogram of aluminium would need to be about ')}<b>${num(1/ratio,2)}${t('倍',' times')}</b>${t('。加工費は含まない。',' the copper price. Processing costs are excluded.')}</p>`
}

const tick=(x,y,label,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${label}</text>`
const points=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(' ')
const kValue=x=>num(x,x>=100?1:x>=1?2:3)
function thermal({key,kelvin:T},t){
  const labels=materials(t), keys=Object.keys(fits)
  const x=v=>46+298*Math.log(v/4)/Math.log(75)
  const y=k=>234-203*Math.log(k/.2)/Math.log(50000)
  const ts=[4,10,20,50,100,200,300]
  const axes=ts.map(v=>`<path d="M${x(v)} 31V234"/>`+tick(x(v),251,v)).join('')+
    [1,10,100,1000,10000].map(v=>`<path d="M46 ${y(v)}H344"/>`+tick(40,y(v)+4,num(v),'end')).join('')
  const series=k=>{
    const i=keys.indexOf(k)
    const d=points(150,j=>{
      const a=4*75**(j/149)
      return (j?'L':'M')+x(a).toFixed(2)+' '+y(conductivity(k,a)).toFixed(2)
    })
    return `<g class="line${i}${key===k?' current':''}" data-choose="${k}"><path d="${d}"/><circle cx="${x(T)}" cy="${y(conductivity(k,T))}" r="${key===k?4.7:3.2}"/></g>`
  }
  return metric(labels[key],T+' K · '+kValue(conductivity(key,T))+' W/(m·K)')+
  `<div class="two lab-pair">
   <svg class="lab-plot heat-plot" viewBox="0 0 365 282" role="img" aria-label="${t('4〜300 Kの熱伝導率、両対数表示','Thermal conductivity from 4 to 300 K on logarithmic axes')}">
    ${tick(46,16,'k · W/(m·K)','start')}<g class="lab-grid">${axes}</g>${tick(194,276,t('温度 T（K）','Temperature T (K)'))}
    <path class="cursor-line" d="M${x(T)} 31V234"/>${[...keys.filter(k=>k!==key),key].map(series).join('')}
   </svg>
   <div><h3>${T} K · W/(m·K)</h3>
   ${keys.map((k,i)=>`<div data-choose="${k}" class="lab-key line${i}${k===key?' match':''}"><i></i><span>${labels[k]}</span><b>${kValue(conductivity(k,T))}</b></div>`).join('')}
   <p class="lab-note">${t('銅の熱伝導率の比','Copper conductivity ratio')}<br>RRR 300 / RRR 50 = <b>${num(conductivity('cu300',T)/conductivity('cu50',T),2)}</b></p></div>
  </div>
  <details><summary>${t('代表温度での値','Values at selected temperatures')} · W/(m·K)</summary>
  <table><thead><tr><th>K</th><th>Cu 300</th><th>Cu 50</th><th>6061-T6</th><th>304</th></tr></thead><tbody>
   ${[4,10,20,77,100,200,300].map(a=>`<tr><th scope="row">${a}</th>${keys.map(k=>`<td>${kValue(conductivity(k,a))}</td>`).join('')}</tr>`).join('')}
  </tbody></table><p class="minor">${t('Cuの数字はRRR。','Numbers after Cu indicate RRR.')}</p></details>`
}
function superconductivity({key},t){
  const [year,name,T,P,ref,doi]=transitions[key]
  const press=p=>p?'≈ '+p+' GPa':t('常圧','Ambient pressure')
  const x=a=>34+289*(a-1985)/36,y=b=>221-185*b/275
  const marks=Object.entries(transitions).map(([k,[a,s,b,p]])=>{
    const c=k===key,high=!!p
    return `<g transform="translate(${x(a)} ${y(b)})" class="tc-mark line${high?2:0}" data-choose="${k}">
     <circle r="15" fill="transparent"/>
     ${c?'<circle r="11" stroke="currentColor" fill="none"/>':''}
     ${high?'<path d="M0 -7 7 0 0 7 -7 0Z" fill="var(--series)"/>':'<circle r="6" fill="var(--series)"/>'}
     ${k==='ybc'?`<path d="M0 0V${y(80)-y(93)}h4h-8" stroke="var(--series)" stroke-width="2"/>`:''}
     ${tick(high?-14:12,4,b+' K',high?'end':'start')}
    </g>`
  }).join('')
  const grid=[0,50,100,150,200,250].map(v=>`<path d="M34 ${y(v)}H330"/>`+tick(28,y(v)+4,v,'end')).join('')+
    [1990,2000,2010,2020].map(v=>`<path d="M${x(v)} 36V221"/>`+tick(x(v),239,v)).join('')
  return metric(year+' · '+name,T+' K (≈ '+num(T-273.15)+' °C) · '+press(P))+
  `<div class="two lab-pair">
  <div><svg viewBox="0 0 352 266" class="lab-plot" role="img" aria-label="${t('5報の公表年と臨界温度','Critical temperature by publication year')}">
    ${tick(34,17,t('臨界温度（K）','Critical temperature (K)'),'start')}<g class="lab-grid">${grid}</g>${marks}${tick(183,262,t('公表年','Publication year'))}
  </svg><p class="minor">● ${t('常圧','Ambient pressure')}　◆ ${t('高圧','High pressure')}</p></div>
  <div><table><thead><tr><th>${t('年・材料','Year · system')}</th><th>K</th><th>${t('圧力','Pressure')}</th></tr></thead><tbody>
  ${Object.entries(transitions).map(([k,[a,s,b,p]])=>`<tr class="${key===k?'match':''}" data-choose="${k}"><th scope="row">${a} · ${s}</th><td>${b}</td><td>${p?'≈ '+p+' GPa':t('常圧','Ambient')}</td></tr>`).join('')}
  </tbody></table>
  <p class="minor">${t('選択した報告','Selected study')} · <a href="https://doi.org/${doi}">${ref} ↗</a></p></div></div>`
}

function nobel({key},t){
  const [ja,en,years]=paths[key]
  return metric(t(ja,en),years.join(' → '))+
    `<div class="award-path">${years.map(year=>{
      const [jp,eng,people,desc,detail]=awards[year]
      return `<div><a href="${prizeURL(year)}">${year} ↗</a><div><h3>${t(jp,eng)}</h3>
        <p class="minor">${people.join(' · ')}</p><p>${t(desc,detail)}</p></div></div>`
    }).join('')}</div>`
}
function discovery({key},t){
  const count=synthesis[key],{confirmed,flagged,targets}=synthesis
  const names=[t('再解析で確認','Confirmed on review'),t('XRDだけでは判定保留','Inconclusive by XRD'),t('自動判定で成功とされなかった物質','No automated positive call')]
  const bins=[confirmed,flagged-confirmed,targets-flagged]
  const grid=points(targets,i=>`<span class="bin${i<confirmed?0:i<flagged?1:2}${i>=count?' excluded':''}"></span>`)
  return metric(confirmed+' / '+count+' = '+num(100*confirmed/count,1)+'%',sets(t)[key])+
    `<div class="two lab-pair"><div>
     <div class="lab-cells" aria-hidden="true">${grid}</div>
     <p class="minor">${t('1マスが1物質。','One square per material.')} ${key==='flagged'?t('薄い17マスは分母に含めない。','The 17 faded squares are outside this denominator.'):t('全57マスが分母。','All 57 squares enter the denominator.')}</p>
     </div><div>${names.map((n,i)=>`<div class="lab-key"><i class="bin${i}${i===2&&key==='flagged'?' excluded':''}"></i><span>${n}${i===2&&key==='flagged'?t('（対象外）',' (excluded)'):''}</span><b>${bins[i]}</b></div>`).join('')}
      <p class="lab-note">${key==='flagged'?t('自動判定で成功とされた40件のうち、再解析で確認できた割合。','Among 40 automated positive calls, the fraction confirmed on review.'):t('合成を目指した57物質のうち、目的相の生成を確認できた割合。','Among 57 targets, the fraction whose presence was confirmed.')}</p></div>
    </div>`
}
export function studyPlot(id,state,t){
  return {wire,thermal,superconductivity,nobel,discovery}[id](state,t)
}
