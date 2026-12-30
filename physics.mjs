/* Feature numbers 10–14. Source editions and conversions are in SOURCES.md.
   Wire resistivities in ohm mm²/m and densities in g/cm³ at 20 °C. */
export const conductors={Cu:[0.0168,8.96],Al:[0.0282,2.70]}
export function wires(mode,area,length){
  const [rc,dc]=conductors.Cu, [ra,da]=conductors.Al
  const alArea=area*({resistance:ra/rc,area:1,mass:dc/da})[mode]
  return [area,alArea].map((a,i)=>{
    const [rho,density]=i?conductors.Al:conductors.Cu
    return {area:a,diameter:2*Math.sqrt(a/Math.PI),mass:a*length*density/1000,resistance:rho*length/a}
  })
}

// CryoHeatFlow 1.1.0 (NIST fits), thermal conductivity only, data range 4–300 K.
export const fits={
  cu100:[2.2154,-.47461,-.88068,.13871,.29505,-.02043,-.04831,.001281,.003207],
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

// Steady one-dimensional heat flow from 300 K. Trapezoids of at most 0.25 K.
export function heatLeak(key,cold){
  const n=Math.ceil((300-cold)*4)
  let previous=conductivity(key,cold),integral=0
  if(!n)return 0
  const step=(300-cold)/n
  for(let i=1;i<=n;i++){
    const next=conductivity(key,i===n?300:cold+i*step)
    integral+=step*(previous+next)/2
    previous=next
  }
  return integral*1e-6/.1 // W, 1 mm² over 100 mm
}

// Year, material, K, pressure (GPa, null = ambient), reference, DOI, criterion, zero (if paired).
const li=['Li et al. · Nat. Commun. 17 (2026) 3276, Fig. 3','10.1038/s41467-026-69660-1']
export const transitions={
  mg:[2024,'MgB₂ · S5',38,null,'Qi et al. · Materials 17 (2024) Art. 1903, Table 2','10.3390/ma17081903','reported'],
  ybc:[2025,'YBCO',91.4,null,'Jukna · Materials 18 (2025) 3890, Methods and Results','10.3390/ma18163890','onset'],
  s3:[2026,'LSP327 · S3',32.4,null,...li,'onset'],
  s35:[2026,'LSP327 · S3',47.1,5,...li,'onset',5.3],
  s37:[2026,'LSP327 · S3',48.5,7,...li,'onset'],
  la:[2026,'La–Sc–H',262,'195–268','Song et al. · Nature (2026), La–Sc–H, abstract','10.1038/s41586-026-11438-y','cooling']
}

// Each entry is a selected Nobel Prize in Physics. Themes are our own reading paths.
export const awards={
  1956:['トランジスタ効果','Transistor effect',['William B. Shockley','John Bardeen','Walter H. Brattain'],'半導体の中を流れる電流を制御するトランジスタの働き。','Controlling current in a semiconductor with a transistor.'],
  1972:['超伝導のBCS理論','BCS theory of superconductivity',['John Bardeen','Leon N. Cooper','Robert Schrieffer'],'電子が対をつくって生じる超伝導を微視的に説明した。','BCS theory explains superconductivity microscopically through the pairing of electrons.'],
  1973:['トンネル効果','Tunnelling',['Leo Esaki','Ivar Giaever','Brian D. Josephson'],'江崎は半導体、ジェーバーは超伝導体でのトンネル現象を実験で調べた。ジョセフソンは接合を流れる超電流の性質を理論で予言した。','Esaki studied tunnelling in semiconductors and Giaever in superconductors. Josephson predicted how a supercurrent would behave across a barrier.'],
  1985:['量子ホール効果','Quantised Hall effect',['Klaus von Klitzing'],'磁場中の二次元電子系で、ホール抵抗がとびとびの値をとる。','In a magnetic field, the Hall resistance of a two-dimensional electron system takes discrete values.'],
  1986:['走査トンネル顕微鏡','Scanning tunnelling microscope',['Ernst Ruska','Gerd Binnig','Heinrich Rohrer'],'ビーニッヒとローラーは探針と試料の間のトンネル電流で表面を調べた。ルスカは電子顕微鏡の開発で受賞した。','Binnig and Rohrer used tunnelling between a tip and a sample to probe surfaces. Ruska was recognised separately for the electron microscope.'],
  2000:['半導体と集積回路','Heterostructures and integrated circuits',['Zhores Alferov','Herbert Kroemer','Jack Kilby'],'異なる半導体を接合するヘテロ構造の開発と、集積回路の発明への貢献。','Semiconductor heterostructures enabled fast and optoelectronic devices. A separate part of the prize recognised the invention of the integrated circuit.'],
  2007:['巨大磁気抵抗効果','Giant magnetoresistance',['Albert Fert','Peter Grünberg'],'磁性層の磁化の向きが互いに平行か反平行かで、積層膜の抵抗が大きく変わる。','In multilayers, resistance changes markedly when the magnetisations of adjacent magnetic layers switch between parallel and antiparallel alignment.'],
  2014:['青色LED','Blue LEDs',['Isamu Akasaki','Hiroshi Amano','Shuji Nakamura'],'高効率の青色発光ダイオードが、省電力で明るい白色光源への道を開いた。','Efficient blue light-emitting diodes made bright, energy-efficient white light sources possible.'],
  2025:['電気回路の量子現象','Quantum effects in circuits',['John Clarke','Michel H. Devoret','John M. Martinis'],'超伝導回路で、巨視的な量子トンネル効果とエネルギーの量子化を観測した。','Experiments on a superconducting circuit revealed macroscopic quantum tunnelling and quantised energy levels.']
}
export const prizeURL=y=>'https://www.nobelprize.org/prizes/physics/'+y+'/summary/'
export const paths={
  tunnel:['超伝導とトンネル効果','Superconductivity and tunnelling',[1972,1973,1986,2025]],
  devices:['半導体デバイス','Semiconductor devices',[1956,1973,2000,2014]],
  resistance:['電気抵抗を測る','Measuring resistance',[1985,2007]]
}
// Counts from Szymanski et al. Fig. 2 after the correction of 19 January 2026.
export const synthesis={targets:57,flagged:40,confirmed:36,trials:353,days:17}
