import { createHash } from 'node:crypto'
import {productArticle} from './products.mjs'
import {productPages} from './routes.mjs'
import {productStory} from './product-story.mjs'
import {interpretation} from './physical-interpretation.mjs'
import {energyArticle} from './future-energy.mjs'
import {formatReferences} from './references.mjs'
import {futureArticle} from './future-intro.mjs'
import {analyticsScript} from './analytics.mjs'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import {metals as minerals,discoveries as chapters,introId,introTitle,futureIntro,futureStories,standalone,numberStories,pagePath,moved,redirectPage} from './routes.mjs'
import {collections,collectionPages,numbers,pastFeatures} from './collections.mjs'
import {copperFigure,copperRail} from './copper-views.mjs'
import {seriesRail} from './series-rail.mjs'
import {publish,feeds} from './publication.mjs'
import { writeSitemap } from './sitemap.mjs'

import {solarNotice} from './records.mjs'
import {articles,checked} from './articles.mjs'
import {controls,render,defaults} from './views.mjs'
import {illustration} from './art.mjs'

const read = file => readFileSync(new URL(file,import.meta.url),'utf8')
// Version the theme and both logo references together, including cached favicons.
const themeFiles = ['shared/brand.css','shared/bussei.svg','style.css','collections.css','article.css','numbers.css','publication.css','site.js','numbers-models.mjs']
const themeVersion = createHash('sha256').update(themeFiles.map(read).join('\n')).digest('hex').slice(0,12)
const dist = new URL('dist/',import.meta.url)
const write = (file,html) => writeFileSync(new URL(file,dist),html)
const plan = JSON.parse(read('plan.json'))
const english = JSON.parse(read('en.json'))
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain=s=>s.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&amp;','&')
const number = i => String(i+1).padStart(2,'0')
const pages=[]
const data=JSON.parse(read('minerals.json'))
const names=JSON.parse(read('countries.json'))
const land=JSON.parse(read('land.json'))
// The bilingual catalogue, article numbers, link previews and pager share the same reading order.
const live=plan.flatMap(g=>g.topics).filter(row=>row[2])
const directories=[...collections,...pastFeatures]
const archive=JSON.parse(read('copper-archive.json'))
const copperRows=archive.map(c=>[c.title,'',c.slug])
const features=minerals.flatMap((chapter,i)=>(chapter.articles||[]).map((slug,j)=>({slug,topic:chapter.topics[j],chapter,i,j})))
const series=['atlas',...features.map(r=>r.slug)]
// Connect a focused data question with the corresponding chapter in both directions.
const pairs=[
  ['rarity','rare-metal-scarcity'],['byproducts','tellurium-supply'],
  ['reserves','metal-reserve-life'],['prices','three-way-catalyst'],
  ['self-sufficiency','japan-metal-supply'],['wire','copper-aluminium-joints'],
  ['urban','urban-mine-grades'],['scrap','copper-in-steel-scrap'],
  ['steel','hydrogen-steel-emissions'],['aluminium-energy','aluminium-electricity'],
  ['batteries','battery-mineral-demand'],['rack-power','data-centre-copper']
]
const related=new Map(pairs.flatMap(([a,b])=>[[a,b],[b,a]]))
const prizeRows=chapters.flatMap(c=>c.topics.filter(t=>standalone.includes(t.article)).map(t=>[t.title,'',t.article]))
const published=[...live,['元素資源の世界地図','','atlas'],['ノーベル物理学賞でたどる量子トンネル効果','','nobel'],[introTitle,'',introId],...copperRows,...features.map(r=>[r.topic,'',r.slug]),...prizeRows]
if(new Set(published.map(row=>row[2])).size!==published.length || new Set(minerals.map(r=>r.id)).size!==minerals.length)throw Error('Duplicate article path')
mkdirSync(new URL('en/',dist),{recursive:true})
mkdirSync(new URL('cards/',dist),{recursive:true})
for(const {art} of collections)copyFileSync(new URL(art,import.meta.url),new URL(art,dist))
for (const file of ['publication.css','numbers.css','numbers-models.mjs','products.css','products-ui.mjs','product-models.mjs','ink-on-paper.svg','CNAME','shared/brand.css','shared/bussei.svg','cover.svg','atlas.css','nobel-intro.css','future-ui.mjs','future-energy.css','future-energy-ui.mjs','future-intro.css','future-calc.mjs','style.css','collections.css','article.css','site.js','interactive.mjs','models.mjs','views.mjs','panels.mjs','materials.mjs','study-plots.mjs','physics.mjs','study.css','evidence.css','records.mjs','evidence.mjs','evidence-views.mjs','comparisons.mjs','comparison-views.mjs','comparison.css','archive-views.mjs','archive-data.mjs','archive.css']) {
  copyFileSync(new URL(file,import.meta.url),new URL(file.split('/').at(-1),dist))
}
write('solar-notice.txt',solarNotice+'\n')
for(const file of ['copper.mjs','copper-ui.mjs','copper.css'])copyFileSync(new URL(file,import.meta.url),new URL(file,dist))
write('data.mjs','export const data='+JSON.stringify(data)+',names='+JSON.stringify(names)+'\n')
const docs={}
for (const lang of ['ja','en']) {
  const en = lang==='en'
  const t = key => {
    if (!key || (en && !english[key])) throw Error('Missing text: '+key)
    return escape(en ? english[key] : key)
  }
  const prefix = en ? 'en/' : ''
  const root = 'https://features.bussei.jp/'
  const choose=(ja,eng)=>en?eng:ja
  const pending=new Map()
  const stories=articles(en,data)
  const href=id=>'/'+prefix+pagePath(id)
  const shareOnX=(id,heading)=>{
    const intent=new URL('https://x.com/intent/tweet')
    intent.searchParams.set('text',plain(heading))
    intent.searchParams.set('url',new URL(href(id),root).href)
    const label=choose('Xで共有','Share on X')
    const hint=choose('Xの投稿画面を新しいタブで開く','Open the X post composer in a new tab')
    const icon='<span aria-hidden="true">X</span>'
    return `<a class="article-share-x" href="${escape(intent.href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${hint}">${en?'Share on '+icon:icon+'で共有'}</a>`
  }
  const headline=text=>en?text:text.replace(/(結晶には必ず|繰り返しが|顕微鏡の|明るい点は|量子ドットは|なぜ粒径によって|色が変わるのか|フラーレンと|グラフェン、|同じ炭素で|高分子に|電流を流すには|金属有機構造体の|吸着性能を|半導体の接合から|銅酸化物の|超伝導を(?=どう)|なぜ青色LEDは|難しかったのか|リチウムイオン電池の|電圧を決めるのは|磁化の向きで|なぜ抵抗が|変わるのか|ノーベル賞を|12の実験で|ボーイング787の|複合材は|機体の|モーターの|鉄損は|回転数だけで|石器から|半導体まで、|材料の歴史を|ハードディスクの|1ビットは|トランジスタは|微細化で|アルミ1 kgの|再生で|エネルギーは|水素で|鉄をつくると|CO₂は|水電解に|白金族は|鉄スクラップに|銅が混じると|物性物理の|論文は|グラフェンと|MXene、|合金の|「未探索」は|第一原理計算で|格子定数は|材料データベースの|平均は|日本の|金属資源の|融点が|約4,000℃なら|何度まで|電気自動車に|必要な鉱物は|AIデータ|センターで|なぜ|直流800 Vを|ネオジム磁石は|どう強く|資料の版を|年度別の|炭化物の|融点を|数える品目を|1台分の|同じ電力を|銅の母線で|減磁曲線に|長方形を|ダイヤモンドの|硬さは|炭素繊維の|強度と|弾性率は|元素の(?=発見年)|発見年は|半導体に|ハフニウムを|ペロブスカイト|太陽電池の|変換効率は|どこまで|圧痕の|対角線を|密度と|引張特性を|発見年を|トランジスタの|絶縁膜を|研究セルの|測定面積で|銅線と|アルミ線、|同じ抵抗なら|どちらが|銅の熱伝導率は|低温で|超伝導の|臨界温度、|常圧と高圧で|ノーベル|物理学賞で|たどる|量子トンネル|材料探索AIの|合成成功率は|抵抗・断面積・|質量の|温度を変えて|熱伝導率を|五つの報告を|温度と圧力で|受賞テーマを|三つの経路で|同じ36件を|元素資源の|都市鉱山を|重さと金額で|スマホの中で|元素は何を|白金族の価格は|ネオジム磁石の|粒界拡散処理の|前後で比べる|回収した金属の|白金族5金属の|レアメタルは|本当に|副産物として|元素は|あと何年|電池材料の|性能と|地殻存在度と|2025年の|副産物はどこから、|埋蔵量と|正極の組成から|元素別の|15元素と|希土類の)/g,'$1<wbr>').replaceAll('800 V','800&nbsp;V')
  // Keep short Japanese questions readable on the cover and on share cards.
  const questionTitle=title=>en?title:title.replace(/(銅はなぜ|精鉱のまま|海を|光ファイバーの|中心を|なぜ|空洞に|価値は|重さで|42.6年分か？|等抵抗の|材料ほど|トランジスタに|鉄器時代の|長さと|発明の間隔は|面積が違う|太陽電池の|国別の|増え方は|件数と|合金の|データ53件で|組成は|いつ|白金族の|価格順位は|地殻に多い|金属ほど|都市鉱山の|主役は|鉄か、|輸入鉱石も|金属の|自給率に|銅の精製で|テルルは|銅の埋蔵量|「42.6年分」の|炭素繊維の|強度と|弾性率は|ダイヤモンドの|硬さは|荷重で|同じ抵抗で|銅線と|アルミ線は|どちらが|低温で|銅の熱伝導率は|保磁力が|増せば|磁石は|融点が|高ければ|超伝導の|臨界温度は|スマホの|画面にも|スズを|EVの|鉱物使用量は|本当に|半導体に|ハフニウムを|直流800 Vで|配線の|発熱は|ボーイング787の|複合材|モーターの|鉄損は|回転数だけで|ニホニウムの|発見は|材料の歴史は|どこで|ネオジム磁石は|どれだけ|ハードディスクの|1ビットは|微細化だけで|トランジスタは|量子トンネルで|何が|壁を|再生アルミの|省エネ率|水素製鉄の|CO₂排出量は|正極の|コバルトを|減らすと|太陽電池の|効率を|比べるときの|水電解に|白金族は|鉄スクラップの|銅を|国別の|論文数を|足すと|世界計を|論文数の|伸びは|倍率と|件数で|合金データが|53件でも|組成は|格子定数の|平均誤差が|ゼロなら|体積弾性率の|平均が|二つあるのは|材料合成の|成功率は|63％か)/g,'$1<wbr>').replace('800 V','800&nbsp;V')
  const home='/'+prefix
  const [first,second]=collections
  const sharedTopics=new Map(chapters.flatMap((chapter,i)=>chapter.topics.map((item,j)=>[item.article,{item,chapter,no:(i+1)+'-'+(j+1),index:i+1}])).filter(([id])=>id))
  const prizeSeries=[introId,...sharedTopics.keys()]
  sharedTopics.set(introId,{item:{id:'introduction',title:introTitle}})
  const catalog=collectionPages({plan,minerals,archive,chapters,live,href,home,t,choose,headline:questionTitle,number})
  page('',choose('特集一覧 | Bussei Features','All features | Bussei Features'),t('物質と社会のつながりを、データと図解で読み解きます。'),catalog.hub)
  for(const section of directories){
    page(section.id,t(section.title)+' | Bussei Features',t(section.description),catalog[section.id])
  }
  published.forEach(([topic,,id],i)=>{
    const a=stories[id]
    const reviewed=a.checked||checked
    const category=plan.find(g=>g.topics.some(row=>row[2]===id))
    const shared=sharedTopics.get(id)
    const overview=id===introId
    const prologue=id==='atlas'
    const feature=features.find(r=>r.slug===id)
    const inSeries=prologue||!!feature
    const ci=archive.findIndex(c=>c.slug===id)
    const copper=ci>=0
    const parent=shared?second:inSeries||copper?first:numbers
    const seriesTitle=t(parent.title)
    const contents=href(parent.id)
    const archiveLabel=n=>choose('旧版 · ','Archive · ')+t(archive[n].name)
    const group=copper?{id:'copper-archive'}:category
    const chapterLabel=g=>choose('第'+(plan.indexOf(g)+1)+'章','Chapter '+(plan.indexOf(g)+1))
    const label=overview?choose('序章','Introduction'):shared?choose('第'+shared.index+'章','Chapter '+shared.index)+'　'+shared.no:feature?choose('第'+(feature.i+1)+'章','Chapter '+(feature.i+1))+'　'+(feature.i+1)+'-'+(feature.j+1):prologue?choose('序章','Introduction'):copper?archiveLabel(ci):chapterLabel(category)+'　'+t(category.name)
    const storyTitle=feature&&!en?t(topic).replace(/(テルルだけを|銅鉱山の生産量|レアメタルは|金属資源は|あと何年|銅の生産コストと|市場価格は|排ガス浄化触媒に|日本は金属資源を|どこまで|銅をアルミニウムに|銅の生産で|CO₂は|どこから|都市鉱山は|天然鉱山より|鉄スクラップから|銅を取り除くのが|水素製鉄は|本当に|脱炭素化に|銅の電解採取に|必要な電力は|アルミニウムは|電気の缶詰」|電池材料の進化は|資源制約を|AIデータセンターは|大量の銅を)/g,'$1<wbr>'):copper?headline(t(topic)).replace('1 kg','1&nbsp;kg').replace(/(銅1&nbsp;kgの|製造に使う|エネルギーを|銅1&nbsp;kgを|つくると、|温室効果ガスは|国際価格から|電線の|元素資源の)/g,'$1<wbr>'):parent===numbers?questionTitle(t(topic)):headline(t(topic))
    const tocTitle=choose('目次','On this page')
    const relatedHeading=choose('関連ページ','Related reading')
    const other=related.get(id)
    const companion=other&&!a.see.some(link=>link.includes('href="'+href(other)+'"'))
      ?`<a href="${href(other)}">${t(published.find(row=>row[2]===other)[0])} ↗</a>`:''
    const sourceHeading=choose('出典','Sources')
    const part=(i,cls)=>a.parts?.[i]?`<span class="${cls}">${a.parts[i]}</span>`:''
    const entries=[['figure',a.figure],...a.sections.map(([heading],j)=>['section-'+(j+1),heading]),['related',relatedHeading],['sources',sourceHeading]]

    const rails=`<div class="reader-tools">
        <details class="series-index">
          <summary>${choose('記事一覧','Articles')}</summary>
          <nav aria-label="${seriesTitle}">
            <a class="rail-title" href="${contents}">${seriesTitle}</a>
            ${copper?copperRail(archive,id,t,choose,href):seriesRail(parent.id,id,t,choose,href)}
          </nav>
        </details>
        <details class="outline">
          <summary>${tocTitle}</summary>
          <nav aria-label="${tocTitle}">
            <div class="rail-title">${tocTitle}</div>
            ${entries.map(([anchor,heading],j)=>`${part(j,"outline-part")}<a href="#${anchor}">${heading}</a>`).join('')}
          </nav>
        </details>
      </div>`
    const trail=`<nav class="breadcrumbs" aria-label="${choose('現在位置','Breadcrumb')}">
      <a href="${home}">Features</a><a href="${contents}">${seriesTitle}</a>${shared?.chapter?`<a href="${contents}#${shared.chapter.id}">${t(shared.chapter.name)}</a>`:inSeries||overview?'':`<a href="${contents}#${group.id}">${copper?archiveLabel(ci):t(group.name)}</a>`}
    </nav>`
    const neighbor=step=>{
      if(shared){
        const next=prizeSeries[prizeSeries.indexOf(id)+step]
        if(!next)return ''
        const {item,no}=sharedTopics.get(next)
        const tag=no||choose('序章','Introduction')
        return '<a rel="'+(step<0?'prev':'next')+'" href="'+href(next)+'"><small>'+(step<0?'← '+tag:tag+' →')+'</small>'+t(item.title)+'</a>'
      }
      if(inSeries){
        const other=series[series.indexOf(id)+step]
        if(!other)return ''
        const target=features.find(f=>f.slug===other)
        const no=target?(target.i+1)+'-'+(target.j+1):choose('序章','Introduction')
        return `<a rel="${step<0?'prev':'next'}" href="${href(other)}"><small>${step<0?'← '+no:no+' →'}</small>${t(target?.topic||'元素資源の世界地図')}</a>`
      }
      const row=copper?copperRows[ci+step]:live[i+step]
      if(!row)return ''
      const prev=step<0
      const label=copper?archiveLabel(ci+step):chapterLabel(plan.find(g=>g.topics.includes(row)))
      return `<a rel="${prev?'prev':'next'}" href="${href(row[2])}"><small>${prev?'← '+label:label+' →'}</small>${questionTitle(t(row[0]))}</a>`
    }
    const story=`<main class="bussei-frame story${shared?' prize-story prologue chapter-story':''}${inSeries?' prologue':''}${feature?' chapter-story':''} reader">
      ${rails}
      <div class="story-content">
      <div class="story-path">${trail}</div>
      <article>
        <div class="feature-cover">
         <div class="copy"><div class="kicker" data-number="${number(copper?ci:inSeries?series.indexOf(id):shared?prizeSeries.indexOf(id):i)}"><span>${seriesTitle} / ${label}</span><b>${reviewed.replaceAll('-','.')}</b></div><h1>${storyTitle}</h1><p>${a.question}</p></div>
         ${shareOnX(id,t(topic))}
         ${illustration(id)}
        </div>
        <div class="column intro"><p>${a.lead}</p><div class="refs">${a.refs}</div></div>
        ${copper?copperFigure(id,a,choose):''}
        ${a.primary?a.primary:copper?'':`<figure data-story="${id}" id="figure" aria-labelledby="chart-title">
          <h2 id="chart-title">${prologue||shared?'<span class="fig-no">FIG. 01</span>':''}${headline(a.figure)}</h2><p class="guide">${a.guide}</p>
          <div class="controls" hidden>${controls(id,defaults[id],en,data)}</div>
          <div class="announcement" role="status" aria-atomic="true"></div>
          <noscript>${choose('初期条件での図を表示しています。条件を変更するにはJavaScriptを有効にしてください。','The chart shows the default values. Enable JavaScript to change the settings.')}</noscript>
          <div class="result">${render(id,defaults[id],en,data,names,land)}</div>
          <div class="copy-figure" hidden><button type="button">${choose('今の条件で図のリンクをコピー','Copy link with these settings')}</button><span role="status"></span></div>
          ${id==='solar'?'<!-- '+solarNotice+' -->':''}<figcaption>${a.caption}<div class="refs">${a.credit}</div></figcaption>
        </figure>`}
        <div class="column">
         ${a.sections.map(([title,p,c,q,d],j)=>`<section id="section-${j+1}"><h2>${part(j+1,"section-part")}${title}</h2><p>${p}</p>${c?'<div class="refs">'+c+'</div>':''}<p>${q}</p>${d?'<div class="refs">'+d+'</div>':''}${interpretation(id,j+1,choose)}${a.panels?.[j]||''}</section>`).join('')}
         <aside><h2 id="related">${relatedHeading}</h2><div class="related-links">${companion}${a.see.join('')}</div>
         <h2 id="sources">${sourceHeading}</h2>
         <!--bibliography-->
         <div class="refs">${choose('資料確認日','Accessed')} ${reviewed} · <a href="https://github.com/rd070672/features.bussei/blob/main/SOURCES.md#source-${id}">${choose('取得手順・利用条件・計算式','Methods and calculations (in Japanese)')} ↗</a></div></aside>
         <nav class="trail" aria-label="${seriesTitle}${choose('の記事を移動',' navigation')}">
          ${neighbor(-1)}<a class="back-index" href="${contents}#${shared?shared.item.id:prologue?'prologue':feature?feature.chapter.id:copper?group.id:'article-'+id}">${parent===numbers?choose('特集の目次','Contents'):seriesTitle+choose('の目次',' contents')}</a>${neighbor(1)}
         </nav>
        </div>
      </article></div></main>`
    page(id,t(topic)+' | Bussei Features',escape(a.description||a.question),formatReferences(story,en,a.sources))
  })
  const guide=futureArticle({t,choose,href,home,shareOnX})
  page(futureIntro,guide.title+' | Bussei Features',escape(guide.description),formatReferences(guide.html,en))
  futureStories.forEach(({article},i)=>{
    const report=energyArticle({t,choose,href,home,shareOnX},i)
    page(article,report.title+' | Bussei Features',escape(report.description),formatReferences(report.html,en))
  })
  for(const chapter of productPages){
    if(chapter.chapter||chapter.intro){
      const story=productStory({t,c:choose,href,home,shareOnX,en},chapter)
      page(chapter.article,t(chapter.title)+' | Bussei Features',escape(story.description),formatReferences(story.html,en))
      continue
    }
    const html=productArticle({t,c:choose,href,home,shareOnX},chapter)
    page(chapter.article,t(chapter.title)+' | Bussei Features',t(chapter.focus),formatReferences(html,en))
  }
  for(const id of moved){
    const dir=prefix+id+'/'
    mkdirSync(new URL(dir,dist),{recursive:true})
    write(dir+'index.html',redirectPage(lang,href(id)))
  }
  function page(...args){
    if(pending.has(args[0]))throw Error('Repeated page '+args[0])
    pending.set(args[0],args)
  }
  docs[lang]=publish(pending,{en,t,choose,href,collections,numbers})
  for(const args of pending.values())renderPage(...args)
  function renderPage(slug,title,description,content){
  const path=pagePath(slug)
  const body = read('shared/'+lang+'.html')
    .replace(/src="\/bussei\.svg(?:\?[^"]*)?"/g,'src="/bussei.svg?v='+themeVersion+'"')
    .replace('<!-- content -->',()=>content)
    .replace(/id="locale" href="[^"]+"/,'id="locale" href="/'+(en?'':'en/')+path+'"')
  const file=prefix+path+'index.html'
  if(pages.includes(file))throw Error('Duplicate canonical URL: '+file)
  const card='cards/'+(slug||'index')+'-'+lang+'.png'
  if(!process.argv.includes('--prepare-cards'))copyFileSync(new URL(card,import.meta.url),new URL(card,dist))
  const deepLink=slug===second.id?`<script>
// Old shared diagrams and section bookmarks used the collection URL.
function followOldArticle(){
  if (/^#(?:figure|section-[12]|related|sources)$/.test(location.hash) || ['tunnel','devices','resistance'].includes(new URLSearchParams(location.search).get('key'))) {
    const anchor=location.hash==='#section-2'?'#section-8':location.hash
    location.replace('${href('nobel')}'+location.search+anchor)
  }
}
addEventListener('hashchange',followOldArticle)
followOldArticle()
</script>`:''
  const isArticle=!!path&&!directories.some(c=>c.id===slug)
  const cuPage=archive.some(c=>c.slug===slug)
  const sectionRef=c=>({'@type':'CollectionPage',name:plain(t(c.title)),url:root+prefix+pagePath(c.id)})
  const energy=futureStories.some(t=>t.article===slug)
  const product=productPages.some(c=>c.article===slug)
  const parents=[]
  if(product)parents.push(collections.find(c=>c.id==='products'))
  else if(energy||slug===futureIntro)parents.push(collections.find(c=>c.id==='future'))
  else if(sharedTopics.has(slug))parents.push(second)
  else if(series.includes(slug)||cuPage)parents.push(first)
  if(live.some(row=>row[2]===slug))parents.push(numbers)
  const parent=isArticle?{isPartOf:parents.map(sectionRef)}:
    path?{isPartOf:{'@type':'CollectionPage',url:root+prefix}}:{hasPart:directories.map(sectionRef)}
  const schema={
    '@context':'https://schema.org','@type':isArticle?'Article':'CollectionPage',...parent,
    headline:plain(title.split(' | ')[0]),description:plain(description),inLanguage:lang,
    url:root+prefix+path,image:root+card,publisher:{'@type':'Organization',name:'Bussei.jp',url:'https://bussei.jp/'}
  }
  pages.push(file)
  mkdirSync(new URL(prefix+path,dist),{recursive:true})
  write(file,`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>${deepLink}
<meta name="description" content="${description}">
<meta property="og:type" content="${isArticle?'article':'website'}">
<meta property="og:site_name" content="Bussei Features">
<meta property="og:locale" content="${en?'en_GB':'ja_JP'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${root+prefix+path}">
<meta property="og:image" content="${root+card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<link rel="canonical" href="${root+prefix+path}">
<link rel="alternate" hreflang="ja" href="${root+path}">
<link rel="alternate" hreflang="en" href="${root}en/${path}">
<link rel="icon" href="/bussei.svg?v=${themeVersion}">
<link rel="stylesheet" href="/brand.css?v=${themeVersion}">
<link rel="stylesheet" href="/style.css?v=${themeVersion}">
<link rel="stylesheet" href="/article.css?v=${themeVersion}">
<link rel="stylesheet" href="/study.css">
<link rel="stylesheet" href="/evidence.css">
<link rel="stylesheet" href="/comparison.css">
<link rel="stylesheet" href="/archive.css">
<link rel="stylesheet" href="/collections.css?v=${themeVersion}">
${['',first.id,...series].includes(slug)||sharedTopics.has(slug)?'<link rel="stylesheet" href="/atlas.css?v=chapter-index">':''}
${energy?'<link rel="stylesheet" href="/atlas.css?v=chapter-index"><link rel="stylesheet" href="/future-intro.css"><link rel="stylesheet" href="/future-energy.css"><script type="module" src="/future-energy-ui.mjs"></script>':''}
${slug===futureIntro?'<link rel="stylesheet" href="/atlas.css?v=chapter-index"><link rel="stylesheet" href="/future-intro.css"><script type="module" src="/future-calc.mjs"></script>':''}
${slug===introId?'<link rel="stylesheet" href="/nobel-intro.css">':''}
${product?'<link rel="stylesheet" href="/products.css?v=products-6"><script type="module" src="/products-ui.mjs"></script>':''}
${numberStories.includes(slug)?`<link rel="stylesheet" href="/numbers.css?v=${themeVersion}"><script type="module" src="/numbers-models.mjs?v=${themeVersion}"></script>`:''}
${isArticle&&!numberStories.includes(slug)&&!product&&!energy&&slug!==futureIntro&&!cuPage&&slug!==introId&&!standalone.includes(slug)&&!features.some(f=>f.slug===slug)?'<script type="module" src="/interactive.mjs"></script>':''}
${cuPage?'<link rel="stylesheet" href="/copper.css"><script type="module" src="/copper-ui.mjs"></script>':''}
<link rel="stylesheet" href="/publication.css?v=${themeVersion}">
<script defer src="/site.js?v=${themeVersion}"></script>
<script>${analyticsScript('https://features.bussei.jp')}</script></head>
<body>
${body}
</body></html>
`)
}
}
feeds(write,docs)
writeSitemap(dist,pages)
// The portal waits for the published feature feeds before refreshing search.
if(/^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA??''))write('revision.txt',process.env.GITHUB_SHA+'\n')
