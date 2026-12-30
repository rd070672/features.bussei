import {readFileSync} from 'node:fs'
import {future,futureChapters} from './future.mjs'
import {futureIntro,futureTitle} from './routes.mjs'
import {energyArt} from './future-energy-art.mjs'
import {equation,plots} from './future-energy-plots.mjs'

const chapter=futureChapters[0]
const body=JSON.parse(readFileSync(new URL('./future-chapter-one.json',import.meta.url),'utf8'))
const sources={
 q:['QST · ITER Japan News 116 (2023), Fig. 4–5','https://www.fusion.qst.go.jp/ITER/iter/ITER_Japan_News_116.html'],
 mhi:['MHI / QST · OVT (2025-10-02)','https://www.mhi.com/news/25100201.html'],
 fan:['F. Fan et al. · Nuclear Fusion (2026), Figs. 2–3, 8, 10–12, Table 5','https://doi.org/10.1088/1741-4326/ae97f5'],
 east:['Y. Wang et al. · Nuclear Fusion 66 (2026), 016044, abstract','https://doi.org/10.1088/1741-4326/ae2341'],
 iea:['IEA PVPS · T13-30:2025, PVFS 1-19','https://iea-pvps.org/wp-content/uploads/2025/02/IEA-PVPS-T13-30-2025-PVFS-ANNEX-Degradation-and-Failure.pdf#page=58'],
 zhang:['X. Zhang et al. · EcoEnergy (2026), Figs. 1–3, S2–4','https://doi.org/10.1002/ece2.70059'],
 wang:['L. Wang et al. · Nature Energy (2026), abstract','https://doi.org/10.1038/s41560-026-02067-w'],
 doe:['US DOE · PEM electrolysis, 2026 targets, notes d–g','https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis'],
 kim:['E. T. Kim et al. · Nature Communications (2026), Figs. 1–3, Methods','https://doi.org/10.1038/s41467-026-75113-6'],
 mn:['D. Wang et al. · Nature Communications (2024), Supplementary Fig. 60','https://doi.org/10.1038/s41467-024-54646-8']
}
const reading={
 fusion:[['thermal','銅の熱伝導率','Thermal conductivity of copper'],['https://tools.bussei.jp/tools/fem','有限要素法シミュレーション','Finite element tool (Japanese)']],
 tandem:[['solar','研究セルの変換効率','Research cell efficiencies'],['nobel','量子トンネル効果','Quantum tunnelling'],['https://ai.bussei.jp/dielectric','結晶の誘電率','Permittivity of crystals (Japanese)']],
 electrolysis:[['electrolysis','水電解の白金族必要量','Platinum group metals in electrolysers'],['steel','水素還元製鉄','Hydrogen in steelmaking']]
}
export function energyArticle({t,choose:L,href,home},index){
 const item=chapter.topics[index], id=item.id
 const series=t(future.title), title=t(item.title), description=t(item.focus)
 const group=href(future.id)+'#'+chapter.id
 const label=L('第1章','Chapter 1')+' · 0'+(index+1)
 const links=[{article:futureIntro,title:futureTitle},...chapter.topics]
 const nav=links.map((x,i)=>{
   const name=`<small>${i?'0'+i:L('序章','Intro')}</small>${t(x.title)}`
   return x===item?`<strong aria-current="page">${name}</strong>`:`<a href="${href(x.article)}">${name}</a>`
 }).join('')
 const ref=keys=>keys.split(',').map(k=>{
   const [name,url]=sources[k]
   return `<a href="${url}">${name} ↗</a>`
 }).join(' · ')
 const diagrams=plots(id,L,ref)
 const rows=data=>data.map(r=>{
   if(typeof r==='string')return r.startsWith('@')?diagrams[r.slice(1)]():equation(r.slice(1))
   const [jp,keys]=r
   return `<p>${t(jp)}</p>${keys?`<div class="refs">${ref(keys)}</div>`:''}`
 }).join('\n')
 const sections=body[id]
 const toc=L('目次','On this page'),related=L('関連ページ','Related reading'),methods=L('出典と再計算','Sources and calculations')
 const outline=sections.map(({heading},i)=>['section-'+(i+1),t(heading)]).concat([['related',related],['sources',methods]])
 const adjacent=(r,rel,caption)=>r?`<a rel="${rel}" href="${href(r.article)}"><small>${caption}</small>${t(r.title)}</a>`:''
 const html=`<main class="bussei-frame story prologue chapter-story reader future-reader energy-story">
   <div class="reader-tools">
    <details class="series-index"><summary>${L('記事一覧','Articles')}</summary><nav aria-label="${series}"><a class="rail-title" href="${group}">${t(chapter.name)}</a>
      <div class="atlas-rail">${nav}</div></nav></details>
    <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}"><div class="rail-title">${toc}</div>
      ${outline.map(([key,text])=>`<a href="#${key}">${text}</a>`).join('')}</nav></details>
   </div>
   <div class="story-content">
    <div class="story-path"><nav class="breadcrumbs" aria-label="${L('現在位置','Breadcrumb')}"><a href="${home}">Features</a><a href="${href(future.id)}">${series}</a><a href="${group}">${t(chapter.name)}</a></nav></div>
    <article>
     <div class="feature-cover"><div class="copy"><div class="kicker" data-number="0${index+1}"><span>${L('特集 第3回','Feature 3')} / ${label}</span><b>2026.12.31</b></div><h1>${title}</h1><p>${description}</p></div>${energyArt(id)}</div>
     <div class="column intro" id="section-1"><h2>${t(sections[0].heading)}</h2>${rows(sections[0].rows)}</div>
     <div class="column">
      ${sections.slice(1).map(({heading,rows:data},i)=>`<section id="section-${i+2}"><h2>${t(heading)}</h2>${rows(data)}</section>`).join('')}
      <aside><h2 id="related">${related}</h2>
       <div class="related-links">${reading[id].map(([route,ja,en])=>`<a href="${route.startsWith('https:')?route:href(route)}">${L(ja,en)}</a>`).join('')}</div>
       <h2 id="sources">${methods}</h2>
       <p>${L('各段落と図のリンクから原資料を確認できます。表紙の断面は構造を説明する模式図です。','Links beside the text and figures lead to the original sources. The opening cross-section is schematic.')}</p>
       <div class="refs">${L('資料確認日','Accessed')} 2026-12-31 · <a href="https://github.com/rd070672/features.bussei/blob/main/SOURCES.md#source-${item.article}">${L('出典・利用条件・計算方法','Sources, terms and calculations (Japanese)')} ↗</a></div>
      </aside>
      <nav class="trail">${adjacent(links[index],'prev',L('← 前の記事','← Previous'))}<a class="back-index" href="${group}">${L('第1章の目次','Chapter 1')}</a>${adjacent(links[index+2],'next',L('次の記事 →','Next →'))}</nav>
     </div>
    </article>
   </div>
  </main>`
 return {html,title,description}
}
