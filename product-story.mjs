import {coverCopy,sourceCheck,sourceSection} from './article-parts.mjs'
import {readFileSync} from 'node:fs'
import {productArt} from './product-art.mjs'
import {seriesRail} from './series-rail.mjs'
import {productEquation} from './product-equations.mjs'
import {phoneFigures} from './phone-figures.mjs'

const read=file=>readFileSync(new URL('products/'+file,import.meta.url),'utf8').trim()
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

// Each manuscript has a standfirst, # headings, paragraphs, = equations
// and @ illustrations. References are local to the article in both languages.
export function productStory({t,c,href,shareOnX,en},page){
 const {id,chapter,index,article}=page
 const lang=c('ja','en')
 const [description,...lines]=read(id+'.'+lang+'.txt').split(/\r?\n/)
 const sources=read(id+'.sources.txt').split(/\r?\n/).map(row=>row.split('|'))
 const figures=chapter==='smartphone'?phoneFigures(c):JSON.parse(read(id+'.figures.json'))
 const refs=(raw,tag)=>{
   const links=[]
   const label=raw.replace(/\[(\d+)\]/g,(_,n)=>{
     const [url,ja,en]=sources[+n-1]
     links.push('<a href="'+esc(url)+'">'+esc(c(ja,en))+'</a>')
     return ''
   }).trim()
   const text=tag==='span'?label:'<p>'+label+'</p>'
   return text+(links.length?'<'+tag+' class="refs">'+links.join('')+'</'+tag+'>':'')
 }
 const headings=[]
 const sections=[]
 for(const row of lines){
   const line=row.trim()
   if(!line)continue
   if(line.startsWith('#')){
     const name=line.slice(1),anchor='section-'+(headings.length+1)
     headings.push('<a href="#'+anchor+'">'+name+'</a>')
     sections.push(['<section id="'+anchor+'"><h2>'+name+'</h2>'])
   }else if(line.startsWith('@')){
     const key=line.slice(1)
     const [title,body,cap]=chapter==='smartphone'?figures[key]:figures[key][lang]
     sections.at(-1).push('<figure><h3>'+title+'</h3>'+body+'<figcaption>'+refs(cap,'span')+'</figcaption></figure>')
   }else if(line.startsWith('=')){
     sections.at(-1).push(productEquation(line.slice(1)))
   }else sections.at(-1).push(refs(line,'div'))
 }
 const title=t(page.title)
 const label=t('身近な製品の材料科学')
 const toc=c('この記事の目次','In this article')
 const html=`<main class="bussei-frame story products-reader product-detail reader">
 <div class="reader-tools">
 <details class="series-index"><summary>${c('記事一覧','Articles')}</summary><nav aria-label="${label}"><a class="rail-title" href="${href('products')}">${label}</a>${seriesRail('products',article,t,c,href)}</nav></details>
 <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}"><div class="rail-title">${toc}</div>${headings.join('')}<a href="#related">${c('関連ページ','Related reading')}</a><a href="#sources">${c('出典','Sources')}</a></nav></details>
 </div>
 <div class="story-content">
 <!--article-path-->
 <article><div class="feature-cover">${coverCopy({number:index+1,title,summary:description})}${productArt(article)}${shareOnX(article,title)}</div>
 <div class="column">
 ${sections.map(rows=>rows.join('\n')+'</section>').join('\n')}
 <aside>${sourceSection(c('出典','Sources'),{notes:[c(sourceCheck('2026年12月31日','図'),'Sources checked on 31 December 2026. Original illustrations. Calculation assumptions appear in the text and captions.')]})}</aside>
 <!--article-trail-->
 </div></article></div></main>`
 return {description,html}
}
