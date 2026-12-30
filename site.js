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
if(document.querySelector('.hub,.cu-library')){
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
