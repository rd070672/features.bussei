import {instrument} from './numbers-models.mjs'

// Stable one-based source keys, renumbered for display by first appearance.
export function storyKit(t,sources){
  const ref=key=>{
    const [url,label]=sources[key-1]||[]
    if(!url)throw Error('Undefined source '+key)
    return '<a href="'+url+'">'+label+'</a>'
  }
  const cite=keys=>keys.map(ref).join(' · ')
  const fig=(n,title,body,caption,keys)=>
    `<figure class="measure-fig" id="${n===1?'figure':'fig-'+n}" aria-labelledby="m-title-${n}"><h3 id="m-title-${n}">${title}</h3>${body}<figcaption>${caption}<span class="refs">${cite(keys)}</span></figcaption></figure>`
  const eq=(alt,math)=>`<math display="block" aria-label="${alt}">${math}</math>`
  const table=(headers,rows)=>`<table class="measure-table"><thead><tr>${headers.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(([label,...values])=>'<tr><th scope="row">'+label+'</th>'+values.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>`
  function controls(kind,inputs,labels){
    const start=instrument(kind,...inputs.map(r=>r[4]))
    return `<div data-instrument="${kind}"><fieldset hidden><legend>${t('条件を変えて試算','Explore a scenario')}</legend>${inputs.map(([label,min,max,step,v,unit])=>`<label>${label} <b>${v} ${unit}</b><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-unit="${unit}" aria-label="${label} (${unit})"></label>`).join('')}<button type="button">${t('初期値に戻す','Reset')}</button></fieldset><div class="measure-readout">${labels.map((label,i)=>`<div>${label}<output aria-label="${label}">${start[i]}</output></div>`).join('')}</div></div>`
  }
  function story({text,refs,heading,summary,parts,primary,panels,equations,see}){
    const [[lead],...lines]=text.map(row=>row.map(pair=>t(...pair)))
    const sections=lines.map(([title,p,q],j)=>{
      const [a,b]=refs[j+1]
      return [title,p,cite(a),q+(equations[j+1]||''),cite(b)]
    })
    const body=[cite(refs[0]),primary,...sections.flatMap(([,p,a,q,b],j)=>[a,b,panels[j]||''])].join('')
    const ordered=sources.map((_,i)=>ref(i+1)).sort((a,b)=>body.indexOf(a)-body.indexOf(b))
    if(!body.includes(ordered[0]))throw Error('Uncited source in '+heading)
    return {lead,sections,parts,refs:cite(refs[0]),credit:cite(refs[0]),checked:'2026-12-31',
      sources:ordered.join('<br>'),question:summary,figure:heading,primary,panels,see}
  }
  return {fig,eq,table,controls,story}
}
