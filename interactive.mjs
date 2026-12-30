import {defaults,render} from './views.mjs'
import {data,names} from './data.mjs'
const root=document.querySelector('[data-story]')
const id=root.dataset.story
const state={...defaults[id]}
const en=document.documentElement.lang==='en'
const land=Object.fromEntries([...root.querySelectorAll('[data-code]')].map(el=>[el.dataset.code,el.getAttribute('d')]))
const output=root.querySelector('.result')
function update(name,v){
  state[name]=name==='key'?v:Number(v)
  if(id==='atlas'){
    for(const el of root.querySelectorAll('[name=metric]')){
      el.disabled=(el.value==='2'&&state.key!=='Cu')||(el.value==='1'&&['Pt','Pd'].includes(state.key))
      if(el.disabled&&state.metric===+el.value)state.metric=0
    }
    for(const el of root.querySelectorAll('button[name]'))el.setAttribute('aria-pressed',String(state[el.name])===el.value)
  }
  const open=!!output.querySelector('details[open]')
  output.innerHTML=render(id,state,en,data,names,land)
  if(open)output.querySelector('details').open=true
}
root.addEventListener('input',({target:el})=>{
  if(el.type==='range'){
    const text=el.value+' '+el.dataset.unit
    el.previousElementSibling.value=text
    el.setAttribute('aria-valuetext',text)
  }
  update(el.name,el.value)
})
function inspect(el){
  if(el.dataset.info)output.querySelector('.inspect').textContent=el.dataset.info
}
root.addEventListener('pointerover',e=>inspect(e.target))
root.addEventListener('click',({target})=>{
  const el=target.closest('button,[data-choose]')
  if(el?.dataset.choose){
    root.querySelector('select').value=el.dataset.choose
    update('key',el.dataset.choose)
  }else if(el)update(el.name,el.value)
  else inspect(target)
})
root.querySelector('.controls').hidden=false
