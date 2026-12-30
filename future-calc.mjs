export const forceN=(cm,mpa)=>mpa*(10*cm)**2
export const signalMW=gbps=>5.9*gbps/1000
if(typeof document!=='undefined'){
  const fields=document.querySelector('.press-fields')
  const byId=id=>document.getElementById(id)
  function update(){
    const cm=byId('side').valueAsNumber,mpa=byId('stack').valueAsNumber
    byId('side-reading').textContent=cm+' cm'
    byId('stack-reading').textContent=mpa+' MPa'
    byId('patch-area').textContent=cm**2+' cm²'
    byId('newtons').textContent=forceN(cm,mpa).toLocaleString('en-US')+' N'
    document.querySelector('.press-grid i').style.width=cm*5+'%'
  }
  fields.addEventListener('input',update)
  window.addEventListener('pageshow',update)
  fields.hidden=false
  update()
}
