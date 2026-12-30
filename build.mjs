import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { writeSitemap } from './sitemap.mjs'

import {solarNotice} from './records.mjs'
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
const order=['atlas','rarity','byproducts','reserves','batteries','urban','phone','prices','magnets','wire','thermal','superconductivity','nobel','discovery','hardness','carbon-fiber','element-history','high-k','solar','self-sufficiency','melting','ev-minerals','rack-power','energy-product','airframes','motor-core','materials-timeline','bit-density','chip-scaling','aluminium-energy','steel','electrolysis','scrap','research-map','title-trends','alloy-space','lattice','data-bias']
const live=order.map(id=>published.find(row=>row[2]===id))
if(live.some(row=>!row)||new Set(live).size!==published.length)throw Error('Check publication order against plan.json')
mkdirSync(new URL('en/',dist),{recursive:true})
mkdirSync(new URL('cards/',dist),{recursive:true})
for (const file of ['CNAME','shared/brand.css','shared/bussei.svg','cover.svg','style.css','article.css','site.js','interactive.mjs','models.mjs','views.mjs','panels.mjs','materials.mjs','study-plots.mjs','physics.mjs','study.css','evidence.css','records.mjs','evidence.mjs','evidence-views.mjs','comparisons.mjs','comparison-views.mjs','comparison.css','archive-views.mjs','archive-data.mjs','archive.css']) {
  copyFileSync(new URL(file,import.meta.url),new URL(file.split('/').at(-1),dist))
}
write('solar-notice.txt',solarNotice+'\n')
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
  const headline=text=>en?text:text.replace(/(ボーイング787の|複合材は|機体の|モーターの|鉄損は|回転数だけで|石器から|半導体まで、|材料の歴史を|ハードディスクの|1ビットは|トランジスタは|微細化で|アルミ1 kgの|再生で|エネルギーは|水素で|鉄をつくると|CO₂は|水電解に|白金族は|鉄スクラップに|銅が混じると|物性物理の|論文は|グラフェンと|MXene、|合金の|「未探索」は|第一原理計算で|格子定数は|材料データベースの|平均は|日本の|金属資源の|融点が|約4,000℃なら|何度まで|電気自動車に|必要な鉱物は|AIデータ|センターで|なぜ|直流800 Vを|ネオジム磁石は|どう強く|資料の版を|年度別の|炭化物の|融点を|数える品目を|1台分の|同じ電力を|銅の母線で|減磁曲線に|長方形を|ダイヤモンドの|硬さは|炭素繊維の|強度と|弾性率は|元素の(?=発見年)|発見年は|半導体に|ハフニウムを|ペロブスカイト|太陽電池の|変換効率は|どこまで|圧痕の|対角線を|密度と|引張特性を|発見年を|トランジスタの|絶縁膜を|研究セルの|測定面積で|銅線と|アルミ線、|同じ抵抗なら|どちらが|銅の熱伝導率は|低温で|超伝導の|臨界温度、|常圧と高圧で|ノーベル|物理学賞で|たどる|量子トンネル|材料探索AIの|合成成功率は|抵抗・断面積・|質量の|温度を変えて|熱伝導率を|五つの報告を|温度と圧力で|受賞テーマを|三つの経路で|同じ36件を|元素資源の|都市鉱山を|重さと金額で|スマホの中で|元素は何を|白金族の価格は|ネオジム磁石の|粒界拡散処理の|前後で比べる|回収した金属の|白金族5金属の|レアメタルは|本当に|副産物として|元素は|あと何年|電池材料の|性能と|地殻存在度と|2025年の|副産物はどこから、|埋蔵量と|正極の組成から|元素別の|15元素と|希土類の)/g,'$1<wbr>').replaceAll('800 V','800&nbsp;V')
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
<nav aria-label="${t('特集の分野')}">${nav}</nav>
<section class="edition"><h2>${choose('新着特集','Latest features')}</h2>
<div class="shelf latest">${live.slice(33).map(([topic,,id],i)=>card(topic,id,i+33)).join('')}</div></section>
<section class="edition"><h2>${choose('製造とリサイクルのエネルギー','Energy, production and recycling')}</h2>
<div class="shelf">${live.slice(29,33).map(([topic,,id],i)=>card(topic,id,i+29)).join('')}</div></section>
<section class="edition"><h2>${choose('材料と技術の歩み','Materials and technology through time')}</h2>
<div class="shelf five">${live.slice(24,29).map(([topic,,id],i)=>card(topic,id,i+24)).join('')}</div></section>
<section class="edition"><h2>${choose('資源から製品の設計まで','From resources to product design')}</h2>
<div class="shelf five">${live.slice(19,24).map(([topic,,id],i)=>card(topic,id,i+19)).join('')}</div></section>
<section class="edition"><h2>${choose('材料の測り方と元素の役割','Measuring materials and exploring elements')}</h2>
<div class="shelf five">${live.slice(14,19).map(([topic,,id],i)=>card(topic,id,i+14)).join('')}</div></section>
<section class="edition"><h2>${choose('電気・熱の物性と材料研究','Electricity, heat and materials research')}</h2>
<div class="shelf five">${live.slice(9,14).map(([topic,,id],i)=>card(topic,id,i+9)).join('')}</div></section>
<section class="edition"><h2>${choose('身近な製品から磁石まで','From everyday devices to magnets')}</h2>
<div class="shelf">${live.slice(5,9).map(([topic,,id],i)=>card(topic,id,i+5)).join('')}</div></section>
<section class="edition"><h2>${choose('元素の希少性と供給を考える','Understanding scarcity and supply')}</h2>
<div class="shelf">${live.slice(1,5).map(([topic,,id],i)=>card(topic,id,i+1)).join('')}</div></section>
<h2 class="directory">${choose('分野別の特集一覧','All features by subject')}</h2>
<nav aria-label="${t('特集の分野')}">${nav}</nav>
<div class="groups">${groups}</div>
<aside>
<h2>${t('データと出典について')}</h2>
<p>${t('各記事では、図表と本文に原著論文や公的統計などの出典を示します。実測値、推計値、予測値を区別し、対象年、単位、比較条件、集計方法を明記します。')}</p>
</aside></main>`
  page('',title,t('元素資源、材料の性能、製品、科学史、環境、研究動向をデータと図解で読み解く特集の一覧です。'),content)
  live.forEach(([topic,,id],i)=>{
    const a=stories[id]
    const category=plan.find(g=>g.topics.some(row=>row[2]===id))
    const shortCategory=({resources:choose('資源・経済','Resources'),products:choose('製品と材料','Devices'),energy:choose('環境・エネルギー','Energy'),performance:choose('材料の性能','Materials'),research:choose('材料研究','Research'),history:choose('科学史・技術史','History')})[category.id]||t(category.name)
    const next=live[(i+1)%live.length]
    const story=`<main class="bussei-frame story">
      <nav class="trail"><a href="/${prefix}">← Features</a><span>${i<9?issue:shortCategory}　/　${number(i)}</span></nav>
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
          <div class="copy-figure" hidden><button type="button">${choose('今の条件で図のリンクをコピー','Copy link with these settings')}</button><span role="status"></span></div>
          ${id==='solar'?'<!-- '+solarNotice+' -->':''}<figcaption>${a.caption}<div class="refs">${a.credit}</div></figcaption>
        </figure>
        <div class="column">
         ${a.sections.map(([title,p,c,q,d])=>`<section><h2>${title}</h2><p>${p}</p>${c?'<div class="refs">'+c+'</div>':''}<p>${q}</p>${d?'<div class="refs">'+d+'</div>':''}</section>`).join('')}
         <aside><h2>${choose('関連ページ','Related reading')}</h2><div class="related-links">${a.see.join('')}</div>
         <h2>${choose('出典と再計算','Sources and calculations')}</h2>
         <div class="refs">${a.sources}<br>${choose('資料確認日','Accessed')} ${checked} · <a href="https://github.com/rd070672/features.bussei/blob/main/SOURCES.md">${choose('取得手順・利用条件・計算式','Methods and calculations (in Japanese)')} ↗</a></div></aside>
         <nav class="trail"><a href="/${prefix}">← Features</a><a href="${href(next[2])}">${t(next[0])} →</a></nav>
        </div>
      </article></main>`
    page(id+'/',t(topic)+' | Bussei Features',escape(a.description||a.question),story)
  })
  function page(path,title,description,content){
  const body = read('shared/'+lang+'.html').replace('<!-- content -->',()=>content)
    .replace(/id="locale" href="[^"]+"/,'id="locale" href="/'+(en?'':'en/')+path+'"')
  const file=prefix+path+'index.html'
  const card='cards/'+(path.slice(0,-1)||'index')+'-'+lang+'.png'
  if(!process.argv.includes('--prepare-cards'))copyFileSync(new URL(card,import.meta.url),new URL(card,dist))
  const plain=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"')
  const schema={
    '@context':'https://schema.org','@type':path?'Article':'CollectionPage',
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
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:type" content="${path?'article':'website'}">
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
<link rel="icon" href="/bussei.svg">
<link rel="stylesheet" href="/brand.css">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/article.css">
<link rel="stylesheet" href="/study.css">
<link rel="stylesheet" href="/evidence.css">
<link rel="stylesheet" href="/comparison.css">
<link rel="stylesheet" href="/archive.css">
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
