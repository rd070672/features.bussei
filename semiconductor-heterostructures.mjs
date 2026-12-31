import {chapterArticle,curve} from './nobel-article.mjs'
import {bars,columns,modes,formula,fraction,sub,sup,digits} from './chapter-figures.mjs'

const e=1.602176634e-19, k=1.380649e-23, h=6.62607015e-34, m0=9.1093837139e-31
export const vt=k*300/e
// Worked example in centimetres, with rounded Si constants at 300 K.
export function junctionSi(V,na=1e17,nd=1e16){
  const built=vt*Math.log(na*nd/1e20)
  const nm=1e7*Math.sqrt(2*1e-12*(built-V)/e*(1/na+1/nd)) // cm to nm
  return [built,nm*nd/(na+nd),nm*na/(na+nd),nm]
}
export const boxLevel=(nm,j=1)=>1000*(j*h)**2/(8*.067*m0*(nm*1e-9)**2*e)
export const mobility=[[300,8030],[77,117000],[5,244000]]
export const sheet=[[1,170],[3,65],[5,45]]
// Tables I and II. Sample, [Hall density in 10^13 cm^-2, mobility, sheet R] at 300 K and 77 K.
export const hallSamples=[
  ['SC8',[2.52,1370,181],[2.36,4160,64]],
  ['SC9',[3.88,951,169],[3.49,2560,70]],
  ['MC4',[6.60,1460,65],[6.35,4670,21]],
  ['MC6',[8.90,1550,45],[8.51,4973,15]]
]
export const apparent=(a,b,r)=>(a+b*r)**2/(a+b*r*r)
export const decades=V=>V/(vt*Math.LN10)

function bandSteps(t){
  const label=t('電子と正孔を同じ層に閉じ込めるバンドの段差','Band offsets confining electrons and holes to the same layer')
  return `<svg viewBox="0 0 450 232" width="100%" role="img" aria-label="${label}" fill="currentColor" font-size="15">
    <rect x="159" y="8" width="150" height="190" fill="var(--sea)" opacity=".08"/>
    <path d="M29 196V12l-5 8m5-8 5 8M29 196h403l-8-5m8 5-8 5" stroke="currentColor" fill="none"/>
    <text x="6" y="19">E</text>
    <g text-anchor="middle"><text x="95" y="27">AlGaAs</text><text x="234" y="27">GaAs</text><text x="371" y="27">AlGaAs</text></g>
    <path d="M36 46H159V87H309V46H429" stroke="var(--sea)" stroke-width="3" fill="none"/>
    <path d="M36 176H159V139H309V176H429" stroke="#c37728" stroke-width="3" fill="none"/>
    <text x="44" y="66">E<tspan baseline-shift="sub" font-size="12">C</tspan></text><text x="44" y="165">E<tspan baseline-shift="sub" font-size="12">V</tspan></text>
    <g text-anchor="middle"><text x="234" y="72">${t('電子','Electrons')}</text><text x="234" y="163">${t('正孔','Holes')}</text>
    <text x="234" y="222">${t('積層方向の位置','Position across layers')}</text></g></svg>`
}

export function heterojunctions(ctx){
  const {t}=ctx
  const sources={
    bell:['Bardeen &amp; Brattain · Phys. Rev. 74, 230 (1948), Fig. 1 and text','https://doi.org/10.1103/PhysRev.74.230'],
    prize:['Nobel Prize in Physics 1956 · Shockley, Bardeen and Brattain','https://www.nobelprize.org/prizes/physics/1956/summary/'],
    john:['J. Bardeen · Nobel Lecture (1956), point contacts and minority carriers','https://www.nobelprize.org/uploads/2018/06/bardeen-lecture.pdf'],
    william:['W. Shockley · Nobel Lecture (1956), junction transistors','https://www.nobelprize.org/uploads/2018/06/shockley-lecture.pdf'],
    mit:['MIT 6.012 (2009) · Exam 1 formula sheet, abrupt junction and ideal diode','https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/d4188477c2031371931b0ac68b034217_MIT6_012F09_exam1_formula.pdf#page=2'],
    diffuse:['MIT 3.15 (2006) · Lectures 4–6, minority-carrier diffusion','https://ocw.mit.edu/courses/3-15-electrical-optical-magnetic-materials-and-devices-fall-2006/7cc1e94191cd88d82d1385eeac20bb98_lecture4_5_6.pdf#page=3'],
    led:['Nakamura et al. · Appl. Phys. Lett. 64, 1687 (1994), double heterostructure','https://doi.org/10.1063/1.111832'],
    si:['UC Berkeley EE 130 (2012) · Properties of silicon at 300 K','https://hkn.eecs.berkeley.edu/examfiles/ee130_fa12_f_sol.pdf#page=2'],
    constants:['NIST SP 959 · CODATA (2024), e, h, k and electron mass','https://physics.nist.gov/cuu/pdf/wallet_2022.pdf'],
    academy:['Royal Swedish Academy of Sciences (2000) · semiconductor heterostructures and integrated circuits','https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2000-6.pdf'],
    kroemer:['H. Kroemer · Nobel Lecture (2000), band offsets and modulation doping','https://www.nobelprize.org/uploads/2018/06/kroemer-lecture.pdf'],
    box:['M. C. Wu · UC Berkeley, Quantum Well Energy Levels, slide 11','https://people.eecs.berkeley.edu/~wu/2005/2005/LectureNotes/4_QuantumMechanics.pdf#page=4'],
    dope:['Dingle et al. · Appl. Phys. Lett. 33, 665 (1978), abstract','https://doi.org/10.1063/1.90457'],
    hemt:['Mimura et al. · Jpn. J. Appl. Phys. 19, L225 (1980), abstract','https://doi.org/10.1143/JJAP.19.L225'],
    gaas:['Hiyamizu &amp; Mimura · J. Cryst. Growth 56 (1982), pp. 455–463, abstract','https://doi.org/10.1016/0022-0248(82)90465-1'],
    hall:['NIST · The Hall Effect, Hall mobility and sheet density','https://www.nist.gov/pml/nanoscale-device-characterization-division/popular-links/hall-effect/hall-effect'],
    two:['Dill et al. · J. Appl. Phys. 137, 025702 (2025), Fig. 1, Eqs. 3–5','https://doi.org/10.1063/5.0248998'],
    multi:['Asteris et al. · J. Appl. Phys. 139, 075708 (2026), abstract, Tables I–II and Fig. 8','https://doi.org/10.1063/5.0312252'],
    ir:['Kubota et al. · Appl. Phys. Lett. 128, 261601 (2026), Hall measurements and scattering model','https://doi.org/10.1063/5.0323168'],
    standard:['Djordjevic et al. · Nat. Commun. 16, 1447 (2025), Methods, Quantum devices','https://doi.org/10.1038/s41467-025-56413-9']
  }
  const built=formula('Vbi = (kT/e) ln(NA ND / n₀²)',sub('V','bi')+'<mo>=</mo>'+fraction('<mi>k</mi><mi>T</mi>','<mi>e</mi>')+'<mi>ln</mi>'+fraction(sub('N','A')+sub('N','D'),'<msubsup><mi>n</mi><mn>0</mn><mn>2</mn></msubsup>'))
  const width=formula('W² = 2 ε (Vbi − V) (1/NA + 1/ND) / e',sup('W',2)+'<mo>=</mo>'+fraction('<mn>2</mn><mi>ε</mi><mo>(</mo>'+sub('V','bi')+'<mo>−</mo><mi>V</mi><mo>)</mo>','<mi>e</mi>')+'<mo>(</mo>'+fraction('<mn>1</mn>',sub('N','A'))+'<mo>+</mo>'+fraction('<mn>1</mn>',sub('N','D'))+'<mo>)</mo>')
  const diode=formula('J = Js [exp(eV/kT) − 1]','<mi>J</mi><mo>=</mo>'+sub('J','s')+'<mo>[</mo><mi>exp</mi><mo>(</mo>'+fraction('<mi>e</mi><mi>V</mi>','<mi>k</mi><mi>T</mi>')+'<mo>)</mo><mo>−</mo><mn>1</mn><mo>]</mo>')
  const well=formula('Ej = j²h² / (8m*L²)',sub('E','j')+'<mo>=</mo>'+fraction(sup('j',2)+sup('h',2),'<mn>8</mn><msup><mi>m</mi><mo>∗</mo></msup>'+sup('L',2)))
  const gm=formula('gm = ∂ID/∂VG at fixed VD',sub('g','m')+'<mo>=</mo><msub><mrow><mo>(</mo>'+fraction('<mo>∂</mo>'+sub('I','D'),'<mo>∂</mo>'+sub('V','G'))+'<mo>)</mo></mrow>'+sub('V','D')+'</msub>')
  const rs=formula('R sheet = 1/(e ns μ)',sub('R','□')+'<mo>=</mo>'+fraction('<mn>1</mn>','<mi>e</mi>'+sub('n','s')+'<mi>μ</mi>'))
  const sum=formula('1/R sheet = e Σ ni μi',fraction('<mn>1</mn>',sub('R','□'))+'<mo>=</mo><mi>e</mi><munder><mo>∑</mo><mi>i</mi></munder>'+sub('n','i')+sub('μ','i'))
  const product=sub('n','i')+sub('μ','i')
  const hallEq=formula('nH = (Σ ni μi)² / Σ ni μi²',sub('n','H')+'<mo>=</mo>'+fraction('<msup><mrow><mo>(</mo><mo>∑</mo>'+product+'<mo>)</mo></mrow><mn>2</mn></msup>','<mo>∑</mo>'+sub('n','i')+'<msubsup><mi>μ</mi><mi>i</mi><mn>2</mn></msubsup>'))
  const ratios=[0,.2,.5,1]
  const figures=[
    [0,['電流の通り道を五つに増やすと抵抗はどう変わるか','From one conducting sheet to five'],
      modes('layers',t('測定と計算','Measurement or calculation'),[
        [t('原著の値','Reported'),bars(sheet.map(([i,v])=>[t(i+'層',i+' layer'+(i>1?'s':'')),v,i===5]),180,0,' Ω/□')],
        [t('同じ層を並列にした場合','Identical layers'),bars(sheet.map(([i])=>[t(i+'層',i+' layer'+(i>1?'s':'')),170/i,i===5]),180,1,' Ω/□')]]),
      'AlScN/GaN系、300 K。原著抄録の各構成で到達したシート抵抗と、170 Ω/□の経路が独立に並ぶ仮想例。層数は電子の通り道の数。同一試料の加工前後や試料群の平均ではない。',
      'AlScN/GaN at 300 K. Values attained for each configuration in the abstract versus identical independent 170 Ω/□ channels. Layer count refers to conducting sheets. These are neither averages nor successive modifications of a single wafer.','multi two'],
    [2,['接合のどちら側に空乏層が広がるか','Which side of a junction is depleted?'],
      modes('doping',t('不純物濃度','Doping levels'),[1e17,1e16].map((na,k)=>[
       k?t('左右対称','Equal doping'):t('p側を10倍','10× on p side'),
       columns(['V','p (nm)','n (nm)',t('全幅 (nm)','W (nm)')],[-1,0,.3].map(v=>[v,...junctionSi(v,na).slice(1).map(x=>digits(x,1))]))])),
      'Si、300 K。n側は10¹⁶ cm⁻³。p側を10¹⁷または10¹⁶ cm⁻³とした急峻接合の計算。n₀ = 10¹⁰ cm⁻³、ε = 1.0 × 10⁻¹² F/cm。丸める前の値から全幅を計算した。',
      'Abrupt Si junction at 300 K, n side 10¹⁶ cm⁻³, p side 10¹⁷ or 10¹⁶ cm⁻³. Model with n₀ = 10¹⁰ cm⁻³ and ε = 1.0 × 10⁻¹² F/cm. Totals use unrounded values.','si mit constants'],
    [3,['順方向電圧と電流の桁数','Forward bias and decades of current'],
      curve({name:t('理想ダイオード','Ideal diode'),xTitle:'V (V)',yTitle:'log₁₀ (1 + J / Jₛ)',xTicks:[0,.1,.2,.3,.4],yTicks:[0,2,4,6,8],fn:decades,marks:[0,.1,.2,.3,.4]})+
      columns(['V',0,.1,.2,.3,.4],[[t('桁','log₁₀'),...[0,.1,.2,.3,.4].map(v=>digits(decades(v),2))]]),
      '300 Kの理想式を対数表示。ゼロ電圧を表示するため規格化電流に1を足した。橙の点が表の計算値。逆方向降伏、直列抵抗、再結合によるずれは含まない。','Ideal relation at 300 K. Adding one to normalised current includes zero bias on the log scale. Markers are tabulated. Breakdown, series resistance and recombination corrections are omitted.','mit constants'],
    [5,['材料の組み合わせでつくる二つの段差','Confinement at two material boundaries'],
      bandSteps(t),
      '電子エネルギーが上向き。伝導帯下端E꜀と価電子帯上端Eᵥを描いた模式図。タイプIの配置を示し、数値、電場による曲がり、準位の位置は省略した。',
      'Electron energy increases upwards. The conduction band minimum and valence band maximum form a type-I alignment. Schematic, omitting field-induced bending, discrete levels and numerical offsets.','kroemer academy'],
    [6,['電子を閉じ込める幅と最低準位','Width and the lowest confined level'],
      curve({name:t('井戸幅とエネルギー','Energy versus width'),xTitle:'L (nm)',yTitle:'E₁ (meV)',xTicks:[5,10,15,20],yTicks:[0,60,120,180,240],fn:x=>boxLevel(x),marks:[5,10,15,20]})+
      columns(['nm',5,10,15,20],[['meV',...[5,10,15,20].map(x=>digits(boxLevel(x),1))]]),
      '電子1個の準位を計算し、面密度は指定しない。無限に高い壁とGaAsの有効質量0.067m₀を仮定。井戸の底をエネルギーのゼロとした。橙の点は表と対応。実際の障壁に束縛される準位の数や発光エネルギーを示す図ではない。',
      'Single-electron levels with no prescribed sheet density. Infinite well, effective mass 0.067m₀, energies relative to the bottom. Orange markers are tabulated. The model does not predict the number of bound levels in a finite well or the emitted photon energy.','box constants'],
    [8,['移動度と相互コンダクタンスは同じ比率で伸びるか','Do mobility and transconductance scale together?'],
      modes('gaas',t('1982年の測定','1982 measurements'),[
       [t('移動度','Mobility'),bars(mobility.map(([temp,m])=>[temp+' K',m,temp===77]),250000)],
       [t('相互コンダクタンス','Transconductance'),bars([[t('室温','Room T'),193],['77 K',409,true]],450)]]),
      'GaAs/AlGaAs界面の移動度はcm²/(V s)。ゲート長2 µmの素子の幅当たりの相互コンダクタンスはmS/mm。抄録には5 Kの後者の値はない。','Mobility at the GaAs/AlGaAs interface in cm²/(V s). Width-normalised transconductance in mS/mm for a 2 µm gate. The latter is not given at 5 K in the abstract.','gaas'],
    [9,['温度を変えると単層の二試料の順位が入れ替わる','Two single-channel samples switch places on cooling'],
      modes('hallT',t('ホール測定の温度','Hall measurement temperature'),[300,77].map((v,i)=>[v+' K',
        columns([t('試料','Sample'),'nʜ','μʜ','Ω/□'],hallSamples.map(([id,...sets])=>{
          const [density,mu,r]=sets[i]
          return [id,density.toFixed(2),mu,r]
        }))])),
      'Asterisら（2026）表I・II。左から試料、ホール面密度（10¹³ cm⁻²）、移動度（cm²/(V s)）、シート抵抗。SC8・SC9は一層、MC4は三層、MC6は五層。図1は抄録の丸め値。抄録にある多層の21、13 Ω/□は2 Kの値。','Asteris et al. (2026), Tables I and II. Sample, Hall sheet density (10¹³ cm⁻²), mobility (cm²/(V s)) and sheet resistance. SC8 and SC9 have one channel, MC4 three and MC6 five. Figure 1 uses rounded abstract values. The 21 and 13 Ω/□ for multiple channels in the abstract refer to 2 K.','multi'],
    [11,['ホール効果で二層の電子を数える','Counting two populations with one Hall measurement'],
      curve({name:t('二層での見かけの密度','Apparent density'),xTitle:'μ₂ / μ₁',yTitle:'nH / (n₁ + n₂) (%)',xTicks:[0,.2,.4,.6,.8,1],yTicks:[50,60,70,80,90,100],fn:r=>50*apparent(1,1,r),marks:ratios})+
      columns(['μ₂/μ₁',...ratios],[['%',...ratios.map(r=>digits(50*apparent(1,1,r),1))]]),
      '各層の電子面密度をn₁＝n₂とした弱磁場モデル。縦軸はホール測定で推定した面密度を実際の合計n₁＋n₂で割った値。横軸0は第二層が電流を運ばない極限。橙の点を表に示す。特定の素子の測定結果ではない。','Equal electron sheet densities n₁ = n₂ in the low-field limit. The vertical axis is the inferred Hall density divided by the true sum n₁ + n₂. Zero is the limit of a second layer carrying no current. The table shows the marked model values.','two hall']
  ]
  return chapterArticle(ctx,{sources,figures,
    question:['同じ結晶の中に接合を作るときと、異なる結晶を重ねるとき。電子の行き先はどう変わるのでしょう。','How does an electron’s path change when a junction connects different materials instead of two regions in one crystal?'],
    description:['点接触トランジスタからGaAsの量子井戸、高電子移動度トランジスタへ。2026年の窒化物の多層構造を、空乏層・移動度・シート抵抗の図と式で読みます。','From the first transistor to quantum wells and multi-channel nitride devices, compare depletion widths, mobility, Hall measurements and 2026 sheet resistance data.'],
    lead:['抵抗が同じ電線を五本、並列につなげば、全体の抵抗は一本のときの5分の1になる。半導体の中で、電子が流れる薄い層を五枚重ねたらどうだろう。2026年、Asterisらは窒化ガリウムを使った積層構造で、室温のシート抵抗を、一つの経路を持つ構造では170 Ω/□、五つの経路を持つ構造では45 Ω/□まで下げた。単純に5で割った34 Ω/□とは開きがある。その差を考えるには、層を増やすたびに電子がどこから来て、どこを流れるかを知る必要がある。','Five identical wires in parallel give one fifth of the resistance of a single wire. What about five conducting sheets inside a semiconductor? In 2026 Asteris and colleagues achieved room-temperature sheet resistances of 170 Ω/□ for a single channel and 45 Ω/□ for five in gallium nitride structures. Dividing 170 by five gives 34 Ω/□. Understanding the gap starts with two questions. Where do the electrons come from, and where do they move as each new layer is added?','multi two'],
    sections:[
      [['ゲルマニウムに立てた二本の針','Two points on germanium'],
       ['三つの端子を持つトランジスタの歴史を、最初の論文の図からたどってみよう。1948年、ジョン・バーディーンとウォルター・ブラッテンが発表した装置は、ゲルマニウムの表面に二つの小さな金属接点を並べ、裏側には面積の大きな接点を付けたものだった。二つの点の間隔は約0.005〜0.025 cm。長さにして50〜250 µmである。回路図に描かれるエミッタとコレクタは、もともとは結晶の上でこれほど近くに置かれた二つの点だった。','Start with Figure 1 of the 1948 report by John Bardeen and Walter Brattain. Two small metal contacts touched a germanium surface. A broad low-resistance contact sat at the base. The two points were about 0.005–0.025 cm apart, or 50–250 µm. The emitter and collector of a transistor circuit were once quite literally two points close together on a crystal.','bell john'],
       ['エミッタに小さな交流信号を加えると、隣のコレクタにつないだ負荷に、より大きな電力の信号を取り出せる。増えた電力を供給するのは直流電源だ。二つの接点を結び付けたのは、電子が多数派のn型ゲルマニウムにエミッタから送り込まれた正孔だった。少数派の電荷が別の電極まで届くという発見は、ウィリアム・ショックレーが理論を発展させた接合型トランジスタにも受け継がれた。三人は1956年のノーベル物理学賞を受けた。','A small alternating signal at the emitter controls a signal of greater power at the collector load. The DC supply provides the power. Holes injected into n-type germanium, where electrons predominate, couple the contacts. Minority carriers reaching another electrode are also central to William Shockley’s junction transistor theory. The three researchers shared the 1956 Nobel Prize in Physics.','bell john william prize']],
      [['電子と正孔が出会った後に残るもの','What remains after electrons meet holes'],
       ['点接触の代わりに、同じシリコン結晶の中に、正孔の多いp型と電子の多いn型の領域を作る。接合を横切って電子はn側からp側へ、正孔は逆向きに拡散する。移動できる電荷が接合付近で減った後には、結晶中の位置を動けないイオンが残る。n側では電子を渡したドナーが正に、p側では電子を受け取ったアクセプターが負に帯電する。こうして現れる内部電場が、さらに電荷が拡散するのを妨げる。','Instead of metal points, make adjacent hole-rich p and electron-rich n regions in one silicon crystal. Electrons diffuse from n to p and holes move the other way. As mobile carriers become depleted, fixed ions remain. Donors on the n side are positive after giving up electrons. Acceptors on the p side are negative. The resulting field opposes further diffusion.','mit william'],
       ['熱平衡では電場による電流と拡散による電流がつり合う。このとき接合の内側に生じる電位差が内蔵電位Vᵦᵢである。両側の不純物が十分にイオン化し、電子も正孔もボルツマン統計に従うとする。アクセプターとドナーの濃度をNᴀ、Nᴅ、純粋なシリコン中の真性キャリア濃度をn₀と書けば、下式が得られる。kはボルツマン定数、Tは絶対温度、eは電気素量だ。図2の非対称な例では約0.774 Vになる。','In equilibrium drift and diffusion currents balance. The resulting internal potential difference is the built-in potential. With ionised impurities and nondegenerate carriers, it depends on the acceptor and donor concentrations, the intrinsic carrier concentration n₀ and the thermal voltage kT/e. Here k is Boltzmann’s constant, T the absolute temperature and e the elementary charge. Figure 2 gives about 0.774 V for the asymmetric case.','mit si constants',built]],
      [['約0.77 Vあるのに、電源にならない理由','Why the junction is not a 0.77 V battery'],
       ['内蔵電位は接合内部の静電ポテンシャルの差である。温度を一定に保ち、光も当てずに平衡にした素子では、端子を含む系全体で電子の電気化学ポテンシャルがそろう。両端に電圧計をつないでも、内蔵電位をそのまま読み出せない。外からp側を正にして電圧Vを加えると、接合の障壁に対応する電位差はVᵦᵢ−Vに減る。自由に動く電荷がほとんどない空乏層の幅Wは、誘電率をεとして、ポアソン方程式を両側で積分すると求められる。','Built-in voltage is an internal electrostatic difference. In a dark device at uniform temperature in equilibrium, electron electrochemical potential is uniform through the contacts. A voltmeter cannot extract that internal voltage. A forward bias V, positive on the p side, lowers the junction barrier. Integrating Poisson’s equation across the depleted regions with permittivity ε gives the total width W.','mit william',width],
       ['図2の最初の条件で電圧がゼロのとき、全幅は約326 nmになる。p側が約30 nm、n側が約296 nmと偏るのは、両側の固定電荷の総量が等しくなるには、濃度の低い側ほど広い範囲を空乏化する必要があるためだ。順方向に電圧を加えると障壁が下がり、反対側へ入る少数キャリアの濃度が指数関数的に増す。注入量が小さく空乏層内の再結合を無視できる理想ダイオードでは、電流密度Jと飽和電流密度Jₛの間に次の関係が成り立つ。','At zero bias the first example is about 326 nm wide, roughly 30 nm on the p side and 296 nm on the n side. The lightly doped side needs more width to supply equal fixed charge. Lowering the barrier increases the injected minority carrier concentration exponentially. Low injection and negligible recombination inside the depletion region lead to the ideal diode law, with current density J and saturation current density Jₛ.','mit si',diode]],
      [['接合を二つ、どれほど近づければよいか','How close must two junctions be?'],
       ['図3の傾きから、300 Kで順方向電圧を約60 mV増やすと、電流がほぼ一桁増えることが読める。これはJがJₛより十分大きい範囲の話だ。この急な変化を入力側に使い、反対側で電流を取り出すのが接合型トランジスタである。例えばn型、p型、n型と重ねた構造では、エミッタから中央のp型領域に電子を送り込む。この中央部分をベースと呼ぶ。','The slope in Figure 3 corresponds to roughly a tenfold increase for each extra 60 mV at 300 K, where J greatly exceeds Jₛ. A junction transistor uses this steep response at its input. In an n–p–n structure the emitter injects electrons into a central p region, the base.','mit william'],
       ['もしベースが厚く、電子が途中で正孔と再結合してしまえば、反対側まで届く電流は小さい。再結合するまでの平均時間をτ、拡散係数をDとしたとき、電子の濃度の偏りが空間的に減衰する長さの目安が拡散長Lᴅである。中性なベースの幅をこれより十分に短くすれば、多くの電子は逆方向に電圧をかけたコレクタ接合の電場に引き取られる。単に二個のダイオードを導線で結んでも、少数キャリアが拡散して渡る共通のベースはできない。','A thick base loses injected electrons to recombination before they reach the collector. The diffusion length describes decay of excess carrier density, with diffusion coefficient D and lifetime τ. A neutral base much thinner than that length delivers many electrons to the field of the reverse-biased collector junction. Wiring two separate diodes together supplies no common base through which minority carriers can diffuse.','john william diffuse',formula('LD = √(Dτ)',sub('L','D')+'<mo>=</mo><msqrt><mi>D</mi><mi>τ</mi></msqrt>')]],
      [['不純物の量から、結晶の種類へ','Changing the crystal itself'],
       ['ここまでは同じ材料の中で不純物の量を変えた。今度は、ヒ素とガリウムからなるGaAsの上に、ガリウムの一部をアルミニウムで置き換えたAlGaAsを成長させる。電子が広がって動ける状態の下端を伝導帯下端、電子が詰まった価電子帯の上端との差をバンドギャップという。二つの材料では、ギャップの大きさと、それぞれの端のエネルギーが異なる。異種の半導体を接合して作るヘテロ構造では、その差が電子の行き先を選ぶ。','Until now the host material stayed the same. Grow AlGaAs, in which aluminium replaces some gallium, on gallium arsenide. The bottom of the conduction band and the top of the valence band delimit the band gap. Both the gap and the positions of its edges differ between materials. Their offsets redirect carriers in a semiconductor heterostructure.','academy kroemer'],
       ['図4で注意したいのは縦軸の向きだ。上に行くほど電子のエネルギーは高い。中央のGaAsは伝導帯の底が低く、電子がたまりやすい。一方、電子が抜けた状態である正孔も、価電子帯の上端が高い中央に集まりやすい。こうして同じ領域に電子と正孔を集められる。第1章で見た青色LEDで、InGaNを両側から別の半導体で挟んだのも、電荷が出会って光を出す領域を作るためだった。','The vertical axis in Figure 4 is energy for electrons. The low conduction edge of the central GaAs favours electrons. Holes, which represent missing electrons, favour the high valence edge in that same region. The blue LED in Chapter 1 also used different semiconductors around InGaN to bring both populations into its light-emitting layer.','kroemer academy led']],
      [['厚さ10 nmの層では電子の波が効く','An electron wave in a 10 nm layer'],
       ['中央の層を薄くしていくと、電子の波としての性質が表れる。壁が無限に高い幅Lの井戸では、両端で波動関数がゼロになる。半波長がちょうど整数個入るような定在波だけが許されるため、厚さ方向の運動エネルギーは飛び飛びになる。井戸の底から測る第j準位のエネルギーEⱼは、プランク定数hと、結晶中での加速のしやすさを表す有効質量m*を使って次のように書ける。','At small thicknesses the wave nature of electrons matters. In an infinitely deep well of width L, the wavefunction vanishes at both walls. An integer number of half wavelengths must fit into L. The allowed energies for motion across the film are discrete. The jth energy above the bottom depends on Planck’s constant h and the electron effective mass m*, which characterises acceleration in the crystal.','box constants',well],
       ['GaAsの電子の有効質量を真空中の電子質量の0.067倍とすると、幅10 nmで最低準位は約56 meV。幅を半分にすると、エネルギーは4倍になる。室温の熱エネルギーkTは約26 meVだから、数nmの違いを無視できないことが分かる。実際の障壁は有限で、電子の波は隣の層にも染み出す。障壁が低ければ、無限井戸で求めた高い準位が束縛状態としては存在しないこともある。この点が次の記事のトンネル効果につながる。','For GaAs, taking m* as 0.067 times the free electron mass gives a lowest level near 56 meV at 10 nm. Halving the width quadruples the energy. Compare this with thermal energy kT near 26 meV at room temperature. Real barriers are finite. Waves extend into adjacent material and higher levels of the infinite well may have no bound counterpart. That penetration leads to tunnelling in the next article.','box constants kroemer']],
      [['同じ場所に集めたいとき、離したいとき','When to bring charges together and when to separate them'],
       ['二重ヘテロ構造はレーザーの動作条件も変えた。電子と正孔が薄い活性層から逃げにくくなる上、材料間の屈折率の差を利用すれば光もその付近に導ける。誘導放出に必要な電荷を、光が強い領域に集中させられる。1970年には室温での連続発振が実現した。2000年の物理学賞でジョレス・アルフョーロフとハーバート・クレーマーが評価されたのは、このような高速電子素子や光素子に使う半導体ヘテロ構造の開発である。同年のジャック・キルビーの授賞理由は、集積回路の発明への貢献だった。','Double heterostructures also transformed lasers. Confinement keeps electrons and holes in a thin active region. Refractive index contrast can guide light through that region, improving overlap for stimulated emission. Continuous operation at room temperature followed in 1970. Zhores Alferov and Herbert Kroemer shared half of the 2000 physics prize for semiconductor heterostructures in high-speed electronics and optoelectronics. The other half recognised Jack Kilby’s contribution to the integrated circuit.','academy kroemer'],
       ['ところが、電流を流れやすくするには、むしろ電子とその供給源を離す方がよい。1978年、DingleらはGaAsとAlGaAsを交互に積んだ試料で、不純物を加える場所を選んだ。伝導帯の高い側に入れたドナーから電子が低い側に移ると、電子を失った正のイオンは元の層に取り残される。電流が流れる場所から散乱の原因を遠ざけられる。これを変調ドーピングという。','To improve conduction it can help to separate electrons from their source. In 1978 Dingle and colleagues doped selected layers of GaAs/AlGaAs superlattices. Electrons moved from donors on the higher conduction-band side into the lower one. Positively charged donors stayed behind, separating mobile carriers from scattering centres. This approach is called modulation doping.','dope kroemer']],
      [['電子の動きやすさと、素子の応答を測り分ける','Separating mobility from transistor response'],
       ['界面に集まった電子は、厚さ方向には狭い領域に閉じ込められ、面に沿っては動ける。厚さ方向の限られた数の準位を使って運動する、この電子の集まりを二次元電子ガスと呼ぶ。1980年、三村高志らは上からゲート電圧をかけて、その電流を制御する高電子移動度トランジスタ（HEMT）を報告した。ゲート電圧Vɢをわずかに変えたとき、ドレイン電流Iᴅがどれだけ変わるかを、ドレイン電圧Vᴅを固定して測る。これが相互コンダクタンスgₘである。','Electrons confined to a narrow region across an interface can move in the plane, forming a two-dimensional electron gas with a small number of occupied transverse states. In 1980 Takashi Mimura and colleagues reported a high electron mobility transistor (HEMT) controlled by a gate. Transconductance measures the small change of drain current per change in gate voltage at fixed drain voltage.','hemt gaas kroemer',gm],
       ['冷水佐壽と三村高志が1982年に発表した論文では、GaAs系の電子移動度は300 Kで8,030、77 Kで117,000 cm²/(V s)だった。移動度は弱い電場に対する平均の移動速度の比で、冷やすと約14.6倍になった。一方、ゲート長2 µmの素子で、幅当たりの相互コンダクタンスは室温の193から77 Kの409 mS/mmへ、約2.1倍である。ゲートで増減できる電子の数も電流を左右する。結晶中での動きやすさの改善が、素子の応答にその倍率で現れるとは限らない。','Hiyamizu and Mimura reported mobilities of 8,030 at 300 K and 117,000 cm²/(V s) at 77 K in 1982. Mobility, drift speed per weak applied field, improved by a factor of 14.6. For a 2 µm gate the transconductance per width went from 193 mS/mm at room temperature to 409 at 77 K, a factor of 2.1. The gate’s control of carrier population also matters. A mobility improvement need not translate proportionally to a device response.','gaas hall']],
      [['Ωの右に小さな四角が付く理由','What the square after the ohm means'],
       ['冒頭のシート抵抗に戻ろう。均一な膜の両端に辺いっぱいの電極を置く。長さが2倍なら電流がたどる距離は2倍だが、幅も2倍なら横に並ぶ経路も2倍になる。正方形であれば、一辺の長さによらず抵抗は同じだ。この量をシート抵抗R□といい、単位のΩに「正方形当たり」の印を付ける。電子だけが流れる一層で、単位面積当たりの電子数をnₛ、移動度をμとすれば、低電場で次式が成り立つ。例えば一辺100 µmの正方形で170 Ωなら、同じ膜を幅100 µm、長さ500 µmの帯に切り出した場合、正方形五つ分が直列に並び、抵抗は850 Ωになる。ここでは電極自身や接触部の抵抗を除いている。','Return to sheet resistance. Put contacts across two opposite edges of a uniform film. Doubling the length doubles the distance travelled, while doubling the width doubles the number of parallel paths. Any square has the same resistance in this ideal geometry. The notation Ω/□ means ohms per square. A single electron sheet of density nₛ and mobility μ obeys the following low-field relation. If a 100 µm square measures 170 Ω, a strip of the same film 100 µm wide and 500 µm long contains five squares in series and gives 850 Ω, excluding electrodes and contacts.','hall two',rs],
       ['窒化物では電子を集める方法がもう一つある。結晶の分極が界面の両側で異なると、分極の面直成分の差に応じて界面に束縛電荷が現れる。適切な結晶の向きと層の組み合わせを選ぶと、正の束縛電荷を補うように電子が集まる。Asterisらはアルミニウム、スカンジウム、窒素からなるAlScNとGaNの間に、ごく薄いGaNやAlNを挟んだ。図7で、AlNを2 nmから3 nmに厚くした二つの単層試料、SC8とSC9を比べてみよう。300 Kでは移動度が1,370から951 cm²/(V s)に下がる。それでもシート抵抗は181から169 Ω/□へ下がった。電子の面密度が約1.54倍に増え、移動度の低下を補ったためだ。77 Kに切り替えると、今度は移動度が4,160 cm²/(V s)に達したSC8の方が低抵抗になる。','Nitride crystals provide another route. A discontinuity in normal polarisation creates bound interfacial charge. For suitable orientation and layer sequence, electrons accumulate to compensate positive bound charge. Asteris and colleagues inserted thin GaN and AlN interlayers between AlScN and GaN. Compare the single-channel samples SC8 and SC9 in Figure 7, with 2 and 3 nm of AlN. At 300 K mobility falls from 1,370 to 951 cm²/(V s). Yet sheet resistance falls from 181 to 169 Ω/□ because sheet density rises by a factor of 1.54, more than compensating for the loss of mobility. Switch to 77 K and SC8, with mobility now at 4,160 cm²/(V s), has the lower resistance.','multi ir']],
      [['三層と五層でシート抵抗を比べる','Testing the parallel-channel explanation'],
       ['面内に同じ電場がかかり、各層が独立に電流を運べば、加算されるのは抵抗の逆数であるコンダクタンスだ。i番目の層で、単位面積当たりの電子数をnᵢ、移動度をμᵢとする。nᵢの単位はcm⁻²、シリコンの真性キャリア濃度n₀はcm⁻³だ。図1で比較した室温の値から計算すると、五層のコンダクタンスは単層の約3.8倍になる。各層の寄与がどれも等しいという仮定は、式のどこにも入っていない。','Independent channels in the same in-plane field add their conductances. In layer i, nᵢ is the electron sheet density (cm⁻²) and μᵢ the mobility. The intrinsic density n₀ in silicon is a volume density (cm⁻³). At room temperature the five-channel value in Figure 1 corresponds to about 3.8 times the single-channel conductance. The sum does not require equal contributions.','multi two',sum],
       ['単層で最も低い値を示した構造を、同じ状態のまま五枚積めるとは限らない。上の層の電荷は下の層の電位にも効く。電子を供給する条件が変われば、層ごとにたまる数も変わり得る。原著の図8には三層で約80 Ω/□となる別の試料もある。層数が同じでも、障壁の組成や厚さ、中間層の作り方までそろったわけではない。冒頭の11 Ω/□の差を、層を増やしたことで失われた抵抗の改善分と断定することはできない。','The best single channel cannot simply be copied five times without changing the electrostatics. Charges in one layer influence the potential in others. The paper’s Figure 8 also discusses three-channel samples near 80 Ω/□. Equal channel count does not fix barrier composition, thickness or interlayer design. The 11 Ω/□ gap in the opening comparison cannot be assigned uniquely to a penalty of stacking.','multi']],
      [['ホール測定に見えにくい電子','Carriers that a Hall measurement can miss'],
       ['抵抗だけでは数と動きやすさが分からないので、膜に垂直な磁場をかけ、電流と直交する方向の電圧を測る。ホール効果である。ところが多層膜の値を一層分の式に入れると、今度は別の問題が起きる。Dillらが2025年に検討した二種類のキャリアの輸送式を、同じ符号の電子だけが流れる場合に適用しよう。各層で移動度と磁束密度の積が十分小さいとき、見かけのホール密度nʜには移動度の二乗が効く。','To separate density and mobility, apply a perpendicular field and measure voltage transverse to current. A single-channel interpretation of this Hall measurement poses problems for multiple sheets. Apply the transport tensor studied by Dill and colleagues in 2025 to electrons of the same sign. At low field, when each mobility times flux density is much less than unity in SI units, squared mobilities enter the apparent Hall density.','two hall',hallEq],
       ['例えば、二層に電子が同数ずつあり、第二層の移動度が第一層の5分の1なら、見かけの密度は合計の約69%にとどまる。動きの遅い電子ほどホール電圧に反映されにくいからだ。図8で移動度が等しい右端まで行くと、初めて合計に一致する。多層膜で新しい経路が開いたことを確かめるには、低磁場の一点に加え、磁場を広く振って縦と横の抵抗を測り、同じ密度と移動度の組で両方を説明できるかを調べたい。','For equal densities and a fivefold mobility difference the inferred density is only about 69% of the total. Slow electrons carry less weight. At equal mobility in Figure 8 the true sum is recovered. To test for additional channels one could sweep a wider field range and check whether one set of densities and mobilities describes both longitudinal and transverse resistance.','two']],
      [['表面が平らでも、界面で散乱するのか','Can a smooth-looking film still scatter electrons?'],
       ['2026年、Kubotaらは、スカンジウム組成17%、障壁の厚さ4 nmのScAlN/GaN試料を2〜400 Kで調べた。電子の面密度はほぼ変わらず、移動度は冷やすと上昇した後で頭打ちになった。原子間力顕微鏡で見た表面は平らで、断面の電子顕微鏡像では材料の境界が明瞭だった。それでも散乱モデルとの比較から、温度にあまり依存しない界面の凹凸による散乱が主要な候補になった。表面の像と、埋まった界面を広がって動く電子とは、同じものを測っているわけではない。','In 2026 Kubota and colleagues measured a ScAlN/GaN sample with 17% scandium and a 4 nm barrier from 2 to 400 K. Sheet density barely changed. Mobility rose on cooling and saturated. Despite a smooth surface in atomic force microscopy and an abrupt interface in cross-sectional electron microscopy, modelling favoured scattering by interface roughness. A surface image and electrons moving along a buried boundary probe different aspects of a film.','ir'],
       ['この解釈を試すなら、電子の面密度をそろえた上で、界面から電子が集まる位置までの距離を変えてみたい。低温の移動度に差が残るかを測り、断面像から得た凹凸の高さや横方向の広がりと比べる。他の散乱でも頭打ちは起こり得るからだ。ところで、GaAsとAlGaAsの界面で電子を二次元に閉じ込める技術は、抵抗の基準を作る計測にも使われている。次の記事では、その抵抗に超伝導接合の電圧を組み合わせ、電流の大きさを周波数から決める実験を紹介する。','A test would vary the distance of the electron distribution from the interface at matched sheet density. Compare low-temperature mobility with both the height and lateral extent of roughness, since other mechanisms can also produce saturation. GaAs/AlGaAs confinement has another use, a quantum resistance standard. The next article pairs it with a voltage from superconducting junctions to determine current from frequency.','ir multi standard']]
    ],
    see:[['blue-led','青色LEDで発光層を挟む理由','Confinement in a blue LED'],['chip-scaling','トランジスタの微細化','Transistor scaling'],['https://notes.bussei.jp/exp/power-electronics-semicon','Notes · パワー半導体の物理','Notes · Power semiconductors (Japanese)'],['https://ai.bussei.jp/transport','Data &amp; AI · 磁気抵抗とホール効果','Data &amp; AI · Hall effect (Japanese)'],['https://review.bussei.jp/topic/2603/2026-03_oxide-heterostructure-charge-transfer','Review · 酸化物ヘテロ界面の電荷移動','Review · Oxide interfaces (Japanese)']]
  })
}
