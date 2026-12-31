// Old links to /#resources etc. now point to the same subjects in the materials data collection.
function followSubject(){
  const section=document.getElementById(location.hash.slice(1))
  const archive=section?.closest('details.cu-library')
  if(archive&&!archive.open){
    archive.open=true
    section.scrollIntoView()
  }
  const link=document.getElementById(location.hash.slice(1))
  if(!link?.matches('a[data-subject]'))return
  const target=new URL(link.href)
  target.search=location.search
  location.replace(target)
}
if(document.querySelector('[data-subject],.cu-library')){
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
if(catalog){
  const filters=[...catalog.querySelectorAll('[data-tag]')]
  const requested=new URLSearchParams(location.search).get('tag')
  const tag=filters.some(a=>a.dataset.tag===requested)?requested:''
  for(const link of filters)if(link.dataset.tag===tag)link.setAttribute('aria-current','true')
  let total=0
  for(const group of catalog.querySelectorAll('details')){
    let count=0
    for(const part of group.querySelectorAll('.catalog-chapter')){
      let n=0
      for(const item of part.querySelectorAll('li')){
        item.hidden=!!tag&&!item.dataset.tags.split(' ').includes(tag)
        if(!item.hidden)n++
      }
      part.hidden=!n
      count+=n
    }
    group.hidden=!count
    group.open=!!tag&&count>0
    const badge=group.querySelector('summary small')
    if(badge)badge.textContent=count
    total+=count
  }
  catalog.querySelector('h2 small').textContent=total
  if(tag)document.getElementById('locale')?.setAttribute('href',(document.documentElement.lang==='en'?'/':'/en/')+'?tag='+tag+'#catalog')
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
