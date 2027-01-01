const lang=document.documentElement.lang
for(const input of document.querySelectorAll('.issue-intro figure .trial input')){
 const box=input.closest('figure'),out=box.querySelectorAll('output'),bars=box.querySelectorAll('[data-track]')
 const update=()=>{
   const v=Number(input.value)
   const fmt=(n,d=1)=>n.toFixed(d)
   let values,percent
   if(input.id==='mass-flow'){
     const delta=1/(4.18*v),bias=0.10*4.18*v
     values=[fmt(v)+' g/s',fmt(delta,3)+' K',fmt(bias,3)+' W']
     percent=[100*delta/0.50,100*bias/1.30]
   }else if(input.id==='nu'){
     const b=189.6/(3*(1-2*v))
     values=[fmt(v,2),fmt(b)+' GPa',fmt(100*(b/200-1))+'%']
     percent=[100*b/240]
   }else if(input.id==='thickness'){
     const f=1/v
     values=[fmt(v,2)+' µm',fmt(f-1,3)+'%',fmt(100*(f-1))+'%']
     percent=[f-1,100*(f-1)]
   }else{
     const chance=100*Math.pow(.99,v),bound=100*(1-Math.pow(.05,1/v))
     values=[v.toLocaleString(lang),chance<.001?'<0.001%':fmt(chance,3)+'%',fmt(bound,3)+'%']
     percent=[chance,bound*10]
   }
   out.forEach((o,i)=>o.textContent=values[i])
   bars.forEach((b,i)=>b.style.width=percent[i]+'%')
 }
 input.addEventListener('input',update)
 update()
}

const power=document.querySelector('[data-power]')
if(power){
 const path=power.closest('figure')
 const ja=lang==='ja'
 power.addEventListener('click',()=>{
  const off=power.getAttribute('aria-pressed')!=='true'
  power.setAttribute('aria-pressed',String(off))
  path.classList.toggle('mem-off',off)
  power.textContent=off?(ja?'電源を戻す':'Power on'):(ja?'電源を切る':'Switch power off')
  path.querySelector('[role=status]').textContent=off?
    (ja?'電源オフ。保存済みの写真は残ります。':'Power off. The saved file survives.'):
    (ja?'新しい撮影例を表示しています。':'Showing a fresh capture.')
 })
}
const timing=document.querySelector('.mem-time')
if(timing){
 const inputs=timing.querySelectorAll('input')
 const showTime=()=>{
  const [size,rate]=Array.from(inputs,i=>Number(i.value))
  const ms=size/rate
  const format=n=>Number(n.toFixed(2))+' ms'
  inputs.forEach((input,i)=>timing.querySelector('output[for="'+input.id+'"]').textContent=input.value+(i?' GB/s':' MB'))
  timing.querySelector('[data-moving]').textContent=format(ms)
  timing.querySelector('[data-total]').textContent=format(ms+2)
  timing.style.setProperty('--wait',100*2/(ms+2)+'%')
 }
 timing.addEventListener('input',showTime)
 showTime()
}
