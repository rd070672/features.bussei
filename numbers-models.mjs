// Grades and recoveries are percentages. All masses are dry tonnes.
export function concentrate(feed,grade,recovery,assay){
  const metal=feed*grade/100
  const recovered=metal*recovery/100
  const cargo=recovered*100/assay
  return {metal,recovered,cargo,loss:metal-recovered,tailings:feed-cargo}
}
export const settling=(diameter,viscosity=.50,contrast=2000)=>contrast*9.81*(diameter*1e-6)**2/(18*viscosity)
export const power=(alpha,length,extra=0)=>100*10**(-(alpha*length+extra)/10)
export const resonance=(thickness,index=1.45,order=1)=>2*thickness*Math.sqrt(index**2-1)/order

export function instrument(kind,a,b){
  if(kind==='cargo'){
    const v=concentrate(1000,.65,b,a)
    return [v.cargo.toFixed(1)+' t',v.recovered.toFixed(2)+' t',v.loss.toFixed(2)+' t']
  }
  return [power(.1406,a),power(.091,a,b)].map(v=>v.toFixed(2)+'%').concat(((.1406-.091)*a-b).toFixed(2)+' dB')
}
if(typeof document!=='undefined')for(const box of document.querySelectorAll('[data-instrument]')){
  const fields=[...box.querySelectorAll('input')]
  const outputs=[...box.querySelectorAll('output')]
  function display(){
    const values=fields.map(f=>Number(f.value))
    const results=instrument(box.dataset.instrument,...values)
    fields.forEach((field,i)=>{field.parentElement.querySelector('b').textContent=field.value+' '+field.dataset.unit})
    outputs.forEach((o,i)=>{o.value=results[i]})
  }
  box.addEventListener('input',display)
  box.querySelector('button').addEventListener('click',()=>{for(const f of fields)f.value=f.defaultValue;display()})
  box.querySelector('fieldset').hidden=false
  display()
}
