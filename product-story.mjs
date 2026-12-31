import {readFileSync} from 'node:fs'
import {productPages} from './routes.mjs'
import {productArt} from './product-art.mjs'
import {seriesRail} from './series-rail.mjs'
import {productEquation} from './product-equations.mjs'
import {phoneFigures} from './phone-figures.mjs'

const read=file=>readFileSync(new URL('products/'+file,import.meta.url),'utf8').trim()
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

// Each manuscript has a standfirst, # headings, paragraphs, = equations
// and @ illustrations. References are local to the article in both languages.
export function productStory({t,c,href,home,shareOnX,en},page){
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
 const heading=en?title:title.replace(/(牛乳パックは|なぜ片側だけ|靴底の泡は|着地の衝撃を|自転車のタイヤに|繊維を入れるのは|眼鏡のつるは|曲げてもなぜ|傘の上で水滴が|タオルは糸の間に|どう水を|スマホの画面から|指紋を拭き取れる|カバーガラスは|イオン交換で|なぜ割れにくく|タッチパネルの|透明電極は|どうやって指の|グラファイトシートは|なぜ厚さ方向より|面内に熱を)/g,'$1<wbr>')
 const label=t('身近な製品の材料科学')
 const parent=href('products')+(chapter?'#'+chapter:'')
 const toc=c('この記事の目次','In this article')
 const link=(p,rel)=>p?'<a rel="'+rel+'" href="'+href(p.article)+'"><small>'+c('記事','Article')+'</small>'+t(p.title)+'</a>':''
 const at=productPages.indexOf(page)
 const html=`<main class="bussei-frame story products-reader product-detail reader">
 <div class="reader-tools">
 <details class="series-index"><summary>${c('記事一覧','Articles')}</summary><nav aria-label="${label}"><a class="rail-title" href="${href('products')}">${label}</a>${seriesRail('products',article,t,c,href)}</nav></details>
 <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}"><div class="rail-title">${toc}</div>${headings.join('')}<a href="#related">${c('関連ページ','Related reading')}</a><a href="#sources">${c('出典','Sources')}</a></nav></details>
 </div>
 <div class="story-content"><nav class="story-path"><a href="${home}">${t('特集一覧')}</a>　/　<a href="${parent}">${label}</a></nav>
 <article><div class="feature-cover"><div class="copy"><div class="kicker" data-number="${index+1}"><span>${label}</span></div><h1>${heading}</h1><p>${description}</p></div>${productArt(article)}${shareOnX(article,title)}</div>
 <div class="column">
 ${sections.map(rows=>rows.join('\n')+'</section>').join('\n')}
 <aside><h2 id="sources">${c('出典','Sources')}</h2><!--bibliography--><p>${c('資料は2026年12月31日に確認しました。図は独自に作成し、計算の条件は本文と図注に記しました。','Sources checked on 31 December 2026. Original illustrations. Calculation assumptions appear in the text and captions.')}</p></aside>
 <nav class="trail">${link(productPages[at-1],'prev')}<a class="back-index" href="${parent}">${t('特集の目次')}</a>${link(productPages[at+1],'next')}</nav>
 </div></article></div></main>`
 return {description,html}
}
