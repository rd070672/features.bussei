import {mountModels} from './product-models.mjs?v=products-7'
export function conductivities(mm){
 const steel=3-mm
 return [(205*mm+16*steel)/3,3/(mm/205+steel/16)]
}
function mount(){
 const el=id=>document.getElementById(id)
 const value=(id,v)=>el(id).value=v
 const bar=(id,fraction)=>el(id).style.width=(100*fraction)+'%'
 function bind(id,fn){
  const input=el(id)
  if(!input)return
  const update=()=>fn(Number(input.value),input)
  input.addEventListener('input',update)
  update()
 }
 bind('diam',d=>{
   const n=15/(Math.PI*d)
   value('d',d.toFixed(1))
   value('n',n.toFixed(2))
   value('freq',(n/.62).toFixed(2))
 })
 bind('after',(m,input)=>{
   const left=m*100/80
   input.setAttribute('aria-valuetext',(m/100).toFixed(2))
   value('m',(m/100).toFixed(2))
   value('rate',100-left)
   value('left',left)
   bar('gone',1-left/100)
 })
 bind('endtemp',T=>{
   value('finalT',T)
   value('gap',(T-20)+' K · '+Number(((T-20)*100/75).toFixed(1))+'%')
   bar('heatleft',(T-20)/75)
 })
 bind('thickness',mm=>{
   value('mm',mm.toFixed(1))
   el('core').setAttribute('height',40*mm)
   el('core').setAttribute('y',93-20*mm)
   const [along,across]=conductivities(mm)
   value('parallel',along.toFixed(1)+' W/(m·K)')
   value('series',across.toFixed(1)+' W/(m·K)')
   bar('pbar',along/205)
   bar('sbar',across/205)
 })
 bind('change',d=>{
   value('rise',d)
   for(const [id,b,alpha] of [['boro','bbar',3.25],['soda','gbar',9.1]]){
     const um=alpha*d/10
     value(id,um.toFixed(1)+' μm')
     bar(b,um/260)
   }
 })
}
if(typeof document!=='undefined'){mount();mountModels()}
