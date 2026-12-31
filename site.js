// Old links to /#resources etc. now point to the same subjects in the materials data collection.
function followSubject(){
  const link=document.getElementById(location.hash.slice(1))
  if(!link?.matches('a[data-subject]'))return
  const target=new URL(link.href)
  target.search=location.search
  location.replace(target)
}
if(document.querySelector('[data-subject]')){
  followSubject()
  window.addEventListener('hashchange',followSubject)
}

const theme = document.getElementById('theme')
function setDark(active) {
  document.documentElement.classList.toggle('dark',active)
  theme.setAttribute('aria-checked',String(active))
}
try { setDark(localStorage.getItem('theme') === 'dark') } catch {}
theme.addEventListener('click',()=>{
  const active = !document.documentElement.classList.contains('dark')
  setDark(active)
  try { localStorage.setItem('theme',active?'dark':'light') } catch {}
})
document.getElementById('locale').addEventListener('click',event=>{
  const fig=document.querySelector('[data-story]')
  const box=fig?.getBoundingClientRect()
  event.currentTarget.hash=box && box.top<innerHeight/2 && box.bottom>innerHeight/2 ? 'figure' : location.hash
})

// The same navigation works as two disclosure menus on narrow screens.
const readerTools=document.querySelector('.reader-tools')
if(readerTools){
  const desktop=matchMedia('(min-width:1100px)')
  const menus=Array.from(readerTools.children)
  const links=Array.from(readerTools.querySelectorAll('.outline a'))
  const targets=links.map(a=>document.getElementById(a.hash.slice(1)))
  const current=readerTools.querySelector('[aria-current="page"]')
  const close=except=>{
    if(!desktop.matches)for(const menu of menus)if(menu!==except)menu.open=false
  }
  function resizeMenu(){
    for(const menu of menus)menu.open=desktop.matches
    readerTools.classList.add('ready')
    if(desktop.matches&&current){
      const list=menus[0]
      const dy=current.getBoundingClientRect().bottom-list.getBoundingClientRect().bottom
      if(dy>0)list.scrollTop+=dy+32
    }
  }
  resizeMenu()
  desktop.addEventListener('change',resizeMenu)
  for(const menu of menus){
    menu.addEventListener('toggle',()=>{if(menu.open)close(menu)})
    menu.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!desktop.matches){close();menu.querySelector('summary').focus()}
    })
  }
  document.addEventListener('click',e=>{
    if(!readerTools.contains(e.target)||e.target.closest('a'))close()
  })
  document.addEventListener('focusin',e=>{if(!readerTools.contains(e.target))close()})
  let selected=-1,frame
  function highlight(){
    frame=0
    const line=(desktop.matches?64:108)+Math.min(80,innerHeight*.08)
    let index=targets.findLastIndex(el=>el.getBoundingClientRect().top<=line)
    if(index<0)index=0
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-1){
      // On tall screens different anchors can reach the same final scroll position.
      const requested=links.findIndex(a=>a.hash===location.hash)
      index=requested>=0 && targets[requested].getBoundingClientRect().top>=(desktop.matches?42:86)
        ?requested:links.length-1
    }
    if(index===selected)return
    if(selected>=0)links[selected].removeAttribute('aria-current')
    links[index].setAttribute('aria-current','location')
    selected=index
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(highlight)}
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  window.addEventListener('hashchange',schedule)
  new ResizeObserver(schedule).observe(document.querySelector('.story-content'))
  highlight()
}

// The directory is a complete static list even without JavaScript.
const catalog=document.querySelector('#catalog')
const jumps=catalog?.querySelector('.catalog-jump')
const countLabel=n=>document.documentElement.lang==='ja'?n+'本':n+(n===1?' article':' articles')
// Only links from an article's keywords request a filtered directory.
const tag=new URLSearchParams(location.search).get('tag')
if(catalog && tag && [...catalog.querySelectorAll('li[data-tags]')].some(item=>item.dataset.tags.split(' ').includes(tag))){
  catalog.querySelector('.catalog-all').hidden=false
  let total=0
  for(const group of catalog.querySelectorAll('details')){
    let count=0
    for(const part of group.querySelectorAll('.catalog-chapter')){
      let n=0
      for(const item of part.querySelectorAll('li')){
        item.hidden=!item.dataset.tags.split(' ').includes(tag)
        if(!item.hidden)n++
      }
      part.hidden=!n
      count+=n
    }
    group.hidden=!count
    const badge=group.querySelector('summary small')
    if(badge)badge.textContent=countLabel(count)
    total+=count
  }
  const past=catalog.querySelector('#past-features')
  if(past)past.hidden=!past.querySelector('details:not([hidden])')
  catalog.querySelector('h2 small').textContent=document.documentElement.lang==='ja'?total+'本':'('+total+')'
  for(const link of jumps.querySelectorAll('a')){
    const target=document.getElementById(link.hash.slice(1))
    link.hidden=!target||!!target.closest('[hidden]')
  }
  document.getElementById('locale')?.setAttribute('href',(document.documentElement.lang==='en'?'/':'/en/')+'?tag='+encodeURIComponent(tag)+'#catalog')
}

// Reopen a collapsed issue before the browser scrolls to its summary.
if(jumps){
  const reveal=hash=>{
    const target=document.getElementById(hash.slice(1))
    if(!target||!catalog.contains(target)||target.closest('[hidden]'))return
    if(target.matches('details > summary'))target.parentElement.open=true
    if(target.id==='past-features'){
      for(const group of target.querySelectorAll('details:not([hidden])'))group.open=true
    }
  }
  jumps.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]')
    if(link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey)reveal(link.hash)
  })
  window.addEventListener('hashchange',()=>reveal(location.hash))
  reveal(location.hash)
}

// Static return links lead to the first mention. Remember the link actually used.
document.addEventListener('click',event=>{
  const link=event.target.closest('a[id^="cite-"]')
  if(!link)return
  const [start,end=start]=link.textContent.match(/[0-9]+/g).map(Number)
  for(let i=start;i<=end;i++){
    const back=document.querySelector('#ref-'+i+' .cite-return')
    if(back)back.href='#'+link.id
  }
})
