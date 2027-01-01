// Normal expected improvement. Evaluate the smaller tail directly (A&S 26.2.17).
function improvement(mean,sd,best){
 const d=mean-best,z=d/sd,t=1/(1+.2316419*Math.abs(z))
 const density=Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
 const tail=density*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))))
 return Math.max(0,d*(z<0?tail:1-tail)+sd*density)
}
// Used both when rendering the static fallback and when the reader moves a slider.
export function reading(id,v){
 const pct=x=>x.toFixed(1)+'%'
 switch(id){
  case 'rltrial':{
   const w=.4/(.04+v)
   const errors=[Math.abs(1-.1*w),Math.hypot(1-.2*w,1-.3*w)/Math.SQRT2]
   return [[v.toFixed(2)+'  (w = '+w.toFixed(2)+')',...errors.map(x=>x.toFixed(2))],errors.map(x=>100*x/1.6)]
  }
  case 'mptrial':{const f=4*Math.PI*v*v/1e6;return [[v+' nm',(f*100).toFixed(2)+'%',(f*50).toFixed(2)+' µV'],[f*10000/13,f*5000/6.5]]
  }
  case 'nltrial':{
   const c=Math.cos(v*Math.PI/180),y=18*(1-c)
   let hits=0
   for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)if((a*a+b*b-2*a*b*c>.5)===(a!==b))hits++
   return [[v+'°',y.toFixed(2),hits+' / 9  ('+(100*hits/9).toFixed(1)+'%)'],[100*y/6,100*hits/9]]
  }
  case 'fmtrial':{
   const r=Math.exp(-2*v),a=[r*(1-r),r**3*(1-r)]
   return [[v.toFixed(2),...a.map(x=>x.toFixed(4))],a.map(x=>x*400)]
  }
  case 'fvscale':{
   const a=[0,.04].map(r=>50*Math.sqrt(r+(1-r)/v))
   return [[String(v),...a.map(x=>x.toFixed(2)+' pp')],a.map(x=>2*x)]
  }
  case 'stwindow':{
   const a=Math.abs(v),t=Math.max(0,Math.min(1,a,4-a))
   const ts=[v>0?t:0,v<0?t:0]
   return [[v.toFixed(1)+' ms',...ts.map(x=>x.toFixed(1)+' ms')],ts.map(x=>x*100)]
  }
  case 'swbalance':{
   const d=.002*v
   return [[String(v),'0.000 µS',d.toFixed(3)+' µS'],[0,v/2]]
  }
  case 'pntrial':{
   const dt=Math.round(v*10),r=[200,300].map(x=>Math.ceil(x/dt))
   return [[v.toFixed(1)+' ns',...r.map(String)],r.map(x=>100*x/60)]
  }
  case 'dvsearch':{
   const values=[.05,.005].map(p=>-100*Math.expm1(v*Math.log1p(-p)))
   return [[String(v),...values.map(x=>x>99.995?'>99.99%':x.toFixed(2)+'%')],values]
  }
  case 'axsweep':{
   const h=78-v,a=h-46,b=42-Math.max(10,h)
   return [[v+' pA',a+' pA',b+' pA'],[a,b].map(x=>100*Math.max(0,x)/32)]
  }
  case 'autune':{
   const cost=8.01088317*(1-2*v),k=0.430866663
   return [[v.toFixed(2),cost.toFixed(3)+' meV',k.toFixed(3)+' meV'],[100*cost/8.1,100*k/8.1]]
  }
  case 'eibatch':{
   const a=100+50000/v,b=60+70000/v
   return [[v.toLocaleString('en-US'),a.toFixed(1)+' µJ',b.toFixed(1)+' µJ'],[a/8,b/8]]
  }
  case 'idcross':{
   const a=20*(v/25)**(-0.08),b=16*(v/25)**(-0.04)
   return [[v.toLocaleString('en-US')+' s',a.toFixed(2)+' µS',b.toFixed(2)+' µS'],[a*5,b*5]]
  }
  case 'imload':{
   const a=100/(1+v*0.0005),b=100/(1+v*0.002)
   return [[String(v),a.toFixed(1)+'%',b.toFixed(1)+'%'],[a,b]]
  }
  case 'gstime':{
   const a=100*Math.exp(-Math.pow(v,0.427)),b=100*Math.exp(-v)
   return [[v.toFixed(2)+' τ',a.toFixed(1)+'%',b.toFixed(1)+'%'],[a,b]]
  }
  case 'odfilm':{
   const phi=8*Math.PI*v/660,a=-1/3
   const power=(n,k)=>{
    const den=(2+n)**2+k*k,x=(4-n*n-k*k)/den,y=-4*k/den
    const z=2*a*(x*Math.cos(phi)-y*Math.sin(phi)),p=x*x+y*y
    return 100*(a*a+z+p)/(1+z+a*a*p)
   }
   const r=power(4.36,1.79),s=power(4.61,4.01)
   return [[v+' nm',r.toFixed(2)+'%',s.toFixed(2)+'%'],[r,s]]
  }
  case 'mtloss':{
   const a=Math.exp(-2*Math.PI*v/100),b=a*a
   return [[v+' nm',(a*100).toFixed(1)+'%',(b*100).toFixed(1)+'%'],[a*100,b*100]]
  }
  case 'hmdiam':{
   const a=4.5e6*Math.PI*v*v*6e-27/(4*1.380649e-23*300),b=2*a/3
   return [[v.toFixed(1)+' nm',a.toFixed(1),b.toFixed(1)],[a/3.3,b/3.3]]
  }
  case 'drtime':{
   const a=100*v**0.11,b=150*v**0.04
   return [[v.toLocaleString('en-US')+' s',a.toFixed(2)+' kΩ',b.toFixed(2)+' kΩ'],[a/2.3,b/2.3]]
  }
  case 'pctemp':{
   const a=Math.exp(-2*v),b=Math.exp(-v/2)
   return [[v.toFixed(1)+' ns',Math.round(300+600*a)+' K',Math.round(300+600*b)+' K'],[100*a,100*b]]
  }
  case 'selcount':{
   const a=(v-1)*0.002,b=(v-1)*0.005
   return [[v.toLocaleString('en-US'),a.toFixed(2)+' µA',b.toFixed(2)+' µA'],[100*a/21,100*b/21]]
  }
  case 'rrlocal':{
   const a=800/(Math.PI*v*v),b=800/(Math.PI*169)
   return [[v.toFixed(1)+' nm',a.toFixed(2),b.toFixed(2)],[a*6.25,b*6.25]]
  }
  case 'sowidth':{
   const a=57*v,b=0.57*a
   return [[v.toFixed(2)+'×',a.toFixed(1)+'%',b.toFixed(1)+'%'],[a/1.5,b/1.5]]
  }
  case 'stzero':{
   const a=1/v,b=-1e6*Math.expm1(Math.log(0.05)/(1e6*v))
   return [[v+'',a.toFixed(3)+' ppm',b.toFixed(3)+' ppm'],[a*100/3,b*100/3]]
  }
  case 'mjbound':{
   const a=1570/36,b=1570/27/(1+v/100)
   return [[v+'%',a.toFixed(1)+' µA',b.toFixed(1)+' µA'],[100*a/60,100*b/60]]
  }
  case 'tjcalc':{
   const a=Math.exp(7.32*v)
   return [[v.toFixed(2)+' nm',a.toFixed(1)+'×','71×'],[a*100/170,7100/170]]
  }
  case 'ftscale':{
   const a=0.71*v/20
   return [[v+' µC/cm²',a.toFixed(3)+' µC/cm²','0.09 µC/cm²'],[a*100/0.75,12]]
  }
  case 'frcap':{
   const dv=160/v
   return [[v+' fF',dv.toFixed(3)+' V',(dv/2).toFixed(3)+' V'],[dv*100/1.6,dv*50/1.6]]
  }
  case 'hfshare':{
   const a=34*v/100,b=a*0.8
   return [[v+'%',a.toFixed(1)+' µC/cm²',b.toFixed(1)+' µC/cm²'],[v,v*0.8]]
  }
  case 'wearcycles':{
   const a=(v/1000)**0.85,b=(v/1000)**0.36
   return [[v.toLocaleString('en-US'),a.toFixed(2)+'×',b.toFixed(2)+'×'],[a*100/30,b*100/30]]
  }
  case 'qlcref':{
   // Integrate each normal tail directly. The slider puts z between 1.5 and 4.5.
   const tail=z=>{
    const h=(10-z)/256
    let sum=0
    for(let j=0;j<=256;j++)sum+=(j===0||j===256?1:j%2?4:2)*Math.exp(-.5*(z+j*h)**2)
    return 100*sum*h/(3*Math.sqrt(2*Math.PI))
   }
   const a=tail(3+v/50),b=tail(3-v/50),p=[a,b,(a+b)/2]
   return [[v+' mV',...p.map(x=>x.toFixed(x<.001?5:3)+'%')],p.map(x=>100*x/7)]
  }
  case 'nandpos':{
   const d=12-v,u=1.602176634e-19*1e16*v*1e-9/(3.9*8.85418782e-12)
   return [[v+' nm',d+' nm',u.toFixed(3)+' V'],[100*d/12,200*u]]
  }
  case 'hbmpins':{
   const b=v*1024/8000
   return [[v.toFixed(1)+' Gb/s',b.toFixed(4)+' TB/s',(2*b).toFixed(4)+' TB/s'],[b*100/3.5,2*b*100/3.5]]
  }
  case 'dramleak':{
   const t=2000/v,q=v*.064
   return [[v+' fA',Number(t.toFixed(1))+' ms',Number(q.toFixed(2))+' fC'],[t*100/160,q*100/8]]
  }
  case 'sramline':{
   const q=v*.05,t=q*1000/20
   return [[v+' fF',q.toFixed(1)+' fC',t.toFixed(0)+' ps'],[q*100/9,t*100/450]]
  }
  case 'wcpress':{
   const prism=v/29,basal=v/53
   return [[v+' mN',prism.toFixed(3)+' µm²',basal.toFixed(3)+' µm²'],[100*prism/.6,100*basal/.6]]
  }
  case 'coflaw':{
   const geometry=Math.sqrt(Math.PI*v*1e-6),intensity=1000*geometry,threshold=10/geometry
   return [[v+' µm',intensity.toFixed(2)+' MPa√m',threshold.toFixed(0)+' MPa'],[100*intensity/13,threshold/26]]
  }
  case 'coatpower':{
   const energy=.75*1e18*v*1e-6/400e9
   return [[v+' µm',energy.toFixed(2)+' J/m²',(4*energy).toFixed(2)+' J/m²'],[100*energy/75,400*energy/75]]
  }
  case 'dryrace':{
   const adv=v,diff=v*v/100
   return [[v+' µm',adv+' s',diff+' s'],[adv/4,diff/4]]
  }
  case 'calturn':{
   const resistance=3.75*v,drop=5*resistance
   return [[v.toFixed(2),resistance.toFixed(2)+' Ω·cm²',drop.toFixed(2)+' mV'],[5*resistance,drop]]
  }
  case 'formpulse':{
   const low=9.7*v,high=0.3*v
   return [[v.toFixed(1)+' A',low.toFixed(2)+' mV',high.toFixed(2)+' mV'],[10*low,10*high]]
  }
  case 'znstretch':{
   const dl=Math.sqrt(3)*5.406*v/400,vol=100*((1+v/100)**3-1)
   return [[v.toFixed(1)+'%',dl.toFixed(3)+' Å',vol.toFixed(2)+'%'],[1000*dl,100*vol/13]]
  }
  case 'bypass':{
   const f=v/100,k=1-f+10000*f,share=100*10000*f/k,rho=100/k
   return [[v.toFixed(2)+'%',share.toFixed(2)+'%',rho.toFixed(2)+'%'],[share,rho]]
  }
  case 'rrtemp':{
   const ratio=298/v*Math.exp(.30/8.617333262e-5*(1/298-1/v))
   return [[v+' K',ratio.toFixed(3)],[100*ratio/1.5]]
  }
  case 'cfspan':{
   const stress=4.51*(20/v)**(1/6.7)
   return [[v+' mm',stress.toFixed(2)+' GPa'],[20*stress]]
  }
  case 'ifdistance':{
   const length=4000*v/(2*40)
   return [[v.toFixed(1)+' µm',length/2+' µm',length+' µm'],[length/10,length/5]]
  }
  case 'uttime':
   return [[v.toFixed(1)+' µs',(1.5*v).toFixed(2)+' mm',String(Math.round(10*v))],[50*v]]
  case 'seedcost':{
   const ratio=(.717/.938)**3/v**2
   return [[v.toFixed(2),ratio.toFixed(2)],[50*ratio]]
  }
  case 'width':{
   const widths=[11,32].map(norm=>{
    const sine=1.5406*Math.sqrt(norm)/(2*8.40)
    return .9*.15406*180/(Math.PI*v*Math.sqrt(1-sine*sine))
   })
   return [[v+' nm',...widths.map(w=>w.toFixed(3)+'°')],widths.map(w=>100*w)]
  }
  case 'orderratio':{
   const order=v/50-1
   return [[v+'%',order.toFixed(2),(order**2).toFixed(4)],[100*order,100*order**2]]
  }
  case 'thinfilm':{
   const t=v/1000,mult=1.30/(t*(t+.30)),field=2/t
   return [[v+' nm',mult.toFixed(2)+'×',field.toFixed(2)+' V/µm'],[20*mult,20*field]]
  }
  case 'mismatch':{
   const rate=(.60+.10*v)/(1+v),reduction=.60-rate
   return [[String(v),rate.toFixed(3)+'%/min',reduction.toFixed(3)+'%/min'],[100*rate/.60,100*reduction/.60]]
  }
  case 'contactloss':{
   const drops=[1250/180,1250/230+10*v]
   return [[v.toFixed(2)+' K/W',...drops.map(t=>t.toFixed(2)+' K')],drops.map(t=>100*t/12)]
  }
  case 'bragg':{
   const d=4.593*(1+v/100)/Math.SQRT2,angle=360/Math.PI*Math.asin(1.5406/(2*d))
   return [[pct(v),d.toFixed(3)+' Å',angle.toFixed(2)+'°'],[(d-3.1)*100/.3,(angle-26)*100/3]]
  }
  case 'melt':{
   const delta=Math.round(50*v)
   return [[v.toFixed(1)+' eV/atom',(delta>0?'+':'')+delta+' µeV/atom'],[(delta+200)/4]]
  }
  case 'gain':{
   const gains=[improvement(.034,.001,v),improvement(.032,.005,v)]
   return [[v.toFixed(3),...gains.map(x=>x.toFixed(5))],gains.map(x=>x*100/.0065)]
  }
  case 'radial':{
   const values=[v/1.6,v/3.6]
   return [[v.toFixed(2)+' mm/min',...values.map(x=>x.toFixed(3))],values.map(x=>x*200)]
  }
  case 'step':{
   const mean=(100+v)/2
   return [[v+' nm/min',v+' nm',mean+' nm'],[v,mean]]
  }
  case 'shots':{
   const count=.3*v*10*4e-18*13.5e-9/(6.62607015e-34*299792458),spread=100/Math.sqrt(count)
   return [[v+' mJ/cm²',count.toFixed(1),pct(spread)],[count,spread*2.5]]
  }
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
