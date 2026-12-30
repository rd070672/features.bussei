import {chapterCharts,refs} from './chapter-figures.mjs'

// Every claim, figure and derivation points back to the same bibliography.
export function chapterArticle({en,t,link},{sources,question,description,lead,figures,sections,see}){
  const bibliography=refs(link,sources)
  const cite=ids=>ids.split(' ').map(id=>{
    if(!Object.hasOwn(bibliography,id))throw Error('Missing source '+id)
    return bibliography[id]
  }).join(' · ')
  const charts=chapterCharts(t,figures.map(([after,title,body,note,caption,ids])=>[after,...title,body,note,caption,cite(ids)]))
  const paragraph=([ja,eng,ids,math=''])=>[t(ja,eng)+math,cite(ids)]
  return {
    checked:'2026-12-31',question:t(...question),description:t(...description),
    lead:t(lead[0],lead[1]),refs:cite(lead[2]),figure:charts.title,primary:charts.primary,panels:charts.panels,
    sections:sections.map(([heading,p,q])=>[t(...heading),...paragraph(p),...paragraph(q)]),
    sources:Object.values(bibliography).join('<br>'),
    see:see.map(([id,ja,eng])=>link(id.startsWith('https://')?id:(en?'/en/':'/')+id+'/',t(ja,eng)))
  }
}

// Single-series plot of a stated model. The caller supplies the table and axis units.
export function curve({name,xTitle,yTitle,xTicks,yTicks,fn,marks=[],n=200}){
  const x=v=>+(59+352*(v-xTicks[0])/(xTicks.at(-1)-xTicks[0])).toFixed(2)
  const y=v=>+(191-148*(v-yTicks[0])/(yTicks.at(-1)-yTicks[0])).toFixed(2)
  const point=v=>{
    const a=fn(v)
    if(!Number.isFinite(a)||a<yTicks[0]-1e-8||a>yTicks.at(-1)+1e-8)throw Error(name+' outside range '+a)
    return x(v)+','+y(a)
  }
  const points=Array.from({length:n+1},(_,i)=>point(xTicks[0]+(xTicks.at(-1)-xTicks[0])*i/n)).join(' ')
  return `<svg width="100%" viewBox="0 0 448 246" role="img" aria-label="${name}" fill="currentColor" font-size="15">
    <text x="13" y="20">${yTitle}</text>
    ${yTicks.map(v=>`<path stroke="currentColor" stroke-opacity=".22" d="M59 ${y(v)}H411"/><text text-anchor="end" x="50" y="${y(v)+5}">${v}</text>`).join('')}
    ${xTicks.map(v=>`<path stroke="currentColor" d="M${x(v)} 191v5"/><text x="${x(v)}" y="213" text-anchor="middle">${v}</text>`).join('')}
    <path fill="none" d="M59 43V191H411" stroke="currentColor" opacity=".68"/>
    <polyline points="${points}" stroke="var(--sea)" stroke-linejoin="round" stroke-width="3" fill="none"/>
    ${marks.map(v=>`<circle cx="${x(v)}" cy="${y(fn(v))}" r="4.5" fill="#ce6a16" stroke="var(--paper)"/>`).join('')}
    <text x="235" y="239" text-anchor="middle">${xTitle}</text></svg>`
}
