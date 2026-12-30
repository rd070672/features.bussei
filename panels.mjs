import {num} from './models.mjs'
import {urbanTotals,recovery,share,priceNames,quotes,perGram,properties,slices,change,parts,boardMg} from './materials.mjs'

export const extraDefaults={
 urban:{key:'Au'},phone:{key:'display',grams:10},prices:{key:'Rh',year:2025},magnets:{key:'hc'}
}
export function extraControls(id,{key},en,t,slider){
  const [label,entries]={
    urban:[t('注目する金属・合金','Highlight a material'),recovery],
    phone:[t('部位','Component'),parts],
    prices:[t('推移を見る金属','Price history'),priceNames],
    magnets:[t('磁気特性','Magnetic property'),properties]
  }[id]
  const input=`<label>${label}<select name="key">${Object.entries(entries).map(([k,d])=>`<option value="${k}"${k===key?' selected':''}>${d[+en]}</option>`).join('')}</select></label>`
  if(id==='prices')return input+slider('year',t('比較年','Comparison year'),t('年',''),2021,2025,1)
  if(id==='phone')return input+slider('grams',t('仮定する基板の質量','Assumed circuit board mass'),'g',1,50,1)
  return input
}
function row(label,x,max,text,hot=false){
  return `<div class="meter${hot?' hot':''}"><b>${label}</b><i><em style="width:${100*x/max}%"></em></i><span>${text}</span></div>`
}
const metric=(label,n)=>`<div class="readout"><strong>${label}</strong><span>${n}</span></div>`
function urban({key},en,t){
  const selected=recovery[key]
  const value=n=>en?(n<10?'¥'+num(n*100)+' million':'¥'+num(n/10,2)+' billion'):num(n,1)+'億円'
  const pct=n=>num(n,n<0.01?5:1)+'%'
  const cols=[t('重量の割合','Share of mass'),t('換算額の割合','Share of estimated value')]
  const entries=Object.keys(recovery)
  const name=k=>k==='alloys'?t('合金※','Alloys*'):k
  return metric(selected[+en],num(selected[2])+' kg　/　'+value(selected[3]))+
   `<div class="two">${cols.map((title,i)=>`<div><h3>${title} · ${i===0?num(urbanTotals[0]/1000)+' t':value(urbanTotals[1])}</h3>
     ${entries.slice().sort((a,b)=>share(b,i)-share(a,i)).map(k=>row(name(k),share(k,i),100,pct(share(k,i)),key===k)).join('')}</div>`).join('')}</div>
   <p class="minor">${t('※ステンレス・真鍮。棒の全幅は100%。小さい値は数値表でも確認できる。','*Stainless steel and brass. Full scale is 100%. See the table for small values.')}</p>
   <details><summary>${t('重量と換算額の内訳','Mass and estimated value')}</summary><table>
   <thead><tr><th>${t('区分','Category')}</th><th>kg</th><th>${t('換算額','Value')}</th></tr></thead>
   <tbody>${entries.map(k=>`<tr><td>${recovery[k][+en]}</td><td>${num(recovery[k][2])}</td><td>${value(recovery[k][3])}</td></tr>`).join('')}</tbody></table></details>`
}
function prices({key,year},en,t){
  const i=year-2021,history=quotes[key],v=history[i]
  const estimate=y=>String(y)+(y===2025?t(' 推計',' est.'):'')
  const label=(price,j)=>num(price,j===4?0:2)
  const order=Object.keys(quotes).sort((a,b)=>quotes[b][i]-quotes[a][i])
  const max=Math.max(...Object.values(quotes).flat())
  const unit=t('米ドル／トロイオンス','USD per troy ounce')
  const delta=i>0?change(history[i-1],v):null
  const growth=delta===null?'':t(' · 前年比 ',' · Year-on-year change ')+(delta>0?'+':'')+num(delta,1)+'%'
  return metric(key+' · '+priceNames[key][+en],estimate(year)+'　≈ '+num(perGram(v),2)+' USD/g'+growth)+
    `<div class="two"><div><h3>${key} · ${unit}</h3>${history.map((p,j)=>row(estimate(j+2021),p,max,label(p,j),i===j)).join('')}</div>
    <div><h3>${estimate(year)} · ${unit}</h3>${order.map(k=>row(k,quotes[k][i],max,label(quotes[k][i],i),key===k)).join('')}</div></div>
    <p class="minor">${t('共通の横軸','Common scale')} 0–${num(max,2)} ${unit}　·　1 t ≈ 32,150.7 ${t('トロイオンス','troy ounces')}</p>`
}
function magnets({key},en,t){
  const m=properties[key], [,,symbol,unit,a,b,d]=m
  const labels=[t('処理前','Before'),t('処理後','After')]
  const delta=change(a,b)
  return metric(m[+en]+' '+symbol,'300 K　/　'+(delta>0?'+':'')+num(delta,2)+'%')+
   `<div class="two"><div><h3>${t('磁石全体','Whole magnet')} · ${unit}</h3>
     ${[a,b].map((n,i)=>row(labels[i],n,Math.max(a,b),num(n,d),i===1)).join('')}
     <p class="minor">${t('棒はゼロ起点。全幅は選んだ指標の大きい方の値。','Each bar starts at zero. Full scale is the larger of the pair.')}</p></div>
   <div class="reading"><h3>${t('処理後の固有保磁力の分布','Intrinsic coercivity by slice after treatment')} · kA/m</h3>
   <div class="cuts">${[...'ABCDEFG'].map(k=>`<span class="${slices[k]?'known':''}">${k}</span>`).join('')}</div>
   <div class="slice-labels">${Object.entries(slices).map(([k,v])=>`<b>${k} · ${num(v)}</b>`).join('')}</div>
   <p class="minor">${t('両端が表面側、Dが中央。論文本文に数値のある3切片を示す。','A and G are the outer slices and D is the central one. The paper gives numerical values for these three slices in the text.')}</p></div></div>
   <details><summary>${t('全3指標の測定値','All three measurements')}</summary><table>
    <thead><tr><th>300 K</th><th>${labels[0]}</th><th>${labels[1]}</th></tr></thead>
    <tbody>${Object.values(properties).map(([,,s,u,x,y,n])=>`<tr><td>${s} (${u})</td><td>${num(x,n)}</td><td>${num(y,n)}</td></tr>`).join('')}</tbody></table></details>`
}
function phone({key,grams},en,t){
  const pane=(k,x,y,w,h,inner)=>`<g data-choose="${k}" class="${k===key?'active-part':''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${inner}<text x="${x+w/2}" y="${y+h/2+5}">${parts[k][+en]}</text></g>`
  const range=(a,b)=>num(boardMg(grams,a),2)+'–'+num(boardMg(grams,b),2)+' mg'
  return `<div class="handset"><svg viewBox="0 0 322 252" aria-hidden="true">
  <rect class="shell" x="4" y="5" width="144" height="242" rx="16"/><rect class="shell" x="174" y="5" width="144" height="242" rx="16"/>
  <path d="M60 15h32M60 237h32M181 120h-39" stroke="currentColor" stroke-dasharray="4 2"/>
  ${pane('display',12,25,128,202,'<path d="M22 65l30-30M22 80l45-45"/>')}
  ${pane('board',182,13,128,70,'<path d="M196 35V22h20v9h22M274 65h27v-40h-13"/>')}
  ${pane('cell',182,88,128,94,'<path d="M195 102h10m-5-5v10m85-5h10"/>')}
  ${pane('motor',182,187,128,52,'')}</svg>
  <div>${metric(parts[key][+en],t('材料の使用例','Example materials'))}
   ${parts[key][2].map(([s,ja,eng])=>`<div class="use"><b>${s}</b><span>${en?eng:ja}</span></div>`).join('')}</div></div>
   <div class="reading board"><h3>${t('携帯電話の基板','Phone circuit board')} · ${grams} g</h3><b>Au　${range(.009,.017)}</b><b>Ag　${range(.25,.79)}</b></div>`
}
export function panel(id,state,en,t){
  return {urban,prices,magnets,phone}[id](state,en,t)
}
