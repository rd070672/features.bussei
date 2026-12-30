// Illustrative balances, not fitted responses.
export const balance={
  fusion:q=>q*100,                    // MW m⁻² on one cm² → W
  tandem:v=>-1-v,                    // signed subcell voltages in V
  electrolysis:loading=>3/loading     // A cm⁻² / mg cm⁻²
}
if(typeof document!=='undefined'){
  for(const box of document.querySelectorAll('[data-balance]')){
    const id=box.dataset.balance, input=box.querySelector('input')
    const update=()=>{
      const x=input.valueAsNumber, y=balance[id](x)
      box.querySelector('[data-x]').textContent=x.toFixed(id==='fusion'?0:1)
      box.querySelector('[data-y]').textContent=y.toFixed(id==='fusion'?0:1).replace('-','−')
    }
    input.addEventListener('input',update)
    update()
    box.hidden=false
  }
}
