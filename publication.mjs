import overviews from './learn.json' with {type:'json'}
import archive from './copper-archive.json' with {type:'json'}
import {series} from './series-rail.mjs'
import {pagePath,productPages} from './routes.mjs'
import {keywords,articleTags} from './keywords.mjs'

const clean=s=>s.replace(/<wbr>|<\/?s(?:ub|up)>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;|\s+/g,' ').trim()
const text=s=>clean(s).replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"')
// Selected bilingual reading and calculators from the portal catalogue.
const resources=[
  ['future/fusion future/introduction','review','/topic/2612/2026-12-18_hydrogen-scattering-from-tungsten-surfaces','水素で覆われたタングステンでは水素原子はどこで跳ね返るか','Where Hydrogen Atoms Scatter from Hydrogen-Covered Tungsten'],
  ['research-map title-trends nobel/introduction','ai','/papers','arXiv 論文マップ','arXiv Research Map'],
  ['future/quantum future/cable','ai','/supercon','超伝導体の転移温度','Superconducting Transition Temperatures'],
  ['future/photonics','tools','/tools/fdtd','FDTDシミュレーション','FDTD simulation'],
  ['steel aluminium-energy copper-footprint','tools','/tools/ellingham','エリンガム図','Ellingham Diagram'],
  ['metals/rare-metal-scarcity metals/tellurium-supply metals/metal-reserve-life future/cooling products/kitchen products/graphite-sheet products/touch-panel','tools','/tools/elements','元素周期表と物性データ','Periodic Table and Material Properties'],
  ['future/electrolysis electrolysis future/moon','tools','/tools/composition','組成の換算（at.%・wt.%）','Composition Converter'],
  ['nobel/crystals-and-quasicrystals products/writing products/temple products/cover-glass','notes','/exp/xrd','X線回折（XRD）の原理と測定法','Principles and Methods of X-ray Diffraction'],
  ['nobel/semiconductor-heterostructures','notes','/calc/bloch','ブロッホの定理','Bloch’s Theorem and Electronic Bands']
]
const feature=n=>['特集 第'+n+'回','Feature '+n]
const chapter=n=>['第'+n+'章','Chapter '+n]

const productDates=Object.fromEntries(productPages.map(({id})=>['products/'+id,'2026.12.31']))

function catalog(pending,{t,choose,href,collections}){
  const articles=new Map()
  const add=(id,group,heading)=>{
    const key=pagePath(id).slice(0,-1)
    if(articles.has(id))throw Error('Article belongs to two chapters: '+id)
    const [,title,,html]=pending.get(id)
    const date=html.match(/<b>(\d{4}\.\d\d\.\d\d)<\/b>/)?.[1]||productDates[key]
    if(!date)throw Error('Missing publication date for '+key)
    const tags=articleTags.get(key)
    if(!tags)throw Error('Assign keywords to '+key)
    articles.set(id,{id,key,group,heading,tags,date,order:articles.size,url:href(id),title:title.split(' | ')[0],html})
  }
  for(const [key,{intro,chapters}] of Object.entries(series)){
    const group=key==='numbers'?0:collections.findIndex(c=>c.id===key)+1
    if(!group&&key!=='numbers')throw Error('Unknown feature '+key)
    if(intro)add(intro[0],group,choose('序章','Introduction'))
    chapters.forEach(({name,topics,article},j)=>{
      const heading=choose(...chapter(j+1))+' '+t(name)
      for(const id of article?[article]:topics.map(x=>x.article))if(id)add(id,group,heading)
    })
  }
  for(const {slug} of archive)add(slug,-1,choose('旧版','Archive'))
  for(const [id,[,,,html]] of pending)
    if(html.includes('<article>')&&!articles.has(id))throw Error('Missing chapter for '+id)
  return articles
}

function groupTitle(n,{choose,t,collections,numbers}){
  if(n===0)return t(numbers.title)
  if(n===-1)return choose('銅の計算例（旧版）','Copper calculations (archive)')
  return choose(...feature(n))+'　'+t(collections[n-1].title)
}

function directory(list,recent,opts){
  const {en,choose,href,collections}=opts
  const tags=new Set(list.flatMap(a=>a.tags))
  const title=n=>groupTitle(n,opts)
  const card=a=>`<li><a href="${a.url}" class="${a.group>0?collections[a.group-1].id:'numbers'}"><small>${a.date}　${a.group>0?choose(...feature(a.group)):title(a.group)}</small>${a.title}</a></li>`
  const groups=[...collections.map((_,i)=>i+1),0,-1].map(n=>{
    const items=list.filter(a=>a.group===n)
    if(!items.length)return ''
    const parts=[...new Set(items.map(a=>a.heading))]
    const rows=parts.map(h=>`<div class="catalog-chapter">${n>=0?'<h3>'+h+'</h3>':''}<ul>`+
      items.filter(a=>a.heading===h).map(a=>`<li data-tags="${a.tags.join(' ')}"><a href="${a.url}">${a.title}</a></li>`).join('')+'</ul></div>').join('')
    const group=n>0?'catalog-group '+collections[n-1].id:n===0?'catalog-group numbers':'catalog-archive'
    const count=n===0?'':' <small>'+items.length+'</small>'
    return `<details class="${group}"><summary>${title(n)}${count}</summary><div class="catalog-columns">${rows}</div></details>`
  }).join('')
  return `<section class="new-stories"><h2>${choose('新着記事','Latest articles')}</h2><ul>${recent.slice(0,6).map(card).join('')}</ul></section>
  <section id="catalog"><h2>${choose('全記事一覧','All articles')} <small aria-live="polite">${list.length}</small></h2>
  <nav class="keywords" aria-label="${choose('キーワード','Keywords')}"><a href="${href('')}#catalog" data-tag="">${choose('すべて','All')}</a>${[...tags].sort((a,b)=>keywords[a][+en].localeCompare(keywords[b][+en],en?'en':'ja')).map(tag=>tagLink(tag,{choose,href})).join('')}</nav>
  ${groups}</section>`
}

function tagLink(tag,{choose,href}){
  return `<a href="${href('')}?tag=${tag}#catalog" data-tag="${tag}">${choose(...keywords[tag])}</a>`
}

// Keep labels from source papers and interactive values out of the numbering pass.
function numberDisplays(html,en){
  let fig=0,eq=0
  return html.replace(/(<figure\b[^>]*>\s*<h[23][^>]*>)(.*?)(<\/h[23]>)/gs,(_,open,title,end)=>{
    const label=en?'Fig. '+(++fig):'FIG. '+String(++fig).padStart(2,'0')
    const rest=title.replace(/^(?:<span(?: class="fig-no")?>)?(?:FIG\. |Fig\. |図)\d+(?:<\/span>|　)/,'')
      .replace(/^<span class="tag">(?:図\d+　|Fig\. \d+ · )/,'<span class="tag">')
    return open+'<span class="fig-no">'+label+'</span>'+rest+end
  }).replace(/<math display="block"[^>]*>.*?<\/math>|<span class="cu-eq">.*?<\/span>/gs,math=>
    `<span class="numbered-eq">${math}<small>${en?'Eq. ('+(++eq)+')':'式（'+(++eq)+'）'}</small></span>`)
}

// The linked sentences are editorial copy, independent of the short section headings.
function learn(html,a,opts){
  const {choose}=opts
  const rows=overviews[a.key]
  if(rows?.length!==3||new Set(rows.map(row=>row[0])).size!==3)
    throw Error('Expected three distinct learning links for '+a.key)
  const links=rows.map(([id,ja,en])=>{
    const length=Array.from(ja.replace(/\s/gu,'')).length
    if(length<10||length>30||!en?.trim()||!html.includes('id="'+id+'"'))
      throw Error('Check learning link '+a.key+'#'+id+' ('+length+' characters)')
    const summary=choose(ja,en).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    return '<li><a href="#'+id+'">'+summary+'</a></li>'
  })
  return `<div class="learn"><strong>${choose('この記事でわかること','What you’ll learn')}</strong><ul>${links.join('')}</ul><div class="keywords">${a.tags.map(tag=>tagLink(tag,opts)).join('')}</div></div>`
}

function article(a,list,opts){
  const {en,choose}=opts
  let html=a.html
  const heading=(a.group>0?choose(...feature(a.group))+choose(' ｜ ',' · '):'')+a.heading
  if(a.group>0)html=html.replace(/(<div class="kicker"[^>]*>).*?<\/div>/s,`$1<span>${heading}</span><b>${a.date}</b></div>`)
    .replace(/(<a rel="(prev|next)"[^>]*><small>).*?<\/small>/g,(_,open,rel)=>open+
      (rel==='prev'?choose('← 前の記事','← Previous article'):choose('次の記事 →','Next article →'))+'</small>')
    .replace(/(<a href="#section-\d+">)\d-\d　/g,'$1')
    .replace(/<h2><b>\d-\d<\/b>|<h2>\d-\d　/g,'<h2>')
  const overview=learn(html,a,opts)
  html=html.replace(/(<div class="column(?: intro)?"[^>]*>[\s\S]*?<\/p>)/,match=>match+overview)
  const score=b=>b.tags.filter(tag=>a.tags.includes(tag)).length
  const matches=list.filter(b=>b!==a&&score(b)&&!html.split('<aside>')[1].includes('href="'+b.url+'"'))
    .sort((b,c)=>score(c)-score(b)||Number(c.group!==a.group)-Number(b.group!==a.group))
  if(!html.includes('id="related"'))html=html.replace('<aside>','<aside><h2 id="related">'+choose('関連ページ','Related reading')+'</h2><div class="related-links"></div>')
  const outside=resources.find(([ids])=>ids.split(' ').includes(a.key))
  let more=''
  if(outside){
    const [,host,path,ja,english]=outside
    const url='https://'+host+'.bussei.jp'+(en?'/en':'')+path
    const name={ai:'Data &amp; AI',tools:'Tools',notes:'Notes',review:'Review'}[host]
    if(!html.includes(url))more='<a href="'+url+'">'+name+' · '+choose(ja,english)+'</a>'
  }
  const related=matches.slice(0,a.group===4?2:1).map(b=>`<a href="${b.url}">${b.title}</a>`).join('')
  html=html.replace('<div class="related-links">',m=>m+related+more)
  return numberDisplays(html,en)
}

export function publish(pending,opts){
  const articles=catalog(pending,opts)
  const list=[...articles.values()]
  const priority=a=>a.group===0?opts.collections.length+1:a.group
  const byDate=[...list].reverse().sort((a,b)=>b.date.localeCompare(a.date)||priority(b)-priority(a)||
    (a.group===0?a.order-b.order:0))
  const hub=pending.get('')
  hub[3]=hub[3].replace('</main>',()=>directory(list,byDate,opts)+'</main>')
  const docs=byDate.map(a=>{
    const rendered=article(a,list,opts)
    pending.get(a.id)[3]=rendered
    const body=rendered.split('<article>')[1].split('<aside>')[0]
      .replace(/<div class="feature-cover">[\s\S]*?<div class="column[^"]*"[^>]*>/,'')
      .replace(/<div class="learn">.*?<\/div><\/div>/gs,'')
      .replace(/<sup class="data-cite">.*?<\/sup>|<span class="refs figure-sources">.*?<\/span>/gs,' ')
      .replace(/<(svg|script|style|noscript|button|select)\b[^>]*>.*?<\/\1>/gs,' ')
    const terms=a.tags.map(tag=>opts.choose(...keywords[tag])).join(' ')
    return {path:'/'+a.key+'/',date:a.date,section:a.group>0?opts.t(opts.collections[a.group-1].title):groupTitle(a.group,opts),
      title:text(a.title),content:terms+' '+text(body)}
  })
  return docs
}

export function feeds(write,{ja,en}){
  const titles=new Map(en.map(a=>[a.path,a.title]))
  write('catalog.json',JSON.stringify(ja.map(a=>[a.path,a.title,titles.get(a.path)])))
  write('search-content.json',JSON.stringify([ja,en].flatMap((all,i)=>all.map(a=>[a.path,i?'en':'ja',a.title,a.content]))))
  write('digest.json',JSON.stringify(ja.slice(0,30).map(({title,path,date,section})=>({title,path,
    detail:date.replace(/\./,'年').replace(/\./,'月')+'日 ・ '+text(section)}))))
}
