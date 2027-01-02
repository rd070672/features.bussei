import {chapterLabels} from './chapter-labels.mjs'
import {introId,introTitle} from './routes.mjs'
import {future,futureChapters,futureContents} from './future.mjs'
import {mineralContents} from './mineral-index.mjs'
import {illustration} from './art.mjs'
import previews from './preview-plan.json' with {type:'json'}

// Chapter positions and article numbers are independent of collection names.
export const collections=[
  {id:'materials',introAnchor:'prologue',title:'金属資源の科学',art:'chuquicamata.webp',
    description:'鉱山からリサイクルまで、金属の供給を左右する技術と経済を読み解きます。'},
  {id:'nobel-materials',title:'物質の常識を変えた発見',art:'nobel-cover.webp',
    description:'ノーベル賞につながった発見を、原著論文の図と実験からたどります。'},
  future,...previews
]
// First article date. Leave issues with only a prospective contents page undated.
const issueDates={materials:'2026-12-30','nobel-materials':'2026-12-31',future:'2026-12-31',products:'2026-12-31'}
// Weekly dates on the hub only. Each contents page keeps its first article date.
const hubDates={
  materials:'2026-11-27','nobel-materials':'2026-12-04',future:'2026-12-11',
  products:'2026-12-18','ai-discovery':'2026-12-25',industry:'2027-01-01'
}
export const numbers={
  id:'numbers',title:'数字で読む物質・材料研究',
  description:'銅はなぜ精鉱のまま海を渡るのか。光ファイバーの中心を空洞にすると、なぜ光が遠くまで届くのか。実験と統計から、材料の性質と使い方を読み解きます。'
}
// Past features appear after the numbered collections in the article directory.
export const pastFeatures=[numbers]
export const newestFirst=collections.toReversed()
export const recent=newestFirst.slice(0,4)
export const archived=newestFirst.slice(4)
const arrow='<span aria-hidden="true"> →</span>'
export function collectionPages({plan,minerals,chapters,live,href,home,t,choose,headline}){
  const [first,second]=collections
  const groups=[minerals,chapters,futureChapters,...previews.map(p=>p.chapters)]
  function mark({id,introDate},i,index){
    const label=choose(`第${i+1}回`,`Feature ${i+1}`)
    const firstDate=issueDates[id]??introDate
    const date=index?(hubDates[id]??firstDate):firstDate
    const stamp=date?`<span class="issue-date">${choose('掲載日','Published')} <time datetime="${date}">${date.replaceAll('-','.')}</time></span>`:''
    return `<div class="series-mark"><strong>${label}</strong>${stamp}</div>`
  }
  const chapter=i=>choose(`第${i+1}章`,`Chapter ${i+1}`)
  const archiveTitle=t(numbers.title)
  const wrap=s=>choose(s.replace(/(鉱山から|リサイクルまで、|金属の供給を|左右する|技術と経済を|ノーベル賞に|つながった|発見を、|原著論文の|図と実験から|金星探査機で|材料の性能を、|つながりを、)/g,'$1<wbr>'),s)
  // Soft breaks keep the scientific terms together whenever the available width allows.
  const phraseBreaks=s=>choose(s.replace(/(ボールペンや|スマートフォンを分解し、|使い心地を決める|AIが提案した結晶を、|既知物質との照合や|合成、構造解析、|鋼板、シリコンウエハー、|炭素繊維を例に、|製造工程が|半導体メモリから|磁気記録まで、|材料が情報を記憶する)/g,'$1<wbr>'),s)
  const chapterName=s=>choose(s.replace(/(フラッシュメモリは|材料そのものに)/,'$1<wbr>'),s)
  function banner(section,i,index){
    const h=index?'h2':'h1', tag=index?'a':'div'
    const open=index?` href="${href(section.id)}"`:''
    if(section.chapters){
      const {photo}=section
      return `<${tag} class="series-cover upcoming ${section.id}"${open}>
        <div class="series-title">
          ${mark(section,i,index)}
          <${h}>${t(section.title).replace(/(身近な製品の|AIは新材料を|日本の産業を|1ビットの)/,'$1<wbr>')}</${h}>
          <p>${section.id==='cold-fusion'?t(section.description):phraseBreaks(t(section.description))}</p>
          ${index?`<span class="open-series">${t('目次を見る')}${arrow}</span>`:''}
        </div>
        <img src="/${section.art}" width="${photo.width}" height="${photo.height}" alt="${choose(photo.ja,photo.en)} · ${photo.author}${photo.original?'':' · '+photo.license}">
      </${tag}>`
    }
    const action=index?`<span class="open-series">${t('目次を見る')}${arrow}</span>`:''
    return `<${tag} class="series-cover ${section.id}"${open}>
      <div class="series-title">
        ${mark(section,i,index)}
        <${h}>${index&&i===2?t(section.title).replace('阻む','阻む<wbr>'):t(section.title)}</${h}>
        <p>${wrap(t(section.description))}</p>
        ${action}
      </div>
      <img src="/${section.art}" width="${i===2?1280:i?800:1920}" height="${i===2?853:i?1075:754}" alt="${i===2?choose("核融合実験装置WESTの内部、Christophe Roux / IRFM 撮影、CC BY 4.0","Interior of WEST, Christophe Roux / IRFM, CC BY 4.0"):i?choose('アルフレッド・ノーベルの肖像写真','Portrait of Alfred Nobel'):choose('チリのチュキカマタ銅鉱山、Berg2 撮影、CC BY-SA 4.0','Chuquicamata mine in Chile, photo by Berg2, CC BY-SA 4.0')}">
    </${tag}>`
  }
  const sources=`<aside><h2>${t('データと出典について')}</h2><p>${t('各記事では、図表と本文に原著論文や公的統計などの出典を示します。実測値、推計値、予測値を区別し、対象年、単位、比較条件、集計方法を明記します。')}</p><p><a href="https://commons.wikimedia.org/wiki/File:Chuquicamata_Mine_Panorama.jpg">${choose('表紙写真　チリのチュキカマタ銅鉱山（2015年）','Cover photograph of the Chuquicamata mine in Chile (2015)')}</a> · Berg2 / Wikimedia Commons · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> ${choose('（トリミング・色調調整）','(cropped and toned)')}</p></aside>`
  // Preserve old archive fragments without duplicating the chapter lists.
  const legacy=(id,to,anchor=id)=>`<a hidden id="${id}" data-subject href="${href(to)}${anchor?'#'+anchor:''}"></a>`
  const legacyLinks=plan.map(g=>legacy(g.id,numbers.id)).join('')
  const formerEntries=legacy('article-atlas','atlas','')+legacy('article-nobel','nobel','')
  const oldLibrary=formerEntries+legacyLinks+live.map(([,,id])=>legacy('article-'+id,numbers.id)).join('')
  const oldChapters=['prologue',...minerals.map(g=>g.id)].map(id=>legacy(id,first.id)).join('')
  const hub=`<main class="bussei-frame features hub">
    <header><h1>${choose('Features <span>特集</span>','Features')}</h1><p>${wrap(t('物質と社会のつながりを、データと図解で読み解きます。'))}</p></header>
    <div class="series-grid">${recent.map(s=>banner(s,collections.indexOf(s),true)).join('')}</div>
    <a class="archive-more" href="#past-features">${choose('過去の特集へ','Past features')}${arrow}</a>
    ${legacyLinks}
  </main>`
  function chapterGuide(section,chapters){
    const labels=chapterLabels[section.id]
    const links=chapters.map((g,j)=>{
      const short=labels?.[g.id]
      const name=short?choose(...short):t(g.name)
      return `<a href="#${g.id}" title="${t(g.name)}"><span>${chapter(j)}</span> ${name}</a>`
    })
    const label=t('章から探す')
    if(!section.parts)return `<nav class="jump-links chapter-guide" id="chapters" aria-label="${label}">${links.join('')}</nav>`

    const starts=section.parts.map(part=>chapters.findIndex(ch=>ch.id===part.start))
    const parts=section.parts.map(({name},j)=>{
      const list=links.slice(starts[j],starts[j+1]).join('')
      return `<div class="chapter-part"><strong>${t(name)}</strong><div>${list}</div></div>`
    })
    return `<nav class="jump-links chapter-guide" id="chapters" aria-label="${label}">${parts.join('')}</nav>`
  }
  function otherFeatures(current){
    const label=choose('ほかの特集','Other features')
    const links=collections.map((item,j)=>item===current?'':
      `<a class="${item.id}" href="${href(item.id)}"><span>${choose('第'+(j+1)+'回','Feature '+(j+1))}</span> ${t(item.title)}</a>`)
    return `<nav class="other-features" aria-label="${label}">
      <div><strong>${label}</strong><a href="#chapters">${choose('章一覧へ ↑','Back to chapters ↑')}</a></div>
      <div class="issue-links">${links.join('')}</div>
      <div><a href="${home}">${t('特集一覧')}</a>${current===numbers?'':`<a href="${href(numbers.id)}">${choose('データ記事','Data stories')}</a>`+`<a href="${home}#past-features">${choose('過去の特集','Past features')}${arrow}</a>`}</div>
    </nav>`
  }
  function collection(section,i,body){
    function adjacent(j){
      if(j===collections.length)return `<a href="${home}#past-features">${choose('過去の特集','Past features')} →</a>`
      const other=collections[j]
      if(!other)return '<span></span>'
      const label=choose('第'+(j+1)+'回','Feature '+(j+1))+' '+t(other.title)
      return '<a href="'+href(other.id)+'">'+(j<i?'← '+label:label+' →')+'</a>'
    }
    const links=adjacent(i-1)+'<a href="'+home+'">'+t('特集一覧')+'</a>'+adjacent(i+1)
    return `<main class="bussei-frame features collection ${section.id}">
      <nav class="collection-nav" aria-label="${t('特集一覧')}">${links}</nav>
      ${banner(section,i,false)}
      ${chapterGuide(section,groups[i])}
      ${section.id==='industry'?legacy('recording','memory',''):''}
      ${i===0?mineralContents(minerals,t,choose,href):''}
      ${body}
      ${otherFeatures(section)}
    </main>`
  }
  function previewContents(section){
    const {photo}=section
    const topicArrow='<span aria-hidden="true">&nbsp;→</span>'
    const credit=photo.original?`<aside class="photo-credit"><h2>${choose('表紙イラスト','Cover illustration')}</h2><p>${choose(photo.ja,photo.en)} · ${photo.author}</p></aside>`:`<aside class="photo-credit"><h2>${choose('表紙写真','Cover photograph')}</h2>
      <p><a href="${photo.source}">${choose(photo.ja,photo.en)}</a> · ${photo.author} (${photo.year}) · Wikimedia Commons · <a href="${photo.terms}">${photo.license}</a>
      ${choose('（写真の一部を切り出し、紺色を重ねて表示）','(cropped and displayed with a navy overlay)')}</p></aside>`
    const intro=section.introArticle?
      `<a class="prize-intro" id="introduction" href="${href(section.introArticle)}"><small>${choose('序章','Introduction')}</small><strong>${t(section.intro)}${arrow}</strong><span>${section.introSummary?choose(...section.introSummary):choose('牛乳パックを開く二つの動作から、全5章の見どころを紹介します。','Two movements open a milk carton and introduce the questions behind all five chapters.')}</span></a>`:
      `<div class="prize-intro"><small>${choose('序章','Introduction')}</small><strong>${t(section.intro)}</strong>
      <span>${choose('序章と各章の記事は準備中です。','The introduction and articles are in preparation.')}</span></div>`
    const end=section.epilogue?`<div class="prize-intro" id="epilogue"><small>${choose('終章','Epilogue')}</small><strong>${t(section.epilogue)}</strong><span>${t('準備中')}</span></div>`:''
    return intro+'<div class="chapters planned">'+section.chapters.map((group,i)=>
      `<section class="chapter" id="${group.id}">
        <h2><span>${chapter(i)}</span>${group.article?`<a href="${href(group.article)}">${t(group.name)}${arrow}</a>`:chapterName(t(group.name))}</h2>
        <p>${t(group.focus)}</p>
        <ol>${group.topics.map((title,j)=>`<li><h3>${group.articles?.[j]?`<a href="${href(group.articles[j])}">${t(title)}${topicArrow}</a>`:group.article?`<a href="${href(group.article)}#${group.anchors[j]}">${t(title)}${topicArrow}</a>`:t(title)}</h3>${group.article||group.articles?.[j]?'':`<small>${t('準備中')}</small>`}</li>`).join('')}</ol>
      </section>`).join('')+'</div>'+end+credit
  }
  function library(group,i){
    const rows=group.topics.map(([topic,graphic,slug])=>`<li id="article-${slug}"><a class="story-link" href="${href(slug)}">
      <div class="thumb">${illustration(slug)}</div>
      <div class="story-label"><h3>${headline(t(topic))}${arrow}</h3><p>${t(graphic)}</p></div>
    </a></li>`).join('\n')
    return `<section class="subject" id="${group.id}"><h2><span>${chapter(i)}</span> ${t(group.name)}</h2>
      <p class="subject-focus">${t(group.focus)}</p><ul>${rows}</ul></section>`
  }
  function prizeLink(key){
    if(!/^[PC]\d{4}$/.test(key))throw Error('Invalid prize '+key)
    const physics=key[0]==='P', year=key.slice(1)
    const label=t(physics?'物理学賞':'化学賞')
    const url='https://www.nobelprize.org/prizes/'+(physics?'physics':'chemistry')+'/'+year+'/summary/'
    return `<a class="prize" href="${url}">${choose(year+'年 '+label,label+' '+year)} <span aria-hidden="true">↗</span></a>`
  }
  function chapterList(group,i){
    const rows=group.topics.map(({title,id,article,prizes})=>{
      const label=t(title)
      const heading=article?`<a href="${href(article)}">${label}${arrow}</a>`:label
      const state=article?'':`<small>${t('準備中')}</small>`
      return `<li id="${id}" class="topic${article?' available':''}"><div><h3>${heading}</h3></div>${state}<div class="awards">${prizes.map(prizeLink).join('')}</div></li>`
    }).join('\n')
    return `<section class="chapter" id="${group.id}"><h2><span>${chapter(i)}</span>${t(group.name)}</h2><ul>${rows}</ul></section>`
  }
  const introduction=`<a class="prize-intro" id="introduction" href="${href(introId)}"><small>${choose('序章','Introduction')}</small><strong>${t(introTitle)}${arrow}</strong><span>${choose('銅酸化物の超伝導は1年、超伝導回路の量子トンネル効果は40年。12本の原著論文から、発見の決め手となった測定をたどります。','One year for superconductivity in cuprates, 40 for quantum tunnelling in a circuit. Explore the decisive measurements in 12 original papers.')}</span></a>`
  const prizeSources=`<aside><h2>${t('データと出典について')}</h2><p>${t('章の構成とテーマの選定はBussei.jpによるものです。共同受賞の場合は、テーマに関連する功績に焦点を当てています。')}</p><p><a href="https://commons.wikimedia.org/wiki/File:AlfredNobel_adjusted.jpg">${choose('表紙写真　アルフレッド・ノーベルの肖像（1896年以前）','Cover photograph of Alfred Nobel, before 1896')}</a> · Gösta Florman / The Royal Library · Wikimedia Commons (public domain)</p></aside>`
  return {
    hub,
    archiveCovers:`<div class="series-grid">${archived.map(s=>banner(s,collections.indexOf(s),true)).join('')}</div>`,
    numbers:`<main class="bussei-frame features numbers" id="library">
      <nav class="collection-nav"><a href="${home}">← ${t('特集一覧')}</a></nav>
      <div class="numbers-heading"><div><div class="series-mark"><strong>${choose('過去の特集','Past features')}</strong></div>
      <h1>${archiveTitle.replace('数字で読む','数字で読む<wbr>')}</h1>
      <p>${t(numbers.description)}</p></div>${illustration('alloy-space')}</div>
      ${chapterGuide(numbers,plan)}
      ${plan.map(library).join('')}
      ${otherFeatures(numbers)}
      ${oldChapters}${formerEntries}
    </main>`,
    ...Object.fromEntries(previews.map(s=>[s.id,collection(s,collections.indexOf(s),previewContents(s))])),
    future:collection(future,2,futureContents(t,choose,href)),
    materials:collection(first,0,legacy('library',numbers.id,'')+oldLibrary+sources),
    'nobel-materials':collection(second,1,introduction+'<div class="chapters">'+chapters.map(chapterList).join('')+'</div>'+prizeSources)
  }
}
