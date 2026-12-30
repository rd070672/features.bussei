// Optional editorial step after building the HTML, with Playwright and Edge installed.
// Regenerate after changing the cover title or artwork. No browser is needed in CI.
const {chromium}=require('playwright')
const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
;(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true})
  const {energyArt}=await import('../future-energy-art.mjs')
  const {routes,futureStories}=await import('../routes.mjs')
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
      const title=slug?html.match(/<h1>(.*?)<\/h1>/)[1]:(en?'Materials science in data and diagrams':'データと図解で読む<br>物質と社会')
      if(!title||!n)throw Error('Missing title or label for '+url.pathname)
      const west=slug==='future'||slug==='future-introduction'
      const preview=previews.find(s=>s.id===slug)
      const heading=preview?title.replace('<wbr>','<br>'):title
      const energy=futureStories.find(t=>t.article===slug)
      const graphic=energy?energyArt(energy.id):(!slug||slug==='materials'||slug==='nobel-materials')?'<img style="width:530px;height:345px;opacity:.56;filter:saturate(.55);object-fit:cover;object-position:'+(slug==='nobel-materials'?'center 4%':'center')+';mask-image:linear-gradient(90deg,transparent,#000 36%)" src="data:image/webp;base64,'+fs.readFileSync(slug==='nobel-materials'?'nobel-cover.webp':'chuquicamata.webp').toString('base64')+'">':
        west?'<img style="width:530px;height:345px;opacity:.8;filter:saturate(.55);object-fit:cover;mask-image:linear-gradient(90deg,transparent,#000 46%)" src="data:image/jpeg;base64,'+fs.readFileSync('west-cover.jpg').toString('base64')+'">':
        preview?read(preview.art):
        slug==='atlas'?read('cover.svg'):
        illustration(slug)
      const locale=en?'en':'ja'
      const filename='cards/'+(slug||'index')+'-'+locale+'.png'
      await p.setContent(`<!doctype html><html lang="${locale}"><meta charset=utf-8><style>
       *{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 91% 45%,#194e59 0,#102e46 39%,#0c2039 76%);font-family:Arial,"Yu Gothic UI",sans-serif;color:#f8fdff}
       header{display:flex;align-items:center;gap:28px;height:134px;margin:0 65px;border-bottom:1px solid #77c5c969;font-size:34px;font-weight:700}
       header span{color:#95e6da;letter-spacing:4px;font-size:28px;text-transform:uppercase}
       header b{margin-left:auto;color:#ffda92;font-size:${en&&n.length>40?26:34}px}
       main{display:flex;align-items:center;height:386px;padding-left:65px;gap:15px}
       h1{margin:0;font-weight:700;width:590px;font-size:${en?58:65}px;line-height:1.35;letter-spacing:${en?'-1px':'0'};text-wrap:balance;word-break:keep-all}
       svg{width:515px;overflow:visible}
       ${preview?'svg{height:auto}header b{font-size:22px;text-align:right;text-wrap:balance}body{background:'+({products:'#073342','ai-discovery':'#1e1a48',industry:'#321d28'})[slug]+'}':''}
       footer{margin:0 65px;display:flex;align-items:center;gap:20px;font-size:25px;letter-spacing:1.4px;color:#a9dbdf}
       footer:before{content:"";width:48px;height:4px;background:#ffda92}
      </style><header>Bussei.jp <span>Features</span><b>${n}</b></header><main><h1>${heading}</h1>${graphic}</main>
      <footer>features.bussei.jp${url.pathname}</footer>${west?'<small style="position:absolute;right:65px;bottom:24px;color:#c7d4df;font-size:16px">WEST · Christophe Roux / IRFM · Wikimedia Commons · CC BY 4.0 · cropped and toned</small>':''}${!slug||slug==='materials'?'<small style="position:absolute;right:65px;bottom:24px;color:#c7d4df;font-size:16px">Chuquicamata · Berg2 / Wikimedia Commons · CC BY-SA 4.0 · cropped and toned</small>':''}</html>`)
      await p.evaluate(()=>{
        const h=document.querySelector('h1')
        for(let font=parseInt(getComputedStyle(h).fontSize);h.scrollHeight>336 || h.scrollWidth>592;){
          if(font<34)throw Error(h.innerText)
          h.style.fontSize=(--font)+'px'
        }
      })
      await p.screenshot({path:filename})
    }
    console.log('Cards generated',process.argv.slice(2).join(' ')||'for all pages')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
