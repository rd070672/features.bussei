import {figure,formula,fraction,sub,sup,digits,bars,columns,modes,refs} from './chapter-figures.mjs'
import {awards,prizeURL} from './physics.mjs'

const h=6.62607015e-34, e=1.602176634e-19, k=1.380649e-23, hbar=h/(2*Math.PI)
const mass=9.1093837139e-31, ic=9.489e-6, c=6.35e-12
export const attenuation=(distance,ev=4)=>Math.exp(-2*Math.sqrt(2*mass*ev*e)*distance*1e-9/hbar)
export const acGHz=uv=>2*e/h*uv*1e-15
// Ideal first Shapiro step and the filling-factor-two quantum Hall plateau.
export function standardPair(count,ghz=70){
  const voltage=count*h*ghz*1e9/(2*e)
  return [voltage*1e3,voltage/(h/(2*e**2))*1e6]
}
export const photon=ghz=>[h*ghz*1e9/e*1e6,h*ghz*1e9/k*1e3]
export const height=s=>2*(Math.sqrt(1-s*s)-s*Math.acos(s))
export function junction(current){
  const s=current*1e-6/ic
  const barrier=height(s)*hbar*ic/(2*e)
  const freq=Math.sqrt(2*e*ic/(hbar*c))*(1-s*s)**.25/(2*Math.PI)
  return [barrier/k*1e3,freq/1e9]
}
export function transmon(rKohm,ecMHz=240){
 const current=Math.PI*.158e-3/(2*rKohm*1000)
 const ej=hbar*current/(2*e*h*1e9)
 const ec=ecMHz/1000
 return [current*1e9,ej,Math.sqrt(8*ej*ec)-ec]
}
// One fixed vertical scale across all three currents. Reference zero is the local minimum.
function well(s,t){
 const a=Math.asin(s),b=Math.PI-a,y0=-Math.cos(a)-s*a
 const x=v=>+(42+v*110).toFixed(2), y=u=>+(136-110*u).toFixed(2)
 const value=v=>-Math.cos(v)-s*v-y0
 const f=v=>x(v)+' '+y(value(v))
 const line=Array.from({length:161},(_,i)=>f(i*Math.PI/160)).join(' L')
 const label=t('位相差とエネルギーの関係。障壁の高さ ','Phase potential. Barrier height ')+digits(height(s),3)+' E_J'
 return `<svg viewBox="0 0 420 236" width="100%" role="img" aria-label="${label}" class="well">
 <g fill="none" stroke="currentColor" opacity=".45" stroke-width="1"><path d="M42 17V190H388M42 136H388"/>
 <path stroke-dasharray="4 4" d="M42 ${y(1)}H388M42 ${y(.5)}H388M${f(a)}V190M${f(b)}V190"/></g>
 <g font-size="13" fill="currentColor" text-anchor="end"><text x="35" y="30">1</text><text x="35" y="85">0.5</text><text x="35" y="140">0</text></g>
 <path d="M${line}" fill="none" stroke="var(--sea)" stroke-width="3"/>
 <g fill="currentColor" font-size="14"><text x="42" y="13">[U(φ) − U<tspan dy="3" font-size="10">min</tspan><tspan dy="-3">] / E</tspan><tspan font-size="10" dy="3">J</tspan></text>
 <text x="40" y="208">0</text><text x="215" y="208" text-anchor="middle">π/2</text><text x="388" y="208" text-anchor="end">π</text>
 <text x="215" y="229" text-anchor="middle">${t('位相差 φ','Phase difference φ')} (rad)</text>
 <text text-anchor="end" x="386" y="13">ΔU / E<tspan font-size="10" dy="3">J</tspan><tspan dy="-3"> = ${digits(height(s),3)}</tspan></text>
 <text x="${x(a)}" y="122" text-anchor="middle">${t('谷','min')}</text>
 <text x="${x(b)}" y="${y(height(s))-11}" text-anchor="middle">${t('峠','max')}</text></g>
 <circle cx="${x(a)}" cy="136" r="5" fill="var(--sea)"/>
 <circle cx="${x(b)}" cy="${y(height(s))}" r="5" fill="#cf711e"/>
 </svg>`
}

export const wafer=[['Bare',1.05,2.54,.17,2.9,3.3],['Lift-off',1.79,2.06,1.67,3.7,1.6],['Dry etch',4.39,2.42,4.73,4.6,28.5]]
export function tunnelling({t,en,link,related}){
 const citations=refs(link,{
  academy:['Royal Swedish Academy of Sciences · Scientific Background (2025), Figs. 1–4','https://www.nobelprize.org/uploads/2025/10/advanced-physicsprize2025.pdf'],
  esaki:['L. Esaki · Nobel Lecture (1973), Figs. 3–5','https://www.nobelprize.org/uploads/2018/06/esaki-lecture.pdf'],
  giaever:['I. Giaever · Nobel Lecture (1973), Figs. 7–8','https://www.nobelprize.org/uploads/2018/06/giaever-lecture.pdf'],
  bcs:['L. N. Cooper · Nobel Lecture (1972), paired states','https://www.nobelprize.org/uploads/2018/06/cooper-lecture.pdf'],
  stm:['G. Binnig &amp; H. Rohrer · Nobel Lecture (1986), tunneling current','https://www.nobelprize.org/uploads/2018/06/binnig-lecture.pdf'],
  escape:['Devoret, Martinis &amp; Clarke · Phys. Rev. Lett. 55 (1985), 1908, Eqs. 1–5, Figs. 1–3','https://doi.org/10.1103/PhysRevLett.55.1908'],
  levels:['Martinis, Devoret &amp; Clarke · Phys. Rev. Lett. 55 (1985), 1543, Figs. 2–4','https://doi.org/10.1103/PhysRevLett.55.1543'],
  kim:['Kim et al. · Sci. Rep. 16 (2026), 18216, Table 1, Figs. 1, 3–4','https://doi.org/10.1038/s41598-026-46352-w'],
  table:['Kim et al. · Full text and Table 1 (2026)','https://pmc.ncbi.nlm.nih.gov/articles/PMC13260367/'],
  current:['Djordjevic et al. · Nat. Commun. 16, 1447 (2025), Fig. 1 and Methods, Quantum devices','https://doi.org/10.1038/s41467-025-56413-9'],
  oxide:['Lang et al. · Nanomaterials 16 (2026), 569, Fig. 3','https://doi.org/10.3390/nano16100569'],
  trim:['Kwon et al. · Sci. Rep. (2026), Figs. 3–4, Table 1','https://doi.org/10.1038/s41598-026-70944-1'],
  codata:['NIST SP 959 (2024), CODATA constants','https://physics.nist.gov/cuu/pdf/wallet_2022.pdf'],
  ...Object.fromEntries(Object.keys(awards).map(y=>['y'+y,['Nobel Prize in Physics · '+y,prizeURL(y)]]))
 })
 const {academy,esaki,giaever,bcs,stm,escape,levels,kim,table,oxide,trim,codata,y1972,y1973,y1986,y2025}=citations
 const panels={}
 let number=1
 function chart(n,ja,eng,body,jpNote,enNote,source){panels[n-1]=figure(++number,t(ja,eng),body,t(jpNote,enNote),source)}
 chart(5,'探針を0.1 nm遠ざけたら','Moving the tip away by 0.1 nm',
   modes('barrier',t('仮定した障壁の高さ','Assumed barrier above the electron energy'),[4,2,6].map(v=>[v+' eV',bars([0,.05,.1,.2].map(d=>['+'+digits(d,2)+' nm',100*attenuation(d,v),d===.1]),100,2,'%')])),
   '出発点を100%とした電流比。真空中の電子質量で計算。電圧と両側の電子状態を固定した矩形障壁の近似。','Relative current from a rectangular vacuum barrier with free-electron mass, fixed bias and unchanged electronic states. The starting current is 100%.',stm+' · '+codata)
 chart(6,'電流を増すと位相の谷が浅くなる','Current makes the phase well shallower',
   modes('tilt',t('臨界電流に対する比','Fraction of critical current'),[.5,.75,.90].map(s=>['I/Ic = '+digits(s,2),well(s,t)])),
   '電流バイアスを加えた理想接合。各曲線の極小を基準にそろえた。橙の点までの高さが障壁で、横軸は絶縁膜の厚さとは異なる。','Ideal current bias with each curve referred to its local minimum. The orange point marks the barrier top. The horizontal axis is a phase, distinct from oxide thickness.',academy+' · '+escape)
 chart(7,'同じ接合で変わる二つのエネルギー尺度','Two scales in one junction',
   columns(['I (μA)','ΔU/k<sub>B</sub> (mK)','fₚ (GHz)'],[9.34,9.38,9.40,9.42].map(i=>[digits(i,2),...junction(i).map((v,k)=>digits(v,k?3:1))])),
   '原著の臨界電流9.489 μAと容量6.35 pFを用いた計算。電流は説明用に選択。fₚは谷底の微小振動の周波数。','Calculated from the reported critical current of 9.489 μA and capacitance of 6.35 pF at selected currents. The small-oscillation frequency is fₚ.',escape+' · '+codata)
 chart(9,'脱出温度の低温極限を比べる','Escape temperature in the low-temperature limit',
   columns([t('区分','Quantity'),t('中心値','Value'),t('原報の±幅','Reported ±')],[[t('実験','Measured'),'37.4 mK','4 mK'],[t('理論','Predicted'),'36.0 mK','1.4 mK']]),
   'Devoretらの図2と本文。臨界電流9.489 μA。25 mK未満の実験と温度ゼロの理論を比較。両者の不確かさは由来が異なる。','Devoret et al., Fig. 2 and text. At 9.489 μA critical current, measurements below 25 mK are compared with a zero-temperature prediction. Uncertainties have different origins.',escape)
 chart(10,'マイクロ波の周波数をエネルギーに換算する','Converting microwave frequency into energy',
   columns(['f (GHz)','hf (μeV)','hf/k<sub>B</sub> (mK)'],[2,3.4,3.5,3.6,3.7].map(f=>[digits(f,1),...photon(f).map((v,k)=>digits(v,k?1:2))])),
   '原著の図2は2.0 GHz、図3は3.4〜3.7 GHz。異なる接合で使った照射周波数を換算した。右列は試料温度ではない。','Frequencies used on different junctions in Figs. 2 and 3 of Martinis et al. The last column expresses photon energy as an equivalent temperature.',levels+' · '+codata)
 const methods=t(['未加工','剥離法','乾式加工'],['Bare','Lift-off','Dry etch'])
 chart(12,'下地の加工と接合のばらつき','Comparing fabrication histories',
   modes('process',t('測定した量','Measurement'),[
     [t('常伝導抵抗','Resistance'),bars(wafer.map((a,i)=>[methods[i],a[1],i===2]),4.6,2,' kΩ')],
     [t('障壁と下地','Barrier'),columns([t('下地','Base'),t('膜厚','Oxide'),'RMS'],wafer.map((a,i)=>[methods[i],digits(a[2],2)+' nm',digits(a[3],2)+' nm']))],
     [t('抵抗のばらつき','Variation'),columns([t('下地','Base'),t('ウェハー内','Within'),t('ウェハー間','Between')],wafer.map((a,i)=>[methods[i],digits(a[4],1)+'%',digits(a[5],1)+'%']))]
   ]),'Kimらの表1。RMSは下地の二乗平均平方根粗さ。ばらつきはウェハー内とウェハー間の相対標準偏差。乾式加工の平均抵抗は表の4.39 kΩを採用し、本文の3.92 kΩと区別した。','Table 1 of Kim et al. RMS refers to substrate roughness. Variation gives within-wafer and wafer-to-wafer relative standard deviations. Dry etch uses 4.39 kΩ from the table. The article text gives 3.92 kΩ.',kim+' · '+table)
 chart(14,'接合抵抗を変えると遷移周波数はどう動くか','How junction resistance shifts transition frequency',
   modes('charge',t('充電エネルギーを周波数で表示','Charging energy divided by h'),[240,200].map(ec=>[ec+' MHz',bars([5,6,7,8].map(r=>[r+' kΩ',transmon(r,ec)[2],r===6]),7,3,' GHz')])),
   'Kwonらの図3bの近似式を使用。Δは0.158 meV。240 MHzは同図の条件、200 MHzは比較用の仮定。各抵抗値での計算例で、測定点は描いていない。','Calculated with the approximation in Kwon et al., Fig. 3b, and Δ = 0.158 meV. The fit uses 240 MHz. The 200 MHz case is hypothetical. Bars show calculations at selected resistances.',trim+' · '+codata)
 chart(16,'周波数から電圧と電流を決める','Setting voltage and current from frequency',
   modes('metrology',t('計算する量','Quantity'),[t('接合列の電圧','Voltage'),t('ホール素子の電流','Current')].map((name,i)=>[name,
     bars([128,512,1024].map(n=>['N = '+n,standardPair(n)[i],n===1024]),i?12:150,2,i?' µA':' mV')])),
   '周波数を70 GHz、量子ホール抵抗をh/(2e²)とし、正の第1段に同期する接合数Nを変えた計算例。電流比較器で倍率を変える前の値。原著の測定点ではない。',
   'Example at 70 GHz and h/(2e²). N junctions are locked to the positive first step. Currents are before comparator scaling. These are calculated settings, independent of the measured data.',
   citations.current+' · '+codata)
 const m=x=>'<mi>'+x+'</mi>',n=x=>'<mn>'+x+'</mn>',op=x=>'<mo>'+x+'</mo>'
 const row=x=>'<mrow>'+x+'</mrow>',par=x=>op('(')+x+op(')'),root=x=>'<msqrt>'+x+'</msqrt>'
 const fn=x=>'<mi mathvariant="normal">'+x+'</mi>'
 const eq=op('='),icSym=sub('I','c'),ej=sub('E','J'),ec=sub('E','C'),wp=sub('ω','p'),phi=m('φ'),H=m('ℏ'),twoE=n(2)+m('e')
 const du=m('ΔU'),kb=sub('k','B'),f01='<msub><mi>f</mi><mn>01</mn></msub>'
 const dc=formula('I s = I c sin φ',sub('I','s')+eq+icSym+fn('sin')+phi)
 const ac=formula('dφ/dt = 2 e V / ℏ',fraction(m('dφ'),m('dt'))+eq+fraction(twoE+m('V'),H))
 const wave=formula('κ = √(2m Φ) / ℏ',m('κ')+eq+fraction(root(n(2)+m('m')+m('Φ')),H))
 const wkb=formula('I(d) ∝ exp(−2κd)',m('I')+par(m('d'))+op('∝')+fn('exp')+par(op('−')+n(2)+m('κ')+m('d')))
 const pendulum=formula('I = Ic sin φ + C ℏ φ̈ / 2e',m('I')+eq+icSym+fn('sin')+phi+op('+')+fraction(m('C')+H,twoE)+'<mover>'+phi+op('¨')+'</mover>')
 const energy=formula('EJ = ℏ Ic / 2e',ej+eq+fraction(H+icSym,twoE))
 const potential=formula('U(φ) = −EJ (cos φ + s φ)',m('U')+par(phi)+eq+op('−')+ej+par(fn('cos')+phi+op('+')+m('s')+phi))
 const factor=n(1)+op('−')+sup('s',2)
 const gap=formula('ΔU = 2 EJ (√(1−s²) − s arccos s)',du+eq+n(2)+ej+par(root(factor)+op('−')+m('s')+fn('arccos')+m('s')))
 const plasma=formula('ωp² = (2e Ic / ℏC) √(1−s²)','<msup>'+wp+n(2)+'</msup>'+eq+fraction(twoE+icSym,H+m('C'))+root(factor))
 const escapeT=formula('Γ = fp exp[−ΔU / (kB Tesc)]',m('Γ')+eq+sub('f','p')+fn('exp')+par(op('−')+fraction(du,kb+sub('T','esc'))))
 const rate=formula('Γq ∝ exp[−7.2 ΔU / (ℏ ωp)]',sub('Γ','q')+op('∝')+fn('exp')+par(op('−')+fraction(n('7.2')+du,H+wp)))
 const ab=formula('Ic Rn ≈ πΔ / 2e',icSym+sub('R','n')+op('≈')+fraction(m('π')+m('Δ'),twoE))
 const trans=formula('h f01 ≈ √(8 EJ EC) − EC',m('h')+f01+op('≈')+root(n(8)+ej+ec)+op('−')+ec)
 const title=t('トンネル効果と関連する物理学賞','Tunnelling and related physics prizes')
 const credit=Object.keys(awards).map(y=>citations['y'+y]).join(' · ')
 const currentScale=formula('I = V / RH = N e f',m('I')+eq+fraction(m('V'),sub('R','H'))+eq+m('N')+m('e')+m('f'))
 const survival=formula('S(t) = exp(−Γt)',m('S')+par(m('t'))+eq+fn('exp')+par(op('−')+m('Γ')+m('t')))
  return {figure:title,panels,checked:'2026-12-31',
    description:t('1973年と2025年のノーベル物理学賞を結ぶジョセフソン接合。1985年の脱出実験とマイクロ波分光、2026年の接合材料の研究から、二つの障壁の違いを解説します。','Two different barriers connect the 1973 and 2025 physics prizes. Explore the original junction experiments and 2026 research on oxide barriers and superconducting qubits.'),
    guide:t('テーマを選ぶと、受賞年と研究者、観測した現象を確認できます。年を選ぶと、公式の授賞理由を開きます。','Choose a theme to see the discoveries and laureates. Select a year for the official prize motivation.'),
    caption:t('1956〜2025年のノーベル物理学賞から9回を選び、関連する研究を独自に分類した。年は受賞年で、発表年とは異なる。1973年の受賞は二つの経路に含まれる。','Nine physics prizes from 1956–2025, grouped by theme. Years indicate prizes, not publication dates. The 1973 prize appears in two paths.'),credit,
    question:t("絶縁膜を通る電子と、電圧ゼロの状態から抜け出す回路。二つの実験で「障壁」はどこにあるのか。","Electrons cross an insulating film. A circuit escapes a zero-voltage state. Where is the barrier in each experiment?"),
    lead:t("超伝導体を薄い絶縁膜で隔てた小さな接合に、電流を流す。電圧計の針はゼロを指したままだ。電流をゆっくり増やすと、あるところで電圧が突然現れる。電流を切り、同じ操作を繰り返すと、今度は少し違うところで切り替わる。1985年、研究者たちはこのばらつきを手がかりに、回路が量子力学に従って状態を変えることを調べた。実験の鍵は、10万回ほどの切り替わりを数え、同じ接合を使って温度測定の確かさを検証したことにあった。","Pass current through two superconductors separated by a thin insulating film. The voltmeter stays at zero. Raise the current slowly and a voltage suddenly appears. Repeat the experiment and the switch occurs at a slightly different current. In 1985 researchers used this variation to test quantum mechanics on the scale of a circuit. They counted roughly a hundred thousand switches per measurement and used the junction itself to challenge their thermometry."),
    refs:escape+' · '+levels+' · '+academy,
    sections:[
      [t("一つの接合、二つの障壁","Two barriers in one junction"),
        t("1973年と2025年のノーベル物理学賞を結ぶのはジョセフソン接合だ。電子顕微鏡で断面を見ると、二つの金属に挟まれた酸化膜が見える。電子にとっては、ここが古典力学では通り抜けられない障壁になり得る。膜厚が電子の通りやすさをどう変えるかを図にするなら、横軸は膜を横切る距離だ。","Tunnelling features in the physics prizes of both 1973 and 2025. A Josephson junction connects the two. A cross-sectional electron micrograph can reveal an oxide between two metals. The oxide can present a region energetically forbidden to a classical electron. If we ask how the probability of transmission changes with film thickness, distance through the oxide is the natural horizontal axis."),y1973+' · '+y2025+' · '+academy+' · '+kim,
        t("ところが、2025年の受賞につながった障壁は顕微鏡には映らない。接合の両側で超伝導を表す波がどれだけずれているか。その「位相差」を横軸に、回路のエネルギーを縦軸にとると現れる。実験で測れる電流と電圧から、どうやって位相差の動きを読み取るのだろう。","No increase in magnification will resolve the barrier at the centre of the 2025 prize. It appears when we plot the energy of a current-biased circuit against a variable describing its possible states. That variable is the phase difference of the superconducting condensates across the junction. The experimental readouts were current and voltage. How do those readings reveal the motion of a phase?"),academy+' · '+y2025],
      [t("江崎ダイオードで電流が減る理由","Why the current in an Esaki diode can fall"),
        t("出発点は、電圧を上げると電流がかえって減る、半導体の奇妙な特性である。江崎玲於奈は、電子の多いn型と正孔の多いp型の両方に高濃度の不純物を加え、接合部で電荷の担い手が乏しくなる空乏層を薄くした。1973年の受賞講演の図3から図5には、電流の山と谷に続いて、それを電子が占められるエネルギーの範囲から説明する図が並んでいる。","One starting point is a semiconductor in which raising the voltage can reduce current. Leo Esaki heavily doped both the electron-rich n side and the hole-rich p side of a junction, thinning the depletion region. Figures 3–5 of his 1973 Nobel lecture connect the peak and valley in the current to the ranges of energy available to electrons on either side."),esaki+' · '+y1973,
        t("弾性トンネルでは、電子は移動の前後でエネルギーを保つ。順方向へわずかに電圧を加えると、n側の電子が占めた状態と、p側の電子を受け入れられる空いた状態が同じエネルギーで重なる。電圧をさらに上げると重なりが減り、移動できる電子も減る。これが電流電圧曲線で傾きが負になる「負性微分抵抗」だ。膜が薄いというだけでは、電流が減り始める理由を説明できない。","Elastic tunnelling conserves electron energy. A small forward bias lines up occupied states on the n side with empty states on the p side at the same energy. Further bias reduces that overlap and fewer electrons can make the transition. The resulting downward slope of the current–voltage curve is negative differential resistance. Barrier width alone cannot explain the downturn."),esaki],
      [t("鉛が超伝導になると見えるエネルギーの隙間","Seeing an energy gap in lead"),
        t("江崎と同じ1973年に受賞したアイヴァー・ジェーバーは、アルミニウムの表面に酸化膜を作り、その上に鉛を重ねた。液体ヘリウムが大気圧で沸騰する約4.2 Kは、この実験に都合がよい。鉛の超伝導転移温度は約7.2 K、アルミニウムは約1.2 Kなので、鉛だけが超伝導になる。","Ivar Giaever, another 1973 laureate, formed an oxide on aluminium and deposited lead on top. Liquid helium boiling near 4.2 K at atmospheric pressure was a useful bath. Lead becomes superconducting at about 7.2 K and aluminium near 1.2 K. At 4.2 K lead alone is superconducting. The choice of metals made it possible to change the electronic spectrum on one side selectively."),giaever+' · '+y1973,
        t("受賞講演の図8では、温度を1.6 Kに保ったまま磁場を変えている。磁場がないときには、小さな電圧で流れる電流が強く抑えられる。2,400ガウスを加えて鉛も常伝導に戻すと、電流は電圧にほぼ比例する。酸化膜を作り直さずに差が現れるのは、超伝導になった鉛で、一電子が入るための励起に必要なエネルギーに下限が生じるためだ。この隙間をエネルギーギャップと呼ぶ。","Figure 8 of his lecture changes field at a fixed 1.6 K. At zero field the current is strongly suppressed at low voltage. A field of 2,400 gauss drives the lead normal, restoring a nearly linear relation. The oxide is unchanged. In superconducting lead, creating a single-particle excitation costs a minimum energy. Tunnelling reveals this gap in the spectrum."),giaever+' · '+bcs],
      [t("電圧ゼロで流れる電流","Current at zero voltage"),
        t("一電子が通りにくくなったとき、両側を超伝導にすると、今度は電圧ゼロで電流が流れ得る。鍵は1972年の物理学賞につながるバーディーン、クーパー、シュリーファーのBCS理論にある。電子がクーパー対をつくり、多数の対が位相のそろった一つの量子状態を形づくる。接合の左右でこの状態が弱く結び付くと、個々の電子を励起するのとは別に、対として電荷を運べるようになる。","Suppressing single-electron excitations does not exclude a current at zero voltage when both electrodes superconduct. The BCS theory of Bardeen, Cooper and Schrieffer, recognised in 1972, describes a coherent state of paired electrons. Weakly coupling the condensates on either side of the junction allows pairs to transfer charge without creating individual quasiparticles."),y1972+' · '+bcs+' · '+academy,
        t("ブライアン・ジョセフソンが1962年に導いた関係を、理想的なトンネル接合について書こう。超電流Iₛは、磁場の影響も含めて定める位相差φの正弦に比例する。比例係数I<sub>c</sub>は位相を一定に保てる超電流の最大値、臨界電流である。位相差の時間変化を決めるのは端子電圧Vだ。eは電気素量、ℏはプランク定数hを2πで割ったもの。式の2eには、電荷を運ぶ電子が対を組むことが反映されている。","For an ideal tunnel junction, Brian Josephson’s 1962 relations give the pair current Iₛ as a sine of the gauge-invariant phase difference φ. The critical current Ic is the maximum supercurrent for a static phase. Voltage V fixes how fast the phase evolves. Here e is the elementary charge and ℏ is Planck’s constant h divided by 2π. The factor 2e reflects the charge magnitude of a pair.")+dc+ac,y1973+' · '+academy+' · '+codata],
      [t("距離を測る顕微鏡と、時間を刻む接合","A microscope sensitive to distance and a junction sensitive to time"),
        t("電圧がゼロなら位相差は一定で、その値に応じて超電流が流れる。一定の電圧を加えると位相差が一様に進み、2π進むごとに電流が一周期を刻む。わずか10 μVで約4.84 GHzの振動が生じる。これが交流ジョセフソン効果だ。","At zero voltage the phase difference stays fixed and determines the supercurrent. A constant nonzero voltage drives the phase forward at a steady rate. Each advance of 2π gives one cycle of current. Just 10 μV produces an oscillation at about 4.84 GHz. This is the AC Josephson effect."),academy+' · '+codata,
        t("一方、1986年の物理学賞でビーニッヒとローラーが評価された走査トンネル顕微鏡では、探針と試料の距離dが効く。電子のエネルギーから測った障壁の高さをΦ、質量をmとし、真空の隙間を矩形の障壁で近似する。波の振幅は距離とともに減衰し、電流には振幅の二乗が効く。Φを4 eVと置くと、探針を0.10 nm遠ざけただけで電流は約13%に落ちる。電流像には表面の電子状態も重なる。","For the scanning tunnelling microscope of Gerd Binnig and Heinrich Rohrer, recognised in 1986, the key variable is distance d. Model the vacuum gap as a rectangular barrier of height Φ above an electron’s energy, with electron mass m. Current scales with the square of the decaying amplitude. At an assumed 4 eV, withdrawing the tip by 0.10 nm leaves about 13% of the initial current. Electronic states also affect the image.")+wave+wkb,stm+' · '+y1986+' · '+codata],
      [t("回路のエネルギーを位相差で描く","Plotting energy against phase"),
        t("ここから、接合に外部電源で電流Iを与える実験に戻ろう。酸化膜を挟む金属板はコンデンサーでもある。電圧が変わると、超電流のほかに静電容量Cに応じた充電電流が流れる。散逸を無視して、電源からの電流をこの二つに分け、電圧を位相差の時間微分で置き換えると次式になる。φの上の二つの点は時間で二度微分する意味で、力学でいう加速度に対応する。","Return to the experiment with an external current bias I. Metal films separated by an oxide also form a capacitor. When voltage changes, a charging current set by capacitance C accompanies the supercurrent. Neglect dissipation, balance the two currents and replace voltage by the time derivative of phase. The double dot denotes the second time derivative, the analogue of acceleration in mechanics.")+pendulum,academy,
        t("この運動方程式から、位相差を変数とする位置エネルギーUが求まる。エネルギーの単位をジョセフソンエネルギーE<sub>J</sub>に取り、臨界電流に対する電流の比をsと書く。余弦の項は周期的な谷をつくり、電源の寄与は全体に傾きを与える。谷の底で位相差が静止すれば電圧はゼロになる。電流を増やしてsが1に近づくほど、隣の谷との間にある山は低くなる。","The equation of motion defines a potential U for the phase coordinate. Express energy in units of the Josephson energy E<sub>J</sub> and write s for I divided by Ic. The cosine produces periodic wells and the source tilts them. A phase at rest at a minimum gives zero voltage. As s approaches one, the barrier to the next well shrinks.")+energy+potential,academy+' · '+escape],
      [t("電流をわずかに増やすと、何が変わるか","What a small change of current does"),
        t("電流比sが0と1の間では、谷底の位相差はarcsin s、右隣の山頂ではπ−arcsin sだ。この二点でのエネルギー差が障壁の高さΔUだ。一方、谷底付近の曲率は位相差が小さく揺れるときの角周波数ωₚを決める。これを2πで割った値をプラズマ周波数fₚと呼ぶ。","For a current fraction between zero and one, the minimum is at arcsin s and the next maximum at π − arcsin s. Their energy difference is the barrier ΔU. Curvature at the minimum determines the angular frequency ωₚ for small oscillations. Dividing by 2π gives the plasma frequency fₚ. A single current adjustment changes the barrier and the curvature by different proportions.")+gap+plasma,academy+' · '+escape,
        t("Devoretらが1985年に報告した臨界電流9.489 μAと静電容量6.35 pFを使ってみよう。電流を9.34 μAから9.42 μAへ増やすと、障壁の高さをボルツマン定数k<sub>B</sub>で割った値は約840 mKから265 mKに下がる。一方、プラズマ周波数は約4.51 GHzから3.72 GHzへ下がる。電流をわずか0.08 μA増やすだけで、障壁の高さは約3分の1になるのに、谷底での振動数は元の8割以上を保つ。","Take the critical current of 9.489 μA and capacitance of 6.35 pF reported by Devoret and colleagues in 1985. Raising the current from 9.34 to 9.42 μA reduces the barrier height divided by Boltzmann’s constant k<sub>B</sub> from about 840 to 265 mK. The plasma frequency falls from about 4.51 to 3.72 GHz. An increase of just 0.08 μA cuts the barrier to about a third of its original height, yet the oscillation frequency at the bottom of the well retains over 80% of its original value."),escape+' · '+codata],
      [t("電圧が現れる瞬間を10万回数える","Counting a hundred thousand switches"),
        t("ジョン・クラーク、ミシェル・ドゥヴォレ、ジョン・マルティニスの3人が脱出実験に使ったのは、ニオブと鉛インジウム合金で酸化ニオブを挟んだ一辺10 μmの接合だ。位相差が谷を出て、傾斜に沿って動き続けると、時間平均した電圧が有限になる。そこで電流を一定の速さで増やし、電圧が現れた瞬間の電流を記録した。熱の影響を抑えるため、切り替わってから30 μs以内に電流を切った。","John Clarke, Michel Devoret and John Martinis studied escape using a 10 μm square Nb–NbOₓ–PbIn junction. Once the phase left the well and kept running down the tilted potential, the time-averaged voltage became finite. They ramped up the current and recorded the value at which a voltage developed. To limit heating they switched the current off within 30 μs of the event."),escape+' · '+academy+' · '+y2025,
        t("ある電流区間で1,000回、電圧が現れたとしよう。その区間に入るまで電圧ゼロだった試行が1万回なら、脱出した割合は10%。2千回なら50%だ。では、単位時間当たりの脱出率Γも5倍だろうか。区間内でΓが一定なら、時間t後も谷に残る割合Sは次の式に従う。式の両辺の自然対数をとると、同じ時間幅でSが0.90と0.50の場合、後者の脱出率は前者の約6.6倍になる。","Suppose 1,000 switches occur in one current interval. If 10,000 trials reached the interval at zero voltage, 10% escaped. If only 2,000 reached it, 50% escaped. Is the escape rate Γ also five times as high? For a constant rate, the fraction S remaining in the well after time t follows the equation below. Taking natural logarithms gives a rate ratio of about 6.6 for equal intervals with surviving fractions of 0.50 and 0.90, respectively.")+survival,escape+' · '+levels],
      [t("冷え切っていない可能性をどう除いたか","Could the junction simply be too warm?"),
        t("熱揺らぎで山を越えるとき、脱出率の主要な温度依存性は、障壁を熱エネルギーで割った量の指数関数に現れる。原著では観測した率を、次式を満たす「脱出温度」に換算した。これは試料に取り付けた温度計の読みとは独立な量だ。約100 mKより高い領域では両者はほぼ一致する。ところが25 mKを下回ると温度計の読みは下がり続けても、脱出温度は37.4 ± 4 mKでほぼ一定になった。","For thermal escape, the leading temperature dependence is exponential in the ratio of barrier height to thermal energy. The experimenters defined an escape temperature from the observed rate as shown below. This is distinct from the thermometer reading. Above about 100 mK the two agreed closely. Below about 25 mK the escape temperature levelled off at 37.4 ± 4 mK while the thermometer kept falling.")+escapeT,escape,
        t("配線から紛れ込む高周波雑音でも、似た頭打ちは起こり得る。研究者たちは磁場を使い、同じ接合の臨界電流を約1.38 μAまで下げた。この条件では量子的な脱出が目立ち始める温度の予測が約30 mKから14 mKへ移る。すると、測定できた低温域まで脱出温度は温度計の読みにほぼ追従した。もし装置の冷却限界だけが原因なら、磁場の変更で頭打ちが消えたことの説明が難しい。","High-frequency noise entering along the leads could mimic saturation. The researchers applied a magnetic field to reduce the same junction’s critical current to about 1.38 μA. The predicted crossover fell from about 30 to 14 mK. Escape temperature then tracked the thermometer within uncertainty down to the accessible limit. A fixed cooling floor would struggle to explain the change with field."),escape+' · '+academy],
      [t("マイクロ波を当てると三つの山が現れる","Three peaks under microwave irradiation"),
        t("低温での量子トンネルによる脱出率は、臨界電流に近く、谷の形を三次関数で近似できる弱い散逸の極限で、次の指数因子を持つ。熱エネルギーの代わりに、谷の中の量子的な振動のエネルギーℏωₚが効く。ここでは前置因子と散逸補正を省いた。原著が補正を含めて予測した温度ゼロでの脱出温度は36.0 ± 1.4 mK。実験と整合する一方、散逸の寄与だけを測り分けられる精度には達していなかった。","Near the critical current, a cubic well with very weak damping gives the exponential factor below for low-temperature quantum escape. The energy ℏωₚ of oscillations in the well replaces thermal energy as the relevant scale. The expression omits a prefactor and damping corrections. The full prediction gave 36.0 ± 1.4 mK at zero temperature, consistent with observation but insufficient to resolve the damping contribution separately.")+rate,escape,
        t("隣り合う準位のエネルギー差が光子のエネルギーhfと一致すると、回路は高い準位に移り、脱出しやすくなる。Martinisらは別の接合を28 mKに冷やし、マイクロ波の周波数fを2.0 GHzに固定して電流を掃引した。脱出率の増分を照射前の脱出率で割ると、三つの山が現れた（原著の図2）。","When the photon energy hf matches the spacing between adjacent levels, the circuit can reach a higher level and escape more readily. Martinis and colleagues cooled a different junction to 28 mK and swept the current at a fixed microwave frequency f of 2.0 GHz. The increase in escape rate divided by the rate without irradiation showed three peaks (Fig. 2 of the original paper)."),levels+' · '+academy],
      [t("三つのピークと一つの周波数","Why one frequency can reveal several transitions"),
        t("周波数は一つなのに、なぜ共鳴する電流が三つあるのか。谷が完全な放物線なら量子的な振動の準位は等間隔に並ぶ。実際の谷は右側が低く、上に行くほど準位の間隔が狭くなる。しかもこの条件では、熱のために最低準位より上にも一定の確率で回路が存在する。電流を増やして谷を浅くすると、2番目の励起状態から3番目へ、次いで1番目から2番目へ、最後に基底状態から1番目への遷移が順に共鳴する。","Why are there three resonant currents at one frequency? A parabolic well would give equally spaced levels. The tilted well is anharmonic. Its higher levels are closer together, and the lower excited states have some thermal occupation here. As current increases and the well becomes shallower, the 2→3 transition comes into resonance first, then 1→2, and finally 0→1."),levels+' · '+academy,
        t("原著の図3では接合を替え、18 mKで3.4〜3.7 GHzの四つの周波数を試している。今度は基底状態からの遷移に注目し、周波数を変えたときに共鳴する電流がどうずれるかを、シュレーディンガー方程式を解いた結果と比べた。温度を下げても残る脱出と、準位の間隔を選んで起こす遷移。2025年の授賞理由に並ぶ二つの発見には、こうして異なる測定上の根拠がある。","For Figure 3 the authors used another junction at 18 mK and four frequencies from 3.4 to 3.7 GHz. They followed the transition out of the ground state and compared the change in resonant current with a numerical solution of the Schrödinger equation. Low-temperature escape and selective excitation of discrete levels provide separate experimental evidence for the two discoveries cited in 2025."),levels+' · '+y2025+' · '+academy],
      [t("酸化膜の平均厚さで抵抗は決まるか","Can mean oxide thickness explain the resistance?"),
        t("現代の超伝導量子回路では、同じ仕様の接合を多数作り、特性をそろえる必要がある。Kimらは2026年、アルミニウムの間に酸化アルミニウムを挟んだ接合で、酸化条件をそろえ、下地の加工履歴を変えた。未加工、リフトオフによる加工、ドライエッチングによる加工の各条件でウェハーを5枚ずつ用意した。下地の表面を原子間力顕微鏡で調べると、粗さは順に0.17、1.67、4.73 nmだった。","Modern superconducting circuits require many reproducible junctions. In 2026 Kim and colleagues held oxidation conditions fixed for Al/AlOₓ/Al junctions and varied the processing history of the base. They compared five wafers each for bare, lift-off and dry-etched conditions. Atomic force microscopy gave root-mean-square roughness values of 0.17, 1.67 and 4.73 nm respectively."),kim+' · '+table,
        t("Kimらの表1で酸化膜の厚さを同じ順に読むと、2.54、2.06、2.42 nmで、抵抗の大きさの順には並ばない。ドライエッチング後の抵抗は本文で3.92 kΩ、表で4.39 kΩと異なる。どちらも未加工の1.05 kΩを上回るが、接合面積も異なるので、粗さだけに原因を絞れない。","Table 1 of Kim et al. gives oxide thicknesses of 2.54, 2.06 and 2.42 nm in the same process order. Their ranking differs from that of the resistances. For dry etching, the text gives 3.92 kΩ and the table 4.39 kΩ. Both exceed the 1.05 kΩ of untreated wafers, but junction areas also differed, so the comparison cannot isolate the effect of roughness."),kim+' · '+table],
      [t("同じ膜を測っても、測り方で重みが変わる","Different probes weight the same film differently"),
        t("Kimらは接合の断面で酸素の分布を測り、信号の半値幅を膜厚とした。一方、電流は膜の薄い部分に集中する。厚さが少し違うだけで電流が指数関数的に変わるため、各場所の電流を足した値は、平均膜厚から求めた値と一致しない。観察した断面が、電流の集中する場所を通るとも限らない。","Kim and colleagues defined thickness as the full width at half maximum of the oxygen signal across a section of the junction. Current tends to concentrate in thinner regions. Because it depends exponentially on thickness, summing local currents generally gives a different result from using the mean thickness. The section may even miss the regions carrying most of the current."),kim+' · '+table+' · '+stm,
        t("静電容量はどうか。平行板近似では単位面積当たりの容量は誘電率に比例し、膜厚に反比例する。Langらが2026年に報告した面積50 μm²の接合140個では、容量の平均は1.19 pF、相対標準偏差は2.3%だった。誘電率にもむらがあれば、容量だけで膜厚の分布は決まらない。","What can capacitance tell us? In the parallel-plate approximation, capacitance per unit area is proportional to permittivity and inversely proportional to thickness. In 2026 Lang and colleagues reported a mean capacitance of 1.19 pF and a relative standard deviation of 2.3% across 140 junctions of 50 μm² each. If permittivity also varies, capacitance alone cannot determine the thickness distribution."),oxide],
      [t("室温で測った抵抗から極低温の周波数を読む","From room-temperature resistance to a cryogenic frequency"),
        t("回路の特性を作製直後に見通すには、材料の測定と量子力学をどう結べばよいか。両側の超伝導体のギャップΔが等しく、転移温度より十分に低温のトンネル接合では、臨界電流と常伝導抵抗Rₙの積をアンベガオカー・バラトフの関係で見積もれる。量子ビットの一種であるトランズモンでは、ジョセフソンエネルギーが充電エネルギーE<sub>C</sub>より十分に大きいとき、下の近似で最低二準位の遷移周波数を求められる。","For a tunnel junction with equal superconducting gaps Δ on both sides, well below the transition temperature, the Ambegaokar–Baratoff relation estimates the product of critical current and normal resistance. A transmon is a superconducting qubit in which the Josephson energy greatly exceeds the charging energy. In this regime the second expression approximates the transition frequency between the two lowest states.")+ab+trans,trim+' · '+academy,
        t("Kwonらの2026年の研究は、室温抵抗を常伝導抵抗の推定に用い、同じ形の電極を持つ素子に絞って周波数との関係を調べた。別の比較では、隣り合う素子の電極形状を交互に変え、抵抗が近くても約4.7 GHzと4.85 GHzを狙った。電極形状で変わる全静電容量が充電エネルギーを左右するためだ。図の条件を切り替えると、同じ抵抗でも容量の違いでどれだけ周波数がずれるかを確かめられる。","In 2026 Kwon and colleagues used room-temperature resistance to estimate normal resistance and fitted devices sharing the same shunt-pad design. In a separate comparison, alternating pad designs targeted about 4.7 and 4.85 GHz at similar resistances. The pads change the total capacitance and hence charging energy. Switch the charging energy below to compare predicted frequencies at the same resistance."),trim+' · '+codata],
      [t("接合を均一にすれば量子状態は長持ちするか","Does a more uniform junction preserve a state for longer?"),
        t("Kwonらは一枚のチップ上の接合20個に交番電圧を加えて抵抗を調整し、相対標準偏差を1.3%に抑えた。低温試験では別のチップの20個中16個を処理し、未処理のチップと比べた。緩和時間の分布は重なり、この比較だけでは処理の効果を取り出せない。","Kwon and colleagues adjusted all 20 junctions on one chip with an alternating voltage, achieving a relative standard deviation of 1.3% in resistance. For the cryogenic test they treated 16 of 20 junctions on another chip and compared it with an untreated chip. The relaxation times overlapped, so the comparison cannot isolate the effect of treatment."),trim,
        t("同じ接合で処理前後の緩和時間を測り、加熱と冷却だけを同じ手順で繰り返した接合と比べたい。1985年の実験でも、同じ接合に磁場をかけ、膜を作り直さずに位相差の障壁を変えた。顕微鏡で見える膜と、回路のエネルギーに現れる山。二つの障壁を見分ける鍵は、一方だけを変えたときに何が動くかにある。","A stronger test would follow the same junctions before and after treatment, with controls that undergo only the same heating and cooling cycle. In 1985 the researchers used a magnetic field to change the phase barrier in one junction without remaking its oxide. To distinguish the barrier visible in a micrograph from the one in the circuit’s energy landscape, vary one and see how the signal responds."),trim+' · '+escape+' · '+academy],
      [t('電流を周波数から決める実験','A current set by frequency'),
        t('位相差の進み方を制御すれば、電圧を精密に決められる。2025年、Djordjevicらは接合を8,192個ずつ直列につないだ二つの電圧標準を使った。約70 GHzのマイクロ波の一周期に位相差が2π進むとき、電流を少し変えても平均電圧は一定に保たれる。この第1シャピロステップにN個の接合を同期させ、残りを電圧ゼロにすると、列全体の電圧は一接合分のhf/(2e)のN倍になる。','Controlling the phase advance sets a precise voltage. In 2025 Djordjevic and colleagues used two voltage standards, each with 8,192 junctions in series. When the phase advances by 2π per cycle of the microwave drive near 70 GHz, the average voltage stays fixed over a range of currents. With N junctions on this first Shapiro step and the rest at zero voltage, the total voltage is N times the single-junction voltage hf/(2e).'),citations.current+' · '+academy,
        t('GaAsとAlGaAsの界面で測るホール抵抗Rʜは、実験に使った磁場範囲でh/(2e²)に保たれる。列の電圧をこの抵抗で割るとhが消える。図9の例では、接合1,024個で約11.48 µAだ。ここでは超伝導を前提に電流を決めた。では逆に、未知の結晶の電圧がゼロになったとき、何を測れば超伝導と判断できるだろう。','On the plateau used in the experiment, the Hall resistance Rʜ at the GaAs/AlGaAs interface is h/(2e²). Dividing the array voltage by this resistance cancels h. With 1,024 junctions the example in Fig. 9 gives about 11.48 µA. Here the measurement relies on superconductivity. If the voltage across an unfamiliar crystal vanishes, what further evidence would establish superconductivity?')+currentScale,citations.current+' · '+citations.y1985+' · '+codata]
    ],
    see:[related('semiconductor-heterostructures','2-1　半導体の接合からヘテロ構造へ','2-1 · Semiconductor heterostructures'),related('cuprate-superconductivity','2-3　銅酸化物の超伝導をどう確かめるか？','2-3 · Testing cuprates for superconductivity'),related('superconductivity','超伝導の臨界温度と圧力','Superconductivity and pressure'),related('high-k','ゲート絶縁膜とトンネル電流','Gate dielectrics and tunnelling'),related('thermal','銅の低温熱伝導','Copper at cryogenic temperatures'),link('https://review.bussei.jp/topic/2603/2026-03_superconducting-diode-effect',t('Review · 超伝導ダイオード効果','Review · The superconducting diode effect (in Japanese)'))],
    sources:Object.values(citations).join('<br>')}
}
