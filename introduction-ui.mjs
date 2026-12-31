const lang=document.documentElement.lang
for(const input of document.querySelectorAll('.issue-intro figure input')){
 const box=input.closest('figure'),out=box.querySelectorAll('output'),bars=box.querySelectorAll('[data-track]')
 const update=()=>{
   const v=Number(input.value)
   const fmt=(n,d=1)=>n.toFixed(d)
   let values,percent
   if(input.id==='nu'){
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
