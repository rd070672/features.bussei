import {recent,archived} from './collections.mjs'
import overviews from './learn.json' with {type:'json'}
import {series} from './series-rail.mjs'
import {pagePath,productPages} from './routes.mjs'
import {keywords,articleTags} from './keywords.mjs'

const clean=s=>s.replace(/<wbr>|<\/?s(?:ub|up)>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;|\s+/g,' ').trim()
const text=s=>clean(s).replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"')
// Selected bilingual reading and calculators from the portal catalogue.
const resources=[
  ['semiconductors/mosfet','features','/memory/fefet/','FeFETのしきい値が動いたら、分極も変わったのか','Does a shift in a FeFET’s threshold mean its polarization changed?'],
  ['semiconductors/clock','features','/future/cooling/','チップに水路を刻むと、どれだけ冷えるか','How well can tiny channels cool a chip?'],
  ['semiconductors/node','features','/semiconductors/introduction/','半導体のどこが2 nmなのか','What measures 2 nm in a 2 nm chip?'],
  ['semiconductors/moore','features','/industry/introduction/','試作で得た性能を、量産でどうそろえるのか','How can a factory match a prototype across a production run?'],
  ['semiconductors/silicon-oxide','features','/industry/crystal-pulling/','シリコン単結晶の引き上げ速度で何が変わるか','What changes with the pulling speed of a silicon crystal?'],
  ['semiconductors/introduction','features','/industry/photoresist/','フォトレジストの線幅はなぜばらつくのか','Why does line width vary in a photoresist?'],
  ['industry/tungsten-carbide','notes','/calc/elastic-constant','電子論に基づく弾性定数の導出','Elastic Constants from Electronic Structure'],
  ['industry/tool-coatings','tools','/tools/feff','XAFSシミュレーション（FEFF10）','XAFS Simulation with FEFF10'],
  ['industry/cell-formation','review','/topic/2605/2026-05-09_battery-formation-bayesian','多目的ベイズ最適化による電池フォーメーション設計','Designing Battery Formation with Multi-Objective Bayesian Optimization'],
  ['semiconductors/tubes cold-fusion/heat-and-helium cold-fusion/arpa-e-lenr cold-fusion/lattice-confinement cold-fusion/many-body-fusion cold-fusion/muon-catalysis cold-fusion/fusion-products cold-fusion/iccf cold-fusion/fusion-terms cold-fusion/nickel-hydrogen cold-fusion/nhe-project cold-fusion/doe-reviews cold-fusion/fusion-replication cold-fusion/jones-neutrons cold-fusion/fleischmann-pons cold-fusion/introduction memory/readout-learning memory/fading-memory memory/firing-variability memory/device-variation memory/and-xor memory/sram ai-discovery/phase-origin','notes','/exp/low-noise','低雑音電圧計測と前置増幅器','Low-noise Voltage Measurements and Preamplifiers'],
  ['ai-discovery/replication industry/calendering','review','/topic/2605/2026-05_EIS-RL-AutoREC','強化学習が解く電気化学インピーダンス分光の逆問題','Reinforcement Learning for Electrochemical Impedance Spectroscopy'],
  ['cold-fusion/europe-hydrogen cold-fusion/deuterium-permeation cold-fusion/palladium-hydrogen industry/carbonisation industry/electrode-drying','notes','/exp/xps','X線光電子分光法（XPS）の基礎','X-ray Photoelectron Spectroscopy'],
  ['industry/fibre-interface industry/delamination industry/cobalt-binder','notes','/data/fracture-mechanics','破壊力学　亀裂の力学から構造健全性評価まで','Fracture Mechanics and Structural Integrity'],
  ['cold-fusion/tunnelling','features','/memory/3d-nand/','積み重ねたNANDの深い穴に、どう電子を蓄えるのか',"How do the deep holes in 3D NAND hold electrons?"],
  ['cold-fusion/electron-screening cold-fusion/coulomb-barrier ai-discovery/phase-mixtures','notes','/exp/xrd-rietveld','粉末回折データのリートベルト解析','Rietveld Refinement of Powder Diffraction Data'],
  ['ai-discovery/atomic-order','tools','/tools/mae','結晶磁気異方性の計算','Calculating Magnetocrystalline Anisotropy'],
  ['memory/spike-timing memory/feram memory/ferroelectric-hafnia memory/dram industry/dielectric-layers','tools','/tools/crystal','結晶構造Viewer','Crystal Structure Viewer'],
  ['cold-fusion/heat-source-lifetime cold-fusion/nanocomposite-heat cold-fusion/nano-interfaces cold-fusion/hydrogen-traps industry/cofiring','notes','/exp/tem','透過型電子顕微鏡（TEM）の基礎','Transmission Electron Microscopy'],
  ['cold-fusion/industrial-heat cold-fusion/independent-calorimetry cold-fusion/project-callisto cold-fusion/research-funding cold-fusion/eng8-hylenr cold-fusion/brillouin-energy cold-fusion/industrial-boiler cold-fusion/quantum-hydrogen cold-fusion/multilayer-heat cold-fusion/phonon-coupling cold-fusion/quantum-diffusion industry/aluminium-nitride','notes','/calc/phonon','フォノン物性の基礎','Phonon Properties'],
  ['ai-discovery/polymorphs','ai','/generation','結晶構造生成AIの比較','Crystal Generation Benchmarks'],
  ['ai-discovery/polymorphs ai-discovery/structure-match','notes','/data/crystal-screening','結晶構造生成AIの比較と材料候補の検証','Crystal Structure Generation and Validation'],
  ['ai-discovery/synthesizability','ai','/equilibrium','有限温度の相平衡','Finite-Temperature Phase Equilibria'],
  ['ai-discovery/uncertainty','ai','/thermoelectric','熱電材料の性能指数','Thermoelectric Figure of Merit'],
  ['industry/crystal-pulling ai-discovery/precursors','tools','/tools/nucleation-growth','核生成・結晶成長シミュレーション','Nucleation and Crystal Growth'],
  ['industry/planarization','tools','/tools/md-mc','MD x MC | ナノ粒子の表面偏析','MD x MC | Surface segregation in nanoparticles'],
  ['future/fusion future/introduction','review','/topic/2612/2026-12-18_hydrogen-scattering-from-tungsten-surfaces','水素で覆われたタングステンでは水素原子はどこで跳ね返るか','Where Hydrogen Atoms Scatter from Hydrogen-Covered Tungsten'],
  ['research-map title-trends nobel/introduction','ai','/papers','arXiv 論文マップ','arXiv Research Map'],
  ['future/quantum future/cable','ai','/supercon','超伝導体の転移温度','Superconducting Transition Temperatures'],
  ['future/photonics industry/photoresist','tools','/tools/fdtd','FDTDシミュレーション','FDTD simulation'],
  ['industry/bearing-steel steel aluminium-energy','tools','/tools/ellingham','エリンガム図','Ellingham Diagram'],
  ['memory/hbm metals/rare-metal-scarcity metals/tellurium-supply metals/metal-reserve-life future/cooling products/flask products/pan products/glass products/graphite-sheet products/touch-panel','tools','/tools/elements','元素周期表と物性データ','Periodic Table and Material Properties'],
  ['industry/formability future/electrolysis electrolysis future/moon','tools','/tools/composition','組成の換算（at.%・wt.%）','Composition Converter'],
  ['industry/introduction memory/introduction memory/energy-per-image','ai','/dielectric','無機結晶の誘電特性','Dielectric properties'],
  ['cold-fusion/sub-kev-yield cold-fusion/electrochemical-loading cold-fusion/google-reassessment cold-fusion/hydride-transition ai-discovery/introduction ai-discovery/negative-results ai-discovery/crystal-split industry/electrical-steel nobel/crystals-and-quasicrystals products/pencil products/temple products/cover-glass','notes','/exp/xrd','X線回折（XRD）の原理と測定法','Principles and Methods of X-ray Diffraction'],
  ['memory/magnetic-patterns memory/nonlinear-response memory/synaptic-weights memory/phase-change-neuron memory/gold-nanoparticles memory/inference-drift memory/in-memory-computing memory/glass-storage memory/optical-discs memory/magnetic-tape memory/heat-assisted-recording memory/phase-change-memory memory/phase-change-switching memory/selectors memory/reram memory/sot-mram memory/stt-mram memory/magnetic-tunnel-junction memory/ferroelectric-tunnelling memory/fefet memory/flash-retention memory/nand-flash memory/3d-nand ai-discovery/fidelity nobel/semiconductor-heterostructures','notes','/calc/bloch','ブロッホの定理','Bloch’s Theorem and Electronic Bands']
]
const feature=n=>['特集 第'+n+'回','Feature '+n]
const chapter=n=>['第'+n+'章','Chapter '+n]

const productDates=Object.fromEntries(productPages.map(({id})=>['products/'+id,'2026.12.31']))

function catalog(pending,{t,choose,href,collections,pastFeatures}){
  const articles=new Map()
  const add=(id,group,section,part,heading,anchor,entry=anchor)=>{
    const key=pagePath(id).slice(0,-1)
    if(articles.has(id))throw Error('Article belongs to two chapters: '+id)
    const [,title,,html]=pending.get(id)
    const date=html.match(/<b>(\d{4}\.\d\d\.\d\d)<\/b>/)?.[1]||productDates[key]
    if(!date)throw Error('Missing publication date for '+key)
    const tags=articleTags.get(key)
    if(!tags)throw Error('Assign keywords to '+key)
    articles.set(id,{id,key,group,section,part,heading,anchor,entry,tags,date,order:articles.size,url:href(id),title:title.split(' | ')[0],html})
  }
  for(const [key,{intro,chapters}] of Object.entries(series)){
    const group=collections.findIndex(c=>c.id===key)+1
    const section=group?collections[group-1]:pastFeatures.find(c=>c.id===key)
    if(!section)throw Error('Unknown feature '+key)
    if(intro){
      const label=choose('序章','Introduction')
      add(intro[0],group,section,label,label,section.introAnchor||'introduction')
    }
    chapters.forEach(({id,name,topics,article},j)=>{
      const part=choose(...chapter(j+1)),heading=part+' '+t(name)
      for(const topic of article?[{article}]:topics){
        if(!topic.article)continue
        const entry=group?(key==='nobel-materials'?topic.id:id):'article-'+topic.article
        add(topic.article,group,section,part,heading,id,entry)
      }
    })
  }
  for(const [id,[,,,html]] of pending)
    if(html.includes('<article>')&&!articles.has(id))throw Error('Missing chapter for '+id)
  return articles
}

function directory(list,{choose,t,href,collections,pastFeatures,archiveCovers}){
  const jump=section=>{
    const n=collections.indexOf(section)+1,listed=list.some(a=>a.section===section)
    const dest=listed?'#articles-'+n:href(section.id)
    const label=choose('第'+n+'回','Feature '+n)
    const title=label+' '+t(section.title)+(listed?'':' · '+t('目次を見る'))
    return `<a class="${section.id}" href="${dest}" aria-label="${title}" title="${title}">${label}</a>`
  }
  const group=section=>{
    const items=list.filter(a=>a.section===section)
    if(!items.length)return ''
    const n=items[0].group
    const parts=[...new Set(items.map(a=>a.heading))]
    const rows=parts.map(h=>`<div class="catalog-chapter"><h3>${h}</h3><ul>`+
      items.filter(a=>a.heading===h).map(a=>`<li data-tags="${a.tags.join(' ')}"><a href="${a.url}">${a.title}</a></li>`).join('')+'</ul></div>').join('')
    const title=(n?choose(...feature(n))+' ':'')+t(section.title)
    const target=n?' id="articles-'+n+'"':''
    const link=n?'':`<a class="past-link" href="${href(section.id)}">${t('目次を見る')} →</a>`
    return `<details class="catalog-group ${section.id}" open><summary${target}>${title}</summary>${link}<div class="catalog-columns">${rows}</div></details>`
  }
  const past=[...archived,...pastFeatures].map(group).join('')
  const pastTitle=choose('過去の特集','Past features')
  return `<section id="catalog"><h2>${choose('全記事一覧','All articles')}</h2>
  <nav class="catalog-jump" aria-label="${choose('特集の回を選ぶ','Jump to a feature')}">
    ${recent.map(jump).join('')}${past?`<a href="#past-features">${pastTitle}</a>`:''}
  </nav>
  <a class="catalog-all" hidden href="${href('')}#catalog">${choose('すべての記事を表示','Show all articles')}</a>
  ${recent.map(group).join('')}
  ${past?`<section id="past-features" aria-labelledby="past-heading"><h2 id="past-heading">${pastTitle}</h2>${archiveCovers}${past}</section>`:''}
  </section>`
}

// Use the published order for both the directory and the reader's previous/next links.
function navigation(a,list,{choose,href,t}){
  const title=t(a.section.title),contents=href(a.section.id)
  const path=`<div class="story-path"><nav class="breadcrumbs" aria-label="${choose('現在位置','Breadcrumb')}">
    <a href="${href('')}">${t('特集一覧')}</a><a href="${contents}">${title}</a><a href="${contents}#${a.anchor}">${a.heading}</a>
  </nav></div>`
  const neighbor=step=>{
    const item=list[a.order+step]
    if(item?.section!==a.section)return ''
    const caption=step<0?choose('← 前の記事','← Previous article'):choose('次の記事 →','Next article →')
    return `<a rel="${step<0?'prev':'next'}" href="${item.url}"><small>${caption}</small>${item.title}</a>`
  }
  const trail=`<nav class="trail" aria-label="${title}${choose('の記事を移動',' navigation')}">
    ${neighbor(-1)}<a class="back-index" href="${contents}#${a.entry}">${t('特集の目次')}</a>${neighbor(1)}
  </nav>`
  return {path,trail}
}

function tagLink(tag,{choose,href}){
  return `<a href="${href('')}?tag=${tag}#catalog" data-tag="${tag}">${choose(...keywords[tag])}</a>`
}

// Keep labels from source papers and interactive values out of the numbering pass.
export function numberDisplays(html,en){
  let fig=0,eq=0
  return html.replace(/(<figure\b[^>]*>\s*<h[23][^>]*>)(.*?)(<\/h[23]>)/gs,(_,open,title,end)=>{
    const label=en?'Fig. '+(++fig):'FIG. '+String(++fig).padStart(2,'0')
    const rest=title.replace(/^(?:<span(?: class="fig-no")?>)?(?:FIG\. |Fig\. |図)\d+(?:<\/span>|　)/,'')
      .replace(/^<span class="tag">(?:図\d+　|Fig\. \d+ · )/,'<span class="tag">')
    return open+'<span class="fig-no">'+label+'</span>'+rest+end
  }).replace(/<math display="block"[^>]*>.*?<\/math>|<span class="cu-eq">.*?<\/span>/gs,math=>
    `<span class="numbered-eq">${math}<small>(${++eq})</small></span>`)
}

// The linked sentences are editorial copy, independent of the short section headings.
export function learn(html,a,opts,rows=overviews[a.key]){
  const {choose}=opts
  if(rows?.length!==3||new Set(rows.map(row=>row[0])).size!==3)
    throw Error('Expected three distinct learning links for '+a.key)
  const links=rows.map(([id,ja,en])=>{
    const length=Array.from(ja.replace(/\s/gu,'')).length
    // Earlier features still include 19–25 character summaries.
    if((a.key.startsWith('cold-fusion/')||a.key.startsWith('semiconductors/'))&&length>18&&length<26)
      throw Error('Expected 1–18 or 26–36 Japanese characters for '+a.key+'#'+id+' (got '+length+')')
    if(!length||length>36||!en?.trim()||!html.includes('id="'+id+'"'))
      throw Error('Check learning link '+a.key+'#'+id+' ('+length+' characters)')
    const summary=choose(ja,en).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    return '<li><a href="#'+id+'">'+summary+'</a></li>'
  })
  return `<div class="learn"><strong>${choose('この記事でわかること','What you’ll learn')}</strong><ul>${links.join('')}</ul><div class="keywords">${a.tags.map(tag=>tagLink(tag,opts)).join('')}</div></div>`
}

function article(a,list,opts){
  const {en,choose}=opts
  const {path,trail}=navigation(a,list,opts)
  const heading=(a.group?choose(...feature(a.group)):choose('過去の特集','Past features'))+choose(' ｜ ',' · ')+a.part
  let html=a.html.replace('<!--article-path-->',()=>path).replace('<!--article-trail-->',()=>trail)
    .replace(/(<div class="kicker"[^>]*>).*?<\/div>/s,`$1<span>${heading}</span><b>${a.date}</b></div>`)
    .replace(/(<a href="#section-\d+">)\d+-\d+　/g,'$1')
    .replace(/<h2><b>\d+-\d+<\/b>|<h2>\d+-\d+　/g,'<h2>')
  const overview=learn(html,a,opts)
  html=html.replace(/(<div class="column(?: intro)?"[^>]*>[\s\S]*?<\/p>)/,match=>match+overview)
  const score=b=>b.tags.filter(tag=>a.tags.includes(tag)).length
  const matches=list.filter(b=>b!==a&&score(b)&&!html.split('<aside>')[1].includes('href="'+b.url+'"'))
    .sort((b,c)=>score(c)-score(b)||Number(c.group!==a.group)-Number(b.group!==a.group))
  if(!html.includes('id="related"'))html=html.replace('<aside>','<aside><h2 id="related">'+choose('関連ページ','Related reading')+'</h2><div class="related-links"></div>')
  const outside=resources.find(([ids])=>ids.split(' ').includes(a.key))
  let more='',curatedPath
  if(outside){
    const [,host,path,ja,english]=outside
    const url='https://'+host+'.bussei.jp'+(en?'/en':'')+path
    const name={features:'Features',ai:'Data &amp; AI',tools:'Tools',notes:'Notes',review:'Review'}[host]
    if(host==='features')curatedPath=(en?'/en':'')+path
    if(!html.includes(url))more='<a href="'+url+'">'+name+' · '+choose(ja,english)+'</a>'
  }
  // A curated Features URL can also be the first keyword match.
  const related=matches.filter(b=>b.url!==curatedPath).slice(0,a.group===4?2:1).map(b=>`<a href="${b.url}">${b.title}</a>`).join('')
  html=html.replace('<div class="related-links">',m=>m+related+more)
  return numberDisplays(html,en)
}

export function publish(pending,opts){
  const articles=catalog(pending,opts)
  const list=[...articles.values()]
  // Keep new chapters in reading order, including when two issues share a date.
  const newChapter=a=>a.group>=5&&a.section.introArticle!==a.id
  // The new series starts on the same day as the final chapters of the preceding issues.
  const priority=a=>newChapter(a)?opts.collections.length+3+a.section.chapters.findIndex(c=>c.id===a.anchor):a.section.introArticle===a.id&&a.section.introDate?opts.collections.length+2:a.group===0?opts.collections.length+1:a.group
  const byDate=[...list].reverse().sort((a,b)=>b.date.localeCompare(a.date)||
    Math.max(0,b.group-6)-Math.max(0,a.group-6)||priority(b)-priority(a)||
    (a.group===0||newChapter(a)?a.order-b.order:0))
  const hub=pending.get('')
  hub[3]=hub[3].replace('</main>',()=>directory(list,opts)+'</main>')
  const docs=byDate.map(a=>{
    const rendered=article(a,list,opts)
    pending.get(a.id)[3]=rendered
    const body=rendered.split('<article>')[1].split('<aside>')[0]
      .replace(/<div class="feature-cover">[\s\S]*?<div class="column[^"]*"[^>]*>/,'')
      .replace(/<div class="learn">.*?<\/div><\/div>/gs,'')
      .replace(/<sup class="data-cite">.*?<\/sup>|<span class="refs figure-sources">.*?<\/span>/gs,' ')
      .replace(/<(svg|script|style|noscript|button|select)\b[^>]*>.*?<\/\1>/gs,' ')
    const terms=a.tags.map(tag=>opts.choose(...keywords[tag])).join(' ')
    return {path:'/'+a.key+'/',date:a.date,section:opts.t(a.section.title),
      title:text(a.title),content:terms+' '+text(body)}
  })
  return docs
}

export function feeds(write,{ja,en}){
  const titles=new Map(en.map(a=>[a.path,a.title]))
  write('catalog.json',JSON.stringify(ja.map(a=>[a.path,a.title,titles.get(a.path)])))
  write('search-content.json',JSON.stringify([ja,en].flatMap((all,i)=>all.map(a=>[a.path,i?'en':'ja',a.title,a.content]))))
  write('digest.json',JSON.stringify(ja.slice(0,30).map(({title,path,date,section})=>({title,path,
    detail:date.replace(/\./,'年').replace(/\./,'月')+'日 ・ '+text(section)}))))
}
