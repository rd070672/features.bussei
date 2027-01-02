import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {chapterPages,pagePath} from '../routes.mjs'
import {reading} from '../chapter-models.mjs'
import learn from '../learn.json' with {type:'json'}

const read=p=>readFileSync(p,'utf8')
const pages=chapterPages.filter(p=>['ai-discovery','industry'].includes(p.series.id))
const paths=index=>pages.filter(p=>p.index===index).map(p=>'/'+pagePath(p.article))
test('Three standalone articles per chapter, with the final chapters first in the catalogue',()=>{
 assert.deepEqual(paths(0),[
  '/ai-discovery/fidelity/','/ai-discovery/negative-results/','/ai-discovery/crystal-split/',
  '/industry/formability/','/industry/electrical-steel/','/industry/bearing-steel/'
 ])
 assert.deepEqual(paths(1),[
  '/ai-discovery/polymorphs/','/ai-discovery/synthesizability/','/ai-discovery/uncertainty/',
  '/industry/crystal-pulling/','/industry/planarization/','/industry/photoresist/'
 ])
 assert.deepEqual(paths(2),[
  '/ai-discovery/precursors/','/ai-discovery/phase-mixtures/','/ai-discovery/atomic-order/',
  '/industry/dielectric-layers/','/industry/cofiring/','/industry/aluminium-nitride/'
 ])
 assert.deepEqual(paths(3),[
  '/ai-discovery/structure-match/','/ai-discovery/phase-origin/','/ai-discovery/replication/',
  '/industry/carbonisation/','/industry/fibre-interface/','/industry/delamination/'
 ])
 assert.deepEqual(paths(4),[
  '/industry/electrode-drying/','/industry/calendering/','/industry/cell-formation/'
 ])
 assert.deepEqual(paths(5),[
  '/industry/tungsten-carbide/','/industry/cobalt-binder/','/industry/tool-coatings/'
 ])
 const published=[...paths(5),...paths(4),...paths(3),...paths(2),...paths(1),...paths(0)]
 const all=JSON.parse(read('dist/catalog.json')).map(([p])=>p).filter(p=>published.includes(p))
 assert.deepEqual(all,published)
})

for(const {article,series,slug,index} of pages)test('Chapter '+(index+1)+' · '+slug,()=>{
 const paper=JSON.parse(read('introductions/'+slug+'.json'))
 const chapter=series.chapters[index]
 const pos=chapter.articles.indexOf(article)
 const path=pagePath(article)
 const prose=paper.ja.filter(line=>!/^[#@=]/.test(line)).join('').replace(/\s|\{[^}]*\}/gu,'')
 assert.ok(prose.length>=4500&&prose.length<=5500)
 const markers=lines=>lines.filter(line=>/^[@=]/.test(line))
 assert.deepEqual(markers(paper.ja),markers(paper.en))
 const count=index>=1?5:4
 assert.equal(Object.keys(paper.figures).length,count)
 if(index>=1){
  const schematics=Object.entries(paper.figures).filter(([key,f])=>f.kind==='diagram'&&!['hull','odds'].includes(key))
  assert.ok(schematics.length>=2)
  for(const [key] of schematics)assert.equal(paper.ja.filter(x=>x==='@'+key).length,1)
 }
 assert.ok(Object.keys(paper.sources).length>=8)
 const rows=learn[path.slice(0,-1)]
 assert.equal(rows.length,3)
 for(const lang of ['ja','en']){
  const root=lang==='ja'?'/':'/en/'
  const html=read('dist'+root+path+'index.html')
  const body=html.split('<article>')[1].split('</article>')[0]
  const toc=read('dist'+root+pagePath(series.id)+'index.html')
  assert.ok(toc.includes('href="'+root+path+'"'))
  const link=(id,rel)=>assert.ok(body.includes('rel="'+rel+'" href="'+root+pagePath(id)+'"'))
  link(chapter.articles[pos-1]??series.chapters[index-1]?.articles?.at(-1)??series.introArticle,'prev')
  const next=chapter.articles[pos+1]??series.chapters[index+1]?.articles?.[0]
  if(next)link(next,'next')
  assert.ok(body.includes('href="'+root+pagePath(series.id)+'#'+chapter.id+'"'))
  assert.match(body,/<section id="section-1"><h2>[^<]+<\/h2>\s*<p>[^\n]+?<\/p><div class="learn">/)
  for(const [target,ja,en] of rows){
   assert.match(ja.replaceAll(/\s/g,''),/^[^。！？]{1,35}[。！？]$/u)
   assert.ok(body.includes('href="#'+target+'">'+(lang==='ja'?ja:en)+'</a>'))
   assert.ok(body.includes('id="'+target+'"'))
  }
  for(const [id,figure] of Object.entries(paper.figures)){
   if(figure.kind!=='diagram')continue
   const svg=body.split('<figure id="fig-'+id+'">')[1].split('</figure>')[0]
   assert.match(svg,/<svg[\s\S]*<(?:path|circle|line|text) /,id)
  }
  const equations=[...body.matchAll(/<math display="block">(.*?)<\/math><small>\((\d+)\)<\/small>/gs)]
  assert.equal(equations.length,paper[lang].filter(s=>s.startsWith('=')).length)
  equations.forEach(([,formula,n],i)=>{
   assert.equal(+n,i+1)
   assert.doesNotMatch(formula,/[ぁ-んァ-ヶ一-龥]/)
  })
  assert.equal((body.match(/class="fig-no"/g)||[]).length,count)
  assert.equal((body.match(/class="refs figure-sources"/g)||[]).length,count)
  assert.equal((body.match(/id="ref-\d+"/g)||[]).length,Object.keys(paper.sources).length)
  assert.doesNotMatch(body,/[\s。！？.!?]<sup class="data-cite">|<\/sup>[^。！？.!?]/u)
  assert.equal((body.match(/data-model="/g)||[]).length,1)
  const model=Object.entries(paper.figures).find(([,f])=>f.kind==='trial')
  const [id,{args:[,lo,hi,step,start]}]=model
  const [values]=reading(id,start)
  assert.deepEqual([...body.matchAll(/<output [^>]+>(.*?)<\/output>/g)].map(x=>x[1]),values.map(String))
  for(const value of [lo,start,(lo+hi)/2,hi-step,hi]){
   const [output,widths]=reading(id,value)
   assert.doesNotMatch(output.join(''),/NaN|Infinity|undefined/)
   assert.ok(widths.every(w=>w>=0&&w<=100))
  }
 }
})

test('Recalculate published control values independently of the rendered markup',()=>{
 const result=(id,x)=>reading(id,x)[0]
 assert.deepEqual(result('wcpress',10),['10 mN','0.345 µm²','0.189 µm²'])
 assert.deepEqual(result('wcpress',12),['12 mN','0.414 µm²','0.226 µm²'])
 assert.deepEqual(result('wcpress',16),['16 mN','0.552 µm²','0.302 µm²'])
 assert.deepEqual(result('coflaw',5),['5 µm','3.96 MPa√m','2523 MPa'])
 assert.deepEqual(result('coflaw',20),['20 µm','7.93 MPa√m','1262 MPa'])
 assert.deepEqual(result('coflaw',50),['50 µm','12.53 MPa√m','798 MPa'])
 assert.deepEqual(result('coatpower',1),['1 µm','1.88 J/m²','7.50 J/m²'])
 assert.deepEqual(result('coatpower',3),['3 µm','5.63 J/m²','22.50 J/m²'])
 assert.deepEqual(result('coatpower',10),['10 µm','18.75 J/m²','75.00 J/m²'])
 assert.deepEqual(result('dryrace',50),['50 µm','50 s','25 s'])
 assert.deepEqual(result('dryrace',100),['100 µm','100 s','100 s'])
 assert.deepEqual(result('dryrace',200),['200 µm','200 s','400 s'])
 assert.deepEqual(result('calturn',1),['1.00','3.75 Ω·cm²','18.75 mV'])
 assert.deepEqual(result('calturn',4),['4.00','15.00 Ω·cm²','75.00 mV'])
 assert.deepEqual(result('calturn',5),['5.00','18.75 Ω·cm²','93.75 mV'])
 assert.deepEqual(result('formpulse',.2),['0.2 A','1.94 mV','0.06 mV'])
 assert.deepEqual(result('formpulse',.5),['0.5 A','4.85 mV','0.15 mV'])
 assert.deepEqual(result('formpulse',1),['1.0 A','9.70 mV','0.30 mV'])
 assert.deepEqual(result('znstretch',2),['2.0%','0.047 Å','6.12%'])
 assert.deepEqual(result('znstretch',0).slice(1),['0.000 Å','0.00%'])
 assert.deepEqual(result('bypass',0).slice(1),['0.00%','100.00%'])
 assert.deepEqual(result('bypass',1).slice(1),['99.02%','0.99%'])
 assert.equal(result('rrtemp',298)[1],'1.000')
 assert.equal(result('rrtemp',300)[1],'1.074')
 assert.equal(result('cfspan',20)[1],'4.51 GPa')
 assert.equal(result('cfspan',80)[1],'3.67 GPa')
 assert.deepEqual(result('ifdistance',7).slice(1),['175 µm','350 µm'])
 assert.deepEqual(result('uttime',1).slice(1),['1.50 mm','10'])
 assert.deepEqual(result('uttime',2).slice(1),['3.00 mm','20'])
 assert.equal(result('pool',0)[1],'1.170 eV')
 assert.equal(result('pool',1)[1],'0.945 eV')
 assert.equal(result('pool',12)[1],'0.755 eV')
 assert.equal(result('notes',6)[1],'87.0%')
 assert.equal(result('notes',60)[1],'40.0%')
 assert.equal(result('draw',1)[1],'0%')
 assert.equal(result('draw',5)[1],'99.84%')
 assert.deepEqual(result('hole',13),['13.0 mm','30.0%','-1.1 mm','+1.0 mm'])
 assert.equal(result('angle',45)[1],'0.2500')
 assert.equal(result('angle',15)[1],result('angle',75)[1])
 assert.equal(result('angle',90)[1],'0.0000')
 assert.deepEqual(result('volume',300),['300 mm³','4.98%','0.0100 mm⁻³'])
})

test('Chapter two controls agree with Bragg, curvature, Gaussian, growth, CMP and photon calculations',()=>{
 const result=(id,x)=>reading(id,x)[0].slice(1)
 assert.deepEqual(result('bragg',-3),['3.150 Å','28.31°'])
 assert.deepEqual(result('bragg',0),['3.248 Å','27.44°'])
 assert.deepEqual(result('bragg',3),['3.345 Å','26.63°'])
 assert.deepEqual(result('melt',-2),['-100 µeV/atom'])
 assert.deepEqual(result('melt',0),['0 µeV/atom'])
 assert.deepEqual(result('melt',4),['+200 µeV/atom'])
 assert.deepEqual(result('gain',.028),['0.00600','0.00460'])
 assert.deepEqual(result('gain',.033),['0.00108','0.00153'])
 assert.deepEqual(result('gain',.040),['0.00000','0.00012'])
 assert.deepEqual(result('radial',.6),['0.375','0.167'])
 assert.deepEqual(result('step',0),['0 nm','50 nm'])
 assert.deepEqual(result('step',40),['40 nm','70 nm'])
 assert.deepEqual(result('step',100),['100 nm','100 nm'])
 assert.deepEqual(result('shots',10),['8.2','35.0%'])
 assert.deepEqual(result('shots',40),['32.6','17.5%'])
 assert.deepEqual(result('shots',120),['97.9','10.1%'])
})

test('Chapter three models reproduce the numerical examples and limiting cases',()=>{
 const result=(id,x)=>reading(id,x)[0].slice(1)
 assert.deepEqual(result('seedcost',.6),['1.24'])
 assert.deepEqual(result('seedcost',1),['0.45'])
 assert.deepEqual(result('width',20),['0.417°','0.465°'])
 assert.deepEqual(result('width',40),['0.208°','0.232°'])
 assert.deepEqual(result('orderratio',50),['0.00','0.0000'])
 assert.deepEqual(result('orderratio',90),['0.80','0.6400'])
 assert.deepEqual(result('orderratio',100),['1.00','1.0000'])
 assert.deepEqual(result('thinfilm',500),['3.25×','4.00 V/µm'])
 assert.deepEqual(result('thinfilm',1000),['1.00×','2.00 V/µm'])
 assert.deepEqual(result('mismatch',4),['0.200%/min','0.400%/min'])
 assert.deepEqual(result('mismatch',1),['0.350%/min','0.250%/min'])
 assert.deepEqual(result('contactloss',0),['6.94 K','5.43 K'])
 assert.deepEqual(result('contactloss',.15),['6.94 K','6.93 K'])
})
