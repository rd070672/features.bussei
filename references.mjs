import {dataCitations} from './data-citations.mjs'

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

function entry({number,links,plots},en){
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
  return `<li id="ref-${number}">${items.join(' · ')}${where}</li>`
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

  // Preserve curated order, including the twelve chapter labels of the Nobel timeline.
  const preface=[]
  for(const line of bibliography.split('<br>')){
    if(!line.includes('<a ')){if(line)preface.push(line);continue}
    collect(line.replace(/^(\d-\d　)(<a href="[^"]+">)/,'$2$1'))
  }
  const cut=html.indexOf('<aside>')
  if(cut<0||!html.includes('<!--bibliography-->'))throw Error('Missing article sources')
  const body=html.slice(0,cut)
  const captions=[]
  for(const [,caption] of body.matchAll(/<figcaption>(.*?)<\/figcaption>/gs)){
    const sources=collect(caption)
    if(!sources.length)throw Error('Missing figure attribution: '+caption)
    captions.push(sources)
    for(const s of sources)s.plots.push(captions.length)
  }
  // Some articles only recorded sources next to paragraphs.
  for(const [fragment] of body.matchAll(block))collect(fragment)
  const marker=s=>`<a href="#ref-${s.number}" aria-label="${en?'Source ':'出典'}${s.number}">[${s.number}]</a>`
  let fig=0
  const cited=new Set()
  const content=body.replace(/<figcaption>.*?<\/figcaption>|<p>(?:(?!<\/p>).)*<\/p><div class="refs">.*?<\/div>/gs,part=>{
    if(part.startsWith('<figcaption>')){
      const sources=captions[fig++]
      const groups=new Map()
      for(const s of sources){
        if(s.plots[0]!==fig)continue
        const key=figures(s.plots,en)
        if(!groups.has(key))groups.set(key,[])
        groups.get(key).push(s)
      }
      const marks=[...groups].map(([label,refs])=>{
        const showRange=groups.size>1||refs[0].plots.length>1
        const title=en?(showRange?'Sources for '+label:'Sources'):(showRange?label+'の出典':'出典')
        return title+' '+refs.sort((a,b)=>a.number-b.number).map(marker).join(' ')
      })
      return part.replace(block,(_,tag,refs)=>{
        const other=[noteText(refs),...(refs.match(/<a href="#sources">.*?<\/a>/g)||[])]
        if(marks.length)other.push(marks.join('　'))
        const text=other.filter(Boolean).join(' · ')
        return text?`<span class="refs figure-sources">${text}</span>`:''
      })
    }
    return part.replace(block,(_,tag,refs,offset)=>{
      const paragraph=part.slice(0,offset).split('<p>').at(-1)
      const marks=[]
      for(const [,url] of refs.matchAll(link)){
        const s=index.get(documentKey(url))
        if(!s||s.plots.length||cited.has(s))continue
        if(!dataCitations.some(([end,value])=>url.endsWith(end)&&paragraph.includes(value)))continue
        marks.push(marker(s))
        cited.add(s)
      }
      const note=noteText(refs).replace(/^#\d+(, #\d+)*$/,'')
      return (marks.length?`<sup class="data-cite">${marks.join(' ')}</sup>`:'')+(note?`<div class="minor">${note}</div>`:'')
    }).replace(/<\/p>(<sup class="data-cite">.*?<\/sup>)/g,'$1</p>')
  })
  if(fig!==captions.length||content.includes('<div class="refs">'))throw Error('Unprocessed references: '+body.match(/<h1>.*?<\/h1>/)?.[0]+' '+fig+'/'+captions.length+' '+content.match(/.{0,55}<div class="refs">.{0,65}/)?.[0])
  const list=[...index.values()].map(s=>entry(s,en)).join('\n')
  const intro=preface.length?`<div class="refs">${preface.join('<br>')}</div>`:''
  return content+html.slice(cut).replace('<!--bibliography-->',()=>intro+`<ol class="refs source-list">${list}</ol>`)
}
