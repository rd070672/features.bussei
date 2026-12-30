// All comparisons have text equivalents. Radio controls only switch measured
// series or declared model assumptions, and work without JavaScript.
export const formula=(label,math)=>`<math display="block" aria-label="${label}">${math}</math>`
export const fraction=(a,b)=>`<mfrac><mrow>${a}</mrow><mrow>${b}</mrow></mfrac>`
export const sub=(x,j)=>`<msub><mi>${x}</mi><mi>${j}</mi></msub>`
export const sup=(x,j)=>`<msup><mi>${x}</mi><mn>${j}</mn></msup>`
export const digits=(v,d=0)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
export function columns(labels,rows){
  const row=(a,i)=>`<tr>${a.map((v,j)=>i&&j?`<td>${v}</td>`:`<th scope="${i?'row':'col'}">${v}</th>`).join('')}</tr>`
  return `<div class="ore-table"><table><thead>${row(labels,0)}</thead><tbody>${rows.map((r,k)=>row(r,k+1)).join('')}</tbody></table></div>`
}
export function bars(rows,max,dec=0,unit=''){
  return `<div class="ore-bars">${rows.map(([title,value,highlight,label])=>{
    if(!(value>=0&&value<=max&&max>0))throw Error('Scale error '+title+' '+value)
    return `<div class="strip${highlight?' warm':''}"><span>${title}</span><i><b style="width:${value*100/max}%"></b></i><strong>${label??digits(value,dec)+unit}</strong></div>`
  }).join('')}</div>`
}
export function modes(name,label,sets){
  return `<div role="group" aria-label="${label}" class="ore-modes">${sets.map(([key,body],i)=>`<input name="${name}" type="radio" id="${name}-${i}"${!i?' checked':''}><label for="${name}-${i}">${key}</label><div class="ore-layer">${body}</div>`).join('')}</div>`
}
export function figure(n,title,body,note,refs){
  const h=n===1?'h2':'h3',id=n===1?'figure':'chart-'+n
  return `<figure class="atlas-plot ore-plot" id="${id}" aria-labelledby="${id}-heading"><${h} id="${id}-heading"><span class="fig-no">FIG. ${String(n).padStart(2,'0')}</span>${title}</${h}>
  ${body}
  <figcaption>${note}<div class="refs">${refs}</div></figcaption></figure>`
}
export const refs=(link,spec)=>Object.fromEntries(Object.entries(spec).map(([k,[label,url]])=>[k,link(url,label)]))

// Position 0 is the opening comparison. Other positions follow section n.
export function chapterCharts(t,rows){
  const panels={},title=t(rows[0][1],rows[0][2])
  let primary
  for(const [i,[after,ja,en,content,note,caption,source]] of rows.entries()){
    const html=figure(i+1,t(ja,en),content,t(note,caption),source)
    if(i===0 && after===0)primary=html
    else if(after>0 && !panels[after-1])panels[after-1]=html
    else throw Error('Invalid chart position '+after)
  }
  return {title,primary,panels}
}
