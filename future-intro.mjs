import {future,futureChapters,westCredit} from './future.mjs'
import {introduction} from './future-text.mjs'
import {figures} from './future-figures.mjs'
import {futureIntro, futureTitle} from './routes.mjs'

const topics=futureChapters.flatMap(c=>c.topics)
const labels={
  fusion:'QST · ITER Japan News 116, Fig. 5 &amp; text (2023 test)',
  tandem:'Wang et al. · Nature Energy (2026), abstract &amp; Figs. 1–3',
  electrolysis:'Kim et al. · Nature Communications (2026), abstract &amp; Methods',
  'solid-cell':'Sang et al. · Nature Communications (2026), Fig. 5d,e &amp; Supplementary Table 1',
  pipeline:'NIST · X70 pipeline steel (2022), abstract',
  cable:'NEDO · 2021.12.06, Fig. 8',
  cooling:'Wu et al. · Nature Electronics (2025), abstract &amp; Fig. 3',
  quantum:'Olszewski et al. · Nature Materials (2026), abstract',
  photonics:'Zhong et al. · Nature Communications (2025), abstract &amp; Fig. 4f',
  orion:'NASA · Artemis I (2024), ground tests',
  moon:'NASA NTRS 20230000758 · IEEE Aerospace (2023), abstract',
  venus:'NASA Glenn · GEER, April 2016, ring oscillator'
}
const sources={
  ...Object.fromEntries(topics.map(row=>[row.id,[labels[row.id],row.url]])),
  penalty:['Kravchyk et al. · Communications Chemistry (2026), Figs. 1–2','https://www.nature.com/articles/s42004-026-02293-z'],
  dielectric:['Xiao et al. · Nature Electronics (2026), abstract','https://www.nature.com/articles/s41928-026-01724-y'],
  orion2:['NASA · Artemis II, 2026.10.15, post-flight analysis','https://www.nasa.gov/missions/artemis/artemis-2/rigorous-analysis-confirms-nasas-artemis-ii-heat-shield-performance/'],
  flight:['NASA NTRS 20260006849 · Under Pressure (2026), abstract','https://ntrs.nasa.gov/citations/20260006849'],
  clock:['NASA NTRS 20230009203 · Clock ICs, slide 21 (2023)','https://ntrs.nasa.gov/api/citations/20230009203/downloads/VSE%20311%20Venus%20Overview%20Hunter%20fin%201.pdf#page=21'],
  mission:['NASA NTRS 20220011738 · LLISSE (2022)','https://ntrs.nasa.gov/citations/20220011738']
}
const references=keys=>keys.split(' ').map(key=>{
  const [name,url]=sources[key]
  return `<a href="${url}">${name} ↗</a>`
}).join(' · ')

export function futureArticle({t,choose:L,href,home,shareOnX}){
  const index=href(future.id),series=t(future.title),title=t(futureTitle)
  const intro=L('序章','Introduction'),toc=L('目次','On this page'),related=L('関連ページ','Related reading'),methods=L('出典と再計算','Sources and calculations')
  const entries=introduction.map(([id,h])=>[id,t(h)]).concat([['related',related],['sources',methods]])
  const rail=futureChapters.map((chapter,i)=>`<a href="${index}#${chapter.id}"><small>${L('第'+(i+1)+'章','Chapter '+(i+1))}</small>${t(chapter.name)}</a>`).join('')
  const plots=figures(L,references,futureChapters,t,index)
  function paragraph([text,keys]){
    if(text.startsWith('$'))return plots[text.slice(1)]
    return `<p>${t(text)}</p>${keys?`<div class="refs">${references(keys)}</div>`:''}`
  }
  const lead=introduction[0][2].slice(0,2).map(paragraph).join('')
  const sections=introduction.map(([id,h,rows],i)=>`<section id="${id}"><h2>${t(h)}</h2>${rows.slice(i?0:2).map(paragraph).join('')}</section>`).join('')
  const description=L('半導体の熱、全固体電池を押す力、宇宙船の耐熱材。12の技術を実験の数字から読み解きます。','Explore twelve technologies through heat, pressure and time, from the cooling of silicon chips to the heat shield on Orion.')
  const html=`<main class="bussei-frame story prologue chapter-story reader future-reader">
   <div class="reader-tools">
    <details class="series-index"><summary>${L('記事一覧','Articles')}</summary><nav aria-label="${series}"><a class="rail-title" href="${index}">${series}</a>
      <div class="atlas-rail"><strong aria-current="page"><small>${intro}</small>${title}</strong>${rail}</div>
    </nav></details>
    <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}"><div class="rail-title">${toc}</div>
      ${entries.map(([id,text])=>`<a href="#${id}">${text}</a>`).join('')}
    </nav></details>
   </div>
   <div class="story-content">
    <div class="story-path"><nav class="breadcrumbs" aria-label="${L('現在位置','Breadcrumb')}"><a href="${home}">Features</a><a href="${index}">${series}</a></nav></div>
    <article>
     <div class="feature-cover"><div class="copy"><div class="kicker" data-number="00"><span>${series} / ${intro}</span><b>2026.12.31</b></div><h1>${title}</h1><p>${description}</p></div>
      ${shareOnX(futureIntro,title)}
      <img src="/${future.art}" alt="" width="1280" height="853"></div>
     <div class="column intro">${lead}</div>
     <div class="column">
      <nav class="probe-nav" aria-label="${L('問いから読む','Explore a question')}">${[
        ['figure','3,000 W/cm²',L('熱を逃がす','Moving heat')],
        ['pressure','2.5 MPa',L('接触を保つ','Maintaining contact')],
        ['computing','5.9 fJ/bit',L('光で伝える','Sending light')],
        ['venus','521 h',L('金星で動く','Probing Venus')]
      ].map(([id,num,text])=>`<a href="#${id}"><b>${num}</b>${text} ↓</a>`).join('')}</nav>
      ${sections}
      <aside><h2 id="related">${related}</h2>
       <div class="related-links">${topics.filter(x=>x.article).map(x=>`<a href="${href(x.article)}">${t(x.title)} →</a>`).join('')}<a href="${index}#topics">${L('4章・12テーマの目次','All twelve topics')}</a><a href="${href('nobel')}">${L('量子トンネル効果','Quantum tunnelling')}</a><a href="${href('solar')}">${L('太陽電池の変換効率','Solar cell efficiency')}</a></div>
       <h2 id="sources">${methods}</h2>
       <p>${L('本文と図に原著・技術報告を示しました。試験条件と報告値、設計上の試算、読者が設定した仮定を分けています。異なる装置の値は性能順位を示しません。','The papers and reports are linked beside the text and figures. Reported observations, engineering projections and adjustable examples have different meanings. Values from different devices do not rank performance.')}</p>
       <div class="refs">${westCredit(L)}</div>
       <div class="refs">${L('資料確認日','Accessed')} 2026-12-31 · <a href="https://github.com/rd070672/features.bussei/blob/main/SOURCES.md#source-${futureIntro}">${L('資料の範囲・利用条件・再計算','Sources, terms and calculations (Japanese)')} ↗</a></div>
      </aside>
      <nav class="trail"><a class="back-index" href="${index}#overview">${L('特集の目次へ','Back to the collection')}</a><a rel="next" href="${href(topics[0].article)}"><small>${L("次の記事 →","Next →")}</small>${t(topics[0].title)}</a></nav>
     </div>
    </article>
   </div>
  </main>`
  return {html,description,title}
}
