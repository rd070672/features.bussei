// Shapes are explanatory schematics. No artwork or plotted data copied from the papers.
const teal='#116762', amber='#a74a15', ink='#173757'
const rect=(x,y,w,h,fill,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const line=(d,stroke=ink,w=2)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`
const dot=(x,y,r=4,col=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`
const label=(x,y,t,fill=ink,size=13)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="600" text-anchor="middle" fill="${fill}">${t}</text>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const scene=(w,h,alt,body)=>`<svg role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}">${rect(0,0,w,h,'#f1f6f6',7)}${body}</svg>`
const photo=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 ${rect(0,0,60,44,'#bfe6ef')}${dot(45,10,6,'#ffb949')}
 <path d="M0 31L16 15L31 30L42 22L60 34V44H0Z" fill="#428982"/>
 <path d="M0 34Q15 31 31 36T60 32V44H0Z" fill="#296386"/>
 ${line('M6 37h12m23 2h12','#e7f6f7',1.5)}</g>`

function path(c){
 const frames=scene(170,104,c('五枚の短い露光と一枚の長い露光','Five short exposures and a long one'),
  repeat(6,i=>photo(12+i%3*50,12+Math.floor(i/3)*42,.73))+
  line('M10 48H148M10 90H98',teal,3)+line('M111 90h45',amber,3))
 const chip=scene(170,104,c('電極に一時的に蓄えた電荷','Temporary charge on electrodes'),
  repeat(4,i=>line(`M${31+36*i} 15v75`,'#8aa3a7',2))+
  repeat(12,i=>`<g transform="translate(${20+i%4*36} ${19+Math.floor(i/4)*25})">${rect(0,0,23,16,ink)}${[0,3,5,6,8,10].includes(i)?rect(3,3,17,10,'#8ce6cf',1):''}</g>`))
 const file=scene(170,104,c('複数のセルに分けて記録した一枚','One image saved across many cells'),
   repeat(4,i=>rect(20,45+i*10,130,7,i%2?teal:ink))+photo(48,10,1.2))
 const stages=[
  [frames,c('撮影中','Capture'),c('直前のコマ','Buffered frames'),c('上書きできる','Reusable space')],
  [chip,c('画像処理','Processing'),c('DRAMの作業領域','DRAM workspace'),c('合成の途中結果','Intermediate results')],
  [file,c('端末に保存','Local storage'),c('NANDのセル','NAND cells'),c('保存済みの写真','Saved photograph')]
 ]
 return `<div class="mem-path">${stages.map(([drawing,title,a,b],i)=>`<div><b>${title}</b>${drawing}<strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
 <div class="mem-branch">${c('必要に応じて複製　⇢　クラウドでの分類や長期保管','Optional copy ⇢ cloud classification or archiving')}</div>
 <div class="mem-switch"><button type="button" aria-pressed="false" data-power>${c('電源を切る','Switch power off')}</button><span role="status">${c('保存が完了した時点','Just after the file is saved')}</span></div>`
}
function cells(c){
 const electrodes=scene(238,177,c('ビット線からスイッチを通って電極に至る。電極間は誘電体','A switch connects a bitline to a capacitor with an insulating layer'),
  label(62,22,c('ビット線','Bitline'))+line('M15 37H224M60 37v38h44m32 0h43v31',ink,3)+
  line('M104 75l31-21',amber,3)+dot(104,75,4,amber)+dot(136,75,4,amber)+
  label(119,94,c('オフ','Off'),amber,12)+rect(133,105,90,9,teal)+rect(133,115,90,22,'#f4d597')+
  rect(133,138,90,9,ink)+repeat(5,i=>dot(147+15*i,109,2.4,'white'))+
  label(63,118,c('誘電膜','Dielectric'))+label(63,135,'ZrO₂',ink,12)+line('M100 126h38',amber,1.5)+
  label(178,164,'TiN',ink,12))
 const traps=scene(238,177,c('ゲートと半導体の間にある窒化膜の中に電子を捕獲する','Electrons trapped in nitride between the gate and channel'),
  rect(14,13,210,28,ink)+label(119,32,c('ゲート','Gate'),'white')+
  rect(14,43,210,25,'#d1e0e6')+rect(14,70,210,34,'#f4d597')+
  label(55,92,'Si₃N₄')+repeat(5,i=>dot(105+i*23,84+(i%2)*6,5.5,teal)+line(`M${102+i*23} ${84+(i%2)*6}h6`,'white',1.4))+
  rect(14,106,210,22,'#d1e0e6')+label(91,121,c('トンネル絶縁膜','Tunnel insulator'),ink,12)+
  rect(14,130,210,34,teal)+label(93,152,c('半導体','Channel'),'white')+
  line('M174 145V100m-5 6 5-7 5 7',amber,2.8))
 return `<div class="mem-pair"><div><b>DRAM</b>${electrodes}${c('電極を配線から切り離す','Isolate a conducting electrode')}</div>
  <div><b>3D NAND</b>${traps}${c('絶縁膜の中に電子を捕まえる','Trap electrons inside an insulator')}</div></div>`
}
function guide(c){
 const rows=[
 [c('CPUの近く','CPU cache'),'SRAM','Si CMOS',c('帰還回路の電位 → 2本のビット線の電位差','Node voltages in a latch → bitline difference')],
 [c('画像の合成','Image processing'),'DRAM','TiN / ZrO₂',c('電極の電荷 → ビット線の電位変化','Charge on an electrode → bitline voltage change')],
 [c('AIサーバー','AI server'),'HBM',c('積層DRAM・Si貫通電極','Stacked DRAM with through-silicon vias'),c('各セルの電荷 → 電位差。配線で並列に転送','Cell charge → voltage difference, transferred in parallel')],
 [c('端末への保存','Local storage'),'3D NAND','Si₃N₄',c('捕獲電子 → しきい値','Trapped electrons → threshold voltage')],
 [c('機器の履歴','Event logging'),'FeRAM','PZT',c('残留分極 → 反転時に流れる電荷','Remanent polarization → switching charge')],
 [c('高密度化の研究','Density research'),'FeFET / FTJ',c('HfO₂系薄膜','Hafnia films'),c('分極 → しきい値／トンネル電流','Polarization → threshold voltage or tunnel current')],
 [c('不揮発キャッシュの研究','Nonvolatile cache research'),'MRAM','CoFeB / MgO / CoFeB',c('二層の磁化の相対角 → 抵抗','Relative magnetization angle → resistance')],
 [c('メモリ内演算の研究','In-memory computing research'),'ReRAM / PCM','HfOₓ / Ge–Sb–Te',c('導電路／結晶と非晶質の割合 → 抵抗','Conducting path or crystalline fraction → resistance')],
 [c('大量の画像の保管','Image archive'),c('磁気テープ','Magnetic tape'),c('バリウムフェライト','Barium ferrite'),c('粒子の磁化 → ヘッドで検出する磁場','Particle magnetization → field at the read head')],
 [c('長期保存の実験','Archival experiment'),c('光記録','Optical storage'),c('ガラス','Glass'),c('局所的な光学特性 → 透過光の変化','Local optical properties → transmitted light')]
 ]
 return `<table class="mem-table"><thead><tr><th scope="col">${c('用途・素子','Use and device')}</th><th scope="col">${c('材料の例と、記録する量 → 読む量','Example material, stored state → signal')}</th></tr></thead>
 <tbody>${rows.map(([use,device,material,signal])=>`<tr><th scope="row">${use}<b>${device}</b></th><td><b>${material}</b>${signal}</td></tr>`).join('')}</tbody></table>`
}
function transfer(c){
 const range=(id,name,min,max,step,value,unit)=>`<label for="${id}">${name} <output for="${id}">${value} ${unit}</output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">`
 return `<div class="mem-time">${range('payload',c('データ量 D','Payload D'),1,144,1,18,'MB')}
 ${range('bandwidth',c('転送速度 B','Transfer rate B'),.5,4,.5,1,'GB/s')}
 <div class="mem-sum" aria-live="polite"><span>${c('待ち時間','Wait')}<b>2 ms</b></span>＋<span>${c('転送','Transfer')}<b data-moving>18 ms</b></span>＝<span>${c('合計','Total')}<b data-total>20 ms</b></span></div>
 <div class="mem-bars" aria-hidden="true"><span></span><i></i></div></div>`
}
function readout(c){
 const cross=scene(314,172,c('強誘電膜の分極と界面の捕獲電荷が同じチャネルに作用する','Both polarization and trapped charge affect the same channel'),
   rect(12,10,290,29,ink)+label(157,29,c('ゲート電極','Gate electrode'),'white')+
   rect(12,41,290,53,'#b5e3db')+label(84,63,c('強誘電膜','Ferroelectric'))+label(84,81,c('分極の向き','Polarization'),teal,12)+
   repeat(5,i=>line(`M${158+i*29} 52v31m-5-7 5 7 5-7`,teal,3))+
   rect(12,96,290,31,'#f8dba4')+label(84,116,c('界面の捕獲電荷','Trapped charge'))+
   repeat(4,i=>dot(169+i*34,111,8,amber)+line(`M${165+i*34} 111h8`,'white',2))+
   rect(12,129,290,32,ink)+label(157,150,c('電流の通り道','Conducting channel'),'white'))
 return `<div class="mem-read">${cross}<div>${[[c('100回の時点','After 100 pulses'),c('しきい値が移動','Threshold shifts'),c('分極量に変化なし','No detectable polarization change')],[c('その後、10⁷回まで','Up to 10 million pulses'),c('しきい値が移動','Threshold shifts'),c('分極反転も観測','Polarization also switches')]].map(([n,a,b])=>`<div><b>${n}</b><span>${a}</span>${b}</div>`).join('')}</div></div>`
}

export function memoryFigure(id,c,fig){
 switch(id){
 case 'photo-path':return fig(c('一枚の写真が残るまで','What survives a shutdown?'),path(c),
  c('撮影から保存までの役割を分けた模式図。電源の操作は端末への保存が済んだ場合を示す。バッファの場所や、全コマが同時に存在するかは端末による。','Roles in a camera pipeline, assuming a completed local save. Buffer location and the number of frames held at once depend on the implementation.'),'pixel umcp qlc')
 case 'charge-cells':return fig(c('電極の上と、絶縁膜の中','On an electrode or inside a film?'),cells(c),
  c('DRAMは電荷を保つ回路、NANDは書き込み中のセルを平らに展開した断面。矢印は電子が入る向き。膜の厚さと電子の数は模式的に示した。','DRAM shows a circuit holding charge. NAND shows a cell during programming in a flattened cross section. The arrow shows electron motion. Thicknesses and electron counts are schematic.'),'dram cap nitride nand')
 case 'device-map':return fig(c('用途から引く記録材料の一覧','A field guide to memory materials'),guide(c),
  c('代表的な構造を抜粋した。斜線で並べた素子は材料と信号を同じ順に示す。研究例を含み、一台のスマホの部品表ではない。','Selected examples, including research devices. Paired devices, materials and signals appear in corresponding order. The entries do not describe a single phone.'),'sram dram cap hbm nitride ferro mr devices tape glass')
 case 'photo-time':return fig(c('転送が速くなっても残る時間','The time a faster link cannot save'),transfer(c),
  c('試算。帯域は十進のGB/s。橙は固定の2 ms、緑は転送時間で、棒全体がその都度の合計を表す。画像の展開と描画は含まない。','Illustration using decimal GB/s. Each bar shows the fixed 2 ms wait in orange and transfer in green as shares of the total. Decoding and rendering are excluded.'),'pixel',c('操作図　·　データ量と速さを変える','Interactive · change payload and rate'))
 case 'readout':return fig(c('二つの原因がしきい値を変える','Two contributions to one threshold'),readout(c),
  c('素子の断面は模式図。観測結果は積層型FeFETに8 Vのパルスを繰り返した報告の図3(a)による。二つの回数は反転開始の境界を示すものではない。','Schematic section and observations from Fig. 3a of the stacked FeFET study with 8 V pulses. The counts do not locate the onset of switching.'),'fefet wang')
 default:throw Error('Unknown chart '+id)
 }
}
