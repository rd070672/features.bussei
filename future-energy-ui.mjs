// Illustrative balances, not fitted responses.
export const balance={
  orion:percent=>100/percent,           // fixed flow, inverse permeability ratio
  moon:area=>(0.362-0.200)*area/10,    // 1,000 W/m² on area in cm²
  venus:kHz=>1e6/(6*kHz),             // three-stage delay, ns
  cooling:kPa=>kPa*2,                // 120 mL/min = 2 mL/s → mW
  quantum:us=>100*Math.exp(-us/500), // excited population in percent
  photonics:gbps=>5.9*gbps/1000,     // fJ/bit × Gbit/s → mW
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
      box.querySelector('[data-y]').textContent=y.toFixed(id==='photonics'?3:['pipeline','moon'].includes(id)?2:['fusion','solid-cell'].includes(id)?0:1).replace('-','−')
    }
    input.addEventListener('input',update)
    update()
    box.hidden=false
  }
}
