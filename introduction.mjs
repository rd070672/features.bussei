import {fusionFigure} from './cold-fusion-figures.mjs'
import {memoryFigure} from './memory-figures.mjs'
import {chapterMath,chapterChart} from './chapter-paper.mjs'
import {readFileSync} from 'node:fs'
import {seriesRail} from './series-rail.mjs'

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function equation(id){
 const i=s=>`<mi>${s}</mi>`,num=n=>`<mn>${n}</mn>`,op=s=>`<mo>${s}</mo>`,row=s=>`<mrow>${s}</mrow>`,frac=(a,b)=>`<mfrac>${row(a)}${row(b)}</mfrac>`,sub=(a,b)=>`<msub>${i(a)}${b==='0'?num('0'):i(b)}</msub>`,bracket=s=>op('(')+s+op(')'),one=num('1'),x=i('x'),N=s=>sub('N',s)
 const expressions={
  flowHeat:sub('P','w')+op('=')+'<mover accent="true"><mi>m</mi><mo>˙</mo></mover>'+i('c')+op('Δ')+i('T'),
  neutronRate:sub('R','n')+op('=')+i('b')+frac(i('P'),i('Q')),
  payload:i('D')+op('=')+frac(i('n')+i('N')+i('b'),num(8)),
  share:i('Δ')+i('V')+op('=')+frac(sub('C','s'),sub('C','s')+op('+')+sub('C','b'))+bracket(sub('V','s')+op('−')+sub('V','b')),
  retention:frac(i('t')+bracket(i('T')+op('+')+i('Δ')+i('T')),i('t')+bracket(i('T')))+op('≈')+'<msup><mi mathvariant="normal">e</mi>'+row(op('−')+i('k')+i('Δ')+i('T'))+'</msup>',
  transfer:i('t')+op('=')+i('τ')+op('+')+frac(i('D'),i('B')),
  x:x+op('=')+frac(N('Ta'),N('Ta')+op('+')+N('Cr')),
  hull:op('Δ')+i('E')+op('=')+i('E')+op('−')+sub('E','0'),
  f:`<mover accent="true">${i('f')}<mo>¯</mo></mover>`+op('=')+x+sub('f','Ta')+op('+')+bracket(one+op('−')+x)+sub('f','Cr'),
  bulk:i('B')+op('=')+frac(i('Y'),num(3)+bracket(one+op('−')+num(2)+i('ν'))),
  cap:i('C')+op('=')+i('N')+frac(sub('ε','0')+sub('ε','r')+i('A'),i('d')),
  field:i('E')+op('=')+frac(i('V'),i('d')),
  atten:i('a')+op('=')+sub('a','0')+`<msup><mi mathvariant="normal">e</mi>${row(op('−')+i('α')+i('ℓ'))}</msup>`,
  pass:i('P')+bracket(i('K')+op('=')+num(0))+op('=')+`<msup>${row(bracket(one+op('−')+i('p')))}${i('n')}</msup>`
 }
 if(!expressions[id])throw Error('Unknown equation '+id)
 return `<math display="block">${expressions[id]}</math>`
}

function chart(id,c,refs){
 const fig=(heading,graphic,caption,keys,tag='')=>`<figure id="fig-${id}"><h3>${heading}</h3>${tag?`<div class="fkey">${tag}</div>`:''}${graphic}<figcaption>${caption}${refs(keys,'span')}</figcaption></figure>`
 const grid=(rows)=>`<div class="cells">${rows.map(([a,b])=>`<div>${a}<strong>${b}</strong></div>`).join('')}</div>`
 const slider=(name,lo,hi,step,val,label,labels,scales,guide)=>`<div class="trial"><label for="${name}">${label} <output for="${name}"></output></label><input type="range" id="${name}" min="${lo}" max="${hi}" step="${step}" value="${val}"><div class="tick"><span>${lo}</span><span>${hi}</span></div>
  <div class="result" aria-live="polite">${labels.map((t,i)=>`<div><span>${t}</span><output for="${name}"></output>${scales[i]?`<div class="stripbar" aria-hidden="true"><b data-track></b></div><div class="tick"><span>0</span><span>${scales[i]}</span></div>`:''}</div>`).join('')}</div><div class="guide">${guide}</div></div>`
 const bar=(label,end,n,full,cls='')=>`<div class="brow ${cls}"><div>${label}</div><strong>${end}</strong><div class="stripbar"><b style="width:${n*100/full}%"></b></div></div>`
 if(['boundary','interstitial','waterflow','branches','targets'].includes(id))return fusionFigure(id,c,fig)
 if(id==='seats'){
   const line=arr=>`<div class="site">${arr.map(([a,b])=>`<div>${[a,b].map(v=>`<span class="${v||'both'}">${v||'⅓'}</span>`).join('')}</div>`).join('')}</div>`
   return fig(c('金属の六つの席を比べる','Six metal sites, two ways to fill them'),
    `<div class="sub">${c('規則配列の例　·　Ta 2個、Cr 4個','Example of order · 2 Ta and 4 Cr')}</div>${line([['Ta','Cr'],['Cr','Ta'],['Cr','Cr']])}<div class="sub">${c('平均構造　·　どの席もTaの占有率は⅓','Average structure · Ta occupancy of ⅓ at every site')}</div>${line([['',''],['',''],['','']])}`,
    c('一枠がルチル型単位胞一つ分。下段の色分けは多数の単位胞で平均した占有率。原子の位置や提案構造の配列を写した図ではなく、酸素も省略した。','Each box holds the metal sites of one rutile cell. The lower symbols encode occupancy averaged over many cells. This counting diagram omits oxygen and does not reproduce the proposed coordinates or ordering.'),'zeni re',c('模式図　·　金属原子だけを表示','Schematic · metal sites only'))
 }
 if(id==='funnel')return fig(c('生成した件数と、炉に入れた件数','From candidates to furnace runs'),
 `<div class="steps">${[['32,768',c('生成','Generated'),'50 / 100 / 150 / 200 GPa × 8,192'],['75',c('条件を満たす候補','Screened candidates'),c('重複・既知相、安定性、酸素の有無などを確認','Novelty, duplicates, stability and oxygen content')],['4',c('合成を試行','Selected for synthesis'),c('専門家が候補を選択','Expert selection')],['1',c('対応する相を報告','A corresponding phase reported'),c('規則性と組成は要検証','Order and composition remain open')]].map(([val,a,b],i)=>`<div><strong>${val}</strong><div><b>${a}</b><div>${i?b:c('目標4通りに各8,192件','8,192 per target at four settings')}</div></div></div>`).join('')}</div>`,
 c('目標は50、100、150、200 GPa。原報の実験検証に限る。75件は選別後の候補で、未試行の候補の合成結果は不明。','Targets were 50, 100, 150 and 200 GPa. Counts cover the experimental validation exercise. Outcomes for untested candidates remain unknown.'),'zeni re',c('原報の件数　·　各行は選別の段階','Reported counts · successive stages'))
 if(id==='fraction')return fig(c('金属サイトに占めるTaの割合','Tantalum fraction on the metal sites'),
  `<div class="bars">${bar(c('初報のモデル','Original model'),'⅓',1/3,.6,'mute')}${bar(c('同じデータの再解析','Reanalysis'),'0.43(2)',.43,.6,'accent')}${bar(c('既知相の組成','Known composition'),'0.50',.5,.6,'mute')}<div class="tick"><span>0</span><span>0.20</span><span>0.40</span><span>0.60</span></div></div>`,
  c('金属の数を分母とした比。初報と既知相は組成式の値。再解析の括弧は末尾の桁の不確かさで、構造モデルの選び方の影響は含まない。','The denominator is the number of metal atoms. The first and last values are formula ratios. Parentheses give uncertainty in the last digit of the fit, excluding model choice.'),'zeni re old',c('原子数比　·　共通の横軸','Atomic fraction · common scale'))
 if(id==='bulk')return fig(c('ポアソン比を変えて換算する','How much does Poisson’s ratio matter?'),
   slider('nu',0.25,0.35,0.01,0.30,c('ポアソン比 ν','Poisson’s ratio ν'),[c('体積弾性率 B','Bulk modulus B'),c('目標200 GPaからの差','Relative to 200 GPa')],['240 GPa'],c('0.30で原報の平均に戻る。0.33ならどうか。','At 0.30 the estimate returns to the reported mean. Try 0.33.'))+
   grid([[c('原報の換算値 · 平均','Reported mean'),'158 ± 11 GPa'],[c('最大値','Maximum'),'169 GPa'],[c('規則相の計算値','Ordered model'),'222 GPa']]),
   c('原報の平均158 GPaとν＝0.30から逆算したY＝189.6 GPaを固定。等方弾性体での感度計算であり、操作範囲は信頼区間ではない。','Y is fixed at 189.6 GPa, inferred from the reported mean of 158 GPa and ν of 0.30. This slider explores sensitivity in an isotropic solid. Its range has no statistical interpretation.'),'zeni elastic',c('操作図　·　Yを固定','Interactive · fixed Y'))
 if(id==='stack'){
   const label=c('電極間の距離','Electrode gap')
   return fig(c('同じ電圧が一層ずつにかかる','Every layer sees the terminal voltage'),
   `<svg viewBox="0 0 360 168" role="img" aria-label="${c('左と右の端子に金属電極が交互につながる断面','Cross section showing electrodes connected alternately to opposite terminals')}">
   <rect x="42" y="14" width="276" height="140" rx="9" fill="#e2cfaa"/>
   <rect x="30" y="14" width="26" height="140" rx="6" fill="#126775"/><rect x="304" y="14" width="26" height="140" rx="6" fill="#9a4115"/>
   ${[0,1,2,3,4].map(k=>`<rect x="${k%2?96:52}" y="${29+26*k}" width="212" height="6" rx="1" fill="${k%2?'#9a4115':'#126775'}"/>`).join('')}
   <path d="M171 62V80m-4-13 4-5 4 5m-8 8 4 5 4-5" stroke="#172f48" fill="none" stroke-width="1.5"/><text x="181" y="76" fill="#172f48" font-size="15" font-style="italic">d</text>
   <g font-size="18" font-weight="700" text-anchor="middle" fill="currentColor"><text x="14" y="90">+</text><text x="345" y="90">−</text></g>
   </svg><div class="legend"><span>+ / −　${c('端子','Terminals')}</span><span> d　${label}</span></div>`,
   c('金属と誘電体の断面模式図。青緑と茶は接続先を区別する色。電極5枚の重なりで4層が働く。製品の層数・寸法は表していない。','Schematic cross section. Teal and brown distinguish terminal connections. Five overlapping electrodes give four active layers. Dimensions and counts are illustrative.'),'process jones')
 }
 if(id==='thin')return fig(c('一枚だけを薄くしたら','Making just one layer thinner'),
 slider('thickness',0.50,1,0.01,0.80,c('一枚の厚さ d','Thickness of one layer'),[c('全体の容量の増加','Total capacitance gain'),c('その層の電場の増加','Field increase in that layer')],['100%','100%'],c('1.00 µmで両方の増加率がゼロになる。','At 1.00 µm both increases vanish.')),
 c('百層を並列につなぎ、うち99層は1.00 µmで固定。全層1.00 V、面積と比誘電率一定。どちらも基準からの変化を同じ尺度で示した仮想例。','A hypothetical parallel stack of 100 layers. The other 99 remain at 1.00 µm. Each sees 1.00 V, with fixed area and permittivity. Both increases use the same scale.'),'process bias',c('操作図　·　仮定した百層','Interactive · ideal 100-layer stack'))
 if(id==='life'){
 const data=[[.8,8,2.3,6.7,12.2],[1.3,13,5.6,8,23],[1.8,18,11,18,45],[2.3,23,40,69,93],[4,40,84,100,122],[8,80,138,144,198]]
 return fig(c('電極を変えたときの平均故障時間','Mean time to failure by electrode'),
 `<table class="lifetimes"><thead><tr><th scope="col">d<br>µm</th><th scope="col">${c('電圧','Bias')}<br>V</th><th scope="col">Ni<br>h</th><th scope="col">Ni–Sn<br>h</th><th scope="col">Ni–In<br>h</th></tr></thead><tbody>${data.map(([d,v,...times])=>`<tr><th scope="row">${d.toFixed(1)}</th><td>${v}</td>${times.map(t=>`<td style="--portion:${100*t/Math.max(...times)}%">${t}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
 c('Wuらの表1の平均値。各条件20個、判定1 mA。下線の長さは各行内で最長の時間を100％とした比。原表に分散の記載はなく、電極枚数も厚さとともに変わる。','Means from Wu et al., Table 1. Twenty parts per condition, 1 mA threshold. Bars are scaled to the longest time within each row. The table gives no dispersion. Electrode counts vary with thickness.'),'wu',c('加速試験　·　140 ℃、10 V/µm','Accelerated test · 140 °C, 10 V/µm'))
 }
 if(id==='sound')return fig(c('超音波の減衰はどれだけ変わったか','How much did attenuation change?'),
 `<div class="pairs">${[[130,99,5,100,5],[140,92,5,110,6],[150,88,5,100,7]].map(([t,a,x,b,y])=>`<div><b>${t} °C</b><div class="tracks">${[[a,x],[b,y]].map(([v,err],i)=>`<div><span>${i?c('後','After'):c('前','Before')}</span><div class="track"><em style="left:${(v-80)*2.5}%;--err:${err*2.5}%"></em></div><strong>${v} ± ${err}</strong></div>`).join('')}<div class="axis"><span>80</span><span>100</span><span>120</span></div></div></div>`).join('')}</div>`,
 c('Jonesらの図5と本文に基づく処理前後の値。横線は原報の±幅。各部品の面内分布を要約し、出荷ロット間のばらつきは表さない。温度は分極時の値。','Before and after the full treatment. Horizontal lines show the reported ± values from Jones et al., Fig. 5 and text. These describe spatial variation within parts, not variation across production lots. Temperatures refer to poling.'),'jones',c('実測　·　減衰係数（Np/m）　·　中心周波数100 MHz','Measured · attenuation (Np/m) · 100 MHz centre frequency'))
 if(id==='risk')return fig(c('故障ゼロでも残る幅','What zero failures can tell us'),
  slider('trials',100,3000,100,300,c('試験した個数 n','Parts tested n'),[c('故障率1％でも全数合格する確率','Chance of all passing if 1% fail'),c('故障確率の片側95％信頼上限','One-sided 95% upper bound on failure probability')],[],c('信頼上限は、全数合格する確率が5％になる故障確率。','The upper bound is the failure probability that gives a 5% chance of all passing.')),
  c('独立で故障確率が同じ部品を、同じ時間まで試験した計算例。故障ゼロを観測した場合に限る。特定製品の検査実績ではない。','Binomial illustration for independent parts tested to the same time with a common failure probability. The bound assumes zero observed failures. No factory data are used.'),'nist',c('操作図　·　故障数0','Interactive · zero observed failures'))
 return memoryFigure(id,c,fig)
}

function introProse(text){
 return esc(text).replace(/([ny])([ₑ꜀])/gu,(_,x,y)=>x+'<sub>'+(y==='ₑ'?'e':'c')+'</sub>')
   .replaceAll('Eɡ','E<sub>g</sub>').replaceAll('σw','σ<sub>w</sub>').replaceAll('Hᵥ','H<sub>V</sub>')
}

export function introduction(page,{t,c,en,href,shareOnX},entry){
 const {id,photo}=page
 const article=entry?.article??page.introArticle
 const lang=en?'en':'ja'
 const checked=new Date((entry?.date??page.introDate)+'T00:00:00Z')
 const stamp=locale=>checked.toLocaleDateString(locale,{dateStyle:'long',timeZone:'UTC'})
 const data=JSON.parse(readFileSync(new URL('./introductions/'+(entry?.slug??id)+'.json',import.meta.url),'utf8'))
 const title=t(entry?.title??page.intro), label=t(page.title), description=c(...(data.summary??page.introSummary))
 const toc=c('この記事の目次','In this article')
 const links=[]
 const refs=(str,tag='div')=>{
  if(!str)return ''
  const anchors=str.split(' ').map(key=>{
   const [url,name,translated]=data.sources[key]
   return '<a href="'+url+'">'+esc(en&&translated?translated:name)+'</a>'
  })
  return '<'+tag+' class="refs">'+anchors.join(' · ')+'</'+tag+'>'
 }
 // Keep quantities and units together on narrow columns.
 const units=text=>id==='cold-fusion'?text.replace(/(\d) (kJ|MJ|J|K|W|g|mol|kV|keV|MeV|℃|mA|A|V|cm|mm|mL)(?![a-zA-Z])/g,'$1\u00a0$2'):text
 const sections=data[lang].map(s=>{
   if(s.startsWith('## ')){
     const close=links.length?'</section>':''
     const section='section-'+(links.length+1),heading=esc(s.slice(3))
     links.push('<a href="#'+section+'">'+heading+'</a>')
     return close+'<section id="'+section+'"><h2>'+heading+'</h2>'
   }
   if(s.startsWith('='))return entry?chapterMath(s.slice(1)):equation(s.slice(1))
   if(s.startsWith('@'))return entry?chapterChart(s.slice(1),data,c,refs):chart(s.slice(1),c,refs)
   const [,prose,keys]=s.match(/^(.+?)(?:\{([\w ]+)\})?$/)
   return '<p>'+(entry?introProse(units(prose)):esc(units(prose)))+'</p>'+refs(keys)
 }).join('\n')+'</section>'
 const heading=en?title:title.replace(/(ジョーンズらが|捉えた|フライシュマンと|ポンズは|金属から|余分な熱が出たら、|ばらばらに並んだ|金属微粒子で|同じ材料が|ANDにも|XORにも|同じ構造を|二度作れなくても|小さな刺激を|繰り返すと、(?=なぜ突然)|電流の流れやすさを|変えると、なぜ|信号が届く順番で、|結合の強さは|発火のばらつきは、|計算の邪魔に|材料は、少し前の|刺激をどこまで|非線形な応答があると、|なぜ信号を|磁石の中の模様で、|時系列を|材料を作り替えずに、|スマホで撮った|一枚の写真は、|新しい結晶構造と、|試作で得た性能を、|量産でどう|実測値と計算値を|合成に失敗した|記録が抜けると|似た結晶を|学習用と評価用に|分けると|自動車用鋼板の|強さと成形性を|電磁鋼板の|結晶方位は|モーターの鉄損に|軸受鋼の介在物を|どこまで|同じ組成から|どんな結晶構造を|分解に対する|安定性は|合成のしやすさを|予測の確かさと|性能のどちらを|シリコン単結晶の|引き上げ速度で|研磨粒子は|ウエハーの段差を|フォトレジストの|線幅は|原料と焼成温度を|粉末回折のピークが|重なっても|原子の並びの違いを|積層セラミック|コンデンサーの|誘電体を|内部電極と|セラミックスの|焼結収縮を|窒化アルミニウム|基板の放熱を|別の名前で|報告された|同じ物質を|測った物性は|目的の相に|別の研究室でも|同じ試料を|炭素繊維の|焼成条件は|繊維と樹脂の|界面で力を|航空機の複合材に|隠れた層間剝離を|電極を速く乾かすと、|接着剤は|電極を押し固めると、|急速充電は|電池の寿命は、|最初の充電で|タングステンと炭素は、|なぜ硬い材料を|硬い粒を|金属でつなぐと、|なぜ欠けにくく|わずか数µmの膜で、|工具の寿命を)/g,'$1<wbr>')
 const credit=photo.original?'<p>'+c('表紙イラスト','Cover illustration')+' · '+esc(photo[lang])+' · '+esc(photo.author)+'</p>':'<p>'+c('表紙','Cover')+' · <a href="'+photo.source+'">'+esc(photo[lang])+'</a> · '+esc(photo.author)+' ('+photo.year+') · Wikimedia Commons · <a href="'+photo.terms+'">'+photo.license+'</a>'+c('（切り抜き、紺色の重ね合わせ）',' (cropped with a navy overlay)')+'</p>'
 return {description,html:`<main class="bussei-frame story issue-intro ${id} reader${entry?' chapter-paper':''}">
 <div class="reader-tools">
 <details class="series-index"><summary>${c('記事一覧','Articles')}</summary><nav aria-label="${label}"><a class="rail-title" href="${href(id)}">${label}</a>${seriesRail(id,article,t,c,href)}</nav></details>
 <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}"><div class="rail-title">${toc}</div>${links.join('')}<a href="#related">${c('関連ページ','Related reading')}</a><a href="#sources">${c('出典','Sources')}</a></nav></details>
 </div>
 <div class="story-content">
 <!--article-path-->
 <article><div class="feature-cover"><div class="copy"><div class="kicker" data-number="${entry?entry.index+1:0}"><b>${(entry?.date??page.introDate).replaceAll('-','.')}</b></div><h1>${heading}</h1><p>${esc(units(description))}</p></div><img src="/${page.art}" width="${photo.width}" height="${photo.height}" alt="${esc(photo[lang])}">${shareOnX(article,title)}</div>
 <div class="column">
 ${sections}
 <aside><h2 id="sources">${c('出典','Sources')}</h2><!--bibliography--><p>${(id==='memory'||id==='cold-fusion')?c('資料は'+stamp('ja-JP')+'に確認しました。図表は独自に作成し、条件と計算手順を本文と図注に示しました。','Sources checked on '+stamp('en-GB')+'. The text and captions give the assumptions and calculations behind the original figures.'):c('資料は2026年12月31日に確認しました。図表は独自に作成し、条件と計算手順を本文と図注に示しました。','Sources checked on 31 December 2026. Original diagrams and charts. The text and captions give the assumptions and calculations.')}</p>${credit}</aside>
 <!--article-trail-->
 </div></article></div></main>`}
}
