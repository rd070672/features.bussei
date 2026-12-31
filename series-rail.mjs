import {metals,discoveries,introId,introTitle,futureIntro,futureTitle,productIntro,productChapters,introductions} from './routes.mjs'
import plan from './plan.json' with {type:'json'}
import {futureChapters} from './future.mjs'

// One outline per series, shared by its introduction and all published articles.
export const series={
  numbers:{chapters:plan.map(({id,name,topics})=>({
    id,name,topics:topics.map(([title,,article])=>({title,article}))
  }))},
  materials:{
    intro:['atlas','元素資源の世界地図'],
    chapters:metals.map(({id,name,topics,articles=[]})=>({
      id,name,topics:topics.map((title,i)=>({title,article:articles[i]}))
    }))
  },
  'nobel-materials':{intro:[introId,introTitle],chapters:discoveries},
  future:{intro:[futureIntro,futureTitle],chapters:futureChapters},
  products:{
    intro:[productIntro.article,productIntro.title],
    chapters:productChapters.map(({id,name,article,articles,topics,anchors})=>({
      id,name,article,topics:topics.map((title,i)=>({title,article:article??articles[i],anchor:anchors?.[i]}))
    }))
  },
  ...Object.fromEntries(introductions.map(s=>[s.id,{
    intro:[s.introArticle,s.intro],
    chapters:s.chapters.map(({id,name,topics,articles})=>({
      id,name,topics:topics.map((title,i)=>({title,article:articles?.[i]}))
    }))
  }]))
}

export function seriesRail(key,current,t,choose,href){
  const {intro,chapters}=series[key]
  const item=({article,title,anchor})=>{
    if(!article)return ''
    const here=article===current
    const target=anchor?(here?'':href(article))+'#'+anchor:href(article)
    const text=here&&!anchor?`<strong aria-current="page">${t(title)}</strong>`:`<a href="${target}">${t(title)}</a>`
    return `<li>${text}</li>`
  }
  const group=(id,label,children)=>`<div class="rail-chapter">
    <div class="rail-heading" id="rail-${id}">${label}</div>
    <ul aria-labelledby="rail-${id}">${children}</ul>
  </div>`
  const first=intro?group('intro',choose('序章','Introduction'),item({article:intro[0],title:intro[1]})):''
  const sections=chapters.map(({id,name,article,topics},i)=>{
    const number=choose('第'+(i+1)+'章','Chapter '+(i+1))
    const label=`<span>${number}</span> ${t(name)}`
    const target=article?href(article):href(key)+'#'+id
    const heading=article===current?`<strong aria-current="page">${label}</strong>`:`<a href="${target}">${label}</a>`
    return group(id,heading,topics.map(item).join(''))
  })
  return `<div class="atlas-rail">${first}${sections.join('')}</div>`
}
