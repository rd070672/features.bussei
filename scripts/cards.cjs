// Optional editorial step after building the HTML, with Playwright and Edge installed.
// Regenerate after changing the cover title or artwork. No browser is needed in CI.
const {chromium}=require('playwright')
const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
;(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true})
  const {energyArt}=await import('../future-energy-art.mjs')
  const {routes,futureStories,productPages}=await import('../routes.mjs')
  const {productArt}=await import('../product-art.mjs')
  const ids=new Map([...routes].map(([id,path])=>[path,id]))
  const {illustration}=await import('../art.mjs')
  const previews=require('../preview-plan.json')
  try{
    const p=await browser.newPage({viewport:{width:1200,height:630}})
    await p.route('**/*',r=>r.abort())
    fs.mkdirSync('cards',{recursive:true})
    const urls=[...read('dist/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]))
    for(const url of urls){
      const en=url.pathname.startsWith('/en/')
      const path=url.pathname.replace(/^\/(en\/)?/,'').replace(/\/$/,'')
      const slug=ids.get(path)??path
      if(process.argv.length>2&&!process.argv.slice(2).includes(slug||'index'))continue
      const html=read('dist'+url.pathname+'index.html')
      const n=slug?(html.match(/data-number="\d+"><span>([^<]+)/)?.[1]||html.match(/class="series-mark"><strong>([^<]+)/)?.[1]):(en?'All features':'特集一覧')
      const date=slug?html.match(/class="issue-date">([^<]+)<time [^>]+>([^<]+)<\/time>/):null
      const stamp=date?'<time>'+date[1]+date[2]+'</time>':''
      const title=slug?html.match(/<h1>(.*?)<\/h1>/)[1]:(en?'Materials science in data and diagrams':'データと図解で読む<br>物質と社会')
      if(!title||!n)throw Error('Missing title or label for '+url.pathname)
      const west=slug==='future'||slug==='future-introduction'
      const preview=previews.find(s=>s.id===slug||s.id!=='products'&&(s.introArticle===slug||s.chapters.some(ch=>ch.articles?.includes(slug))))
      const heading=preview?title.replace('<wbr>','<br>'):title
      const energy=futureStories.find(t=>t.article===slug)
      const photo=slug==='memory'?'recording-banner.jpg':preview?.art||(west?'west-cover.jpg':slug==='nobel-materials'?'nobel-cover.webp':!slug||slug==='materials'?'chuquicamata.webp':null)
      const focus={'nobel-materials':'50% 4%',products:'36% 40%','ai-discovery':'46% 95%',industry:'58% 60%'}[preview?.id||slug]||'center'
      const graphic=photo?`<img style="width:530px;height:345px;opacity:.9;filter:saturate(.88);object-fit:cover;object-position:${focus};mask-image:linear-gradient(90deg,transparent,#000 40%)" src="data:image/${photo.endsWith('.svg')?'svg+xml':photo.endsWith('.jpg')?'jpeg':'webp'};base64,${fs.readFileSync(photo).toString('base64')}">`:
        productPages.some(c=>c.article===slug)?productArt(slug):energy?energyArt(energy.id):slug==='atlas'?read('cover.svg'):illustration(slug==='numbers'?'alloy-space':slug)
      const credit=preview?.photo.original?'Illustration · Bussei.jp':slug==='memory'?'Vidar Løkken · Wikimedia Commons · Public domain':preview?`${preview.photo.author} · Wikimedia Commons · ${preview.photo.license} · cropped and toned`:
        west?'WEST · Christophe Roux / IRFM · Wikimedia Commons · CC BY 4.0 · cropped and toned':
        !slug||slug==='materials'?'Chuquicamata · Berg2 / Wikimedia Commons · CC BY-SA 4.0 · cropped and toned':''
      const locale=en?'en':'ja'
      const filename='cards/'+(slug||'index')+'-'+locale+'.png'
      await p.setContent(`<!doctype html><html lang="${locale}"><meta charset=utf-8><style>
       *{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 91% 45%,#194e59 0,#102e46 39%,#0c2039 76%);font-family:Arial,"Yu Gothic UI",sans-serif;color:#f8fdff}
       header{display:flex;align-items:center;gap:28px;height:134px;margin:0 65px;border-bottom:1px solid #77c5c969;font-size:34px;font-weight:700}
       header time{margin-left:22px;font-size:22px;color:#d1deec;font-weight:500;white-space:nowrap}
       header span{color:#95e6da;letter-spacing:4px;font-size:28px;text-transform:uppercase}
       header b{margin-left:auto;color:#ffda92;font-size:${en&&n.length>40?26:34}px}
       main{display:flex;align-items:center;height:386px;padding-left:65px;gap:15px}
       h1{margin:0;font-weight:700;width:590px;font-size:${en?58:65}px;line-height:1.35;letter-spacing:${en?'-1px':'0'};text-wrap:balance;word-break:${['cold-fusion','semiconductors'].includes(preview?.id)?'auto-phrase':'keep-all'}}
       svg{width:515px;overflow:visible}
       ${productPages.some(c=>(c.chapter||c.intro)&&c.article===slug)?'svg{width:456px;margin-left:22px;max-height:350px}header b{font-size:24px;text-align:right}':''}
       ${photo?'body{background:#0b2138}':''}
       ${preview?'header b{font-size:22px;text-align:right;text-wrap:balance}':''}
       footer{margin:0 65px;display:flex;align-items:center;gap:20px;font-size:25px;letter-spacing:1.4px;color:#a9dbdf}
       footer:before{content:"";width:48px;height:4px;background:#ffda92}
      </style><header>Bussei.jp <span>Features</span><b>${n}${stamp}</b></header><main><h1>${heading}</h1>${graphic}</main>
      <footer>features.bussei.jp${url.pathname}</footer>${credit?'<small style="position:absolute;right:65px;bottom:24px;color:#c7d4df;font-size:16px">'+credit+'</small>':''}</html>`)
      await p.evaluate(checkWords=>{
        const h=document.querySelector('h1')
        // Prefer the largest natural wrap that keeps Japanese words intact.
        const words=checkWords && h.childNodes.length===1
          ? [...new Intl.Segmenter('ja',{granularity:'word'}).segment(h.textContent)].filter(w=>w.isWordLike)
          : []
        const splitsWord=()=>words.some(({index,segment})=>{
          const range=document.createRange()
          range.setStart(h.firstChild,index)
          range.setEnd(h.firstChild,index+segment.length)
          return range.getClientRects().length>1
        })
        for(let font=parseInt(getComputedStyle(h).fontSize);h.scrollHeight>336 || h.scrollWidth>592 || (font>48 && splitsWord());){
          if(font<34)throw Error(h.innerText)
          h.style.fontSize=(--font)+'px'
        }
      },['cold-fusion','semiconductors'].includes(preview?.id) && !en)
      await p.screenshot({path:filename})
    }
    console.log('Cards generated',process.argv.slice(2).join(' ')||'for all pages')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
