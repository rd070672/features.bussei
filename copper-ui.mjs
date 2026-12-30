import {cuFigures,copperChart,indicatorText} from './copper.mjs'

const en=document.documentElement.lang==='en'
const t=(ja,eng)=>en?eng:ja
for(const figure of document.querySelectorAll('[data-cu]')){
  const id=figure.dataset.cu
  const overview=id==='overview'
  const form=figure.querySelector('[data-params]')
  const controls=[...form.querySelectorAll('[name]')]
  const initial=overview?{mass:1,grade:.5}:cuFigures[id]
  const values={...initial}
  const locale=document.getElementById('locale')
  const notice=figure.querySelector('.copy-figure span')
  const link=figure.querySelector('.copy-figure')
  function redraw(){
    const url=new URL(location.href),other=new URL(locale.href)
    for(const input of controls){
      const name=input.name,v=Number(input.value)
      values[name]=v
      if(input.type==='range'){
        const text=String(v)+(input.dataset.unit?' '+input.dataset.unit:'')
        form.querySelector('output[for="'+input.id+'"]').value=text
        input.setAttribute('aria-valuetext',text)
      }
      for(const u of [url,other]){
        if(v===initial[name])u.searchParams.delete(name)
        else u.searchParams.set(name,v)
      }
    }
    if(overview){
      const figures=indicatorText(values.mass,values.grade)
      figure.querySelectorAll('.cu-value').forEach((el,i)=>el.textContent=figures[i])
      figure.querySelector('.cu-selected').textContent=form.querySelector('select').selectedOptions[0].textContent
    }else{
      figure.querySelector('.cu-result').innerHTML=copperChart(id,values,t)
      notice.textContent=''
    }
    if(url.href!==location.href)history.replaceState(history.state,'',url)
    locale.setAttribute('href',other.pathname+other.search+other.hash)
  }
  const params=new URLSearchParams(location.search)
  for(const input of controls){
    const raw=params.get(input.name)
    if(raw!==null&&raw.trim()&&Number.isFinite(+raw)){
      input.value=raw
      if(!input.value || !input.validity.valid || Number(input.value)!==Number(raw))input.value=initial[input.name]
    }
    input.addEventListener('input',redraw)
  }
  if(link){
    link.hidden=false
    link.querySelector('button').addEventListener('click',async()=>{
      const url=new URL(location.pathname,location.origin)
      for(const [key,v] of Object.entries(values))if(v!==initial[key])url.searchParams.set(key,v)
      url.hash=figure.id
      try{
        await navigator.clipboard.writeText(url.href)
        notice.textContent=t('コピーしました','Link copied')
      }catch{
        const field=document.createElement('textarea')
        field.readOnly=true
        field.setAttribute('aria-label',t('図のURL','Chart link'))
        field.value=url.href
        notice.replaceChildren(field)
        field.select()
      }
    })
  }
  form.hidden=false
  redraw()
}
