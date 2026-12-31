// Used both when rendering the static fallback and when the reader moves a slider.
export function reading(id,v){
 const pct=x=>x.toFixed(1)+'%'
 switch(id){
  case 'pool':{
   const y=(1.17+v*.72)/(1+v)
   return [[v,y.toFixed(3)+' eV',(1.17-y).toFixed(3)+' eV'],[(y-.7)*200,(1.17-y)*200]]
  }
  case 'notes':{
   const q=4000/(40+v)
   return [[v,pct(q),'40%'],[q,40]]
  }
  case 'draw':{
   const q=100*(1-.2**(v-1))
   return [[v,Number(q.toFixed(5))+'%',Number((100-q).toFixed(5))+'%'],[q,100-q]]
  }
  case 'hole':{
   const x=(v-10)*10,delta=d=>(d>0?'+':'')+d.toFixed(1)+' mm'
   return [[v.toFixed(1)+' mm',pct(x),delta(11.9-v),delta(14-v)],[x*100/60]]
  }
  case 'angle':{
   const u=Math.sin(v*Math.PI/90)**2/4
   return [[v+'°',u.toFixed(4),Math.min(v,90-v)+'°'],[400*u,100*Math.min(v,90-v)/45]]
  }
  case 'volume':{
   const q=100*Math.exp(-.01*v),upper=-Math.log(.05)/v
   return [[v+' mm³',q.toFixed(2)+'%',upper.toFixed(4)+' mm⁻³'],[q,upper*100/.3]]
  }
  default:throw Error('Unknown interactive figure '+id)
 }
}

if(typeof document!=='undefined'){
 for(const input of document.querySelectorAll('[data-model]')){
  const trial=input.closest('.trial')
  const outputs=trial.querySelectorAll('output'),bars=trial.querySelectorAll('[data-track]')
  const update=()=>{
   const [values,portions]=reading(input.dataset.model,input.valueAsNumber)
   outputs.forEach((out,i)=>out.textContent=values[i])
   bars.forEach((bar,i)=>bar.style.width=portions[i]+'%')
  }
  input.addEventListener('input',update)
  update()
 }
}
