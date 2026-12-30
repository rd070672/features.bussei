// Decorative illustrations only. Quantitative charts live in views.mjs.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const gold='#ffda92'
const node=(x,y,s)=>`<g transform="translate(${x} ${y})"><circle r="25" fill="#0c3042" stroke="${gold}" stroke-width="1.6"/><text y="7" text-anchor="middle" stroke="none" fill="${gold}" font-size="20" font-weight="600">${s}</text></g>`
const illustrations={
 urban:'<path d="M43 184h374M56 194h348"/>'+
  [78,115,151,276,315,358].map((x,i)=>`<g transform="translate(${x} 184)"><rect x="-17" y="-${[84,126,61,108,74,133][i]}" width="34" height="${[84,126,61,108,74,133][i]}" fill="#1b5261"/>${repeat([4,6,3,5,3,6][i],j=>`<path d="M-10 -${13+j*19}h7m6 0h7" stroke-width="4"/>`)}</g>`).join('')+
  '<path d="M157 112H232V47M303 77l-70 35v92" stroke-dasharray="3 5"/>'+node(212,84,'Cu')+node(251,145,'Au'),
 phone:repeat(4,i=>`<g transform="translate(${125+i*65},120) skewY(-19)"><rect x="-47" y="-79" width="94" height="158" rx="10" stroke-width="2" fill="#14394a" fill-opacity=".86"/><path d="M-14 -68h28M-15 69h30"/>${i===3?'<rect x="-35" y="-55" width="70" height="113" fill="#256873"/>':'<path d="M-30 58v-68l28-10v-33" stroke="#ffda92" stroke-width="3"/>'}</g>`)+node(156,138,'Sn')+node(321,85,'In'),
 prices:repeat(4,i=>`<g transform="translate(${117+i*73},${158-i*25})"><path d="M-51 14l15-40H9L22 14Z" fill="#236075"/><path d="M9 -26l24-17 12 39-23 18Z" fill="#317582"/><path d="M-36-26l24-17H33L9-26Z" fill="#8ed8ce"/><text x="-13" y="1" text-anchor="middle" fill="#ffda92" stroke="none" font-size="18" font-weight="600">${['Pt','Pd','Ir','Rh'][i]}</text></g>`),
 magnets:repeat(8,i=>`<ellipse cx="230" cy="120" rx="${105+i*10}" ry="${34+i*12}" opacity="${1-i*.08}"/>`)+
  '<g stroke="#ffda92" stroke-width="2"><path d="M130 89H230V151H130Z" fill="#176d75"/><path d="M230 89H330V151H230Z" fill="#15334a"/></g><g font-size="26" font-weight="600" fill="#ffda92" stroke="none"><text x="170" y="130">N</text><text x="270" y="130">S</text></g>',
 rarity:repeat(13,i=>`<path d="M35 ${85+i*8}q65 -61 145 -20t125 -5t118 -8" opacity="${.4+i*.04}"/>`)+
  '<circle cx="228" cy="111" r="86" stroke-width="2" fill="#113547"/><path d="m289 172 50 49" stroke-width="12"/>'+
  repeat(45,i=>`<circle cx="${228+Math.sqrt(i)*11*Math.sin(i*2.4)}" cy="${111+Math.sqrt(i)*11*Math.cos(i*2.4)}" r="${i%11?3:7}" fill="${i%11?'#529b9a':gold}" stroke="none"/>`),
 byproducts:repeat(7,i=>`<path d="M46 ${100+i*7}H216q30 0 52 ${(i-3)*22}t134 ${(i-3)*6}" opacity=".65"/>`)+node(136,121,'Cu')+node(327,46,'Se')+node(355,121,'Te')+node(327,194,'Ag'),
 reserves:repeat(5,i=>`<circle cx="230" cy="120" r="${89+i*14}" stroke-dasharray="${i===1?'2 8':'1 2'}" opacity="${1-i*.19}"/>`)+
  '<path d="M184 46H276M184 194H276M190 46C190 122 270 118 270 194M270 46C270 122 190 118 190 194" stroke-width="3"/>'+
  '<path d="M202 82H258L230 114ZM195 188Q230 143 265 188Z" fill="#ffda92" stroke="none"/><path d="M230 113v58" stroke="#ffda92" stroke-width="3" stroke-dasharray="2 5"/>',
 batteries:repeat(4,i=>`<g transform="translate(230 ${48+i*48})"><path d="M-126 0 0 -35 126 0 0 35Z" fill="#19495e" fill-opacity=".92"/>${repeat(5,k=>repeat(5,j=>`<circle cx="${(j-k)*25}" cy="${(j+k-4)*7}" r="${i%2?4:6}" fill="${i%2?gold:'#77bdb5'}" stroke="#103146"/>`))}</g>`)
}
export const illustration=id=>id==='atlas'?'<img src="/cover.svg" alt="">':`<svg aria-hidden="true" viewBox="0 0 460 240" stroke="#8ed8ce" fill="none">${illustrations[id]}</svg>`
