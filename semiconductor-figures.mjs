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
  throw Error('Unknown semiconductor figure: '+id)
}
