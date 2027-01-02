// Original schematics. All coordinates are illustrative, not traced measurements.
const navy='#183854',sea='#087c79',warm='#b14a18',purple='#6249a3',pale='#e5edf5'
const series=(n,make)=>Array.from({length:n},(_,j)=>make(j)).join('')
const box=(x,y,w,h,fill=pale,r=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
const dot=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'
const path=(d,stroke=navy,width=2,extra='')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="none" '+extra+'/>'
const line=(x,y,a,b,color,w,attrs)=>path('M'+x+' '+y+'L'+a+' '+b,color,w,attrs)
const label=(x,y,t,color=navy,size=16,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'">'+t+'</text>'
const guide='stroke-dasharray="5 5"'
const arrow=(x,y,a,b,color=navy,w=2.8)=>{
 const angle=Math.atan2(b-y,a-x)*180/Math.PI
 return line(x,y,a,b,color,w)+'<path transform="translate('+a+' '+b+') rotate('+angle+')" d="M1 0L-10 -5L-10 5Z" fill="'+color+'"/>'
}

function bands(c){
 return arrow(42,249,42,18)+arrow(42,249,405,249)+label(22,30,'E')+label(406,269,'k')+
  box(56,94,340,98,'#ebe9f8',0)+line(55,94,399,94,purple,1.2,guide)+line(55,192,399,192,purple,1.2,guide)+
  path('M63 47Q119 5 174 50T312 94Q355 94 388 33',purple,4)+
  path('M61 218Q97 192 136 192C194 192 204 233 283 233Q340 233 383 200',sea,4)+
  label(305,41,c('伝導帯','Conduction band'),purple)+label(127,233,c('価電子帯','Valence band'),sea)+
  arrow(136,188,136,117,navy)+label(109,149,'hν')+
  arrow(139,116,308,95,warm)+label(221,134,'+ ℏΩ',warm)+
  dot(136,192,5,sea)+dot(312,94,5,purple)+line(312,102,312,239,navy,1,guide)+
  line(363,98,363,188,navy,1.6)+line(357,98,369,98)+line(357,188,369,188)+label(339,151,'E<tspan dy="4" font-size="12">g</tspan>')+
  label(223,164,c('フォノン吸収','Phonon absorption'),warm)
}
function reaction(){
 const atom=(x,y,ba)=>dot(x,y,16,ba?purple:sea)+label(x,y+5,ba?'Ba':'Ti','white',14)
 return box(12,14,163,91)+box(12,143,163,91)+box(241,15,176,219,'#dcefeb')+
  label(93,43,'Ba₂TiO₄')+atom(53,76,true)+atom(93,76,true)+atom(133,76,false)+label(93,132,'+',navy,24)+
  label(93,172,'BaTi₂O₅')+atom(53,204,true)+atom(93,204,false)+atom(133,204,false)+arrow(186,124,228,124)+
  label(328,48,'3 BaTiO₃')+series(3,j=>box(264,63+j*54,130,47,'white')+atom(304,86+j*54,true)+atom(350,86+j*54,false))
}
function stack(){
 return ['ABC','ABCB','ABCACB'].map((s,j)=>{
  const x=10+j*139,X=k=>x+27+35*'ABC'.indexOf(k),Y=k=>240-28*k
  return box(x,10,132,292,j===1?'#e6e2f5':pale)+label(x+64,39,['3C','4H','6H'][j],navy,21)+
   series(3,k=>label(x+27+35*k,65,'ABC'[k],navy,14)+line(x+27+35*k,75,x+27+35*k,250,'#9cacc2',1,guide))+
   series(s.length,k=>k?line(X(s[k-1]),Y(k-1),X(s[k]),Y(k),navy,3):'')+
   series(s.length,k=>box(X(s[k])-14,Y(k)-7,28,14,[sea,purple,warm]['ABC'.indexOf(s[k])],6))+
   label(x+64,283,['2.36 eV','3.23 eV','3.0 eV'][j],purple,18)
 }).join('')
}
function islands(c){
 const grain=(x,y)=>'<path transform="translate('+x+' '+y+')" d="M-30 4L-23 -21L5 -27L29 -11L23 17L-5 25Z" fill="'+sea+'"/>'
 const voidAt=(x,y)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="11" fill="white" stroke="'+warm+'" stroke-width="3"/>'
 return box(13,54,193,137)+box(223,54,193,137)+
  label(109,30,c('板状の硬い相','Lath-shaped'))+label(319,30,c('塊状の硬い相','Blocky'))+
  series(3,j=>series(3,k=>'<g transform="translate('+(49+60*j)+' '+(84+39*k)+') rotate('+(j===1?32:-25)+')">'+box(-27,-5,54,10,sea,5)+'</g>'))+
  grain(269,98)+grain(364,90)+grain(326,151)+voidAt(297,99)+voidAt(337,83)+voidAt(299,149)+
  arrow(97,211,28,211)+arrow(120,211,189,211)+arrow(306,211,237,211)+arrow(329,211,398,211)+
  box(40,241,20,14,sea,3)+label(68,254,c('硬い相','Hard phase'),navy,15,'start')+box(179,241,20,14,pale,3)+label(208,254,c('母相','Matrix'),navy,15,'start')+voidAt(312,248)+label(326,254,c('空洞','Void'),warm,15,'start')
}
function motor(c){
 const ring=dot(183,181,132,'#b1c5d6')+dot(183,181,110,'#f6f9fc')+
  series(16,j=>'<g transform="rotate('+22.5*j+' 183 181)">'+box(172,65,22,43,'#b1c5d6',2)+box(169,102,28,10,'#b1c5d6',3)+'</g>')
 return ring+line(21,181,380,181,navy,1.5,guide)+line(183,24,183,322,navy,1.5,guide)+
  line(60,304,303,61,navy,1.5,guide)+dot(183,181,6,navy)+
  arrow(253,181,339,181,sea,5)+arrow(233,131,294,70,warm,5)+arrow(183,110,183,23,purple,5)+
  label(361,175,'0°',sea,19)+label(321,61,'45°',warm,19)+label(215,32,'90°',purple,19)+
  path('M224 181A41 41 0 0 0 212 152',warm,3)+
  arrow(262,266,394,266,navy,2)+label(340,294,c('圧延方向','Rolling direction'),navy,16)
}
function pore(c){
 return box(7,112,414,158,pale,4)+dot(114,64,47,'#8ca8bf')+dot(114,64,34,'#cadae9')+
  arrow(114,33,114,96,navy,4)+label(170,54,c('荷重','Load'),navy,16,'start')+
  line(8,112,421,112,navy,2)+line(88,112,140,112,warm,5)+
  label(330,100,c('軌道面','Raceway'))+
  series(3,j=>path('M'+(58-j*13)+' 129 Q114 '+(234+36*j)+' '+(170+j*13)+' 129','#88a5bd',1.5))+
  dot(114,177,8,navy)+dot(114,177,5,'white')+line(120,170,273,138,navy,1.2,guide)+line(120,184,273,238,navy,1.2,guide)+
  dot(317,189,70,'white')+dot(317,189,66,'#d8e5ee')+dot(317,189,29,navy)+dot(317,189,26,'#f6f9fc')+
  path('M317 160l-3 -10l5 -6l-3 -10',warm,3)+arrow(306,146,274,146,warm,2)+arrow(327,146,359,146,warm,2)+
  label(316,194,c('空孔','Pore'),navy,14)+label(318,243,c('局所引張り','Local tension'),warm,14)+label(111,245,c('断面','Section'))
}
function octahedra(c){
 // Equatorial squares. Two axial vertices project inside each square.
 const unit=(x,y,col,tilted)=>{
  const pts=tilted?[[x-35,y-35],[x+35,y-35],[x+35,y+35],[x-35,y+35]]:[[x-50,y],[x,y-50],[x+50,y],[x,y+50]]
  const v=pts.map(p=>p.join(' ')).join(' ')
  return '<polygon points="'+v+'" fill="'+col+'" fill-opacity=".10" stroke="'+col+'" stroke-width="2"/>'+
   [-1,1].map(sign=>pts.map(([a,b])=>line(x+sign*12,y-sign*17,a,b,col,1,sign<0?guide:'')).join('')+dot(x+sign*12,y-sign*17,5,col)).join('')+
   pts.map(([a,b])=>dot(a,b,5,col)).join('')+dot(x,y,12,navy)+label(x,y+5,'Ti','white',13)
 }
 const shared=(x,y)=>dot(x,y,10,warm)+label(x,y+5,'O','white',13)
 return label(111,32,c('頂点を共有','Corner sharing'))+label(325,32,c('辺を共有','Edge sharing'))+
  unit(61,109,sea,false)+unit(161,109,purple,false)+shared(111,109)+
  unit(290,109,sea,true)+unit(360,109,purple,true)+shared(325,74)+shared(325,144)+
  label(111,198,c('酸素 1 個','1 oxygen'),warm)+label(325,198,c('酸素 2 個','2 oxygens'),warm)
}
function envelope(c){
 const X=x=>43+360*(x-.5)/.5,U=X(2/3),H=X(.8)
 return arrow(35,247,35,16)+arrow(35,247,415,247)+label(17,28,'g')+
  line(43,99,403,44,purple,2.6,guide)+path('M43 99L'+U+' 211L403 44',sea,3.8)+
  line(H,59,H,247,navy,1.2,guide)+dot(43,99,6,sea)+dot(U,211,6,sea)+dot(403,44,6,sea)+
  arrow(H,101,H,137,warm,2)+dot(H,96,7,warm)+label(226,99,'FeB₄',warm)+
  label(70,85,'FeB')+label(U,235,'FeB₂')+label(402,29,'B')+
  label(160,50,'FeB + B',purple)+label(341,174,'FeB₂ + B',sea)+
  label(43,270,'0.5')+label(H,270,'0.8')+label(403,270,'1')+label(213,298,c('ホウ素の原子分率 x','Boron atomic fraction x'))
}
function density(c){
 const X=t=>42+(t-16)*12.6,x0=X(33)
 const curve=(m,s,y,color)=>{
  const value=t=>y-85*Math.exp(-.5*((t-m)/s)**2)/s
  const points=(lo,n)=>series(n,j=>'L'+X(lo+j/10).toFixed(2)+' '+value(lo+j/10).toFixed(2))
  return '<path d="M'+x0+' '+y+points(33,121)+'V'+y+'Z" fill="'+color+'" opacity=".25"/>'+
   line(42,y,412,y,navy,1.5)+path('M42 '+value(16)+points(16,291),color,3)+
   label(66,y-34,m===34?'A':'B',color,22)+label(343,y-37,s===1?'84%':'42%',color,20)
 }
 return curve(34,1,134,sea)+curve(32,5,216,purple)+
  line(x0,35,x0,220,navy,1.6,guide)+label(x0,25,c('記録 0.033','Record 0.033'))+
  [20,30,40].map(t=>label(X(t),241,'0.0'+t)).join('')+label(404,241,'ZT')
}
function sites(c){
 const crystal=(x,empty)=>box(x,62,170,145,'#e4edf4')+series(12,j=>{
  const a=x+25+(j%4)*40,b=90+Math.floor(j/4)*44
  return j===6&&empty?'<circle cx="'+a+'" cy="'+b+'" r="13" stroke="'+warm+'" stroke-width="2" fill="white" '+guide+'/>':dot(a,b,12,j===6?warm:sea)
 })
 return label(103,34,c('再結合の前','Before'))+label(327,34,c('再結合の後','After'))+
  crystal(18,true)+crystal(242,false)+dot(83,111,10,warm)+arrow(93,116,109,125,warm,2)+
  arrow(195,135,235,135)+label(103,237,c('余分な原子と空孔','Interstitial + vacancy'),warm)+label(327,237,c('格子点が埋まる','Site occupied'),sea)
}
function pads(c){
 const section=(x,late)=>{
  const top=late?157:123
  const pad=late?'M0 55H186V136H143Q127 136 119 149T93 162Q72 162 66 149T43 136H0Z':'M0 55H186V102H0Z'
  return '<g transform="translate('+x+' 0)">'+box(0,193,186,24,navy,0)+
   box(0,181,186,12,sea,0)+box(0,top,56,182-top,sea,0)+box(130,top,56,182-top,sea,0)+
   '<path d="'+pad+'" fill="'+purple+'" opacity=".8"/>'+
   [26,160].map(a=>dot(a,top-10,10,warm)+arrow(a,40,a,top-28,navy,3)).join('')+
   (late?arrow(93,40,93,146,navy,3):dot(75,153,10,warm))+dot(93,171,10,warm)+'</g>'
 }
 return label(106,25,c('研磨初期','Early'))+label(324,25,c('終盤','Later'))+
   section(13,false)+section(231,true)+label(106,245,c('凸部で支える','Ridge contact'),sea)+label(324,245,c('凹部にも接触','Recess contact'),sea)
}
function edges(c){
 const band=(x,same,color)=>{
  const f=(r,j)=>x+r*37+14*Math.sin(j*.24)*(same?1:-r)
  const coords=(r,j)=>f(r,j).toFixed(1)+' '+(46+j*2)
  const points=series(91,j=>'L'+coords(-1,j))+series(91,j=>'L'+coords(1,90-j))
  return '<path d="M'+coords(-1,0)+points+'Z" fill="'+color+'" opacity=".2" stroke="'+color+'"/>'+
   [-1,1].map(r=>path('M'+coords(r,0)+series(91,j=>'L'+coords(r,j)),color,3)).join('')+
   line(x,43,x,231,navy,1.2,guide)+[7,20,33].map(j=>{
    const l=f(-1,j),right=f(1,j),y=46+2*j
    return line(l,y,right,y,navy,2)+dot(l,y,4,navy)+dot(right,y,4,navy)
   }).join('')
 }
 return label(112,26,c('同じ向き','Together'))+label(322,26,c('反対向き','Opposite'))+
  band(112,true,sea)+band(322,false,purple)+label(112,255,c('幅は一定','Fixed width'),sea)+label(322,255,c('幅が変化','Changing width'),purple)
}
function periodic(c){
 const tile=x=>box(x,48,172,70,'#e6f2f0',0)+series(4,j=>dot(x+24+j*41,70,5,sea)+dot(x+36+j*41,98,5,sea))
 return label(128,30,c('元の単位胞','First cell'))+label(302,30,c('隣の単位胞','Next cell'))+
  tile(43)+tile(215)+[43,215,387].map(x=>line(x,48,x,118,sea,2)).join('')+
  dot(213.28,84,4,navy)+dot(216.72,84,4,warm)+
  path('M211 68H219V104H211Z',warm,2)+line(211,104,36,157,navy,1,guide)+line(219,104,394,157,navy,1,guide)+
  box(36,157,358,97)+line(215,157,215,254,sea,2)+
  label(215,144,c('拡大','Detail'))+label(120,187,'0.99')+label(310,187,'1.01',warm)+
  dot(120,207,7,navy)+dot(310,207,7,warm)+arrow(131,207,299,207,warm)+
  label(120,239,'Δx = 0.02')+label(310,239,c('隣では 0.01','0.01 next door'),warm)
}
function pressure(c){
 const phase=(x,y,r,col,v)=>dot(x,y,r,col)+label(x,y+5,v,'white')
 const chamber=(x,high)=>{
  const y=161
  return box(x-81,84,162,154,'#d4e2ed',14)+box(x-68,96,136,130,'#fff',13)+
   (high?arrow(x-98,y,x-72,y,warm,5)+arrow(x+98,y,x+72,y,warm,5)+
    phase(x-28,133,25,sea,'FeB')+phase(x+29,146,29,warm,'FeB₄')+phase(x-14,194,31,purple,'Fe₂B₇'):
    phase(x-31,133,28,sea,'FeB')+phase(x+19,186,35,navy,'FeBₓ'))
 }
 return label(111,30,'≤ 3 GPa')+label(318,30,'8–18 GPa',warm)+
  label(111,59,'1,323–1,973 K')+label(318,59,'1,523–2,023 K')+chamber(111,false)+chamber(318,true)+
  label(111,266,'x ≈ 49')+label(318,266,c('FeB₄ を検出','FeB₄ detected'),warm)
}
function partition(c){
 const groups=(y,k)=>{
  const cut=86+62*k
  return box(56,y-26,cut-25,52,'#e0efed',14)+box(cut+36,y-26,338-cut,52,'#e8e5f4',14)+
   series(5,j=>dot(86+j*62,y,17,j?sea:warm)+label(86+j*62,y+5,j?'B':'Fe','white'))+
   label((86+cut)/2,y+50,k===1?'FeB':'FeB₂',navy,18)+label((cut+62+334)/2,y+50,'B',purple,18)
 }
 return label(215,28,c('鉄 1 個、ホウ素 4 個','One iron and four boron atoms'))+
  groups(76,1)+groups(179,2)
}
function thermal(c){
 const grad=series(28,j=>box(68+j*10.5,116,10.8,88,'hsl('+(15+j*6)+',45%,87%)',0))
 return path('M76 116V40H354V116',navy,3)+dot(215,40,21,navy)+label(215,46,'V','white',19)+
  label(76,29,'+',warm,20)+label(354,29,'−',sea,20)+
  box(20,93,45,133,warm)+box(365,93,45,133,sea)+grad+
  label(42,167,c('高温','Hot'),'white')+label(387,167,c('低温','Cold'),'white')+
  arrow(89,142,336,142,sea,3)+arrow(336,180,89,180,purple,3)+
  label(215,103,c('電子の拡散','Electron diffusion'),sea)+
  [106,148,234,269].map(x=>dot(x,142,9,sea)+label(x,147,'−','white')).join('')+
  label(215,226,c('電場による電子の流れ','Electron drift'),purple)+
  arrow(72,247,356,247,warm,4)+label(215,274,c('熱の流れ','Heat flow'),warm)
}
function repeat(c){
 const film=(x,y,col,offset)=>box(x,y+20,78,13,navy,1)+box(x,y+8,78,12,col,1)+
  [x+13+offset,x+61-offset].map(a=>line(a,y-11,a,y+8,navy,3)+dot(a,y+8,5,warm)).join('')
 return [0,1,2].map(j=>{
  const y=48+j*88
  return box(10,y-40,410,82,j===1?'#e2f0ee':pale)+
   label(215,y-17,c(['電極を付け直す','別の日に成膜','装置を替える'][j],['Remount the contacts','Deposit on another day','Change growth tool'][j]))+
   film(64,y,sea,0)+arrow(178,y+17,250,y+17)+film(288,y,j===2?purple:sea,j===0?9:0)+
   label(33,y+24,'A')+label(395,y+24,j===2?'B':'A')+
   (j===1?label(214,y+7,c('翌日','Day 2'),sea,13):'')
 }).join('')
}
function puller(c){
 const vessel='M70 150V241Q70 284 116 284H314Q360 284 360 241V150'
 return path(vessel,navy,9)+
  '<path d="M75 172H355V241Q355 279 314 279H116Q75 279 75 241Z" fill="#fbdcc3"/>'+
  '<path d="M201 10H229V44L279 83V190Q215 208 151 190V83L201 44Z" fill="#87c9c1" stroke="'+sea+'" stroke-width="2"/>'+
  path('M151 190Q215 208 279 190',warm,4)+arrow(273,65,273,12,navy,3)+
  label(286,31,c('引き上げ','Pull'),navy,16,'start')+
  label(190,24,c('種結晶','Seed'),navy,16,'end')+
  label(215,114,c('単結晶','Crystal'))+label(215,258,c('融液','Melt'),warm,19)+
  arrow(180,175,111,112,warm)+arrow(250,175,319,112,warm)+arrow(215,180,215,134,warm)+
  label(83,98,c('放熱','Heat'),warm)+label(347,98,c('放熱','Heat'),warm)+
  label(215,224,c('固液界面','Growth front'))+label(215,311,c('石英るつぼ','Quartz crucible'))
}
function bridge(c){
 const atom=(x,y,t,col)=>dot(x,y,16,col)+label(x,y+5,t,'white')
 const cluster=(x,y)=>{
  const shift=x===102?0:27
  return box(x-77,41,154,38,'#e6e2f2')+label(x,65,c('セリア粒子','Ceria particle'),purple)+
   box(x-77,240,154,37,'#d6ebe5')+label(x,264,c('シリカ膜','Silica film'),sea)+
   line(x,79,x+shift,y,navy,3)+line(x,205,x,240,navy,3)+
   (shift?line(x+shift,y,x,205,warm,2,guide):line(x,y,x,205,navy,3))+
   atom(x,90,'Ce',purple)+atom(x+shift*.5,(90+y)/2,'O',warm)+atom(x+shift,y,'Si',sea)+atom(x,205,'O',warm)
 }
 return cluster(102,166)+cluster(321,155)+arrow(185,147,241,147)+
  label(102,26,c('橋をつくる','Bond formation'))+arrow(278,21,372,21,warm,3)+
  path('M323 174L339 187M339 174L323 187',warm,3)
}
function cascade(c){
 const pack=x=>box(x,83,186,149,'#e4e1f1',4)+box(x,230,186,18,navy,2)+
  series(20,j=>dot(x+19+(j%5)*36,103+Math.floor(j/5)*35,6,'#b7aed5'))
 const points=[[70,145],[140,179],[99,203]]
 const circles=points.map(([x,y])=>dot(x+210,y,30,'#f2c7ac')+dot(x+210,y,8,warm)).join('')
 return label(110,25,c('露光','Exposure'))+label(320,25,c('加熱','Bake'))+
  pack(17)+pack(227)+arrow(143,43,106,111,purple,4)+label(76,62,'EUV',purple)+dot(106,111,7,purple)+
  arrow(106,111,100,154,sea)+points.map(([x,y])=>arrow(100,154,x,y,sea)+dot(x,y,7,warm)).join('')+
  label(168,138,'e⁻',sea,20)+circles+label(320,62,c('酸が作用する範囲','Acid action'),warm)+
  label(110,275,c('二次電子の経路','Secondary electrons'),sea)+label(320,275,c('反応領域の広がり','Reaction spread'),warm)
}
// Chapter 3, synthesis. Geometry illustrates mechanisms and is not fitted to a micrograph.
const grainFill='#cae8e4',oxideFill='#ffe0c4'
const keyDot=(x,y,color,t)=>dot(x,y-5,7,color)+label(x+13,y,t,navy,16,'start')
function reactants(c){
 const pair=(x,w)=>box(x,62,186,134)+dot(x+56-w/2,129,41,sea)+dot(x+130+w/2,129,41,purple)+
  box(x+93-w/2,86,w,86,warm,2)+label(x+48-w/2,135,'A','white',21)+label(x+137+w/2,135,'B','white',21)
 return label(103,35,c('接触した直後','First contact'))+label(324,35,c('反応が進んだ後','Later'))+
  pair(10,4)+arrow(201,129,229,129)+pair(234,38)+arrow(290,107,359,107,'white',3)+
  line(327,165,327,215,warm)+label(327,236,c('生成物の層','Product layer'),warm)+
  label(105,236,c('原料の粒','Starting grains'),sea)
}
function heating(c){
 const stages=['≈ 500 °C','≈ 650 °C','700 °C']
 return stages.map((v,k)=>{
  const x=10+146*k
  return label(x+59,35,v)+box(x,56,118,132)+series(9,j=>{
   const other=k===0&&![1,6].includes(j),color=other?'#92a9bb':k===2?warm:sea
   return box(x+11+33*(j%3),71+36*Math.floor(j/3),28,30,color,k===2?3:13)+label(x+25+33*(j%3),92+36*Math.floor(j/3),other?'·':k===2?'o':'t','white')
  })+(k===2?'':arrow(x+120,123,x+143,123))
 }).join('')+keyDot(36,222,sea,c('t 三斜晶','t Triclinic'))+keyDot(224,222,warm,c('o 斜方晶','o Orthorhombic'))+
 keyDot(36,255,'#92a9bb',c('原料など','Other material'))+label(295,255,c('保持後','After a hold'),warm)
}
function spinel(c){
 return [0,1].map(k=>{
  const x=111+208*k
  return label(x,31,k?'γ-Fe₂O₃':'Fe₃O₄',navy,21)+box(x-93,48,186,157)+series(9,j=>{
   const cx=x+(j%3-1)*55,cy=78+49*Math.floor(j/3)
   if(k&&j===8)return '<circle cx="'+cx+'" cy="'+cy+'" r="20" fill="white" stroke="'+navy+'" stroke-width="2" '+guide+'/>'
   const divalent=!k&&j%3===0
   return dot(cx,cy,20,divalent?sea:warm)+label(cx,cy+6,divalent?'2+':'3+','white',17)
  })+label(x,234,k?c('鉄8個と空席1個','8 Fe + 1 vacancy'):c('鉄9個','9 Fe'))
 }).join('')+label(216,270,c('どちらも酸素12個で比較','Each count assumes 12 oxygen atoms'))
}
function ambiguity(c){
 const mix='#8a6297'
 return label(110,29,c('一様な変化','Uniform change'))+label(320,29,c('表面から酸化','Surface oxidation'))+
  dot(110,120,74,mix)+dot(320,120,74,warm)+dot(320,120,52,sea)+
  label(110,126,c('中間の組成','Intermediate'),'white')+label(320,126,c('内部','Core'),'white')+
  keyDot(27,231,sea,c('元の組成','Original'))+keyDot(217,231,warm,c('酸化した領域','Oxidised layer'))
}
const site=(x,y,r,isPt)=>isPt?box(x-r,y-r,2*r,2*r,purple,3):dot(x,y,r,sea)
const siteKey=c=>keyDot(87,241,sea,c('鉄','Iron'))+site(244,236,7,true)+label(257,241,c('白金','Platinum'),navy,16,'start')
function planes(c){
 return [0,1].map(k=>{
  const x=10+210*k
  return label(x+97,30,k?c('交互配列','Ordered'):c('不規則','Disordered'))+box(x,48,198,160)+
   series(4,j=>label(x+18,78+37*j,j%2?'B':'A')+
    series(6,l=>site(x+43+l*27,72+37*j,11,k?j%2:['010110','101001','100110','011001'][j][l]==='1')))
 }).join('')+siteKey(c)
}
function domainflip(c){
 return label(111,31,c('鉄の面が先','Iron first'),sea)+label(319,31,c('白金の面が先','Platinum first'),purple)+
  box(10,51,410,128)+series(8,k=>series(3,l=>site(40+50*k,78+l*37,15,k<4?k%2:1-k%2)))+
  line(215,42,215,194,warm,2.5,guide)+label(215,216,c('白金の面が連続','Two platinum planes meet'),warm)+
  '<g transform="translate(0 10)">'+siteKey(c)+'</g>'
}

// Chapter 3, ceramics. Cross-sections and particle contacts are schematic.
function polwall(c){
 return [0,1].map(k=>{
  const x=14+215*k
  const boundary=k?249:133
  const pts=k?'M54 195L190 59':'M0 133L133 0'
  return label(x+93,29,k?c('上向きの電場','Upward field'):c('電場をかける前','Initial domains'))+
   '<g transform="translate('+x+' 49)">'+box(0,0,190,195,oxideFill,0)+
   '<path fill="'+grainFill+'" d="'+(k?'M0 0H190V59L54 195H0Z':'M0 0H133L0 133Z')+'"/>'+path(pts,navy,2.2)+
   series(25,j=>{
    const a=19+j%5*38,b=21+38*Math.floor(j/5)
    return a+b<boundary?arrow(a,b+10,a,b-11,sea):arrow(a-10,b,a+11,b,warm)
   })+'</g>'
 }).join('')+label(215,274,c('矢印は局所的な分極の向き','Arrows show the local polarisation'))
}
function boundaryvolts(c){
 return box(27,43,154,13,navy,2)+box(27,56,154,76,grainFill,0)+box(27,132,154,31,oxideFill,0)+
  box(27,163,154,76,grainFill,0)+box(27,239,154,13,navy,2)+
  label(104,28,c('電極','Electrode'))+label(104,99,'ε = 2000',sea)+label(104,153,'ε = 50',warm)+label(104,206,'ε = 2000',sea)+
  line(181,94,217,94,sea)+line(181,148,243,148,warm)+line(181,201,217,201,sea)+
  label(308,64,c('電圧の分担','Signal share'))+label(312,100,'24.7%',sea,20)+
  label(312,154,'50.6%',warm,23)+label(312,207,'24.7%',sea,20)+
  label(218,282,c('厚さ 195 nm ＋ 5 nm','Thickness 195 nm + 5 nm'))
}
function necking(c){
 const sketch=(x,close)=>{
  const a=close?36:41
  return box(x,50,197,143)+dot(x+98-a,122,41,sea)+dot(x+98+a,122,41,sea)+
   box(x+78,close?91:102,40,close?62:40,sea)+
   (close?line(x+98,93,x+98,151,'white',1.6,guide)+arrow(x+98,123,x+98,91,'white')+arrow(x+98,123,x+98,153,'white'):
    arrow(x+43,72,x+92,103,warm)+arrow(x+153,72,x+104,103,warm))+
   dot(x+98-a,122,5,'white')+dot(x+98+a,122,5,'white')+
   (close?arrow(x+26,174,x+71,174)+arrow(x+170,174,x+125,174):line(x+57,174,x+139,174,navy,2,guide))
 }
 return label(108,31,c('表面から','From the surface'))+label(322,31,c('接触面から','From the contact'))+
  sketch(10,false)+sketch(223,true)+label(108,223,c('中心間隔を保つ','Spacing retained'))+label(321,223,c('中心が近づく','Centres approach'))+
  label(215,260,c('白い点は粒の中心','White dots mark particle centres'))
}
function spacers(c){
 return [0,1].map(k=>{
  const x=12+210*k
  return label(x+95,31,k?c('凝集した粉','Clusters'):c('分散した粉','Dispersed powder'))+
   box(x,50,195,145)+series(6,j=>dot(x+37+j%3*60+(k?[0,-8,0,-6,9,0][j]:0),92+60*Math.floor(j/3),k?25:29,navy))+
   (k?series(7,j=>dot(x+66+16*Math.sin(2*j*Math.PI/6)*(j===6?0:1),130+16*Math.cos(2*j*Math.PI/6)*(j===6?0:1),7.6,warm)):
    series(2,j=>dot(x+67+j*60,122,9,warm)))
 }).join('')+keyDot(70,233,navy,c('ニッケル','Nickel'))+keyDot(221,233,warm,c('共材','BaTiO₃'))
}
function avacancy(c){
 return label(215,31,c('三つの窒素の席に酸素が入る','Oxygen on three nitrogen sites'))+
  series(3,j=>dot(80+88*j,94,29,sea)+label(80+88*j,100,'O','white',22)+label(80+88*j,150,'+1',sea,19))+
  '<circle cx="359" cy="94" r="29" stroke="'+warm+'" fill="'+oxideFill+'" stroke-width="3" '+guide+'/>'+
  label(359,150,'−3',warm,19)+label(359,184,c('Alの空席','Al vacancy'),warm)+
  box(62,213,306,54)+label(215,247,'(+1) × 3 + (−3) = 0',navy,22)
}
function pointphase(c){
 return [0,1].map(k=>{
  const x=9+213*k
  return label(x+99,32,k?c('隅に集まる','At junctions'):c('膜で覆う','Coated grains'))+
   '<g transform="translate('+x+' 52)">'+box(0,0,199,158,grainFill,4)+
   path('M0 57L64 70L106 0 M64 70L100 100L184 73L199 25 M184 73L199 132 M100 100L84 158',k?navy:warm,k?1.5:9)+
   (k?dot(64,70,15,warm)+dot(100,100,15,warm)+dot(184,73,14,warm):'')+
   arrow(29,20,29,140,navy,3)+arrow(139,20,139,140,navy,3)+'</g>'
 }).join('')+keyDot(48,245,sea,'AlN')+keyDot(187,245,warm,c('酸素を含む相','Oxygen-rich phase'))
}
function zntetra(c){
 const on=(x,y)=>dot(x,y,10,'white')+dot(x,y,8,sea)
 const from=(x,y)=>arrow(120,229,x+(120-x)*.09,y+(229-y)*.09,warm,3.4)
 return '<path d="M120 229V84L216 27H359V172L263 229Z" fill="'+grainFill+'" opacity=".48"/>'+
  path('M120 229V84H263V229ZM120 84L216 27H359V172L263 229M263 84L359 27',navy,2.3)+
  path('M216 27V172L120 229M216 172H359',navy,1.7,guide)+
  [[120,84],[263,84],[263,229],[216,27],[359,27],[359,172],[216,172],[239.5,55.5],[311,128],[287.5,99.5]].map(([x,y])=>on(x,y)).join('')+
  [[168,128],[191.5,156.5],[239.5,200.5]].map(([x,y])=>from(x,y)+on(x,y)).join('')+
  dot(120,229,11,warm)+dot(120,229,6,sea)+label(72,235,c('原点','Origin'),warm)+
  keyDot(38,274,sea,c('硫黄','Sulphur'))+arrow(186,269,217,269,warm)+label(230,274,c('基本並進','Translations'),navy,16,'start')
}
function znpile(c){
 return ['ABCABC','ABABAB'].map((seq,j)=>{
  const x=13+206*j
  return box(x,12,195,249,'#e8eff6')+label(x+97,37,j?'2H · AB':'3C · ABC',navy,19)+
   [...seq].map((t,k)=>{
    const y=237-k*34,idx='ABC'.indexOf(t),ink=[sea,purple,warm][idx]
    return label(x+17,y+6,t,ink,17)+series(4,m=>dot(x+42+m*36+idx*12,y,12,ink)+dot(x+39+m*36+idx*12,y-4,4,'#ffffff80'))
   }).join('')
 }).join('')+arrow(60,301,60,272)+label(222,293,c('一層目から上へ積む','Stack from the bottom up'))
}
function fourpins(c){
 return box(28,135,374,63,'#cae8e4')+box(28,183,374,15,'#acd8d4',2)+
  path('M59 136V29H371V136',sea,3)+arrow(59,54,59,112,sea)+arrow(371,110,371,54,sea)+
  dot(215,29,23,'#f6f9fc')+label(215,36,'I',sea,20)+
  path('M152 135V85H278V135',purple,3)+dot(215,85,23,purple)+label(215,92,'V','#fff',20)+
  [59,152,278,371].map((x,j)=>dot(x,138,7,j===1||j===2?purple:sea)).join('')+
  series(3,j=>arrow(76+98*j,164,148+98*j,164,sea,3.4))+
  line(152,199,152,240,navy,1.5)+line(278,199,278,240,navy,1.5)+arrow(195,224,153,224)+arrow(235,224,277,224)+label(215,230,'L',navy,18)+
  keyDot(51,270,sea,c('電流端子','Current leads'))+keyDot(243,270,purple,c('電圧端子','Voltage leads'))
}
function currentpath(c){
 return box(26,42,378,64,grainFill,4)+box(26,78,378,21,oxideFill,0)+
  label(215,29,c('並列　電圧が共通','Parallel · same voltage'))+
  arrow(51,60,378,60,sea,2)+arrow(51,88,378,88,warm,5)+
  label(215,149,c('直列　電流が共通','Series · same current'))+
  box(26,164,378,64,grainFill,4)+box(198,164,34,64,oxideFill,0)+
  series(2,j=>arrow(51,182+j*27,378,182+j*27,navy,2.8))+
  keyDot(68,267,sea,c('主相','Phase 1'))+keyDot(249,267,warm,c('第二相','Phase 2'))
}
const oval=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>'
function rrtransfer(c){
 const items=[
  [c('測定データ','Spectra'),c('解析','Fit'),path('M28 34Q53 -7 75 34T120 34',purple,2.8)+series(5,j=>dot(28+j*11.75,34-10.25*j*(4-j)/2,3.7,purple))],
  [c('焼結体','Pellet'),c('測定','Measure'),box(42,24,64,16,sea,0)+oval(74,40,32,8,sea)+oval(74,24,32,8,'#84c9bc')],
  [c('粉末','Powder'),c('成形・焼結','Press and fire'),series(4,k=>series(7-k*2,j=>dot(40+j*11+k*11,48-10*k,5,(k+j)%2?purple:sea)))],
  [c('合成手順','Recipe'),c('合成','Synthesise'),box(51,7,46,53,'#fff',3)+series(3,k=>line(61,21+k*11,88,21+k*11,navy,2))]
 ]
 return label(144,26,c('渡すもの','What to share'))+label(343,26,c('やり直す工程','Repeat from'))+
  items.map(([what,step,icon],k)=>'<g transform="translate(0 '+(39+k*70)+')">'+box(15,1,400,65,k%2?pale:'#d9eeec')+icon+label(174,40,what)+arrow(238,34,268,34,sea)+label(342,40,step)+'</g>').join('')
}
function rrpellet(c){
 return box(37,51,356,175,grainFill)+box(37,46,356,16,navy,2)+box(37,215,356,16,navy,2)+
  path('M142 62L168 123L113 215M168 123L244 149L305 62M244 149L276 215M37 115L158 99M275 110L393 143','#fff',9)+
  label(215,31,c('電極','Electrode'))+label(85,166,c('粒内','Grain'),sea)+label(339,99,c('粒界','Boundary'),purple)+
  line(339,104,323,123,purple,2)+dot(323,123,4,purple)+
  arrow(204,78,204,199,warm,3)+[85,118,155].map(y=>dot(204,y,6,warm)).join('')+label(236,101,'Li⁺',warm)+
  label(215,265,c('粒内の抵抗 ＋ 粒界の抵抗','Grain resistance + boundary resistance'))
}
function cfline(c){
 const chain=(x,y)=>path('M'+x+' '+y+'l16 -13 16 13 16 -13 16 13 16 -13 16 13',sea,3)
 return [c('原糸','Precursor'),c('耐炎化','Stabilise'),c('炭素化','Carbonise')].map((t,k)=>box(9+140*k,15,132,235,k===1?oxideFill:pale)+label(75+140*k,45,t,navy,18)).join('')+
  series(3,k=>chain(27,94+k*49)+series(3,j=>line(43+j*32,81+k*49,43+j*32,64+k*49,purple,3)+dot(43+j*32,64+k*49,4,purple)))+
  series(3,k=>series(3,j=>path('M'+(161+j*31)+' '+(84+46*k)+'l15 -9 16 9v18l-16 9 -15 -9Z',warm,2.6))+
   (k<2?line(177+k*62,111+46*k,177+k*62,121+46*k,warm,3):''))+
  series(6,k=>path('M'+(303+k%2*10)+' '+(83+k*21)+'q33 -18 54 -6t43 -6',navy,3.6))+
  label(75,228,'PAN')+label(215,228,c('環の連なり','Linked rings'))+label(355,228,c('層の重なり','Stacks'))+
  arrow(97,274,332,274,navy)+label(215,301,c('糸の進む方向','Along the line'))
}
function cflayers(c){
 const layer=(x,y)=>series(9,j=>line(x+38*j,y+10*(j%2),x+38*j+38,y+10*((j+1)%2),navy,3))+series(10,j=>dot(x+38*j,y+10*(j%2),8,navy))
 return label(215,33,c('層どうしがずれる','Relative slip'))+
  layer(32,62)+layer(58,101)+arrow(135,89,53,89,sea)+arrow(295,89,377,89,sea)+
  line(22,137,408,137,'#bbcbd8',1.5)+label(215,166,c('層間の炭素がつなぐ','Carbon bridge'))+
  layer(32,185)+layer(58,239)+line(184,185,210,239,warm,4)+dot(197,212,10,warm)+dot(222,195,9,purple)+
  keyDot(30,292,navy,c('炭素','Carbon'))+keyDot(153,292,purple,c('窒素','Nitrogen'))+keyDot(281,292,warm,c('層間の炭素','Extra carbon'))
}
function ifpull(c){
 return box(85,46,117,71,navy,3)+box(85,148,117,71,navy,3)+
  oval(268,132,65,55,'#e9ac62')+box(49,126,335,12,navy,5)+
  label(144,87,c('刃','Blade'),'#fff')+label(144,191,c('刃','Blade'),'#fff')+
  label(269,62,c('樹脂','Resin'),warm)+line(269,67,269,95,warm,2)+
  arrow(86,131,16,131,warm,4)+label(38,115,'F',warm,19)+
  line(203,145,203,234,navy,1.5,guide)+line(333,145,333,234,navy,1.5,guide)+
  arrow(250,216,204,216)+arrow(286,216,332,216)+label(268,222,'ℓ',navy,21)+
  label(215,267,c('埋め込み長さ ℓ','Embedded length ℓ'))
}
function ifrecover(c){
 return box(17,15,396,130,grainFill)+label(215,40,c('樹脂からの力','Traction from resin'))+
  box(72,75,286,20,navy,2)+box(17,75,41,20,navy,1)+box(372,75,41,20,navy,1)+
  [62,108].map(y=>series(3,j=>arrow(114+44*j,y,78+44*j,y,sea)+arrow(316-44*j,y,352-44*j,y,sea))).join('')+
  [72,358].map(x=>line(x,95,x,256,navy,1,guide)).join('')+
  label(215,135,c('破断面からの距離','Distance from either end'))+
  arrow(45,260,396,260)+arrow(45,260,45,163)+label(24,172,'σ',navy,20)+
  '<path d="M72 259L215 166L358 259Z" fill="'+oxideFill+'"/>'+path('M72 259L215 166L358 259',warm,3.5)+
  line(215,144,215,260,navy,1.5,guide)+label(72,284,'0')+label(215,284,'L / 2')+label(358,284,'L')
}
function utecho(c){
 return [22,229].map((x,j)=>'<g transform="translate('+x+' 0)">'+
  label(89,29,j?c('剝離あり','Delaminated'):c('健全部','Intact'))+
  box(0,45,179,76,'#d8edf9',0)+box(52,44,75,27,navy,3)+
  series(6,k=>box(0,121+k*20,179,19,k%2?'#a0d4d0':'#c6e7e4',0))+
  (j?box(29,175,119,11,'white')+path('M29 180Q89 169 148 180',warm,3.2)+label(89,217,c('隙間','Gap'),warm):'')+
  arrow(72,73,72,j?174:237,j?warm:sea,3)+arrow(106,j?174:237,106,75,j?warm:sea,3)+
  line(72,j?174:237,106,j?174:237,j?warm:sea,2.2)+
  label(90,275,j?c('早い反射','Earlier echo'):c('裏面からの反射','Back-wall echo'),j?warm:sea)+'</g>').join('')
}
function utshadow(c){
 const left='<g transform="translate(16 78)">'+series(7,j=>box(0,j*21,183,20,j%2?'#bfd7e8':pale,0))+
  line(15,41,119,41,warm,7)+line(74,104,171,104,purple,7)+
  arrow(94,-28,94,36,warm)+arrow(146,-28,146,99,purple)+line(84,47,84,98,navy,1,guide)+line(112,47,112,98,navy,1,guide)+'</g>'
 return label(108,31,c('断面','Section'))+label(318,31,c('表面からの投影','Plan view'))+left+
  box(227,78,184,147,pale,0)+oval(347,154,50,57,purple)+oval(294,132,52,46,warm)+
  '<ellipse cx="347" cy="154" rx="50" ry="57" stroke="white" stroke-width="2" fill="none" '+guide+'/>'+
  keyDot(51,268,warm,c('浅い剝離','Shallow'))+keyDot(245,268,purple,c('深い剝離','Deep'))
}
// Electrode manufacturing. The particle positions illustrate the mechanisms only.
const cu='#c8723c',carbon='#304b66',water='#cae9fb',flow='#17659a'
function dryweb(c){
 const roll=(x,y)=>dot(x,y,23,cu)+dot(x,y,16,'#ffe4cd')+dot(x,y,8,warm)
 const clump=(x,y)=>oval(x,y,24,17,carbon)+path('M'+(x-13)+' '+(y-4)+'l19 -4m-17 11l27 -6','#799ab5',2)
 return label(112,25,c('ペースト','Slurry'))+label(263,25,c('乾燥炉','Dryer'),warm)+
  box(42,83,338,6,cu,1)+box(102,74,276,9,carbon,1)+roll(43,107)+roll(381,107)+
  path('M85 33H139L120 63H104Z',navy,3)+box(106,59,12,19,carbon,2)+
  path('M185 96V39H341V96',warm,4)+series(5,j=>arrow(207+28*j,47,207+28*j,66,warm,2.5))+
  arrow(149,109,298,109,navy)+label(216,131,c('搬送方向','Web travel'))+
  box(18,147,394,99,'#e9eff5')+box(18,239,394,14,cu,2)+
  series(6,j=>path('M'+(37+61*j)+' 231l11 -48 30 37 18 13',sea,10))+
  series(6,j=>clump(46+62*j,219)+clump(77+61*j,177)+dot(74+61*j,206,5,'#071928')+dot(85+61*j,215,5,'#071928'))+
  series(6,j=>line(43+61*j,232,55+61*j,238,sea,7))+
  keyDot(35,282,carbon,c('黒鉛','Graphite'))+keyDot(182,282,sea,c('結着剤','Binder'))+keyDot(313,282,cu,c('銅箔','Cu foil'))
}
function dryfront(c){
 const fixed=(x,y)=>box(x-6,y-5,12,10,purple,2)
 const mobile=(x,y)=>dot(x,y,6,warm)+dot(x-1,y-1,2,'#ffcf9f')
 return label(210,23,c('水が蒸発する','Water evaporates'),flow)+
  series(3,j=>arrow(72+j*125,67,72+j*125,35,flow))+
  '<path fill="'+water+'" d="M16 62Q70 100 124 62Q195 96 262 62Q345 100 414 62V227H16Z"/>'+
  oval(44,104,24,29,carbon)+oval(82,183,25,32,carbon)+oval(180,103,21,25,carbon)+
  oval(200,165,28,29,carbon)+oval(305,205,32,17,carbon)+oval(329,118,27,25,carbon)+oval(388,180,23,32,carbon)+
  fixed(67,104)+fixed(107,179)+fixed(172,163)+fixed(317,139)+fixed(365,178)+
  mobile(92,99)+mobile(120,93)+mobile(145,114)+mobile(216,95)+mobile(237,110)+mobile(286,93)+
  mobile(146,154)+mobile(240,152)+mobile(352,201)+
  arrow(127,208,127,114,flow,4)+arrow(262,96,262,204,warm,4)+
  label(170,218,c('流れ','Flow'),flow)+label(312,173,c('拡散','Diffusion'),warm)+
  box(16,227,398,10,cu,1)+mobile(45,262)+label(66,268,c('動ける結着剤','Mobile binder'),navy,16,'start')+
  fixed(231,262)+label(249,268,c('固定された結着剤','Bound binder'),navy,16,'start')
}
function calroll(c){
 const bed=(x,step)=>box(x,221-step*3,166,step*3,water,2)+box(x,221,166,10,cu,2)+
  series(12,j=>oval(x+20+(j%4)*39+5*(Math.floor(j/4)%2),220-step*(Math.floor(j/4)+.5),18,10,carbon))
 const mill=y=>dot(215,y,31,navy)+dot(215,y,26,'#89a5bd')+dot(215,y,10,pale)
 return mill(46)+mill(124)+box(30,88,370,5,cu,1)+
  '<path fill="'+carbon+'" d="M30 60H187Q199 77 215 77H400V88H30Z"/>'+
  arrow(49,42,154,42,sea)+arrow(267,53,373,53,sea)+
  label(96,122,c('プレス前','Before'))+label(335,122,c('プレス後','After'))+
  bed(15,32)+bed(249,22)+
  label(98,262,c('空隙が多い','More pore space'),flow)+label(332,262,c('空隙が少ない','Less pore space'),flow)
}
function calstage(c){
 const layer=(left,complete)=>box(left,48,181,165,complete?'#fff1c7':'#fae7df')+
  series(5,j=>line(left+11,64+j*33,left+170,64+j*33,carbon,5)+
   series(8,t=>dot(left+16+21*t,64+j*33,4.6,navy)))+
  series(4,j=>j%2&&!complete?'':series(5,k=>dot(left+25+k*33,80.5+33*j,7,'#bd4326')))
 return label(107,32,c('ステージ2','Stage 2'))+label(322,32,c('ステージ1','Stage 1'))+
  layer(16,false)+layer(232,true)+arrow(201,130,228,130,sea)+
  label(107,241,'LiC₁₂',navy,21)+label(322,241,'LiC₆',navy,21)+
  label(107,269,c('一層おき','Alternate gaps'),warm)+label(322,269,c('全ての層間','Every gap'),warm)
}
function formfilm(c){
 return label(81,31,c('電解液','Electrolyte'),flow)+label(178,31,'SEI',sea)+label(315,31,c('黒鉛','Graphite'))+
  box(14,48,136,182,water,2)+box(150,48,55,182,grainFill,2)+
  series(4,j=>line(157+11*j,59,157+11*j,222,sea,1.1,guide))+
  series(5,j=>line(208,59+40*j,410,59+40*j,carbon,6)+series(9,k=>dot(211+24*k,59+40*j,5,carbon)))+
  series(3,j=>dot(54+22*(j%2),79+60*j,13,'#fff')+label(54+22*(j%2),85+60*j,'Li⁺',flow))+
  arrow(79,79,283,79,flow,3)+dot(305,79,9,flow)+dot(351,79,9,flow)+
  arrow(286,159,207,159,warm,3)+label(311,165,'e⁻',warm,20)+line(203,147,203,170,warm,5)+
  dot(257,199,9,flow)+dot(355,199,9,flow)+
  label(214,259,c('イオンは通り、電子は通りにくい','Ions cross the film. Electrons are blocked.'),navy,17)
}
function formwindow(c){
 const ring=(x,y)=>dot(x,y,10,sea)+dot(x,y,7.5,'white')
 const grid=(x,vacancies)=>box(x,93,183,131,'#d6edea')+
  series(4,j=>line(x+15,111+j*31,x+168,111+j*31,'#9ec7c5',2))+
  series(5,j=>line(x+20+j*36,111,x+20+j*36,204,'#9ec7c5',2))+
  series(20,j=>{
   const a=x+20+(j%5)*36,b=111+31*Math.floor(j/5)
   return vacancies.includes(j)?ring(a,b):dot(a,b,10,navy)+dot(a-2,b-2,3,'#80adca')
  })
 return label(107,29,c('空きが少ない','Fewer vacancies'))+label(323,29,c('空きが多い','More vacancies'))+
  grid(16,[14])+grid(232,[1,3,8,10,14,17])+
  series(2,j=>dot(71+216*j,56,14,water)+label(71+216*j,62,'Li⁺',flow)+arrow(71+216*j,73,71+216*j,96,j?sea:warm))+
  line(60,97,82,97,warm,4)+dot(75,253,10,navy)+label(93,259,c('リチウム','Lithium'),navy,16,'start')+
  ring(247,253)+label(265,259,c('空き','Vacancy'),navy,16,'start')
}

// Carbide tools. Crystal motifs, stresses and crack paths are schematic.
const polygon=(pts,f,stroke='none')=>'<polygon points="'+pts+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="1.6"/>'
function wcgrain(c){
 const atom=(x,y)=>dot(x,y,13,navy)+dot(x-3,y-3,5,'#6a92ad')
 const cap=y=>polygon('42,'+y+' 183,'+y+' 106,'+(y+53),'#c9e8ec',sea)
 const prism=(x,y)=>polygon(x+','+y+' '+(x+39)+','+(y-17)+' '+(x+85)+','+y+' '+(x+85)+','+(y+53)+' '+(x+39)+','+(y+70)+' '+x+','+(y+53),pale,navy)
 return cap(175)+cap(40)+series(3,j=>{
  const x=[42,183,106][j],y=[40,40,93][j]
  return line(x,y,x,y+135,sea,2,guide)+line(x,y,110,126,cu,2.7)+line(x,y+135,110,126,cu,2.7)+atom(x,y)+atom(x,y+135)
 })+dot(110,126,13,warm)+dot(106,122,5,'#ffb57b')+arrow(220,199,220,58,sea)+label(220,46,'c',sea,19)+
  prism(285,70)+polygon('285,70 324,53 370,70 324,87',grainFill,sea)+line(324,87,324,140,navy,1.5)+
  arrow(325,13,325,49,warm,4)+arrow(407,95,373,95,warm,4)+
  label(332,176,c('上から底面を押す','Top · basal'))+label(332,205,c('横から柱面を押す','Side · prismatic'))+
  keyDot(45,270,navy,c('タングステン','Tungsten'))+keyDot(243,270,warm,c('炭素','Carbon'))
}
function wcslip(c){
 return box(41,62,144,156,'#d9e9f4',2)+box(18,45,190,17,navy,2)+box(18,218,190,17,navy,2)+
  series(6,j=>series(5,k=>dot(56+k*28,76+j*25,5,carbon)))+
  arrow(113,8,113,41,navy,4)+arrow(113,272,113,239,navy,4)+
  line(35,63,190,218,'#fff',10)+line(35,63,190,218,warm,3)+
  line(232,52,411,231,warm,2,guide)+arrow(318,138,408,228,warm,4)+arrow(318,138,229,227,sea,4)+arrow(318,138,318,258,navy,4)+
  line(229,227,408,227,navy,1,guide)+path('M279 177 A55 55 0 0 0 357 177',navy,1.5)+
  label(302,179,'φ',sea,17)+label(334,179,'λ',warm,17)+
  label(317,39,c('力の向き','Load direction'))+line(318,55,318,138,navy,1.7,guide)+
  label(250,256,c('法線','Normal'),sea)+label(385,256,c('滑り','Slip'),warm)
}
function copool(c){
 const grain=(x,y,angle)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+polygon('-21,-13 1,-21 22,-9 18,15 -7,22 -24,6',carbon,navy)+path('M-10 -8L1 -14 12 -9','#7098b8',2.4)+'</g>'
 return label(106,32,c('焼結前','Powder compact'))+label(326,32,c('焼結後','After sintering'))+
  box(12,52,178,174,'#fff',4)+box(250,65,156,146,'#df854a',5)+
  series(9,j=>grain(40+60*(j%3),79+60*Math.floor(j/3),j*23)+grain(279+49*(j%3),91+47*Math.floor(j/3),j*51))+
  series(6,j=>dot(66+(j%2)*60,72+56*Math.floor(j/2),6,cu)+dot(71+(j%2)*60,89+56*Math.floor(j/2),6,cu))+
  arrow(199,136,240,136,sea,4)+keyDot(75,259,carbon,'WC')+keyDot(210,259,cu,c('Coを含む部分','Co-rich regions'))
}
function cobridge(c){
 const gap='17,67 48,78 123,98 177,108 235,129 292,137 338,149 292,154 235,161 177,178 123,192 48,213 17,222'
 const tie=(x,y,h,w)=>'<path fill="#df854a" stroke="'+warm+'" stroke-width="1.4" vector-effect="non-scaling-stroke" transform="translate('+x+' '+y+') scale('+w+' '+h+')" d="M-1 0H1Q-0.02 .5 1 1H-1Q0.02 .5 -1 0Z"/>'
 return label(207,23,c('き裂の進む向き','Crack growth'))+arrow(81,38,338,38,navy)+box(17,55,396,181,'#bed1e2',4)+
  series(7,j=>path('M'+(33+j*56)+' 56l15 35 -21 42 28 69 -14 34','#f6f9fc',3))+
  polygon(gap,'#f6f9fc')+tie(126,90,111,12)+tie(183,104,80,13)+tie(240,122,45,13)+
  arrow(153,83,153,117,sea,3.6)+arrow(153,203,153,170,sea,3.6)+dot(337,149,5,warm)+
  label(332,99,c('き裂先端','Crack tip'))+line(335,105,337,140,navy,1.6)+
  keyDot(40,266,cu,c('金属の橋','Metal bridges'))+keyDot(237,266,sea,c('引き戻す力','Closing force'))
}
function coatrake(c){
 return box(14,218,402,44,'#98afc4',2)+box(14,167,70,56,'#98afc4',1)+
  '<path fill="#98afc4" d="M61 219L81 167 91 168Q143 154 220 104Q245 86 231 58Q210 25 165 61L148 34Q215 -14 258 41Q295 88 242 131L95 219Z"/>'+
  polygon('87,213 395,47 395,165',navy)+path('M395 47L87 213 395 165',sea,7)+
  path('M178 163Q204 169 222 140',warm,9)+path('M88 213l61 -6',warm,8)+
  arrow(112,176,174,144,navy,3)+arrow(207,129,253,97,navy,3)+
  label(80,86,c('切りくず','Chip'))+line(104,89,239,75,navy,1.7)+
  label(345,27,c('すくい面','Rake face'))+line(336,36,309,89,navy,1.5)+
  label(317,136,'300–350 µm','#fff',17)+line(257,134,216,149,'#fff',1.7)+
  label(310,210,c('逃げ面','Flank'))+line(277,196,252,187,navy,1.8)+
  label(223,246,c('削った面','Machined surface'))+arrow(28,190,70,190,navy,3)
}
function coatmix(c){
 const lattice=(left,split)=>box(left,48,176,171,pale)+
  series(6,j=>series(6,k=>{
   const rich=(k<3)!==(j>=3)
   const ti=split?rich!==((j%3===1)&&(k%3===1)):((j*3+k)%2===0)!==(j===2||j===5)
   return dot(left+20+k*27,66+j*26,9,ti?navy:cu)
  }))
 return label(102,31,c('成膜直後','As deposited'))+label(327,31,c('分解の初期','Early segregation'))+
  lattice(13,false)+lattice(240,true)+arrow(196,130,230,130,sea,3)+
  keyDot(50,254,navy,c('チタン','Titanium'))+keyDot(224,254,cu,c('アルミニウム','Aluminium'))
}

function sramCell(c){
 const switchAt=(x,side)=>line(x,154,x+20*side,154,navy,3)+dot(x+20*side,154,4,warm)+
  line(x+20*side,154,x+47*side,133,warm,3)+dot(x+47*side,154,4,warm)+line(x+47*side,154,x+71*side,154,navy,3)+line(x+32*side,48,x+32*side,127,warm,1.8,guide)
 const inv=(x,y,dir)=>'<path d="M'+x+' '+(y-25)+'v50l'+(46*dir)+' -25Z" fill="#d6eceb" stroke="'+sea+'" stroke-width="2.5"/>'+dot(x+52*dir,y,6,sea)+dot(x+52*dir,y,3.5,'white')
 return label(215,24,c('行を選ぶワード線','Row select · wordline'),warm)+line(25,46,405,46,warm,3)+
  line(33,78,33,224,navy,4)+line(397,78,397,224,navy,4)+switchAt(33,1)+switchAt(397,-1)+
  path('M104 154H132V101H185M243 101H298V154H326M298 154V203H245M187 203H132V154',navy,3)+
  inv(185,101,1)+inv(245,203,-1)+arrow(144,101,178,101)+arrow(285,203,252,203)+
  dot(132,154,6,sea)+dot(298,154,6,purple)+label(151,160,'A',sea,18)+label(278,160,'B',purple,18)+
  label(128,78,c('低い','Low'),sea,16)+label(299,78,c('高い','High'),purple,16)+
  label(48,246,c('ビット線','Bitline'))+label(380,246,c('ビット線','Bitline'))+
  label(215,160,c('保持','Hold'),navy,16)
}
function sramWings(c){
 // Normalized piecewise inverter with a plateau ending at 0.32 V/V.
 const a=64
 return label(45,28,c('Bの電圧','Node B'))+label(368,256,c('Aの電圧','Node A'))+
  arrow(55,246,55,37)+arrow(50,240,284,240)+label(39,247,'0')+label(36,46,'1')+label(255,261,'1')+
  box(55,40,a,a,'#f7d89a',0)+box(255-a,240-a,a,a,'#f7d89a',0)+
  path('M55 104H119V40 M191 240V176H255',warm,2,guide)+
  path('M55 40H119L191 240H255',sea,3.3)+path('M55 40V104L255 176V240',purple,3.3)+
  dot(55,40,6,navy)+dot(255,240,6,navy)+dot(155,140,6,warm)+
  label(86,77,'SNM',navy,15)+label(225,212,'SNM',navy,15)+
  line(276,62,310,62,sea,3)+label(363,68,'A → B',sea)+
  line(276,96,310,96,purple,3)+label(363,102,'B → A',purple)+
  dot(292,143,5,navy)+label(310,149,c('安定','Stable'),navy,15,'start')+
  dot(292,178,5,warm)+label(310,184,c('不安定','Unstable'),warm,15,'start')+
  label(168,282,c('電源電圧を1とする','Supply voltage = 1'),navy,14)
}
function sramWindow(c){
 return box(164,12,139,170,'#d4eee9',0)+
  label(110,35,c('電圧差','Bitline gap'),sea)+path('M24 88C80 87 109 77 164 62S310 38 401 37',sea,3)+
  line(24,62,404,62,navy,1.5,guide)+label(378,81,'ΔV',navy,15)+dot(164,62,5,navy)+
  label(95,125,c('節点A','Node A'),warm)+path('M24 170C220 170 251 168 303 135S333 102 401 102',warm,3)+
  dot(303,135,5,navy)+line(164,10,164,182,sea,1.5,guide)+line(303,10,303,182,warm,1.5,guide)+
  label(233,96,c('読み取れる','Read window'),navy,15)+label(233,117,c('時間帯',''),navy,15)+
  arrow(20,185,410,185)+label(152,212,c('差を判別','Sense'),sea)+label(307,212,c('反転の境界','Upset limit'),warm)
}

function dramShare(c){
 const branch=(x,y,closed)=>{
  const col=closed?sea:navy
  return line(x-57,y,x-16,y,navy,3)+line(x+16,y,x+57,y,navy,3)+
   dot(x-16,y,4,warm)+dot(x+16,y,4,warm)+line(x-16,y,x+16,y-(closed?0:18),warm,3)+
   [-1,1].map(d=>{
    const a=x+d*57
    return line(a,y,a,y+27,col,2.6)+line(a-18,y+27,a+18,y+27,col,4)+line(a-18,y+37,a+18,y+37,navy,4)+
     line(a,y+37,a,y+54,navy,2)+line(a-11,y+54,a+11,y+54,navy,2)+label(a,y+78,d===1?'100 fF':'10 fF',navy,16)
   }).join('')
 }
 return box(6,8,191,227,'#e8eef6',12)+box(233,8,191,227,'#daefea',12)+
  label(102,35,c('接続前','Switch open'),navy,18)+label(329,35,c('接続後','Switch closed'),sea,18)+
  [102,329].map(x=>label(x-57,70,c('セル','Cell'),navy,15)+label(x+57,70,c('ビット線','Bitline'),navy,15)).join('')+
  label(45,99,'+0.60 V',purple,16)+label(159,99,'0 V',navy,16)+label(329,99,'+55 mV',sea,19)+
  branch(102,133,false)+arrow(201,133,228,133,navy)+branch(329,133,true)
}
function dramPaths(c){
 return box(17,14,199,43,'#d7eeeb')+label(116,41,c('記憶電極','Storage node'),sea,18)+
  box(17,57,199,107,'#e4ddf3',0)+box(17,164,199,43,pale)+label(116,191,c('対向電極','Plate electrode'))+
  label(33,84,c('誘電膜','Dielectric'),purple,16,'start')+
  series(3,k=>dot(167,76+k*35,6,'white')+dot(167,76+k*35,3,purple))+
  arrow(167,47,167,67,warm)+arrow(167,85,167,101,warm)+arrow(167,119,167,137,warm)+arrow(167,154,167,176,warm)+
  label(33,123,c('欠陥','Defect'),purple,16,'start')+line(88,119,153,112,purple,1.5,guide)+
  path('M216 35H316V83M316 135V186',navy,3)+dot(316,83,5,navy)+dot(316,135,5,navy)+line(316,83,284,130,navy,3)+
  label(347,70,c('オフ','Off'),navy,16)+path('M270 35H375V186',warm,2,guide)+arrow(375,149,375,182,warm)+
  line(238,186,409,186,sea,4)+label(321,210,c('ビット線','Bitline'),sea,16)+
  label(116,242,c('膜を通る電流','Through the film'),warm,16)+label(320,242,c('スイッチ側の電流','Through the switch'),warm,16)
}
function dramSets(c){
 const a=[1,4,8],b=[3,4,10]
 return label(256,25,c('セルの位置','Cell position'))+series(12,k=>label(108+k*27,53,k+1,navy,14))+
   [a,b,[...new Set([...a,...b])]].map((r,i)=>{
    const y=80+53*i,col=[purple,sea,warm][i]
    return box(3,y-20,424,41,i===2?'#fae9db':pale,7)+label(45,y+6,[c('1回目','Test 1'),c('2回目','Test 2'),c('通算','Either')][i],col,16)+
     series(12,k=>dot(108+k*27,y,9,r.includes(k)?col:'white'))+
     (i===2?'':line(216,y+11,216,y+41,navy,1.8,guide))
   }).join('')
}

function hbmStack(c){
 const dr=(y)=>box(24,y,176,26,'#bce4dc',3)+label(86,y+19,'DRAM',sea,17)+
  series(3,i=>box(139+22*i,y,5,34,warm,1))
 return label(112,25,'HBM',navy,19)+series(4,i=>dr(38+i*34))+
  box(24,174,176,31,navy,4)+label(112,195,c('ベースダイ','Base die'),'white',17)+
  box(285,101,119,104,'#e4ddf3',5)+label(344,158,'GPU',purple,21)+
  box(14,214,402,45,pale,6)+series(3,i=>path('M'+(141+22*i)+' 205V'+(236-7*i)+'H'+(379-26*i)+'V205',warm,3))+
  label(214,254,c('インターポーザー','Silicon interposer'),navy,16)+
  label(300,41,c('シリコン貫通電極','Through-silicon via'),warm,16)+
  label(299,66,'TSV',warm,17)+arrow(269,62,188,53,warm,2)
}
function hbmSide(c){
 const half=(x,wall)=>{
  const col=wall?sea:purple
  return box(x,39,192,160,pale,7)+box(x,39,192,20,'#91bad3',3)+
   label(x+96,27,wall?c('銅の壁を追加','With copper wall'):c('従来の封止','Conventional'),navy,17)+
   series(4,i=>box(x+44,66+24*i,110,20,'#b9ded6',3))+
   box(x+9,166,174,26,navy,3)+label(x+107,184,c('ベースダイ','Base die'),'white',15)+
   (wall?box(x+16,60,17,106,'#d68d50',2)+box(x+160,60,17,106,'#d68d50',2):'')+
   dot(x+25,174,12,'#ffc778')+dot(x+25,174,7,warm)+
   path('M'+(x+32)+' 169L'+(x+90)+' 148V93',purple,3)+arrow(x+90,95,x+90,53,purple,3)+
   (wall?arrow(x+25,163,x+25,53,navy,3):'')+
   label(x+96,227,wall?'97.4 °C':'113.0 °C',col,20)
 }
 return half(12,false)+half(226,true)
}

function nandCuts(c){
 const layers=[['#91acc6',80],['#e3b066',66],[purple,54],['#92d8df',40],[sea,29],['white',16]]
 const keys=[c('ゲート電極','Gate'),c('ブロック膜','Blocking film'),c('電荷蓄積膜','Storage film'),c('トンネル膜','Tunnel film'),c('チャネル','Channel')]
 return label(105,26,c('縦断面','Vertical section'),navy,17)+label(321,26,c('輪切り','Cross section'),navy,17)+
  series(3,j=>box(12,52+j*59,186,41,layers[0][0],3))+
  layers.slice(1).map(([col,r])=>box(105-r,38,2*r,185,col,0)).join('')+
  line(2,131.5,207,131.5,navy,2.5,guide)+arrow(206,131.5,231,131.5,navy,2)+
  layers.map(([col,r])=>dot(321,131.5,r,col)).join('')+
  keys.map((s,j)=>{
   const x=[21,147,298,72,267][j],y=j<3?249:282
   return box(x-9,y-12,15,15,layers[j][0],3)+label(x+12,y,s,navy,15,'start')
  }).join('')
}
function nandShape(c){
 return box(20,26,170,176,pale,4)+path('M40 26L65 202H145L170 26',sea,5)+line(40,26,40,202,navy,1.5,guide)+
   line(105,16,105,210,navy,1.5,guide)+label(80,118,'1 µm',navy,15)+path('M40 100Q45 101 50.5 99',warm,2.5)+label(22,111,'θ',warm,19)+line(28,103,39,100,warm,1.5)+
   line(40,202,65,202,warm,4)+label(52,223,'Δr',warm,16)+
   label(313,31,c('チャネルの半径','Channel radius'),navy,17)+
   [56.5,51.5].map((r,j)=>{
    const y=62+j*75
    return label(216,y,j?c('下','Bottom'):c('上','Top'),navy,15,'start')+label(365,y,r+' nm',sea,16,'end')+
     box(216,y+12,3*r,20,sea,3)
   }).join('')+
   line(216+169.5,95,216+169.5,178,warm,1.7,guide)+label(311,208,c('差は5 nm','Difference · 5 nm'),warm,16)
}
function nandWrite(c){
 const wall=(x,write)=>{
  return label(x+89,26,write?c('書き込み','Program'):c('読み出し','Read'),navy,18)+
   box(x,43,36,151,sea,2)+box(x+36,43,21,151,'#92d8df',0)+box(x+57,43,26,151,purple,0)+
   box(x+83,43,22,151,'#e3b066',0)+series(3,j=>box(x+105,47+52*j,73,39,j===1?navy:'#bfcedd',3))+
   label(x+141,124,write?'+V':c('判定','Test'),'white',16)+
   series(3,j=>dot(x+70,106+j*14,4,'white'))+
   (write?arrow(x+12,120,x+62,120,'white',3)+dot(x+12,120,4,'white')+label(x+19,98,'e⁻','white',17):
    arrow(x+18,122,x+18,56,'white',3)+arrow(x+18,114,x+18,181,'white',3))+
   label(x+89,228,write?c('膜へ入る電子','Into the film'):c('柱に沿った電流','Along the column'),write?purple:sea,16)
 }
 return wall(20,true)+wall(232,false)+line(215,31,215,235,navy,1,guide)
}

function qlcPeaks(c){
 const plot=(n,y,col,name)=>{
  const step=340/(n-1)
  return label(45,y-69,name,col,17,'start')+
   label(391,y-69,c((n-1)+' 境界',(n-1)+' boundaries'),navy,15,'end')+
   series(n-1,j=>line(45+step*(j+.5),y-54,45+step*(j+.5),y+4,navy,1,guide))+
   series(n,j=>path(series(43,k=>(k?'L':'M')+(45+j*step+(k-21)*.96).toFixed(2)+' '+(y-52*Math.exp(-.5*((k-21)/6)**2)).toFixed(2)),col,2))+
   line(15,y,415,y,navy,1.5)
 }
 return plot(8,95,sea,'TLC')+plot(16,199,purple,'QLC')+
  line(45,205,45,227,navy,1)+line(385,205,385,227,navy,1)+
  arrow(174,221,46,221,navy,1.8)+arrow(255,221,384,221,navy,1.8)+label(215,227,'4.5 V',navy,17)
}
function qlcPath(c){
 const outline='M156 82L202 112L156 142A68 68 0 1 1 156 82Z'
 return path(outline,'#bbadce',30,'stroke-linejoin="round"')+path(outline,'#087c79',14,'stroke-linejoin="round"')+
  [82,142].map(y=>dot(156,y,12,warm)+dot(156,y,8,'white')+dot(156,y,4,warm)).join('')+
  label(93,108,c('柱の','Insulating'),navy,15)+label(93,128,c('中心','core'),navy,15)+
  path('M165 74L198 46H230',warm,1.8)+label(320,38,c('突起の付け根','Near the base'),warm,16)+
  label(320,66,c('合計 約57%','Together ≈57%'),warm,18)+
  line(216,112,241,112,navy,1.7)+label(320,117,c('突起の部分','Protrusion'),navy,16)+
  label(320,146,c('1%未満','Below 1%'),navy,18)+
  label(214,220,c('しきい値での全電流  2 µA','Total current at threshold · 2 µA'),navy,16)
}
function qlcTail(c){
 const y=(x,m)=>183-124*Math.exp(-.5*((x-m)/44)**2)
 const points=(m,a,b)=>series(b-a+1,j=>(a+j)+','+y(a+j,m).toFixed(2)+' ')
 const shade=(m,a,b,col)=>'<polygon points="'+a+',183 '+points(m,a,b)+b+',183" fill="'+col+'"/>'
 return label(18,21,c('確率密度','Density'),navy,15,'start')+
  label(215,27,c('判定境界','Boundary'),navy,16)+line(215,36,215,191,navy,1.8,guide)+
  shade(149,215,391,sea)+shade(281,40,215,purple)+
  path('M'+points(149,40,391),sea,3)+path('M'+points(281,40,391),purple,3)+
  arrow(40,183,405,183,navy,2)+arrow(40,183,40,32,navy,2)+
  label(136,45,c('低い側','Low'),sea,16)+label(290,45,c('高い側','High'),purple,16)+
  label(221,222,c('しきい値電圧','Threshold voltage'),navy,16)
}

function wearWall(c){
 const trap=y=>'<path d="M136 '+(y-8)+'l8 8 -8 8 -8 -8Z" fill="'+warm+'"/>'
 const e=(x,y,col,ink)=>dot(x,y,11,col)+line(x-5,y,x+5,y,ink,2.5)
 return label(78,27,c('チャネル','Channel'),sea,16)+label(222,27,c('トンネル膜','Tunnel film'),navy,16)+label(360,27,c('蓄積膜','Storage'),purple,16)+
  box(20,46,116,158,sea,0)+box(136,46,170,158,'#dcecf4',0)+box(306,46,106,158,purple,0)+
  trap(61)+trap(122)+trap(190)+
  series(2,j=>e(64,92+66*j,'white',navy)+line(76,92+66*j,136,92+66*j,'white',3))+
  arrow(136,92,298,92,navy,3)+arrow(306,92,344,92,'white',3)+e(362,92,'white',purple)+
  arrow(136,158,204,158,warm,3)+e(221,158,warm,'white')+
  line(136,200,136,223,warm,1.8)+label(128,248,c('界面の欠陥','Interface trap'),warm,16)+
  line(221,173,221,211,warm,1.8)+line(221,211,291,225,warm,1.8)+label(307,248,c('膜の中の電子','Trapped electron'),warm,16)
}
function wearSpan(c){
 return label(140,24,c('消去後','Erased'),sea,16)+label(343,24,c('書き込み後','Programmed'),purple,16)+
  [144,340].map(x=>line(x,39,x,185,navy,1.5,guide)).join('')+
  [0,-1,1].map((j,k)=>{
   const a=144+40*j,b=a+196,y=61+52*k,col=j<0?warm:navy
   return label(11,y+6,['A','B','C'][k],col,18,'start')+line(a,y,b,y,col,5)+
    dot(a,y,8,sea)+dot(b,y,8,purple)+box(a+44,y-16,108,32,'white',2)+
    label(a+98,y+5,j===0?c('基準','Reference'):j<0?'−0.5 V':'+0.5 V',col,16)
  }).join('')+arrow(53,201,408,201,navy,2)+label(239,230,c('しきい値電圧','Threshold voltage'),navy,16)
}
function wearTail(c){
 const group=(x,y,high)=>[1,1,2,3,4,5,4,3,2,1,1].map((h,k)=>{
  const a=x+13*k,col=high?a<215?warm:purple:sea
  return series(h,j=>dot(a,y-j*13,5.4,col))
 }).join('')
 return [98,218].map((y,j)=>label(18,y-68,j?c('保存後','After storage'):c('書き込み直後','Just written'),navy,16,'start')+
  arrow(22,y+13,405,y+13,navy,1.7)+group(40,y,false)+group(j?193:249,y,true)).join('')+
  line(215,36,215,233,navy,1.7,guide)+label(215,24,c('境界','Boundary'),navy,16)+
  arrow(314,137,258,137,purple,3)+label(342,142,'−ΔV',purple,16)+
  path('M187 203L187 191H212V203',warm,2)+label(178,182,c('2個','2 cells'),warm,15)+
  label(215,264,c('しきい値電圧','Threshold voltage'),navy,16)
}

function hfOxygen(c){
 const cell=(x,opposed)=>label(x+92,26,opposed?c('打ち消し合う','Cancel'):c('足し合わさる','Add'),navy,17)+
  box(x,43,185,152,pale,6)+series(4,j=>{
   const y=61+j*38,sign=opposed&&j%2===1?-1:1
   return line(x+38,y,x+116,y,navy,1.3,guide)+dot(x+20,y,8,navy)+dot(x+134,y,8,navy)+dot(x+77,y+9*sign,7,warm)+
    arrow(x+158,y+sign*12,x+158,y-sign*12,purple,3)
  })
 return cell(14,false)+cell(230,true)+
  dot(47,220,8,navy)+label(66,226,'Hf / Zr',navy,16,'start')+dot(183,220,8,warm)+label(202,226,'O',navy,16,'start')+
  arrow(296,232,296,206,purple,3)+label(311,225,c('分極','Polarization'),purple,15,'start')
}
function hfAxis(c){
 const frame=(x,d)=>label(x+97,25,d?'60°':'0°',navy,17)+
  box(x,42,194,19,'#9aacbf',3)+box(x,199,194,19,'#9aacbf',3)+
  box(x+10,61,174,138,'#e6e3f5',0)+label(x+97,243,d?'17 µC/cm²':'34 µC/cm²',d?sea:purple,17)
 return frame(12,false)+frame(224,true)+arrow(109,181,109,79,purple,5)+
  line(267,181,267,71,navy,1.7,guide)+line(267,130,355.33,130,navy,1.4,guide)+
  arrow(267,181,355.33,130,purple,4.6)+arrow(267,181,267,130,sea,4.6)+
  path('M267 148A33 33 0 0 1 295.58 164.5',navy,1.6)+label(293,148,'θ',navy,17)
}
function hfThin(c){
 return dot(145,25,9,sea)+label(164,31,'Hf',navy,16,'start')+dot(249,25,9,purple)+label(268,31,'Zr',navy,16,'start')+
  [6,7].map((n,j)=>{
   const y=j*100+88
   return label(44,y+8,j?'3 nm':'5 nm',navy,16)+
    box(87,y-(j?21:35),330,j?42:70,pale,4)+series(10,k=>dot(108+k*32,y,11,k<n?sea:purple))+
    label(247,y+(j?50:58),j?'Hf 70%    /    Zr 30%':'Hf 60%    /    Zr 40%',navy,16)
  }).join('')
}

function frCell(c){
 const state=(j,x,down)=>{
  const col=down?purple:sea
  return label(x,25,[c('読む前','Before'),c('判定','Sense'),c('書き戻し','Restore')][j],navy,16)+
   box(x-57,43,114,30,j===2?warm:pale,4)+label(x,64,j===0?'BL  0 V':j===1?'BL  ↑':'BL  H',j===2?'white':navy,15)+
   line(x,73,x,144,navy,2.4)+line(x,93,x,122,navy,6)+line(x-11,93,x-11,122,sea,3)+
   line(x-41,107,x-11,107,sea,2)+label(x-44,112,'WL',sea,14,'end')+
   box(x-47,142,94,8,navy,1)+box(x-47,150,94,53,'#e8e6f6',0)+box(x-47,203,94,8,navy,1)+
   series(3,k=>arrow(x-27+k*27,down?159:193,x-27+k*27,down?193:159,col,3))+
   line(x,211,x,228,navy,2.4)+box(x-57,228,114,30,j===1?warm:pale,4)+
   label(x,249,j===1?'PL  H':'PL  0 V',j===1?'white':navy,15)+
   label(x,287,j===1?c('上向きに','Flipped'):c('下向き','Down'),col,16)
 }
 return state(0,71,true)+state(1,215,false)+state(2,359,true)+
  arrow(126,176,158,176,navy,2.4)+arrow(270,176,302,176,navy,2.4)
}
function frPulse(c){
 return line(54,200,406,200,navy,2)+arrow(54,202,54,24,navy,2)+label(33,25,'I',navy,17)+
  '<path d="M92 161L222 58L352 161Z" fill="#ffdfbe"/>'+
  path('M55 161H92L222 58L352 161H405',warm,3)+line(55,161,405,161,sea,3,guide)+
  label(222,40,c('1回目','First pulse'),warm,17)+label(282,187,c('2回目','Second pulse'),sea,16)+
  line(77,58,210,58,navy,1.3,guide)+arrow(83,107,83,58,navy,1.7)+arrow(83,107,83,161,navy,1.7)+
  label(121,94,'6 µA',navy,16)+label(222,138,'30 fC',warm,18)+
  line(92,200,92,222,navy,1.7)+line(352,200,352,222,navy,1.7)+
  arrow(187,218,92,218,navy,1.6)+arrow(257,218,352,218,navy,1.6)+label(222,223,'10 ns',navy,16)+label(401,218,'t',navy,17)
}
function frCylinder(c){
 const ellipse=(x,y,fill,col)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="32" ry="13" fill="'+fill+'" stroke="'+col+'" stroke-width="2"/>'
 return label(86,24,c('円筒','Cylinder'),navy,17)+label(294,24,c('側面を展開','Side unrolled'),navy,17)+
  ellipse(86,189,'#ceeae7',sea)+box(54,74,64,115,'#ceeae7',0)+line(54,74,54,189,sea,2)+line(118,74,118,189,sea,2)+
  ellipse(86,74,'#fce1ca',warm)+line(86,87,86,201,warm,2.4,guide)+
  line(54,49,118,49,navy,1.7)+line(54,45,54,55,navy,1.6)+line(118,45,118,55,navy,1.6)+label(132,54,'d',navy,16)+
  arrow(128,133,176,133,navy,2.5)+box(192,74,201,115,'#ceeae7',0)+
  path('M192 74H393V189H192Z',sea,2)+line(192,74,192,189,warm,2.4,guide)+line(393,74,393,189,warm,2.4,guide)+
  label(293,58,'πd',navy,17)+label(409,136,'h',navy,17)+label(293,139,'πdh',sea,20)+
  label(86,231,'π(d/2)²',warm,18)+label(293,231,c('電極と向き合う面','Facing the electrode'),sea,16)
}

function ftStack(c){
 const pair=(x,traps)=>{
  const minusDot=(u,v,col)=>dot(u,v,8,col)+line(u-4,v,u+4,v,'white',2)
  return label(x+95,25,traps?c('捕獲あり','With traps filled'):c('捕獲なし','No trapped charge'),navy,16)+
   box(x,43,190,28,navy,2)+label(x+95,63,c('ゲート','Gate'),'white',16)+
   box(x,71,190,79,'#e7e3f5',0)+box(x,150,190,29,'#f7e6cf',0)+box(x,179,190,80,'#d1edeb',1)+
   label(x+72,104,c('強誘電体','Ferroelectric'),purple,16)+arrow(x+151,79,x+151,118,purple,3)+
   series(6,k=>label(x+20+30*k,143,'+',purple,21))+
   (traps?series(3,k=>minusDot(x+49+46*k,164,warm)):label(x+95,170,c('界面層','Interfacial layer'),warm,15))+
   series(traps?3:6,k=>minusDot(x+(traps?49+46*k:20+30*k),197,sea))+
   label(x+95,245,c('シリコン','Silicon'),navy,16)
 }
 return pair(13,false)+pair(227,true)
}
function ftRead(c){
 const panel=(x,w)=>{
  const v=w?[0.1,0.9]:[0.45,0.55],X=t=>x+31+t*102
  return label(x+80,23,w?c('広い窓','Wide window'):c('狭い窓','Narrow window'),navy,16)+
   arrow(x,196,x+171,196,navy,1.8)+arrow(x,196,x,39,navy,1.8)+
   label(x+9,50,'I',navy,15,'start')+label(x+157,217,'V',navy,15)+
   line(x,123,x+167,123,navy,1.3,guide)+label(x+162,114,'1 µA',navy,14,'end')+
   v.map((t,k)=>{
    const a=X(t),col=k?purple:sea
    return path('M'+(a-29)+' 182Q'+(a-9)+' 181 '+a+' 123L'+(a+12)+' 42',col,3)+
     dot(a,123,4.5,col)+line(a,129,a,199,col,1.4,guide)+
     line(a,199,x+40+83*k,218,col,1.5)+label(x+40+83*k,238,t+' V',col,15)
   }).join('')+label(x+83,263,w?'W = 0.80 V':'W = 0.10 V',navy,16)
 }
 return panel(18,true)+panel(234,false)
}
function ftTwo(c){
 const row=(x,sw)=>label(x+94,24,sw?c('反転を測る','Switch'):c('方向を読む','Read'),navy,17)+
  box(x,163,188,57,'#d1edeb',2)+box(x+29,136,130,27,'#f7e6cf',0)+
  box(x+29,91,130,45,'#e7e3f5',0)+box(x+29,68,130,23,navy,2)+
  label(x+94,85,c('ゲート','Gate'),'white',14)+
  (sw?arrow(x+94,31,x+94,65,warm,3.4)+label(x+113,55,'I',warm,16,'start'):line(x+94,39,x+94,68,navy,1.8))+
  series(3,k=>arrow(x+59+35*k,97,x+59+35*k,129,purple,2.8))+
  (sw?series(3,k=>arrow(x+76+35*k,129,x+76+35*k,97,purple,2.8)):'')+
  box(x+3,163,34,31,sea,1)+box(x+151,163,34,31,sea,1)+label(x+20,184,'S','white',15)+label(x+168,184,'D','white',15)+
  (sw?line(x+20,194,x+20,206,navy,2)+line(x+20,206,x+168,206,navy,2)+line(x+168,206,x+168,194,navy,2):
   arrow(x+145,178,x+43,178,sea,3)+label(x+95,207,'I',sea,16))+
  label(x+94,247,sw?c('パルスを比較','Compare pulses'):c('しきい値を測る','Find the threshold'),navy,15)
 return row(14,false)+row(228,true)
}

function tjFaces(c){
 const panel=(x,on)=>{
  const e=(a,b)=>dot(a,b,7,sea)+line(a-4,b,a+4,b,'white',2)
  return label(x+95,23,on?c('オン','On'):c('オフ','Off'),navy,17)+
   box(x,36,190,30,navy,3)+label(x+95,57,'Ti','white',16)+box(x,66,190,49,'#d8eeec',0)+
   (on?'':box(x,90,190,25,'#f7dfbd',0))+
   label(x+24,85,'TiOₓ',navy,15)+series(5,k=>e(x+57+28*k,79))+
   (on?series(6,k=>e(x+24+28*k,102)):label(x+95,109,c('空乏層','Depletion'),warm,15))+
   box(x,115,190,111,'#e6e3f6',0)+
   series(6,k=>label(x+20+30*k,137,on?'+':'−',purple,21)+label(x+20+30*k,218,on?'−':'+',purple,21))+
   series(3,k=>arrow(x+23+29*k,on?191:148,x+23+29*k,on?148:191,purple,3))+
   label(x+136,175,'Y:HfO₂',purple,18)+box(x,226,190,32,navy,2)+label(x+95,248,'Pt','white',16)
 }
 return panel(13,true)+panel(227,false)
}
function tjWidth(c){
 const row=(y,off)=>{
  const end=off?351:315
  return box(90,y+34,225,53,'#d9eeeb',0)+(off?box(315,y+34,36,53,'#f7dfbd',0)+line(315,y+33,315,y+88,navy,1.3,guide):'')+
   label(14,y+22,off?c('オフ','Off'):c('オン','On'),navy,16,'start')+
   line(90,y+15,end,y+15,navy,1.6)+line(90,y+8,90,y+22,navy,1.6)+line(end,y+8,end,y+22,navy,1.6)+
   box(161,y+1,99,28,'#fff',0)+label(210,y+21,off?'3.48 nm':'3.00 nm',navy,16)+
   path('M15 '+(y+99)+' H90 V'+(y+34)+' H'+end+' V'+(y+99)+' H415',sea,3)+
   line(15,y+87,415,y+87,navy,1.4,guide)+label(201,y+67,'Φ = 1.7 eV',navy,16)+
   label(49,y+79,'Pt',navy,16)+label(387,y+79,'TiOₓ',navy,16)+
   (off?label(331,y+121,'+0.48 nm',warm,16):'')
 }
 return row(5,false)+row(134,true)
}
function tjPaths(c){
 const grid=series(100,k=>box(13+18*(k%10),52+18*Math.floor(k/10),16,16,k===44?sea:'#ddd9f3',2))
 return grid+label(102,27,c('分域の分布','Domain map'),navy,16)+label(102,255,'f = 0.01',sea,16)+
  label(317,27,c('電流の内訳','Current contributions'),navy,16)+
  line(225,60,408,60,navy,4)+line(225,191,408,191,navy,4)+
  arrow(269,67,269,130,sea,6)+arrow(364,67,364,130,purple,2)+
  label(269,155,'1%',sea,16)+label(364,155,'99%',purple,16)+
  label(269,178,'10',sea,17)+label(364,178,'0.99',purple,17)+
  arrow(317,195,317,226,navy,3)+label(317,255,'10 + 0.99 = 10.99',navy,16)
}

function mjPair(c){
 const panel=(x,a,b,t)=>{
  const magnet=(y,up)=>box(x,y,95,61,'#e6e3f6',2)+
   series(3,i=>arrow(x+18+29*i,up?y+49:y+12,x+18+29*i,up?y+12:y+49,purple,3))
  return label(x+46,22,t,navy,16)+magnet(45,a)+magnet(141,b)+
  box(x,106,95,35,'#f9e4ce',0)+label(x+47,130,'MgO',warm,17)+
  arrow(x+107,45,x+107,200,sea,a===b?5:1.8)+
  label(x+54,232,a===b?c('大電流','High current'):c('小電流','Low current'),sea,16)
 }
 return panel(13,true,true,c('平行','Parallel'))+panel(156,true,false,c('反平行','Antiparallel'))+panel(299,false,false,c('平行','Parallel'))+
  label(212,259,c('上が記録層、下が参照層','Storage above, reference below'),navy,15)
}
function mjCount(c){
 const panel=(x,ap)=>{
  const pair=(a,b)=>line(x+30,60+a*36,x+154,60+b*36,a===3?navy:warm,1.8)
  const link=ap?series(3,k=>pair(k,0)+pair(3,k+1)):series(3,k=>series(3,j=>pair(k,j)))+pair(3,3)
  return label(x+92,24,ap?c('反平行','Antiparallel'):c('平行','Parallel'),navy,17)+
   box(x+62,40,60,146,'#f4ede1',2)+link+
   series(4,k=>dot(x+30,60+k*36,8,k<3?warm:navy)+dot(x+154,60+k*36,8,k<(ap?1:3)?warm:navy))+
   label(x+92,214,ap?'3 × 1 + 1 × 3':'3 × 3 + 1 × 1',navy,16)+label(x+92,246,ap?'6':'10',sea,22)
 }
 return panel(14,false)+line(215,18,215,248,'#c7d6df',1)+panel(229,true)
}
function mjSym(c){
 const row=(y,ap)=>label(15,y+19,ap?c('反平行','Antiparallel'):c('平行','Parallel'),navy,16,'start')+
  box(13,y+30,116,90,'#e6e3f6',1)+box(129,y+30,171,90,'#f9e4ce',1)+box(300,y+30,117,90,'#e6e3f6',1)+
  label(43,y+52,'Fe',navy,16)+label(215,y+52,'MgO',navy,16)+label(329,y+52,'Fe',navy,16)+
  arrow(72,y+45,113,y+45,purple,3)+arrow(ap?400:359,y+45,ap?359:400,y+45,purple,3)+
  line(22,y+108,408,y+108,navy,1.2,guide)+label(70,y+89,'Δ₁',navy,18)+
  path('M21 '+(y+63)+'H129 Q181 '+(y+92)+' 300 '+(y+96),sea,3.4)+
  (ap?line(310,y+85,331,y+107,warm,3)+line(331,y+85,310,y+107,warm,3):
   line(300,y+96,410,y+96,sea,3.4)+label(357,y+85,'Δ₁',navy,18))
 return row(2,false)+row(133,true)
}

function stTorque(c){
 return label(103,24,c('入射するスピン','Incoming spin'),navy,17)+label(323,24,c('回転後の横成分','After precession'),navy,17)+
 line(213,20,213,248,'#c9d8de',1)+
 line(46,195,46,77,navy,1.4,guide)+line(46,77,170,77,navy,1.4,guide)+line(170,77,170,195,navy,1.4,guide)+
 arrow(46,195,46,43,purple,3)+label(27,59,'M',purple,18)+arrow(46,195,170,77,sea,3.3)+
 arrow(46,195,170,195,warm,3.4)+dot(46,195,4,navy)+
 label(109,224,c('横成分','Transverse'),warm,16)+
 series(8,k=>arrow(322,132,322+72*Math.cos(k*Math.PI/4),132+72*Math.sin(k*Math.PI/4),warm,2.6))+
 dot(322,132,7,purple)+dot(322,132,2.5,'white')+label(321,237,c('合計はゼロ','Sum = 0'),navy,16)
}
function stLayer(c){
 const ox=(x,y,w)=>box(x,y,w,13,'#efb87b',0)
 return label(102,25,c('形状を生かす','Shape'),navy,17)+label(321,25,c('界面を生かす','Interfaces'),navy,17)+
  ox(52,45,104)+box(52,58,104,152,'#e6e3f6',0)+ox(52,210,104)+
  series(3,i=>arrow(73+i*31,191,73+i*31,76,purple,3))+
  series(3,i=>ox(251,45+55*i,140)+box(251,58+55*i,140,42,'#e6e3f6',0)+series(4,k=>arrow(267+36*k,93+55*i,267+36*k,65+55*i,purple,2.7)))+
  ox(251,210,140)+label(104,251,'15 nm',navy,17)+label(321,251,'3 × 2 nm',navy,17)
}
function stTest(c){
 const trial=(x,y,t,a)=>box(x,y,105,55,'#e6e3f6',3)+
  arrow(x+21,y+43,x+21,y+12,purple,2.6)+arrow(x+44,y+(a?12:43),x+44,y+(a?43:12),purple,2.6)+label(x+79,y+35,t,navy,16)
 return label(74,26,c('確認','Verify'),navy,16)+label(212,26,c('書く','Write'),navy,16)+label(356,26,c('再確認','Check'),navy,16)+
 path('M16 115H49V95H96V115H173V46H251V115H329V95H376V115H414',sea,3.2)+
 label(74,79,c('弱','Low'),sea,15)+label(357,79,c('弱','Low'),sea,15)+label(211,80,c('強','High'),sea,17)+
 trial(19,170,'P',false)+
 line(124,198,155,198,navy,2)+line(155,160,155,235,navy,2)+
 arrow(155,160,261,160,sea,2.6)+arrow(155,235,261,235,warm,2.6)+
 label(209,151,c('成功','Success'),sea,15)+label(209,226,c('失敗','Failure'),warm,15)+
 trial(273,133,'AP',true)+trial(273,208,'P',false)
}

function soFork(c){
 const panel=(x,sot)=>{
  const stack=(y,h,col,t)=>box(x+32,y,126,h,col,1)+label(x+95,y+h/2+5,t,navy,15)
  return label(x+95,22,sot?'SOT':'STT',navy,18)+
   stack(73,38,'#d8e4f0',c('参照層','Reference'))+stack(111,31,'#f6e4cb','MgO')+
   stack(142,38,'#e4dff6',c('記録層','Storage'))+
   box(x+4,180,182,35,'#d4edec',2)+box(x+32,61,126,12,'#d4edec',1)+
   line(x+95,37,x+95,61,navy,2)+dot(x+95,37,5,navy)+
   arrow(x+44,48,x+44,198,sea,2.9)+
   (sot?arrow(x+175,190,x+15,190,warm,3.4)+arrow(x+44,202,x+8,202,sea,2.6)+
    dot(x+4,197,5,navy)+dot(x+186,197,5,navy):
    arrow(x+146,47,x+146,207,warm,3.4)+line(x+95,215,x+95,230,navy,2)+dot(x+95,230,5,navy))+
   label(x+95,260,sot?c('三端子','Three terminals'):c('二端子','Two terminals'),navy,16)
 }
 return panel(12,false)+panel(226,true)
}
function soAxes(c){
 return '<path d="M26 174H313L399 117H112Z" fill="#cbe7e6"/><path d="M26 174H313V204H26Z" fill="#99cac8"/><path d="M313 174L399 117V147L313 204Z" fill="#80b9bc"/>'+
  arrow(49,161,296,161,warm,3.5)+label(171,195,c('電流 x','Charge flow x'),navy,17)+
  arrow(178,143,178,24,sea,3.8)+label(158,57,c('スピン流 z','Spin flow z'),sea,16,'end')+
  arrow(178,143,278,77,purple,3.4)+label(285,69,c('スピン y','Spin y'),purple,17)+dot(178,143,5,navy)+
  label(214,243,c('スピンは電流にもスピン流にも直角','Spin is perpendicular to both flows'),navy,16)
}
function soTilt(c){
 const panel=(x,degrees,h)=>label(x,26,degrees+'°',navy,19)+
 box(x-94,126-h,188,2*h,'#cbe7e6',2)+
 '<g transform="translate('+x+' 126) rotate(-'+degrees+')"><ellipse rx="72" ry="30" fill="#e4e0f4" stroke="#6b51aa" stroke-width="2.5"/>'+
 arrow(-61,0,61,0,purple,3)+'</g>'+
 arrow(x-77,218,x+77,218,warm,3.3)+label(x,249,c('電流','Current'),warm,16)
 return panel(108,30,50)+panel(322,75,76)
}

function rrSites(c){
 const row=(y,empty)=>series(6,k=>{
  const x=50+66*k
  return k===empty?'<circle cx="'+x+'" cy="'+y+'" r="17" stroke="#b14a18" stroke-width="2.5" stroke-dasharray="5 3" fill="none"/>':dot(x,y,17,sea)+label(x,y+6,'O','#fff',16)
 })
 return label(215,24,c('移動前','Before'),navy,17)+row(57,3)+
  arrow(182,82,248,160,sea,3.4)+arrow(248,82,182,160,warm,3.4)+
  label(151,126,c('酸素イオン','Oxygen ion'),sea,16,'end')+label(279,126,c('酸素空孔','Vacancy'),warm,16,'start')+
  row(186,2)+label(215,232,c('移動後','After'),navy,17)
}
function rrBridge(c){
 const panel=(x,t,k)=>label(x,23,t,navy,17)+
  box(x-62,38,124,24,'#c5d7e6',1)+label(x,55,'TiN',navy,15)+
  box(x-62,62,124,32,'#cee8e2',0)+label(x,84,'TaOₓ',navy,16)+
  box(x-62,94,124,122,'#eaeafa',0)+box(x-19,k?94:128,38,k?122:88,k===2?'#f3bf8a':'#f7dfca',1)+
  series(k?9:6,r=>series(3,j=>dot(x-12+j*12,207-r*13,3.6,purple)))+
  (k===0?line(x-20,126,x+20,126,warm,2,guide)+label(x,115,'2–3 nm',warm,15):'')+
  box(x-62,216,124,24,'#c5d7e6',1)+label(x,233,'TiN',navy,15)
 return panel(76,'R1',0)+panel(215,'R4 / R5',1)+panel(354,'R8',2)+label(215,269,c('中央の層は HfOₓ  8.4 nm','Middle layer   HfOₓ   8.4 nm'),navy,16)
}
function rrHeat(c){
 return label(50,36,'ΔT',navy,16)+arrow(49,96,49,48)+
  path('M50 97C140 97 148 29 215 29S290 97 380 97',warm,3.8)+
  line(49,104,381,104,navy,1.5)+
  path('M82 97H348',warm,1.5,guide)+
  box(36,115,358,49,'#c2d9e7',1)+box(36,164,358,78,'#e7e4f6',1)+
  box(36,242,358,28,'#c2d9e7',1)+box(201,164,28,78,'#e6804a',1)+
  arrow(205,187,139,122,warm,3)+arrow(225,187,291,122,warm,3)+arrow(215,181,215,120,warm,3)+
  label(52,150,c('電極','Electrode'),navy,15,'start')+label(55,209,'HfOₓ',navy,17,'start')+
  line(225,205,258,205,navy,1.8)+label(267,210,c('導電路','Filament'),navy,16,'start')+
  label(215,262,c('下部電極','Bottom electrode'),navy,16)
}

function selPath(c){
 const branch=(x,y,ang,t,col)=>'<g transform="translate('+x+' '+y+') rotate('+ang+')">'+
  arrow(0,0,141,0,col,3.6)+box(36,-14,70,28,col,3)+
  '<g transform="translate(71 0) rotate('+(-ang)+')">'+label(0,6,t,'#fff',16)+'</g></g>'
 return branch(135,54,90,'R',sea)+branch(135,54,0,'r',warm)+branch(276,54,90,'r',warm)+branch(276,195,180,'r',warm)+
  dot(135,54,5,navy)+dot(276,54,5,navy)+dot(135,195,5,navy)+dot(276,195,5,navy)+
  label(131,28,c('上の行','Top row'),navy,16)+label(280,28,c('右の列','Right column'),navy,16)+
  label(131,229,c('左の列','Left column'),navy,16)+label(280,229,c('下の行','Bottom row'),navy,16)+
  arrow(53,54,127,54,navy,2.6)+label(34,60,'V',navy,18)+arrow(133,195,53,195,navy,2.6)+label(30,201,'0',navy,18)
}
function selGrid(c){
 return series(4,j=>{
  const x=107+84*j,y=61+57*j
  return label(48,y+6,j?'V/2':'V',navy,17)+line(72,y,391,y,navy,2)+
   label(x,23,j?'V/2':'0',navy,17)+line(x,31,x,263,navy,2)
 })+series(16,j=>{
  const a=Math.floor(j/4),b=j%4,x=107+84*b,y=61+57*a
  return dot(x,y,21,j===0?sea:a*b?pale:warm)+label(x,y+5,j===0?'V':a*b?'0':'V/2',a*b?navy:'#fff',15)
 })+arrow(107,258,107,286,sea,3.3)+label(130,281,c('読み出し電流','Sensed current'),sea,16,'start')
}
function selPair(c){
 const panel=(x,k)=>{
  const layer=(y,on,t)=>box(x-58,y,116,60,on?'#c4ebe4':pale,4)+label(x,y+23,t,navy,15)+
   label(x,y+47,on?c('低抵抗','Low R'):c('高抵抗','High R'),on?sea:navy,16)
  return label(x,23,[c('書く前','Before'),c('書き込み','Write'),c('戻した後','After')][k],navy,16)+
   line(x,49,x,224,navy,3)+dot(x,48,4,navy)+dot(x,224,4,navy)+
   layer(61,k===1,c('選択素子','Selector'))+layer(149,k>0,c('記録素子','Memory'))+
   label(x,256,k===1?'≈ −1.6 V':'0 V',navy,17)
 }
 return panel(71,0)+panel(215,1)+panel(359,2)+arrow(113,135,166,135,warm,2.8)+arrow(262,135,314,135,warm,2.8)
}

function pcPlug(c){
 const panel=(x,open)=>{
  const u=x+(open?-27:0),a=x+(open?21:0)
  return label(x,25,open?c('結晶が残る','Crystal bypass'):c('全面を覆う','Full coverage'),navy,17)+
   box(x-90,46,180,29,'#a9cada',1)+box(x-90,75,180,91,'#ddd7f3',1)+
   box(x-30,166,60,49,'#a9cada',1)+
   '<path d="M'+(u-45)+' 166a45 45 0 0 1 90 0Z" fill="#f1ae6e"/>'+
   label(x-77,98,'GST',purple,15,'start')+arrow(a,54,a,204,navy,open?4:1.7)+
   label(x,240,open?c('大きな電流','Larger current'):c('小さな電流','Smaller current'),navy,15)
 }
 return panel(108,true)+panel(322,false)
}
function pcPulse(c){
 return line(64,107,398,107,navy,1.5)+line(64,29,64,107,navy,1.5)+
  line(64,239,398,239,navy,1.5)+line(64,158,64,239,navy,1.5)+
  label(35,65,'V',navy,18)+label(35,193,'T',navy,18)+
  line(216,28,216,242,'#9aaec1',1.4,guide)+
  path('M67 104H94L104 40H216L342 104H396',warm,3.4)+
  path('M67 104H94L104 40H216L244 104H396',sea,3.3,guide)+
  path('M67 236H94C102 188 138 163 216 163C268 163 307 222 342 229S381 235 396 235',warm,3.4)+
  path('M67 236H94C102 188 138 163 216 163C242 163 245 210 266 223S344 236 396 236',sea,3.3,guide)+
  line(78,131,115,131,sea,3,guide)+label(125,136,c('速い','Fast fall'),sea,15,'start')+
  line(241,131,278,131,warm,3)+label(288,136,c('遅い','Slow fall'),warm,15,'start')+
  arrow(75,263,393,263,navy,2)+label(231,284,c('時間','Time'),navy,16)
}
function pcRim(c){
 const panel=(x,late)=>{
  const d=late?53:77
  return label(x,27,late?c('しばらく後','Later'):c('成長の初め','Early growth'),navy,17)+
   box(x-89,46,178,178,'#e1dbf3',3)+dot(x,135,d,'#fae8d2')+
   series(169,j=>{
    const a=j%13-6,b=Math.floor(j/13)-6,p=a*13,q=b*13
    const outer=Math.hypot(p,q)>d
    const inside=Math.hypot(p+13,q+13)<(late?24:9)||Math.hypot(p-24,q-18)<(late?19:7)
    const noise=outer||inside?0:3.8
    return dot(x+p+noise*Math.sin(23*j+1),135+q+noise*Math.sin(7*j),outer||inside?4:3,outer?purple:inside?sea:warm)
   })
 }
 return panel(105,false)+panel(325,true)+arrow(201,135,230,135,navy,2.6)
}

function drPair(c){
 const x=v=>48+v
 const levels=(y,t,a,b)=>label(15,y+4,t,navy,14,'start')+
  line(48,y,398,y,'#b0c9dd',1.8)+dot(x(a),y,8,sea)+dot(x(b),y,8,purple)+
  label(x(a),y-17,a,sea,16)+label(x(b),y-17,b,purple,16)
 return levels(54,'1 s',100,150)+levels(154,'10³ s',214,321)+
  line(x(125),14,x(125),76,warm,2.6,guide)+line(x(125),108,x(125),177,warm,2.6,guide)+label(x(125),99,'125',warm,15)+
  line(x(267),117,x(267),177,navy,2.6)+label(x(267),107,'267',navy,16)+
  arrow(48,202,404,202,navy,2)+series(4,j=>line(x(j*100),196,x(j*100),208,navy,1.6)+label(x(j*100),227,j*100,navy,15))+
  label(380,227,'kΩ',navy,16)
}
function drContact(c){
 const strip=(x,gap,t)=>box(x,45,gap+56,39,'#b3dfd7',2)+box(x,33,28,63,'#9cbadb',2)+box(x+gap+28,33,28,63,'#9cbadb',2)+
  line(x+28,23,x+gap+28,23,navy,1.5)+line(x+28,18,x+28,28,navy,1.5)+line(x+gap+28,18,x+gap+28,28,navy,1.5)+
  label(x+gap/2+28,70,t,navy,16)
 return strip(42,64,'L')+strip(220,128,'2L')+
  arrow(82,242,385,242,navy,2)+arrow(82,242,82,113,navy,2)+label(56,130,'R',navy,17)+label(392,267,'L',navy,17)+
  line(82,195,356,121,sea,3.2)+dot(82,195,5,warm)+label(53,200,'2R',warm,16,'end')+label(54,204,'c',warm,12,'start')+
  series(2,k=>{
   const x=82+116*(k+1),y=195-116*(k+1)*74/274
   return line(x,y,x,241,'#748ca3',1.5,guide)+dot(x,y,5,sea)+label(x,266,k?'2L':'L',navy,15)
  })
}
function drBond(c){
 const three=(y,x,even)=>line(62,y,368,y,navy,3.2)+
  series(3,k=>{
   const u=[62,x,368][k]
   return dot(u,y,21,k===1?purple:sea)+label(u,y+6,even?['Te','Cr','Te'][k]:['B','A','B'][k],'#fff',16)
  })+label((62+x)/2,y+35,even?'0.272 nm':c('短い','Short'),navy,16)+
   label((368+x)/2,y+35,even?'0.272 nm':c('長い','Long'),navy,16)
 return label(215,23,c('長短のある結合','Unequal bonds'),navy,17)+three(62,160,false)+
  label(215,148,c('非晶質 CrTe₃','Amorphous CrTe₃'),navy,17)+three(186,215,true)
}

function hmGrain(c){
 const band=(y,w,n)=>{let edge=''
  const cells=series(n,k=>{
   const count=360/w,b=count/2+(k%2?1:-1)*0.5,t=y+k*w
   const x=215+(b-count/2)*w
   edge+=(k?'H':'M')+x+(k?'':' '+t)+'v'+w
   return series(count,r=>{
    const a=35+r*w,h=a+w/2,q=t+w/2,z=w/7
    return box(a+1,t+1,w-2,w-2,r<b?'#c6e9e2':'#ddd9f0',w/7)+(r<b?dot(h,q,z,sea):line(h-z,q-z,h+z,q+z,purple,2.5)+line(h+z,q-z,h-z,q+z,purple,2.5))
   })
  })
  return cells+line(215,y-3,215,y+w*n+3,navy,2.3,guide)+path(edge,warm,3.3)
 }
 return label(215,22,c('大きな粒','Larger grains'),navy,16)+band(32,40,2)+
  label(215,143,c('小さな粒','Smaller grains'),navy,16)+band(154,24,4)
}
function hmHill(c){
 const trace=series(101,j=>(j?'L':'M')+(62+3*j)+' '+(182-130*Math.sin(j*Math.PI/100)**2))
 return arrow(53,182,399,182)+arrow(53,182,53,20)+label(30,26,'E',navy,18)+label(400,207,'θ',navy,18)+
  line(53,52,215,52,'#96b0c8',1.8,guide)+label(26,57,'KV',navy,16)+
  path(trace,sea,3.5)+label(212,32,c('障壁','Barrier'),warm,17)+
  series(3,k=>{
   const x=62+150*k
   return dot(x,k===1?52:182,4.5,warm)+label(x,211,k*90+'°',navy,16)+
    (k===0?arrow(x,165,x,114,purple,3):k===1?arrow(x-25,96,x+25,96,purple,3):arrow(x,114,x,165,purple,3))
  })+label(212,242,c('磁化の向き','Magnetization angle'),navy,16)
}
function hmLayer(c){
 return series(5,k=>{
  const y=29+k*43
  return line(41,y,268,y,pale,20)+series(6,j=>dot(44+40*j+17*(k%2),y,12,k%2?purple:sea))+
  label(299,y+6,k%2?'Pt':'Fe',navy,17)
 })+arrow(357,113,357,40,warm,3.5)+arrow(357,125,357,198,warm,3.5)+
 label(357,23,c('上','Up'),warm,16)+label(357,226,c('下','Down'),warm,16)
}
function hmWindow(c){
 return box(229,20,66,214,'#e2dff4',0)+box(247,20,48,214,'#b3e4d7',0)+
  label(34,45,'T',navy,18)+arrow(61,167,397,167,navy,2)+arrow(61,167,61,18,navy,2)+
  line(61,69,388,69,purple,1.7,guide)+line(61,120,388,120,purple,1.7,guide)+
  label(36,74,'T',navy,16)+label(47,79,'c',navy,12)+label(36,125,'T',navy,16)+label(47,130,'f',navy,12)+
  path('M65 153C110 153 111 30 162 30S216 59 229 69L295 120Q333 151 389 152',warm,3.4)+
  label(36,213,'H',navy,18)+path('M63 191H247V230H334V191H390',navy,3)+
  arrow(154,221,154,197,sea,2.8)+arrow(271,195,271,223,sea,2.8)+arrow(363,221,363,197,sea,2.8)+
  arrow(64,253,391,253,navy,1.7)+label(220,274,c('時間','Time'),navy,16)
}
function hmWidth(c){
 const panel=(y,w,t)=>label(215,y-27,t,navy,16)+box(215-w,y-17,2*w,34,'#f8dfc0',17)+
  box(176,y-17,78,34,'#a54a11',4)+label(215,y+5,'50 nm','#fff',16)
 return panel(60,186,c('周囲も広く加熱','Wide thermal spread'))+panel(151,106,c('周囲の加熱を抑制','Reduced spread'))+
  series(3,k=>line(59+156*k,k===1?170:39,59+156*k,181,navy,1.3,guide)+label(59+156*k,207,['−100','0','100 nm'][k],navy,16))+
  line(29,181,401,181,navy,2)
}

function mtWind(c){
 const reel=(x,k)=>dot(x,102,68,pale)+series(k?13:10,j=>'<circle cx="'+x+'" cy="102" r="'+(68-j*(k?3.6:4.7))+'" fill="none" stroke="'+(k?sea:purple)+'" stroke-width="2"/>')+
  dot(x,102,21,navy)+dot(x,102,8,'#fff')+label(x,21,k?'4.0 µm':'5.2 µm',k?sea:purple,18)
 return reel(105,0)+reel(325,1)+series(2,j=>{
  const y=196+35*j
  return label(16,y+17,j?'40 TB':'30 TB',navy,16,'start')+box(83,y,j?324:251,24,j?sea:purple,3)+
   label(94,y+17,j?'1,337 m':'1,035 m','#fff',16,'start')
 })
}
function mtLayers(c){
 return box(128,9,174,54,navy)+label(215,42,c('読み取りヘッド','Read head'),'#fff',17)+
  line(125,63,69,63,navy,1.5,guide)+arrow(88,64,88,104,warm,2)+
  label(101,88,c('すき間','Gap'),warm,15,'start')+arrow(286,86,401,86,sea,2.8)+label(267,91,c('走行','Motion'),sea,16,'end')+
  box(17,106,396,46,pale,0)+series(10,j=>{
   const x=37+j*39.5,a=j<5
   return box(x-16,119,32,19,a?sea:purple,4)+arrow(x,a?146:111,x,a?111:146,navy,2.6)
  })+box(17,152,396,32,'#f5d9bf',0)+label(215,174,c('非磁性の下地','Nonmagnetic underlayer'))+
  box(17,184,396,45,'#c0d1e1',0)+label(215,212,c('支持フィルム','Support film'),navy,17)
}
function mtTrack(c){
 return series(3,j=>box(134+j*56,6,50,77,j===1?sea:pale,3))+
  arrow(158,17,158,74,navy,2.4)+label(122,49,c('走行方向','Motion'),navy,16,'end')+
  box(202,36,26,30,warm,2)+line(190,84,25,144,navy,1.5,guide)+line(240,84,405,144,navy,1.5,guide)+
  label(215,128,'56.2 nm',navy,18)+box(25,145,380,49,'#f7dacb',3)+box(117,145,196,49,sea,2)+
  label(215,175,'29 nm','#fff',18)+label(71,175,'13.6',warm,16)+label(359,175,'13.6',warm,16)+
  label(215,220,c('読み取り幅','Reader'),sea)+label(71,220,c('余裕','Margin'),warm)+label(359,220,c('余裕','Margin'),warm)
}

function odWrite(c){
 return series(3,j=>{
  const x=72+j*143,k=j===1
  return label(x,24,[c('初期','Initial'),c('書いた後','Written'),c('消した後','Erased')][j],navy,16)+
   box(x-56,46,112,110,k?'#fae7d8':'#d7eeeb')+series(25,h=>dot(x-40+20*(h%5)+(k?6*Math.cos(h*3.7):0),
    61+20*Math.floor(h/5)+(k?6*Math.sin(h*2.9):0),5.6,k?warm:sea))+
   label(x,181,k?c('非晶質','Amorphous'):c('結晶','Crystal'),k?warm:sea,16)
 })+arrow(123,102,162,102,navy,2.5)+arrow(266,102,305,102,navy,2.5)+
  label(128,219,c('融解・急冷','Melt and quench'),warm,15)+label(313,219,c('再加熱','Reheat'),sea,15)
}
function odPaths(c){
 const b=(x,y,h,fill,t)=>box(x,y,189,h,fill,1)+label(x+95,y+h/2+6,t,navy,15)
 const ray=(x,y,d)=>arrow(x+10,40,x+48,98,navy,2.4)+arrow(x+48,98,x+89,40,sea,2.6)+
  line(x+48,98,x+81,y,warm,2.5)+line(x+81,y,x+117,98,warm,2.5)+arrow(x+117,98,x+d,40,warm,2.6)
 return label(108,23,c('積層試料','Disc stack'))+label(322,23,c('計算モデル','Model'))+
  b(13,98,44,'#d2e8f4','')+b(13,142,32,'#ffdfc9','')+b(13,174,44,'#d2e8f4','')+
  b(13,218,36,'#c1cdde',c('金属反射層','Metal reflector'))+
  b(228,98,76,'#d2e8f4','')+b(228,174,80,'#ffdfc9','GST')+ray(13,218,148)+ray(228,174,148)+
  label(161,126,c('誘電体','Film'),navy,14)+label(164,164,'GST',navy,15)+label(161,202,c('誘電体','Film'),navy,14)+
  label(381,143,c('膜','Film'),navy,15)
}
function odRead(c){
 return box(16,68,398,34,pale)+box(63,71,73,28,navy,12)+box(235,71,48,28,navy,12)+box(308,71,48,28,navy,12)+
  '<circle cx="296" cy="85" r="66" fill="#4acab9" fill-opacity=".23" stroke="'+sea+'" stroke-width="2"/>'+
  label(123,30,c('光点が移動','Spot moves'),sea,16)+arrow(69,47,201,47,sea,2.8)+
  line(28,168,406,168,navy,1.4,guide)+label(34,150,c('反射光','Reflected light'),navy,16,'start')+
  path('M23 168 C57 168 59 227 100 227 S146 168 185 168 C223 168 227 222 258 222 C279 222 281 201 296 201 S313 222 332 222 C363 222 371 168 409 168',purple,3.6)+
  arrow(296,154,296,195,warm,2)
}

function gsLayers(c){
 return box(18,75,394,157,'#dceef4',6)+series(5,r=>series(13,k=>dot(35+30*k,95+r*29,4,'#9ebaca')))+
  series(2,j=>{
   const x=j?305:125,y=j?182:95,col=j?purple:sea
   return label(x,23,j?c('奥の層','Deeper layer'):c('手前の層','Near layer'),col,17)+
    box(x-65,40,130,12,navy,6)+series(5,k=>line(x+27*(k-2),53,x,y,col,1.9))+
    dot(x,y,9,col)+line(x-30,y,x+30,y,col,1.6,guide)
  })
}
function gsMark(c){
 return label(215,26,c('偏光で向きを選ぶ','Orientation set by polarization'),sea,17)+
  series(8,j=>{
   const x=33+52*j,a=j*Math.PI/8
   return dot(x,72,23,'#dcf1ed')+line(x-15*Math.cos(a),72+15*Math.sin(a),x+15*Math.cos(a),72-15*Math.sin(a),sea,6,'stroke-linecap="round"')
  })+line(22,115,408,115,navy,1.2,guide)+
  label(215,147,c('光のエネルギーで強さを選ぶ','Strength set by pulse energy'),purple,17)+
  series(4,j=>dot(80+90*j,192,23,['#e5def8','#b8a8e6','#927acb',purple][j]))
}
function gsOven(c){
 return series(4,k=>label(106+89*k,22,(k+1)+' h',navy,16))+
  series(4,j=>{
   const y=50+31*j
   return label(10,y+5,(440+20*j)+' °C',navy,15,'start')+line(76,y,373,y,warm,3)+series(4,k=>dot(106+k*89,y,6,warm))
  })+line(20,172,410,172,navy,1,guide)+box(155,193,34,75,pale,2)+series(6,k=>dot(172,201+12*k,3.5,navy))+
  arrow(27,230,152,230,sea,3)+label(82,217,'405 nm',sea,16)+
  line(189,230,403,230,navy,1.6,guide)+arrow(189,230,392,190,purple,3)+
  label(311,256,c('回折光','Diffracted beam'),purple,16)+line(311,237,311,211,purple,1.2)
}

function imDefects(c){
 const panel=(x,k)=>{
  const seq=(pts,col)=>path('M'+pts.map(([a,b])=>(x+a)+' '+b).join('L'),col,2.5,guide)+pts.map(([a,b])=>dot(x+a,b,5,col)).join('')
  return label(x,23,k?c('分岐する経路','Branching paths'):c('細い経路','Narrow path'),navy,16)+
   box(x-92,38,184,178,pale,5)+box(x-92,38,184,31,navy,3)+box(x-92,185,184,31,navy,3)+
   label(x,59,c('電極','Electrode'),'#fff',15)+label(x,206,c('電極','Electrode'),'#fff',15)+
   series(13,j=>dot(x+73*Math.cos(j*2.2),85+((j*37)%88),3.8,'#adc5d7'))+
   (k?seq([[-60,69],[-51,94],[-34,112],[-20,140],[4,158],[12,185]],sea)+
    seq([[57,69],[45,92],[15,103],[-20,140]],sea)+seq([[-51,94],[-14,82],[15,103],[38,126],[4,158]],sea):
    seq([[1,69],[-4,90],[5,119],[-6,139],[6,156],[1,185]],warm))
 }
 return panel(108,0)+panel(322,1)
}
function imPair(c){
 return series(2,j=>{
  const x=205+145*j,y=73+83*j,col=j?warm:sea
  return label(x,22,j?c('負の列','Negative'):c('正の列','Positive'),col,17)+
   arrow(x,35,x,220,col,3)+label(x,248,j?'0.90 µA':'2.10 µA',col,18)+
   label(64,y-11,j?c('右','Right'):c('左','Left'))+label(64,y+15,j?'80 mV':'20 mV')+line(109,y,415,y,navy,2.8)
 })+series(4,k=>{
  const x=k%2?350:205,y=k<2?73:156
  return box(x-44,y-22,88,44,k%2?warm:sea,7)+label(x,y+6,k===0||k===3?'5 µS':'25 µS','#fff',17)
 })
}
function imPulse(c){
 return series(2,j=>{
  const y=j*111,w=j?240:60
  return label(46,y+50,'2 µA',navy,16)+box(95,y+28,w,47,j?'#c4e8e0':'#fad9ca',0)+
   path('M78 '+(y+75)+' H95 v-47 h'+w+' v47 H405',j?sea:warm,3)+
   label(95+w/2,y+19,j?'40 ns':'10 ns',navy,15)+label(369,y+54,j?'80 fC':'20 fC',j?sea:warm,16)+
   arrow(78,y+94,406,y+94,navy,1.8)
 })
}

function idCases(c){
 return label(273,21,c('今日','Today'),navy,17)+label(69,67,c('昨日','Yesterday'),navy,16)+
  series(2,j=>{
   const txt=j?c('不正解','Wrong'):c('正解','Correct')
   return label(204+140*j,51,txt,navy,16)+label(69,107+81*j,txt,navy,16)
  })+series(4,j=>{
   const x=139+(j%2)*140,y=66+Math.floor(j/2)*81
   return box(x,y,130,70,j===0||j===3?sea:warm,6)+label(x+65,y+44,[890,30,30,50][j],'#fff',23)
  })
}
function gdTemp(c){
 return series(2,j=>{
  const y=97+j*127,a=j?269:124,b=315
  return label(220,y-74,j?c('保管は同じ、読み取りだけ高温','Hot only during readout'):c('保管だけ高温、読み取りは同じ','Hot only during storage'),navy,16)+
   label(49,y-35,'65 °C',warm,15)+label(49,y+5,'25 °C',sea,15)+
   line(88,y-40,405,y-40,navy,1,guide)+line(88,y,405,y,sea,2.5,guide)+
   path('M88 '+y+'H'+a+'v-40H'+b+'v40H405',warm,2.7)+
   dot(375,y,6,sea)+(j?dot(292,y-40,6,warm):'')+
   label(374,y+24,c('測定','Read'),sea,14)+(j?label(290,y-17,c('測定','Read'),warm,14):'')
 })
}
function idMotif(c){
 const oct=(x,y,a)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+
  path('M0 -77L-64 -14L17 -27L64 14L-17 27L-64 -14L0 77L64 14L0 -77L-17 27L0 77',sea,2)+
  path('M0 -77L17 -27L0 77',sea,1.6,guide)+
  [[0,-77],[0,77],[-64,-14],[64,14],[-17,27],[17,-27]].map(([u,v])=>line(0,0,u,v,navy,1.4)+dot(u,v,8,sea)).join('')+
  dot(0,0,11,warm)+'</g>'
 return oct(86,91,15)+oct(209.6,123.8,-10)+oct(335.5,101.2,-35)+
  dot(32,211,8,warm)+label(60,217,'Cr')+dot(375,211,8,sea)+label(403,217,'Te')
}

function eiPaths(c){
 const block=(x,y,w,txt,col)=>box(x,y,w,42,col,4)+label(x+w/2,y+27,txt,'#fff',15)
 return block(16,10,111,c('外部メモリ','Memory'),navy)+arrow(128,31,170,31,sea,2.7)+
  block(173,10,110,c('重み','Weights'),sea)+arrow(228,53,228,74,sea,2.8)+
  block(16,77,94,c('入力','Input'),warm)+arrow(111,98,152,98,warm,2.6)+
  block(155,77,145,c('演算器','Processor'),navy)+arrow(302,98,337,98,warm,2.6)+block(340,77,76,c('出力','Output'),warm)+
  line(16,139,414,139,navy,1.3,guide)+
  block(16,183,94,c('入力','Input'),warm)+arrow(111,204,152,204,warm,2.6)+
  box(155,159,145,91,sea,4)+label(227,184,c('重みと演算','Weights + sum'),'#fff',16)+
  series(4,j=>line(171,194+j*13,283,194+j*13,'#b4eeed',1.7)+line(182+j*30,190,182+j*30,239,'#b4eeed',1.7))+
  arrow(302,204,337,204,warm,2.6)+block(340,183,76,c('出力','Output'),warm)
}
function eiCharge(c){
 return label(88,28,c('供給','Supplied'))+label(234,28,c('充電後','Charged'))+label(358,28,c('放電後','Discharged'))+
  box(25,59,126,122,navy,5)+label(88,110,c('電源から','Supply'),'#fff',16)+label(88,145,'100%','#fff',20)+
  arrow(153,93,177,93,sea,2.5)+arrow(153,151,177,151,warm,2.5)+box(180,59,108,60,sea,3)+box(180,121,108,60,warm,3)+
  label(234,95,'50%','#fff',18)+label(234,157,'50%','#fff',18)+
  arrow(290,92,307,92,warm,2)+arrow(290,151,307,151,warm,2)+box(310,59,96,122,warm,4)+label(358,127,'100%','#fff',19)+
  dot(93,219,8,sea)+label(111,225,c('電場','Field'),navy,16,'start')+dot(264,219,8,warm)+label(280,225,c('熱','Heat'),navy,16,'start')
}

function auNet(c){
 const gold='#e0a331',ox='#cfe1ef'
 return series(8,j=>{
  const a=j*Math.PI/4,rad=r=>[120+r*Math.cos(a),119+r*Math.sin(a)]
  return line(...rad(66),...rad(107),j===0?warm:j===4||j===5?sea:purple,16)
 })+[[0,0],[-18,51],[-43,-34],[-34,13],[-14,26],[5,44],[-25,-14],[-50,-5],[43,-39],[37,-23],[4,-48],[55,7],[24,26],[-52,20],[-29,-50],[21,2],[-9,-26],[38,11],[-35,48],[24,-53],[52,-15],[45,34],[14,-29],[-10,-58],[25,51],[5,18],[-19,3],[-36,30],[-3,59],[-26,-31]].map(([x,y])=>dot(120+x,119+y,8,gold)).join('')+series(3,j=>box(249,36+39*j,17,17,[sea,warm,purple][j],3)+label(275,50+39*j,[c('入力 × 2','Inputs × 2'),c('出力 × 1','Output × 1'),c('制御 × 5','Controls × 5')][j],[sea,warm,purple][j],16,'start'))+line(247,152,407,152,navy,1,guide)+series(6,j=>dot(267+24*j,179,11,gold))+box(246,191,170,26,ox,2)+label(331,210,'SiO₂ · 35 nm')+box(246,218,170,33,purple,3)+label(331,240,c('裏面ゲート','Back gate'),'#fff')+label(120,256,c('上面図','Top view'))
}
function auGap(c){
 return dot(106,92,64,'#e7b657')+dot(324,92,64,'#e7b657')+label(106,94,'Au',navy,24)+label(324,94,'Au',navy,24)+box(170,30,90,124,'#dcebe9',2)+series(6,j=>line(175,43+19*j,255,43+19*j,sea,2,guide))+arrow(105,114,165,114,navy)+arrow(105,114,47,114,navy)+label(106,141,'20 nm')+label(215,19,'~1 nm',sea)+line(69,217,362,217,navy,2)+series(32,j=>box(72+9*j,217-48*Math.exp(-.034*Math.min(90,Math.max(0,72+9*j-170))),6,48*Math.exp(-.034*Math.min(90,Math.max(0,72+9*j-170))),purple,1))+label(319,191,c('振幅','Amplitude'),purple)
}
function auLevel(c){
 const X=v=>56+330*v,Y=v=>209-154*v
 return arrow(56,209,408,209)+arrow(56,209,56,29)+label(56,19,'meV')+label(388,249,'q/e')+line(X(.5),49,X(.5),209,navy,1.6,guide)+series(3,j=>label(X(j/2),230,String(j/2)))+series(3,j=>label(36,Y(j/2)+6,String(j*4)))+series(2,j=>path('M'+X(0)+' '+Y(j)+' Q'+X(.5)+' '+Y(0)+' '+X(1)+' '+Y(1-j),j?warm:sea,4))+dot(X(.5),Y(.25),5,navy)+label(144,83,'n = 1',warm,18)+label(308,83,'n = 0',sea,18)+label(221,36,c('等エネルギー','Equal energies'),navy,15)
}

function axPoint(x,y,on){
 return dot(x,y,9,navy)+dot(x,y,7,on?sea:'#fff')
}
function axPlane(c){
 return series(2,k=>{
  const x=50+209*k
  return label(x+60,26,k?'XOR':'AND',navy,18)+box(x,63,120,120,pale,0)+arrow(x,183,x,42)+arrow(x,183,x+149,183)+label(x-19,53,'Q')+label(x+144,205,'P')+(k?line(x,63,x+120,183,sea,3)+line(x,183,x+120,63,navy,3):line(x+31,47,x+138,154,warm,3,guide))+series(4,j=>{
   const p=j%2,q=j>>1,a=x+120*p,b=183-120*q
   return axPoint(a,b,k?p!==q:p&&q)+label(a+(p?-24:23),b+(q?6:25),String(p)+q)
  })
 })
}
function axOrder(c){
 const X=v=>90+v*4
 return series(3,j=>{
  const y=44+j*74,t=[60,0,28][j],h=[78,44,14][j]
  return label(9,y-6,['AND','XOR ?','XOR'][j],navy,16,'start')+label(9,y+16,['0','−34','−64'][j],purple,15,'start')+line(90,y,410,y,navy,2)+(t?line(X(t),y-25,X(t),y+25,warm,3,guide)+label(X(t),y-29,t,warm,14):'')+series(4,i=>{
   const x=X([10,42,46,h][i]),off=i===1?-13:i===2?13:0
   return line(x,y,x+off,y+(i===3?16:-14),navy,1.3)+dot(x,y,4,i===3?purple:navy)+axPoint(x+off,y+(i===3?16:-14),j?i===1||i===2:i===3)+label(x+off,y+(i===3?37:-25),['00','01','10','11'][i],navy,14)
  })
 })+arrow(90,238,418,238)+series(5,j=>label(X(20*j),258,j*20,navy,14))+label(41,244,'pA')
}
function axPeak(c){
 return series(2,j=>{
  const y=109+127*j,X=v=>93+v*51,Y=v=>y-67*Math.exp(-1.6*(v-3)**2)
  return label(37,y-32,j?'XOR':'AND',navy,17)+arrow(88,y,415,y)+arrow(88,y,88,y-90)+label(75,y-76,'I')+label(410,y-9,'q')+path(series(91,k=>(k?'L':'M')+X(k/15)+' '+Y(k/15)),purple,3)+series(3,k=>{
   const v=k+1+j
   return axPoint(X(v),Y(v),v===3)+label(X(v)+(v===2?-14:v===4?13:0),Y(v)-17,['00','10, 01','11'][k],navy,15)
  })
 })
}

function dvCouple(c){
 return series(2,k=>{
  const x=108+k*214
  return label(x,24,c('試料 ','Device ')+(k?'B':'A'),navy,18)+box(x-79,40,158,34,navy)+label(x,63,'+20 mV','#fff',17)+series(3,j=>line(x+(j-1)*17,78,x+(j-1)*17,133,purple,k?5:2,guide))+dot(x,150,30,'#e9b759')+label(x,156,k?'+5 mV':'+2 mV',navy,15)+label(x,213,'Cⱼ / CΣ = '+(k?'0.25':'0.10'),purple,17)
 })+line(215,19,215,223,navy,1,guide)
}
function dvPaired(c){
 return box(16,51,398,114,pale,7)+series(20,j=>{
  const x=34+j*19,a=j<8,b=j<7||j>=8&&j<17
  const point=(y,ok)=>ok?dot(x,y,7,sea):box(x-7,y-3,14,6,warm,1)
  return line(x,76,x,140,a===b?'#acbdca':navy,a===b?1:2)+point(76,a)+point(140,b)
 })+label(215,33,c('共通の電圧','Common settings')+'   8 / 20',navy,18)+label(215,192,c('個別に調整','After tuning')+'   16 / 20',navy,18)+box(20,96,390,25,pale,1)+label(88,114,c('維持 7','Kept 7'),navy,14)+label(167,114,'−1',warm,16)+label(262,114,'+9',sea,16)+label(376,114,c('残り 3','Fail 3'),navy,14)+label(215,222,c('改善 9個　悪化 1個','9 gained, 1 lost'),purple,16)
}
function dvMix(c){
 return label(20,28,c('先に平均すると','Averaging first'),navy,17,'start')+label(20,149,c('素子ごとに60回試すと','60 attempts on each device'),navy,17,'start')+series(2,j=>{
  const y=43+j*122
  return box(20,y,291,26,pale,4)+box(20,y,291*(j?.606835:.812338),26,j?sea:warm,4)+label(332,y+21,j?'61%':'81%',j?sea:warm,22,'start')+label(20,y+54,j?'(95.39% + 25.97%) / 2':'(5% + 0.5%) / 2 → 2.75%',navy,16,'start')
 })+line(18,114,410,114,navy,1,guide)
}

function pnCell(c){
 return series(3,j=>{
  const x=12+141*j,r=[52,33,15][j]
  return label(x+62,27,[c('急冷後','Quenched'),c('途中','Partway'),c('発火時の例','At firing')][j],navy,15)+box(x,51,124,15,navy,2)+box(x,66,124,114,'#bde2d9',0)+box(x+49,180,26,33,navy,1)+series(80,k=>dot(x+8+12*(k%10),75+14*Math.floor(k/10),3.3,sea))+'<path d="M'+(x+62-r)+' 180a'+r+' '+r+' 0 1 1 '+2*r+' 0Z" fill="'+purple+'"/>'+series([24,12,3][j],a=>{
   const t=(a*2.399)%Math.PI,l=r*.87*Math.sqrt((a+1)/[24,12,3][j])
   return dot(x+62+l*Math.cos(t),179-l*Math.sin(t),2.6,'#eddffd')
  })
 })+arrow(49,237,381,237,sea)+label(215,257,c('短い加熱を繰り返す','Repeated short heating pulses'),sea,15)
}
function pnTime(c){
 return label(22,24,c('温度上昇','Temperature rise'),warm,16,'start')+label(22,142,c('結晶の割合','Crystalline fraction'),sea,16,'start')+series(2,j=>arrow(34,102+126*j,406,102+126*j))+series(4,j=>line(66+84*j,32,66+84*j,227,'#96abbb',1.4,guide))+path('M35 101'+series(4,j=>'H'+(66+84*j)+'l6 -62'+series(28,k=>'L'+(72+84*j+2.6*k)+' '+(101-62*Math.exp(-k/4.6)))),warm,3)+path('M35 224'+series(4,j=>'H'+(66+84*j)+'l9 -'+[11,17,27,15][j])+'H399',sea,3)+label(380,250,c('時間','Time'))
}
function pnOrigins(c){
 return box(23,20,15,15,sea,2)+label(45,33,c('界面から','Interface'),navy,16,'start')+box(218,20,15,15,purple,2)+label(240,33,c('内部の核から','New nuclei'),navy,16,'start')+series(2,j=>{
  const y=69+75*j,f=j?.35:.54
  return label(15,y+25,[50,70][j]+' nm',navy,16,'start')+box(88,y,320*f,40,sea,0)+box(88+320*f,y,320*(1-f),40,purple,0)+label(88+160*f,y+26,[54,35][j]+'%','#fff',18)+label(248+160*f,y+26,[46,65][j]+'%','#fff',18)
 })
}

function swRead(c){
 return label(47,99,'0.1 V',navy,17)+line(47,110,47,166,navy,3)+line(47,110,47,55,navy,3)+series(2,j=>{
  const y=j?166:55,color=j?purple:sea
  return line(47,y,118,y,color,3)+box(95,y-21,95,42,color)+label(142,y+6,j?'10 µS':'12 µS','#fff',18)+arrow(190,y,291,y,color,3)+label(238,y-11,j?'1.0 µA':'1.2 µA',color,16)+line(291,y,291,111,navy,3)
 })+dot(291,111,21,navy)+label(291,118,'−','#fff',25)+arrow(312,111,406,111,warm,3)+label(363,98,'+0.2 µA',warm,17)+label(142,21,c('プラス側','Positive'),sea,15)+label(142,207,c('マイナス側','Negative'),purple,15)
}
function swError(c){
 const marks=['000000','012340','000040','000400','004000','040000','000000']
 return series(42,k=>{
  const x=k%6,y=Math.floor(k/6)
  return box(16+29*x,29+29*y,27,27,['#fff','#fff','#e0e5eb','#8c9daa',navy][+marks[y][x]],2)
 })+path('M40 54h97v35H40Z',warm,3)+line(137,54,204,35,warm,1.7,guide)+line(137,89,204,205,warm,1.7,guide)+label(269,34,'x',navy,18)+label(363,34,'Δw',navy,18)+series(3,j=>{
  const y=71+j*56
  return box(208,y-19,36,36,navy,3)+box(210,y-17,32,32,['#fff','#e0e5eb','#8c9daa'][j],2)+label(269,y+4,['0','0.1','0.5'][j])+arrow(296,y,320,y,sea)+label(365,y+5,['0','0.004','0.020'][j],sea,18)
 })+label(315,234,c('修正量','Weight update'),sea,16)
}
function swIon(c){
 return box(92,18,246,40,purple)+label(215,44,c('書き込み電極','Write gate'),'#fff',17)+box(92,60,246,84,'#e2ddf3',2)+label(215,107,c('電解質','Electrolyte'),purple)+series(2,j=>{
  const x=j?303:127
  return arrow(x,j?139:72,x,j?72:139,purple,3)+dot(x,105,8,purple)
 })+box(43,146,344,43,sea)+label(215,174,c('酸化タングステン','Tungsten oxide'),'#fff',17)+series(2,j=>box(j?341:39,130,50,75,navy,3))+arrow(66,216,366,216,sea,3)+label(215,242,c('読み出し電流','Read current'),sea,16)
}

function stBundle(c){
 const events=[[37,131,234],[50,165,320],[80,200,300],[80,200,300],[80,200,300],[80,200,300],[80,200,300],[112,188,268],[96,216,316]]
 return label(222,20,c('入力の時刻','Input spike times'),navy,16)+series(3,j=>box(53+events[2][j]-6,28,28,205,'#e5e3f3',0))+
 series(9,j=>{
  const y=40+22*j+(j===8?9:0),color=j===8?warm:j>1&&j<7?sea:navy
  return label(46,y+5,j===8?c('出力','Out'):j+9,color,15,'end')+line(53,y,405,y,'#c4d3de',1.3)+events[j].map(x=>line(x+53,y-9,x+53,y+8,color,4)).join('')
 })+arrow(53,247,405,247)+label(230,263,c('時間','Time'),navy,14)
}
function stPulse(c){
 return box(186,12,52,220,'#ffdfc6',0)+series(3,j=>line(53,[50,120,197][j],405,[50,120,197][j],'#aabccc',1.5,guide))+
 label(30,55,'A',sea,18)+label(30,125,'B',purple,18)+label(31,202,'A−B',warm,17)+
 path('M53 50H82V70H134V30H290V50H405',sea,3)+path('M53 120H186V140H238V100H394V120H405',purple,3)+path('M53 197H82V217H134V177H186V157H238V197H290V217H394V197H405',warm,3)+
 label(286,149,'+1.2 V',warm,16)+label(331,32,'+0.6 V',sea,15)+label(126,138,'−0.6 V',purple,15)+line(56,237,405,237,navy,1.8)+series(7,k=>label(82+52*k,255,String(k),navy,15))+label(46,256,'ms',navy,14)
}
function stPatch(c){
 return series(2,k=>{
  const x=38+220*k
  return label(x+67,23,k?'6 / 16':'4 / 16',navy,18)+series(16,j=>box(x+34*(j%4),34+34*Math.floor(j/4),31,31,[0,5,9,15,...k?[6,7]:[]].includes(j)?sea:'#d4dfef',3))+
  label(x+67,197,k?'5 µS':'4 µS',sea,20)
 })+arrow(181,101,243,101,warm,3)+path('M324 66H393V102H324Z',warm,2.8,guide)
}

function fvFirst(c){
 const counts=[1,4,6,4,1],cum=[1,5,11,15,16],u=j=>80+73*j,v=n=>218-10*n
 return box(38,12,22,13,sea,2)+label(68,25,c('初回','First firing'),sea,16,'start')+line(219,18,248,18,warm,3)+dot(234,18,4,warm)+label(255,24,c('累積','Cumulative'),warm,16,'start')+
 series(5,k=>line(44,v(k*4),408,v(k*4),k?'#c6d4df':navy,1.4)+label(29,v(k*4)+5,k*4,navy,14))+
 series(5,j=>box(u(j)-20,v(counts[j]),40,counts[j]*10,sea,2)+label(u(j),239,j+2,navy,16))+
 series(4,j=>line(u(j),v(cum[j]),u(j+1),v(cum[j+1]),warm,3))+series(5,j=>dot(u(j),v(cum[j]),5,warm))+
 label(u(2),99,'11',warm,17)+label(u(2),191,'6','#fff',18)+label(225,262,c('入力した発数','Input pulse number'),navy,15)
}
function fvRaster(c){
 return series(2,k=>{
  const rows=k?['11001001','00111010','01010101','10100110']:Array(4).fill('10100110')
  return label(118+200*k,26,k?c('入れ替わる','Membership varies'):c('同じ4個','Same four'),k?purple:sea,16)+
  series(32,j=>dot(39+200*k+22*(j%8),54+32*Math.floor(j/8),9,rows[Math.floor(j/8)][j%8]==='1'?(k?purple:sea):'#cfdeeb'))+
  series(8,j=>label(39+200*k+22*j,180,j+1,navy,14))
 })+line(216,38,216,163,'#a6bacb',1.4)+series(4,j=>label(13,59+32*j,j+1,navy,14))
}
function fvAxes(c){
 return label(329,23,'A − B',navy,16)+box(107,10,18,12,sea,2)+label(139,23,'A',sea,17)+box(175,10,18,12,purple,2)+label(207,23,'B',purple,17)+
 series(3,j=>{
  const x=[.5,.6,.6][j],y=[.5,.4,.6][j],h=38+j*64
  return label(91,h+24,[c('基準','Start'),c('入力','Signal'),c('共通','Shared')][j],navy,16,'end')+box(109,h,200*x,17,sea,2)+box(109,h+22,200*y,17,purple,2)+label(124+200*x,h+14,x,sea,14)+label(124+200*y,h+36,y,purple,14)+label(333,h+26,(x-y).toFixed(1),navy,19)
 })+line(273,36,273,209,'#a3bacc',1.5)
}

function fmOxide(c){
 return series(2,j=>{
  const x=j*226+16
  return label(x+85,25,j?c('電場を切った後','Field off'):c('電場をかける','Field on'),navy,17)+box(x,41,171,17,navy,2)+box(x,58,171,115,'#e1ebf4',1)+box(x,173,171,17,navy,2)+series(20,r=>{
   const h=x+21+32*(r%5),v=74+Math.floor(r/5)*27
   return (j?[1,8,10,14,17]:[10,15,16,18,19]).includes(r)?dot(h,v,9,warm)+dot(h,v,6,'#fff'):dot(h,v,7,sea)
  })
 })+arrow(194,115,234,115,navy,3)+dot(38,212,7,sea)+label(54,218,c('酸素','Oxygen'),sea,16,'start')+dot(254,212,9,warm)+dot(254,212,6,'#fff')+label(271,218,c('空孔','Vacancy'),warm,16,'start')
}
function fmCurve(c){
 const X=t=>54+t*2.3,Y=x=>210-162*x
 return series(3,k=>line(54,Y(k/2),404,Y(k/2),k?'#c8d6e0':navy,1.5)+label(36,Y(k/2)+5,k/2,navy,14))+label(30,24,'µA',navy,15)+line(54,39,54,210,navy,1.6)+line(54,Y(.1),405,Y(.1),warm,1.8,guide)+label(379,Y(.1)-6,'0.1',warm,15)+
 series(2,k=>{
  const a=k?.5:1,h=X(50*Math.log(a/.1)),color=k?purple:sea
  return path('M'+Array.from({length:151},(_,j)=>X(j)+' '+Y(a*Math.exp(-j/50))).join(' L'),color,3)+dot(h,Y(.1),5,color)+line(h,Y(.1),h,222,color,1.8)+label(h,239,k?'80':'115',color,16)
 })+label(53,235,'0',navy,15)+label(396,235,'150',navy,15)+label(219,264,c('経過時間 (ms)','Elapsed time (ms)'),navy,16)+label(241,35,'1 µA',sea,16)+label(341,35,'0.5 µA',purple,16)
}
function fmMix(c){
 return label(69,30,c('入力の順','Input order'),navy,16)+label(270,30,c('最後の値の内訳','Final contributions'),navy,16)+
 series(2,k=>{
  const y=53+70*k,w=k?[.5,1.5,1]:[1,1,1]
  return series(3,j=>{
   const color=[sea,purple,warm][j],x=159+w.slice(0,j).reduce((p,q)=>p+q,0)*72
   return dot(25+j*42,y+20,17,color)+label(25+j*42,y+26,(k?[2,3,1]:[4,2,1])[j],'#fff',17)+box(x,y,w[j]*72-1,40,color,2)+label(x+36*w[j],y+26,w[j],'#fff',16)
  })+arrow(130,y+20,150,y+20)+label(402,y+26,'3',navy,20)
 })+label(215,201,c('直前の状態の半分が残る','Half of the previous state remains'),navy,16)
}

function nlGrid(c){
 return arrow(50,200,50,13)+arrow(50,200,257,200)+label(29,25,'b',navy,18)+label(259,222,'a',navy,18)+line(62,190,238,14,navy,1.6,guide)+
 series(3,j=>label(92+j*56,223,j+1)+label(30,165-j*56,j+1))+
 series(9,k=>{
  const j=k%3,l=Math.floor(k/3),x=92+j*56,y=160-l*56
  return j===l?dot(x,y,12,navy)+dot(x,y,8,'#fff'):dot(x,y,11,j<l?sea:warm)
 })+series(3,j=>dot(279,60+j*46,9,[sea,navy,warm][j])+(j===1?dot(279,106,6,'#fff'):'')+label(297,66+j*46,[c('強くなる','Rise'),c('同じ','Same'),c('弱くなる','Fall')][j],navy,16,'start'))
}
function nlPath(c){
 return label(214,23,c('一拍分の遅れ','One interval of delay'),navy,17)+arrow(12,92,81,92,navy,3)+path('M84 92H344M84 92V45H344V92',navy,4)+dot(84,92,7,sea)+dot(344,92,7,navy)+arrow(345,92,415,92)+
 box(190,34,26,22,sea,3)+label(203,51,'1','#fff',16)+box(190,81,26,22,purple,3)+label(203,98,'2','#fff',16)+
 box(238,125,62,89,'#e0e8f6',4)+series(2,k=>label(110,155+43*k,k?c('長い道','Long path'):c('短い道','Short path'),navy,16,'end')+line(128,150+43*k,397,150+43*k,'#90a4b9',1.5)+
 series(2,j=>box(157+(j+k)*92,135+43*k,40,29,j?purple:sea,4)+label(177+(j+k)*92,155+43*k,j+1,'#fff',16)))+arrow(129,223,400,223,navy,2)+label(265,244,c('到着時刻','Arrival time'),navy,15)
}
function nlMix(c){
 const det=(x,y)=>box(x,y,62,34,navy)+label(x+31,y+22,c('検出','Read'),'#fff',16)
 return label(21,25,c('光を先に重ねる','Combine the light first'),navy,17,'start')+arrow(20,60,84,60,sea,4)+label(54,49,'3',sea,15)+arrow(160,60,96,60,purple,4)+label(129,49,'−3',purple,15)+label(186,66,'= 0',navy,18)+arrow(216,60,250,60)+det(256,43)+arrow(323,60,369,60)+label(392,67,'0',warm,20)+
 line(15,94,414,94,'#cdd8e4',1.5)+label(21,120,c('電流を後で足す','Add the currents after detection'),navy,17,'start')+
 series(2,j=>label(38,154+40*j,j?'−3':'3',j?purple:sea,16)+arrow(64,149+40*j,105,149+40*j)+det(110,132+40*j)+arrow(177,149+40*j,220,149+40*j)+label(245,155+40*j,'9',navy,17)+line(263,149+40*j,303,169,navy,2.4))+
 dot(308,169,16,navy)+label(308,175,'+','#fff',18)+arrow(327,169,365,169)+label(392,176,'18',warm,20)
}

function mpTexture(c){
 const radial=series(8,j=>{
  const a=j*Math.PI/4,x=Math.cos(a),y=Math.sin(a)
  return arrow(110+43*x,127+43*y,110+69*x,127+69*y,sea,3)
 })
 return label(110,25,c('膜の上から','Top view'))+label(324,25,c('直径に沿う断面','Side view'))+
 box(18,37,184,180)+dot(110,127,72,'#fff')+dot(110,127,42,'#ffe1cd')+
 series(4,j=>label(110+73*(j%2?1:-1),133+(j<2?-70:70),'⊙',navy,21))+label(110,136,'⊗',warm,28)+radial+
 box(223,117,201,20,pale,3)+box(287,117,73,20,'#ffe1cd',3)+
 series(9,j=>{const x=231+j*23,a=Math.PI*(1-Math.cos(j*Math.PI/4))/2,dx=(j<4?-1:1)*Math.sin(a)*13,dy=Math.cos(a)*31
 return arrow(x-dx,127+dy,x+dx,127-dy,Math.abs(dy)<5?sea:dy<0?warm:navy,2.7)})+
 label(324,75,c('表','Top'),navy)+label(324,193,c('裏','Bottom'),navy)
}
function mpProbe(c){
 return label(102,25,c('基板の断面','Cross section'))+label(316,25,c('薄膜の上面','Top view'))+
 box(16,76,171,106,'#d8eeeb',0)+box(16,68,171,8,navy,0)+box(16,182,171,8,navy,0)+
 label(102,56,c('磁性膜','Magnetic film'))+arrow(42,87,42,170,sea,3.5)+label(116,115,'PMN–PT',navy,17)+
 label(116,147,c('電場 E','Field E'),sea)+label(102,219,'0 – 450 V',sea,17)+
 box(211,105,206,44,pale,2)+box(286,55,56,145,pale,2)+
 series(3,j=>dot(295+j*19,120+(j%2)*13,6,sea))+
 box(288,51,52,9,purple,2)+box(288,195,52,9,purple,2)+
 line(340,55,392,55,purple,2)+line(392,55,392,199,purple,2)+line(340,199,392,199,purple,2)+
 dot(392,127,21,purple)+label(392,133,'V','#fff',18)+label(242,94,'0.5 mA',warm)+
 arrow(221,127,280,127,warm,3.4)+label(313,229,c('ホール電圧','Hall voltage'),purple)
}
function mpEqual(c){
 return box(15,15,163,139)+box(252,15,163,139)+dot(96.5,84,51,warm)+
 series(4,j=>dot(333.5+(j%2?32:-32),84+(j<2?-32:32),25.5,warm))+
 label(215,94,'=',navy,32)+label(96,179,'1 × π (100 nm)²',navy,17)+label(334,179,'4 × π (50 nm)²',navy,17)
}

function rlRead(c){
 return label(95,24,c('測定した波形','Voltage trace'))+
 box(10,37,174,140,pale)+line(23,162,172,162,navy,1.5)+
 path('M23 153Q36 148 44 88C49 46 63 40 88 78Q110 106 132 111.6T170 135',sea,3.2)+
 line(88,78,88,162,navy,1.5,guide)+line(132,111.6,132,162,navy,1.5,guide)+
 dot(88,78,5,navy)+dot(132,111.6,5,navy)+label(99,61,'5 mV',navy,15)+label(148,98,'3 mV',navy,15)+
 label(97,201,c('時刻','Time')+' →')+
 arrow(193,110,220,110,navy,2.5)+label(321,24,c('重みの組','Weight pairs'))+
 box(230,37,186,74,'#d8eeeb')+label(323,62,'(+½, +½)',sea,17)+label(323,94,c('平均','Mean')+'   4 mV',navy,18)+
 box(230,121,186,74,'#f9e8dc')+label(323,146,'(−1, +1)',warm,17)+label(323,178,c('差','Change')+'   −2 mV',navy,18)
}
function rlBand(c){
 const col=j=>[navy,sea,purple,warm][j%4]
 return label(104,23,c('スピン波','Spin waves'))+label(327,23,c('周波数帯','Frequency band'))+
 box(11,42,184,180,pale)+
 series(6,j=>path('M'+(29+j*3)+' '+(122-j*13)+'Q'+(45+j*18)+' 131 '+(29+j*3)+' '+(140+j*13),sea,2))+
 box(22,100,7,62,warm,2)+label(103,68,'YIG',navy,14)+
 series(7,j=>box(138,57+j*22,26,6,navy,2)+label(179,65+j*22,String(j+1),navy,13))+
 arrow(201,127,228,127,sea,3)+
 series(8,j=>label(247+j*22,48,String(j+1),col(j),14))+
 series(7,k=>series(8,j=>box(238+j*22,54+k*22,18,14,col(j),2)))+
 label(103,245,c('検出位置 1〜7','Detectors 1–7'))+label(324,235,'7 × 8 = 56',navy,19)
}
function rlTurn(c){
 return label(109,23,c('結晶内 109°','In the crystal · 109°'))+label(324,23,c('上から見た分極','Top view'))+
 path('M38 36L122 60L180 114V210L96 186L38 132ZM38 36L96 90L180 114M96 90V186','#8096a9',1.6)+
 path('M38 132L122 156L180 210M122 60V156','#8096a9',1.5,guide)+
 path('M87.2 125.8A22 22 0 0 1 113.45 101.45',navy,2)+
 arrow(109,123,122,60,sea,4)+arrow(109,123,38,132,warm,4)+dot(109,123,4,navy)+
 label(110,231,c('二成分が反転','Two signs flip'),navy,14)+
 box(243,45,162,162,pale,2)+line(324,126,253,197,sea,2.4,guide)+line(324,126,395,197,warm,2.4,guide)+
 arrow(324,126,395,55,sea,4)+arrow(324,126,253,55,warm,4)+dot(324,126,4,navy)+
 path('M311 113L324 100L337 113',navy,2)+label(324,89,'90°',navy,18)+label(324,231,c('面内の二つの軸','In-plane axes'),navy,14)
}

function rodLengths(c){
 const rod=(x,y,fill)=>box(x,y,43,19,fill,3)+line(x+3,y+4,x+40,y+4,'#ffffff',2)
 return label(215,31,c('実験に使用した長さ','Length tested'))+rod(39,52,sea)+label(168,68,'1.25 cm',sea,19)+label(335,68,'3.35 W',sea,19)+
 arrow(215,84,215,120)+label(252,108,'× 8',warm,19)+
 series(8,j=>rod(39+44*j,136,j?navy:sea))+label(215,185,c('10 cm に換算','Scaled to 10 cm'))+label(215,215,'26.8 W',navy,21)
}
function calorimeter(c){
 return box(12,98,406,162,'#c9e6f4')+box(91,57,244,183,'white',12)+
 box(104,112,218,115,'#c9eee6')+path('M97 53V233H329V53',navy,5)+
 box(202,32,21,177,'#586c87',2)+label(212,23,'Pd')+
 path('M146 53V130L163 140V208H263V140L280 130V53',sea,4)+
 series(5,j=>path('M162 '+(144+j*13)+'q50 16 102 0',sea,3))+
 label(145,43,'Pt',sea)+label(280,43,'Pt',sea)+
 path('M117 63V171l8 5-16 7 16 7-16 7 8 5V213H135V63',warm,3)+
 line(55,79,115,134,warm,1.8)+label(48,69,c('ヒーター','Heater'),warm,15)+
 line(305,73,305,180,purple,4)+dot(305,180,7,purple)+line(305,73,354,55,purple,1.7)+
 label(366,43,c('温度計','Probe'),purple)+label(306,207,'T',purple,18)+
 series(4,j=>dot(179+j%2*9,126-15*j,3+j%2,'#4898ab'))+
 label(50,225,c('水槽','Bath'))+label(376,225,c('水槽','Bath'))+label(213,281,c('重水を含む電解液','Heavy water electrolyte'),sea)
}
function gasPaths(c){
 const cell=x=>box(x,96,164,105,'#cae5f4',2)+path('M'+x+' 43v158h164V43',navy,4)+
 box(x+22,114,12,72,sea,1)+box(x+130,114,12,72,purple,1)+
 series(4,j=>dot(x+44+j%2*8,154-j*15,5,sea))+series(2,j=>dot(x+120-j*8,139-j*24,5,purple))+
 label(x+28,178,'−','white',15)+label(x+136,178,'+','white',15)
 return cell(22)+cell(244)+label(104,26,c('槽の外へ','Gas escapes'))+label(326,26,c('槽内で再結合','Recombination'))+
 arrow(66,101,66,66,sea)+arrow(142,101,142,66,purple)+label(66,55,'D₂',sea,18)+label(142,55,'O₂',purple,18)+
 arrow(288,103,304,77,sea)+arrow(364,103,348,77,purple)+label(326,66,'D₂O',navy,18)+
 arrow(326,78,326,139,warm)+label(326,166,c('発熱','Heat'),warm)+label(104,231,'f = 1')+label(326,231,'f = 0')
}
function neutronCell(c){
 const flare=(x,y)=>series(8,j=>{
  const a=j*Math.PI/4
  return line(x+7*Math.cos(a),y+7*Math.sin(a),x+14*Math.cos(a),y+14*Math.sin(a),warm,2)
 })+dot(x,y,5,'#f69b2d')
 return box(151,46,128,49,'#ceebed',0)+path('M150 19V96H280V19',navy,3)+
 box(177,23,11,59,'#8593a5',1)+box(241,23,11,59,'#bd8619',1)+
 label(88,36,c('陰極','Cathode'))+label(88,58,'Ti / Pd',sea)+line(121,49,176,49,sea,2)+
 label(343,36,c('陽極','Anode'))+label(343,58,'Au',warm)+line(253,49,309,49,warm,2)+
 label(215,69,'D₂O')+label(215,88,c('＋塩類','+ salts'),navy,14)+
 box(73,121,284,126,'#d1e9f5',15)+
 series(3,j=>box(139+74*j,121,8,126,purple,1))+
 series(2,j=>box(9+354*j,138,58,92,navy,9)+label(38+j*354,190,'PMT','white',16))+
 path('M177 75L159 154L194 195L213 166',sea,3,guide)+label(151,112,'n',sea,19)+
 flare(159,154)+flare(213,166)+arrow(148,161,68,183,warm,2)+arrow(228,171,362,190,warm,2)+
 label(178,225,c('液体','Liquid'),navy,15)+line(291,244,291,263,purple,2)+
 label(293,284,c('⁶Li ガラス','⁶Li glass'),purple)+label(98,284,c('PMT：光電子増倍管','PMT: light sensor'),navy,15)
}
function neutronTiming(c){
 return box(12,10,194,100,'#d5edf9')+box(222,10,196,100,'#ede6f9')+
 label(109,34,c('液体内の衝突','Recoil in liquid'),navy,16)+label(320,34,c('ガラスでの捕獲','Capture in glass'),purple,16)+
 dot(48,68,11,sea)+label(48,73,'n','white',14)+arrow(63,68,95,68,sea)+
 dot(107,68,10,warm)+arrow(118,64,162,48,warm)+label(177,53,'p',warm,17)+
 path('M111 76L149 93H237L266 74',sea,2.3,guide)+label(188,84,'n',sea)+
 dot(281,69,19,purple)+label(281,74,'⁶Li','white',15)+arrow(302,64,355,51,purple)+arrow(302,74,355,89,purple)+label(380,56,'T',purple)+label(380,94,'⁴He',purple)+
 box(103,151,252,117,'#fbedd6',0)+label(230,140,c('20 µs 以内','Within 20 µs'),warm)+
 line(103,148,103,267,warm,1.4,guide)+line(355,148,355,267,warm,1.4,guide)+
 label(47,188,c('液体','Liquid'),sea,15)+label(47,249,c('ガラス','Glass'),purple,15)+
 path('M82 194H103L108 157Q114 191 138 194H401',sea,3)+
 path('M82 254H264Q270 199 277 212Q285 246 319 254H401',purple,3)+
 arrow(82,278,401,278)+label(244,300,c('検出時刻','Detection time'),navy,15)
}
function normalisation(c){
 // Illustrative spectrum: a local peak on 0.44 B. Match its integral to 0.02 B.
 const bins=Array.from({length:345},(_,j)=>j)
 const bg=bins.map(j=>32+155*Math.exp(-j/158))
 const peak=bins.map(j=>Math.abs(j-140)<39?Math.cos((j-140)*Math.PI/78)**2:0)
 const sum=arr=>arr.reduce((a,b)=>a+b,0)
 const scale=0.02*sum(bg)/sum(peak)
 const curve=(a,signal)=>bins.map(j=>(j?'L':'M')+(55+j)+' '+(140-a*bg[j]-(signal?scale*peak[j]:0)).toFixed(2)).join('')
 const panel=(y,full)=>{
  const shade=(x,w)=>box(x,42,w,98,'#c9e8e2',0)
  return '<g transform="translate(0 '+y+')">'+
   label(119,26,full?c('全範囲で一致','Match full range'):c('山の両脇で一致','Match sidebands'),sea,17)+
   label(332,26,full?'a = 0.46':'a = 0.44',navy,17)+
   (full?shade(55,344):shade(104,51)+shade(235,51))+
   path('M55 40V140H404',navy,1.6)+
   path(curve(0.44,true),sea,3.4)+
   path(curve(full?0.46:0.44,false),warm,2.6,guide)+
   label(28,94,c('計数','Count'),navy,14)+label(221,160,c('チャンネル','Channel'),navy,15)+'</g>'
 }
 return panel(0,true)+panel(178,false)
}
function equalArea(c){
 const grid=(x,y,w,h)=>box(x,y,w,h,'#cff0e8',0)+series(w/22+1,j=>line(x+22*j,y,x+22*j,y+h,sea,1.4))+series(h/22+1,j=>line(x,y+22*j,x+w,y+22*j,sea,1.4))
 const rod=(x,y,w,r)=>box(x,y-r,w,r*2,'#a8c8df',0)+
 '<ellipse cx="'+x+'" cy="'+y+'" rx="'+r*.32+'" ry="'+r+'" fill="#a8c8df"/>'+
 '<ellipse cx="'+(x+w)+'" cy="'+y+'" rx="'+r*.32+'" ry="'+r+'" fill="'+navy+'"/>'+
 line(x+4,y-r*.53,x+w-r*.4,y-r*.53,'white',2)
 return label(112,26,c('展開した側面','Lateral surface'),sea)+label(324,26,c('丸めた円柱','Cylinder'),navy)+
 grid(24,70,176,66)+grid(68,170,88,132)+
 arrow(210,103,238,103)+arrow(177,236,238,236)+
 rod(250,103,155,9.25)+rod(288,236,77.5,18.5)+
 label(326,69,'d',navy,18)+label(326,141,'V',navy,18)+
 label(326,194,'2d',navy,18)+label(326,284,'2V',navy,18)
}
function loadingProbes(c){
 return box(113,126,203,122,'#d4edf4',0)+path('M112 68V249H317V68Z',navy,3)+
 box(104,59,222,12,navy,2)+box(158,110,18,113,'#7a8fa6',2)+box(262,134,10,85,warm,2)+
 path('M162 172H61V146M169 205H38V146',sea,2.3)+
 box(17,102,67,45,'#d6ebe8')+label(50,132,'R',sea,20)+
 label(52,86,c('抵抗','Resistance'),sea,14)+label(167,106,'Pd')+
 path('M244 90V31H334',purple,2.3)+dot(359,31,24,'#e8e1fa')+path('M343 35A16 16 0 0 1 375 35',purple,2)+arrow(359,34,368,20,purple,2)+
 label(359,78,c('圧力','Pressure'),purple,15)+
 label(171,45,c('密閉槽','Sealed cell'))+label(284,105,c('気相','Gas'))+
 series(4,j=>dot(186+j%2*13,181-j*17,4,sea))+
 series(5,j=>dot(167,128+j*19,3.5,'#fff1ac'))+
 series(4,j=>dot(256-j%2*10,175-j*15,4,warm))+
 arrow(204,181,178,181,sea,2)+arrow(210,133,210,91,sea,2)+
 label(216,280,c('電解液','Electrolyte'),navy)
}
function heatStorage(c){
 const cell=(x,up)=>'<g transform="translate('+x+' 0)">'+
  label(98,27,up?c('入力を上げた直後','After a step up'):c('入力を下げた直後','After a step down'))+
  box(38,94,120,108,up?'#d4e6f5':'#f7d2ad',12)+box(52,108,92,80,'#ffffff',6)+
  path('M78 115v10l40 9-40 9 40 9-40 9 40 9v10',warm,3)+
  arrow(98,46,98,89,navy,up?7:2)+label(131,70,c('入力','In'),navy,14)+
  arrow(98,206,98,248,warm,up?2:7)+label(131,231,c('出力','Out'),warm,14)+
  (up?arrow(70,147,42,147,sea,3)+arrow(126,147,154,147,sea,3):arrow(49,175,73,202,sea,3)+arrow(149,175,124,202,sea,3))+
  label(98,278,up?c('容器に蓄熱','Storing energy'):c('容器から放熱','Releasing energy'),sea)+'</g>'
 return cell(7,true)+line(215,38,215,280,navy,1,guide)+cell(222,false)
}
function matchedCells(c){
 const cell=(x,y)=>box(x,y,58,80,'#cdeeed',4)+path('M'+x+' '+(y-12)+'v92h58v-92')+box(x+11,y-15,8,77,navy,1)+box(x+39,y-15,8,77,sea,1)+series(4,j=>dot(x+25+5*(j%2),y+10+j*12,3,sea))
 const heat=x=>series(3,j=>path('M'+(x+j*13)+' 69q-8 -7 0 -14t0 -14',warm,3))+label(x+13,27,c('熱','Heat'),warm)
 const sensor=x=>box(x-30,205,60,14,purple,3)+line(x,160,x,204,purple,2.5,guide)+dot(x,180,4,purple)+label(x,242,c('検出器','Detector'),purple)
 return line(214,18,214,250,navy,1,guide)+cell(32,97)+heat(48)+cell(121,97)+sensor(150)+cell(295,97)+heat(311)+sensor(324)+label(106,276,c('別々の槽','Separate cells'))+label(323,276,c('同じ槽','Same cell'))
}
function powerAreas(c){
 const axes=(y,deficit)=>arrow(64,y,401,y)+arrow(64,y+28,64,y-69)+label(31,y-44,'+0.20',warm,15)+label(45,y+5,'0')+
 box(320,y-48,64,48,'#f6c7a1',0)+path('M320 '+y+'v-48h64v48',warm,2)+label(352,y-19,'+360 J',navy,15)+
 (deficit?box(64,y,256,12,'#8bd3ce',0)+path('M64 '+y+'v12h256v-12',sea,2)+label(31,y+19,'−0.05',sea,15)+label(186,y+33,'−360 J',sea):line(64,y,320,y,sea,3))+
 label(320,y+25,'2')+label(383,y+25,'2.5')+label(187,y-30,deficit?'E = 0 J':'E = 360 J')
 return label(67,24,'ΔP (W)')+axes(110,false)+axes(242,true)+label(334,298,c('時間 (h)','Time (h)'))
}
function gasLedger(c){
 return box(117,72,196,174,'#e6eff6')+box(117,152,196,94,'#b8e4e3',0)+path('M117 72h196v174H117Z')+
 box(109,63,212,14,navy,2)+box(185,169,61,62,'#839eb7',3)+label(216,206,'Pd','#fff',19)+
 series(5,j=>dot(143+j*35,98+23*(j%2),5,purple))+label(275,146,c('気相','Gas'))+
 box(14,86,49,112,'#d7e7f5',17)+box(28,72,20,19,navy,3)+path('M38 72V42H157V65',sea,3)+arrow(157,46,157,90,sea)+
 box(361,110,54,89,'#d7e7f5',12)+box(378,91,20,21,navy,3)+path('M278 90V42H388V94',warm,3)+arrow(388,73,388,126,warm)+
 label(88,26,c('補充','Refill'),sea)+label(334,26,c('採取','Sample'),warm)+
 path('M85 145L180 119',purple,2.5,guide)+arrow(163,123,180,119,purple)+label(85,170,c('外気','Air'),purple,15)+
 line(215,170,215,105,purple,2.5,guide)+arrow(215,117,215,104,purple)+label(215,272,c('金属から放出？','Release from metal?'),purple)
}
function foilSides(c){
 return box(14,48,199,157,'#e7ecf6')+box(244,48,172,157,'#c8ecea')+box(211,38,36,177,'#7893af',2)+
 label(98,28,c('加速したイオン','Accelerated ions'))+label(229,28,'Pd')+label(337,28,c('重水','Heavy water'),sea)+
 series(3,j=>arrow(54,90+37*j,212,90+37*j,warm,3)+dot(51,90+37*j,6,warm)+label(29,96+37*j,'D⁺',warm))+
 series(4,j=>dot(222+j%2*14,70+36*j,5,sea)+arrow(345,70+36*j,249,70+36*j,sea)+dot(357,70+36*j,6,sea))+
 path('M215 91L153 57L67 57',purple,2.2,guide)+dot(67,57,6,purple)+label(46,62,'n',purple)+
 label(101,236,c('ビーム側','Beam side'),warm)+label(330,236,c('電解槽側','Cell side'),sea)
}
function nheBoundary(c){
 const tank=x=>box(x,86,116,120,'#c4e9e9',2)+path('M'+x+' 63v143h116V63')+box(x-5,59,126,9,navy,2)+box(x+47,67,22,119,'#788ea2',2)+label(x+58,121,'Pd','#fff',14)+
 series(2,j=>box(x+14+j*80,95,8,87,sea,1))
 return tank(43)+tank(258)+label(101,29,c('温度計','Thermometer'),warm)+path('M101 36V85',warm,4)+dot(101,88,6,warm)+
 path('M228 46V222H405V46',sea,8)+arrow(228,40,228,85,navy,3)+arrow(405,86,405,38,navy,3)+dot(228,125,7,purple)+dot(405,125,7,purple)+
 label(249,27,c('入口','Inlet'),sea)+label(385,27,c('出口','Outlet'),sea)+arrow(275,222,338,222,navy)+
 label(101,259,c('電極の温度','Electrode temperature'))+label(316,259,c('水の温度差','Water ΔT'))
}
function nheGrains(c){
 const texture=(x,a)=>series(5,j=>line(x+10+j*11,93,x+10+j*11+a,138,'#789cb0',2))
 const face=(x,crack)=>box(x,68,170,117,'#dee9f2',0)+path('M'+x+' 68h170')+path('M'+(x+70)+' 68l14 44 -17 36 8 37M'+(x+84)+' 112l56 19 30 -15M'+(x+140)+' 131l-12 54',navy,2.2)+
 texture(x,6)+series(5,j=>line(x+97+j*13,81,x+86+j*13,106,sea,2))+series(3,j=>line(x+84,152+8*j,x+123,159+8*j,sea,2))+
 (crack?path('M'+(x+70)+' 65l14 47 -11 26',warm,6)+path('M'+(x+109)+' 68q20 -34 40 0',warm,4)+series(3,j=>line(x+8+j*13,69,x+24+j*13,85,warm,2.8)):'')
 return face(20,false)+face(238,true)+label(105,30,c('結晶粒','Grains'))+label(367,29,c('膨れ','Blister'),warm)+arrow(352,34,365,48,warm,2)+
 label(105,230,c('粒界','Boundary'))+arrow(101,211,91,155,navy,2)+label(282,230,c('粒界の割れ','Crack'),warm)+arrow(286,211,312,141,warm,2)+
 label(262,29,c('すべり帯','Slip bands'),warm)+arrow(261,36,259,66,warm,2)
}
function nheHeater(c){
 const split=(x,a,b)=>box(x,60,55,a*14,'#fad2ae',0)+box(x,60+a*14,55,b*14,'#92d8d1',0)+label(x+27,65+a*7,a+' W')+label(x+27,65+a*14+b*7,b+' W')+label(x+27,224,'10 W')
 return label(96,29,c('配分を変える','Rebalance'))+split(23,8,2)+split(115,4,6)+arrow(81,135,110,135)+
 box(27,245,17,17,'#fad2ae',1)+label(100,260,c('ヒーター','Heater'))+box(27,275,17,17,'#92d8d1',1)+label(100,290,c('電解','Electrolysis'))+
 line(196,14,196,294,navy,1,guide)+label(313,29,c('試験用ヒーター','Test heater'),purple)+
 box(238,66,150,132,'#d5e6f1')+box(254,80,118,103,'#fff')+path('M279 60V92l-14 9 28 10 -28 10 28 10 -14 8v27',purple,3)+
 box(336,61,15,104,sea,1)+label(344,122,'Pt','#fff',13)+arrow(305,114,328,114,warm)+arrow(305,137,328,137,warm)+
 label(313,230,'+0.2 W × 2 h',purple,18)+label(313,267,'1,440 J',navy,21)
}
function nhePaths(c){
 const view=(x,more)=>box(x,60,168,147,'#d2eaef',3)+box(x+24,75,120,117,more?'#f6f8fb':'#91a4b8',5)+
 box(x+40,87,88,93,'#fff2dc')+box(x+73,77,22,91,'#cb652c',3)+series(more?3:1,j=>{const y=more?104+j*24:128;return arrow(x+70,y,x+7,y,warm,2.5)+arrow(x+98,y,x+161,y,warm,2.5)})+
 label(x+84,236,more?c('熱流が増す','More heat flow'):c('熱流は同じ','Same heat flow'),sea)
 return label(108,32,c('発熱が増す','More power'),warm)+label(322,32,c('熱抵抗が増す','Higher resistance'))+view(24,true)+view(238,false)
}
function hydrogenFeed(c){
 const host=(x,name)=>box(x,156,174,77,'#d6e2ed',3)+series(2,k=>series(5,j=>dot(x+18+34*j,173+36*k,14,'#96b3c9')))+label(x+87,257,name)
 return host(20,'Pd')+host(236,'Ni')+box(20,35,174,121,'#d3eeee',2)+label(107,24,c('重水','Heavy water'))+
 dot(100,77,16,'#a34d26')+label(100,83,'O','#fff')+series(2,j=>dot(79+j*42,92,13,sea)+label(79+j*42,97,'D','#fff',14))+
 arrow(79,108,79,135,sea)+dot(79,146,8,sea)+arrow(83,153,89,187,sea)+dot(89,191,6,sea)+
 arrow(158,186,158,126,navy)+label(158,116,'e⁻')+
 label(323,24,c('水素ガス','Hydrogen gas'))+line(309,65,337,65,purple,4)+
 series(2,j=>dot(309+j*28,65,13,purple)+label(309+j*28,70,'H','#fff',14)+arrow(310+j*26,84,288+j*69,131,purple)+dot(288+j*69,146,8,purple))+
 arrow(288,154,305,185,purple)+dot(305,191,6,purple)
}
function nickelLocations(c){
 return series(3,k=>series(7,j=>dot(53+j*54,97+53*k,22,'#b5cadc')+dot(46+j*54,89+53*k,7,'#dbe7f1')))+
 series(3,j=>dot(80+108*j,76,7,sea))+dot(134,123,7,purple)+dot(296,176,7,purple)+
 label(146,28,c('表面に吸着','Adsorbed'),sea)+arrow(154,37,185,65,sea)+
 label(245,256,c('内部の隙間','Interstitial site'),purple)+arrow(261,237,293,186,purple)+dot(351,45,7,sea)+label(377,51,'H',sea)+label(377,102,'Ni')
}
function nickelWall(c){
 return box(37,55,356,168,'#e0eaf2',18)+path('M50 55H380Q393 55 393 68V210Q393 223 380 223H50Q37 223 37 210V68Q37 55 50 55Z',navy,8)+
 box(77,119,276,40,'#91afbf',8)+series(8,j=>path('M'+(90+35*j)+' 102q13 -37 28 0M'+(90+35*j)+' 176q13 37 28 0',warm,5))+
 label(205,145,c('ニッケル棒','Nickel rod'))+label(122,26,c('加熱コイル','Heater coil'),warm)+path('M105 35V84',purple)+dot(105,84,5,purple)+
 label(330,26,c('外壁','Wall'))+line(330,34,330,55,purple)+dot(330,55,6,purple)+dot(75,139,6,purple)+
 arrow(117,116,117,61,warm)+arrow(258,203,258,240,warm)+arrow(354,139,407,139,warm)+label(299,261,c('外への熱流','Heat out'),warm)
}
function reflectedLight(c){
 const sample=(x,bright)=>box(x,146,166,78,bright?'#d5e1ee':'#b8d5d1',4)+
 series(3,j=>series(6,k=>dot(x+16+k*27,159+j*26,12,bright?'#fff':'#668c98')))+
 series(3,j=>arrow(x+13+32*j,53,x+45+32*j,141,purple,3.4))+
 series(bright?2:1,j=>arrow(x+111-32*j,141,x+146-32*j,67,sea,2.8))+
 series(bright?1:2,j=>arrow(x+45+32*j,148,x+45+32*j,201,warm,3))+
 label(x+83,251,bright?c('ジルコニア','Zirconia'):c('金属を含む粉末','Metal composite'))
 return sample(22,true)+sample(241,false)+label(58,31,c('入射光','Incident'),purple)+label(157,31,c('反射光','Reflected'),sea)+label(318,31,'793 nm',purple)+label(345,283,c('吸収','Absorbed'),warm)
}
function nihoniumFormation(c){
 const nuclide=(x,y,r,t,color=navy)=>dot(x,y,r,color)+label(x,y+5,t,'white',16)
 return nuclide(59,64,28,'⁷⁰Zn',sea)+nuclide(212,64,43,'²⁰⁹Bi')+arrow(94,64,161,64,sea)+
 label(58,119,'Z = 30')+label(213,132,'Z = 83')+arrow(264,63,303,63)+nuclide(359,64,48,'²⁷⁹Nh*',warm)+
 label(360,137,c('励起状態','Excited'),warm)+path('M358 150v54H206',warm,3)+arrow(260,204,207,204,warm)+
 nuclide(151,204,47,'²⁷⁸Nh',sea)+arrow(300,203,253,257,purple)+nuclide(239,273,15,'n',purple)+
 label(110,285,'Z = 113',sea)+label(325,280,c('中性子','Neutron'),purple)
}
function thermalAndBeam(c){
 const lattice=x=>box(x,119,173,115,'#e8f0f6')+series(3,j=>series(5,k=>dot(x+18+34*k,140+36*j,14,'#a3bdd1')))+
 series(3,j=>dot(x+35+34*j,158+j%2*36,5,sea))
 return lattice(20)+lattice(237)+line(215,18,215,273,navy,1,guide)+label(107,28,c('熱運動','Thermal motion'))+
 label(322,28,c('イオンを入射','Incident ion'))+label(106,78,'300 K',sea,19)+
 series(3,j=>path('M'+(47+j*34)+' '+(163+j%2*36)+'q8 -14 16 -10',sea,2))+
 dot(258,60,8,warm)+label(282,65,'D⁺',warm)+arrow(263,69,302,122,warm,4)+arrow(304,131,321,158,warm,3)+arrow(326,166,337,177,warm,2)+
 label(105,263,c('金属','Metal'))+label(322,263,c('同じ温度の金属','Same temperature'))
}
function neutronStages(c){
 const particle=(x,y,t,col)=>dot(x,y,16,col)+label(x,y+5,t,'white',15)
 const split=(y,t)=>line(16,y,414,y,navy,1,guide)+label(215,y+26,t)
 return label(215,26,c('光による分解','Breakup by a photon'))+
 path('M23 70q6 -18 12 0t12 0t12 0t12 0t12 0t12 0',warm,3)+arrow(97,70,121,70,warm)+particle(142,70,'D',sea)+
 arrow(166,70,217,53)+particle(236,53,'p',navy)+arrow(166,72,217,91,purple)+particle(236,91,'n',purple)+label(329,97,'&lt; 400 keV',purple)+
 split(121,c('中性子との衝突','Collision with a neutron'))+
 particle(53,191,'n',purple)+arrow(79,191,153,191,purple)+particle(175,191,'D',sea)+
 arrow(194,183,248,176,purple)+particle(268,175,'n',purple)+arrow(195,196,289,215,sea,4)+particle(311,216,'D',sea)+label(374,222,c('高速','Fast'),sea)+
 split(247,c('重水素同士の融合','Deuterium fusion'))+
 particle(53,325,'D',sea)+arrow(79,325,153,325,sea,4)+particle(175,325,'D',sea)+arrow(195,319,245,311)+
 dot(269,311,20,navy)+label(269,316,'³He','white')+arrow(195,332,248,358,warm)+particle(269,359,'n',warm)+label(355,357,'2.45 MeV',warm)
}
function iccfBylines(c){
 const links=[[0,0],[1,1],[1,2],[1,3],[2,1],[2,4],[3,1],[3,2],[3,3]]
 return links.map(([j,k])=>line(137,42+j*70,276,30+k*59,[navy,sea,purple,warm][j],3)).join('')+
 [c('多層膜','Multilayers'),c('発熱の瞬間','Heat bursts'),c('局所発熱','Hot spots'),c('放射測定','Radiometry')].map((t,j)=>box(6,21+j*70,132,42,[navy,sea,purple,warm][j])+label(72,48+j*70,(j+1)+'  '+t,'white',16)).join('')+
 ['Sasaki','Itoh','Kasagi','Shibasaki','Iwamura'].map((t,k)=>box(276,10+59*k,142,40)+dot(277,30+k*59,5,navy)+label(347,36+59*k,t,navy,18)).join('')
}
function iccfSpectrometer(c){
 const wave=(y,n,col)=>series(n,j=>path('M'+(155+j*130/n)+' '+y+'q'+32.5/n+' -20 '+65/n+' 0t'+65/n+' 0',col,2.7))+arrow(285,y,304,y,col)
 return label(64,32,c('真空容器','Vacuum'))+box(8,47,121,194,pale,12)+box(25,70,38,148,warm)+
 series(6,j=>box(68+7*j,74,7,140,j%2?navy:'#d78952',0))+label(64,268,c('加熱した膜','Hot film'))+
 series(3,j=>box(119,54+70*j,14,41,'#a4cfde',2)+arrow(108,144,151,74+70*j,[sea,purple,warm][j],2))+
 wave(74,7,sea)+wave(144,4,purple)+wave(214,2,warm)+
 [c('可視光','Visible'),c('近赤外','Near IR'),c('中赤外','Mid IR')].map((t,j)=>box(309,52+j*70,113,44,[sea,purple,warm][j])+label(365,80+j*70,t,'white',18)).join('')+
 label(267,268,c('長波長側の例：0.2 eV','Longer waves: 0.2 eV'),warm,17)
}
function iccfHeatPaths(c){
 const rays=(x,y,col)=>series(3,j=>arrow(x+j*25,y,x+25*(j-1)+j*25,y-54,col))
 return box(44,173,328,37,navy)+label(208,197,c('ヒーター','Heater'),'white',18)+
 box(45,124,180,24,'#d88247',3)+series(3,j=>box(45,124+8*j,180,4,sea,0))+
 box(265,113,107,60,purple,4)+label(318,149,c('支持具','Holder'),'white',18)+
 label(129,109,c('試料','Sample'),sea,18)+rays(102,91,sea)+rays(292,92,purple)+
 label(123,23,'Qₛ',sea,21)+label(315,24,'Qₕ',purple,21)+arrow(128,173,128,149,warm)+arrow(228,136,261,136,warm)+
 arrow(203,262,203,214)+label(203,285,c('電力 P','Input P'),navy,18)+
 path('M24 231V136H42',warm,3,guide)+arrow(31,136,43,136,warm)+label(64,255,'ΔP ?',warm,19)
}
function coulombSites(c){
 const pd=(x,y)=>dot(x,y,15,'#9bb6cc')+label(x,y+5,'Pd',navy,14)
 const seat=(x,y)=>dot(x,y,11,sea)+dot(x,y,4,'white')
 const rim=[[37,101],[151,87],[177,155],[63,169]]
 return label(103,25,c('八面体位置','Octahedral site'))+label(324,25,c('中央の断面','Midplane'))+
 path('M37 101L151 87L177 155L63 169Z',navy,2)+rim.map(([x,y])=>line(x,y,107,47,navy,1.6)+line(x,y,107,209,navy,1.6)).join('')+
 line(107,47,107,209,sea,2,guide)+rim.map(([x,y])=>pd(x,y)).join('')+pd(107,47)+pd(107,209)+seat(107,127)+
 path('M249 56h148v148H249Z',navy,2.5)+line(249,130,323,130,navy,2,guide)+line(249,56,249,130,navy,2)+
 line(249,56,323,130,warm,4)+label(296,86,'d',warm,20)+label(288,153,'a/2')+
 [[323,56],[249,130],[397,130],[323,204]].map(([x,y])=>pd(x,y)).join('')+
 [[249,56],[397,56],[249,204],[397,204],[323,130]].map(([x,y])=>seat(x,y)).join('')+
 line(249,233,397,233)+line(249,227,249,239)+line(397,227,397,239)+label(323,253,'a')+label(109,253,c('六つの隣接原子','Six neighbours'))
}
function coulombScale(c){
 const x=v=>32+60*Math.log10(v),r=x(2.12778),t=x(5),d=x(286228)
 return line(32,123,392,123,navy,3)+series(7,j=>line(32+j*60,113,32+j*60,133)+label(32+j*60,153,['1','10','10²','10³','10⁴','10⁵','10⁶'][j]))+
 label(385,177,'fm')+path('M'+r+' 123V42H88',purple,2.5)+dot(r,123,6,purple)+label(96,47,c('電荷半径  2.13 fm','Charge radius  2.13 fm'),purple,16,'start')+
 path('M'+t+' 123V193H97',warm,2.5)+dot(t,123,6,warm)+label(105,199,c('比較の目安  5 fm','Reference  5 fm'),warm,16,'start')+
 path('M'+d+' 123V77H330',sea,2.5)+dot(d,123,6,sea)+label(321,82,c('席の間隔  286,000 fm','Site spacing  286,000 fm'),sea,16,'end')
}
function coulombTurn(c){
 const pair=(y,space,j)=>series(2,k=>{
  const dir=k?1:-1,x=256+dir*space
  return dot(x,y,17,navy)+label(x,y+6,'+', 'white',21)+arrow(x+dir*20,y,x+dir*(j===1?94:42),y,warm,3)+
  (j===1?'':arrow(x,y-25,x+dir*(j===0?-53:53),y-25,sea,3.5))
 })
 return [c('接近','Inward'),c('最接近','Closest'),c('離れる','Outward')].map((s,j)=>label(53,59+j*87,s,navy,16)+pair(53+j*87,j===1?32:103,j)).join('')+
 line(15,88,415,88,navy,1,guide)+line(15,175,415,175,navy,1,guide)+label(256,115,'v = 0',sea)
}
function coulombFrames(c){
 const nucleus=(x,y,col)=>dot(x,y,15,col)+label(x,y+5,'D','white')
 const speed=(x,y,k,col)=>arrow(x,y-24,x+k*32,y-24,col,3)+label(x+k*16,y-35,k===2?'v':'v/2',col)
 return label(107,24,c('入射前','Incoming'))+label(316,24,c('最接近','Closest approach'))+line(210,33,210,310,navy,1,guide)+
 box(9,36,189,28)+label(103,56,c('実験室','Laboratory'))+nucleus(40,119,navy)+nucleus(158,119,sea)+speed(40,119,2,navy)+
 nucleus(299,119,navy)+nucleus(357,119,sea)+speed(299,119,1,navy)+speed(357,119,1,sea)+
 line(10,159,420,159,navy,1,guide)+box(9,173,189,28)+label(103,193,c('重心系','Centre of mass'))+
 nucleus(40,262,navy)+nucleus(158,262,sea)+speed(40,262,1,navy)+speed(158,262,-1,sea)+nucleus(299,262,navy)+nucleus(357,262,sea)+label(328,228,'v₁ = v₂ = 0',purple)+
 label(103,302,'E = K/2')+label(326,302,'V = K/2',warm)
}
function tunnelFilm(c){
 return [0,1].map(k=>{
  const x=22+k*211,y=k?185:64,b=x+(k?24+120*41/121:144)
  return label(x+87,25,k?c('強い電場','Strong field'):c('電場なし','No field'))+box(x+24,43,120,163,pale,0)+
  '<path fill="#f9cc92" d="M'+(x+24)+' 64L'+b+' '+(k?105:64)+'V105H'+(x+24)+'Z"/>'+
  path('M'+x+' 155h24V64L'+(x+144)+' '+y+'V'+(k?211:155)+'h29',navy,3)+line(x,105,x+177,105,sea,2,guide)+
  dot(x+11,105,10,sea)+label(x+11,110,'−','white')+line(x+24,50,b,50,warm,3)+line(x+24,43,x+24,57,warm)+line(b,43,b,57,warm)+
  label(x+82,236,c('絶縁膜','Insulator'))
 }).join('')
}
function tunnelWave(c){
 const wave=(a,b,n,fn)=>path(series(n+1,j=>{const x=a+(b-a)*j/n;return(j?'L':'M')+x.toFixed(2)+' '+fn(x).toFixed(2)}),sea,3)
 const k=.05,q=.025,theta=Math.atan(q/k),A=46,B=A*Math.cos(theta)
 return box(162,15,113,240,'#fae6ca',0)+path('M15 97H162V37H275V97H415',navy,3)+line(15,49,415,49,warm,2,guide)+
 label(40,41,'E',warm)+label(218,30,'V')+line(162,116,275,116,navy,2)+label(218,137,'L')+
 line(16,204,415,204,navy,1,guide)+wave(15,162,128,x=>204-A*Math.cos(k*(x-162)+theta))+
 wave(162,275,90,x=>204-B*Math.exp(-q*(x-162)))+wave(275,416,110,x=>204-A*Math.exp(-q*113)*Math.cos(k*(x-275)+theta))+
 label(80,282,c('入射・反射','Incident + reflected'),navy,15)+label(219,282,c('減衰','Decay'),warm)+label(351,282,c('透過','Transmitted'),sea)
}
function tunnelCoulomb(c){
 const X=r=>48+r*.21,Y=v=>265-v*26
 return series(13,j=>{const r=160+100*j;return line(X(r),Y(1440/r),X(r),Y(1),'#c2d4e4',1.6)})+
 arrow(48,265,411,265)+arrow(48,265,48,16)+label(21,20,'keV')+label(389,296,'fm')+
 path(series(157,j=>{const r=160+j*10;return(j?'L':'M')+X(r)+' '+Y(1440/r)}),navy,3.5)+
 [1,4].map((v,j)=>{const r=1440/v,y=Y(v),x=X(r),col=j?warm:sea;return label(25,y+6,v,col,18)+
 line(48,y,x,y,col,2,guide)+line(x,y,x,265,col,2,guide)+arrow(408,y,x+5,y,col)+dot(x,y,5,col)+label(x,287,r,col)}).join('')+
 label(164,50,c('反発のエネルギー','Repulsive potential'),navy,16,'start')+label(216,318,c('原子核の中心間距離','Separation of nuclei'))
}
function tunnelExponent(c){
 const X=e=>59+e*64,Y=l=>17-14*l,G=e=>-Math.sqrt(985.7655245/e)/Math.LN10
 return series(5,j=>line(59,Y(-4*j),388,Y(-4*j),'#b0c2d0',1.4)+label(30,Y(-4*j)+6,['1','10⁻⁴','10⁻⁸','10⁻¹²','10⁻¹⁶'][j]))+
 line(59,17,59,241)+line(59,241,389,241)+series(6,j=>label(X(j),264,j))+
 path(series(215,j=>{const e=.74+j*.02;return(j?'L':'M')+X(e)+' '+Y(G(e))}),sea,3)+
 [1,4].map(e=>dot(X(e),Y(G(e)),5,warm)+line(X(e),Y(G(e))+7,X(e),241,warm,1.8,guide)).join('')+
 label(203,207,'2.3 × 10⁻¹⁴',warm)+label(292,91,'1.5 × 10⁻⁷',warm)+label(209,292,c('重心系のエネルギー (keV)','Centre-of-mass energy (keV)'))
}
function fusionPartitions(c){
 const ball=(x,y,p)=>dot(x,y,14,p?warm:navy)+label(x,y+5,p?'p':'n','white',16)
 const pair=(x,y)=>ball(x-14,y,true)+ball(x+14,y,false)
 const three=(x,y,t)=>ball(x,y-15,t)+pair(x,y+10)
 return pair(61,102)+pair(61,198)+label(61,75,'D')+label(61,236,'D')+
 arrow(65,125,97,150)+arrow(65,176,97,151)+path('M100 150H135V72H185M135 150V228H185',navy,3)+
 arrow(155,72,190,72)+arrow(155,228,190,228)+label(169,155,c('または','or'),purple,16)+
 box(197,14,219,116,'#fae9db')+box(197,170,219,116,pale)+
 ball(239,61,true)+three(355,61,false)+label(239,113,c('陽子','Proton'),warm)+label(355,113,c('三重水素','Tritium'))+
 ball(239,217,false)+three(355,217,true)+label(239,269,c('中性子','Neutron'))+label(355,269,c('ヘリウム3','Helium-3'))
}
function fusionRecoil(c){
 const band=(y,light,heavy,u,v,col)=>box(18,y,394,47,'#dce6ef')+box(18,y,u*94,47,col,4)+box(18+u*94,y,v*94,47,purple,4)+
 label(18+u*47,y+29,light+'  '+u,'white',17)+label(18+u*94+v*47,y+29,heavy+'  '+v,'white',16)
 return label(215,25,c('運動量','Momentum'))+dot(195,78,12,warm)+dot(244,78,23,purple)+
 arrow(177,78,40,78,warm,4)+arrow(273,78,410,78,purple,4)+label(104,62,'−p',warm,19)+label(342,62,'+p',purple,19)+
 label(216,133,c('運動エネルギー (MeV)','Kinetic energy (MeV)'))+
 band(152,'p','T',3.02,1.01,warm)+band(210,'n','³He',2.45,.82,navy)
}
function fusionSignals(c){
 const film=y=>box(23,y,18,71,'#9daec0',2)
 const proton=(x,y)=>dot(x,y,13,warm)+label(x,y+5,'p','white')
 return label(215,25,c('陽子を測る','Proton channel'))+film(52)+proton(79,88)+arrow(97,88,155,88,warm)+
 box(167,48,12,80,'#a9b6c6',1)+label(174,151,'Al')+box(214,46,185,84,'#e4eef6')+
 arrow(184,88,257,88,warm)+series(3,j=>dot(274+44*j,67,11,sea)+label(274+44*j,72,'−','white')+dot(274+44*j,109,11,purple)+label(274+44*j,114,'+','white'))+
 label(308,151,c('シリコン','Silicon'))+line(14,171,414,171,navy,1,guide)+
 label(215,198,c('中性子を測る','Neutron channel'))+film(226)+dot(79,262,13,navy)+label(79,267,'n','white')+
 box(155,215,240,96,'#e0f2f2')+arrow(98,262,205,262)+arrow(209,262,249,225)+
 dot(209,262,6,navy)+arrow(216,266,254,281,warm)+proton(273,287)+
 series(8,j=>{const t=j*Math.PI/4;return line(339+13*Math.cos(t),267+13*Math.sin(t),339+30*Math.cos(t),267+30*Math.sin(t),'#c07715',3)})+dot(339,267,9,'#f1aa25')+
 label(33,340,c('標的','Target'))+label(215,340,c('液体','Liquid'),sea)+label(342,340,c('光','Light'),warm)
}
function muonAtom(c){
 const atom=(x,col,s)=>dot(x,123,85,pale)+dot(x,123,66,col)+dot(x,123,63,'#f5f9fc')+
 dot(x,123,11,navy)+label(x,128,'d','white')+arrow(x+14,123,x+64,123,col)+label(x-20,100,s,col,18)
 return atom(100,sea,'e⁻')+atom(326,purple,'μ⁻')+label(100,25,c('電子','Electron'),sea)+label(326,25,c('負のミューオン','Negative muon'),purple)+
 label(100,234,'52,930 fm',sea,19)+label(326,234,'270 fm',purple,19)+
 path('M113 137L265 200M113 108L265 46',navy,1.3,guide)+box(173,101,82,43,'#fff1dd')+label(214,129,'×196',warm,20)
}
function muonLoop(c){
 const nucleus=(x,y,s,col)=>dot(x,y,18,col)+label(x,y+6,s,'white',18)
 return label(90,25,c('原子','Atom'))+label(294,25,c('分子','Molecule'))+
 dot(89,75,39,pale)+nucleus(75,74,'t',navy)+nucleus(107,75,'μ⁻',sea)+arrow(139,76,227,76)+label(180,59,'+ D₂')+
 box(238,39,116,76,pale,36)+nucleus(268,79,'d',warm)+nucleus(326,79,'t',navy)+nucleus(297,60,'μ⁻',sea)+
 arrow(295,121,295,171,warm)+label(340,149,c('融合','Fusion'),warm)+
 nucleus(265,201,'α',purple)+label(295,207,'+')+nucleus(324,201,'n',navy)+
 arrow(239,201,151,201,sea)+nucleus(124,201,'μ⁻',sea)+path('M101 201H40V75',sea,3)+arrow(40,75,54,75,sea)+
 label(123,244,c('次の原子へ','Reused'),sea,17)+arrow(265,224,265,259,purple)+
 box(189,268,233,45,'#ede8f9')+label(305,297,c('α に残る  αμ⁺','Stays on α:  αμ⁺'),purple,17)
}
function muonDissociation(c){
 const d=(x,y)=>dot(x,y,17,navy)+label(x,y+6,'d','white',17)
 const mu=(x,y)=>dot(x,y,13,sea)+label(x,y+5,'μ⁻','white',13)
 const photon=(x,y)=>path('M'+x+' '+y+'q6 -17 12 0t12 0t12 0t12 0t12 0t12 0',warm,2.5)+arrow(x+72,y,x+90,y,warm,2)
 return label(211,25,c('原子の中で準位が下がる','Atomic de-excitation'))+
 dot(57,81,41,pale)+d(51,89)+mu(79,62)+arrow(110,81,174,81)+dot(218,81,32,pale)+d(210,85)+mu(229,72)+photon(273,81)+label(321,116,'2.00 keV',warm)+
 label(57,146,'dμ (2p)')+label(218,146,'dμ (1s)')+line(14,164,416,164,navy,1,guide)+
 label(213,191,c('分子をつくってから分かれる','Formation and breakup'))+
 box(11,213,111,67,pale,33)+d(42,252)+d(96,252)+mu(69,230)+arrow(131,245,168,245)+
 d(208,259)+mu(229,249)+d(261,224)+arrow(224,217,242,220)+photon(288,244)+
 label(67,308,'ddμ*')+label(221,308,'dμ + d')+label(336,286,c('幅をもつX線','Energy spread'),warm)
}
function muonSensor(c){
 return label(100,26,c('光から熱へ','Light to heat'))+label(313,26,c('温度から抵抗へ','Heat to resistance'))+
 path('M100 40q-20 7 0 14t0 14t0 14t0 14',warm,3)+arrow(100,96,100,115,warm)+
 box(15,119,172,42,'#ffe5c9')+label(101,146,c('吸収体','Absorber'),warm)+box(40,162,122,29,sea,2)+label(101,182,'TES','white')+
 box(93,191,14,42,navy,0)+box(16,233,170,31,pale)+label(101,255,c('冷却部','Cold bath'))+
 arrow(234,231,413,231)+arrow(234,231,234,46)+label(218,59,'R')+label(406,254,'T')+
 path('M236 217H276C325 217 290 66 342 66H401',purple,4)+line(302,187,302,232,sea,2,guide)+
 line(315,96,315,232,warm,2,guide)+line(234,187,302,187,sea,2,guide)+line(234,96,315,96,warm,2,guide)+
 dot(302,187,5,sea)+dot(315,96,5,warm)+arrow(354,187,354,96,warm)+label(380,148,'ΔR',warm)+label(308,255,'ΔT',sea)
}
function pdWire(c){
 const wire=(y,x,t)=>line(36,y,x,y,navy,5)+series(2,j=>line(j?x-10:46,y-12,j?x-10:46,y+12,warm,3))+label(210,y-14,t)
 return wire(44,370,'609.144 mm')+wire(97,376,'618.923 mm')+
 arrow(194,111,194,152,warm)+label(251,139,c('切り取る','Cut out'),warm)+
 box(20,165,244,49,pale,24)+line(43,191,237,191,navy,5)+series(7,j=>dot(71+j*22,176+j%2*5,3,sea))+
 series(4,j=>arrow(73+j*44,250,73+j*44,220,warm))+label(140,274,c('真空中で加熱','Heat in vacuum'),warm)+
 path('M255 183H326V154H394V241H326V197H255',navy)+box(329,157,62,81,'#d4efea',0)+
 series(6,j=>line(380,164+j*13,394,164+j*13,navy,1.5))+series(5,j=>dot(342+j%2*18,168+14*j,4,sea)+dot(350+j%2*18,168+14*j,4,sea))+
 arrow(261,190,315,190,sea)+label(360,142,'H₂',sea,19)+label(357,268,'128 cm³',sea,19)
}
function pdEntry(c){
 const H=(x,y,d=false)=>dot(x,y,12,d?purple:sea)+label(x,y+5,d?'D':'H','white',14)
 return box(9,86,412,93,pale)+series(2,k=>series(7,j=>dot(35+j*59+k*8,101+53*k,17,navy)))+
 H(82,21)+H(107,21)+arrow(81,35,65,62)+arrow(108,35,122,62)+H(64,76)+H(123,76)+H(182,76,true)+
 arrow(143,61,220,24,purple)+H(236,22)+H(261,22,true)+label(344,27,c('再結合','Recombination'),purple)+
 arrow(64,89,64,115,sea)+H(64,128)+label(259,134,c('内部へ','Into Pd'),sea)+label(397,159,'Pd','white')+
 label(66,207,c('気体','Gas'))+label(211,207,c('表面','Surface'))+label(360,207,c('内部','Bulk'))+
 line(16,225,112,225,navy,4)+line(160,301,260,301,sea,4)+line(310,237,409,237,warm,4)+
 arrow(113,225,159,300,sea)+arrow(262,299,309,237,warm)+label(68,273,'−0.98 eV',sea)+label(362,278,'+0.82 eV',warm)+label(210,325,'2 H')
}
function pdCage(c){
 const a=[[40,90],[160,90],[160,210],[40,210]],b=a.map(([x,y])=>[x+40,y-43])
 const pts=[[60,128.5],[180,128.5],[120,68.5],[120,188.5],[100,150],[140,107]]
 return label(115,26,c('六つの面の中心','Six face centres'))+label(326,26,c('四つの立方体','Four cubes'))+
 series(4,j=>line(...a[j],...a[(j+1)%4],navy,1.4)+line(...b[j],...b[(j+1)%4],navy,1.4)+line(...a[j],...b[j],navy,1.4))+
 pts.map(p=>line(...p,120,128.5,sea,2.5)).join('')+pts.map(p=>dot(...p,10,navy)).join('')+dot(120,128.5,8,warm)+
 series(3,j=>line(245+j*80,48,245+j*80,208,navy,1.5)+line(245,48+j*80,405,48+j*80,navy,1.5))+
 series(4,j=>{const x=325+40*Math.cos(j*Math.PI/2),y=128+40*Math.sin(j*Math.PI/2);return line(x,y,325,128,sea,3)+dot(x,y,11,navy)})+dot(325,128,9,warm)+
 label(120,243,'1',warm,20)+label(326,243,'12 × ¼ = 3',warm,20)
}
function pdFilm(c){
 return box(19,91,392,46,pale,0)+box(19,137,392,10,purple,0)+box(19,147,392,34,navy,0)+
 label(52,120,'Pd')+label(52,170,'Si','white')+label(365,123,'50 nm')+
 line(81,15,191,91,sea,3)+arrow(191,91,301,15,sea)+line(147,15,254,91,warm,3)+line(254,91,283,137,warm,3)+line(283,137,312,91,warm,3)+arrow(312,91,415,18,warm)+
 label(71,69,c('中性子','Neutrons'),sea)+label(214,211,'H₂   200 mbar')+
 series(2,k=>box(22+243*k,226,143,70,pale)+series(10,j=>dot(37+243*k+j%5*28,245+Math.floor(j/5)*32,10,navy))+series(k?8:1,j=>dot(50+243*k+j%4*28,236+Math.floor(j/4)*31,5,warm))+
 label(93+243*k,322,k?'H/Pd ≈ 0.8':'H/Pd ≈ 0.1',warm,18))+
 arrow(177,268,253,268,sea)+label(215,250,c('冷却','Cool'),sea)
}
function hydFit(c){
 const half=(x,y,d,col)=>series(3,k=>line(x,y+30*k,x+5*d,y+30*k,col,1)+series(6,j=>dot(x+j*d,y+30*k,8,col)))+series(6,j=>line(x+j*d,y,x+j*d,y+60,col,1.3))
 return label(103,24,c('自由な格子','Free lattices'))+label(320,24,c('整合界面','Coherent interface'))+
 half(27,49,25,sea)+half(27,164,32,warm)+line(27,117,27,156,navy,1,guide)+line(152,117,152,156,navy,1,guide)+line(187,117,187,156,navy,1,guide)+
 label(77,141,'α   /   β')+arrow(153,138,185,138)+half(246,49,29,sea)+half(246,153,29,warm)+
 series(6,j=>line(246+j*29,117,246+j*29,145,navy,2))+line(221,131,417,131,purple,2,guide)+
 label(103,259,c('端がずれる','Mismatch'))+label(320,259,c('列がつながる','Rows line up'))
}
function hydPeak(c){
 const peak=(x,y,col,h)=>path('M'+(x-48)+' '+y+'c37 0 33 -'+h+' 48 -'+h+'s11 '+h+' 48 '+h,col,3)
 return label(213,22,c('一様な膨張','Uniform expansion'))+series(2,j=>arrow(40,113+j*138,397,113+j*138))+
 series(2,j=>line(111+j*202,43,111+j*202,258,navy,1,guide))+
 peak(313,112,sea,56)+peak(212,112,purple,56)+peak(111,112,warm,56)+arrow(282,65,243,65,purple)+arrow(182,65,143,65,purple)+
 label(212,150,c('二相の共存','Two phases'))+peak(111,250,warm,70)+peak(313,250,sea,56)+label(145,199,'β',warm,20)+label(347,206,'α',sea,20)+
 label(111,277,'38.58°')+label(313,277,'39.92°')+label(395,277,'2θ')
}
function hydSplit(c){
 const band=(y,x)=>box(37,y,356,32,warm,0)+box(37,y,x,32,sea,0)
 return label(210,28,c('パラジウム原子','Palladium atoms'))+band(45,176)+label(123,67,'α  493','white')+label(303,67,'β  507','white')+
 label(210,118,c('重水素原子','Deuterium atoms'))+band(137,19)+label(220,159,'β  284','white')+line(47,170,47,187,sea)+label(49,206,'α  16',sea)
}
function hydFront(c){
 const frame=(x,y,d)=>'<g transform="translate('+x+' '+y+')">'+box(0,0,102,102,'#d6efed',0)+'<path d="'+d+'" fill="#df8548"/>'+path('M0 0H102V102H0Z',navy)+series(6,j=>series(6,k=>dot(9+j*17,9+k*17,2.1,navy)))+'</g>'
 return label(216,24,'36 nm')+frame(22,39,'M0 102V67L35 102Z')+frame(164,39,'M0 102V31L76 102Z')+frame(306,39,'M0 102V53H102V102Z')+
 label(216,176,'43 nm')+frame(22,193,'M0 102V72L30 102ZM102 102V79L79 102Z')+frame(164,193,'M0 102V55L47 102ZM102 102V63L63 102Z')+frame(306,193,'M0 102V49H102V102Z')+
 series(2,j=>series(2,k=>arrow(130+142*j,91+154*k,157+142*j,91+154*k)))
}
function qdSite(c){
 const cage=(x,ps,edges)=>edges.map(([a,b])=>line(...ps[a],...ps[b],sea,2)).join('')+ps.map(p=>dot(...p,13,navy)).join('')+dot(x,119,13,warm)+label(x,124,'H','white',14)
 return label(94,24,c('四面体位置','Tetrahedral site'))+label(331,24,c('八面体位置','Octahedral site'))+
 cage(95,[[97,53],[28,152],[156,139],[108,188]],[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]])+
 arrow(176,118,237,118,warm)+
 cage(331,[[331,51],[263,102],[312,143],[395,131],[354,90],[331,188]],[[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1],[1,5],[2,5],[3,5],[4,5]])+
 label(94,231,'T  ·  4 Pd')+label(331,231,'O  ·  6 Pd')
}
function qdProbe(c){
 return label(103,24,c('単結晶','Single crystal'))+label(324,24,c('薄膜','Thin film'))+
 box(10,106,182,105,pale)+series(4,j=>series(3,k=>dot(27+49*j,122+35*k,10,navy)))+
 arrow(78,46,99,144,warm)+arrow(100,46,100,144,warm)+label(51,59,'¹⁵N',warm)+dot(100,155,8,sea)+
 path('M107 148l7 -7 -9 -10 9 -10 -9 -10 9 -10 -9 -10 9 -10 -9 -10 9 -10',purple,3)+label(128,56,'γ',purple,22)+
 box(236,177,175,17,navy,1)+box(236,194,175,18,pale,1)+line(250,187,250,56)+line(250,56,395,56)+line(395,56,395,187)+dot(324,56,22,sea)+label(324,63,'Ω','white',19)+
 arrow(280,145,280,85)+arrow(280,145,390,145)+label(266,94,'R')+label(400,151,'t')+path('M285 93Q298 133 381 134',warm,3)+
 label(100,241,c('入射角を変える','Vary angle'))+label(324,241,c('抵抗を追う','Track resistance'))
}
function qdWalk(c){
 const trace=ps=>ps.slice(1).map(([a,b],j)=>{const [x,y]=ps[j];return arrow(x+(a-x)*.11,y+(b-y)*.11,a-(a-x)*.12,b-(b-y)*.12,sea,3)}).join('')+ps.map(([x,y])=>dot(x,y,5,navy)).join('')+dot(...ps.at(-1),8,warm)
 return series(3,k=>series(5,j=>dot(28+46*j,50+k*46,5,pale)+dot(232+46*j,50+k*46,5,pale)))+
 trace([[28,142],[74,142],[74,96],[120,96],[120,50]])+line(28,142,120,50,purple,2,guide)+
 trace([[278,142],[324,142],[324,96],[278,96],[278,142]])+
 label(100,24,c('広がる','Moving away'))+label(320,24,c('戻る','Returning'))+label(95,183,'r > 0',purple,18)+label(308,183,'r = 0',purple,18)
}
function qdBend(c){
 const strip=(x,shift)=>'<g transform="translate('+x+' 59)">'+'<path d="M0 45Q81 -45 162 45V129Q81 39 0 129Z" fill="'+pale+'"/>'+
 series(3,k=>series(4,j=>{const a=15+j*43+k*3;return dot(a,45-180*a/162*(1-a/162)+11+k*(shift?17:30),6,warm)}))+'</g>'
 return label(99,25,c('曲げた直後','Just bent'))+label(327,25,c('時間がたつと','After diffusion'))+
 strip(16,false)+strip(249,true)+arrow(190,127,235,127,sea)+
 arrow(360,211,360,167,sea)+label(329,52,c('引張','Tension'),sea)+label(278,201,c('圧縮','Compression'),navy)
}
function defVac(c){
 const square=(x,missing)=>path('M'+x+' 52h137v137h-137Z',navy,1.5)+
 series(4,j=>dot(x+j%2*137,52+Math.floor(j/2)*137,16,navy))+
 (missing?'<circle cx="'+(x+68.5)+'" cy="120.5" r="16" fill="none" stroke="'+navy+'" stroke-width="2" stroke-dasharray="4 3"/>'+dot(x+122,120.5,9,warm)+arrow(x+87,120.5,x+110,120.5,warm):dot(x+68.5,120.5,16,navy)+dot(x+137,120.5,9,warm))
 return label(105,22,c('正常な格子','Regular lattice'))+label(320,22,c('空孔の近く','Near a vacancy'))+square(35,false)+square(252,true)+label(104,237,c('辺の中点','Edge midpoint'),sea)+label(320,237,'1.56 Å',warm,18)
}
function defE(c){
 const E=[23,24,16,16,19,18]
 return label(39,22,'ΔE (eV)',navy,14)+series(3,k=>line(74,38+81*k,405,38+81*k,navy,1,guide)+label(37,44+81*k,k?'−0.'+k:'0'))+
 series(6,j=>{let x=98+j*57,y=38+8.1*E[j];return line(x,38,x,y,sea,4)+dot(x,y,7,warm)+box(x-24,y+11,48,19,'#f5f9fc',0)+label(x,y+26,'−0.'+E[j],warm,15)+label(x,29,j+1)})+
 label(226,290,c('加えた順番（1 → 6）','Order of addition (1 → 6)'))
}
function defLine(c){
 const row=(n,y,x,w)=>series(n,j=>dot(x+w*j,y,8,navy))
 return label(104,22,c('転位の断面','End view'))+label(322,22,c('転位に沿って','Side view'))+
 box(86,35,34,87,'#fbe8d7')+series(3,k=>row(7,47+k*31,13,30))+series(3,k=>row(6,150+k*32,17,34))+
 line(103,35,103,117,warm,2)+line(90,117,116,117,warm,3)+dot(103,141,7,warm)+
 series(3,k=>row(6,47+k*31,238,33))+series(3,k=>row(6,162+k*30,238,33))+
 line(226,124,415,124,warm,3)+dot(247,141,8,warm)+arrow(259,141,396,141,sea,3)+
 label(103,254,c('引張側に水素','H on tensile side'),warm)+label(320,254,c('パイプ拡散','Pipe diffusion'),sea)
}
function defGrain(c){
 const mesh=(x,r)=>{let s='',pts=''
 for(let j=-1;j<6;j++)for(let k=-1;k<7;k++){
 const X=x+r*1.5*j,Y=50+Math.sqrt(3)*r*(k+(j%2)*.5)
 let a=[]
 for(let t=0;t<6;t++){const u=X+r*Math.cos(t*Math.PI/3),v=Y+r*Math.sin(t*Math.PI/3);a.push(u+' '+v);pts+=dot(u,v,3.4,warm)}
 s+=path('M'+a.join('L')+'Z',navy,1.6)}
 return '<svg x="'+x+'" y="43" width="184" height="142" viewBox="'+x+' 43 184 142" overflow="hidden">'+box(x,43,184,142,pale,0)+s+pts+'</svg>'}
 return label(106,24,'d')+label(322,24,'d / 2')+mesh(14,47)+mesh(231,23.5)+
 label(157,217,c('粒界の総面積','Total boundary area'))+label(157,248,c('三重線の総延長','Total triple-line length'),warm)+
 label(326,217,'× 2',navy,20)+label(326,248,'× 4',warm,20)
}
function scCloud(c){
 const positive=x=>dot(x,118,16,warm)+label(x,125,'+','white',21)
 return label(105,28,c('電子なし','Bare charge'))+label(320,28,c('電子あり','Screened charge'))+
 dot(281,118,68,'#d5eeec')+dot(281,118,50,'#a6dcd7')+dot(281,118,35,'#73c7be')+
 series(7,j=>{const a=j*2*Math.PI/7;return label(281+48*Math.cos(a),124+48*Math.sin(a),'−',sea,19)})+
 positive(56)+positive(140)+positive(281)+positive(365)+arrow(158,118,207,118,warm,4)+arrow(383,118,405,118,warm,4)+
 label(106,216,c('強い反発','Stronger repulsion'))+label(318,216,c('弱い反発','Weaker repulsion'))
}
function scTurn(c){
 const X=r=>62+5.5*(r-330),Y=e=>145-230*(e-4)
 const curve=(u,col)=>path('M'+series(61,j=>(j?'L':'')+X(330+j)+' '+Y(1440/(330+j)-u)),col,3)
 return label(74,24,c('位置エネルギー','Potential'),navy,15)+label(213,24,c('裸の核','Bare'),navy,16)+label(336,24,c('遮蔽あり','Screened'),sea,16)+
 arrow(62,252,62,40)+arrow(62,252,407,252)+line(62,145,400,145,warm,2,guide)+label(30,150,'4 keV',warm,14)+
 curve(0,navy)+curve(.1,sea)+series(2,j=>{const x=X(1440/(4+j*.1)),col=j?sea:navy;return line(x,145,x,252,col,1.5,guide)+dot(x,145,6,col)+label(x,274,j?'351':'360',col)})+
 label(370,275,'r (fm)')+arrow(370,145,256,145,warm)
}
function scDepth(c){
 return box(98,34,296,211,pale,0)+box(98,34,53,211,'#b6e3df',0)+series(18,j=>dot(105+17*(j%3),47+36*Math.floor(j/3),3,sea))+
 label(120,22,c('表面','Surface'))+label(310,22,'Zr')+
 [86,125,180,250].map((r,j)=>{const y=65+j*50,col=j%2?purple:navy,x=98+1.1*r;return label(45,y+6,j<2?'8 keV':'20 keV')+arrow(82,y,x,y,col,3)+label(x-13,y-10,r+' nm',col,15)}).join('')+
 line(49,270,84,270,navy,3)+label(126,276,'SRIM')+line(220,270,255,270,purple,3)+label(314,276,'Geant4')
}
function scResult(c){
 const bar=(y,a,b,col,t)=>label(30,y+6,t,col,22)+arrow(a,y,b,y,col,4)+dot(a,y,7,col)
 return label(212,24,c('遮蔽エネルギー','Screening energy'))+series(4,j=>line(91+j*97,54,91+j*97,191,navy,1,guide)+label(91+j*97,217,300+j*100))+
 bar(87,91,382,sea,'O')+bar(160,382,188,purple,'C')+label(222,247,'Uₑ (eV)')
}
function niScale(c){
 return label(105,26,c('粒子の幅','Particle width'))+label(319,26,c('局所の間隔','Local spacing'))+
 dot(105,127,78,'#b9dedb')+dot(90,132,38,navy)+dot(147,109,17,navy)+
 line(147,92,297,54,navy,1.5,guide)+line(147,126,297,190,navy,1.5,guide)+
 dot(318,123,78,pale)+series(2,j=>dot(284+j*68,123,25,navy)+label(284+j*68,129,'Pd','white')+line(284+j*68,152,284+j*68,223,navy,1.5,guide))+
 series(2,j=>line(27+156*j,134,27+156*j,223,sea,1.5,guide))+
 arrow(105,220,27,220,sea)+arrow(105,220,183,220,sea)+arrow(318,220,284,220)+arrow(318,220,352,220)+
 label(105,247,c('粒子全体','Whole particle'),sea)+label(318,247,'Pd–Pd')
}
function niSplit(c){
 const sphere=(x,y,r)=>dot(x,y,r,sea)+dot(x-r*.12,y-r*.13,r*.76,'#379f9a')+dot(x-r*.34,y-r*.34,r*.29,'#93d8d0')
 return label(90,21,'10 nm × 1')+label(306,21,'5 nm × 8')+sphere(90,121,60)+arrow(160,121,201,121)+
 series(8,j=>sphere(238+65*(j%3)+(j>=6?32.5:0),59+64*Math.floor(j/3),30))+
 label(90,252,'100π nm²',sea,18)+label(305,252,'200π nm²',sea,18)
}
function niMix(c){
 const disk=(x,mixed)=>series(49,j=>{const a=j%7-3,b=Math.floor(j/7)-3;if(a*a+b*b>11)return '';return dot(x+21*a,120+21*b,9,(mixed?[2,4,8,12,16,18,20,21,23,25,27,29,30,32,36,40].includes(j):a*a+b*b>5)?purple:sea)})
 return label(94,27,c('芯と殻','Core and shell'))+label(335,27,c('固溶体','Solid solution'))+disk(94,false)+disk(335,true)+
 arrow(177,120,251,120)+label(214,102,'H₂',warm,18)+dot(140,226,9,sea)+label(171,232,'Pd')+dot(252,226,9,purple)+label(282,232,'Pt')
}
function niPockets(c){
 return label(105,28,c('加熱後','After annealing'))+label(324,28,c('水素導入後','Under hydrogen'))+
 dot(105,140,85,'#b9dedb')+dot(105,140,44,'#84acbf')+dot(105,140,33,navy)+
 arrow(196,140,238,140,warm)+label(216,122,'H₂',warm)+dot(324,140,73,'#b9dedb')+
 [[-40,-20],[-10,40],[33,28],[23,-34]].map(([x,y])=>dot(324+x,140+y,16,navy)).join('')+
 '<circle cx="324" cy="140" r="85" stroke="'+sea+'" stroke-width="2" fill="none" '+guide+'/>'+
 line(66,252,109,252,sea,2,guide)+label(251,258,c('水素導入前の外形','Outline before exposure'),sea)
}
function phChip(c){
 const ripple=(y,col,w)=>path('M'+series(155,j=>(j?'L':'')+(61+2*j)+' '+(y-10*Math.cos(j*Math.PI/22))),col,w)
 return box(30,149,370,82,'#c4dfeb')+ripple(150,sea,4)+series(4,j=>box(45+13*j,124,7,26,warm,1)+box(339+13*j,124,7,26,warm,1))+
 path('M'+series(89,j=>(j?'L':'')+(129+2*j)+' '+(150-10*Math.cos((j+34)*Math.PI/22))),navy,8)+
 label(66,103,c('電極','Drive'),warm)+label(352,102,c('電極','Pickup'),warm)+label(155,108,'⁵⁷Fe',navy,20)+label(213,24,'γ  14.4 keV')+
 arrow(215,35,215,129,purple,3)+arrow(215,165,215,245,purple,3)+box(158,251,114,31,navy)+label(215,272,c('検出器','Detector'),'white')+
 arrow(273,113,273,78,sea)+arrow(273,113,273,140,sea)+label(102,207,c('水晶','Quartz'))+
 arrow(251,209,377,209,sea)+label(311,196,'97.9 MHz',sea)
}
function phRecoilView(c){
 const atom=(x,y)=>dot(x,y,14,sea)+dot(x-3,y-3,5,'#b6e3df')
 return label(110,26,c('自由な原子','Free atom'))+label(322,26,c('結晶','Crystal'))+
 series(2,j=>label(29+j*188,121,'γ',purple,19)+arrow(40+j*188,115,82+j*174,115,purple))+
 atom(100,115)+arrow(119,115,186,115,warm,4)+
 series(9,j=>atom(275+36*(j%3),79+36*Math.floor(j/3)))+
 path('M260 56H365V174H260',navy,2,guide)+arrow(366,115,397,115,warm,4)+
 label(109,215,'1.96 meV',warm,19)+label(321,215,'≈ 0 meV',warm,19)+label(214,251,c('反跳エネルギー','Recoil energy'))
}
function phComb(c){
 const comb=(y,values,beta)=>line(80,y,400,y,navy,1.5)+label(39,y-30,'β = '+beta,navy,15)+series(5,j=>{
 const x=97+j*71,v=values[Math.abs(j-2)],col=j===2?navy:sea
 return box(x-9,y-v*1.58,18,v*1.58,col,1)+label(x,y-v*1.58-8,v+'%',col,15)})
 return comb(129,[58.6,19.4,1.3],'1')+comb(231,[26.2,31.1,5.4],'1.5')+
 series(5,j=>label(97+j*71,255,['−810','−405','0','405','810'][j]))+label(235,285,c('中心からの差（neV）','Offset (neV)'))
}
function phSteps(c){
 const levels=x=>line(x,67,x+148,67,navy,3)+line(x,208,x+148,208,navy,3)
 return label(108,21,c('振動を作る','Create a phonon'))+label(321,21,c('振動を使う','Consume a phonon'))+
 levels(35)+levels(247)+arrow(81,206,81,38,purple,4)+arrow(132,38,132,66,warm,4)+line(81,38,132,38,navy,1,guide)+
 arrow(294,206,294,96,purple,4)+line(294,96,345,96,navy,1,guide)+arrow(345,96,345,68,warm,4)+
 label(53,143,'γ',purple,24)+label(266,151,'γ',purple,24)+
 label(160,55,'hν',warm,17)+label(374,94,'hν',warm,17)+
 label(109,246,'Eγ = E₀ + hν',purple,18)+label(321,246,'Eγ = E₀ − hν',purple,18)
}
function mbPaths(c){
 const d=(x,y)=>dot(x,y,12,sea)+label(x,y+5,'d','white',14)
 const helium=(x,y)=>dot(x,y,19,purple)+label(x,y+6,'α','white',19)
 return label(105,27,c('二個ずつ','Two at a time'))+label(322,27,c('四個一緒','All four at once'))+
 series(2,j=>{const x=58+94*j;return d(x-15,65)+d(x+15,65)+arrow(x,90,x,170)+helium(x,202)})+
 series(4,j=>d(271+34*j,65))+arrow(322,87,322,112)+box(278,117,88,37,pale)+label(322,143,'⁸Be*',navy,21)+
 arrow(301,156,281,181)+arrow(343,156,363,181)+helium(275,202)+helium(369,202)+
 label(105,253,'47.69 MeV')+label(322,253,'47.69 MeV')
}
function mbTetra(c){
 const P=[[73,57],[219,95],[227,209],[65,243]]
 return series(2,j=>series(2,k=>line(...P[j],...P[k+2],navy,2,!j&&!k?guide:'')))+
 line(...P[0],...P[1],sea,7)+line(...P[2],...P[3],purple,7)+
 line(146,76,146,226,warm,3,guide)+series(4,j=>dot(...P[j],12,j<2?sea:purple))+
 dot(146,76,5,warm)+dot(146,226,5,warm)+label(145,49,'a',sea,20)+label(162,120,'z',warm,20)+
 label(337,43,c('正面から','End view'))+line(277,153,397,153,sea,6)+line(337,93,337,213,purple,6)+
 series(2,j=>dot(277+120*j,153,10,sea)+dot(337,93+120*j,10,purple))+
 label(336,250,c('投影角 90°','90° in projection'),navy,15)
}
function mbArrival(c){
 return series(2,j=>{const y=86+118*j,x=j?343:201
 return label(209,y-53,j?c('先に解離','Dissociation first'):c('解離する前に到着','Arrival before breakup'))+
 box(60,y-22,202,44,'#c2e5df',4)+label(120,y+6,'τ',sea,22)+arrow(30,y+23,400,y+23)+
 line(262,y-34,262,y+28,navy,1.5,guide)+arrow(x,y-37,x,y+12,warm,3)+label(x+26,y-18,'D₂',warm)})+
 label(374,258,c('時間','Time'))
}
function mbLevel(c){
 const level=(y,v,t)=>line(134,y,406,y,navy,2)+label(67,y+5,v,navy,16)+label(265,y-10,t,navy,16)
 return level(46,'47.69 MeV','⁸Be*')+level(202,'91.84 keV',c('⁸Be 基底状態','⁸Be ground state'))+level(276,'0','α + α')+
 arrow(157,51,157,271,sea,4)+arrow(368,51,368,196,warm,4)+arrow(368,208,368,271,sea,4)+
 label(243,94,c('直接分裂','Direct breakup'),sea)+label(280,142,c('光子を放出','Photon emission'),warm)+label(304,234,c('分裂','Breakup'),sea)
}
function mbPair(c){
 return series(2,j=>{const x=107+j*216,a=(j+1)*Math.PI/6,dx=Math.sin(a),dy=Math.cos(a)
 return label(x,28,j?'120°':'60°')+arrow(x,161,x-103*dx,161-103*dy,sea,4)+arrow(x,161,x+103*dx,161-103*dy,sea,4)+
 path('M'+(x-39*dx)+' '+(161-39*dy)+' A39 39 0 0 1 '+(x+39*dx)+' '+(161-39*dy),warm,2)+dot(x,161,8,navy)+
 label(x,208,j?'1.5 MeV':'0.5 MeV',sea,19)})+label(216,251,c('相対エネルギー','Relative energy'))
}
function iwTube(x,y){
 return box(x-16,y,32,60,pale,13)+box(x-11,y+23,22,32,'#68c8c0',8)+line(x-19,y,x+19,y,navy,3)
}
function iwFork(c){
 const sample=(x,y)=>box(x-32,y-13,64,26,'#b7c9d8',1)+series(4,j=>dot(x-24+j*15,y-10,3,purple))
 return label(73,28,c('金属片','Metal'))+label(208,28,c('抽出液','Extract'))+label(351,28,c('分析機関','Lab'))+
 sample(73,94)+arrow(116,94,176,94)+iwTube(208,63)+arrow(237,85,320,57)+arrow(237,104,320,136)+
 label(354,62,'NRL')+label(358,142,c('民間','External'))+line(25,164,405,164,navy,1,guide)+
 sample(73,216)+arrow(116,216,176,216)+iwTube(208,185)+arrow(237,216,320,216)+label(354,222,'NRL')
}
function iwStack(c){
 return label(88,29,c('供給側','Gas inlet'))+label(343,29,c('排気側','Vacuum'))+
 box(112,60,48,165,'#6b90ae',0)+series(5,j=>box(160+20*j,60,15,165,'#92afc6',0)+box(175+20*j,60,5,165,purple,0))+
 box(260,60,48,165,'#6b90ae',0)+series(6,j=>dot(105,73+27*j,6,warm))+
 label(55,89,'D₂',sea,20)+label(55,111,'1 atm')+label(58,214,'Cs',warm)+line(73,207,98,207,warm)+
 arrow(23,151,92,151,sea,3)+series(6,j=>dot(126+31*j,151,6,navy))+arrow(314,151,407,151,sea,3)+label(356,132,'D₂',sea,20)+
 label(136,94,'Pd','white')+label(283,94,'Pd','white')+label(135,249,'40 nm')+label(250,249,'5 × (Pd + CaO)')+
 label(218,280,'Pd 18 nm    /    CaO 2 nm',purple)
}
function iwDepth(c){
 return box(10,104,410,162,pale,0)+line(43,104,420,104,navy,2)+
 series(3,j=>{const x=103+j*126,y=[104,147,233][j]
 return line(43,y,402,y,navy,1,guide)+label(29,y+6,[0,2,6][j])+dot(x,y,9,purple)+
 arrow(x,y-10,x,57,sea,[4,2.8,1.6][j])+label(x,35,['100%','37%','5%'][j],sea,19)})+
 label(34,83,'nm')+label(155,256,c('金属中の深さ','Depth in metal'))
}
function iwMeasure(c){
 return label(105,27,'XPS')+label(320,27,'ICP-MS')+line(215,38,215,260,navy,1,guide)+
 box(22,158,168,67,'#b1c7d9',2)+box(22,151,168,12,'#88dcd5',1)+series(6,j=>dot(35+28*j,156,5,purple))+
 arrow(42,68,87,141,warm)+label(56,55,c('X線','X-rays'),warm)+arrow(96,142,160,72,sea)+label(166,58,'e⁻',sea,20)+
 iwTube(267,167)+arrow(267,152,290,104)+path('M295 116Q268 81 311 46Q357 87 322 119Z',warm,3)+
 label(354,141,c('プラズマ','Plasma'),warm)+arrow(338,89,395,89,sea)+label(375,71,'Pr⁺',sea,19)+
 label(104,252,c('金属の表面','Metal surface'))+label(318,252,c('試料溶液','Sample solution'))
}
function koRange(c){
 const bar=(x,y,w,col)=>box(x,y-7,w,14,col,5)
 return label(248,25,c('反応容器の温度（℃）','Chamber temperature (°C)'))+
 box(182,44,69,73,'#cfede7',0)+bar(182,60,207,navy)+bar(113,100,138,sea)+
 series(5,j=>label(113+j*69,138,150+50*j))+
 label(248,179,c('過剰熱出力（W）','Excess power (W)'))+
 box(182,197,103.5,74,'#cfede7',0)+bar(182,214,207,navy)+bar(182,254,103.5,sea)+series(5,j=>label(113+69*j,292,2*j))+
 series(2,j=>label(52,66+j*154,c('神戸','Kobe'))+label(52,106+j*154,c('仙台','Sendai'),sea))
}
function koRoute(c){
 const powder=(x,y)=>series(25,j=>dot(x+(j%5)*16,y+13*Math.floor(j/5),6,j%3?navy:sea))
 return label(104,27,c('二重構造の陰極','Hollow cathode'))+label(321,27,c('ガス導入','Gas loading'))+
 box(13,88,182,142,'#c4e6ef',2)+path('M13 56V230H195V56',navy,3)+box(49,52,110,156,navy,10)+box(62,65,84,129,'white')+
 powder(72,127)+label(105,100,'Pd')+arrow(26,130,64,130,warm)+arrow(183,130,147,130,warm)+
 box(244,65,155,165,pale,4)+path('M305 65H244V230H399V65H339',navy,3)+arrow(322,44,322,117,warm)+
 label(354,98,'D₂',warm)+powder(289,145)+label(105,260,c('重水中','In heavy water'))+label(321,260,c('金属と酸化物','Metal and oxide'))
}
function koPressure(c){
 return series(2,j=>{const x=12+212*j
 return label(x+96,26,j?c('吸蔵が鈍る','Slower uptake'):c('吸蔵が速い','Rapid uptake'))+
 box(x+8,72,177,146,pale,2)+arrow(x+93,44,x+93,95,sea)+
 series(j?7:1,k=>dot(x+33+k%4*40,111+24*Math.floor(k/4),5,sea)+dot(x+43+k%4*40,111+24*Math.floor(k/4),5,sea))+
 series(10,k=>dot(x+29+34*(k%5),163+34*Math.floor(k/5),16,navy)+series(j?4:1,t=>dot(x+23+34*(k%5)+12*(t%2),157+34*Math.floor(k/5)+12*Math.floor(t/2),3,'#7edad0')))+
 label(x+96,249,j?c('圧力が上昇','Pressure rises'):c('低圧が続く','Pressure stays low'),sea)})
}
function koFlake(c){
 return label(95,29,c('粉の一粒','One grain'))+label(313,29,c('金属の島','Metal island'))+
 '<path d="M18 115L66 67L144 75L183 142L141 203L50 187Z" fill="#c5d5e2"/>'+
 series(12,k=>dot(62+32*(k%3)+7*(k%2),97+22*Math.floor(k/3),6,navy))+
 line(126,119,310,61,navy,1.5,guide)+line(126,119,310,209,navy,1.5,guide)+
 dot(310,135,76,pale)+dot(310,135,53,navy)+label(310,141,'Ni','white',20)+
 series(11,k=>dot(310+58*Math.cos(k*.33-2.8),135+58*Math.sin(k*.33-2.8),10,warm))+
 label(315,54,c('Pd または Cu','Pd or Cu'),warm,15)+label(88,219,'ZrO₂',navy)+label(94,245,'0.1 mm')+label(313,245,'2–10 nm')
}
function koOil(c){
 return box(106,67,216,159,pale,4)+box(149,90,129,113,navy,5)+
 label(213,138,c('試料','Sample'),'white')+path('M162 170L176 152L190 170L204 152L218 170L232 152L246 170L260 152', '#ffd088',4)+
 path('M20 206H127V79H300V206H403',sea,7)+arrow(40,206,85,206,navy,3)+arrow(351,206,405,206,navy,3)+
 label(53,181,c('入口','Inlet'),sea)+label(53,238,'Tᵢₙ')+label(372,181,c('出口','Outlet'),sea)+label(372,238,'Tₒᵤₜ')+
 arrow(213,90,213,43,warm,4)+label(213,28,c('油以外への放熱','Other heat losses'),warm)+
 label(214,257,c('電気ヒーター','Electric heater'))+line(214,237,214,174,warm,2)
}
function mlFoil(c){
 return box(16,123,158,100,navy,2)+box(16,118,158,5,warm,0)+label(95,155,c('ニッケル箔','Ni foil'),'white')+label(95,185,'0.1 mm','white')+
 line(174,118,237,40,sea,1.5,guide)+line(174,123,237,208,sea,1.5,guide)+
 series(6,j=>box(237,40+j*28,93,23,navy,0)+box(237,63+j*28,93,5,warm,0))+
 label(284,26,c('積層膜','Coating'))+label(283,235,'142.8 nm')+label(376,56,'Ni 20 nm',navy,15)+label(377,81,'Cu 3.8 nm',warm,15)+label(94,98,c('表面','Surface'),warm)
}
function mlLight(c){
 return series(2,j=>{const y=64+j*142
 return box(12,y-25,94,50,pale)+box(321,y-25,97,50,pale)+label(59,y+6,'NIR / VIS')+label(369,y+6,'FT-IR')+
 box(183,y-38,64,76,navy,2)+box(169,y-38,12,76,j?sea:warm,2)+box(249,y-38,12,76,j?warm:sea,2)+
 label(146,y-17,j?'B':'A',j?sea:warm,18)+label(284,y-17,j?'A':'B',j?warm:sea,18)+arrow(167,y,110,y,j?sea:warm)+arrow(264,y,318,y,j?warm:sea)+label(215,y+6,c('加熱','Heat'),'white')})+
 label(214,141,c('180°回転','Rotate 180°'))+label(58,269,c('短波長','Short waves'))+label(363,269,c('長波長','Long waves'))
}
function mlPeak(c){
 const curve=e=>e===0?0:e**3/Math.expm1(e/.08617333),peak=curve(.2431)
 return box(62,46,288,161,'#d1efea',0)+path('M44 45V207H407',navy)+
 path(series(201,j=>(j?'L':'M')+(44+1.8*j)+' '+(207-155*curve(j/200)/peak)),warm,3)+
 label(215,25,c('相対強度','Relative spectral power'))+label(24,57,'1')+label(24,212,'0')+
 series(6,j=>label(44+72*j,231,(j/5).toFixed(1)))+label(215,266,c('光子エネルギー（eV）','Photon energy (eV)'))+
 line(224,47,224,207,sea,2,guide)+label(291,76,'0.5 eV',sea)
}
function mlFrame(c){
 return box(61,185,303,43,warm,4)+label(212,212,c('ヒーター','Heater'),'white')+
 box(61,147,303,37,pale,2)+label(210,171,c('絶縁板','Insulator'))+box(61,124,303,22,navy,0)+
 box(29,76,86,48,sea,2)+box(310,76,86,48,sea,2)+series(2,j=>label(72+281*j,105,c('支持具','Holder'),'white'))+
 arrow(126,185,126,147,warm)+arrow(301,185,301,147,warm)+arrow(213,123,213,53,warm)+
 series(2,j=>arrow(213,135,72+281*j,135,'white',2)+arrow(72+281*j,75,72+281*j,38,sea))+
 label(213,32,c('試料の放射','Sample radiation'),warm)+label(213,260,c('電力を供給','Electrical input'))
}
function qhPath(c){
 return series(2,j=>{const x=15+j*212
 return label(x+93,25,j?c('加熱と排気','Heat and pump'):c('水素を供給','Supply hydrogen'))+
 box(x,159,185,84,pale,0)+label(x+92,232,c('台座','Substrate'))+series(6,k=>box(x,87+12*k,185,12,k%2?navy:'#cb794d',0))+
 series(j?2:5,k=>dot(x+17+k*36,197,6,sea))+series(3,k=>dot(x+30+k*62,59,6,sea)+dot(x+42+k*62,59,6,sea))+
 series(2,k=>{const X=x+52+80*k;return line(X,73,X,183,'white',7)+arrow(X,j?183:73,X,j?73:183,sea,3)})})
}
function qhMix(c){
 const layers=(x,y,h,n,broad)=>series(n,j=>box(x,y+j*h,152,h,j%2?'#d68959':navy,0))+series(n-1,j=>broad?box(x,y+(j+1)*h-8,152,16,'#93899c',0):'')
 return label(91,26,c('成膜直後','As deposited'))+label(337,26,c('加熱後の例','After heating'))+
 series(2,j=>{const y=43+125*j;return layers(15,y,j?12:48,j?8:2,false)+layers(261,y,j?12:48,j?8:2,true)+arrow(182,y+48,247,y+48,warm)})+
 box(103,287,32,15,'#93899c',0)+label(236,300,c('原子が混じる領域','Mixed region'))
}
function qhWell(c){
 return arrow(28,240,28,20)+path('M41 42Q65 145 94 145C140 145 144 29 197 29C254 29 252 193 313 193Q350 193 385 51',navy,3)+
 dot(94,145,8,sea)+dot(313,193,8,sea)+line(95,145,388,145,sea,2,guide)+line(313,193,388,193,sea,2,guide)+
 arrow(373,146,373,192,warm)+label(362,222,'ΔE',warm,20)+label(107,180,c('出発','Start'))+label(288,229,c('到着','End'))+label(99,30,c('エネルギー','Energy'))+label(286,56,c('障壁','Barrier'))+
 arrow(38,253,404,253)+label(214,280,c('水素の位置','Hydrogen position'))
}
function qhLinkage(c){
 return label(66,26,c('高温側','Hot side'),warm)+label(353,26,c('低温側','Cold side'),sea)+label(211,26,'ΔT = 20 K')+
 series(2,j=>{const y=95+119*j;return box(22,y-41,79,82,warm,5)+box(324,y-41,79,82,sea,5)+box(101,y-(j?25:2.5),223,j?50:5,pale,0)+arrow(116,y,309,y,navy,j?5:2.5)+label(213,y-33,j?'0.5 W/K':'0.05 W/K')+label(212,y+46,j?'10 W':'1 W',warm,18)})
}
function ggThree(c){
 return series(3,j=>box(9+141*j,46,130,146,pale))+series(12,k=>dot(29+k%4*30,79+38*Math.floor(k/4),10,navy)+dot(42+k%4*30,95+38*Math.floor(k/4),4,sea))+
 box(181,70,66,98,navy,7)+series(12,k=>dot(192+15*(k%4),119+15*Math.floor(k/4),6,'#efb47e'))+arrow(215,70,215,39,warm)+arrow(215,192,215,169,sea)+
 box(349,63,12,110,navy,4)+series(3,k=>arrow(302,90+31*k,346,90+31*k,sea))+arrow(361,120,412,80,warm)+label(405,66,'n',warm)+
 series(3,j=>label(74+141*j,25,[c('電極','Electrode'),c('熱量計','Calorimeter'),c('放電','Discharge')][j])+label(74+141*j,222,['H/Pd',c('熱量','Energy'),c('粒子数','Counts')][j]))
}
function ggXrd(c){
 return series(2,j=>{const x=110+j*209,y=j?43:83
 return label(x,25,j?c('吸蔵後','Loaded'):c('吸蔵前','Before'))+line(x-96,139,x+96,139,navy,1.5,guide)+arrow(x-89,139-y,x,139,sea)+arrow(x,139,x+89,139-y,sea)+
 series(10,k=>dot(x-80+k%5*40,145+Math.floor(k/5)*(j?67:43),9,navy))+(j?series(4,k=>dot(x-60+40*k,178,5,warm)):'')+
 label(x,252,j?c('広い面間隔','Wider spacing'):c('狭い面間隔','Closer spacing'))})
}
function ggLag(c){
 const p=t=>t<15?1-Math.exp(-t/5):(1-Math.exp(-3))*Math.exp((15-t)/5)
 return path('M47 39V206H407',navy)+path('M47 58H224V206H401',sea,3,guide)+
 path(series(151,k=>(k?'L':'M')+(47+2.36*k)+' '+(206-148*p(k/5))),warm,3)+
 series(3,j=>label(25,211-74*j,j/2))+series(4,j=>label(47+118*j,232,10*j))+
 label(43,26,'W')+label(225,265,c('時間（分）','Time (min)'))+label(143,38,c('電力','Input'),sea)+label(303,105,c('外への放熱','Heat loss'),warm)+line(294,114,270,143,warm,1.8)
}
function ggPulse(c){
 return box(18,42,260,159,pale)+path('M18 42H278V201H18Z',navy)+box(134,63,16,119,navy,2)+label(142,26,c('陰極の金属線','Wire cathode'),navy)+
 series(3,j=>arrow(45,76+45*j,127,76+45*j,sea))+label(79,108,'D⁺',sea)+
 arrow(151,115,344,73,warm)+label(251,79,'n',warm,19)+box(348,43,52,65,sea)+label(351,137,c('検出器','Detector'))+
 arrow(142,181,142,228,navy)+box(134,232,16,42,navy,2)+label(281,257,c('照射後に分析','Assay after exposure'))
}
function lcChain(c){
 const D=(x,y)=>dot(x,y,16,navy)+label(x,y+6,'d','white'),N=(x,y)=>dot(x,y,13,sea)+label(x,y+5,'n','white')
 return label(82,27,c('光分解','Breakup'))+label(30,70,'γ',warm,22)+arrow(47,64,97,64,warm)+D(116,64)+arrow(135,64,223,64)+N(244,64)+label(282,70,'+ p')+
 arrow(244,81,244,120,sea)+D(244,140)+label(118,147,c('重陽子が加速','Deuteron recoil'))+arrow(244,160,244,206,warm)+
 D(244,226)+D(195,226)+label(111,232,c('核融合','Fusion'))+arrow(264,226,313,226)+N(331,226)+label(380,232,'+ ³He')+label(333,272,'2.45 MeV',sea)
}
function lcDensity(c){
 return series(2,j=>{const x=25+211*j,w=j?123:133,y=78
 return label(x+80,27,j?'TiD₂':'ErD₃')+box(x,y,w,w,pale,0)+path('M'+x+' '+y+'h'+w+'v'+w+'h-'+w+'Z m0 0 l25 -27 h'+w+'v'+w+'l-25 27 M'+(x+w)+' '+y+'l25 -27',navy)+dot(x+w/2+12,y+w/2-13,13,sea)+label(x+80,249,j?'0.22 nm':'0.23 nm')})
}
function lcImpact(c){
 const n=(x,y)=>dot(x,y,14,sea)+label(x,y+6,'n','white'),d=(x,y)=>dot(x,y,21,navy)+label(x,y+6,'d','white')
 return label(215,24,c('衝突前','Before impact'))+n(64,71)+arrow(82,71,262,71,sea)+label(172,57,'v',sea,19)+d(290,71)+label(355,77,c('静止','At rest'))+line(20,117,408,117,navy,1,guide)+label(215,148,c('衝突後','After impact'))+
 n(157,205)+arrow(140,205,80,205,sea)+label(110,186,'−v/3',sea)+d(216,205)+arrow(240,205,360,205,warm)+label(300,186,'2v/3',warm)
}
function lcRead(c){
 return series(2,j=>{const y=86+134*j,r=j?15:34
 return label(116,y-51,j?c('浅い角度で散乱','Glancing blow'):c('正面に近い衝突','Near head-on'))+
 box(122,y-37,290,96,pale)+dot(28,y,10,sea)+label(27,y+31,'n',sea)+arrow(42,y,167,y,sea)+dot(181,y,11,navy)+
 arrow(j?183:191,y+(j?10:1),j?185:303,j?y+22:y+13,warm)+dot(j?188:340,j?y+38:y+17,r,'#f4b56b')+label(j?188:340,j?y+44:y+23,'p',navy,18)+
 arrow(j?192:182,y-(j?2:11),j?365:184,y-31,sea)+label(j?381:205,y-22,'n',sea)})
}
function aeTwin(c){
 return series(2,j=>{const x=110+210*j
 return label(x,27,j?c('放射線検出器','Radiation detectors'):c('熱量計','Calorimeter'))+box(x-79,52,158,162,j?pale:navy,24)+box(x-69,62,138,142,'white',16)+
 box(x-28,108,56,50,pale)+series(8,k=>dot(x-18+12*(k%4),124+16*Math.floor(k/4),5,navy))+
 (j?box(x-57,49,114,18,sea)+box(x+59,90,18,84,sea)+arrow(x,110,x,70,sea)+arrow(x+29,134,x+57,125,sea):arrow(x,105,x,62,warm)+arrow(x,161,x,204,warm)+arrow(x+30,134,x+68,134,warm)+arrow(x-30,134,x-68,134,warm))+
 label(x,245,j?c('粒子の数','Particle count'):c('熱流','Heat flow'),j?sea:warm)})
}
function aeCycle(c){
 return series(2,j=>{const x=111+207*j
 return label(x,26,j?c('放出','Release'):c('吸蔵','Uptake'))+dot(x-6,57,7,sea)+dot(x+7,57,7,sea)+arrow(x,j?110:71,x,j?71:110,sea)+
 box(x-83,115,166,97,pale)+series(15,k=>dot(x-66+33*(k%5),131+32*Math.floor(k/5),11,navy))+series(j?2:8,k=>dot(x-49+33*(k%4),147+32*Math.floor(k/4),6,sea))+
 series(3,k=>arrow(x-48+48*k,j?252:215,x-48+48*k,j?215:252,warm))+label(x,280,j?c('吸熱','Heat in'):c('発熱','Heat out'),warm)})
}
function aeNear(c){
 return series(2,j=>{const x=22+210*j,s=j?91:163
 return label(x+87,24,j?c('密着','Close contact'):c('離れた配置','Separated'))+box(x,44,174,177,pale)+box(x,62,174,18,navy,0)+label(x+87,76,'Pd','white',15)+box(x,80,174,10,purple,0)+box(x,s,174,58,sea,0)+
 arrow(x+54,86,x+72,130,warm)+(j?series(8,k=>line(x+72+9*Math.cos(k*.785),130+9*Math.sin(k*.785),x+72+17*Math.cos(k*.785),130+17*Math.sin(k*.785),'white',3)):dot(x+72,130,5,warm))+
 label(x+87,251,j?c('発光','Flash'):c('液中で停止','Stopped in liquid'))})+label(215,289,c('緑の層：シンチレーター','Green: scintillator'),sea)
}
function euEtch(c){
 return series(2,j=>{const x=20+210*j
 return label(x+87,28,j?c('処理後','After etching'):c('処理前','Initial track'))+box(x,j?108:66,176,j?130:172,pale,0)+
 (j?line(x,66,x+176,66,navy,1,guide)+path('M263 107 L317 201 L371 107','white',2,'style="fill:white"')+line(263,108,317,201,sea,3)+line(317,201,371,108,sea,3)+arrow(386,108,386,201,warm)+label(398,161,'d',warm):line(x+87,66,x+87,221,warm,4)+arrow(x+87,36,x+87,61,warm))+
 label(x+88,265,j?c('面も後退','Surface recedes'):c('細い傷','Latent damage'))})
}
function euPits(c){
 return box(16,78,398,190,pale,0)+series(3,j=>{const x=84+131*j,h=j===2?161:13,w=j===2?52:37
 return label(x,30,[c('電極付近','Electrode'),c('超音波','Ultrasound'),'²⁴¹Am'][j])+label(x,62,j===2?'≈ 20 µm':'< 2 µm',sea)+
 path('M'+(x-w)+' 77 Q'+x+' '+(77+2*h)+' '+(x+w)+' 77',navy,2,'style="fill:white"')})+
 line(21,239,404,239,navy,1,guide)+label(99,230,c('深さ 20 µm','20 µm below surface'))
}
function euJet(c){
 return series(3,j=>{const x=75+j*140
 return box(x-63,46,126,155,pale,2)+box(x-63,201,126,13,navy,0)+label(x,28,[c('気泡','Bubble'),c('陥没','Collapse'),c('噴流','Jet')][j])+
 (j===0?dot(x,134,47,'white')+arrow(x,53,x,84,sea)+arrow(x-56,87,x-37,109,sea)+arrow(x+56,87,x+37,109,sea):j===1?path('M173 153 Q174 91 203 129 Q215 165 227 129 Q256 91 257 153 Q215 207 173 153',sea,2,'style="fill:white"')+arrow(x,56,x,138,sea):dot(x-23,173,16,'white')+dot(x+23,173,16,'white')+arrow(x,96,x,198,sea)+line(x-7,196,x-26,188,warm,3)+line(x+7,196,x+26,188,warm,3))})+label(215,244,c('樹脂の表面','Plastic surface'))
}
function euCell(c){
 return box(95,90,240,180,pale,0)+box(139,90,152,140,'white',0)+box(87,75,256,15,navy,0)+box(172,114,86,95,navy)+label(215,166,c('粉末','Powder'),'white')+
 arrow(215,110,215,41,warm)+label(215,25,c('上ぶたからの熱損失','Loss through the lid'),warm)+
 series(2,j=>{const x=115+200*j
 return arrow(215+(j?48:-48),164,215+(j?150:-150),164,sea)+dot(x-18,135,6,sea)+dot(x+18,135,6,sea)+line(x-18,135,x+18,135,sea,2)+label(x,120,'ΔT',sea)})+
 label(215,257,c('断熱材','Insulation'))+label(215,299,c('外側は恒温水槽','Constant-temperature bath'),sea)
}
function boBank(c){
 return label(91,30,c('目標出力','Target'))+box(72,55,38,167,navy,10)+box(80,61,5,148,sea)+line(60,57,60,221,navy,1)+label(32,144,'1.2 m',navy,14)+label(91,249,'24 kW',warm,19)+arrow(131,133,191,133,sea)+label(159,115,'× 25')+
 label(307,30,c('25本の配置例','Possible layout'))+series(25,j=>{const x=237+j%5*35,y=67+35*Math.floor(j/5);return dot(x,y,15,navy)+dot(x,y,9,warm)+dot(x,y,5,'white')})+label(307,249,'600 kW',warm,19)
}
function boPaths(c){
 return series(2,j=>{const y=61+155*j
 return label(215,y-34,j?c('発熱モジュール','Heat module'):c('水素バーナ','Hydrogen burner'))+
 label(52,y+5,j?'H₂':'H₂ + O₂')+arrow(97,y,133,y,navy)+box(139,y-19,152,38,pale)+label(215,y+6,j?'Ni / Cu':c('燃焼','Flame'),warm)+
 (j?'':arrow(295,y,339,y)+label(376,y+6,'H₂O'))+
 series(3,k=>arrow(177+k*38,y+21,177+k*38,y+54,warm))+
 label(65,y+77,c('給水','Water'),sea)+box(133,y+55,162,30,sea)+arrow(101,y+70,131,y+70,sea)+arrow(297,y+70,336,y+70,sea)+label(374,y+76,c('蒸気','Steam'),sea)+label(215,y+76,c('熱交換','Heat transfer'),'white')})
}
function boCondense(c){
 return label(215,27,c('水蒸気を含む排ガス','Moist exhaust'))+arrow(378,54,55,54,navy)+
 series(7,j=>dot(99+j*39,84+(j%2)*9,6,sea))+box(49,136,332,60,navy,0)+box(49,145,332,42,pale,0)+arrow(21,166,408,166,sea,4)+
 series(4,j=>dot(111+j*61,129,8,sea)+arrow(131+j*61,104,131+j*61,158,warm))+
 label(84,221,c('冷たい給水','Cold water'),sea)+label(332,221,c('予熱された水','Warm water'),warm)
}
function boSteam(c){
 return label(69,27,'20 °C')+label(215,27,'158.8 °C')+label(359,27,'158.8 °C')+
 series(3,j=>{const x=16+145*j;return box(x,50,108,100,pale)+box(x,150-[91,72,0][j],108,[91,72,0][j],sea,0)+(j===1?series(6,k=>dot(x+19+35*(k%3),94+28*Math.floor(k/3),6,'white')):'')+(j===2?series(10,k=>dot(x+13+k%4*26,64+Math.floor(k/4)*32,5,sea)):'')+
 label(x+54,177,[c('給水','Feed'),c('沸騰開始','Boiling starts'),c('乾き蒸気','Dry steam')][j])})+
 arrow(128,100,157,100,warm)+arrow(273,100,302,100,warm)+box(20,203,86,38,navy,0)+box(106,203,304,38,warm,0)+label(63,228,'586','white')+label(258,228,'2,086','white')+label(215,270,'586 + 2,086 = 2,672 kJ/kg')
}
function brBalance(c){
 return series(2,j=>{const y=50+104*j;return label(215,y-19,j?c('刺激あり','Pulses on'):c('刺激なし','Pulses off'))+
 box(15,y,j?340:400,43,navy,0)+label(180,y+28,j?'34 W':'40 W','white',19)+(j?box(355,y,50,43,sea,0)+label(380,y+28,'5 W','white')+box(405,y,10,43,warm,0)+arrow(367,228,409,201,warm)+label(338,237,'1 W',warm):'')})+
 label(202,270,c('紺：ヒーター　緑：パルス','Navy: heater     Green: pulses'))
}
function brTube(c){
 return box(10,12,410,245,pale)+label(215,40,c('水素ガス','Hydrogen'))+dot(145,149,97,warm)+dot(145,149,82,'white')+dot(145,149,68,warm)+dot(145,149,53,navy)+dot(145,149,27,pale)+
 series(3,j=>{const x=[221,214,145][j],y=[92,121,149][j]
 return line(x,y,273,78+63*j,sea,2)+dot(x,y,4,sea)+label(342,84+63*j,[c('金属','Metal'),c('絶縁膜','Insulator'),c('ヒーター','Heater')][j])})
}
function brCircuit(c){
 return box(14,90,94,54,navy)+label(61,123,c('発生器','Generator'),'white')+line(108,117,326,117,navy,3)+box(171,96,76,42,warm)+label(209,123,c('管','Tube'),'white')+
 series(2,j=>{const x=136+148*j;return dot(x,117,5,sea)+line(x,117,x,53,sea,2)+label(x,43,j?'V₂':'V₁',sea,21)})+
 line(326,117,326,226,navy,3)+box(311,139,30,64,pale,0)+label(382,177,c('終端抵抗','Load'))+line(326,226,61,226,navy,3)+line(61,226,61,144,navy,3)+arrow(176,176,243,176,sea)+label(208,166,'I',sea,20)
}
function brTiming(c){
 return series(2,j=>{const y=57+j*176
 return label(215,y-29,j?c('電流の記録が10 ns遅れる','Current trace delayed by 10 ns'):c('同時に記録','Aligned traces'))+
 box(83+j*27,y-12,270-j*27,91,pale,0)+label(26,y+9,'V')+label(26,y+61,'I',sea)+path('M44 '+(y+19)+'H83v-30h270v30H404',navy,3)+path('M44 '+(y+72)+'H'+(83+j*27)+'v-30h270v30H404',sea,3)+label(216,y+102,j?'90 ns  →  4.5 W':'100 ns  →  5 W')})
}
function ehDuct(c){
 return series(2,j=>{const y=43+j*148
 return label(91,y-12,j?'3 : 1':'1 : 3')+box(14,y,220,40,pale,0)+box(14,y+41,220,40,pale,0)+
 series(2,k=>label(61,y+25+k*41,k?'214.9 °C':'384.5 °C',k?sea:warm)+series(k===j?1:3,l=>{const h=y+41*k+(k===j?20:9+l*11);return arrow(114,h,227,h,k?sea:warm,2)}))+
 path('M234 '+y+'l54 32h117m-171 49l54 -32h117',navy)+label(348,y+26,j?'342.1 °C':'257.3 °C',navy,20)+arrow(299,y+41,389,y+41,navy)})
}
function ehArea(c){
 const cp=[1.01252,1.01411,1.01602,1.01829,1.02091,1.02391,1.02730,1.03109,1.03530,1.03957,1.04415,1.04906]
 return label(214,25,'cₚ   [kJ/(kg·K)]')+series(12,j=>{const h=155*cp[j];return box(69+27*j,217-h,26,h,pale,0)+line(69+27*j,217-h,95+27*j,217-h,sea,3)})+
 arrow(68,217,68,38)+arrow(68,217,414,217)+label(38,66,'1.0')+label(48,221,'0')+label(106,244,'307.15 K')+label(358,244,'572.85 K')+label(227,143,'Δh ≈ 273 kJ/kg',navy,21)+label(227,177,c('面積の合計','Total area'),sea)
}
function ehControl(c){
 return label(144,28,c('触媒なし','No catalyst'))+label(320,28,c('触媒あり','With catalyst'))+series(4,j=>{const x=74+175*(j%2),y=50+124*Math.floor(j/2)
 return (j%2?'':label(40,y+57,j?'H₂':'Ar',navy,20))+box(x,y,141,102,pale,15)+series(12,k=>{const X=x+18+34*(k%4),Y=y+16+22*Math.floor(k/4);return j<2?dot(X,Y,6,purple):dot(X-4,Y,5,sea)+dot(X+5,Y,5,sea)})+box(x+11,y+81,119,9,navy,0)+(j%2?series(10,k=>dot(x+17+12*k,y+77,5,warm)):'')})
}
function fuRound(c){
 return label(215,30,c('シリーズ累計　27億円','Series total: ¥2.7 billion'))+line(15,56,415,56,navy,2)+line(15,56,15,70,navy,2)+line(415,56,415,70,navy,2)+box(15,80,234,70,navy,0)+box(249,80,166,70,sea,0)+label(132,122,c('15.8億円','¥1.58 bn'),'white',20)+label(332,122,c('11.2億円','¥1.12 bn'),'white',20)+label(132,182,c('それまで','Earlier'))+label(332,182,c('今回','Latest'),sea)
}
function fuShares(c){
 return series(2,j=>{const y=26+j*138;return box(9,y+21,102,71,pale)+box(316,y+21,105,71,pale)+label(60,y+63,c('買い手','Buyer'))+label(368,y+63,j?c('元の株主','Seller'):c('発行会社','Company'))+
 arrow(117,y+34,309,y+34,sea)+label(212,y+22,c('代金','Payment'),sea)+arrow(309,y+79,117,y+79,warm)+label(212,y+105,j?c('既存の株式','Existing shares'):c('新しい株式','New shares'),warm)})
}
function fuFilm(c){
 return series(2,j=>{const x=15+210*j
 return label(x+95,28,j?c('一部に穴','With a gap'):c('連続膜','Continuous film'))+box(x,49,190,168,pale,0)+label(x+30,80,'Ni')+label(x+30,197,'Ni')+
 (j?box(x,109,76,50,warm,0)+box(x+114,109,76,50,warm,0):box(x,114,190,40,warm,0))+label(x+32,140,'Cu','white')+
 dot(x+95,191,9,sea)+arrow(x+95,178,x+95,68,sea,4)+label(x+95,246,j?'12.5 nm':'10 nm')})
}
function tbSides(c){
 return box(12,53,174,185,pale)+box(190,44,54,204,navy,0)+box(248,53,170,185,'#d4efee')+label(95,28,c('プラズマ','Plasma'))+label(217,28,'Pd')+label(332,28,c('電解液','Electrolyte'))+
 series(3,j=>{const y=91+j*52;return label(56,y+6,'D⁺')+arrow(80,y,185,y,warm)+dot(201,y,6,warm)+dot(232,y+13,6,sea)+arrow(314,y+13,247,y+13,sea)+label(352,y+19,'D₂O')})+
 arrow(199,143,110,57,purple)+label(121,83,'n',purple)+label(99,267,'−30 kV',warm)+label(334,267,'200 mA',sea)
}
function tbDepth(c){
 return label(215,25,c('パラジウム板全体','Entire Pd sheet'))+box(62,51,310,40,pale,0)+box(61,51,4,40,warm,0)+label(215,77,'300 µm')+
 line(62,92,62,171,navy,1,guide)+line(65,92,371,171,navy,1,guide)+label(270,139,c('表面の拡大','Surface detail'))+
 box(62,171,310,101,pale,0)+series(3,j=>{const x=[208,264,232][j],y=195+j*26;return arrow(16,y,x-9,y,warm)+dot(x,y,6,warm)})+
 line(62,287,234,287,navy,2)+line(62,279,62,294,navy,2)+line(234,279,234,294,navy,2)+label(147,314,'≈ 0.18 µm')
}
function tbPulse(c){
 return box(176,46,216,167,pale,0)+arrow(39,214,406,214)+arrow(40,214,40,29)+label(111,25,c('光の強さ','Light signal'))+
 path('M42 212L65 51C88 179 125 205 392 212',purple,4)+path('M42 212L65 96C100 146 195 177 392 205',sea,4)+
 label(268,83,c('遅れて届く光','Delayed light'))+label(248,145,c('中性子','Neutron'),sea)+label(97,200,'γ',purple,20)+label(363,243,c('時間','Time'))
}
function tbCycle(c){
 return label(55,46,c('一度目','Run 1'))+box(114,17,291,48,navy)+label(260,47,c('イオン照射 2時間','Ions for 2 h'),'white')+
 arrow(260,68,260,94)+box(113,98,292,51,pale)+label(259,129,c('真空加熱 400℃・1時間','Vacuum: 400 °C for 1 h'))+arrow(260,151,260,177)+
 label(55,213,c('二度目','Run 2'))+box(114,181,291,48,navy)+label(260,212,c('イオン照射を継続','Ion beam stays on'),'white')+box(250,234,155,42,sea)+label(328,261,c('電解を追加','Electrolysis'),'white')
}
function yieldFrame(c){
 return series(2,j=>{const y=77+122*j;return box(12,y-60,406,107,j?'#dcf4f1':pale)+label(215,y-34,j?c('重心と一緒に動く','Moving with the centre of mass'):c('実験室で見る','Laboratory frame'))+
 dot(75,y,13,warm)+dot(354,y,13,sea)+arrow(93,y,j?168:243,y,warm)+label(j?131:170,y+30,j?'v/2':'v',warm)+(j?arrow(336,y,261,y,sea)+label(298,y+30,'v/2',sea):label(354,y+34,c('静止','At rest'),sea))})
}
function yieldBranch(c){
 return box(21,173,387,82,pale,0)+series(8,j=>dot(43+49*j,228,11,'#afc5da'))+label(335,202,c('金属箔','Foil'))+
 arrow(201,36,201,177)+label(201,25,'D⁺')+dot(201,192,10,navy)+arrow(195,186,80,86,warm)+arrow(210,185,346,85,sea)+
 box(19,47,122,35,warm)+label(80,70,c('シリコン','Silicon'),'white')+box(266,47,155,35,sea)+label(343,70,c('シンチレータ','Scintillator'),'white')+label(58,118,c('陽子','Proton'),warm)+label(68,148,'3.02 MeV',warm)+label(363,118,c('中性子','Neutron'),sea)+label(363,148,'2.45 MeV',sea)
}
function yieldFloor(c){
 return box(150,39,237,188,pale,0)+arrow(39,227,405,227)+arrow(39,227,39,22)+label(95,23,c('相対収率','Relative yield'))+
 label(244,70,c('当てはめ','Fit interval'))+path('M42 214 Q90 195 150 166',navy,3,guide)+path('M42 169 L123 169 Q230 166 387 45',warm,4)+
 label(94,131,c('ほぼ一定','Nearly flat'),warm)+label(94,153,c('約2 keV以下','≤ ~2 keV'),warm)+label(47,249,'0.25')+label(150,249,'2.5')+label(388,249,'6.5')+label(224,280,c('重心系のエネルギー（keV）','Centre-of-mass energy (keV)'))
}
function calFoam(c){
 return series(2,j=>{const x=30+213*j;return label(x+77,26,j?c('泡の層あり','Foam layer'):c('泡の層なし','Clear surface'))+
 box(x,111,154,104,'#ccebe9',0)+path('M'+x+' 61v155h154V61',navy,4)+box(x+45,177,64,14,warm)+label(x+77,157,'2 W')+
 (j?series(19,k=>dot(x+10+15*(k%10)+(k>9?6:0),104-(k>9?13:0),7,sea)+dot(x+10+15*(k%10)+(k>9?6:0),104-(k>9?13:0),5,'white')):'')+
 series(3,k=>arrow(x+30+47*k,j?79:103,x+30+47*k,j?55:45,warm,j?1.8:3.6))+label(x+77,246,j?'ΔT = 11 K':'ΔT = 10 K')})
}
function calBar(c){
 return box(37,12,355,228,pale)+box(110,28,210,85,navy)+label(215,79,c('密閉した電解槽','Closed cell'),'white')+
 box(184,113,62,130,'#a2c3d5',0)+series(5,k=>dot(215,127+24*k,6,purple))+arrow(170,122,170,235,warm,4)+label(110,187,'≈ 87%',warm,19)+
 arrow(318,69,402,69,sea)+label(333,147,c('断熱材','Insulation'))+box(36,243,357,38,sea)+label(215,268,c('温度を一定に保つ板','Temperature-controlled plate'),'white')
}
function calLag(c){
 return arrow(48,219,402,219)+arrow(48,219,48,30)+label(24,34,'W')+
 path('M141 70 C180 134 232 157 381 157H141Z','none',0,'style="fill:#ffdfbd"')+
 path('M48 70 H141 V157 H382',navy,3)+path('M48 70 H141 C180 134 232 157 381 157',warm,4)+label(28,76,'4')+label(28,162,'2')+
 label(232,50,c('熱出力','Heat output'),warm)+arrow(237,60,203,118,warm)+label(203,185,c('電気入力','Power input'))+label(356,244,c('時間','Time'))
}
function calPeak(c){
 return arrow(44,215,407,215)+arrow(44,215,44,24)+label(90,25,c('電気抵抗','Resistance'))+
 path('M47 192 Q198 39 297 39 Q352 39 391 170',sea,4)+line(44,96,397,96,navy,1.6,guide)+
 series(2,j=>{const x=j?363:156;return line(x,96,x,215,warm,1.7,guide)+dot(x,96,6,warm)})+line(297,40,297,215,purple,1.7,guide)+label(294,239,'≈ 0.75',purple)+label(219,266,c('重水素と金属の原子数比','Atomic ratio D/Pd'))
}
function heRecoil(c){
 return series(2,j=>{const y=83+j*135;return box(10,y-67,410,124,j?'#fff1da':pale)+label(213,y-40,j?c('熱になるという仮説','Proposed heat channel'):c('既知の反応','Known reaction'))+
 label(63,y+7,'D + D')+arrow(104,y,157,y)+dot(204,y,23,navy)+label(204,y+5,'⁴He','white')+
 (j?label(258,y+7,'?',warm,24)+series(6,k=>dot(305+34*(k%3),y-16+32*(k>2),10,sea))+label(339,y+45,c('金属','Metal')):arrow(181,y+31,140,y+31,sea)+path('M236 83q10 -25 20 0t20 0t20 0t20 0t20 0t20 0',warm,3)+arrow(356,y,382,y,warm)+label(310,y+35,'γ',warm,22))})
}
function heDilute(c){
 return series(2,j=>{const y=86+j*125;return label(37,y+5,(j+1)+' A')+box(76,y-39,(1+j)*157,78,pale)+series(3*(j+1),k=>{const x=96+45*k+17*Math.floor(k/3);const col=k%3===2?warm:navy;return dot(x,y-7,9,col)+dot(x+14,y-7,9,col)})+dot(124,y+19,6,purple)+label(154+78*j,y+63,j?'28 ppb':'56 ppb',purple)})+label(215,24,c('過剰出力はともに1 W','Excess power fixed at 1 W'))
}
function heMass(c){
 return box(10,15,195,195,pale)+box(224,15,195,195,'#dcf4f1')+label(108,47,'⁴He')+label(320,47,'D₂')+
 series(2,j=>{const x=94+27*j,a=270+76*j;return dot(x,98,14,j?navy:warm)+dot(x,125,14,j?warm:navy)+dot(a,98,14,navy)+dot(a,125,14,warm)})+
 line(287,111,329,111,sea,3,guide)+label(108,182,'4.00260 u')+label(315,182,'4.02820 u')+dot(63,242,9,warm)+label(123,247,c('陽子','Proton'))+dot(250,242,9,navy)+label(318,247,c('中性子','Neutron'))
}
function heLedger(c){
 return box(131,70,168,153,pale)+box(145,164,140,49,navy)+label(215,194,c('金属','Metal'),'white')+label(215,108,c('容器内の気体','Cell gas'))+
 arrow(215,158,215,121,purple)+arrow(25,110,124,110,sea)+label(70,89,c('補充','Refill'),sea)+arrow(304,110,400,110,warm)+label(360,90,c('採取','Sample'),warm)+arrow(304,185,400,185,warm)+label(360,163,c('排気','Purge'),warm)+label(213,23,c('外気の混入？','Air ingress?'))+arrow(215,32,215,66)
}
function metBottle(c){
 return box(18,15,394,250,navy)+box(32,29,366,222,pale)+box(60,63,169,166,'white')+box(60,142,169,87,'#b3e8e8',0)+box(60,49,169,18,sea)+
 box(102,196,84,17,warm)+label(145,188,'10 Ω')+arrow(87,161,87,84,warm)+arrow(204,84,204,161,sea)+label(146,114,c('水蒸気','Vapour'))+
 label(302,70,c('空気','Air'))+arrow(233,164,390,164,warm)+label(311,144,c('熱の流れ','Heat flow'),warm)+label(311,213,c('センサー','Sensor'))+arrow(354,207,398,207)
}
function metClock(c){
 return box(15,72,15,54,warm,0)+box(30,72,185,54,navy,0)+box(215,72,200,54,sea,0)+label(120,105,c('校正','Calibration'),'white')+label(315,105,c('検証','Validation'),'white')+
 label(95,29,c('安定を待つ','Settling'))+arrow(66,37,23,67,warm)+label(31,151,'3 h')+label(215,151,'40 h')+label(396,151,'80 h')+
 arrow(125,161,125,192)+arrow(125,192,308,192)+label(217,179,c('係数を固定','Fixed model'))+label(309,216,c('入力を推定','Infer input'))
}
function metSpan(c){
 const x=v=>181+v*113
 return line(x(0),18,x(0),223,navy,1.8,guide)+series(3,j=>{const y=46+j*65,m=[1,.1,.9][j],d=j===2?1.02:.72,col=j===2?purple:sea
 return label(55,y+6,[c('初日','Day 1'),c('二日目','Day 2'),c('日ごとの差','Difference')][j])+line(x(m-d),y,x(m+d),y,col,3)+dot(x(m),y,7,col)+series(2,k=>line(x(m+(2*k-1)*d),y-8,x(m+(2*k-1)*d),y+8,col,2))})+
 line(94,221,414,221)+series(3,k=>label(x(k),246,k+' W'))
}
function metBlind(c){
 return box(108,76,214,129,pale)+box(127,101,176,44,navy)+label(215,130,c('試料','Sample'),'white')+box(141,151,148,24,warm)+
 label(77,32,c('第三者','Third party'),warm)+line(70,43,70,163,warm,3)+arrow(70,163,140,163,warm)+label(347,32,c('測定者','Analyst'))+
 dot(283,88,6,sea)+line(283,88,361,88,sea,3)+arrow(361,88,361,44,sea)+arrow(215,244,215,180)+label(215,266,c('通常の加熱','Main heater'))+label(69,190,c('追加電力','Extra power'),warm)
}
function lifeFoil(c){
 return box(178,45,75,181,warm)+series(2,j=>{const x=j?253:136;return box(x,45,42,181,pale,0)+box(j?295:111,45,25,181,navy,0)+series(4,k=>box((j?320:91)+k*5,45,5,181,k%2?sea:'#eaa24d',0))})+
 label(216,29,c('ヒーター','Heater'))+label(215,146,'40 V','white')+series(3,k=>arrow(346,81+54*k,404,81+54*k,warm))+
 label(375,54,c('放射','IR'))+label(109,253,'Ni / Cu')+label(313,253,'Ni / Cu')
}
function lifePair(c){
 return series(2,j=>{const x=32+229*j;return label(x+68,31,j?c('濃度が半分','Half density'):c('初めの濃度','Full density'))+series(16,k=>box(x+k%4*35,58+Math.floor(k/4)*35,30,30,j&&(k%4>1||k>7)?pale:sea,4))+label(x+68,228,j?'2 × 2 = 4':'4 × 4 = 16')})+arrow(181,124,244,124)
}
function lifeTail(c){
 const x=t=>62+t*0.083,y=t=>247-167*(.93-.46*Math.exp(-t/5))*(.2*Math.exp(-t/90)+Math.exp(-t/2500))**2
 const curve=(a,b,n,col)=>path(series(n+1,j=>{const t=a+(b-a)*j/n;return (j?'L':'M')+x(t).toFixed(2)+' '+y(t).toFixed(2)}),col,3.5)
 return box(62,31,x(215)-62,216,pale,0)+arrow(55,247,412,247)+arrow(55,247,55,18)+line(x(215),35,x(215),247,purple,1.6,guide)+
 label(25,32,'W')+label(29,84,'1.0')+label(29,168,'0.5')+label(29,251,'0')+curve(0,215,140,navy)+curve(215,4000,300,warm)+
 label(145,46,'215 h',purple)+arrow(133,57,84,82,purple)+label(253,123,c('測定期間外','Beyond the run'),warm)+series(3,j=>label(x(j*2000)-j*6,274,['0','2,000','4,000 h'][j]))
}
function lifeCycle(c){
 return series(2,j=>{const y=48+132*j;return label(212,y-18,j?c('出力が戻らない場合','Incomplete recovery'):c('出力が戻る場合','Full recovery'))+box(192,y-4,44,84,pale,0)+
 arrow(22,y+80,404,y+80)+path('M26 '+(y+7)+'q65 5 158 50',warm,4)+path('M242 '+(y+(j?43:7))+'q65 5 138 '+(j?24:50),warm,4)+label(214,y+44,'H₂',sea)})+label(358,286,c('時間','Time'))
}
function plantJacket(c){
 return path('M93 60v94 Q93 250 215 250 T337 154V60Z',navy,3,'style="fill:#cfe9f4"')+
 path('M132 45v105 Q132 211 215 211 T298 150V45Z',navy,3,'style="fill:white"')+path('M135 89v61 Q135 208 215 208 T295 150V89Z','none',0,'style="fill:#ffe6c9"')+
 arrow(17,82,122,82,navy)+label(58,48,c('蒸気','Steam'))+label(215,128,c('原料','Food'))+series(3,j=>arrow(107,113+22*j,156,113+22*j,warm))+
 arrow(321,146,274,146,warm)+arrow(215,236,215,183,warm)+series(3,j=>dot(310,100+19*j,5,sea))+
 arrow(241,230,385,230,sea)+label(353,264,c('凝縮水','Condensate'),sea)
}
function plantDrops(c){
 return series(2,j=>{const y=50+127*j;return label(93,y-18,j?'x = 0.95':'x = 1.00')+series(20,k=>box(27+k%10*24,y+Math.floor(k/10)*26,20,22,j&&k===19?warm:navy,2))+
 arrow(274,y+23,311,y+23)+label(366,y+30,j?'285 kW':'300 kW',sea,19)})
}
function plantRush(c){
 return box(68,112,320,118,pale,0)+box(68,35,160,77,'#ffdfbd',0)+arrow(67,230,408,230)+arrow(67,230,67,17)+
 path('M68 35H228V112H388',navy,3)+line(68,112,228,112,warm,2,guide)+label(30,41,'500')+label(30,118,'300')+label(31,19,'kW')+
 label(148,80,'50 kWh',warm,20)+label(227,180,c('通常の需要','Normal demand'))+
 series(3,j=>label(69+j*159,255,['8:00','8:15','8:30'][j]))
}
function plantPump(c){
 return box(122,94,182,82,navy)+label(213,130,c('ヒートポンプ','Heat pump'),'white')+label(213,156,'COP 3.2','white')+
 arrow(213,43,213,90,purple,4)+label(213,28,c('電力 100 kW','Electricity: 100 kW'),purple)+
 arrow(16,133,115,133,sea,3.2)+label(64,82,c('温水','Water'),sea)+label(64,105,'65 °C',sea)+label(64,163,'220 kW',sea)+
 arrow(310,133,410,133,warm,3.8)+label(367,82,c('蒸気','Steam'),warm)+label(367,105,'120 °C',warm)+label(367,163,'320 kW',warm)+
 label(213,225,'220 kW + 100 kW = 320 kW')
}
const views={
 plantJacket:[plantJacket,286],plantDrops:[plantDrops,245],plantRush:[plantRush,275],plantPump:[plantPump,250],

 lifeFoil:[lifeFoil,272],lifePair:[lifePair,249],lifeTail:[lifeTail,294],lifeCycle:[lifeCycle,300],

 metBottle:[metBottle,280],metClock:[metClock,235],metSpan:[metSpan,263],metBlind:[metBlind,282],

 heRecoil:[heRecoil,287],heDilute:[heDilute,293],heMass:[heMass,270],heLedger:[heLedger,245],

 calFoam:[calFoam,263],calBar:[calBar,295],calLag:[calLag,260],calPeak:[calPeak,279],

 yieldFrame:[yieldFrame,260],yieldBranch:[yieldBranch,272],yieldFloor:[yieldFloor,295],

 tbSides:[tbSides,284],tbDepth:[tbDepth,333],tbPulse:[tbPulse,258],tbCycle:[tbCycle,292],

 fuRound:[fuRound,202],fuShares:[fuShares,288],fuFilm:[fuFilm,266],

 ehDuct:[ehDuct,296],ehArea:[ehArea,265],ehControl:[ehControl,294],

 brBalance:[brBalance,285],brTube:[brTube,274],brCircuit:[brCircuit,250],brTiming:[brTiming,356],

 boBank:[boBank,270],boPaths:[boPaths,317],boCondense:[boCondense,245],boSteam:[boSteam,288],

 euEtch:[euEtch,284],euPits:[euPits,282],euJet:[euJet,263],euCell:[euCell,318],

 aeTwin:[aeTwin,260],aeCycle:[aeCycle,298],aeNear:[aeNear,306],

 lcChain:[lcChain,290],lcDensity:[lcDensity,270],lcImpact:[lcImpact,250],lcRead:[lcRead,292],

 ggThree:[ggThree,246],ggXrd:[ggXrd,272],ggLag:[ggLag,285],ggPulse:[ggPulse,290],

 qhPath:[qhPath,260],qhMix:[qhMix,320],qhWell:[qhWell,298],qhLinkage:[qhLinkage,282],

 mlFoil:[mlFoil,255],mlLight:[mlLight,290],mlPeak:[mlPeak,284],mlFrame:[mlFrame,280],

 koRange:[koRange,308],koRoute:[koRoute,280],koPressure:[koPressure,266],koFlake:[koFlake,265],koOil:[koOil,278],

 iwFork:[iwFork,267],iwStack:[iwStack,299],iwDepth:[iwDepth,280],iwMeasure:[iwMeasure,273],

 mbPaths:[mbPaths,273],mbTetra:[mbTetra,282],mbArrival:[mbArrival,274],mbLevel:[mbLevel,299],mbPair:[mbPair,268],

 phChip:[phChip,299],phRecoilView:[phRecoilView,268],phComb:[phComb,302],phSteps:[phSteps,265],

 niScale:[niScale,263],niSplit:[niSplit,270],niMix:[niMix,249],niPockets:[niPockets,277],

 scCloud:[scCloud,233],scTurn:[scTurn,289],scDepth:[scDepth,296],scResult:[scResult,263],

 defVac:[defVac,257],defE:[defE,306],defLine:[defLine,273],defGrain:[defGrain,267],

 qdSite:[qdSite,249],qdProbe:[qdProbe,258],qdWalk:[qdWalk,202],qdBend:[qdBend,225],

 hydFit:[hydFit,275],hydPeak:[hydPeak,293],hydSplit:[hydSplit,222],hydFront:[hydFront,311],

 pdWire:[pdWire,291],pdEntry:[pdEntry,335],pdCage:[pdCage,260],pdFilm:[pdFilm,339],

 muAtom:[muonAtom,254],muCycle:[muonLoop,329],muPaths:[muonDissociation,327],muThermal:[muonSensor,285],

 prSplit:[fusionPartitions,300],prKick:[fusionRecoil,278],prSignal:[fusionSignals,361],

 tuFilm:[tunnelFilm,254],tuWave:[tunnelWave,302],tuBarrier:[tunnelCoulomb,338],tuFactor:[tunnelExponent,312],

 cbSites:[coulombSites,272],cbScale:[coulombScale,218],cbTurn:[coulombTurn,265],cbFrames:[coulombFrames,320],

 icNames:[iccfBylines,303],icOptics:[iccfSpectrometer,287],icFlow:[iccfHeatPaths,303],

 termNucleus:[nihoniumFormation,303],termBeam:[thermalAndBeam,280],termLight:[neutronStages,384],

 niFeed:[hydrogenFeed,272],niSites:[nickelLocations,273],niShell:[nickelWall,276],niLight:[reflectedLight,295],

 nhBoundary:[nheBoundary,277],nhGrains:[nheGrains,250],nhTest:[nheHeater,306],nhPaths:[nhePaths,253],

 doeCell:[matchedCells,292],doeArea:[powerAreas,310],doeGas:[gasLedger,288],doeBeam:[foilSides,252],

 repGeometry:[equalArea,318],repInventory:[loadingProbes,298],repControl:[heatStorage,299],

 jonesCell:[neutronCell,300],jonesTime:[neutronTiming,315],jonesScale:[normalisation,348],
 fpLength:[rodLengths,238],fpCell:[calorimeter,300],fpGas:[gasPaths,252],
 rlread:[rlRead,215],rlband:[rlBand,257],rlturn:[rlTurn,236],
 mptexture:[mpTexture,241],mpprobe:[mpProbe,241],mpequal:[mpEqual,190],
 nlgrid:[nlGrid,244],nlpath:[nlPath,250],nlmix:[nlMix,219],
 fmoxide:[fmOxide,232],fmcurve:[fmCurve,274],fmmix:[fmMix,220],
 fvfirst:[fvFirst,270],fvraster:[fvRaster,193],fvaxes:[fvAxes,234],
 stbundle:[stBundle,268],stpulse:[stPulse,270],stpatch:[stPatch,219],
 swread:[swRead,231],swerror:[swError,256],swion:[swIon,254],
 pncell:[pnCell,265],pntime:[pnTime,262],pnorigins:[pnOrigins,218],
 dvcouple:[dvCouple,238],dvpaired:[dvPaired,239],dvmix:[dvMix,248],
 axplane:[axPlane,235],axorder:[axOrder,269],axpeak:[axPeak,267],
 aunet:[auNet,280],augap:[auGap,240],aulevel:[auLevel,270],
 eipaths:[eiPaths,263],eicharge:[eiCharge,252],
 idcases:[idCases,237],gdtemp:[gdTemp,263],idmotif:[idMotif,239],
 imdefects:[imDefects,230],impair:[imPair,262],impulse:[imPulse,234],
 gslayers:[gsLayers,252],gsmark:[gsMark,235],gsoven:[gsOven,283],
 odwrite:[odWrite,236],odpaths:[odPaths,267],odread:[odRead,246],
 mtwind:[mtWind,273],mtlayers:[mtLayers,238],mttrack:[mtTrack,238],
 hmgrain:[hmGrain,259],hmhill:[hmHill,255],hmlayer:[hmLayer,238],hmwindow:[hmWindow,278],hmwidth:[hmWidth,224],
 drpair:[drPair,251],drcontact:[drContact,279],drbond:[drBond,249],
 pcplug:[pcPlug,247],pcpulse:[pcPulse,289],pcrim:[pcRim,246],
 selpath:[selPath,251],selgrid:[selGrid,294],selpair:[selPair,278],
 rrsites:[rrSites,246],rrbridge:[rrBridge,283],rrheat:[rrHeat,282],
 sofork:[soFork,277],soaxes:[soAxes,264],sotilt:[soTilt,258],
 sttorque:[stTorque,264],stlayer:[stLayer,263],sttest:[stTest,277],
 mjpair:[mjPair,267],mjcount:[mjCount,262],mjsym:[mjSym,260],
 tjfaces:[tjFaces,275],tjwidth:[tjWidth,272],tjpaths:[tjPaths,262],
 ftstack:[ftStack,275],ftread:[ftRead,270],fttwo:[ftTwo,262],
 frcell:[frCell,306],frpulse:[frPulse,252],frcyl:[frCylinder,244],
 hfox:[hfOxygen,246],hfaxis:[hfAxis,252],hfthin:[hfThin,249],
 wearwall:[wearWall,264],wearspan:[wearSpan,242],weartail:[wearTail,280],
 qlcpeaks:[qlcPeaks,250],qlcpath:[qlcPath,234],qlctail:[qlcTail,243],
 nandcuts:[nandCuts,300],nandshape:[nandShape,228],nandwrite:[nandWrite,256],
 hbmstack:[hbmStack,266],hbmside:[hbmSide,246],
 dramshare:[dramShare,245],drampaths:[dramPaths,258],dramsets:[dramSets,230],
 sramcell:[sramCell,260],srambutterfly:[sramWings,290],sramwindow:[sramWindow,225],
 wcgrain:[wcgrain,290],wcslip:[wcslip,286],copool:[copool,282],cobridge:[cobridge,285],
 coatrake:[coatrake,280],coatmix:[coatmix,275],
 dryweb:[dryweb,300],dryfront:[dryfront,289],calroll:[calroll,288],calstage:[calstage,288],
 formfilm:[formfilm,279],formwindow:[formwindow,278],
 zntetra:[zntetra,295],znpile:[znpile,314],fourpins:[fourpins,292],currentpath:[currentpath,288],
 rrtransfer:[rrtransfer,329],rrpellet:[rrpellet,288],cfline:[cfline,319],cflayers:[cflayers,314],
 ifpull:[ifpull,285],ifrecover:[ifrecover,300],utecho:[utecho,296],utshadow:[utshadow,288],
 reactants:[reactants,256],heating:[heating,273],spinel:[spinel,287],ambiguity:[ambiguity,252],
 planes:[planes,260],domainflip:[domainflip,268],polwall:[polwall,294],boundaryvolts:[boundaryvolts,298],
 necking:[necking,278],spacers:[spacers,252],avacancy:[avacancy,284],pointphase:[pointphase,266],
 periodic:[periodic,271],pressure:[pressure,284],partition:[partition,248],thermal:[thermal,292],repeat:[repeat,276],
 puller:[puller,326],bridge:[bridge,295],cascade:[cascade,294],
 gap:[bands,280],layer:[reaction,247],stack:[stack,312],phase:[islands,275],teeth:[motor,338],origin:[pore,280],
 links:[octahedra,220],hull:[envelope,315],odds:[density,260],lattice:[sites,260],contact:[pads,264],edges:[edges,272]
}
export function diagram(id,c,title){
 const [draw,h]=views[id]
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 '+h+'" role="img" aria-label="'+title+'" font-weight="600">'+box(0,0,430,h,'#f6f9fc')+draw(c)+'</svg>'
}
