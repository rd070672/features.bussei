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
export const numbers={
  id:'numbers',title:'数字で読む物質・材料研究',
  teaser:['資源の自給率から、磁石の強さ、材料合成の成功率まで。','Explore mineral supplies, the strength of magnets and the success rate of materials synthesis.'],
  description:'銅はなぜ精鉱のまま海を渡るのか。光ファイバーの中心を空洞にすると、なぜ光が遠くまで届くのか。実験と統計から、材料の性質と使い方を読み解きます。'
}
// Past features share a row on the home page and do not affect issue numbers.
export const pastFeatures=[numbers]
const arrow='<span aria-hidden="true"> →</span>'
export function collectionPages({plan,minerals,archive,chapters,live,href,home,t,choose,headline}){
  const [first,second]=collections
  const groups=[minerals,chapters,futureChapters,...previews.map(p=>p.chapters)]
  const topics=chapters.flatMap(c=>c.topics)
  const available=topics.filter(r=>r.article)
  const summary=groups.map((group,i)=>{
    const total=group.flatMap(c=>c.topics).length
    return choose(`特集 第${i+1}回　序章＋全${group.length}章・${total}テーマ`,
      `Feature ${i+1} · Introduction + ${group.length} chapters · ${total} topics`)
  })
  const chapter=i=>choose(`第${i+1}章`,`Chapter ${i+1}`)
  const archiveTitle=t(numbers.title)
  const archiveLinks=pastFeatures.map(({id,title,teaser})=>
    `<a class="past-link" href="${href(id)}"><h3>${t(title)}${arrow}</h3><p>${choose(...teaser)}</p></a>`
  ).join('')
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
      const active=section.chapters.some(ch=>ch.article||ch.articles)
      const label=active?choose('全5章公開中','All 5 chapters available'):choose('予告','Preview')
      return `<${tag} class="series-cover upcoming ${section.id}"${open}>
        <div class="series-title">
          <div class="series-mark"><strong>${summary[i]} · ${label}</strong></div>
          <${h}>${t(section.title).replace(/(身近な製品の|AIは新材料を|日本の産業を)/,'$1<wbr>')}</${h}>
          <p>${t(section.description)}</p>
          ${index?`<span class="open-series">${active?t('目次を見る'):choose('予告を見る','View preview')}${arrow}</span>`:''}
        </div>
        <img src="/${section.art}" width="${photo.width}" height="${photo.height}" alt="${choose(photo.ja,photo.en)} · ${photo.author} · ${photo.license}">
      </${tag}>`
    }
    const action=index?`<span class="open-series">${t('目次を見る')}${arrow}</span>`:''
    return `<${tag} class="series-cover ${section.id}"${open}>
      <div class="series-title">
        <div class="series-mark"><strong>${summary[i]}</strong></div>
        <${h}>${index&&i===2?wrap(t(section.title)).replace('阻む','阻む<wbr>'):wrap(t(section.title))}</${h}>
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
  const oldChapters=['prologue',...minerals.map(g=>g.id),'copper-archive'].map(id=>legacy(id,first.id)).join('')
  const hub=`<main class="bussei-frame features hub">
    <header><h1>${choose('Features <span>特集</span>','Features')}</h1><p>${wrap(t('物質と社会のつながりを、データと図解で読み解きます。'))}</p></header>
    <div class="series-grid">${collections.slice(0,3).map((s,i)=>banner(s,i,true)).join('')}</div>
    <div class="series-grid announcements">${previews.map(s=>banner(s,collections.indexOf(s),true)).join('')}</div>
    <section id="past-features" aria-labelledby="past-heading">
      <h2 id="past-heading">${choose('過去の特集','Past features')}</h2>
      <div class="past-grid">${archiveLinks}</div>
    </section>
    ${legacyLinks}
  </main>`
  function collection(section,i,body){
    function adjacent(j){
      const other=collections[j]
      if(!other)return '<span></span>'
      const label=choose('第'+(j+1)+'回','Feature '+(j+1))+' '+t(other.title)
      return '<a href="'+href(other.id)+'">'+(j<i?'← '+label:label+' →')+'</a>'
    }
    const links=adjacent(i-1)+'<a href="'+home+'">'+t('特集一覧')+'</a>'+adjacent(i+1)
    return `<main class="bussei-frame features collection ${section.id}">
      <nav class="collection-nav" aria-label="${t('特集一覧')}">${links}</nav>
      ${banner(section,i,false)}
      <nav class="jump-links" aria-label="${t('章から探す')}">
        ${i===2?`<a href="#topics">${choose('テーマ一覧','All topics')}</a>`:''}${groups[i].map((g,j)=>`<a href="#${g.id}">${chapter(j)} ${t(g.name)}</a>`).join('')}
      </nav>
      ${i===0?mineralContents(minerals,t,choose,href):''}
      ${body}
      <nav class="collection-nav lower" aria-label="${t('特集の目次')}">${links}</nav>
    </main>`
  }
  function previewContents(section){
    const {photo}=section
    const credit=`<aside class="photo-credit"><h2>${choose('表紙写真','Cover photograph')}</h2>
      <p><a href="${photo.source}">${choose(photo.ja,photo.en)}</a> · ${photo.author} (${photo.year}) · Wikimedia Commons · <a href="${photo.terms}">${photo.license}</a>
      ${choose('（写真の一部を切り出し、紺色を重ねて表示）','(cropped and displayed with a navy overlay)')}</p></aside>`
    const intro=section.introArticle?
      `<a class="prize-intro" id="introduction" href="${href(section.introArticle)}"><small>${choose('序章','Introduction')}</small><strong>${t(section.intro)}${arrow}</strong><span>${choose('牛乳パックを開く二つの動作から、全5章の見どころを紹介します。','Two movements open a milk carton and introduce the questions behind all five chapters.')}</span></a>`:
      `<div class="prize-intro"><small>${choose('序章','Introduction')}</small><strong>${t(section.intro)}</strong>
      <span>${choose('序章と各章の記事は準備中です。','The introduction and articles are in preparation.')}</span></div>`
    return intro+'<div class="chapters planned">'+section.chapters.map((group,i)=>
      `<section class="chapter" id="${group.id}">
        <h2><span>${chapter(i)}</span>${group.article?`<a href="${href(group.article)}">${t(group.name)}${arrow}</a>`:t(group.name)}</h2>
        <p>${t(group.focus)}</p>
        <ol>${group.topics.map((title,j)=>`<li><h3>${group.articles?.[j]?`<a href="${href(group.articles[j])}">${t(title)}${arrow}</a>`:group.article?`<a href="${href(group.article)}#${group.anchors[j]}">${t(title)}${arrow}</a>`:t(title)}</h3>${group.article||group.articles?.[j]?'':`<small>${t('準備中')}</small>`}</li>`).join('')}</ol>
      </section>`).join('')+'</div>'+credit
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
  const introduction=`<a class="prize-intro" id="introduction" href="${href(introId)}"><small>${choose('序章','Introduction')}</small><strong>${t(introTitle)}${arrow}</strong><span>${choose('原著の発表年と受賞年から4章を見渡します。','Compare publication and award years across all four chapters.')}</span></a>`
  const prizeNotice=`<div class="prize-note"><strong>${status}</strong><p>${t('受賞年のリンクから、ノーベル賞公式サイトの授賞理由を確認できます。')}</p></div>`
  const prizeSources=`<aside><h2>${t('データと出典について')}</h2><p>${t('章の構成とテーマの選定はBussei.jpによるものです。共同受賞の場合は、テーマに関連する功績に焦点を当てています。')}</p><p><a href="https://commons.wikimedia.org/wiki/File:AlfredNobel_adjusted.jpg">${choose('表紙写真　アルフレッド・ノーベルの肖像（1896年以前）','Cover photograph of Alfred Nobel, before 1896')}</a> · Gösta Florman / The Royal Library · Wikimedia Commons (public domain)</p></aside>`
  return {
    hub,
    numbers:`<main class="bussei-frame features numbers" id="library">
      <nav class="collection-nav"><a href="${home}">← ${t('特集一覧')}</a></nav>
      <div class="numbers-heading"><div><div class="series-mark"><strong>${choose('過去の特集','Past features')}</strong></div>
      <h1>${archiveTitle.replace('数字で読む','数字で読む<wbr>')}</h1>
      <p>${t(numbers.description)}</p></div>${illustration('alloy-space')}</div>
      <nav class="jump-links" aria-label="${choose('章から探す','Browse by chapter')}">${plan.map((g,i)=>`<a href="#${g.id}"><span>${chapter(i)}</span> ${t(g.name)}</a>`).join('')}</nav>
      ${plan.map(library).join('')}
      <nav class="collection-nav lower"><a href="${home}">← ${t('特集一覧')}</a><a href="#library">${choose('章一覧へ ↑','Back to chapters ↑')}</a></nav>
      ${oldChapters}${formerEntries}
    </main>`,
    ...Object.fromEntries(previews.map(s=>[s.id,collection(s,collections.indexOf(s),previewContents(s))])),
    future:collection(future,2,futureContents(t,choose,href)),
    materials:collection(first,0,
      `<details class="cu-library" id="copper-archive"><summary>${choose('銅の計算例（旧版）','Copper calculations (archive)')}</summary>
      <div class="subject"><ul>${archive.map(r=>`<li><a class="story-link" href="${href(r.slug)}"><div class="thumb">${illustration(r.slug)}</div><div class="story-label"><h3>${t(r.title)}${arrow}</h3></div></a></li>`).join('')}</ul></div></details>
      <a class="numbers-ref" id="library" data-subject href="${href(numbers.id)}">${archiveTitle}${arrow}</a>`+oldLibrary+sources),
    'nobel-materials':collection(second,1,introduction+prizeNotice+'<div class="chapters">'+chapters.map(chapterList).join('')+'</div>'+prizeSources)
  }
}
