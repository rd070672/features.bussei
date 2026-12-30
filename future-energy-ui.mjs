// Illustrative balances, not fitted responses.
export const balance={
  'solid-cell':cm=>250*cm**2,          // force in N at 2.5 MPa on a square
  pipeline:f=>100000/(3600*f),         // hours for 100,000 cycles
  cable:percent=>612*(percent/100)**2, // resistive loss in kW
  fusion:q=>q*100,                    // MW m⁻² on one cm² → W
  tandem:v=>-1-v,                    // signed subcell voltages in V
  electrolysis:loading=>3/loading     // A cm⁻² / mg cm⁻²
}
if(typeof document!=='undefined'){
  for(const box of document.querySelectorAll('[data-balance]')){
    const id=box.dataset.balance, input=box.querySelector('input')
    const update=()=>{
      const x=input.valueAsNumber, y=balance[id](x)
      box.querySelector('[data-x]').textContent=x.toFixed(input.step==='1'||input.step==='5'?0:1)
      box.querySelector('[data-y]').textContent=y.toFixed(id==='pipeline'?2:['fusion','solid-cell'].includes(id)?0:1).replace('-','−')
    }
    input.addEventListener('input',update)
    update()
    box.hidden=false
  }
}
