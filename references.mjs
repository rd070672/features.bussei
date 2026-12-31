// These are the citation fragments emitted by our article templates. Links in
// interactive charts, related reading and licensing credits stay untouched.
const link=/<a href="([^"]+)">([^<]*)<\/a>/g
const block=/<(div|span) class="refs">(.*?)<\/\1>/gs
const documentKey=url=>url.replace(/#page=\d+$/i,'')
  .replace(/^https:\/\/pubs\.usgs\.gov\/periodicals\/mcs2026\/mcs2026_ver\.1\.2\.pdf$/,'https://doi.org/10.3133/mcs2026')
const noteText=html=>html.replace(link,'').replace(/^[·\s]+|[·\s]+$/g,'')

// Merge different figure, table and section locators cited under one URL.
const combinedLabels=new Map([
  ['https://www.mdpi.com/2075-4701/16/10/1119','Zhang et al. · Metals 16 (2026) 1119, Sec. 2, Table 1, Fig. 1, microstructure and discussion'],
  ['https://www.mdpi.com/2075-4701/15/8/925','Zheng et al. · Metals 15 (2025) 925, Secs. 2–4, Table 1'],
  ['https://doi.org/10.1016/j.jajp.2024.100250','N. Kumar et al. · J. Adv. Join. Process. (2024), Figs. 2c, 6, 9, 12, 17a–d, 18 and discussion'],
  ['https://doi.org/10.1016/j.wasman.2025.02.014','Morell et al. · Waste Management 196 (2025), 93–105, Secs. 2.1–2.6, 3.4.1, 3.5.1, Figs. 1, 3, 5 and Tables 1–2'],
  ['https://doi.org/10.3390/en19153620','Eckl et al. · Energies 19 (2026), 3620, Tables 1–2, Eqs. 3–5 and Figs. 4, 6–10'],
  ['https://www.nlr.gov/docs/libraries/pv/cell-efficiency-data-table.xlsx','DOE/NLR/ALLIANCE · PIP &amp; NREL data (XLSX), #477, #491, #501, #560, #567']
])

function figures(ids,en){
  const runs=[]
  for(const n of ids){
    const last=runs.at(-1)
    if(last&&last[1]===n-1)last[1]=n
    else runs.push([n,n])
  }
  return (en?(ids.length===1?'Fig. ':'Figs. '):'図')+
    runs.map(([a,b])=>a===b?a:a+'–'+b).join(en?', ':'・')
}

function entry({number,links,plots,back},en){
  // A report may have several page-specific permalinks. Keep the locators
  // together, shortening only repeated publication names.
  const labels=[...links.values()]
  let prefix=''
  if(labels.length>1){
    let common=labels[0]
    while(!labels.every(s=>s.startsWith(common)))common=common.slice(0,-1)
    prefix=common.match(/^.*(?: · |, |、)/)?.[0]||''
  }
  const items=[...links].map(([url,text],i)=>{
    let label=i&&text.length>prefix.length+2?text.slice(prefix.length):text
    if(i)label=label.replace(/^USGS 2026 · /,'')
    return `<a href="${url}">${label}</a>`
  })
  const where=plots.length?`<span class="source-figures">${figures(plots,en)}</span>`:''
  const jump=back?` <a class="cite-return" href="#${back}" aria-label="${en?'Return to citation ':'引用箇所に戻る '}${number}">↩</a>`:''
  return `<li id="ref-${number}"><span class="source-number">[${number}]</span> <span class="source-detail">${items.join(' · ')}${where}${jump}</span></li>`
}

export function formatReferences(html,en,bibliography=''){
  const index=new Map()
  function collect(fragment){
    const cited=new Set()
    for(const [,url,label] of fragment.matchAll(link)){
      if(!url.startsWith('https://'))continue
      const key=documentKey(url)
      if(!index.has(key))index.set(key,{number:index.size+1,links:new Map(),plots:[]})
      const source=index.get(key)
      const prior=source.links.get(url)
      if(combinedLabels.has(url))source.links.set(url,combinedLabels.get(url)+' ↗')
      else if(/^(Pd|Pt) · p\. 145 /.test(label)&&prior&&prior!==label)source.links.set(url,'Pd, Pt · p. 145 ↗')
      else if(!prior||prior.length<label.length)source.links.set(url,label)
      cited.add(source)
    }
    return [...cited]
  }

  // Assign numbers in reading order. Uncited background sources follow the citations.
  const body=html.split('<aside>')[0]
  for(const [, ,refs] of body.matchAll(block))collect(refs)
  const preface=[]
  for(const line of bibliography.split('<br>')){
    if(!line.includes('<a ')){if(line)preface.push(line);continue}
    collect(line.replace(/^(\d-\d　)(<a href="[^"]+">)/,'$2$1'))
  }
  const cut=html.indexOf('<aside>')
  if(cut<0||!html.includes('<!--bibliography-->'))throw Error('Missing article sources')
  const captions=[]
  for(const [,caption] of body.matchAll(/<figcaption>(.*?)<\/figcaption>/gs)){
    const sources=collect(caption)
    if(!sources.length)throw Error('Missing figure attribution: '+caption)
    captions.push(sources)
    for(const s of sources)s.plots.push(captions.length)
  }
  function markers(sources){
    const runs=[]
    for(const {number} of sources.sort((a,b)=>a.number-b.number)){
      if(runs.at(-1)?.at(-1)===number-1)runs.at(-1).push(number)
      else runs.push([number])
    }
    return runs.flatMap(run=>run.length<3?run.map(n=>[n]):[run]).map(ids=>{
      const label=ids.length===1?ids[0]:ids[0]+'–'+ids.at(-1)
      return '<a href="#ref-'+ids[0]+'" aria-label="'+(en?'Source ':'出典')+label+'">['+label+']</a>'
    }).join('')
  }
  let fig=0
  const withFigures=body.replace(/<figcaption>.*?<\/figcaption>/gs,caption=>{
    const sources=captions[fig++]
    return caption.replace(block,(_,tag,refs)=>{
      const other=[noteText(refs),...(refs.match(/<a href="#sources">.*?<\/a>/g)||[])]
      other.push((en?(sources.length===1?'Source':'Sources'):'出典')+'&nbsp;'+markers(sources))
      return ` <span class="refs figure-sources">${other.filter(Boolean).join(' · ')}</span>`
    })
  })
  const content=withFigures.replace(/<p>((?:(?!<\/p>).)*)<\/p><div class="refs">(.*?)<\/div>/gs,(_,paragraph,refs)=>{
    const marks=markers(collect(refs))
    const note=noteText(refs).replace(/^#\d+(, #\d+)*$/,'')
    if(marks){
      // Keep the citation with the sentence introducing a displayed equation.
      const at=paragraph.search(/(?:\s*(?:<math display="block".*?<\/math>|<span class="cu-eq">.*?<\/span>))+\s*$/s)
      const pos=at<0?paragraph.length:at
      const text=paragraph.slice(0,pos).trimEnd()
      const stop=text.match(/[。．.!?！？]+$/u)?.[0]||''
      const claim=text.slice(0,text.length-stop.length).trimEnd()
      paragraph=claim+'<sup class="data-cite">'+marks+'</sup>'+stop+paragraph.slice(pos)
    }
    return `<p>${paragraph}</p>`+(note?`<div class="minor">${note}</div>`:'')
  })
  if(fig!==captions.length||content.includes('<div class="refs">'))throw Error('Unprocessed references: '+body.match(/<h1>.*?<\/h1>/)?.[0]+' '+fig+'/'+captions.length+' '+content.match(/.{0,55}<div class="refs">.{0,65}/)?.[0])
  const ordered=[...index.values()]
  let position=0
  const linked=content.replace(/<a href="#ref-(\d+)" ([^>]+)>\[(\d+)(?:–(\d+))?\]<\/a>/g,(_,n,attr,start,end)=>{
    const id='cite-'+(++position)
    for(let i=+start;i<=+(end||start);i++)ordered[i-1].back??=id
    return '<a href="#ref-'+n+'" id="'+id+'" '+attr+'>['+start+(end?'–'+end:'')+']</a>'
  })
  const list=[...index.values()].map(s=>entry(s,en)).join('\n')
  const intro=preface.length?`<div class="refs">${preface.join('<br>')}</div>`:''
  return linked+html.slice(cut).replace('<!--bibliography-->',()=>intro+`<ol class="refs source-list">${list}</ol>`)
}
