// Stable data keys (including the former article key "nobel") are independent of public paths.
import {readFileSync} from 'node:fs'

const read=f=>JSON.parse(readFileSync(new URL(f,import.meta.url),'utf8'))
export const metals=read('mineral-plan.json')
export const discoveries=read('nobel-plan.json')
// "materials" is the original internal key for the metals feature.
export const routes=new Map([['materials','metals'],['nobel-materials','nobel'],['numbers','materials']])
const add=(id,path)=>{
  if(routes.has(id)||!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(path)||[...routes.values()].includes(path))
    throw Error('Invalid or duplicate feature route '+id+' '+path)
  routes.set(id,path)
}
export const numberStories=['ore-to-port','light-loss']
for(const id of numberStories)add(id,'materials/'+id)
for(const id of ['atlas',...metals.flatMap(c=>c.articles||[])])add(id,'metals/'+id)
const prizeTopics=discoveries.flatMap(c=>c.topics).filter(t=>t.article)
for(const {article,slug} of prizeTopics)add(article,'nobel/'+(slug||article))
// The tunnelling article still uses the original interactive data renderer.
export const standalone=prizeTopics.filter(r=>r.article!=='nobel').map(r=>r.article)

export const introId='nobel-introduction'
export const introTitle='論文発表からノーベル賞までの時間'
add(introId,'nobel/introduction')

export const futureIntro='future-introduction'
export const futureTitle='核融合炉から金星まで、材料は何に耐えるのか'
add(futureIntro,'future/introduction')
export const futureStories=read('future-plan.json').flatMap(c=>c.topics).filter(t=>t.article)
for(const {article,id} of futureStories)add(article,'future/'+id)

const planned=read('preview-plan.json')
export const introductions=planned.filter(s=>s.id!=='products'&&s.introArticle)
for(const s of introductions)add(s.introArticle,s.id+'/introduction')
export const chapterPages=introductions.flatMap(series=>series.chapters.flatMap((ch,index)=>
  (ch.articles||[]).map((article,i)=>({series,article,index,date:ch.dates?.[i]??ch.date,title:ch.topics[i],slug:article.slice(series.id.length+1)}))))
for(const {series,article,slug} of chapterPages)add(article,series.id+'/'+slug)
const products=planned.find(s=>s.id==='products')
export const productIntro={article:products.introArticle,id:'introduction',title:products.intro,intro:true,index:-1}
export const productChapters=products.chapters.filter(c=>c.article||c.articles)
export const productPages=[productIntro,...productChapters.flatMap((ch,index)=>ch.article?[ch]:
  ch.articles.map((article,i)=>({article,id:article.slice('products-'.length),title:ch.topics[i],chapter:ch.id,index})))]
for(const {article,id} of productPages)add(article,'products/'+id)

export const route=id=>routes.get(id)??id
export const pagePath=id=>id?route(id)+'/':''
// A path now occupied by an index must never be emitted as a redirect.
const occupied=new Set(routes.values())
export const moved=[...routes.keys()].filter(id=>id!=='numbers'&&!introductions.some(s=>s.introArticle===id)&&!chapterPages.some(p=>p.article===id)&&!numberStories.includes(id)&&!productPages.some(c=>c.article===id)&&id!==introId&&id!==futureIntro&&!futureStories.some(t=>t.article===id)&&!standalone.includes(id)&&!occupied.has(id))

export function redirectPage(lang,dest,targets=null){
  const redirect=targets
    ? 'const target=new Map('+JSON.stringify(targets)+').get(location.hash);location.replace((target||"'+dest.split('#')[0]+'")+location.search+(target?"":"#'+dest.split('#')[1]+'"))'
    : 'location.replace("'+dest+'"+location.search+location.hash)'
  const title=lang==='ja'?'移動先を開く':'Continue to the new address'
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Bussei Features</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://features.bussei.jp${dest}">
<script>${redirect}</script>
<meta http-equiv="refresh" content="0;url=${dest}">
</head><body><a href="${dest}">${title}</a></body></html>`
}
