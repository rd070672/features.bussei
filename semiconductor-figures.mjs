// Original, schematic sections. Dimensions and calculated examples are identified in each caption.
export function chipFigure(id,c,fig){
  const ink='currentColor',sea='var(--sea)',copper='var(--amber)',paper='var(--paper)'
  const label=(x,y,t,size=14,color=ink,align='middle')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${align}">${t}</text>`
  const box=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`
  const line=(d,stroke=ink,w=1.4)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`
  const dim=(x,y,u,t)=>line(`M${x} ${y-6}v12m0-6H${u}m0-6v12`)+label((x+u)/2,y-8,t)
  const diagram=(name,h,body,caption,keys)=>fig(name,`<svg class="chip-diagram" role="img" aria-label="${name}" viewBox="0 0 340 ${h}">${body}</svg>`,caption,keys)
  if(id==='chip-stack'){
    const pad='#d59345',si='#70cde1'
    return diagram(c('一つの部品に三つのダイ','One package, three dies'),254,
      label(170,17,c('上から見た配置の例','One possible layout, from above'))+
      box(20,30,300,103,'#26516a',ink,6)+
      [33,132,223].map((x,i)=>box(x,43,i===0?86:78,76,i?si:'#f0b66c',paper,3)+
        label(x+(i?39:43),74,i?'CPU':c('入出力','I/O'),16,'#0d2940')+
        label(x+(i?39:43),98,i?'4 nm':'6 nm',15,'#0d2940')).join('')+
      line('M13 81H27M313 81H327',copper,2)+
      label(170,157,c('横から見た接続','Connections in cross section'))+
      box(22,205,296,18,'#26516a')+
      [33,132,223].map((x,i)=>box(x,169,i?78:86,20,i?si:'#f0b66c')+
        [9,29,49,69].map(a=>box(x+a-4,189,8,16,pad)).join('')).join('')+
      line('M102 196V213H141V196M201 196V213H232V196','#f9c578',3)+
      label(170,245,c('パッケージ基板を経由する信号','Signals travel through the substrate')),
      c('色は製造世代の違い。AMDの仕様に基づく模式図で、ダイの位置、形、配線は実物を再現したものではない。','Colours distinguish process nodes. The diagram uses AMD’s specifications, not the actual floorplan, die shapes or wiring.'),'amd')
  }
  if(id==='chip-cuts'){
    const silicon='#65c8df',metal='#e4a04f',oxide='#b2a8d7'
    return diagram(c('ゲート長とシート幅を測る向き','Gate length and sheet width'),321,
      label(170,16,c('電子の進む方向に沿った断面','Along the electron path'))+
      dim(117,52,223,c('ゲート長 12 nm','Gate length 12 nm'))+
      box(117,61,106,85,metal)+
      [78,104,130].map(y=>box(96,y-9,148,18,oxide)+box(96,y-5,148,10,silicon)).join('')+
      box(14,61,86,85,silicon)+box(240,61,86,85,silicon)+
      label(57,91,c('ソース','Source'),14,'#102039')+label(283,91,c('ドレイン','Drain'),14,'#102039')+
      line('M40 104H300m-10-5 10 5-10 5','#12334c',2)+
      label(170,171,c('流れを横切る断面','Across the channel'))+
      dim(96,204,244,c('シート幅 15〜70 nm','Sheet width 15–70 nm'))+
      box(74,213,192,83,metal,'none',6)+
      [230,255,280].map(y=>box(90,y-10,160,20,oxide,'none',6)+box(96,y-5,148,10,silicon,'none',3)).join('')+
      box(34,306,14,12,silicon)+label(55,317,c('シリコン','Silicon'),13,ink,'start')+
      box(139,306,14,12,metal)+label(160,317,c('ゲート','Gate'),13,ink,'start')+
      box(235,306,14,12,oxide,ink)+label(256,317,c('絶縁膜','Insulator'),13,ink,'start'),
      c('上段の矢印は電子の進む向き。下段はゲート中央で切った図。数値はIBMの試作例で、縦横の縮尺と膜厚は模式的に示した。','The arrow follows electrons. The lower section cuts across the middle of the gate. Values are from IBM prototypes; dimensions and film thicknesses are not to scale.'),'ibm patent')
  }
  if(id==='chip-pitch'){
    const wires=(x,w)=>[0,1,2].map(i=>box(x+54*i-w/2,59,w,72,'#7896b1')+line('M'+(x+i*54)+' 51V140',ink,1)).join('')
    return diagram(c('同じピッチでも線幅は違う','Same pitch, different widths'),253,
      label(83,18,c('幅 9、隙間 9','9 wide, gap 9'))+label(256,18,c('幅 8、隙間 10','8 wide, gap 10'))+
      dim(29,48,83,'18 nm')+dim(202,48,256,'18 nm')+wires(29,27)+wires(202,24)+
      label(170,160,c('電気で調べる二つの不良','Two faults revealed by electrical tests'))+
      line('M15 184H145V199H90M72 199H15V214H145',sea,6)+
      line('M193 184H325M193 214H325',sea,6)+line('M260 184V214',copper,7)+
      line('M76 193l10 12m0-12-10 12',copper,2)+
      label(80,244,c('断線','Open circuit'))+label(258,244,c('短絡','Short circuit')),
      c('上は平行線を真上から見た計算例。寸法はnmで、縦の細線は中心線。下は導通と絶縁を調べる理由を示す模式図。','Top: hypothetical plan views in nm. Fine lines mark the centres. Bottom: why continuity and isolation require separate tests.'),'ru')
  }
  if(id==='chip-density'){
    const area=(x,a,t,v)=>box(x,36,96,96,'none',ink)+box(x,132-a,a,a,'#57b9cf')+label(x+48,19,t,13)+label(x+48,156,v,15)
    return diagram(c('同じ回路が占める面積','Area for the same circuit'),171,
      area(7,96,c('基準','Baseline'),'100 mm²')+
      area(122,64,c('各辺を2/3に','Edges × 2/3'),'44.4 mm²')+
      area(237,96/Math.sqrt(1.15),c('密度1.15倍','Density × 1.15'),'87.0 mm²'),
      c('枠は100 mm²。中央は世代名の比を長さに適用した仮定、右は発表された密度比を用いた試算。製品の実測面積ではない。','Each frame is 100 mm². The centre assumes linear scaling by the node names. The right uses the reported density ratio. Neither is a measured product area.'),'yeap ppa')
  }
  if(id==='chip-trade'){
    const bar=(y,a,b,txt)=>box(23,y,2.4*a,17,'#5fbacb')+box(23+2.4*a,y,2.4*(b-a),17,'#d98a41')+label(23+2.4*b,y+14,txt,14,ink,'start')
    return diagram(c('電力をそろえるか、速度をそろえるか','Holding power or speed constant'),214,
      label(170,18,c('同じ電力での速度','Speed at equal power'))+bar(32,110,115,'')+
      label(299,68,'110–115')+label(170,100,c('同じ速度での電力','Power at equal speed'))+
      bar(113,70,75,'')+label(199,150,'70–75')+
      line('M263 26V164',ink,1.5)+line('M23 164H311')+
      [0,50,100].map(n=>line('M'+(23+2.4*n)+' 164v6')+label(23+2.4*n,187,n)).join('')+
      label(170,210,c('N3Eを100としたN2の値','N2 relative to N3E = 100')),
      c('橙色はTSMCの公表範囲。上段と下段で固定した条件が違う。二つの値から一つの動作点は求められない。','Orange marks TSMC’s reported ranges. The rows hold different variables fixed and do not define a single operating point.'),'ppa')
  }
  if(id==='chip-hot'){
    const tube=(x,closed)=>`<g transform="translate(${x} 0)">`+
      label(79,18,closed?c('強く負にする','More negative'):c('少し負にする','Slightly negative'),13)+
      box(8,32,142,163,'none',ink,27)+box(27,50,104,9,'#8295a9')+
      [29,54,79,104,129].map(a=>box(a-4,111,8,7,sea)).join('')+
      line('M34 209V168H43M115 168H124V209',copper,3)+
      line('M43 168l12-13 12 13 12-13 12 13 12-13 12 13',copper,3)+
      [41,66,91,116].map((a,j)=>closed&&j!==2?
        line('M'+a+' 146q-12-35 9-4m-8-3 8 3 1-8',sea,1.8):
        line('M'+a+' 146V71m-5 8 5-8 5 8',sea,1.8)).join('')+
      label(79,45,'+',14)+label(closed?53:79,103,closed?'− −':'−',15)+
      label(79,228,c('加熱は続く','Heater on'),14,copper)+'</g>'
    return diagram(c('網の目を変えずに電子を止める','A grid controls the electron flow'),240,
      tube(4,false)+tube(178,true),
      c('三極管の模式図。下の陰極から上の陽極へ向かう電子を矢印で表した。中央の格子をより負にすると、押し戻される電子が増える。矢印の数は定量値ではない。','Triode schematic. Arrows represent electrons leaving the hot cathode for the anode above. A more negative grid turns more electrons back. Arrow counts are illustrative.'),'tube')
  }
  if(id==='chip-points'){
    const gold='#dba553'
    return diagram(c('近接する二つの接点と共通のベース','Two point contacts and a common base'),240,
      label(82,17,c('エミッター（＋）','Emitter (+)'))+label(255,17,c('コレクター（−）','Collector (−)'))+
      line('M82 29V53H129V75M255 29V53H211V75',ink,2)+
      box(20,98,300,89,'#284d68')+box(20,187,300,12,'#899eb3')+
      '<path d="M115 70h28l-14 28zM197 70h28l-14 28z" fill="'+gold+'"/>'+
      dim(129,70,211,'')+
      line('M129 102Q166 166 211 104m-12 5 12-5-1 13','#ffce84',2.3)+
      [[137,114],[165,133],[192,124]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#ffce84"/>'+label(x,y+5,'+',14,'#193952')).join('')+
      label(170,172,c('n型ゲルマニウム','n-type germanium'),14,'white')+line('M170 199v12')+label(170,229,c('ベース（基準電位）','Base (reference potential)')),
      c('正孔の移動を橙の矢印で示す。1948年の論文で接点間隔は50〜250 µm。正孔が進む深さや個々の軌道を測ったものではない。','Orange shows hole transport. Contact spacing in the 1948 paper was 50–250 µm. The arc does not specify depth or trace an individual hole.'),'pr lecture pat')
  }
  if(id==='chip-probe'){
    return diagram(c('電流を流す針と電位を測る針','Inject current here, measure potential there'),262,
      label(66,18,c('電流 I','Current I'))+label(229,18,c('電位の測定位置','Probe positions'))+
      box(15,91,310,115,'#224d69')+
      [66,156,246].map((x,j)=>line('M'+x+' 30V86m-6-13 6 13 6-13',j?sea:copper,2.6)).join('')+
      [30,62,94].map(r=>'<path d="M'+(66-r*.5)+' '+(91+.866*r)+'A'+r+' '+r+' 0 0 0 '+(66+r)+' 91" fill="none" stroke="#aacdde" stroke-dasharray="4 4" />').join('')+
      [0,24,48,73].map(a=>'<g transform="rotate(-'+a+' 66 91)">'+line('M66 91V192m-5-8 5 8 5-8','#ffd08a',1.8)+'</g>').join('')+
      line('M156 100V210M246 100V210','#9bd6e6',1)+
      dim(66,224,156,'r')+dim(66,251,246,'2r')+
      label(286,161,c('結晶','Crystal'),14,'white'),
      c('原論文の探針測定をもとにした断面図。橙は電流の広がり。探針をrから2rへ動かすと、一様な半無限体の点電流源なら電位は半分になる。','Cross section of a probe experiment. Orange shows current spreading. For a point source in a uniform half-space, moving the probe from r to 2r halves the potential.'),'contact')
  }
  if(id==='chip-junction'){
    const cell=(x,w,txt,fill)=>box(x,58,w,100,fill)+label(x+w/2,80,txt,16,'#102038')
    return diagram(c('電子が薄いベースを横切る','Electrons cross a thin base'),223,
      label(64,23,c('エミッター','Emitter'))+label(170,23,c('ベース','Base'))+label(276,23,c('コレクター','Collector'))+
      line('M64 32v26M170 32v26M276 32v26',ink,2)+
      cell(9,128,'n','#81c6da')+cell(137,66,'p','#f4c782')+cell(203,128,'n','#81c6da')+
      line('M65 108H286m-9-5 9 5-9 5M65 140H170','#193a55',2)+
      [76,117,153,193,244].map(x=>'<circle cx="'+x+'" cy="108" r="8" fill="#193a55"/>'+label(x,112,'−',13,'white')).join('')+
      line('M164 134l12 12m0-12-12 12','#833314',2.6)+
      label(170,184,c('×　ベース内での再結合','×  Recombination in the base'))+
      label(170,211,c('中央の層が薄いほど移動距離が短い','A thinner base shortens the path'),13),
      c('n-p-n接合型の断面。矢印は電子の移動。上はコレクターまで届く例、下は途中で正孔と再結合する例。ベースの厚さは誇張した。','An n-p-n device with an enlarged base. The upper arrow shows electrons reaching the collector; the lower one ends at a recombination event.'),'growth lecture')
  }
  if(id==='chip-surface'){
    const carrier=(x,y,s,ion=false)=> (ion?box(x-6,y-6,12,12,'none','#c9dfef'):'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+(s==='+'?'#ffce83':'#81e7fa')+'"/>')+label(x,y+4,s,13,ion?'#d9f1fa':'#13334c')
    const panel=(x,k,title)=>`<g transform="translate(${x} 0)">`+label(53,16,title,13)+
      box(2,29,102,23,'#95a9b9')+box(2,52,102,13,'#baa6d1')+box(2,65,102,91,'#204b66')+
      label(53,46,k===0?'− − −':k===1?'+ + +':'+ + + + + +',14,'#0b2841')+
      [15,45,75].map(a=>carrier(a,104,'−',true)+carrier(a,140,'−',true)+carrier(a+8,123,'+')+
        (k===1?'':carrier(a,77,k===0?'+':'−'))+(k===0?carrier(a+15,88,'+'):'')).join('')+'</g>'
    return diagram(c('表面で動ける電荷が入れ替わる','Which charges can move at the surface?'),239,
      panel(2,0,c('蓄積','Accumulation'))+panel(117,1,c('空乏','Depletion'))+panel(232,2,c('反転','Inversion'))+
      line('M14 171H324m-7-5 7 5-7 5')+label(170,191,c('ゲート電圧を上げる','Increasing gate voltage'))+
      box(4,202,332,33,'#204b66','none',5)+carrier(20,218,'+')+label(33,223,c('正孔','Hole'),13,'white','start')+
      carrier(110,218,'−')+label(123,223,c('電子','Electron'),13,'white','start')+
      carrier(216,218,'−',true)+label(230,223,c('固定イオン','Fixed ion'),13,'white','start'),
      c('灰色のゲートと紫の酸化膜の下がp型シリコン。丸は動ける電荷、四角は動けない負のイオン。表面付近だけを模式的に示し、記号の数は密度を表さない。','The p-type silicon lies below the grey gate and purple oxide. Circles denote mobile carriers and squares fixed ions. Symbols indicate the type of charge, not its density.'),'bias cap')
  }
  if(id==='chip-bridge'){
    const section=(y,on)=>`<g transform="translate(0 ${y})">`+
      box(12,48,316,80,'#264764')+box(12,48,78,49,'#81cee4')+box(250,48,78,49,'#81cee4')+
      box(90,36,160,12,'#baabda')+box(90,13,160,23,'#abbcc8')+
      label(170,29,on?c('ゲート　＋＋＋','Gate  + + +'):c('ゲート　0 V','Gate  0 V'),14,'#122a43')+
      label(51,32,c('ソース','Source'))+label(289,32,c('ドレイン','Drain'))+
      label(51,82,'n⁺',14,'#0f3245')+label(289,82,'n⁺',14,'#0f3245')+label(170,119,c('p型シリコン','p-type silicon'),14,'white')+
      (on?box(90,48,160,17,'#81cee4')+line('M47 56H291m-9-5 9 5-9 5','#0e3449',2.4)+
        label(170,88,c('電子の移動 →','Electron flow →'),14,'#b4ebff'):
        label(170,78,c('反転層なし','No inversion layer'),14,'white'))+'</g>'
    return diagram(c('電子はソースから供給される','The source supplies electrons'),274,section(0,false)+section(142,true),
      c('正の小さなドレイン電圧を固定し、ゲート電圧を上げた平面型の例。下段の水色の反転層がソースとドレインをつなぐ。電流の向きは矢印と逆。','A planar device at a small positive drain bias. Raising the gate voltage forms the blue layer between the contacts. Conventional current runs opposite to the arrow.'),'channel')
  }
  if(id==='chip-spec'){
    const row=(y,k,s,t)=>label(8,y,k,13,ink,'start')+label(183,y,s,14)+label(284,y,t,14)+line('M6 '+(y+12)+'H334',sea,.7)
    return diagram(c('同じ製品を二つの条件で測る','Two tests on the same device type'),199,
      row(24,'2N7002BK',c('しきい値','Threshold'),c('オン抵抗','On-resistance'))+
      row(61,c('設定電流','Drain current'),'250 µA','50 mA')+
      row(98,c('ゲート電圧','Gate bias'),c('測定する','Measured'),c('5 Vに固定','Fixed at 5 V'))+
      row(135,c('代表値','Typical'),'1.6 V','1.3 Ω')+
      row(172,c('最大値','Maximum'),'2.1 V','2.0 Ω'),
      c('接合温度25 ℃。左の試験ではゲートとドレインを同電位にし、右は300 µs以下、デューティ比1％以下のパルスを使う。Nexperiaの表7から抜粋し再構成。','Junction at 25 °C. The threshold test ties gate to drain. The resistance test uses pulses up to 300 µs at a duty factor up to 1%. Selected values from Nexperia Table 7.'),'spec')
  }
  if(id==='chip-cmos'){
    const inv=(x,high)=>`<g transform="translate(${x} 0)">`+
      label(79,16,high?c('入力が高い','High input'):c('入力が低い','Low input'))+
      label(79,47,c('電源','Supply'))+line('M59 55H99M79 55V79M79 109V159M79 189V217M58 217H100M65 223H93M72 229H86')+
      line('M10 134H34V94H53M34 134V174H53M79 134H151')+
      [false,true].map((n,k)=>{
        const y=79+80*k,closed=n===high
        return line('M53 '+(y+6)+'v18',ink,2)+line('M79 '+y+'l'+(closed?'0 30':'19 23'),closed?sea:copper,4)+
          label(113,y+21,n?'n':'p',16)+[y,y+30].map(t=>'<circle cx="79" cy="'+t+'" r="3" fill="currentColor"/>').join('')
      }).join('')+
      label(126,126,high?c('低','Low'):c('高','High'),13,sea)+label(79,251,c('接地','Ground'))+'</g>'
    return diagram(c('上か下の一方がつながる','One path closes as the other opens'),263,
      inv(3,false)+inv(175,true),
      c('CMOSインバーターのスイッチ模型。左から信号を入れ、右に出力する。青い縦線は導通、橙の斜線は遮断。切り替えの途中は省いた。','Switch model of a CMOS inverter. The input is on the left, the output on the right. A vertical blue contact conducts; a sloping orange contact is open. Transients are omitted.'),'cmos')
  }
  if(id==='chip-gap'){
    const band=(x,gap,name,val)=>{
      const t=174-gap
      return label(x+68,17,name,16)+box(x,t-31,136,31,'#75c5de')+
        box(x,174,136,34,'#edbb77')+label(x+94,t-12,c('伝導帯','Conduction'),13,'#112d46')+
        label(x+94,196,c('価電子帯','Valence'),13,'#112d46')+
        line('M'+(x+28)+' 173V'+(t+3)+'m-5 7 5-7 5 7',sea,2.5)+
        label(x+88,178-gap/2,val,14)+
        '<circle cx="'+(x+28)+'" cy="'+(t-16)+'" r="10" fill="#112d46"/>'+
        label(x+28,t-11,'−',15,'white')+
        '<circle cx="'+(x+28)+'" cy="191" r="10" stroke="#112d46" fill="none"/>'+label(x+28,196,'+',15,'#112d46')
    }
    return diagram(c('伝導帯までのエネルギー差','The energy needed to reach the conduction band'),243,
      band(26,112,'Si','1.12 eV')+band(194,66.1,'Ge','0.661 eV')+
      line('M10 209V28m-5 7 5-7 5 7')+label(170,233,c('電子（−）と正孔（＋）　300 K','Electron (−) and hole (+) at 300 K')),
      c('上ほど電子のエネルギーが高い。価電子帯の上端をそろえて禁制帯の幅だけを比較した。二つの材料を接合したときの準位配置ではない。','Electron energy rises upwards. Valence band tops are aligned solely to compare gaps, not to show a Si–Ge junction.'),'si ge')
  }
  if(id==='chip-heatge'){
    const ni=t=>Math.sqrt(3.10e32*t**3*Math.exp(-.785/(8.617333262e-5*t)))
    const x=t=>49+2.6*(t-300),y=t=>200-76*(Math.log10(ni(t))-13)
    const curve=Array.from({length:101},(_,j)=>(j?'L':'M')+x(300+j)+' '+y(300+j)).join('')
    return diagram(c('温度とゲルマニウムの真性キャリア密度','Intrinsic carrier concentration in germanium'),262,
      label(50,18,c('電子密度（cm⁻³）','Electron density (cm⁻³)'),14,ink,'start')+
      ['10¹³','10¹⁴','10¹⁵'].map((a,j)=>label(24,205-j*76,a,13)+line('M49 '+(200-j*76)+'H311',ink,.5)).join('')+
      line('M49 30V200H311')+line(curve,sea,3)+
      [300,350,400].map(t=>label(x(t),221,t)+'<circle cx="'+x(t)+'" cy="'+y(t)+'" r="4" fill="'+copper+'"/>').join('')+
      label(111,183,'2.3 × 10¹³',13)+label(149,76,'2.6 × 10¹⁴',13)+label(180,250,c('絶対温度（K）','Temperature (K)')),
      c('縦軸は対数目盛り。線と丸はモリンとマイタの経験式から計算した値で、丸は原論文の実測点ではない。','Logarithmic vertical scale. The curve and markers are calculated from the Morin–Maita fit. The markers are not experimental data.'),'morin')
  }
  if(id==='chip-planar'){
    const pane=(y,title,keep)=>`<g transform="translate(0 ${y})">`+
      label(170,15,title)+box(17,65,306,56,'#28526e')+
      '<path d="M91 65v9q0 27 27 27h104q27 0 27-27v-9Z" fill="#81d4e5"/>'+
      (keep?box(17,49,130,16,'#baa5d7')+box(193,49,130,16,'#baa5d7')+
       box(147,35,46,30,'#d69a43')+label(170,47,c('金属','Metal'),12,'#112a40'):
       [146,170,194].map(a=>line('M'+a+' 26v42m-5-7 5 7 5-7',copper,2)).join('')+
       box(17,49,113,16,'#baa5d7')+box(210,49,113,16,'#baa5d7'))+
      [91,249].map(x=>'<circle cx="'+x+'" cy="65" r="9" fill="none" stroke="#f5ca79" stroke-width="2.5"/>').join('')+
      label(170,91,'p',15,'#122945')+label(48,99,'n',15,'white')+'</g>'
    return diagram(c('接合の端を覆うプレーナー法','How the planar process protects junction edges'),271,
      pane(2,c('窓を開けて不純物を拡散','Dopant enters through a window'),false)+
      pane(139,c('酸化膜を残し、電極を付ける','Keep the oxide and add a contact'),true),
      c('紫は酸化膜、丸は接合が表面に達する位置。拡散後に酸化膜を形成し直し、電極用の小さな窓を開ける工程を簡略化した。','Purple denotes oxide. Rings mark the junction edges. The drawing simplifies oxide regrowth and the reopening of a smaller contact window after diffusion.'),'hoerni method')
  }
  if(id==='chip-geo'){
    const sample=(x,ge)=>label(x+74,20,ge?'GeO₂ / Ge':'GeO₂ / SiO₂ / Si')+
      box(x,104,148,28,'#bba4d5')+label(x+74,124,'GeO₂',15,'#10233c')+
      (ge?box(x,132,148,68,'#225975')+label(x+74,174,'Ge',16,'white')+
        [33,108].map(a=>line('M'+(x+a)+' 136V60m-6 8 6-8 6 8',copper,2.4)+label(x+a,50,'GeO',14,copper)).join(''):
        box(x,132,148,28,'#74c4da')+label(x+74,151,'SiO₂',15,'#10233c')+
        box(x,160,148,40,'#41566c')+label(x+74,185,'Si',16,'white')+
        label(x+74,70,c('検出されず','Not detected'),14))
    return diagram(c('同じ酸化膜で下地だけを替える','Same oxide, different substrates'),236,
      sample(12,true)+sample(180,false)+label(170,226,c('800 ℃以下の脱離信号を比較','Desorption at or below 800 °C')),
      c('鳥海の図1に基づく対照。矢印はGeOの正味の放出で、膜中の移動経路を表さない。右の不検出は測定条件の範囲に限る。','Control experiment based on Toriumi, Fig. 1. Arrows indicate net GeO release, not its microscopic path. Non-detection applies only under the test conditions.'),'ox')
  }
  if(id==='chip-bottom'){
    const x=n=>42+1.36*n,y=v=>223-15*v
    const cost=(n,b)=>100/n+b*Math.exp(.01*b*n)
    const curve=b=>Array.from({length:191},(_,i)=>[x(i+10),y(cost(i+10,b))].join(' ')).join('L')
    const point=(n,b,col)=>'<circle cx="'+x(n)+'" cy="'+y(cost(n,b))+'" r="5" fill="'+col+'"/>'
    return diagram(c('部品一個当たりの費用に底ができる','Why cost per component has a minimum'),273,
      label(42,16,c('相対費用','Relative cost'),14,ink,'start')+
      [0,4,8,12].map(a=>line('M42 '+y(a)+'H314',ink,.6)+label(25,y(a)+5,a,13)).join('')+
      [0,50,100,150,200].map(n=>label(x(n),241,n,13)).join('')+
      line('M42 42V223H314')+line('M'+curve(1),sea,2.8)+
      '<path d="M'+curve(.5)+'" fill="none" stroke="'+copper+'" stroke-width="2.7" stroke-dasharray="6 3"/>'+
      point(70,1,sea)+point(141,.5,copper)+
      label(136,157,'70',14,sea)+label(232,183,'141',14,copper)+
      line('M116 60h27',sea,3)+label(151,65,c('元の面積','Original area'),13,ink,'start')+
      line('M116 82h11m5 0h11',copper,3)+label(151,87,c('面積を半分に','Half the area'),13,ink,'start')+
      label(178,265,c('一枚に入れる部品の数','Components per die')),
      c('面積当たりの欠陥密度と加工費を固定し、部品の面積だけを変えた試算。点は整数での最小値。実際の製造原価ではない。','Model with fixed cost and defect density per unit area. Only the area per component changes. Dots mark integer minima, not historical costs.'),'moore cost')
  }
  if(id==='chip-factors'){
    const factors=[[20,sea,c('面積','Area')],[32,copper,c('寸法','Geometry')],[100,'#9984c2',c('設計など','Design etc.')]]
    const x=v=>14+19.5*Math.log2(v)
    let prod=1
    const bars=factors.map(([k,color,t])=>{
      const left=x(prod),right=x(prod*=k),mid=(left+right)/2
      return box(left,60,right-left-1,28,color)+label(mid,49,t,13)+label(mid,110,'× '+k,15)
    }).join('')
    return diagram(c('集積度の伸びを倍増の回数に直す','Contributions measured in doublings'),196,
      label(170,17,'1959 → 1975')+bars+line('M14 133H326')+
      [0,4,8,12,16].map(i=>line('M'+x(2**i)+' 129v9')+label(x(2**i),155,i,13)).join('')+
      label(170,183,c('倍増した回数','Number of doublings')),
      c('長さは倍率の底2の対数。ムーアの1975年の分解を概数で再計算した。設計などの寄与は残差で、三つの独立した測定ではない。','Lengths are base-two logarithms of Moore’s rounded factors. The design term is a residual, not a third independent measurement.'),'later')
  }
  if(id==='chip-route'){
    const track=(y,common)=>`<g transform="translate(0 ${y})">`+
      label(170,16,common?c('電極で隣の場所へ送る','Transfer between neighbouring sites'):c('個別の接点を設ける','Separate contacts'))+
      box(13,68,314,47,'#24516a')+box(13,57,314,11,'#b4a6d8')+
      Array.from({length:common?6:4},(_,i)=>{
        const left=common?18+51*i:27+78*i
        return box(left,74,42,28,'#6ad1e4')+
          (common?box(left,39,42,18,'#d8994b'):line('M'+(left+21)+' 87V41h-32','#d8994b',10))
      }).join('')+
      (common?line('M40 88H286m-9-5 9 5-9 5','#0e2c42',2.4):'')+'</g>'
    return diagram(c('読み出し方で接点の数が変わる','Readout changes the need for contacts'),254,
      track(0,false)+track(133,true),
      c('上は各領域に接点を置く例。下は電極の電圧を順に変え、電荷を送る考え方。青い領域の数は説明用で、実製品の密度比を示さない。','Separate contacts above; sequential transfer by gate voltages below. Site counts illustrate the principle, not measured densities.'),'pat later')
  }
  if(id==='chip-pair'){
    const tile=x=>box(x,67,114,98,'#21516c',sea,3)+
      [0,1,2,3].map(j=>[0,1,2].map(i=>box(x+9+25*j,77+26*i,20,21,'#74c7d8')).join('')).join('')
    return diagram(c('一つのGPUを二枚のダイで作る','Two dies, one GPU'),220,
      label(170,17,c('製品全体　2,080億個','Whole GPU: 208 billion'))+
      box(5,32,330,148,'var(--frost)',ink,6)+
      tile(17)+tile(209)+label(74,56,c('ダイ A','Die A'))+label(266,56,c('ダイ B','Die B'))+
      [97,106,115,124].map(y=>line('M131 '+y+'H209',copper,3)).join('')+
      label(170,146,'10 TB/s',13)+label(170,208,c('一枚当たり平均　1,040億個','Average per die: 104 billion')),
      c('NVIDIAの2024年発表値。二つのダイと接続の模式図で、回路の配置や各ダイの実数を示したものではない。','Based on NVIDIA’s 2024 announcement. The diagram shows the link, not the floorplan or the actual transistor count on either die.'),'nvidia')
  }
  if(id==='chip-critical'){
    const stage=(x,y,w,time)=>box(x,y,w,33,'#25516e',ink,3)+label(x+w/2,y+22,time,14,'white')
    const register=(x,y)=>box(x,y-6,14,45,'#eaab53')
    const row=(y,split)=>register(17,y)+register(309,y)+line('M31 '+(y+16)+'H309',ink,2)+
      (split?stage(43,y,102,'90 ps')+register(163,y)+stage(195,y,102,'90 ps'):stage(60,y,220,'180 ps'))
    return diagram(c('一段を二段に分けたら','Splitting one stage into two'),228,
      label(170,17,c('一段　周期 250 ps','One stage: 250 ps period'))+row(35,false)+
      label(170,95,c('二段　周期 160 ps','Two stages: 160 ps period'))+row(112,true)+
      label(170,176,c('橙：レジスター　青：論理回路','Orange: registers. Blue: logic.'))+
      label(170,207,c('一回の計算　250 ps → 320 ps','Latency: 250 ps → 320 ps'),15,sea),
      c('各段の論理回路以外に30 psと40 psを要する例。中央のレジスターを追加すると周期は短くなるが、答えが出るまでに二周期かかる。','Assumes 30 ps of launch delay and 40 ps for setup per stage. Adding the middle register cuts the period but the result takes two cycles.'),'timing')
  }
  if(id==='chip-switching'){
    const loop=(x,up)=>`<g transform="translate(${x} 0)">`+
      label(76,16,up?c('充電','Charging'):c('放電','Discharging'))+
      line('M53 35H99M76 35V57M76 84V114H136V128M116 128H156M116 141H156M136 141V209H76V177M76 150V114M56 209H96M64 215H88M70 221H82',ink,1.8)+
      line(up?'M76 57V84M76 150l-21 19':'M76 57l-21 19M76 150V177',sea,3.6)+
      [57,84,150,177].map(y=>'<circle cx="76" cy="'+y+'" r="3" fill="currentColor"/>').join('')+
      line(up?'M91 45V99H136m-7-5 7 5-7 5':'M136 99H60V196m-5-7 5 7 5-7',copper,2.4)+
      label(28,40,'V')+label(105,140,'C')+
      label(76,246,up?c('電源から供給','From supply'):c('接地側へ','To ground'))+'</g>'
    return diagram(c('配線とゲートに電荷を出し入れする','Charging and discharging a load'),261,
      loop(0,true)+loop(174,false),
      c('橙の矢印は通常の電流の向き。二枚の横線で表した容量Cの電圧が0からVへ、次に0へ戻る。スイッチを通る経路の抵抗で熱が生じる。','Orange arrows indicate conventional current. The voltage across C rises from zero to V and returns to zero. Resistance along the conducting path dissipates energy.'),'dennard')
  }
  if(id==='chip-scale'){
    const cell=(x,q,name,power,tone)=>label(x+50,18,name,13)+box(x,39,100,100,'none',ink)+
      Array.from({length:q*q},(_,j)=>box(x+3+(j%q)*100/q,42+Math.floor(j/q)*100/q,100/q-6,100/q-6,tone,'none',3)).join('')+
      label(x+50,163,power,16)
    return diagram(c('同じ面積で電力を比較する','Power in a fixed area'),219,
      cell(5,1,c('元の素子','Original'),'1 × 1','#4499b4')+cell(120,2,c('電圧半分','Half voltage'),'4 × ¼','#4499b4')+
      cell(235,2,c('電圧維持','Same voltage'),'4 × 1','#e49950')+
      label(170,195,c('素子数 × 一個の電力（相対値）','Count × relative power per device'),13),
      c('中央と右は各辺と容量を半分、動作周波数を二倍と仮定。両者の違いは電圧だけで、電圧を維持すると充放電電力は全体で四倍になる。','Middle and right: half the lengths and capacitance, twice the frequency. Holding voltage fixed instead of halving it quadruples total switching power.'),'dennard')
  }
  if(id==='chip-distribution'){
    const bar=(y,v,t)=>box(26,y,124*v,21,'#52a7c5')+label(34+124*v,y+16,t,13,ink,'start')
    return diagram(c('1,144ソケットのばらつき','Spread across 1,144 sockets'),207,
      label(25,21,c('CPU電力　平均119.6 W','Package power: mean 119.6 W'),14,ink,'start')+
      bar(31,100*.398/119.6,'0.33%')+
      label(25,90,c('計算速度　平均380 GFLOP/s','Throughput: mean 380 GFLOP/s'),14,ink,'start')+
      bar(100,100*8/380,'2.1%')+line('M26 139H312')+
      [0,1,2].map(j=>line('M'+(26+124*j)+' 139v6')+label(26+124*j,162,j+'%')).join('')+
      label(170,192,c('標準偏差を平均値で割った割合','Standard deviation divided by mean'),13),
      c('Xeon E5-2680 v3でのLINPACK。原論文の平均と標準偏差から算出した変動係数。個々のCPUの測定誤差を表すものではない。','LINPACK on Xeon E5-2680 v3. Coefficients of variation calculated from published means and standard deviations, not uncertainties on individual readings.'),'hpc')
  }
  if(id==='chip-grid'){
    return diagram(c('ゲートと配線の二つの間隔','Two perpendicular pitches'),256,
      label(164,17,c('ゲートピッチ 54 nm','Gate pitch 54 nm'))+
      dim(129,32,183,'')+box(21,46,270,180,'var(--frost)',ink)+
      [21,75,129,183,237,291].map(x=>box(x-3,45,6,182,'#d7964d')).join('')+
      [46,82,118,154,190,226].map(y=>line('M17 '+y+'H295',sea,3)).join('')+
      line('M299 82H313M299 118H313M309 82V118')+
      label(310,142,'36',14)+label(310,159,'nm',13)+
      label(170,249,c('配線トラックの間隔 36 nm','Routing pitch 36 nm')),
      c('平面図の一部。縦はゲートの中心、横は別の層の配線候補。交差しても接続はしない。線の太さは実際の幅を表さない。','Partial plan view. Vertical lines mark gate centres. Horizontal lines are potential routes on another layer. Crossings are not contacts. Line widths are schematic.'),'grid flows')
  }
  if(id==='chip-same'){
    const sample=(x,y,m,h,name)=>label(x+m*8,24,name)+box(x,y,m*16,h*16,'#2b708b')+
      Array.from({length:m-1},(_,j)=>line('M'+(x+16*(j+1))+' '+y+'v'+h*16,'#8cd6e5',1)).join('')+
      label(x+8*m,148,m+' × 54 nm',13)+label(x+m*8,171,h*54+' nm',14,sea)
    return diagram(c('同じ面積を占める二つの外形','Two outlines with equal area'),218,
      sample(10,40,8,5,'7.5T')+sample(169,56,10,4,'6T')+
      label(170,205,'AOI21x1   ·   0.11664 µm²'),
      c('ASAP7の外形寸法を同じ縮尺で描いた。上の数値は系列名。下には幅と高さを順に記した。縦線は54 nm刻みの目盛りで、実際の電極ではない。','ASAP7 cell boundaries at the same scale. Below each outline are width and height. The vertical marks are a 54 nm ruler, not electrodes.'),'tall short')
  }
  if(id==='chip-set'){
    const rows=[
      [c('狭くなる','Narrower'),9,0,0],
      [c('同じ','Unchanged'),124,0,0],
      [c('広くなる','Wider'),18,3,7],
      [c('計','Total'),151,3,7]]
    return diagram(c('高さを減らしたときの幅と面積','Width and area after reducing height'),223,
      label(215,18,c('面積の変化（組）','Change in area (pairs)'))+
      [c('幅','Width'),c('縮小','Smaller'),c('不変','Equal'),c('増加','Larger')].map((v,i)=>label([52,140,219,298][i],51,v,14)).join('')+
      rows.map((row,j)=>line('M4 '+(63+38*j)+'H336',sea,j===3?2:1)+
        row.map((v,i)=>label([52,140,219,298][i],89+38*j,v,14,j===2&&i===3?copper:ink)).join('')).join(''),
      c('設計データを独自集計。7.5Tから6Tへの比較で、各行は幅の変化、各列は面積の変化。同名で対応したものだけを一組一票とした。','Original count from the two LEFs. Rows classify width and columns area, from 7.5T to 6T. Each matched name counts once.'),'tall short')
  }
  if(id==='chip-pin'){
    const rect=(x1,y1,x2,y2,color)=>box(55+x1*.7,210-y2*.7,(x2-x1)*.7,(y2-y1)*.7,color)
    return diagram(c('配線が接続できる場所を見る','Where can a wire reach an input?'),264,
      box(55,21,226.8,189,'var(--frost)',ink)+
      rect(18,126,84,144,'#49afc8')+rect(18,65,36,236,'#49afc8')+rect(234,106,252,200,'#d89546')+
      label(126,89,c('入力 A','Input A'),14)+label(201,61,c('入力 B','Input B'),14)+
      line('M126 94l-21 18M203 65l20 15')+
      dim(55,244,281.8,'324 nm')+
      '<g transform="translate(32 115) rotate(-90)">'+label(0,0,'270 nm')+'</g>',
      c('7.5T版NAND2x1の第1金属配線層から、入力A、Bの端子領域だけを座標に従って描いた。出力、電源、内部配線は省略。','M1 input pin regions for the 7.5T NAND2x1 cell, drawn from the published coordinates. Output, power and internal connections are omitted.'),'tall')
  }
  throw Error('Unknown semiconductor figure: '+id)
}
