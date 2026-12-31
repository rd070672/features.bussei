// Original cover illustrations shared with the social cards.
import {readFileSync} from 'node:fs'
export function productArt(slug){
 if(!['products-writing','products-kitchen'].includes(slug))
  return readFileSync(new URL('./products/'+slug.slice(9)+'.svg',import.meta.url),'utf8').trim()
 const pen=`<g transform="translate(66,199) rotate(-34)">
 <path fill="#f6dcb1" d="M0 0L78-24V24Z"/><path fill="#83d7d2" d="M0 0L24-8V8Z"/>
 <path fill="#fdb858" d="M78-24H335V24H78Z"/><path fill="#cc753c" d="M78 6H335V24H78Z"/><path fill="#ffe6a5" d="M78-24H335V-13H78Z"/>
 <path d="M335-24h29v48h-29" fill="#b8d7e4"/><path d="M364-24h20q15 0 15 15V9q0 15-15 15h-20Z" fill="#fb8d82"/></g>
 <path stroke="#92e6da" stroke-width="4" fill="none" d="M70 200q-43 35 32 25t103-9M229 214l15 4m12 1l12-3m27 6h9"/>
 <g transform="translate(288 140) rotate(11)"><rect width="130" height="66" rx="8" fill="#edf7f8"/><path d="M42 0h81q7 0 7 7v52q0 7-7 7H42Z" fill="#2ca99f"/><path d="M42 0v66" stroke="#99eadd" stroke-width="8"/></g>`
 const heat=`<g stroke="#89dddc" stroke-width="4" fill="none"><path d="M55 60v20Q35 87 35 110v100q0 17 18 17h74q18 0 18-17V110q0-23-20-30V60"/><path d="M67 60v30l-16 17v103h78V107l-16-17V60"/><rect x="48" y="24" width="84" height="34" rx="6" fill="#399e9e"/></g>
 <path d="M57 129q15-8 34 0t32 0v75H57Z" fill="#ffb761"/>
 <path d="M171 134h208l-17 38q-6 16-30 16H218q-24 0-30-16Z" fill="#c5e2e7"/>
 <path d="M184 157h184l-6 14H189Z" fill="#ffb353"/><path d="M369 147l93-33" stroke="#96ccd5" stroke-width="17" stroke-linecap="round"/>
 <g stroke-linecap="round" fill="none" stroke-width="6">${[230,273,316].map(x=>`<path d="M${x} 107q-16-13 0-31t0-34" stroke="#a6d5e5"/><path d="M${x} 233q-15-9 0-33 15 24 0 33Z" fill="#ff9751" stroke="#ffbf68"/>`).join('')}</g>`
 return `<svg viewBox="0 0 490 260" aria-hidden="true">${slug==='products-writing'?pen:heat}</svg>`
}
