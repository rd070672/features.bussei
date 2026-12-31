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
const views={gap:[bands,280],layer:[reaction,247],stack:[stack,312],phase:[islands,275],teeth:[motor,338],origin:[pore,280]}
export function diagram(id,c,title){
 const [draw,h]=views[id]
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 '+h+'" role="img" aria-label="'+title+'" font-weight="600">'+box(0,0,430,h,'#f6f9fc')+draw(c)+'</svg>'
}
