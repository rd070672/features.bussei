import plan from './preview-plan.json' with {type:'json'}
import {productChapters,productPages} from './routes.mjs'
import {seriesRail} from './series-rail.mjs'
import {productArt} from './product-art.mjs'
import {writing} from './products-writing.mjs'
import {kitchen} from './products-kitchen.mjs'

const series=plan.find(s=>s.id==='products')
const render={writing,kitchen}
const labels={writing:[['インク','Ink'],['鉛筆の芯','Pencil'],['消しゴム','Eraser']],kitchen:[['水筒','Flask'],['フライパン','Pan'],['耐熱ガラス','Glass']]}
function citations(sources){
 return ids=>'<div class="refs">'+ids.split(' ').map(id=>{
   const row=sources[id]
   return row.map((v,i)=>i%2?'':`<a href="${v.replaceAll('&','&amp;')}">${row[i+1].replaceAll('&','&amp;')}</a>`).join('')
 }).join('')+'</div>'
}
export function productArticle({t,c,href,home,shareOnX},chapter){
 const {id,article,anchors}=chapter
 const title=t(chapter.title),index=productChapters.indexOf(chapter)
 const label=n=>c('第'+(n+1)+'章','Chapter '+(n+1))
 const at=productPages.indexOf(chapter)
 const adjacent=(page,rel)=>page?`<a rel="${rel}" href="${href(page.article)}"><small>${page.intro?c('序章','Introduction'):label(page.index??productChapters.indexOf(page))}</small>${t(page.title)}</a>`:''
 const related=id==='writing'?['carbon-cages-and-sheets',c('フラーレンとグラフェン','Fullerenes and graphene')]:['thermal',c('低温での銅の熱伝導率','Thermal conductivity of copper at low temperatures')]
 const toc=c('章内の目次','In this chapter')
 return `<main class="bussei-frame story products-reader reader">
 <div class="reader-tools">
  <details class="series-index"><summary>${c('記事一覧','Articles')}</summary>
   <nav aria-label="${t(series.title)}"><a class="rail-title" href="${href(series.id)}">${t(series.title)}</a>
   ${seriesRail(series.id,article,t,c,href)}</nav>
  </details>
  <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}">
   <div class="rail-title">${toc}</div>
   ${anchors.map((a,j)=>`<a href="#${a}">${c(...labels[id][j])}</a>`).join('')}
   <a href="#test">${c('考えてみよう','Explore')}</a><a href="#sources">${c('出典','Sources')}</a>
  </nav></details>
 </div>
 <div class="story-content">
 <nav class="story-path"><a href="${home}">${t('特集一覧')}</a>　/　<a href="${href(series.id)}#${id}">${t(series.title)}</a></nav>
 <article><div class="feature-cover"><div class="copy"><div class="kicker" data-number="${index+1}"><span>${c('特集 第4回','Feature 4')} · ${label(index)}</span></div>
 <h1>${title.replace('たどる熱','たどる<wbr>熱').replace('消す。線','消す。<wbr>線')}</h1><p>${t(chapter.focus)}</p></div>${productArt(article)}${shareOnX(article,title)}</div>
 <div class="column">
 ${render[id]({t,c,citations,chapter})}
 <aside><h2 id="sources">${c('出典','Sources')}</h2><!--bibliography-->
 <p>${c('資料確認　2026年12月31日。','Checked 31 December 2026. ')}${id==='writing'?c('図1の写真は','Photo in Fig. 1 under ')+'<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Lee et al. (2023). ':''}${c('模式図とグラフは独自作成。','Original diagrams and charts.')}</p>
 <p>${c('関連記事','Related reading')}　<a href="${href(related[0])}">${related[1]} →</a></p></aside>
 <nav class="trail">${adjacent(productPages[at-1],'prev')}<a class="back-index" href="${href(series.id)}#${id}">${t('特集の目次')}</a>${adjacent(productPages[at+1],'next')}</nav>
 </div></article></div></main>`
}
