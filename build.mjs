import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { writeSitemap } from './sitemap.mjs'

const read = file => readFileSync(new URL(file,import.meta.url),'utf8')
const dist = new URL('dist/',import.meta.url)
const write = (file,html) => writeFileSync(new URL(file,dist),html)
const plan = JSON.parse(read('plan.json'))
const english = JSON.parse(read('en.json'))
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const number = i => String(i+1).padStart(2,'0')
mkdirSync(new URL('en/',dist),{recursive:true})
for (const file of ['CNAME','shared/brand.css','shared/bussei.svg','cover.svg','style.css','site.js']) {
  copyFileSync(new URL(file,import.meta.url),new URL(file.split('/').at(-1),dist))
}
for (const lang of ['ja','en']) {
  const en = lang==='en'
  const t = key => {
    if (!key || (en && !english[key])) throw Error('Missing text: '+key)
    return escape(en ? english[key] : key)
  }
  const prefix = en ? 'en/' : ''
  const root = 'https://features.bussei.jp/'
  const title = en ? 'Bussei Features' : '特集 | Bussei Features'
  const status = t('準備中')
  const heading = en ? 'Features' : 'Features <span>特集</span>'
  const nav = plan.map(({id,name})=>`<a href="#${id}">${t(name)}</a>`).join('\n')
  const groups = plan.map(({id,name,topics},i) => {
    const list = topics.map(([topic,graphic]) =>
      `<li><div><h3>${t(topic)}</h3><p>${t(graphic)}</p></div><small>${status}</small></li>`
    ).join('\n')
    return `<section id="${id}"><h2><span>${number(i)}</span>${t(name)}</h2><ul>\n${list}\n</ul></section>`
  }).join('\n')
  const content = `<main class="bussei-frame features">
<header><h1>${heading}</h1><p>${t('物質と社会のつながりを、データと図解で読み解きます。')}</p></header>
<section class="feature-cover">
  <div class="copy">
    <div class="kicker"><span>01</span><b>${status}</b></div>
    <h2>${t(plan[0].topics[0][0])}</h2>
    <p>${t('レアメタルや貴金属は、どこで採掘され、どこで精製されるのか？')}</p>
  </div>
  <img src="/cover.svg" alt="">
</section>
<nav aria-label="${t('特集の分野')}">${nav}</nav>
<div class="groups">${groups}</div>
<aside>
<h2>${t('データと出典について')}</h2>
<p>${t('各記事では、図表と本文に原著論文や公的統計などの出典を示します。実測値、推計値、予測値を区別し、対象年、単位、比較条件、集計方法を明記します。')}</p>
</aside></main>`
  const body = read('shared/'+lang+'.html').replace('<!-- content -->',()=>content)
  write(prefix+'index.html',`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${t('元素資源、材料の性能、製品、科学史、環境、研究動向をデータと図解で読み解く特集の一覧です。')}">
<link rel="canonical" href="${root+prefix}">
<link rel="alternate" hreflang="ja" href="${root}">
<link rel="alternate" hreflang="en" href="${root}en/">
<link rel="icon" href="/bussei.svg">
<link rel="stylesheet" href="/brand.css">
<link rel="stylesheet" href="/style.css">
<script defer src="/site.js"></script>
</head>
<body>
${body}
</body></html>
`)
}
writeSitemap(dist,['index.html','en/index.html'])
