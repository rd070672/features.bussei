// Author-drawn cross-sections. No external images or fonts.
const range=n=>Array.from({length:n},(_,i)=>i)
const tile=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`
const arrow=(x,y,h,c)=>`<path d="M${x} ${y}v${h}m-7 -8l7 8 7 -8" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const gold='#ffcd79',blue='#60c7ed',teal='#79ebd5',coral='#ff9670',navy='#102943'
const art={
'solid-cell':()=>`
    ${[0,1,2,3,4].map(j=>arrow(68+j*57,9,33,gold)).join('')}
    ${tile(24,54,316,14,'url(#steel)')+tile(32,73,300,5,gold)+tile(32,80,300,68,'#234b59')}
    ${range(10).map(i=>circle(47+i*30,96+i%2*6,13,teal)+circle(47+i*30,131-i%2*4,12,i===6||i===7?'#60979e':coral)).join('')}
    <path d="M32 149H176Q223 159 266 149H332V173H32Z" fill="#7bdbd0"/>
    ${tile(32,175,300,15,'#a9c5dc')+tile(32,192,300,5,gold)+tile(24,202,316,14,'url(#steel)')}
    <g transform="translate(0 256) scale(1 -1)">${range(5).map(j=>arrow(68+j*57,0,30,gold)).join('')}</g>
    <path d="M181 147 Q226 133 261 147Q222 156 181 147Z" fill="#0b1d36"/>
    ${[0,1,2].map(i=>arrow(66+i*47,132,48,navy)).join('')}`,
  pipeline:()=>`
    <path d="M55 30H316V224H55V149L97 127L55 105Z" fill="url(#steel)"/>
    <path d="M96 127H135L151 119L163 132L176 125L194 131L209 125" stroke="#703226" stroke-width="4" fill="none"/>
    ${[69,185].map(y=>circle(99,y,23,navy)+circle(99,y,15,'#bdcfdd')).join('')}
    ${range(4).map(i=>`<ellipse cx="209" cy="125" rx="${12+12*i}" ry="${9+10*i}" stroke="#9e442d" stroke-width="1.5" opacity="${1-i*.18}" fill="none"/>`).join('')}
    ${circle(209,125,5,'#a73d28')}
    <g transform="translate(99 69) scale(1 -1)">${arrow(0,0,60,gold)}</g>${arrow(99,185,60,gold)}
    <path stroke="white" stroke-dasharray="4 4" d="M99 92V162M209 130V162"/>
    <path d="M99 158H209M99 154V162M209 154V162" stroke="#102943" stroke-width="2"/>
    <text x="154" y="178" font-size="18" font-style="italic" text-anchor="middle" fill="#102943">a</text>
    ${[45,87,129,170,209].map((y,i)=>circle(17+i%2*13,y,6,teal)+circle(26+i%2*13,y+6,6,blue)).join('')}`,
  cable:()=>`
    <g transform="translate(180 127)">
     ${[119,113,96,88,80,70,62,52,44,35].map((r,i)=>circle(0,0,r,['url(#steel)',navy,'#82a9c3',coral,navy,gold,navy,teal,navy,'url(#cool)'][i])).join('')}
     ${[84,66,48].map((r,j)=>range([30,24,18][j]).map(i=>`<path d="M-4 -${r+4}L4 -${r-4}" transform="rotate(${i*[12,15,20][j]})" stroke="${navy}" opacity=".6" stroke-width="2"/>`).join('')).join('')}
     ${range(6).map(i=>circle(20*Math.cos(i*Math.PI/3),20*Math.sin(i*Math.PI/3),3,'#abdff3')).join('')}
     <text x="0" y="5" font-size="14" text-anchor="middle" fill="white">N₂</text>
    </g>
    ${[0,1,2].map(i=>`<g transform="translate(180 127) rotate(${i*20+70})">${arrow(0,-160,32,coral)}</g>`).join('')}`,
  fusion:()=>`${range(3).map(i=>`<g transform="translate(${i*144-30} 0)" opacity="${i===1?1:.42}">
   ${tile(0,66,136,168,'url(#steel)')}
   ${circle(68,157,57,'#e69359')+circle(68,157,47,'#824831')+circle(68,157,39,'url(#cool)')}
   <path d="M46 148q22 -10 44 0M46 165q22 -10 44 0M52 180q16 -7 32 0" stroke="#c3f4ff" fill="none" stroke-width="2"/>
   ${range(4).map(j=>arrow(20+j*32,14,40,gold)).join('')}
   ${tile(0,66,136,6,coral)}
   </g>`).join('')}`,
  tandem:()=>`${range(6).map(i=>`<g transform="translate(${32+i*53} 0) skewX(-12)">${arrow(31,13,51,i<3?'#607990':gold)}</g>`).join('')}
    <path d="M0 0H187L160 82H0Z" fill="#08101c" opacity=".45"/>
    ${tile(29,80,306,9,'#abdceb')+tile(29,93,306,20,coral)+tile(29,116,306,49,'#398f87')+tile(29,168,306,8,gold)+tile(29,179,306,51,'#426da4')+tile(29,233,306,6,'#b6cfdd')}
    ${range(19).map(i=>circle(38+i*16,103,6,navy)).join('')}
    ${range(12).map(i=>`<path d="M${41+i*24} 117l7 19 -10 14 8 14" fill="none" stroke="#72c5b8" stroke-width="2"/>`).join('')}
    ${range(9).map(i=>circle(50+i*34,204,5,blue)).join('')}`,
  electrolysis:()=>`${tile(32,20,34,215,'#577993')+tile(70,20,84,215,'#19415b')+tile(158,20,47,215,'#9ad9ca')+tile(209,20,68,215,'#19415b')+tile(281,20,34,215,'#577993')}
    ${range(8).map(i=>`${range(3).map(j=>circle(84+j*26+(i%2)*4,36+i*26,11,coral)+circle(84+j*26+(i%2)*4,36+i*26,8,navy)).join('')}
    ${circle(225+i%2*10,36+i*26,10,'#abc3d8')+circle(252+i%2*9,36+i*26,9,'#abc3d8')}`).join('')}
    ${range(3).map(i=>`<g transform="translate(144 ${62+i*66}) rotate(-90)">${arrow(0,0,76,navy)}</g>`).join('')}
    ${[0,1,2,3].map(i=>circle(22+i%2*12,44+47*i,8+i,blue)+circle(329-i%2*8,41+47*i,9+i,teal)).join('')}`
}
export function energyArt(id){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 364 254" aria-hidden="true" overflow="hidden">
  <defs>
    <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#eff4ee"/><stop offset=".26" stop-color="#9fb6c7"/><stop offset="1" stop-color="#59748c"/></linearGradient>
    <linearGradient id="cool" x2="0" y2="1"><stop stop-color="#184976"/><stop offset="1" stop-color="#44bfea"/></linearGradient>
  </defs>${art[id]()}</svg>`
}
