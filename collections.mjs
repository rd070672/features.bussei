import {introId,introTitle,futureIntro,futureTitle} from './routes.mjs'
import {future,futureChapters,futureContents} from './future.mjs'
import {mineralContents} from './mineral-index.mjs'
import {illustration} from './art.mjs'
import previews from './preview-plan.json' with {type:'json'}

// Chapter positions and article numbers are independent of collection names.
export const collections=[
  {id:'materials',title:'金属資源の科学',art:'chuquicamata.webp',
    description:'鉱山から先端材料、そして資源循環へ。金属の供給を左右する技術と経済を、実験と統計から読み解きます。'},
  {id:'nobel-materials',title:'物質の常識を変えた発見',art:'nobel-cover.webp',
    description:'ノーベル物理学賞・化学賞に輝いた研究は、物質の見方をどう変えたのか。原著論文の図と実験からたどります。'},
  future,...previews
]
const arrow='<span aria-hidden="true"> →</span>'
export function collectionPages({plan,minerals,archive,chapters,live,href,home,t,choose,headline,number}){
  const [first,second]=collections
  const groups=[minerals,chapters,futureChapters,...previews.map(p=>p.chapters)]
  const bySlug=new Map(live.map(([title,,slug],i)=>[slug,{title,index:number(i)}]))
  const topics=chapters.flatMap(c=>c.topics)
  const available=topics.filter(r=>r.article)
  for(const {article,title} of available)if(!bySlug.has(article))bySlug.set(article,{title})
  const publishedCount=1+minerals.reduce((n,row)=>n+(row.articles?.length||0),0)
  const progress=choose('序章を含めて'+publishedCount+'本公開中',publishedCount+' articles available')
  const summary=groups.map((group,i)=>{
    const total=group.flatMap(c=>c.topics).length
    return choose(`特集 第${i+1}回　序章＋全${group.length}章・${total}テーマ`,
      `Feature ${i+1} · Introduction + ${group.length} chapters · ${total} topics`)
  })
  const chapter=i=>choose(`第${i+1}章`,`Chapter ${i+1}`)
  const archiveTitle=choose('材料データ記事一覧','Materials archive')
  const pending=topics.length-available.length
  const status=pending
    ?choose(`序章を含めて${available.length+1}本公開中・${pending}本準備中`,`${available.length+1} articles including the introduction · ${pending} in preparation`)
    :choose(`序章を含む全${available.length+1}本を公開中`,`All ${available.length+1} articles available, including the introduction`)
  const wrap=s=>choose(s.replace(/(鉱山から|先端材料、|そして|資源循環へ。|金属の供給を|左右する|技術と経済を、|実験と統計から|ノーベル物理学賞・|化学賞に|輝いた研究は、|物質の見方を|どう変えたのか。|原著論文の|図と実験から|つながりを、|元素の産地や|材料の性能、|研究の動向を|物理学賞と|化学賞の|受賞研究を、|原著論文から)/g,'$1<wbr>'),s)
  function banner(section,i,index){
    const h=index?'h2':'h1', tag=index?'a':'div'
    const open=index?` href="${href(section.id)}"`:''
    if(section.chapters){
      const {photo}=section
      const label=choose('予告','Preview')
      return `<${tag} class="series-cover upcoming ${section.id}"${open}>
        <div class="series-title">
          <div class="series-mark"><strong>${label} · ${summary[i]}</strong></div>
          <${h}>${t(section.title).replace(/(身の回りの製品を|AIは新材料を|日本の産業を)/,'$1<wbr>')}</${h}>
          <p>${t(section.description)}</p>
          ${index?`<span class="open-series">${choose('予告を見る','View preview')}${arrow}</span>`:''}
        </div>
        <img src="/${section.art}" width="${photo.width}" height="${photo.height}" alt="${choose(photo.ja,photo.en)} · ${photo.author} · ${photo.license}">
      </${tag}>`
    }
    const action=index?`<span class="open-series">${t('目次を見る')}${arrow}</span>`:
      i===2?`<a class="open-series" href="${href(futureIntro)}">${choose('序章を読む','Read the prologue')}${arrow}</a>`:i===0?'':`<a class="open-series" href="${href(introId)}">${choose("序章を読む","Read the introduction")}${arrow}</a>`
    return `<${tag} class="series-cover ${section.id}"${open}>
      <div class="series-title">
        <div class="series-mark"><strong>${summary[i]}</strong></div>
        <${h}>${wrap(t(section.title))}</${h}>
        <p>${wrap(t(section.description))}</p>
        ${action}
      </div>
      <img src="/${section.art}" width="${i===2?1280:i?800:1920}" height="${i===2?853:i?1075:754}" alt="${i===2?choose("核融合実験装置WESTの内部、Christophe Roux / IRFM 撮影、CC BY 4.0","Interior of WEST, Christophe Roux / IRFM, CC BY 4.0"):i?choose('アルフレッド・ノーベルの肖像写真','Portrait of Alfred Nobel'):choose('チリのチュキカマタ銅鉱山、Berg2 撮影、CC BY-SA 4.0','Chuquicamata mine in Chile, photo by Berg2, CC BY-SA 4.0')}">
    </${tag}>`
  }
  const sources=`<aside><h2>${t('データと出典について')}</h2><p>${t('各記事では、図表と本文に原著論文や公的統計などの出典を示します。実測値、推計値、予測値を区別し、対象年、単位、比較条件、集計方法を明記します。')}</p><p><a href="https://commons.wikimedia.org/wiki/File:Chuquicamata_Mine_Panorama.jpg">${choose('表紙写真　チリのチュキカマタ銅鉱山（2015年）','Cover photograph of the Chuquicamata mine in Chile (2015)')}</a> · Berg2 / Wikimedia Commons · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> ${choose('（トリミング・色調調整）','(cropped and toned)')}</p></aside>`
  function shortcuts(section,i){
    const links=groups[i].map((group,j)=>{
      return `<a href="${href(section.id)}#${group.id}"><span class="chapter-label">${chapter(j)}</span><strong>${t(group.heading??group.name)}</strong>${arrow}</a>`
    }).join('')
    const archive=plan.map(g=>`<a hidden id="${g.id}" data-subject href="${href(section.id)}#${g.id}">${t(g.name)}</a>`).join('')
    const cross=i===2?`<div class="preview"><p>${choose("序章と全4章・12テーマを公開中","Introduction and all twelve articles in four chapters")}</p><a href="${href(futureIntro)}">${t(futureTitle)}${arrow}</a>${futureChapters.map(({topics:[first]})=>`<a href="${href(first.article)}">${t(first.title)}${arrow}</a>`).join('')}</div>`:i===1?`<div class="preview"><p>${status}</p><a href="${href(introId)}"><small>${choose("序章","Intro")}</small> ${t(introTitle)}${arrow}</a>${available.slice(0,1).map(({article})=>`<a href="${href(article)}">${t(bySlug.get(article).title)}${arrow}</a>`).join("")}</div>`:`<div class="preview"><p>${progress}</p><a href="${href('atlas')}">${t(bySlug.get('atlas').title)}${arrow}</a></div>${archive}`
    return `<section class="shortcuts ${section.id}">
      <h2><span>${t(section.title)}</span>${t('章から探す')}</h2>
      <nav aria-label="${t(section.title)}${choose('の目次',' contents')}">${links}</nav>${section.chapters?'':cross}
    </section>`
  }
  const hub=`<main class="bussei-frame features hub">
    <header><h1>${choose('Features <span>特集</span>','Features')}</h1><p>${wrap(t('物質と社会のつながりを、データと図解で読み解きます。'))}</p></header>
    <div class="series-grid">${collections.slice(0,3).map((s,i)=>banner(s,i,true)).join('')}</div>
    <div class="series-grid announcements">${previews.map(s=>banner(s,collections.indexOf(s),true)).join('')}</div>
    <div class="series-grid indices">${collections.map(shortcuts).join('')}</div>
  </main>`
  function collection(section,i,body){
    const sibling=collections[i===0?1:i-1]
    const next=collections[(i+1)%collections.length]
    return `<main class="bussei-frame features collection ${section.id}">
      <nav class="collection-nav" aria-label="${t('特集一覧')}">
        <a href="${home}">← ${t('特集一覧')}</a>
        <a href="${href(sibling.id)}">${t(sibling.title)}${arrow}</a>
      </nav>
      ${banner(section,i,false)}
      ${i===0?mineralContents(minerals,t,choose,href):''}
      ${i===0?'':`<nav class="jump-links" aria-label="${t('章から探す')}">
        ${i===2?`<a href="#topics">${choose('テーマ一覧','All topics')}</a>`:''}${groups[i].map(g=>`<a href="#${g.id}">${t(g.name)}</a>`).join('')}
      </nav>`}
      ${body}
      <nav class="collection-nav lower" aria-label="${t('特集の目次')}"><a href="${home}">← ${t('特集一覧')}</a><a href="${href(next.id)}">${t(next.title)}${arrow}</a></nav>
    </main>`
  }
  function previewContents(section){
    const {photo}=section
    const credit=`<aside class="photo-credit"><h2>${choose('表紙写真','Cover photograph')}</h2>
      <p><a href="${photo.source}">${choose(photo.ja,photo.en)}</a> · ${photo.author} (${photo.year}) · Wikimedia Commons · <a href="${photo.terms}">${photo.license}</a>
      ${choose('（写真の一部を切り出し、紺色を重ねて表示）','(cropped and displayed with a navy overlay)')}</p></aside>`
    const intro=`<div class="prize-intro"><small>${choose('序章','Introduction')}</small><strong>${t(section.intro)}</strong>
      <span>${choose('序章と各章の記事は準備中です。','The introduction and articles are in preparation.')}</span></div>`
    return intro+'<div class="chapters planned">'+section.chapters.map((group,i)=>
      `<section class="chapter" id="${group.id}">
        <h2><span>${chapter(i)}</span>${t(group.name)}</h2>
        <p>${t(group.focus)}</p>
        <ol>${group.topics.map((title,j)=>`<li><small>${i+1}-${j+1}</small><h3>${t(title)}</h3></li>`).join('')}</ol>
      </section>`).join('')+'</div>'+credit
  }
  function library(group){
    const bounds=[group.topics[0],group.topics.at(-1)].map(r=>bySlug.get(r[2]).index).join('–')
    const rows=group.topics.map(([topic,graphic,slug])=>{
      const no=bySlug.get(slug).index
      return `<li id="article-${slug}"><a class="story-link" href="${href(slug)}">
       <div class="thumb">${illustration(slug)}</div>
       <div class="story-label"><small>${choose('第'+no+'回','Article '+no)}</small>
        <h3>${headline(t(topic))}${arrow}</h3><p>${t(graphic)}</p></div>
      </a></li>`
    }).join('\n')
    return `<section class="subject" id="${group.id}"><h2>${t(group.name)}<small>${choose('第'+bounds+'回','Articles '+bounds)}</small></h2><ul>${rows}</ul></section>`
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
      const state=article?`<strong>${t('公開中')}</strong>`:`<small>${t('準備中')}</small>`
      return `<li id="${id}" class="topic${article?' available':''}"><div><h3>${heading}</h3></div>${state}<div class="awards">${prizes.map(prizeLink).join('')}</div></li>`
    }).join('\n')
    return `<section class="chapter" id="${group.id}"><h2><span>${chapter(i)}</span>${t(group.name)}</h2><ul>${rows}</ul></section>`
  }
  const introduction=`<a class="prize-intro" id="introduction" href="${href(introId)}"><small>${choose('序章','Introduction')}</small><strong>${t(introTitle)}${arrow}</strong><span>${choose('原著の発表年と受賞年から4章を見渡します。','Compare publication and award years across all four chapters.')}</span></a>`
  const prizeNotice=`<div class="prize-note"><strong>${status}</strong><p>${t('受賞年のリンクから、ノーベル賞公式サイトの授賞理由を確認できます。')}</p></div>`
  const prizeSources=`<aside><h2>${t('データと出典について')}</h2><p>${t('章の構成とテーマの選定はBussei.jpによるものです。共同受賞の場合は、テーマに関連する功績に焦点を当てています。')}</p><p><a href="https://commons.wikimedia.org/wiki/File:AlfredNobel_adjusted.jpg">${choose('表紙写真　アルフレッド・ノーベルの肖像（1896年以前）','Cover photograph of Alfred Nobel, before 1896')}</a> · Gösta Florman / The Royal Library · Wikimedia Commons (public domain)</p></aside>`
  return {
    hub,
    ...Object.fromEntries(previews.map(s=>[s.id,collection(s,collections.indexOf(s),previewContents(s))])),
    future:collection(future,2,futureContents(t,choose,href)),
    materials:collection(first,0,
      `<details class="cu-library" id="library"><summary>${archiveTitle} <small>${choose('既刊を分野別に見る','Browse previously published articles')}</small></summary>
      <nav class="jump-links" aria-label="${archiveTitle}">${plan.map(g=>`<a href="#${g.id}">${t(g.name)}</a>`).join('')}</nav>`+
      plan.map(library).join('')+`<section class="subject" id="copper-archive"><h2>${choose('銅の計算例（旧版）','Copper calculations (archive)')}</h2><ul>${archive.map(r=>`<li><a class="story-link" href="${href(r.slug)}"><div class="thumb">${illustration(r.slug)}</div><div class="story-label"><h3>${t(r.title)}${arrow}</h3></div></a></li>`).join('')}</ul></section></details>`+sources),
    'nobel-materials':collection(second,1,introduction+prizeNotice+'<div class="chapters">'+chapters.map(chapterList).join('')+'</div>'+prizeSources)
  }
}

export function prizeRail(chapters,t,choose,href,current){
  const label='<small>'+choose('序章','Introduction')+'</small>'+t(introTitle)
  const intro=current===introId?'<strong aria-current="page">'+label+'</strong>':'<a href="'+href(introId)+'">'+label+'</a>'
  return `<div class="atlas-rail">${intro}${chapters.map(({id,name,topics},i)=>
    `<a href="${href('nobel-materials')}#${id}"><small>${choose('第'+(i+1)+'章','Chapter '+(i+1))}</small>${t(name)}</a>`+
    topics.map(({article,title},j)=>{
      if(!article)return ''
      const label=`<small>${i+1}-${j+1}</small>${t(title)}`
      return article===current?`<strong aria-current="page">${label}</strong>`:`<a href="${href(article)}">${label}</a>`
    }).join('')
  ).join('')}</div>`
}
