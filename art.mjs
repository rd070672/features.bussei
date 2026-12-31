import {cage,honeycomb} from './carbon-cages-and-sheets.mjs'
import {ribbons} from './conducting-polymers.mjs'
import {lattice} from './mof-adsorption.mjs'

// Decorative illustrations only. Quantitative charts live in views.mjs.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const gold='#ffda92'
const node=(x,y,s)=>`<g transform="translate(${x} ${y})"><circle r="25" fill="#0c3042" stroke="${gold}" stroke-width="1.6"/><text y="7" text-anchor="middle" stroke="none" fill="${gold}" font-size="20" font-weight="600">${s}</text></g>`
const illustrations={
 'ore-to-port':`<g stroke-width="2.3" stroke-linejoin="round"><path d="M45 139H350L361 119H423L390 176Q375 189 345 189H91Z" fill="#134759"/><path d="M62 139V89H130V139M55 89V70H136V89M85 70V46H105V70M95 46V28M74 79H117M75 105H117M75 119H117M382 119V65M364 84H401M43 166H391"/><g fill="${gold}" fill-opacity=".72" stroke="${gold}">${repeat(3,i=>`<path d="M${144+69*i} 131l20-21 14-6 28 27Z"/>`)}</g>${node(242,60,'Cu')}${repeat(2,i=>`<path d="M32 ${191+17*i}q16 -9 32 0${' t32 0'.repeat(11)}"/>`)}</g>`,
 'light-loss':`<g stroke-width="2.2"><path d="M20 195C105 195 117 33 275 33M25 219C125 219 148 125 242 125" opacity=".6"/><path d="M24 207C120 207 120 83 245 83" stroke="${gold}" stroke-width="4"/><g transform="translate(307 119)"><circle r="101" fill="#0c3042" stroke-width="5"/>${repeat(5,i=>`<g transform="rotate(${i*72})"><circle cy="-63" r="35"/><circle cy="-75" r="23"/><circle cy="-86" r="12"/></g>`)}<circle r="21" stroke="${gold}" stroke-dasharray="4 4"/><circle r="9" fill="${gold}" stroke="none"/></g></g>`,
 'data-centre-copper':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round"><path d="M78 26h304v188H78zM94 26v188m272-188v188"/><g stroke="${gold}" stroke-width="4"><path d="M132 40v162M151 40v162M132 113H47m104 14H47"/></g>${repeat(4,i=>`<rect x="195" y="${45+i*41}" width="151" height="29"/><path d="M132 ${55+i*41}h63m-44 8h44m19 0h79M214 ${55+i*41}h79"/><circle cx="326" cy="${59+i*41}" r="6"/>`)}${node(142,120,'Cu')}</g>`,
 'battery-mineral-demand':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round"><path d="M42 34h152v172H42zM62 34V19h31v15M145 34V19h31v15M260 36h128q30 0 30 26v117q0 27-30 27H260zM42 142h152"/><g stroke="${gold}">${repeat(6,i=>`<path d="M${64+i*21} 51v74m0 32v30M${277+i*22} 61v122"/>`)}</g><path d="M275 49h112q17 0 17 20v101q0 22-17 22H275M204 105h41l-9-8m9 8-9 8M204 131h41m-31-7-10 7 10 7"/>${node(118,90,'Li')}${node(339,134,'Fe')}</g>`,
 'aluminium-electricity':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round"><path d="M32 64v131h396V64M51 68v108h358V68M52 106h356M51 145h358M151 179v40h-88M309 179v40h88"/><path d="M90 30h280M138 30v40M230 30v40M322 30v40"/><g stroke="${gold}">${repeat(3,i=>`<rect x="${102+i*92}" y="70" width="72" height="49"/><circle cx="${115+i*92}" cy="126" r="3"/><circle cx="${166+i*92}" cy="132" r="4"/>`)}</g>${node(230,159,'Al')}</g>`,
 'copper-electrowinning':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round"><path d="M55 74v122h349V74M56 95h348v101H56" fill="#143d50"/><path d="M85 60v-22h289v22M190 38h79" stroke="${gold}"/>${repeat(7,i=>`<path d="M${86+47*i} 60v112h13V60z" fill="${i%2?gold:'#225466'}"/>`)}<path d="M109 76h15m-7-7v14m38-7h15M230 39v21" stroke="${gold}"/>${node(276,133,'Cu')}${repeat(5,i=>`<circle cx="${193+i%2*6}" cy="${93+i*13}" r="${5-i*.6}" />`)}</g>`,
 'hydrogen-steel-emissions':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round"><path d="M156 34h119v42l27 23-11 60-47 46h-58l-47-46-11-60 28-23z" fill="#164552"/><path d="M142 106h145m-142 44h140M156 57H77v52H43m232-52h86v57h40M74 158h65M291 158h70v38h41M190 205v17m50-17v17"/><path d="M122 149l14 9-14 9m226-65 13 12 12-12M87 100l-10 10-10-10" stroke="${gold}"/>${repeat(15,i=>`<circle cx="${177+18*(i%5)}" cy="${63+15*Math.floor(i/5)}" r="5"/>`)}${node(66,158,'H₂')}${node(360,55,'H₂O')}${node(215,157,'Fe')}</g>`,
 'copper-in-steel-scrap':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round"><path d="M42 57h372v22H42z" fill="#2a5261"/><path d="M42 85l32 60-23 50m23-50 107-14 35-46m-35 46 33 77m-5-22 97-26 49 42m-49-42 19-75m0 42 82 15"/><path d="M47 85h358M215 85l-34 46 12 21m132-67-12 52" stroke="${gold}" stroke-width="4"/>${repeat(7,i=>`<circle cx="${192+i*1.67}" cy="${158+i*5.2}" r="1.4" fill="${gold}" stroke="none"/>`)}${node(124,105,'Cu')}${node(262,127,'Fe')}</g>`,
 'urban-mine-grades':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round">
    <g transform="rotate(-9 105 120)">
     <rect x="56" y="25" width="98" height="190" rx="13" fill="#12394a"/>
     <path d="M64 51h82v136H64zM93 39h24"/><circle cx="105" cy="201" r="5"/>
     <rect x="76" y="67" width="31" height="37" rx="2"/><rect x="97" y="132" width="34" height="36" rx="2"/>
     <path d="M107 79h20v33l-14 13v7M97 116H84v44H70M96 141h-6M115 65h22v56l-12 11"/>
     ${repeat(5,i=>`<path d="M${79+6*i} 60v7m0 37v6M${101+6*i} 168v7" stroke="${gold}"/>`)}
    </g>
    <path d="M170 84h52l-11-9m11 9-11 9M204 139h218l-27 14H230zM231 153h164" />
    ${repeat(13,i=>`<path d="M${231+14*i} 139l10 14" opacity=".62"/>`)}
    <path d="M248 119l-11-12 16-10 14 9-4 14zM298 127l-12-13 10-9 17 16zM369 114l14-18 17 10-10 19zM350 110l-17-2 6-15z"/>
    ${repeat(21,i=>`<circle cx="${244+i*7}" cy="${169+(i*19)%43}" r="${1.8+i%3*.6}" stroke="none" fill="${gold}"/>`)}
    <path d="M323 76l-13 16" stroke="${gold}"/>${node(335,54,'Au')}
  </g>`,
 'copper-emission-sources':`<g class="full-diagram" stroke-width="1.7" stroke-linejoin="round">
   <path d="M45 177H408M36 190H417M64 163v-46l66-32v32l62-32v78M213 175V99l82 30v46M247 109l6-59h26l4 74M320 175l5-94h24l7 94" fill="#174654"/>
   <path d="M253 62h27M325 93h24M66 132h124M72 149h81M299 152h21M355 143h35v32" />
   <path d="M34 117 103 65l33 9 32-23 45 32 30-7M266 39Q269 17 309 27T372 25M338 69Q342 52 365 53T407 45" opacity=".6"/>
   <path d="M48 209h93l25-18 31 23 35-50 27 45h129" stroke="${gold}" stroke-width="2.6"/>
   ${node(165,120,'Cu')}
 </g>`,
 'copper-aluminium-joints':`<g class="full-diagram" stroke-width="1.7">
  <path d="M39 167 252 88 302 117 89 197Z" fill="#b66945" stroke="#ffcb95"/>
  <path d="M39 167v16l50 29 213-79v-16l-213 80Z" fill="#884b35" stroke="#ffcb95"/>
  <path d="M89 197v15M39 175l50 30 213-80" stroke="#ffcb95"/>
  <path d="M161 102 369 26 420 55 211 132Z" fill="#7ea7b3" stroke="#c2e0e6"/>
  <path d="M161 102v24l50 30 209-77V55l-209 77Z" stroke="#c2e0e6" fill="#406378"/>
  <path d="M211 132v24M161 114l50 30 209-77" stroke="#c2e0e6"/>
  ${repeat(2,i=>`<g transform="translate(${226+i*47} ${103-i*17})"><ellipse rx="14" ry="8" fill="#26435b"/><path d="M-12 -10l11 -6 12 5v14L0 9 -12 3Z" fill="#456171" stroke="#f2efdb"/><path d="M-12 -9 0 -3 11 -10M0 -3V9" stroke="#f2efdb"/></g>`)}
  <path d="M130 121v27M347 143V95" stroke-dasharray="3 4" stroke="${gold}"/>
  ${node(130,92,'Cu')}${node(347,170,'Al')}
 </g>`,
 'japan-metal-supply':`<g class="full-diagram" stroke-width="1.7">
  <path d="M36 158H283l28-17h104l-46 54H84Z" fill="#205867"/>
  <path d="M56 175H385M44 203h349M89 213h237" opacity=".65"/>
  <path d="M85 157v-35H74v-17h67v17h-8v35m-32-52V75m-12 13h27M286 155V74l67-41 25 24m-92 21-56 24m57-37-63 24v15h11v-6m117-64v62" />
  ${repeat(4,i=>`<path d="M${85+14*i} 112h7" stroke="${gold}" stroke-width="4"/>`)}
  ${repeat(2,i=>`<path d="M${147+65*i} 155v-21l28-16 27 16v21" fill="#ad7943" stroke="${gold}"/>`)}
  ${node(352,112,'Cu')}
 </g>`,
 'three-way-catalyst':`<g class="full-diagram" stroke-width="1.6">
    <path d="M130 63 297 15C367 2 412 154 346 179l-169 45Z" fill="#195767"/>
    ${repeat(6,i=>`<path d="M${144+i*32} ${59-i*9}c70-16 114 139 46 162" opacity=".53"/>`)}
    <g transform="translate(150,142) rotate(-16)">
      <ellipse rx="69" ry="85" fill="#102f42"/><ellipse rx="62" ry="77" stroke="#ffce90"/>
      ${repeat(11,j=>repeat(9,i=>((i-4)/4.5)**2+((j-5)/5.8)**2<.82?`<rect x="${(i-4)*13-5}" y="${(j-5)*13-5}" width="10" height="10" rx="1" fill="#39787e"/>`:'') )}
    </g>
    <path d="M30 120l39 -11m-8 -5 8 5-4 9M23 149l49 -13m-8 -5 8 5-4 9M25 178l52 -14m-8 -5 8 5-4 9" stroke="#ffce90" stroke-width="2"/>
    ${node(248,54,'Pt')}${node(365,84,'Pd')}${node(293,185,'Rh')}
  </g>`,
 'copper-cost-price':`<g class="full-diagram" stroke-width="1.6">
  <path d="M39 32v159h383M39 72h375M39 112h375M39 152h375" opacity=".4" stroke-dasharray="3 5"/>
  <path d="M41 156 104 99 164 118 220 68 279 96 336 42 408 64" stroke="${gold}" stroke-width="3.5"/>
  ${[[104,99],[164,118],[220,68],[279,96],[336,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#163649" stroke="${gold}"/>`).join('')}
  ${repeat(6,i=>`<path d="M56 ${177-i*9}l96 -34 86 24 -96 34Z" fill="#8f472d" stroke="#f5c080"/><path d="M56 ${177-i*9}v6l86 24v-6zm86 24v6l96 -34v-6z" fill="#ca7445" stroke="#ffc788"/>`)}
  ${repeat(4,i=>`<path d="M${274+i*37} 188v-${44+i*19}h22v${44+i*19}z" fill="#205668"/>`)}
  ${node(131,154,'Cu')}</g>`,
 'metal-reserve-life':`<g stroke-width="1.6"><path d="M27 71 78 43 121 52 173 36 218 53 287 31 359 63 425 52V204H27Z" fill="#133e52"/>
  ${repeat(6,i=>`<path d="M28 ${91+i*19}Q97 ${56+i*17} 166 ${72+i*19}T310 ${66+i*21}T424 ${82+i*19}" opacity=".62"/>`)}
  <path d="M73 132Q137 83 226 106T369 111Q308 145 268 178T165 151 73 132Z" fill="#935239" stroke="#eca56b"/>
  <path d="M111 123Q173 102 231 125T312 128Q257 194 209 156T111 123Z" fill="#d4884f" stroke="#ffcf82"/>
  ${repeat(5,i=>`<path d="M${109+i*62} 19l-18 ${143+i%3*23}" stroke="${gold}" stroke-dasharray="6 4"/><circle cx="${109+i*62}" cy="19" r="4" fill="${gold}" stroke="none"/>`)}
  ${node(225,138,'Cu')}</g>`,
 'tellurium-supply':`<g stroke-width="1.6"><path d="M56 52v143h338V52M57 93h336" fill="#155466"/>
 ${repeat(4,i=>`<path d="M${86+i*82} 28v103l21 26V49Z" fill="#e2935a" stroke="#ffd496"/><path d="M${127+i*82} 43v106l14 9V52Z" fill="#5ac2bd"/>`)}
 ${repeat(57,i=>`<circle cx="${73+i*5.47}" cy="${189-i%4*4-Math.sin(i*.3)*2}" r="2.2" stroke="none" fill="#ffd27b"/>`)}
 <path d="M72 40h-34v-11h316M355 41h62v122" stroke-dasharray="4 4"/>
 ${node(126,41,'Cu')}${node(335,187,'Te')}</g>`,
 'rare-metal-scarcity':`<g transform="translate(24 8)"><path d="M18 169 82 31 149 10 177 90 119 201 49 210ZM82 31 119 201M149 10 128 61 49 210M18 169 128 61 177 90" fill="#1c5263" stroke-width="1.8"/>
  ${repeat(6,i=>`<path d="M${204+i*27} 61v119l12 9v-119Z" fill="${i%2?'#2a616b':'#d8904f'}" stroke="${i%2?'#95d5ce':gold}"/>`)}
  <path d="M158 109h37m-10 -9 10 9-10 10M251 49V27h70m-26 171v20h-63" stroke-width="2"/>
  ${node(101,112,'Ta')}${node(349,29,'Sn')}</g>`,
 'copper-mine-output':`<g transform="translate(230 110) rotate(-8)">${repeat(10,i=>`<ellipse cy="${i*7-43}" rx="${183-i*13}" ry="${66-i*4.4}" stroke="${i%3?'#6bb8ac':'#f4b477'}" stroke-width="1.6" fill="#14394d"/>`)}
 <path d="M-165 -16 Q-116 34 -15 32 T128 -13 Q182 -55 68 -62" stroke="#efc987" stroke-width="3" stroke-dasharray="6 3"/>
 ${node(124,-65,'Cu')}<g transform="translate(-94 -2)" fill="#e7a059" stroke="#ffda92"><path d="M-22 -16h51l-11 17h-33z"/><path d="M-36 7v-13l7-7h8l7 20zM-33 7h55" stroke-width="2"/><circle cx="-25" cy="7" r="7" fill="#17354a"/><circle cx="12" cy="7" r="7" fill="#17354a"/></g></g>`,
 'copper-price':`<g transform="translate(20 15) rotate(-9 210 110)">
  ${repeat(9,i=>`<ellipse cx="${103+i*19}" cy="106" rx="73" ry="78" stroke="#e2a171" stroke-width="11" fill="#143c4c"/><ellipse cx="${103+i*19}" cy="106" rx="73" ry="78" stroke="#ffdfae" stroke-width="2"/>`)}
  <path d="M254 181 Q362 206 380 122" stroke-width="10" stroke="#e2a171"/>
  <path d="M254 180 Q362 205 380 121" stroke-width="2" stroke="#ffdfae"/>
  ${node(260,107,'Cu')}${node(348,37,'$')}${node(372,118,'¥')}</g>`,
 'copper-footprint':`<g transform="translate(235 119)">
  <circle r="102" stroke-dasharray="2 7" stroke-width="2"/><ellipse rx="177" ry="76" transform="rotate(-20)" stroke="#e5bd83"/>
  ${repeat(4,i=>`<path d="M-58 ${-46+i*30}l90 -38 58 29 -88 41 -60 -32Z" fill="#8a543d" stroke="#ffce97" stroke-width="2"/>`)}
  <path d="M-155-48v91h90m-47 -108v98m199 -73h40v119" stroke-dasharray="5 5"/>
  ${node(-127,-57,'O')}${node(-128,6,'C')}${node(-128,69,'O')}${node(129,61,'Cu')}</g>`,
 'copper-energy':`<path d="M73 57v146h314V57M130 97V32h77m51 0h74v60" stroke-width="3"/>
  <path d="M75 92H385V201H75Z" fill="#226a78" fill-opacity=".68" stroke="none"/>
  <rect x="114" y="61" width="34" height="113" stroke="#a2c7db" fill="#487084" stroke-width="2"/>
  <rect x="314" y="61" width="34" height="113" stroke="#ffcc90" fill="#bf7047" stroke-width="2"/>
  <path d="M205 32h16m-8 -8v16m22-8h17M179 169h99l-11 -8m11 8 -11 8" stroke="#ffda92" stroke-width="3"/>
  ${repeat(8,i=>`<circle cx="${91+12*(i%2)}" cy="${73+i*13}" r="${i%3+3}"/>`)}
  ${node(219,125,'Cu²⁺')}${node(338,159,'Cu')}`,
 airframes:`<g transform="rotate(-14 230 120)"><path d="M46 128 94 116 53 74H79L144 106H200L155 19H184L275 105H384Q449 116 383 133H275L184 221H155L200 134H125L75 161H50L91 129Z" fill="#17445b" stroke-width="3"/>
  ${repeat(15,i=>`<path d="M${139+i*15} 107q7 14 0 26" opacity=".55"/>`)}
  <path d="M200 106 161 25M200 134 161 215M275 105 184 19M275 133 184 221M100 118H390" stroke="${gold}" stroke-width="3"/>
  ${repeat(2,i=>`<rect x="232" y="${67+86*i}" width="53" height="21" rx="9" fill="#316777" stroke-width="2"/>`)}</g>`,
 'motor-core':`<g transform="translate(230 120)"><circle r="104" stroke-width="3"/>
  ${repeat(24,i=>`<path transform="rotate(${15*i})" d="M-8 -103V-76H8V-103" fill="#388385"/>`)}
  ${repeat(8,i=>`<path transform="rotate(${45*i})" d="M-22 -61Q0 -70 22 -61L13 -37H-13Z" fill="${i%2?gold:'#4f959a'}"/>`)}
  <circle r="25" stroke-width="4"/>${repeat(3,i=>`<path d="M-120 ${-40+i*12}C-245 -98 -216 97 -121 ${40-i*12}M120 ${-40+i*12}C245 -98 216 97 121 ${40-i*12}" stroke="${gold}" stroke-width="2"/>`)}</g>`,
 'materials-timeline':'<path d="M30 184H426m-9-7 9 7-9 7M82 170v28m140-28v28m140-28v28" stroke-width="2"/><path d="M40 134 78 34 113 94 123 138 77 153Z M78 34 66 122 77 153 104 119 78 34M40 134 66 122 104 119 123 138" fill="#285767" stroke-width="2"/><path d="M208 146 201 88 217 28 238 86 228 146ZM217 42 218 135M191 140H245" stroke="#ffda92" stroke-width="4"/>'+
  repeat(6,i=>`<path d="M${331+i*13} 37v113M307 ${61+i*13}h110" stroke-width="4"/>`)+'<rect x="319" y="50" width="86" height="86" fill="#163d52" stroke-width="3"/><rect x="340" y="71" width="44" height="44" fill="#ffda92"/>',
 'bit-density':repeat(13,i=>`<ellipse cx="221" cy="137" rx="${42+12*i}" ry="${19+5.4*i}" stroke-width="${i===8?5:1.4}" stroke="${i===8?gold:'#76ccc3'}"/>`)+
   '<path d="M389 30 418 65 279 103 252 94 265 82Z" fill="#22516b" stroke-width="3"/><circle cx="390" cy="50" r="21" fill="#153547" stroke-width="4"/><path d="M266 98 259 154" stroke="#ffda92" stroke-width="4"/>',
 'chip-scaling':repeat(3,i=>`<g transform="translate(${56+127*i} ${114+25*i})"><path d="M0 0 56 -35 108 -11 52 23Z M0 0V41L52 66 108 31V-11L52 23V66" fill="#24516b" stroke-width="2"/>${repeat(i+1,j=>`<path d="M${10+14*j} ${-6+6*j}v-49l47-29 7 3v48l-47 31v-48l47-31" fill="#3b8f92" stroke-width="2"/>`)}<path d="M2 -37V-72L55 -48V-9" stroke="${gold}" stroke-width="6"/></g>`),
 'aluminium-energy':repeat(3,i=>`<g transform="translate(${97+i*10} ${136-i*40})"><path d="M0 0 142 -24 226 3 82 29Z" fill="#95bfc4"/><path d="M0 0V30L82 60 226 34V3L82 29V60" fill="#356475" stroke-width="2"/></g>`)+
   '<path d="M54 124C41 55 105 18 192 15m-20 -9 20 9-14 15M402 111C437 193 305 229 248 224m12 -13-12 13 18 9" stroke="#ffda92" stroke-width="4"/>',
 steel:'<path d="M196 19H270L268 50 310 139 282 195H184L155 139 198 50Z" fill="#154058" stroke-width="3"/><path d="M167 155H300L282 194H184Z" fill="#cd7b46"/><path d="M55 127H174M283 44H393V75M282 181H354L385 211" stroke="#ffda92" stroke-width="5"/>'+
  repeat(5,i=>repeat(4,j=>`<circle cx="${205+j*19+(i%2)*7}" cy="${56+i*19}" r="7" fill="${i>2?gold:'#599996'}"/>`))+node(89,94,'H₂')+node(393,99,'H₂O')+node(233,173,'Fe'),
 electrolysis:'<path d="M78 43H380V207H78Z" fill="#16435a" stroke-width="2"/><path d="M178 43V207M282 43V207" stroke="#ffda92" stroke-width="8"/>'+
  repeat(8,i=>`<path d="M${197+9*i} 43q-9 19 0 41t0 41t0 41t0 41"/>`)+repeat(2,i=>repeat(7,j=>`<circle cx="${115+i*214+19*Math.cos(j*2)}" cy="${33+j*25}" r="${6+j%4}" fill="#38808d"/>`))+node(168,125,'Ir')+node(292,125,'Pt'),
 scrap:repeat(7,i=>`<g transform="translate(${46+i*43} ${53+i*14}) rotate(${10+i*20})"><path d="M-22 36V-16L6 -20V48H41V78H-22Z" fill="#376374" stroke-width="2"/></g>`)+
   repeat(4,i=>`<path d="M49 ${185+i*8}C87 57 141 247 204 123S358 153 396 ${39+i*8}" stroke="#e9a06c" stroke-width="4"/>`)+node(373,112,'Cu')+node(96,85,'Fe'),
 'research-map':`<g transform="translate(220 120)"><circle r="105" fill="#16425b"/>${repeat(4,i=>`<ellipse rx="${17+i*25}" ry="105"/><ellipse ry="${17+i*25}" rx="105"/>`)}
 ${repeat(7,i=>`<path d="M-72 26Q${i*76-220} -173 ${84+i*14} ${54-i*15}" stroke="${gold}" stroke-width="1.7"/><circle cx="${84+i*14}" cy="${54-i*15}" r="5" fill="${gold}"/>`)}<circle cx="-72" cy="26" r="10" fill="${gold}"/></g>`,
 'title-trends':repeat(11,i=>`<path d="M${64+i*33} 199v-${20+i*9+15*Math.sin(i)}" stroke-width="16" opacity=".48"/>`)+
  '<path d="M37 199H427M64 180 97 170 130 136 163 145 196 129 229 143 262 107 295 81 328 75 361 38 394 30" stroke-width="4" stroke="#ffda92"/>'+repeat(3,i=>`<circle cx="${[130,229,361][i]}" cy="${[136,143,38][i]}" r="9" fill="#20546b" stroke-width="3" stroke="#ffda92"/>`),
 'alloy-space':repeat(8,i=>repeat(8-i,j=>`<circle cx="${98+19*i+38*j}" cy="${201-i*24}" r="${6+(i+j)%5}" stroke-width="1.8" fill="${(i+2*j)%7===0?gold:'#2b6874'}"/>`))+node(88,89,'Al')+node(368,90,'Co'),
 lattice:repeat(2,i=>`<g transform="translate(${46+i*194} 86)"><path d="M0 0H117V117H0Z M44 -45H161V72H44Z M0 0 44 -45M0 117 44 72M117 0 161 -45M117 117 161 72" stroke-width="2" stroke="${i?gold:'#8ed8ce'}"/>${repeat(8,j=>`<circle cx="${(j%2)*117+(j>3?44:0)}" cy="${(j%4>1?117:0)-(j>3?45:0)}" r="9" fill="${i?gold:'#76cabb'}"/>`)}</g>`),
 'data-bias':repeat(7,i=>repeat([1,2,5,4,2,6,8][i],j=>`<g transform="translate(${58+i*52} ${191-j*21})"><path d="M-20 0 5 -9 24 0 0 10ZM-20 0V15L0 25 24 15V0L0 10V25" fill="${i===6?'#9d6138':'#225969'}" stroke="${i===6?gold:'#8ed8ce'}" stroke-width="1.6"/></g>`)),
 'self-sufficiency':repeat(4,i=>`<g transform="translate(${79+i*92} ${146+Math.sin(i*2)*23})">
   ${repeat(3,j=>`<g transform="translate(0 ${-j*19})"><path d="M-38 0 -15 -13H38L15 0Z" fill="${['#d4865d','#9cb0bd','#91c7c7','#d0cbcd'][i]}" stroke="#c1e4e2"/><path d="M-38 0H15L38 -13V1L15 14H-38Z" fill="#1d4b61"/><path d="M15 0V14"/></g>`)}
   ${node(0,-85,['Cu','Pb','Zn','Sn'][i])}</g>`)+
   '<path d="M80 177V208H356V178M172 191V208M264 163V208M217 208v22m-9-9 9 9 9-9" stroke="#ffda92" stroke-width="2"/>',
 melting:repeat(5,i=>repeat(8,j=>`<g transform="translate(${75+41*j+(i%2)*18} ${112+i*26})">
    <path d="M-9 0H9" opacity=".36"/><circle r="${(i+j)%2?6:10}" fill="${(i+j)%2?'#204960':i<=1&&j>=2&&j<=5?gold:'#5fbcb5'}" stroke="${i<=1&&j>=2&&j<=5?gold:'#94ddd7'}"/></g>`))+
   '<path d="M70 14 206 102 245 102 110 14Z" fill="#ffbe6d" opacity=".24" stroke="none"/><path d="M90 14 226 103" stroke="#ffe0a3" stroke-width="3"/><ellipse cx="226" cy="106" rx="66" ry="12" fill="#ffc873" stroke="#fff4d2"/>'+
    repeat(7,i=>`<path d="M${216+14*i} ${84-i%2*8} q-9 -9 0 -19 t0 -19" stroke="${gold}" opacity="${1-i*.09}"/>`),
 'ev-minerals':'<path d="M28 161V128Q28 107 91 101L157 51Q167 45 193 45H270Q295 44 345 100L413 116Q431 124 430 173H28Z" fill="#245b69" stroke-width="2.5"/><path d="M110 98 170 58H221V98ZM233 58H274Q298 58 324 98H233Z" fill="#10273f"/><path d="M91 119H350V151M226 119V141" stroke="#ffda92" stroke-width="3"/>'+
   repeat(2,i=>`<g transform="translate(${99+i*257} 170)"><circle r="38" stroke-width="3" fill="#112c40"/><circle r="21" stroke-width="2"/><circle r="8" fill="#71cabc"/></g>`)+
   repeat(10,i=>`<rect x="${151+i*15}" y="141" width="11" height="25" rx="2" stroke="none" fill="${i%3?'#8ad2ca':gold}"/>`)+'<path d="M39 211H420" opacity=".5"/>',
 'rack-power':repeat(3,i=>`<g transform="translate(${72+i*103} ${35-i*4})"><path d="M0 0 27 -13H118L91 0Z" fill="#478984"/><path d="M91 0 118 -13V154L91 167Z" fill="#295e70"/><rect width="91" height="167" fill="#112e43" stroke-width="2"/>
   ${repeat(8,j=>`<g transform="translate(8 ${10+19*j})"><rect width="74" height="13" rx="2" stroke-opacity=".54"/><circle cx="8" cy="6.5" r="2" fill="${gold}" stroke="none"/><path d="M23 6.5H67" stroke-dasharray="2 3" opacity=".7"/></g>`)}
   <path d="M85 3V183H28" stroke-width="4" stroke="#ffc178"/></g>`)+'<path d="M100 218H383V19" stroke="#ffc178" stroke-width="3"/><path d="M367 46 403 46 383 86Z" fill="#ffc178" stroke="none"/>',
 'energy-product':repeat(6,i=>`<path d="M126 78C${97-i*42} ${9-i*4} ${91-i*22} ${220+i*3} 168 161" stroke-width="1.6" opacity="${1-i*.12}"/>`)+
    repeat(6,i=>`<path d="M331 78C${363+i*42} ${9-i*4} ${369+i*22} ${220+i*3} 292 161" stroke-width="1.6" opacity="${1-i*.12}"/>`)+
   '<path d="M127 76 174 46H331L284 76Z" fill="#69bbb7"/><path d="M127 76H284V162H127Z" fill="#1f747c"/><path d="M284 76 331 46V132L284 162Z" fill="#245266"/><path d="M206 76H284V162H206Z" fill="#d88857" stroke="#ffda92"/><path d="M206 76 253 46H331L284 76Z" fill="#ffc77f" stroke="#ffda92"/><g stroke="none" fill="#fff" font-size="28" font-weight="600"><text x="156" y="129">S</text><text x="234" y="129">N</text></g>'+
   repeat(4,i=>`<path d="M245 164q0 ${27+i*14} -79 0" stroke="#ffda92"/>`),
 hardness:'<path d="M28 164 228 107 428 164 228 223Z" fill="#154456"/><path d="M28 164v12l200 57 200-57v-12l-200 59Z" fill="#237277"/>'+
   repeat(3,i=>`<path d="M${174-i*34} 164 228 ${149-i*10} ${282+i*34} 164 228 ${179+i*10}Z" stroke="${i===0?gold:'#8ed8ce'}" opacity="${1-.35*i}" stroke-dasharray="${i?'3 3':'none'}"/>`)+
   '<path d="M127 52 180 15H275L329 52 228 143Z" fill="#226076" stroke-width="1.8"/><path d="M127 52H329L278 66H180Z" fill="#a0ebe3"/><path d="M180 15 216 51 275 15 278 66 228 143 180 66Z" fill="#82d7da" fill-opacity=".35"/><path d="M180 66 216 51 278 66M228 143 127 52M228 143 329 52" stroke="#caffff"/><path d="M174 164H282m-10-5 10 5-10 5m-88-10-10 5 10 5" stroke="#ffda92" stroke-width="2"/>',
 'carbon-fiber':repeat(2,i=>`<g transform="translate(${80+i*23} ${133+i*56}) rotate(-18)">
   ${repeat(4,r=>repeat(10,j=>`<g transform="translate(${j*2-r*12} ${j*5+r*4})"><path d="M0 0H290" stroke="${r===2&&j<3?gold:['#214b62','#357682','#73bdb8','#419191'][r]}" stroke-width="5"/><ellipse rx="3.2" ry="4" fill="#133046" stroke="${r===2&&j<3?gold:'#93ece3'}"/></g>`))}</g>`)+
   '<path d="M145 55 57 83l12-17m-12 17 21 5M298 193l88-28-12 17m12-17-21-5" stroke="#ffda92" stroke-width="3"/>',
 'element-history':repeat(7,r=>repeat(18,c=>r===0&&c>0&&c<17||r>0&&r<3&&c>1&&c<12?'':`<rect x="${30+c*22}" y="${29+r*22}" width="18" height="18" rx="2" fill="${r===6&&c===12?gold:(r*11+c*3)%5>1?'#277683':'#173749'}" stroke-opacity=".65"/>`))+
    '<path d="M30 205H426" stroke-width="1.5"/>'+repeat(5,i=>`<circle cx="${30+99*i}" cy="205" r="4" fill="${gold}"/>`)+
    '<path d="M303 160 235 64" stroke="#ffda92"/>'+node(225,54,'Nh'),
 'high-k':repeat(4,i=>`<g transform="translate(0 ${164-i*31})"><path d="M56 0 233 -49 406 0 230 49Z" fill="${['#3b8088','#215069','#e6ad59','#487e91'][i]}"/><path d="M56 0V11L230 60 406 11V0L230 49Z" fill="#12374a"/></g>`)+
   '<path d="M78 68 156 90 214 73 274 90 333 73M125 56 206 33 277 52 308 43M237 117V145" stroke="#ffce8a" stroke-width="7"/>'+node(347,123,'Hf')+node(176,187,'Si'),
 solar:repeat(3,i=>`<g transform="translate(0 ${172-30*i})"><path d="M55 -16 289 -57 407 -4 173 38Z" fill="${['#174573','#326c87','#226b6b'][i]}"/><path d="M55 -16V-8L173 46 407 4V-4L173 38Z" fill="#193d56"/></g>`)+
    repeat(8,i=>`<path d="M${55+i*29.25} ${96-i*5.125}l118 54" opacity=".8"/>`)+repeat(5,i=>`<path d="M${55+i*23.6} ${96+i*10.8}l234-41" opacity=".8"/>`)+
    repeat(4,i=>`<path d="M${189+48*i} ${20-i*5}l-46 75m-2-20 2 20 18-9" stroke="${gold}" stroke-width="2.5"/>`),
 wire:[['#c76e4c','#9b503a','#ffc98c'],['#85a9b6','#446477','#e0f4f2']].map(([face,side,top],j)=>`<g transform="translate(${j?223:65} ${j?155:150}) rotate(-27)">
   <path d="M0 -47H135A28 47 0 0 1 135 47H0Z" fill="${side}" stroke="${top}"/><path d="M0 -24H155M0 -32H151" stroke="${top}" stroke-width="3" opacity=".65"/>
   <ellipse rx="31" ry="47" fill="${face}" stroke="${top}" stroke-width="2"/>
   ${repeat(2,k=>`<ellipse rx="${9+k*11}" ry="${14+k*16}" stroke="${top}" opacity=".75"/>`)}</g>`).join(''),
 thermal:repeat(7,i=>`<path d="M32 ${162+i*8} C88 ${145+i*6} 99 ${22+i*5} 143 ${22+i*6} S206 ${178+i*7} 425 ${122+i*9}" stroke="${i===2?gold:'#7cdbd1'}" stroke-width="${i===2?3:1.1}" opacity="${1-i*.085}"/>`)+node(138,60,'Cu')+'<path d="M304 21V123M262 97l84-50M262 47l84 50M291 32l13 12 13-12M291 112l13-12 13 12" stroke="#c7fffb" stroke-width="3"/>',
 superconductivity:repeat(6,i=>`<ellipse cx="230" cy="174" rx="${120+i*12}" ry="${22+i*5}" opacity="${1-i*.135}"/>`)+
  '<path d="M130 86L184 57H334L280 86Z" fill="#57a49f"/><path d="M130 86H280V127H130Z" fill="#153347"/><path d="M280 86L334 57V98L280 127Z" fill="#246d77"/>'+repeat(4,i=>`<path d="M161 33V76m-9-12 9 12 9-12" stroke="${gold}" transform="translate(${i*40} ${i*-3})" stroke-width="2.4"/>`)+node(204,106,'Tc'),
 'blue-led':'<g stroke-width="2"><path d="M65 195L229 222L395 178V141L228 180L65 150Z" fill="#196062"/><path d="M65 133L228 165L395 127L235 96Z" fill="#63a9f4" stroke="#a1e2ff"/><path d="M65 116L228 147L395 110V83L228 118L65 89Z" fill="#1b466a"/><path d="M65 89L228 118L395 83L230 56Z" fill="#22617e"/><path d="M228 118V147M228 180V222"/></g>'+
   repeat(3,i=>`<g transform="translate(${175+i*55} 79) rotate(${(i-1)*28})" stroke="${i===1?'#ffda92':'#90d9ff'}" stroke-width="3"><path d="M0 0Q12 -6 0 -14T0 -28T0 -42L0 -54M-7 -47L0 -55L7 -47"/></g>`),
 'lithium-ion-voltage':'<g transform="translate(15 22)" stroke-width="2">'+repeat(2,k=>`<g transform="translate(${k*266} 0)">${repeat(4,j=>`<path fill="${k?'#375585':'#246568'}" d="M8 ${51+j*39}l38 -19h105l-38 19z"/>${repeat(4,i=>`<circle cx="${19+i*28}" cy="${51+j*39}" fill="#152c46" r="4"/>`)}`)}${repeat(3,j=>`<circle cx="${k?40+j*25:92-j*21}" cy="${60+j*39}" r="6" stroke="#ffda92" fill="#ffda92"/>`)}</g>`)+'<path d="M80 26V5H345V26M217 0L226 5L217 10"/><path d="M153 103H253M243 93L253 103L243 113" stroke="#ffda92"/><circle cx="201" cy="85" r="7" fill="#ffda92" stroke="#ffda92"/></g>',
 'giant-magnetoresistance':repeat(2,i=>`<g transform="translate(${i*217+10} 30)" stroke-width="2"><rect x="15" y="15" width="178" height="55" rx="4" fill="#235a64"/><rect x="15" y="76" width="178" height="28" rx="3" fill="#566b7c" stroke="#aac6d3"/><rect x="15" y="110" width="178" height="55" rx="4" fill="#235a64"/><path d="M57 42H151M134 28L151 42L134 56" stroke="#ffda92" stroke-width="5"/><path d="M57 137H151M134 123L151 137L134 151" stroke="#ffda92" transform="rotate(${180*i} 104 137)" stroke-width="5"/></g>`),
 'semiconductor-heterostructures':'<g stroke-width="2" stroke-linejoin="round">'+repeat(4,j=>`<path d="M45 ${81+36*j}L269 ${104+36*j}L416 ${65+36*j}V${76+36*j}L269 ${115+36*j}L45 ${92+36*j}Z" fill="${j%2?'#30567b':'#226066'}"/><path d="M45 ${81+36*j}L192 ${42+36*j}L416 ${65+36*j}L269 ${104+36*j}Z" fill="${j%2?'#243e60':'#194655'}"/>`)+repeat(3,j=>`<path d="M79 ${103+36*j}L257 ${121+36*j}l119 -32" stroke="#ffda92" stroke-width="3"/>${repeat(5,i=>`<circle cx="${94+37*i}" cy="${104.5+3.7*i+36*j}" r="4" stroke="#ffda92" fill="#ffda92"/>`)}`)+'</g>',
 'cuprate-superconductivity':'<g stroke-width="2">'+repeat(6,i=>`<path d="M${200-26*i} 10 C${200-26*i} 53 ${70-11*i} 61 ${70-11*i} 120 S${200-26*i} 187 ${200-26*i} 230" opacity=".85"/><path d="M${260+26*i} 10 C${260+26*i} 53 ${390+11*i} 61 ${390+11*i} 120 S${260+26*i} 187 ${260+26*i} 230" opacity=".85"/>`)+'<path d="M99 104v32a131 44 0 0 0 262 0v-32" fill="#214562"/><ellipse cx="230" cy="104" rx="131" ry="44" fill="#1c3450"/><g stroke="#ffda92" stroke-width="3" stroke-linejoin="round"><path d="M168 130a111 31 0 1 1 9 2l-11 -9m11 9-15 4"/><path d="M187 120a84 20 0 1 1 12 3l-11 -8m11 8-14 4"/></g></g>',
 'carbon-cages-and-sheets':`<g stroke-width="2"><g transform="translate(108 120)">${cage()}</g><g transform="translate(348 120) skewY(-13) scale(.93 .82)" stroke="${gold}">${honeycomb()}</g></g>`,
 'conducting-polymers':`<g color="#8ed8ce" stroke="none" transform="translate(0 26) skewY(-4) scale(1 .86)">${ribbons(3).replaceAll('#c47a24',gold)}${repeat(5,i=>`<path stroke-width="2" stroke-dasharray="3 6" d="M${72+i*78} 67v39m0 45v39"/>`)}</g>`,
 'mof-adsorption':`<g color="#8ed8ce" fill="none" transform="translate(8 5)"><g opacity=".38" transform="translate(18 -22)">${lattice()}</g>${lattice()}${repeat(6,i=>`<circle cx="${94+100*(i%3)+28*Math.floor(i/3)}" cy="${104-18*(i%3)+57*Math.floor(i/3)}" r="11" stroke="${gold}" fill="#173954" stroke-width="2"/>`)}</g>`,
 'crystals-and-quasicrystals':`<g transform="translate(230 120)"><circle r="8" fill="${gold}" stroke="none"/>
  ${[40,66,106].map(r=>`<circle r="${r}" opacity=".4" stroke-dasharray="1 4"/>`).join('')}
  ${repeat(10,i=>`<g transform="rotate(${36*i})"><path d="M0 -40L38.8 -53.4L0 -106L-38.8 -53.4Z" stroke-width=".7" opacity=".48"/><circle cy="-40" r="4.3" fill="#8ed8ce"/><circle cy="-106" r="5.2" fill="${gold}" stroke="none"/><circle cy="-66" r="2.6"/><circle cx="20.4" cy="-62.8" r="3.7" fill="#8ed8ce"/></g>`)}
  ${repeat(46,k=>{const x=130+29*(k%4),y=-92+18*(k%11);return `<circle cx="${k<23?x:-x}" cy="${k<23?y:-y}" r="1.6" opacity=".49"/>`})}</g>`,
 'imaging-atoms':`<g stroke-width="1.8"><path d="M145 18L216 108H244L315 18M176 18L230 89 284 18" stroke="${gold}"/>
  ${repeat(3,j=>repeat(9-j%2,i=>`<circle cx="${54+44*i+22*(j%2)}" cy="${161+j*29}" r="12" fill="${j===0&&i===4?gold:'#12354b'}" opacity="${1-.24*j}" />`))}
  <path stroke="${gold}" stroke-dasharray="3 5" d="M230 113v32M221 112l-9 29M239 112l9 29"/><path d="M34 135q20-34 42 0q20-34 42 0q20-34 42 0m140 0q20-34 42 0q20-34 42 0q20-34 42 0" opacity=".7"/></g>`,
 'quantum-dot-colour':`<path d="M40 200H420" opacity=".6"/>${[27,40,54].map((r,j)=>{
    const color=['#87caff','#8ee0c4','#ffca84'][j]
    return `<g transform="translate(${93+j*133} 81)" stroke="${color}"><circle r="${r}" fill="${color}" fill-opacity=".07"/><circle r="${r-5}" stroke-dasharray="1 3"/>
    ${repeat(11,k=>repeat(11,i=>{const x=(k-5)*9,y=(i-5)*9;return Math.hypot(x,y)<r-10?`<circle cx="${x}" cy="${y}" r="2.6" fill="${(k+i)%2?color:'none'}"/>`:''}))}
    <path stroke-width="2.4" d="M-64 119C-18 119 -29 ${44+11*j} 0 ${44+11*j}S18 119 64 119"/></g>`
  }).join('')}`,
 'nobel-introduction':'<g transform="translate(230 120)"><circle r="102" stroke-dasharray="2 6" opacity=".55"/><circle r="6" fill="#ffda92" stroke="none"/>'+
   repeat(10,i=>`<g transform="rotate(${i*36})"><path d="M0 -18V-111" opacity=".22"/><circle cy="-42" r="3" fill="#8ed8ce"/><circle cy="-68" r="5" stroke="none" fill="#ffda92"/><circle cy="-110" r="3" fill="#8ed8ce"/><circle cx="25" cy="-77" r="2.5" opacity=".65"/><circle cx="64" cy="-91" r="1.5" fill="#8ed8ce"/></g>`)+
   '<g opacity=".5" stroke-width="1.2"><path d="M-188 0H-126M126 0H188M-158 -24V24M158 -24V24"/><circle r="82" stroke-dasharray="2 9"/></g></g>',
 nobel:'<g opacity=".85"><path d="M46 159H203V48H262V159H415" stroke-width="2"/><rect x="204" y="49" width="57" height="109" fill="#83c9cf" fill-opacity=".15"/>'+
  repeat(4,i=>`<path d="M53 120q18 -75 37 0t37 0t37 0t39 0Q231 119 262 119q18 -24 37 0t37 0t37 0t37 0" transform="translate(0 ${i*6})" stroke="${i===2?gold:'#82dcd2'}" stroke-width="${i===2?3:1.2}"/>`)+'</g><g stroke="none" fill="#ffda92" font-size="22"><text x="86" y="211">1973</text><text x="303" y="211">2025</text></g><path d="M158 202H286l-9-6m9 6-9 6" stroke="#ffda92"/>',
 discovery:repeat(4,i=>repeat(5,j=>`<g transform="translate(${77+j*52+i*11} ${45+i*47})"><path d="M0 0l52 0m-52 0 11 47" opacity=".45"/><circle r="${(i+j)%2?6:11}" fill="${(i+j)%2?'#408e93':'#193e51'}"/></g>`))+
   '<g transform="translate(269 97)"><circle r="64" stroke-width="4" fill="#102c42" stroke="#ffda92"/><path d="M45 45l65 64" stroke-width="13" stroke="#ffda92"/><path d="M-52 20h13l6-34 7 34h13l7-58 7 58h20l5-26 5 26h20" stroke="#91e3db" stroke-width="3"/></g>',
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
