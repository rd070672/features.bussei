const chart=document.querySelector('.flux')
const filter=document.querySelector('.issue-filter')
const topics=[...document.querySelectorAll('[data-issues]')]
const groups=[...document.querySelectorAll('.future-topics .chapter')]
function select(group,button){
  for(const el of group.querySelectorAll('button'))el.setAttribute('aria-pressed',el===button)
}
const units=chart.querySelector('[data-units]')
units.hidden=false
for(const button of units.querySelectorAll('button')){
  button.onclick=()=>{
    select(units,button)
    for(const row of chart.querySelectorAll('[data-flux]')){
      row.textContent=(row.dataset.flux*button.value).toLocaleString('en-US')+' '+button.textContent
    }
  }
}
function narrow(button){
  select(filter,button)
  let shown=0
  for(const row of topics){
    row.hidden=button.value!=='all'&&!row.dataset.issues.split(' ').includes(button.value)
    if(!row.hidden)shown++
  }
  for(const section of groups)section.hidden=!section.querySelector('li:not([hidden])')
  filter.querySelector('output').textContent=shown+' / '+topics.length
}
const all=filter.querySelector('button')
for(const button of filter.querySelectorAll('button'))button.onclick=()=>narrow(button)
filter.hidden=false
narrow(all)
// Chapter links and browser history must also reveal a previously filtered section.
function reveal(){
  const target=document.getElementById(location.hash.slice(1))
  if(target?.closest('.future-topics')&&target.closest('[hidden]')){
    narrow(all)
    target.scrollIntoView()
  }
}
window.addEventListener('hashchange',reveal)
for(const link of document.querySelectorAll('.jump-links a'))link.addEventListener('click',()=>narrow(all))
window.addEventListener('pageshow',reveal)
