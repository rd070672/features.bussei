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
