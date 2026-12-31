// Original schematics and recalculations. Numeric source keys refer to each
// manuscript's .sources.txt, not the order after publication.
const teal='var(--teal)',orange='var(--orange)',ink='currentColor'
const txt=(x,y,value,fill=ink,size=14)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${fill}">${value}</text>`
const rect=(x,y,w,h,fill,op=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" opacity="${op}"/>`
const line=(d,stroke=ink,width=2)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${width}"/>`
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const svg=(alt,h,...layers)=>`<svg role="img" aria-label="${alt}" viewBox="0 0 360 ${h}">${layers.flat(Infinity).join('')}</svg>`
const table=rows=>'<table>'+rows.map((row,i)=>'<tr>'+row.split('|').map((v,j)=>!i?'<th scope="col">'+v+'</th>':!j?'<th scope="row">'+v+'</th>':'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table>'
const bars=(rows,scale)=>'<div class="kBars">'+rows.map(([label,value,display])=>`<div><span>${label}</span><span class="track"><i style="width:${100*value/scale}%"></i></span><strong>${display}</strong></div>`).join('')+'</div>'
const slider=(key,title,min,max,v)=>`<div data-model="${key}"><label class="slider">${title}<input type="range" aria-label="${title}" min="${min}" max="${max}" value="${v}" step="1"><b></b></label><output aria-live="polite"></output></div>`
const list=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const hex=(x,y,r)=>list(6,i=>[x+r*Math.cos(Math.PI*i/3),y+r*Math.sin(Math.PI*i/3)])
function sheet(c){
 const lattice=list(4,i=>list(3,j=>hex(21+39*i,43+45*j+22.5*(i%2),26)))
 return svg(c('左は炭素の六角網、右は積み重なった層を横から見た図','Carbon hexagons above and stacked planes in side view'),205,
 txt(81,16,c('真上から','Top view')),txt(275,16,c('真横から','Side view')),
 '<g transform="translate(11 6) scale(.92)">',
 lattice.map(v=>line('M'+v.map(a=>a.join(' ')).join('L')+'Z',teal,2.6)+v.map(([x,y])=>dot(x,y,3.6,teal)).join('')),'</g>',
 list(3,i=>list(5,j=>line('M'+(210+29*j)+' '+(48+40*i)+'v4m0 8v4m0 8v4',orange,1.7))),
 list(4,i=>[line('M198 '+(42+40*i)+'h151',teal,3),list(6,j=>dot(202+27*j+8*(i%2),42+40*i,4.6,teal))]),
 txt(82,197,c('面内の結合','In-plane bonds'),teal,13),txt(275,197,c('層間の相互作用','Between layers'),orange,13))
}

export function phoneFigures(c){
 const strength=svg(c('三点曲げ。未処理、1、2、3時間の順に138、668、646、624 MPa','Flexural strengths for untreated, one, two and three hours are 138, 668, 646 and 624 MPa'),211,
   txt(28,15,'MPa',ink,12),
   [0,200,400,600,800].map(v=>[line('M40 '+(179-v*.181)+'H354','var(--edge)',1),txt(19,183-v*.181,v,ink,11)]),
   [[138,14.64],[668.3,88.43],[645.5,82.37],[623.9,80.49]].map(([v,e],i)=>{
    const x=79+i*78,y=179-v*.181,h=e*.181
    return [rect(x-23,y,46,v*.181,i?teal:orange,.78),line('M'+x+' '+(y-h)+'v'+(2*h)+'m-6 0h12M'+(x-6)+' '+(y-h)+'h12',ink,1.6),
     txt(x,y-h-5,v,ink,13),txt(x,201,i?i+c('時間',' h'):c('未処理','None'),ink,13)]
   }))
 const exchange=svg(c('表面でナトリウムが出て、カリウムがガラスに入る','Sodium leaves as potassium enters the glass'),178,
   rect(6,6,348,60,teal,.11),rect(6,70,348,101,ink,.055),
   txt(67,30,c('溶けた塩','Molten salt')),txt(67,99,c('ガラス','Glass')),
   [1,2,3].map(i=>[dot(89+i*70,29,14,orange),txt(89+i*70,34,'K⁺','var(--bg)',13),
    line('M'+(89+i*70)+' 48v35m-5 -6l5 6 5 -6',orange),line('M'+(120+i*70)+' 84V45m-5 6l5 -6 5 6',teal),
    dot(120+i*70,101,12,teal),txt(120+i*70,105,'Na⁺','var(--bg)',10)]),
   list(10,i=>dot(29+33*i,143,i%3?8:12,i%3?teal:orange)))
 const balance=svg(c('表と裏の圧縮力を内部の引張力が支える','Tension in the core balances both compressed skins'),204,
   rect(72,14,216,34,teal,.22),rect(72,49,216,104,orange,.17),rect(72,154,216,34,teal,.22),
   [31,171].map(y=>line('M13 '+y+'h49m-8 -6l8 6 -8 6M347 '+y+'h-49m8 -6l-8 6 8 6',teal,3)),
   [78,125].map(y=>line('M62 '+y+'H13m8 -6l-8 6 8 6M298 '+y+'h49m-8 -6l8 6 -8 6',orange,3)),
   txt(180,36,c('圧縮　C × d','Compression  C × d'),teal),txt(180,106,c('引張り　T × (h − 2d)','Tension  T × (h − 2d)'),orange),txt(180,176,c('圧縮　C × d','Compression  C × d'),teal))
 const field=svg(c('指が電場の一部を遮り、受信側との結合が弱まる','A finger intercepts part of the field and weakens coupling'),181,
   [0,182].map(x=>[rect(x+2,81,174,44,teal,.12),rect(x+13,125,58,10,orange),rect(x+106,125,58,10,teal),
    txt(x+42,156,c('送信','Tx'),orange),txt(x+135,156,c('受信','Rx'),teal),
    txt(x+89,22,x?c('指を置いたとき','Touch'):c('触れる前','No touch')),
    line('M'+(x+61)+' 124q27 -70 54 0',ink,1.8)]),
   [38,62].map((a,i)=>line('M'+a+' 124 Q90 '+(-32+64*i)+' '+(180-a)+' 124',teal)),
   rect(234,34,73,46,orange,.3),line('M217 124Q215 72 252 77 M231 124Q235 91 268 78 M291 78Q314 87 323 124',orange),
   txt(270,61,c('指先','Finger')),txt(181,178,c('薄緑の帯はガラス','Shaded bands show glass'),ink,12))
 const matrix=svg(c('同じ行と列に反応する二つの組み合わせ。交点ごとに測れば区別できる','Two touch patterns share row and column totals. Crosspoint readings separate them.'),195,
  [0,184].map((x,s)=>[txt(x+88,19,s?'B':'A'),list(6,i=>[rect(x+16+24*i,30,20,140,[2,5].includes(i)?orange:ink,.09),rect(x+16,30+24*i,140,20,[1,4].includes(i)?teal:ink,.11)]),
   [1,4].map((j,i)=>[txt(x+7,45+24*j,j+1,teal,12),dot(x+26+24*(s===i?2:5),40+24*j,9,teal)]),
   [2,5].map(i=>txt(x+26+24*i,185,i+1,orange,12))]))
 return {
  strength:[c('ガラスを塩の浴に浸した時間と曲げ強度','Time in the salt bath and bending strength'),strength,c('厚さ0.7 mm、420 ℃、三点曲げ。棒は平均値、誤差棒は原報の±値（順に14.64、88.43、82.37、80.49 MPa）。別々の試料群を比較した。表5から作図。[1]','0.7 mm glass, 420 °C, three-point bending. Means and reported ± values (14.64, 88.43, 82.37 and 80.49 MPa). Separate batches. Table 5.[1]')],
  exchange:[c('表面で入れ替わる二種類のイオン','Ion exchange at the surface'),exchange,c('イオンの移動を示す模式図。網目を作る原子は省略した。丸の大きさは実際の半径比を表さない。[3]','Schematic. Network atoms omitted. Circles are not to scale.[3]')],
  balance:[c('外から力を加えない板の断面','Cross section of a plate under no external load'),balance,c('各層が単位幅当たりに支える力。色の帯は平均応力で近似した領域。実際の応力は深さとともに変化する。[3][5]','Forces per unit width, calculated using mean stresses. Actual stress varies with depth.[3][5]')],
  depth:[c('質量と光から見積もった深さ','Depth estimated from mass gain and optics'),table([c('系列|質量法<br>μm|光学法<br>μm|表面圧縮<br>MPa','Series|Mass<br>μm|Optical<br>μm|Surface<br>MPa'),'2|37|40–42|733','3|34–35|38–40|773']),c('建材一体型太陽電池用試料。概数。幅は原報の記述による。表面の値と層内平均のCは異なる。4.1節。[6]','Photovoltaic cover samples. Approximate values and ranges as reported in §4.1. Surface compression differs from the layer mean C.[6]')],
  crack:[c('き裂が急速に進み始める外部応力','Applied stress for rapid crack growth'),slider('glass',c('傷の深さ','Crack depth'),1,30,5),c('一様な圧縮300 MPaを仮定し、圧縮がない場合と比較。両方の棒の上限は700 MPa。圧縮層よりも十分浅い傷に限った試算。[2][4]','Assume uniform compression of 300 MPa for shallow flaws. Both bars use the same 0–700 MPa scale. Illustrative calculation.[2][4]')],
  field:[c('電極の縁から回り込む電場','Fringing fields above the electrodes'),field,c('断面の模式図。線は電場の経路の例。線の本数は電荷の量を表さない。[2]','Cross section. Lines show possible field paths, with no quantitative scale.[2]')],
  data:[c('櫛の歯の幅と、触れる前後の容量','Tooth width and capacitance before and during touch'),table([c('幅 mm|接触前|接触中|差','Width mm|Before|During|Drop'),'1.4|28.60|28.10|0.50','2.0|17.70|17.20|0.50','2.4|16.70|16.00|0.70','3.0|12.00|11.40|0.60']),c('容量はpF。1 MHz、1 V。原報の参加者3人のうち参加者1。接触中の標準偏差は上から0.034、0.053、0.048、0.023 pF。表7から差を計算。[3]','Capacitance in pF at 1 MHz, 1 V. Participant 1 of 3. Touch standard deviations from top to bottom were 0.034, 0.053, 0.048 and 0.023 pF. Differences from Table 7.[3]')],
  rain:[c('水滴を除くほど、指も見逃すか','What does a stricter threshold miss?'),
    table([c('しきい値|水滴の<br>誤検出率|指の<br>見逃し率','Threshold|False<br>touches|Missed<br>taps'),'30|12%|3%','50|2%|15%']),
    c('仮想例。水滴100回のうち指と判定した割合と、指100回のうち検出できなかった割合。信号の形は文献を参照。数値は本稿の仮定。[11]','Illustrative counts. False touches per 100 drops and missed taps per 100 finger contacts. See the study for signal shapes. Counts are hypothetical.[11]')],
  matrix:[c('行と列は同じでも、交点が違う','Same rows and columns, different pairs'),matrix,c('点は指の位置。行2・5、列3・6が反応する二つの例を模式的に示した。[1][4]','Dots mark touches. In both examples rows 2 and 5 and columns 3 and 6 respond.[1][4]')],
  centre:[c('三つの電極から指の位置を推定する','A position estimate from three electrodes'),slider('centre',c('右の重み','Right weight'),0,12,3),c('0、5、10 mmの電極で、左の重みを1、中央を6に固定した計算例。棒の範囲は0〜10 mm。下段は左端の信号を無視した場合。[4]','Electrodes at 0, 5 and 10 mm. Left and centre weights fixed at 1 and 6. Both scales span 0–10 mm. Bottom row drops the left signal.[4]')],
  noise:[c('符号を変えて読み出したときの信号対雑音比','Signal-to-noise ratio by drive code'),bars([6,8,20,36].map((x,i)=>['CDMA-'+x,[39.1,52.8,55.2,58.6][i],[39.1,52.8,55.2,58.6][i]+' dB']),60),c('直径7 mmの銅柱、各1000回の測定。符号分割方式の4条件を0〜60 dBで表示。測定値の誤差は比較表に記載なし。図17と比較表。[9]','7 mm copper probe, 1000 readings per case. Four code-division modes on a 0–60 dB scale. Fig. 17 and comparison table, no uncertainty given in the table.[9]')],
  spec:[c('人造グラファイトシートの厚さと熱伝導率','Thermal conductivity by sheet thickness'),table([c('品番|厚さ μm|面内|厚さ方向','Grade|μm|In plane|Through'),'DSN5017|17|1600–1800|10–15','DSN5025|25|1500–1700|10–15','DSN5040|40|1200–1400|10–15','DSN5070|70|1100–1300|10–20']),c('熱伝導率はW/(m·K)。標準品4種の仕様範囲。統計的な誤差幅ではない。2024年10月版。[1]','W/(m·K). Specification ranges for four standard grades, October 2024. Ranges are not statistical errors.[1]')],
  lattice:[c('一枚の網目と、重なった層','One network and a stack of layers'),sheet(c),c('黒鉛の模式図。左と右で縮尺は異なる。破線は層間相互作用を示す。[2][4]','Schematic views at different scales. Dashed lines mark interlayer interactions.[2][4]')],
  twist:[c('結晶の向きをそろえた黒鉛の面内熱伝導率','In-plane conductivity of oriented graphite'),bars([2010,1920,1825].map((x,i)=>['G'+(i+1),x,x]),2200),c('室温、0〜2200 W/(m·K)。同一研究のプレプリント第1版、図1と本文。3試料の差は測定の不確かさの範囲内とされる。G1の厚さ方向は13.4 W/(m·K)。[4][9]','Room temperature, 0–2200 W/(m·K). Preprint v1, Fig. 1 and text. The authors place the differences within uncertainty. G1 through-plane value was 13.4 W/(m·K).[4][9]')],
  flow:[c('同じシートを横切る二つの経路','Two paths across the same sheet'),slider('flow',c('厚さ','Thickness'),10,70,25),c('10 mm角。熱伝導率は面内1600、厚さ方向12 W/(m·K)に固定した試算。上限は面内62.5、厚さ方向0.06 K/W。上下の目盛りは異なる。[1]','10 mm square. Conductivities held at 1600 and 12 W/(m·K). The two scales end at 62.5 and 0.06 K/W, respectively.[1]')],
  flash:[c('同じ薄膜に8回の熱パルスを加えた結果','Eight pulses on the same thin film'),table([c('測定回|面内の熱拡散率（mm²/s）','Pulses|In-plane diffusivity (mm²/s)'),'1–4|893.5　898.9　896.2　891.1','5–8|889.7　885.3　888.1　892.4',c('平均 ± s|891.9 ± 4.4','Mean ± s|891.9 ± 4.4')]),c('25 ℃、厚さ25 μm。原表のcm²/sに100を掛けた。sは丸める前の8点から求めた標本標準偏差。同じ試料の繰り返しで、製品間のばらつきは含まない。[7]','25 °C, 25 μm. Multiply cm²/s by 100. The sample standard deviation s uses all eight unrounded readings. Repeats on one specimen do not measure product variation.[7]')]
 }
}
