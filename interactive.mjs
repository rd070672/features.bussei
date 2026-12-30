import {defaults,render,copperPair} from './views.mjs'
import {metricAllowed} from './models.mjs'
import {data,names} from './data.mjs'

const root=document.querySelector('[data-story]')
const id=root.dataset.story
const initial=defaults[id]
const state={...initial}
const en=document.documentElement.lang==='en'
const land=Object.fromEntries([...root.querySelectorAll('[data-code],[data-geo]')].map(el=>[el.dataset.code||el.dataset.geo,el.getAttribute('d')]))
const output=root.querySelector('.result')
const locale=document.querySelector('#locale')
const controls=root.querySelector('.controls')
const copy=root.querySelector('.copy-figure')
const status=copy.querySelector('span')
copy.querySelector('button').addEventListener('click',async()=>{
  // Only chart choices belong in the shared URL.
  const url=new URL(location.pathname,location.origin)
  for(const k of Object.keys(initial))if(state[k]!==initial[k])url.searchParams.set(k,state[k])
  url.hash='figure'
  try{
    await navigator.clipboard.writeText(url.href)
    status.textContent=en?'Link copied':'コピーしました'
  }catch{
    const input=document.createElement('textarea')
    input.rows=4
    input.readOnly=true
    input.value=url.href
    input.setAttribute('aria-label',en?'Chart URL':'図のURL')
    status.replaceChildren(input)
    input.select()
  }
})

// Restore only values offered by the controls. URL text never goes into HTML.
function restore(){
  const query=new URLSearchParams(location.search)
  for(const [key,fallback] of Object.entries(initial)){
    const raw=query.get(key)
    state[key]=fallback
    if(!raw)continue
    const inputs=[...root.querySelectorAll('[name="'+key+'"]')]
    const el=inputs[0]
    if(el.type==='range'){
      const value=Number(raw)
      if(value>=+el.min && value<=+el.max && Number.isInteger((value-el.min)/el.step))state[key]=value
    }else if((el.options?[...el.options]:inputs).some(o=>o.value===raw)){
      state[key]=typeof fallback==='number'?Number(raw):raw
    }
  }
}
function save(){
  const url=new URL(location.href)
  const other=new URL(locale.href)
  for(const key of Object.keys(initial)){
    if(state[key]===initial[key]){
      url.searchParams.delete(key)
      other.searchParams.delete(key)
    }else{
      url.searchParams.set(key,state[key])
      other.searchParams.set(key,state[key])
    }
  }
  if(url.href!==location.href)history.replaceState(history.state,'',url)
  locale.setAttribute('href',other.pathname+other.search+other.hash)
}

function inspect(path){
  const info=output.querySelector('.inspect')
  const current=path||output.querySelector('[data-code="'+(state.place||info.dataset.auto)+'"]')
  output.querySelector('.map-focus')?.classList.remove('map-focus')
  current.classList.add('map-focus')
  const next=current.dataset.info
  if(info.textContent!==next)info.textContent=next
  const pair=output.querySelector('.map-pair')
  if(pair)pair.textContent=copperPair(data,current.dataset.code,en)
}

function refresh(){
  if(id==='atlas'&&!metricAllowed(state.key,state.metric))state.metric=0
  for(const el of controls.querySelectorAll('[name]')){
    const value=String(state[el.name])
    if(el.type==='button'){
      if(el.name==='metric')el.disabled=!metricAllowed(state.key,+el.value)
      el.setAttribute('aria-pressed',String(el.value===value))
    }else{
      el.value=value
      if(el.type==='range'){
        const unit=el.dataset.unit
        const text=value+(unit && unit!=='年'?' ':'')+unit
        el.previousElementSibling.value=text
        el.setAttribute('aria-valuetext',text)
      }
    }
  }
  const open=!!output.querySelector('details[open]')
  output.innerHTML=render(id,state,en,data,names,land)
  if(open)output.querySelector('details').open=true
  if(id==='atlas'){
    output.querySelector('.place-picker').hidden=false
    output.querySelector('#place').value=state.place
    output.querySelector('.atlas-map').addEventListener('pointerleave',()=>inspect())
    inspect()
  }
  const summary={
    atlas:'.readout',
    'rack-power':'.readout,table,.lab-note',
    'energy-product':'.readout,.lab-note',
    melting:'.readout,.lab-note',
    solar:'.readout,.pv-panel',
    'carbon-fiber':'.readout,.lab-note',
    wire:'.readout,.wire-table,.lab-note',
    discovery:'.readout,.lab-note',
    reserves:'.readout,.reading strong,.crossing',
    batteries:'.readout,.two>div:first-child',
    byproducts:'.host .minor,.reading strong',
    phone:'.readout,.board'
  }[id]||'.readout,.reading'
  root.querySelector('.announcement').textContent=[...output.querySelectorAll(summary)].map(e=>e.innerText).join(' · ')
}
function update(name,v){
  status.textContent=''
  if(name==='place'){
    state.place=v
    output.querySelector('#place').value=v
    inspect()
  }else{
    state[name]=typeof initial[name]==='number'?Number(v):v
    refresh()
  }
}
root.addEventListener('input',({target:el})=>{
  if(Object.hasOwn(initial,el.name))update(el.name,el.value)
})
// Record the final slider value once per gesture.
root.addEventListener('change',save)
root.addEventListener('pointerover',e=>{
  if(e.pointerType==='mouse'&&e.target.dataset.code)inspect(e.target)
})
root.addEventListener('click',({target})=>{
  const el=target.closest('button[name],[data-choose],[data-code]')
  if(!el)return
  if(el.dataset.code)update('place',el.dataset.code)
  else if(el.dataset.choose)update('key',el.dataset.choose)
  else update(el.name,el.value)
  save()
})
function init(){
  restore()
  refresh()
  save()
  controls.hidden=false
  copy.hidden=false
}
init()
window.addEventListener('pageshow',event=>{if(event.persisted)init()})
