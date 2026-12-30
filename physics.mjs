/* Feature numbers 10–14. Source editions and conversions are in SOURCES.md.
   Wire resistivities in ohm mm²/m and densities in g/cm³ at 20 °C. */
export const conductors={Cu:[1/58,8.89],Al:[0.028264,2.703]}
export function wires(mode,area,length){
  const [rc,dc]=conductors.Cu, [ra,da]=conductors.Al
  const alArea=area*({resistance:ra/rc,area:1,mass:dc/da})[mode]
  return [area,alArea].map((a,i)=>{
    const [rho,density]=i?conductors.Al:conductors.Cu
    return {area:a,diameter:2*Math.sqrt(a/Math.PI),mass:a*length*density/1000,resistance:rho*length/a}
  })
}

// NIST Cryogenic Material Properties, thermal conductivity only, data range 4–300 K.
export const fits={
  cu300:[1.357,.3981,2.669,-.1346,-.6683,.01342,.05773,.0002147,0],
  cu50:[1.8743,-.41538,-.6018,.13294,.26426,-.0219,-.051276,.0014871,.003723],
  al:[.07918,1.0957,-.07277,.08084,.02803,-.09464,.04179,-.00571,0],
  ss:[-1.4087,1.3982,.2543,-.6260,.2334,.4256,-.4658,.1650,-.0199]
}
export function conductivity(key,T){
  if(!Number.isFinite(T)||T<4||T>300)throw RangeError('Temperature outside data range')
  const poly=(c,x)=>c.reduceRight((s,a)=>s*x+a,0)
  const coeff=fits[key]
  if(!key.startsWith('cu'))return 10**poly(coeff,Math.log10(T))
  const [a,b,c,d,e,f,g,h,i]=coeff, x=Math.sqrt(T)
  return 10**(poly([a,c,e,g,i],x)/poly([1,b,d,f,h],x))
}

// Selected publications, not a record sequence. null denotes ambient pressure, never vacuum.
// K, GPa. In the first report 93 K is the upper end of an 80–93 K transition.
export const transitions={
  ybc:[1987,'Y–Ba–Cu–O',93,null,'Wu et al. · Phys. Rev. Lett. 58, 908 (1987)','10.1103/PhysRevLett.58.908'],
  hgc:[1993,'Hg–Ba–Ca–Cu–O',133,null,'Schilling et al. · Nature 363, 56 (1993)','10.1038/363056a0'],
  mg:[2001,'MgB₂',39,null,'Nagamatsu et al. · Nature 410, 63 (2001)','10.1038/35065039'],
  sh:[2015,'H₃S',203,155,'Drozdov et al. · Nature 525, 73 (2015)','10.1038/nature14964'],
  la:[2019,'LaH₁₀',250,170,'Drozdov et al. · Nature 569, 528 (2019)','10.1038/s41586-019-1201-8']
}

// Each entry is a selected Nobel Prize in Physics. Themes are our own reading paths.
export const awards={
  1956:['トランジスタ効果','Transistor effect',['William B. Shockley','John Bardeen','Walter H. Brattain'],'半導体の中を流れる電流を制御するトランジスタの働き。','Controlling current in a semiconductor with a transistor.'],
  1973:['トンネル効果','Tunnelling',['Leo Esaki','Ivar Giaever','Brian D. Josephson'],'江崎は半導体、ジェーバーは超伝導体でのトンネル現象を実験で調べた。ジョセフソンは障壁を越える超電流の性質を理論で予言した。','Esaki studied tunnelling in semiconductors and Giaever in superconductors. Josephson predicted how a supercurrent would behave across a barrier.'],
  1985:['量子ホール効果','Quantised Hall effect',['Klaus von Klitzing'],'磁場中の二次元電子系で、ホール抵抗がとびとびの値をとる。','In a magnetic field, the Hall resistance of a two-dimensional electron system takes discrete values.'],
  2000:['半導体と集積回路','Heterostructures and integrated circuits',['Zhores Alferov','Herbert Kroemer','Jack Kilby'],'異なる半導体を接合するヘテロ構造の開発と、集積回路の発明への貢献。','Semiconductor heterostructures enabled fast and optoelectronic devices. A separate part of the prize recognised the invention of the integrated circuit.'],
  2007:['巨大磁気抵抗効果','Giant magnetoresistance',['Albert Fert','Peter Grünberg'],'磁性層の磁化の向きが互いに平行か反平行かで、積層膜の抵抗が大きく変わる。','In multilayers, resistance changes markedly when the magnetisations of adjacent magnetic layers switch between parallel and antiparallel alignment.'],
  2014:['青色LED','Blue LEDs',['Isamu Akasaki','Hiroshi Amano','Shuji Nakamura'],'高効率の青色発光ダイオードが、省電力で明るい白色光源への道を開いた。','Efficient blue light-emitting diodes made bright, energy-efficient white light sources possible.'],
  2025:['電気回路の量子現象','Quantum effects in circuits',['John Clarke','Michel H. Devoret','John M. Martinis'],'超伝導回路で、巨視的な量子トンネル効果とエネルギーの量子化を観測した。','Experiments on a superconducting circuit revealed macroscopic quantum tunnelling and quantised energy levels.']
}
export const prizeURL=y=>'https://www.nobelprize.org/prizes/physics/'+y+'/summary/'
export const paths={
  tunnel:['トンネル効果','Tunnelling',[1973,2025]],
  devices:['半導体デバイス','Semiconductor devices',[1956,1973,2000,2014]],
  resistance:['電気抵抗を測る','Measuring resistance',[1985,2007]]
}
// Counts from Szymanski et al. Fig. 2 after the correction of 19 January 2026.
export const synthesis={targets:57,flagged:40,confirmed:36,trials:353,days:17}
