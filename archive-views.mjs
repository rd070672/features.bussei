import {read,note,plot,table,row} from './evidence-views.mjs'
import {countries,trends,alloys,lattice,systems} from './archive-data.mjs'

const chips = {
  '4004':[1971,10,2300], '8086':[1978,3,29000], '286':[1982,1.5,134000],
  '386':[1985,1.5,275000], '486':[1989,1,1200000], Pentium:[1993,.8,3100000]
}
// Numeric CPU names enumerate in numeric order. Always order by release year.
const chipOrder=()=>Object.entries(chips).sort((a,b)=>a[1][0]-b[1][0])
const disk={RAMAC:[1956,2000], 'IBM 3330':[1971,780000], '1 Tb/in²':[2012,1e12]}
const pem={base:[.8,55],target:[.1,51],future:[.03,46]}
const epochs=t=>({
  east:[-7400,-6200,t('チャタルヒュユク東丘','Çatalhöyük East')],
  bronze:[-2000,-900,t('イングランドの青銅器時代','Bronze Age, England')],
  iron:[-900,43,t('イングランドの鉄器時代','Iron Age, England')],
  ge:[1947,1947,t('Geトランジスタ','Ge transistor')],
  si:[1954,1954,t('Siトランジスタ','Si transistor')]
})
const labels=t=>({
  'airframes':[t('比較資料','Source'),{boeing:'Boeing',gao:'GAO'}],
  'motor-core':[t('同期機の極数','Synchronous machine'),Object.fromEntries([2,4,6,8,10,12].map(k=>[k,k+t('極',' poles')])),[t('回転数','Speed'),'rpm',0,18000,500]],
  'materials-timeline':[t('年表の項目','Milestone'),Object.fromEntries(Object.entries(epochs(t)).map(([k,v])=>[k,v[2]]))],
  'bit-density':[t('製品・技術実証','Drive or demonstration'),keys(disk)],
  'chip-scaling':[t('比較するCPU','Processor'),keys(chips)],
  'aluminium-energy':[t('比較する量','Quantity'),{energy:t('一次エネルギー','Primary energy'),electric:t('kWhに換算','In kWh equivalent')},[t('再生地金の質量比','Recycled mass fraction'),'%',0,100,5]],
  steel:[t('統計年','Inventory year'),keys({2023:0,2024:0,2025:0}),[t('仮定した電力のCO₂原単位','Assumed grid intensity'),'g CO₂/kWh',0,900,25]],
  electrolysis:[t('米国DOEの区分','US DOE scenario'),{base:t('2022年の現状値','2022 status'),target:t('2026年目標','2026 target'),future:t('最終目標','Ultimate target')},[t('計算に使う電力','Power basis'),'MW',10,500,10]],
  scrap:[t('混ぜる鉄の銅濃度','Cu in added iron'),{clean:'0 mass%',low:'0.02 mass%',more:'0.05 mass%'},[t('混入銅のうち取り除く割合','Fraction of copper removed'),'%',0,100,5]],
  'research-map':[t('OpenAlexの分野と年','OpenAlex subfield and year'),{
    '3104-2024':t('物性物理','Condensed matter')+' · 2024','3104-2019':t('物性物理','Condensed matter')+' · 2019','2505-2024':t('材料化学','Materials chemistry')+' · 2024'}],
  'title-trends':[t('タイトルの検索語','Title query'),keys(trends),[t('比較の基準年','Baseline year'),'',2015,2024,1]],
  'alloy-space':[t('5元素の組合せ','Five-element system'),{Al:'Al–Co–Cr–Fe–Ni',Co:'Co–Cr–Fe–Mn–Ni'},[t('20 at%からの許容差','Tolerance around 20 at%'),t('ポイント','pp'),0,25,1]],
  lattice:[t('交換相関汎関数','Exchange–correlation functional'),keys({LDA:0,PBE:0,PBEsol:0})],
  'data-bias':[t('VRH平均の弾性率','VRH modulus'),{K:t('体積弾性率 K','Bulk modulus K'),G:t('せん断弾性率 G','Shear modulus G')}]
})
function keys(o){return Object.fromEntries(Object.keys(o).map(k=>[k,k]))}
export const archiveDefaults={
  airframes:{key:'boeing'},'motor-core':{key:'8',setting:6000},'materials-timeline':{key:'iron'},
  'bit-density':{key:'1 Tb/in²'},'chip-scaling':{key:'Pentium'},'aluminium-energy':{key:'energy',setting:50},
  steel:{key:'2025',setting:400},electrolysis:{key:'base',setting:100},scrap:{key:'clean',setting:50},
  'research-map':{key:'3104-2024'},'title-trends':{key:'mxene',setting:2015},'alloy-space':{key:'Al',setting:5},
  lattice:{key:'PBEsol'},'data-bias':{key:'K'}
}
export function archiveControls(id,{key},t,slider){
  const [label,options,range]=labels(t)[id]
  const choices=id==='chip-scaling'?chipOrder().map(([k])=>[k,k]):Object.entries(options)
  return `<label>${label}<select name="key">${choices.map(([v,s])=>`<option value="${v}"${v===key?' selected':''}>${s}</option>`).join('')}</select></label>`+(range?slider('setting',...range):'')
}

const fmt=(v,p=0)=>v.toLocaleString('en-US',{maximumFractionDigits:p,minimumFractionDigits:p})
const signed=(v,p)=> (v>0?'+':'')+fmt(v,p)
const sea='var(--paint)',sun='var(--pulse)',edge='var(--edge)'
const text=(x,y,s,anchor='middle',size=13)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}">${s}</text>`
const path=(d,c=edge,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
const dot=(x,y,c=sea,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c=sea)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="2"/>`
const pair=(figure,body)=>`<div class="two lab-pair archive-pair"><div>${figure}</div><div>${body}</div></div>`
function bars(title,rows,max=Math.max(...rows.map(r=>r[1]))){
  return plot(title,text(6,18,title,'start',14)+rows.map(([s,v,unit,focus],i)=>{
    const y=46+44*i
    return text(6,y,s,'start')+text(354,y,unit,'end')+rect(6,y+7,348,10,edge)+rect(6,y+7,max?348*v/max:0,10,focus?sun:sea)
  }).join(''),rows.length*44+40)
}
function slope(title,xs,ys,active,unit,log=false){
  const max=log?Math.ceil(Math.log10(Math.max(...ys))):Math.ceil(Math.max(...ys)/1000)*1000
  const x=i=>46+280*(xs[i]-xs[0])/(xs.at(-1)-xs[0])
  const y=v=>190-148*(log?Math.log10(v):v)/max
  const steps=log?max:4
  let body=text(7,18,title,'start',14)
  for(let j=0;j<=steps;j++){
    const v=log?10**j:j*max/steps
    body+=path(`M46 ${y(v)}h280`)+text(40,y(v)+4,log?'10'+'⁰¹²³⁴'[j]:fmt(v),'end',11)
  }
  body+=path(ys.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(' '),sea,2.2)
  ys.forEach((v,i)=>{
    body+=dot(x(i),y(v),i===active?sun:sea,i===active?6:3.4)
    if(!i||i===xs.length-1||(!log&&i%2===0))body+=text(x(i),211,xs[i])
  })
  return plot(title,body+text(180,235,xs[active]+' · '+fmt(ys[active],log?2:0)+unit),248)
}
export function archivePlot(id,{key,setting:n},t,land={}){
  const opts=labels(t)[id][1], name=opts[key]
  if(id==='airframes'){
    const series=key==='boeing'?[['747',1],['757 / 767',3],['777',11],['787',50]]:[['777',12],['787',50]]
    return read('+'+(50-series.at(-2)[1])+t('ポイント',' percentage points'),name+' · 777 → 787')+
      pair(bars(t('構造重量に占める複合材（%）','Composite share of airframe mass (%)'),series.map(([s,v])=>[s,v,v+'%',s==='787']),100),
        table([t('資料','Source'),'777','787','Δ (pp)'],[row(['Boeing','11%','50%','39'],'boeing',key),row(['GAO','12%','50%','38'],'gao',key)])+
        note(t('棒の全幅が100%。差は複合材の質量比の変化を示す。','The full track is 100%. The difference is in percentage points of airframe mass.')))
  }
  if(id==='motor-core'){
    const f=+key*n/120, p=Number(key)
    let body=`<g transform="translate(180 111)"><circle r="101" fill="none" stroke="${edge}" stroke-width="16"/>`
    for(let i=0;i<24;i++)body+=`<g transform="rotate(${i*15})">${rect(-5,-100,10,24,sea)}</g>`
    for(let i=0;i<p;i++)body+=`<g transform="rotate(${360*i/p})">${rect(-10,-69,20,24,i%2?sea:sun)}</g>`+'<g class="pole-label">'+text(57*Math.sin(2*Math.PI*i/p),4-57*Math.cos(2*Math.PI*i/p),i%2?'S':'N')+'</g>'
    body+='</g>'+text(180,109,key+t('極',' poles'),'middle',18)+text(180,129,n+' rpm')
    return read(fmt(f,1)+' Hz',t('基本周波数','Fundamental frequency')+' = '+key+' × '+n+' / 120')+
      pair(plot(t('極数を変えた回転子と固定子の模式図','Schematic rotor and stator with alternating poles'),body+text(180,242,t('内側が回転子、外側が固定子（模式図）','Rotor inside stator · schematic')),255),
        table([t('極数','Poles'),t('基本波','Fundamental'),t('400 Hzの回転数','Speed at 400 Hz')],Object.keys(opts).map(k=>row([k,fmt(k*n/120,1)+' Hz',fmt(48000/k)+' rpm'],k,key)))+
        note(f===400?t('周波数は試験と同じ。磁束密度や波形も一致するかを確認しよう。','Frequency matches the test. Check the flux density and waveform too.'):t('400 Hzの試験値をこの周波数には適用できない。','The 400 Hz rating does not apply at this frequency.')))
  }
  if(id==='materials-timeline'){
    const a=epochs(t), year=y=>y<0?t('紀元前'+(-y)+'年',(-y)+' BCE'):t('西暦'+y+'年',y+' CE')
    const [s,e]=a[key], x=y=>12+336*((y>0?y-1:y)+7500)/9499
    let body=path('M12 20H348')+text(12,13,'7500 BCE','start',11)+text(348,13,'2000 CE','end',11)
    const rows=Object.entries(a).map(([k,[l,r,desc]],i)=>{
      const y=54+i*42, c=k===key?sun:sea
      body+=text(12,y-7,desc,'start')+path(`M12 ${y}H348`)+path(`M${x(l)} ${y}H${x(r)}`,c,6)+dot(x(l),y,c)+dot(x(r),y,c)
      return row([desc,year(l)+(l===r?'':' – '+year(r))],k,key)
    })
    return read(name,year(s)+(s===e?'':' – '+year(e)))+pair(plot(t('同じ時間尺度で並べた5項目','Five entries on a shared time scale'),body,241),
      table([t('遺跡・時代・素子','Site, period or device'),t('年代','Dates')],rows)+note(t('線は期間、点だけの行は特定の年。紀元前1年の次を西暦1年として配置した。','Lines span periods. A single dot marks a year. The scale runs directly from 1 BCE to 1 CE.')))
  }
  if(id==='bit-density'){
    const [year,d]=disk[key], side=25.4e6/Math.sqrt(d)
    return read(fmt(side,1)+' nm',year+' · '+fmt(d)+' bit/in²')+
      pair(bars(t('等面積の正方形の一辺（nm、対数目盛）','Equivalent square side (nm, log scale)'),Object.entries(disk).map(([k,[y,v]])=>{
        const a=25.4e6/Math.sqrt(v)
        return [y+' · '+k,Math.log10(a),fmt(a,1)+' nm',k===key]
      }),6)+note(t('棒の左端は1 nm、右端は10⁶ nm。長さが10倍になるごとに全幅の1/6だけ伸びる。','Scale from 1 to 10⁶ nm. Each sixth of the track represents a factor of ten.')),
      table([t('年','Year'),'bit/in²','nm'],Object.entries(disk).map(([k,[y,v]])=>row([y,fmt(v),fmt(25.4e6/Math.sqrt(v),1)],k,key)))+
      note(t('1956年と1971年は製品、2012年は技術実証の節目。','The 1956 and 1971 drives were products. The 2012 milestone was a technology demonstration.')))
  }
  if(id==='chip-scaling'){
    const [,size,count]=chips[key], series=chipOrder(), values=series.map(([,r])=>r)
    return read('× '+fmt(count/2300,1),t('4004比の素子数。寸法比の二乗は','Count vs 4004. Squared size ratio')+' × '+fmt((10/size)**2,1))+
      pair(slope(t('4004比の素子数（倍率、対数軸）','Count relative to the 4004 (log scale)'),values.map(r=>r[0]),values.map(r=>r[2]/2300),series.findIndex(([k])=>k===key),' ×',true),
        table(['CPU',t('年','Year'),'µm',t('素子数','Count')],series.map(([k,[y,s,n]])=>row([k,y,s,fmt(n)],k,key)))+note(t('線は選んだ6製品を年代順に結んだもの。','The line connects six selected processors in release order.')))
  }
  if(id==='aluminium-energy'){
    const mix=186*(1-n/100)+8.3*n/100, div=key==='energy'?1:3.6, unit=div===1?' MJ':' kWh'
    const items=[[t('新地金','Primary'),186],[t('混合','Blend')+' · '+n+'%',mix],[t('再生地金','Recycled'),8.3]]
    return read(fmt(mix/div,2)+unit,t('新地金1 kgに比べて','Reduction vs 1 kg of primary metal')+' −'+fmt((186-mix)/1.86,1)+'%')+
      pair(bars(t('地金1 kgの一次エネルギー','Primary energy per kg'),items.map(([k,v],i)=>[k,v,fmt(v/div,2)+unit,i===1])),
        table([t('地金','Metal'),'MJ/kg','kWh/kg'],items.map(([k,v])=>row([k,fmt(v,2),fmt(v/3.6,2)])))+
        note(t('1 kWh = 3.6 MJ。kWh表示も燃料などを含む一次エネルギーの換算値。','1 kWh = 3.6 MJ. Both units express primary energy including fuels.')))
  }
  if(id==='steel'){
    const stats=[[2.33,.69,1.43],[2.34,.69,1.47],[2.38,.73,1.47]], names=['BF–BOF','Scrap–EAF','DRI–EAF']
    return read(fmt(n*3.48/1000,3)+' t CO₂',t('水素還元の電力分のみ。溶鋼1 tあたり','Electricity only per tonne of liquid steel')+' · '+n+' g/kWh')+
      pair(bars(t('統計値（t CO₂ / t 粗鋼）','Inventory (t CO₂ / t crude steel)')+' · '+key,stats[key-2023].map((v,i)=>[names[i],v,fmt(v,2)]),2.5),
        table([t('年','Year'),...names],stats.map((r,i)=>row([2023+i,...r.map(x=>fmt(x,2))],String(2023+i),key)))+
        note(t('別計算の水素還元モデル','Separate hydrogen model')+'<br>3,480 kWh × '+n+' g CO₂/kWh = '+fmt(3.48*n,1)+' kg CO₂'))
  }
  if(id==='electrolysis'){
    const [pgm,energy]=pem[key]
    return read(fmt(n*pgm,1)+' kg PGM',t('システムに同じ電力を入れた場合','At the same power input to the system')+' · '+fmt(n*1000/energy)+' kg H₂/h')+
      pair(bars(t('両極の白金族の合計','PGM on both electrodes')+' · '+n+' MW',Object.entries(pem).map(([k,[v]])=>[opts[k],v,fmt(n*v,1)+' kg',k===key])),
        table([t('区分','Basis'),'g/kW','kWh/kg H₂'],Object.entries(pem).map(([k,r])=>row([opts[k],...r],k,key)))+
        note(t('g/kWはスタック、kWh/kgはシステム全体の指標。二つの試算は別々に読む。','The stack loading and system energy use have different boundaries. Read them as separate calculations.')))
  }
  if(id==='scrap'){
    const cu=4*(1-n/100), mass=996+cu, b={clean:0,low:.0002,more:.0005}[key]
    const add=Math.max(0,(cu-.001*mass)/(.001-b))
    const parts=[[t('分離後の地金','Remaining metal'),mass,cu],[t('加える鉄','Added iron'),add,add*b],[t('混合後','Blend'),mass+add,cu+add*b]]
    return read('+'+fmt(add,1)+' kg',t('銅濃度を0.10 mass%以下にする添加量','Addition to reach at most 0.10 mass% Cu'))+
      pair(bars(t('混合前後の金属の質量','Metal mass before and after blending'),parts.map(([k,v],i)=>[k,v,fmt(v,1)+' kg',i===1])),
        table([t('段階','Stage'),'kg','kg Cu','mass% Cu'],parts.map(([k,m,v])=>row([k,fmt(m,1),fmt(v,3),m?fmt(100*v/m,3):'—'])))+
        note(t('当初の銅4 kgの内訳','From an initial 4 kg Cu')+' · '+fmt(4-cu,2)+' kg '+t('を分離','removed')+' / '+fmt(cu,2)+' kg '+t('が残る','left')))
  }
  if(id==='research-map'){
    const {total,summed,top}=countries[key]
    const codes={CN:'CHN',US:'USA',DE:'DEU',JP:'JPN',RU:'RUS',FR:'FRA',GB:'GBR',IN:'IND',KR:'KOR',IT:'ITA',SA:'SAU'}
    const tags=new Intl.DisplayNames([t('ja','en')],{type:'region'})
    const bins=[t('1位','1st'),t('2〜4位','2nd–4th'),t('5〜10位','5th–10th'),t('表示対象外','Outside top ten')]
    const level=Object.fromEntries(top.map(([c],i)=>[codes[c],!i?0:i<4?1:2]))
    const map=`<svg class="research-world" viewBox="0 0 1000 400" role="img" aria-label="${name}">${Object.entries(land).map(([code,d])=>`<path data-geo="${code}" class="band${level[code]??3}" d="${d}"/>`).join('')}</svg>`
    return read(fmt(total)+t('件',' articles'),t('所属国・地域別の件数の合計','Sum across all country groups')+' · '+fmt(summed))+
      pair(map+'<div class="geo-labels">'+bins.map((s,i)=>`<span><i class="band${i}"></i>${s}</span>`).join('')+'</div>'+
        note(t('1本に複数国の所属があれば、複数の国に計上される。地図は上位10か国の順位を示す。','A paper can count towards several countries. The map shows ranks for the ten largest counts.')),
      table([t('所属国・地域','Affiliation'),t('件数','Articles'),t('全体比','% of total')],top.map(([c,v],i)=>row([(i+1)+' · '+tags.of(c),fmt(v),fmt(100*v/total,1)+'%']))))
  }
  if(id==='title-trends'){
    const ys=trends[key],i=n-2015, last=ys.at(-1)
    return read('× '+fmt(last/ys[i],2),n+' → 2025 · '+signed(last-ys[i],0)+t('件',' articles'))+
      pair(slope(name+' · '+t('年別件数','Articles per year'),ys.map((_,i)=>2015+i),ys,i,'')+
        note(t('点は各年の件数。選んだ基準年を強調した。検索語ごとに縦軸の上限が変わる。','Each dot represents one year. The baseline is highlighted. The vertical scale changes with the term.')),
      table([t('年','Year'),...Object.keys(trends)],ys.map((_,j)=>row([2015+j,...Object.values(trends).map(a=>fmt(a[j]))]))))
  }
  if(id==='alloy-space'){
    const a=alloys[key], within=a.distribution.reduce((s,[v,k])=>s+(v<=n?k:0),0)
    const bands=[0,1,5,10,15,20,25]
    const ranges=bands.map((b,i)=>[i?bands[i-1]+' < d ≤ '+b:'d = 0',a.distribution.reduce((s,[v,k])=>s+(v<=b&&(!i||v>bands[i-1])?k:0),0)])
    return read(within+' / '+a.unique+t(' 組成',' compositions'),t('全元素が20 at%から','All elements within')+' ±'+n+t('ポイント以内',' pp of 20 at%'))+
      pair(bars(t('最大のずれ d（ポイント）別の組成数','Compositions by largest deviation d (pp)'),ranges.map(([s,v])=>[s,v,String(v)])),
        table([t('元素系','System'),t('全行','Rows'),t('組成数','Distinct'),t('等原子比の行','Equiatomic rows')],Object.entries(alloys).map(([k,v])=>row([opts[k],v.rows,v.unique,v.equal],k,key)))+
        note(t('同じ組成を1回だけ数える。棒の区間は固定し、上の合計だけを許容差に応じて再集計する。','Count each composition once. The histogram uses fixed intervals. The total above follows your tolerance.')))
  }
  if(id==='lattice'){
    const col={LDA:1,PBE:2,PBEsol:3}[key], rows=Object.entries(lattice), delta=rows.map(([,r])=>r[col]-r[0])
    const avg=arr=>arr.reduce((s,x)=>s+x,0)/arr.length
    let body=text(3,16,t('計算値 − 補正した実験値（Å）','Computed − corrected experiment (Å)'),'start',14)+path('M198 31V222')
    rows.forEach(([label],i)=>{
      const v=delta[i], y=46+32*i, offset=800*v, c=v<0?sea:sun
      body+=text(3,y+4,label,'start')+path(`M198 ${y}h${offset}`,c,3)+dot(198+offset,y,c)
    })
    for(let v of [-.15,-.1,-.05,0,.05,.1,.15])body+=text(198+800*v,242,fmt(v,2),'middle',11)
    return read('MAE '+fmt(avg(delta.map(Math.abs)),3)+' Å',t('符号付き平均誤差','Mean signed error')+' '+signed(avg(delta),3)+' Å')+
      pair(plot(key+' · Δa (Å)',body,254),table([t('結晶','Solid'),t('実験*','Expt.*'),key,'Δa'],rows.map(([k,r],i)=>row([k,fmt(r[0],3),fmt(r[col],3),signed(delta[i],3)])))+
        note(t('* 温度と零点振動の影響を考慮した参照値。すべてÅ単位。','* Reference accounts for temperature and zero-point motion. All values in Å.')))
  }
  if(id==='data-bias'){
    const c=key==='K'?1:2, names=t(['三斜晶','単斜晶','斜方晶','正方晶','三方晶','六方晶','立方晶'],['Triclinic','Monoclinic','Orthorhombic','Tetragonal','Trigonal','Hexagonal','Cubic'])
    const valid=systems.filter(r=>r[0])
    const weighted=valid.reduce((a,r)=>a+r[0]*r[c],0)/1181, equal=valid.reduce((a,r)=>a+r[c],0)/valid.length
    return read(key+' · '+fmt(weighted,2)+' GPa',t('6結晶系に等しい重みを与えると','Equal weight for six systems')+' '+fmt(equal,2)+' GPa')+
      pair(bars(t('結晶系別の収録数','Entries by crystal system'),systems.map(([n],i)=>[names[i],n,fmt(n),i===6])),
        table([t('結晶系','Crystal system'),t('収録数','Count'),key+' (GPa)'],systems.map((r,i)=>row([names[i],r[0],r[c]===null?'—':fmt(r[c],2)])))+
        note(t('表は結晶系ごとの算術平均。「—」は該当データなし。','Arithmetic means within systems. A dash indicates no observations.')))
  }
  throw new Error('Unknown archive figure '+id)
}
