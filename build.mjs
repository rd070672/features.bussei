import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { writeSitemap } from './sitemap.mjs'

import {articles,checked} from './articles.mjs'
import {controls,render,defaults} from './views.mjs'
import {illustration} from './art.mjs'

const read = file => readFileSync(new URL(file,import.meta.url),'utf8')
const dist = new URL('dist/',import.meta.url)
const write = (file,html) => writeFileSync(new URL(file,dist),html)
const plan = JSON.parse(read('plan.json'))
const english = JSON.parse(read('en.json'))
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const number = i => String(i+1).padStart(2,'0')
const pages=[]
const data=JSON.parse(read('minerals.json'))
const names=JSON.parse(read('countries.json'))
const land=JSON.parse(read('land.json'))
// Keep issue numbers stable when a topic in an earlier category is released.
const published=plan.flatMap(g=>g.topics).filter(a=>a[2])
const order=['atlas','rarity','byproducts','reserves','batteries','urban','phone','prices','magnets']
const live=order.map(id=>published.find(row=>row[2]===id))
if(live.some(row=>!row)||new Set(live).size!==published.length)throw Error('Check publication order against plan.json')
mkdirSync(new URL('en/',dist),{recursive:true})
for (const file of ['CNAME','shared/brand.css','shared/bussei.svg','cover.svg','style.css','article.css','site.js','interactive.mjs','models.mjs','views.mjs','panels.mjs','materials.mjs']) {
  copyFileSync(new URL(file,import.meta.url),new URL(file.split('/').at(-1),dist))
}
write('data.mjs','export const data='+JSON.stringify(data)+',names='+JSON.stringify(names)+'\n')
for (const lang of ['ja','en']) {
  const en = lang==='en'
  const t = key => {
    if (!key || (en && !english[key])) throw Error('Missing text: '+key)
    return escape(en ? english[key] : key)
  }
  const prefix = en ? 'en/' : ''
  const root = 'https://features.bussei.jp/'
  const choose=(ja,eng)=>en?eng:ja
  const stories=articles(en,data)
  const href=id=>'/'+prefix+id+'/'
  const headline=text=>en?text:text.replace(/(元素資源の|都市鉱山を|重さと金額で|スマホの中で|元素は何を|白金族の価格は|ネオジム磁石の|粒界拡散処理の|前後で比べる|回収した金属の|白金族5金属の|レアメタルは|本当に|副産物として|元素は|あと何年|電池材料の|性能と|地殻存在度と|2025年の|副産物はどこから、|埋蔵量と|正極の組成から|元素別の|15元素と|希土類の)/g,'$1<wbr>')
  const issue=choose('元素と資源','Elements &amp; resources')
  const title = en ? 'Bussei Features' : '特集 | Bussei Features'
  const status = t('準備中')
  const heading = en ? 'Features' : 'Features <span>特集</span>'
  const nav = plan.map(({id,name})=>`<a href="#${id}">${t(name)}</a>`).join('\n')
  const groups = plan.map(({id,name,topics},i) => {
    const list = topics.map(([topic,graphic,slug]) => slug?
      `<li><a href="${href(slug)}"><h3>${headline(t(topic))}<span class="more-arrow" aria-hidden="true"> →</span></h3><p>${t(graphic)}</p></a></li>`:
      `<li><div><h3>${t(topic)}</h3><p>${t(graphic)}</p></div><small>${status}</small></li>`
    ).join('\n')
    return `<section id="${id}"><h2><span>${number(i)}</span>${t(name)}</h2><ul>\n${list}\n</ul></section>`
  }).join('\n')
  function card(topic,id,i){
    return `<a href="${href(id)}"><div><span>${number(i)}</span>${illustration(id)}</div><h3>${headline(t(topic))}<span class="more-arrow" aria-hidden="true"> →</span></h3><p>${stories[id].question}</p></a>`
  }
  const content = `<main class="bussei-frame features">
<header><h1>${heading}</h1><p>${t('物質と社会のつながりを、データと図解で読み解きます。')}</p></header>
<a href="${href(live[0][2])}" class="feature-cover">
  <div class="copy">
    <div class="kicker"><span>01</span><b>${issue}</b></div>
    <h2>${headline(t(live[0][0]))}</h2>
    <p>${stories.atlas.question}</p>
    <span class="read">${choose('特集を読む','Read the story')} →</span>
  </div>
  <img src="/cover.svg" alt="">
</a>
<section class="edition"><h2>${choose('身近な製品から磁石まで','From everyday devices to magnets')}</h2>
<div class="shelf">${live.slice(5).map(([topic,,id],i)=>card(topic,id,i+5)).join('')}</div></section>
<section class="edition"><h2>${choose('元素の希少性と供給を考える','Understanding scarcity and supply')}</h2>
<div class="shelf">${live.slice(1,5).map(([topic,,id],i)=>card(topic,id,i+1)).join('')}</div></section>
<h2 class="directory">${choose('分野別の特集と今後の企画','All features and upcoming topics')}</h2>
<nav aria-label="${t('特集の分野')}">${nav}</nav>
<div class="groups">${groups}</div>
<aside>
<h2>${t('データと出典について')}</h2>
<p>${t('各記事では、図表と本文に原著論文や公的統計などの出典を示します。実測値、推計値、予測値を区別し、対象年、単位、比較条件、集計方法を明記します。')}</p>
</aside></main>`
  page('',title,t('元素資源、材料の性能、製品、科学史、環境、研究動向をデータと図解で読み解く特集の一覧です。'),content)
  live.forEach(([topic,,id],i)=>{
    const a=stories[id]
    const next=live[(i+1)%live.length]
    const story=`<main class="bussei-frame story">
      <nav class="trail"><a href="/${prefix}">← Features</a><span>${issue}　/　${number(i)}</span></nav>
      <article>
        <div class="feature-cover">
         <div class="copy"><div class="kicker"><span>Features　${number(i)}</span><b>${checked.replaceAll('-','.')}</b></div><h1>${headline(t(topic))}</h1><p>${a.question}</p></div>
         ${illustration(id)}
        </div>
        <div class="column intro"><p>${a.lead}</p><div class="refs">${a.refs}</div></div>
        <figure data-story="${id}" id="figure" aria-labelledby="chart-title">
          <h2 id="chart-title">${headline(a.figure)}</h2><p class="guide">${a.guide}</p>
          <div class="controls" hidden>${controls(id,defaults[id],en,data)}</div>
          <div class="announcement" role="status" aria-atomic="true"></div>
          <noscript>${choose('初期条件での図を表示しています。条件を変更するにはJavaScriptを有効にしてください。','The chart shows the default values. Enable JavaScript to change the settings.')}</noscript>
          <div class="result">${render(id,defaults[id],en,data,names,land)}</div>
          <figcaption>${a.caption}<div class="refs">${a.credit}</div></figcaption>
        </figure>
        <div class="column">
         ${a.sections.map(([title,p,c,q,d])=>`<section><h2>${title}</h2><p>${p}</p>${c?'<div class="refs">'+c+'</div>':''}<p>${q}</p>${d?'<div class="refs">'+d+'</div>':''}</section>`).join('')}
         <aside><h2>${choose('関連ページ','Related reading')}</h2><div class="related-links">${a.see.join('')}</div>
         <h2>${choose('出典と再計算','Sources and calculations')}</h2>
         <div class="refs">${a.sources}<br>${choose('資料確認日','Accessed')} ${checked} · <a href="https://github.com/rd070672/features.bussei/blob/main/SOURCES.md">${choose('取得手順・利用条件・計算式','Methods and calculations (in Japanese)')} ↗</a></div></aside>
         <nav class="trail"><a href="/${prefix}">← Features</a><a href="${href(next[2])}">${t(next[0])} →</a></nav>
        </div>
      </article></main>`
    page(id+'/',t(topic)+' | Bussei Features',a.question,story)
  })
  function page(path,title,description,content){
  const body = read('shared/'+lang+'.html').replace('<!-- content -->',()=>content)
    .replace(/id="locale" href="[^"]+"/,'id="locale" href="/'+(en?'':'en/')+path+'"')
  const file=prefix+path+'index.html'
  pages.push(file)
  mkdirSync(new URL(prefix+path,dist),{recursive:true})
  write(file,`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${root+prefix+path}">
<link rel="alternate" hreflang="ja" href="${root+path}">
<link rel="alternate" hreflang="en" href="${root}en/${path}">
<link rel="icon" href="/bussei.svg">
<link rel="stylesheet" href="/brand.css">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/article.css">
${path?'<script type="module" src="/interactive.mjs"></script>':''}
<script defer src="/site.js"></script>
</head>
<body>
${body}
</body></html>
`)
}
}
writeSitemap(dist,pages)
