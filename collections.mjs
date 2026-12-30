import {illustration} from './art.mjs'

// Collection numbers, chapter positions and article numbers are separate identifiers.
export const collections=[
  {id:'materials',label:'特集1',title:'データで読む材料科学',art:'cover.svg',
    description:'元素の産地や材料の性能、研究の動向を図で比べます。'},
  {id:'nobel-materials',label:'特集2',title:'ノーベル賞と材料科学',art:'discoveries.svg',
    description:'物理学賞と化学賞の受賞研究を、原著論文から読み解きます。'}
]
const arrow='<span aria-hidden="true"> →</span>'
export function collectionPages({plan,chapters,live,href,home,t,choose,headline,number}){
  const [first,second]=collections
  const groups=[plan,chapters]
  const bySlug=new Map(live.map(([title,,slug],i)=>[slug,{title,index:number(i)}]))
  const topics=chapters.flatMap(c=>c.topics)
  const available=topics.filter(r=>r.article)
  for(const {article} of available)if(!bySlug.has(article))throw Error('Missing article '+article)
  const summary=[
    choose(`${plan.length}分野・全${live.length}本`,`${plan.length} subjects · ${live.length} articles`),
    choose(`全${chapters.length}章・${topics.length}テーマ`,`${chapters.length} chapters · ${topics.length} topics`)
  ]
  const chapter=i=>choose(`第${i+1}章`,`Chapter ${i+1}`)
  const count=group=>choose(group.topics.length+'本',group.topics.length+' articles')
  const status=choose(`${available.length}本公開中・${topics.length-available.length}本準備中`,
    `${available.length} ${available.length===1?'article':'articles'} available · ${topics.length-available.length} in preparation`)
  const wrap=s=>choose(s.replace(/(データで読む|ノーベル賞と|つながりを、|元素の産地や|材料の性能、|研究の動向を|物理学賞と|化学賞の|受賞研究を、|原著論文から)/g,'$1<wbr>'),s)
  const leadTitle=slug=>slug==='atlas'?t('元素資源の世界地図を読む'):
    slug==='nobel'?t('量子トンネル効果を読む'):t(bySlug.get(slug).title)
  function banner(section,i,index){
    const h=index?'h2':'h1', tag=index?'a':'div'
    const open=index?` href="${href(section.id)}"`:''
    const featured=i===0?live[0][2]:available[0]?.article
    const action=index?`<span class="open-series">${t('目次を見る')}${arrow}</span>`:
      featured?`<a class="open-series" href="${href(featured)}">${leadTitle(featured)}${arrow}</a>`:''
    return `<${tag} class="series-cover ${section.id}"${open}>
      <div class="series-title">
        <div class="series-mark"><strong>${t(section.label)}</strong><span>${summary[i]}</span></div>
        <${h}>${wrap(t(section.title))}</${h}>
        <p>${wrap(t(section.description))}</p>
        ${action}
      </div>
      <img src="/${section.art}" width="460" height="240" alt="">
    </${tag}>`
  }
  const sources=`<aside><h2>${t('データと出典について')}</h2><p>${t('各記事では、図表と本文に原著論文や公的統計などの出典を示します。実測値、推計値、予測値を区別し、対象年、単位、比較条件、集計方法を明記します。')}</p></aside>`
  function shortcuts(section,i){
    const links=groups[i].map((group,j)=>{
      // Keep old subject targets available even without JavaScript.
      const legacy=i===0?` id="${group.id}" data-subject`:''
      return `<a${legacy} href="${href(section.id)}#${group.id}">${i===1?`<span class="chapter-label">${chapter(j)}</span>`:''}<strong>${t(group.name)}</strong>${i===0?`<small>${count(group)}</small>`:''}${arrow}</a>`
    }).join('')
    const cross=i===1&&available.length?`<div class="preview"><p>${status}</p><a href="${href(available[0].article)}">${t(bySlug.get(available[0].article).title)}${arrow}</a></div>`:''
    return `<section class="shortcuts ${section.id}">
      <h2><span>${t(section.label)}</span>${t(i?'章から探す':'分野から探す')}</h2>
      <nav aria-label="${t(i?'特集2の目次':'特集1の目次')}">${links}</nav>${cross}
    </section>`
  }
  const hub=`<main class="bussei-frame features hub">
    <header><h1>${choose('Features <span>特集</span>','Features')}</h1><p>${wrap(t('物質と社会のつながりを、データと図解で読み解きます。'))}</p></header>
    <div class="series-grid">${collections.map((s,i)=>banner(s,i,true)).join('')}</div>
    <div class="series-grid indices">${collections.map(shortcuts).join('')}</div>
  </main>`
  function collection(section,i,body){
    const sibling=collections[1-i]
    return `<main class="bussei-frame features collection ${section.id}">
      <nav class="collection-nav" aria-label="${t('特集一覧')}">
        <a href="${home}">← ${t('特集一覧')}</a>
        <a href="${href(sibling.id)}">${t(sibling.label)}　${t(sibling.title)}${arrow}</a>
      </nav>
      ${banner(section,i,false)}
      <nav class="jump-links" aria-label="${t(i?'章から探す':'分野から探す')}">
        ${groups[i].map(g=>`<a href="#${g.id}">${t(g.name)}</a>`).join('')}
      </nav>
      ${body}
      <nav class="collection-nav lower" aria-label="${t('特集の目次')}"><a href="${home}">← ${t('特集一覧')}</a><a href="${href(sibling.id)}">${t(sibling.label)}　${t(sibling.title)}${arrow}</a></nav>
    </main>`
  }
  function library(group){
    const sorted=group.topics.toSorted((a,b)=>bySlug.get(a[2]).index-bySlug.get(b[2]).index)
    const rows=sorted.map(([topic,graphic,slug])=>{
      const no=bySlug.get(slug).index
      return `<li id="article-${slug}"><a class="story-link" href="${href(slug)}">
       <div class="thumb">${illustration(slug)}</div>
       <div class="story-label"><small>${choose('第'+no+'回','Article '+no)}</small>
        <h3>${headline(t(topic))}${arrow}</h3><p>${t(graphic)}</p></div>
      </a></li>`
    }).join('\n')
    return `<section class="subject" id="${group.id}"><h2>${t(group.name)}<small>${count(group)}</small></h2><ul>${rows}</ul></section>`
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
      const origin=article?`<p>${t('特集1')} · ${choose('第'+bySlug.get(article).index+'回','Article '+bySlug.get(article).index)}</p>`:''
      return `<li id="${id}" class="topic${article?' available':''}"><div><h3>${heading}</h3>${origin}</div>${state}<div class="awards">${prizes.map(prizeLink).join('')}</div></li>`
    }).join('\n')
    return `<section class="chapter" id="${group.id}"><h2><span>${chapter(i)}</span>${t(group.name)}</h2><ul>${rows}</ul></section>`
  }
  const prizeNotice=`<div class="prize-note"><strong>${status}</strong><p>${t('受賞年のリンクから、ノーベル賞公式サイトの授賞理由を確認できます。')}</p></div>`
  const prizeSources=`<aside><h2>${t('データと出典について')}</h2><p>${t('章の構成とテーマの選定はBussei.jpによるものです。共同受賞の場合は、テーマに関連する功績に焦点を当てています。')}</p></aside>`
  return {
    hub,
    materials:collection(first,0,plan.map(library).join('')+sources),
    'nobel-materials':collection(second,1,prizeNotice+'<div class="chapters">'+chapters.map(chapterList).join('')+'</div>'+prizeSources)
  }
}
