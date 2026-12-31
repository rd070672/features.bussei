import {chapterArticle,curve} from './nobel-article.mjs'
import {bars,columns,modes,formula,fraction,sub,digits} from './chapter-figures.mjs'

export const F=96485.33212
const R=8.314462618, mass=6.94+58.933+2*15.999
export const lcoCharge=dx=>F*dx/(3.6*mass)
export const thermal=(kelvin=298.15)=>R*kelvin/F
export const mix=(x,w)=>x*Math.log(x)+(1-x)*Math.log(1-x)+w*x*(1-x)
export const slope=(x,w)=>Math.log(x/(1-x))+w*(1-2*x)
// Symmetry fixes the common tangent. Find the left minimum for Ω/(RT) > 2.
export function boundary(w){
  if(w<=2)return .5
  let low=0,high=.5
  for(let i=0;i<60;i++){
    const mid=(low+high)/2
    if(slope(mid,w)>0)high=mid
    else low=mid
  }
  return (low+high)/2
}
export function relativeMV(x,w){
  const a=boundary(w)
  return x>=a && x<=1-a ? 0 : -1000*thermal()*slope(x,w)
}
export const socPoints=(millivolts,mvPerPoint)=>millivolts/mvPerPoint

export function cellVoltage(ctx){
  const {t,en}=ctx
  const sources={
    prize:['Nobel Prize in Chemistry 2019 · Goodenough, Whittingham &amp; Yoshino','https://www.nobelprize.org/prizes/chemistry/2019/summary/'],
    report:['Royal Swedish Academy of Sciences (2019) · Lithium-ion batteries, pp. 5–10','https://www.nobelprize.org/uploads/2019/10/advanced-chemistryprize2019-2.pdf'],
    history:['Royal Swedish Academy of Sciences (2019) · The development of lithium-ion batteries, pp. 3–5','https://www.nobelprize.org/uploads/2019/10/popular-chemistryprize2019.pdf'],
    ti:['Whittingham · Science 192, 1126 (1976), abstract','https://doi.org/10.1126/science.192.4244.1126'],
    co:['Mizushima, Jones, Wiseman &amp; Goodenough · Mater. Res. Bull. 15, 783 (1980), voltage vs composition','https://doi.org/10.1016/0025-5408(80)90012-4'],
    carbon:['Yoshino, Sanechika &amp; Nakajima · US4668595A (1987), description and claims','https://patents.google.com/patent/US4668595A/en'],
    graphite:['Zhao et al. · Regulating the Performance of Lithium-Ion Battery (2020) · Fig. 3A','https://pmc.ncbi.nlm.nih.gov/articles/PMC7500179/'],
    thermo:['OpenStax · Chemistry 2e, 17.4, potential and free energy','https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium'],
    mit:['M. Z. Bazant · MIT 10.626 (2014), Lecture 13, LiFePO₄ and phase separation','https://ocw.mit.edu/courses/10-626-electrochemical-energy-systems-spring-2014/e87e16b891cb649be6032e375c30e322_MIT10_626S14_Lec13_Lithi.pdf'],
    reg:['Zelič et al. · Regular solution theory applied to LiFePO₄ (2019) · chemical potential','https://pmc.ncbi.nlm.nih.gov/articles/PMC6375981/'],
    constants:['NIST SP 959 · CODATA (2024), R and F','https://physics.nist.gov/cuu/pdf/wallet_2022.pdf'],
    atoms:['CIAAW · Standard atomic weights, Li, Co and O','https://www.ciaaw.org/atomic_weights4.htm'],
    capacity:['Julien et al. · Sputtered LiCoO₂ Cathode Materials (2019) · theoretical and reversible capacity','https://pmc.ncbi.nlm.nih.gov/articles/PMC6747562/'],
    coat:['Chen et al. · Dual-Component Coating · ACS Appl. Mater. Interfaces (2026), abstract, 4.6 V cycling','https://doi.org/10.1021/acsami.6c16435'],
    high:['Lin et al. · High-Capacity LiCoO₂ Cathodes Beyond 220 mAh g⁻¹ (2026) · abstract and outlook','https://pmc.ncbi.nlm.nih.gov/articles/PMC13378681/'],
    ref:['Yi et al. · LiFePO₄/graphite cells with built-in Li₄Ti₅O₁₂ reference electrodes (2018) · method and limitations','https://pmc.ncbi.nlm.nih.gov/articles/PMC9080700/'],
    lfp:['Rehm et al. · J. Power Sources 633, 236290 (2025), Fig. 1 and Appendix A','https://doi.org/10.1016/j.jpowsour.2025.236290'],
    hyst:['Koch et al. · Experimental performance comparison of four hysteresis models · J. Electrochem. Soc. (2026)','https://doi.org/10.1149/1945-7111/ae94f2'],
    avalanche:['Han et al. · Avalanche-like intercalation and intraparticle correlations in graphite · Nature 656, 364 (2026), abstract','https://doi.org/10.1038/s41586-026-10862-4']
  }
  const potential=formula('E = −ΔrG / (n F)','<mi>E</mi><mo>=</mo><mo>−</mo>'+fraction(sub('Δ','r')+'<mi>G</mi>','<mi>n</mi><mi>F</mi>'))
  const mu=formula('E = (μ Li,− − μ Li,+) / F','<mi>E</mi><mo>=</mo>'+fraction(sub('μ','Li,−')+'<mo>−</mo>'+sub('μ','Li,+'),'<mi>F</mi>'))
  const spec=formula('q = Δx F / (3.6 M)','<mi>q</mi><mo>=</mo>'+fraction('<mi>Δ</mi><mi>x</mi><mi>F</mi>','<mn>3.6</mn><mi>M</mi>'))
  const integral=formula('W = ∫ V(Q) dQ','<mi>W</mi><mo>=</mo><mo>∫</mo><mi>V</mi><mo>(</mo><mi>Q</mi><mo>)</mo><mi mathvariant="normal">d</mi><mi>Q</mi>')
  const ideal=formula('U = U⁰ + (RT/F) ln[(1−x)/x]','<mi>U</mi><mo>=</mo><msup><mi>U</mi><mn>0</mn></msup><mo>+</mo>'+fraction('<mi>R</mi><mi>T</mi>','<mi>F</mi>')+'<mi>ln</mi>'+fraction('<mn>1</mn><mo>−</mo><mi>x</mi>','<mi>x</mi>'))
  const reg=formula('μ − μ⁰ = RT ln[x/(1−x)] + Ω(1−2x)','<mi>μ</mi><mo>−</mo><msup><mi>μ</mi><mn>0</mn></msup><mo>=</mo><mi>R</mi><mi>T</mi><mi>ln</mi>'+fraction('<mi>x</mi>','<mn>1</mn><mo>−</mo><mi>x</mi>')+'<mspace linebreak="goodbreak"/><mo>+</mo><mi>Ω</mi><mo>(</mo><mn>1</mn><mo>−</mo><mn>2</mn><mi>x</mi><mo>)</mo>')
  const lever=formula('fβ = (x − xα) / (xβ − xα)',sub('f','β')+'<mo>=</mo>'+fraction('<mi>x</mi><mo>−</mo>'+sub('x','α'),sub('x','β')+'<mo>−</mo>'+sub('x','α')))
  const inverse=formula('|δz| ≈ |δV| / |dE/dz|','<mo>|</mo><mi>δ</mi><mi>z</mi><mo>|</mo><mo>≈</mo>'+fraction('<mo>|</mo><mi>δ</mi><mi>V</mi><mo>|</mo>','<mo>|</mo><mi>d</mi><mi>E</mi><mo>/</mo><mi>d</mi><mi>z</mi><mo>|</mo>'))
  const states=[.1,.5,.9]
  const equilibriumCurve=w=>{
    const name=t('電極電位の変化','Electrode potential shift')
    return curve({name,xTitle:t('Li占有率 x','Li site fraction x'),yTitle:'U − U⁰ (mV)',xTicks:[.02,.25,.5,.75,.98],yTicks:[-100,-50,0,50,100],fn:x=>relativeMV(x,w),marks:states})+
      columns(['x',...states],[['mV',...states.map(x=>digits(relativeMV(x,w),1))]])
  }
  const fig1=(un)=>bars([['LiCoO₂',4-un,true],['LiFePO₄',3.45-un,false]],4.2,2,' V')
  const figures=[
    [0,['4 Vの正極を使えば、電池も4 Vになるか','Does a 4 V positive electrode give a 4 V cell?'],
      modes('negative',t('負極の仮定','Assumed negative electrode'),[[t('金属Li','Li metal'),fig1(0)],[t('黒鉛','Graphite'),fig1(.1)]]),
      '計算例。Li⁺/Li基準で正極を4.00、3.45 Vに固定し、負極を0.00、0.10 Vと仮定。文献の代表値を丸めて使った。特定製品の公称電圧や充電上限を表す値ではない。',
      'Illustration using rounded representative values vs Li⁺/Li. Positive electrodes are fixed at 4.00 or 3.45 V and negatives at 0.00 or 0.10 V. These are neither ratings nor charge limits.','history mit graphite'],
    [2,['同じリチウムを、どの材料に入れるか','Where is the lithium stored?'],
      columns([t('研究','Work'),t('正極','Positive'),t('負極','Negative')],[['1976','TiS₂','Li'],['1980','LiₓCoO₂','Li'],['1985','LiₓCoO₂',t('石油コークス','Coke')]]),
      '原著の材料と選考資料にある試作例。最初の2行は金属Liを相手にした研究。1985年は試作の年。負極の炭素は現在の黒鉛と区別した。','Electrode pairs in the research reports and the 1985 prototype. The carbon in the last row was petroleum coke, distinct from modern graphite.','ti co report history'],
    [5,['LiCoO₂のどれだけのLiを動かすか','How much of the lithium moves?'],
      bars([.5,.8,1].map(dx=>['Δx = '+dx,lcoCharge(dx),dx===.5]),280,1,' mAh/g'),
      '活物質の初期質量当たりの理論計算。モル質量97.871 g/mol。Δx = 1は全量を動かせるとした上限。電極やセルの実測容量ではない。','Calculated per initial mass of LiCoO₂ using 97.871 g/mol. Δx = 1 assumes complete extraction. No electrode or cell capacity was measured here.','capacity atoms constants'],
    [6,['4.6 Vまで充電した正極の初回と100サイクル後','First discharge and retention after 100 cycles at a 4.6 V cutoff'],
      modes('coated',t('測定量','Quantity'),[
        [t('初回放電容量','First discharge'),bars([[t('無改質','Original'),179],[t('改質','Modified'),205,true]],220,0,' mAh/g')],
        [t('容量維持率','Retention'),bars([[t('無改質','Original'),63.5],[t('改質','Modified'),81.9,true]],100,1,'%')]]),
      '2026年の原著抄録。無改質のLiCoO₂とAl添加・LiF/ZrO₂被覆試料の比較。初回放電容量は0.5 C。ばらつきと試料数は抄録に記載がない。','Reported results for unmodified and Al-doped, LiF/ZrO₂-coated LiCoO₂. Initial discharge at 0.5 C. Sample counts and scatter are not given in the abstract.','coat'],
    [7,['占有率を変えても電位が動かない区間','How a voltage plateau appears'],
      modes('mixing',t('混合のモデル','Mixing model'),[[t('理想溶液','Ideal'),equilibriumCurve(0)],[t('二相共存あり','With coexistence'),equilibriumCurve(3)]]),
      '25 °C、横軸は一方の電極の占有率。理想溶液と正則溶液（Ω = 3RT）の平衡計算。橙の3点が下表の値。U⁰を基準に取り、中央の平坦部は共通接線から求めた。材料への当てはめはしていない。','Equilibrium at 25 °C for one electrode. Ideal and regular (Ω = 3RT) solutions, relative to U⁰. Orange points are tabulated. The plateau follows from a common tangent. Neither model is fitted to a material.','mit reg constants'],
    [8,['電位が一定の間に変わるもの','What changes while the potential stays fixed?'],
      bars(states.map(x=>['x = '+x,100*(x-boundary(3))/(1-2*boundary(3)),x===.5]),100,1,'%'),
      '図5の二相域でLiに富む相が占める割合。サイト数を基準にしたてこの法則の計算で、顕微鏡像の面積率ではない。','Fraction of sites in the Li-rich phase, from the lever rule for Figure 5. This is a site fraction, distinct from area in a micrograph.','mit reg'],
    [10,['同じセルを、二通りの方法で測る','Two voltage protocols for the same cell type'],
      columns([t('25 °Cでの測定','Test at 25 °C'),t('充電と放電の電圧差','Charge–discharge gap')],[[t('0.05 Cで通電中','At 0.05 C'),t('比較の基準','Reference')],[t('各方向40段階で休止','40 rests each way'),t('半分未満','Less than half')]]),
      'Rehmら（2025）の市販LFPセル（LIB_HE）。本文の「50%超の減少」を比較表示。個々の残量で一律に半減するという意味ではない。','Commercial LFP cell LIB_HE in Rehm et al. (2025). Their reported decrease exceeds 50%. This summary does not assert the same reduction at every state of charge.','lfp'],
    [11,['電圧のずれが2 mVのとき、残量はどれだけずれるか','How a 2 mV offset affects a charge estimate'],
      bars([2,.5,.2].map(s=>[s+' mV/pt',socPoints(2,s),s===.2]),10,0,' pt'),
      '局所的な傾きを仮定した計算。ptは残量表示の1パーセントポイント。曲線を直線とみなせる区間だけで有効。','Illustrative local slopes in mV per percentage point of charge. The approximation needs a locally linear curve.','lfp hyst']
  ]
  return chapterArticle(ctx,{sources,figures,
    question:['正極の電位を測った論文から、電池の残量表示まで。黒鉛の層間で起きる変化を追います。','How does the potential of a single electrode relate to the charge indicator on a device?'],
    description:['リチウムイオン電池の電圧を自由エネルギーと電極の組成から解説。コバルト酸リチウムの原著、LFPの電圧測定、2026年の黒鉛の観察をたどります。','Connect lithium-ion cell voltage to free energy and composition through the original cobalt oxide study, measurements on LFP cells and 2026 microscopy of graphite.'],
    lead:['リチウムイオン電池の残量が半分になっても、電圧は半分にならない。リン酸鉄リチウムを正極に使う電池では、電気をかなり取り出した後も、電圧計の数字がほとんど動かない区間がある。一方で、電流を止めてしばらく置くだけで、電気を足していないのに電圧が戻ることもある。電圧計はいったい何を測っているのだろう。出発点は、1980年にコバルト酸リチウムを調べた論文の金属リチウムを基準にした測定にある。','Half the charge remaining does not mean half the voltage. A lithium iron phosphate cell can supply a substantial amount of charge with hardly any movement on a voltmeter. Stop the current and voltage can recover without putting charge back in. What is the meter picking up? Start with the reference electrode in a 1980 study of lithium cobalt oxide.','lfp co hyst'],
    sections:[
      [['電圧計のもう一方の端子','The other lead of the voltmeter'],
       ['コバルト酸リチウム（LiCoO₂）は「4 V級の正極」と呼ばれる。だが、この粉末の両端にテスターを当てても4 Vは測れない。水島公一らが論文で報告したのは、リチウムを一部引き抜いた酸化物と金属リチウムとを、電解液を介して組み合わせたときの開回路電圧である。開回路とは、外に電流をほとんど取り出さない状態を指す。金属リチウムの側を電位のゼロと約束したので、二つの端子の差を正極の電位として読めた。','Lithium cobalt oxide, LiCoO₂, is a “4 V cathode”. Touching the ends of a pile of this powder with meter probes will not give 4 V. Koichi Mizushima and colleagues paired partially delithiated oxide with lithium metal through an electrolyte. They measured open-circuit voltage, drawing virtually no external current. Choosing the lithium metal electrode as zero allowed the difference between the two terminals to be reported as a positive electrode potential.','co history'],
       ['図1で負極を黒鉛に替えてみよう。リチウムを十分に受け入れた黒鉛の電位を同じ基準で約0.10 Vとすれば、正極が4.00 Vの瞬間に測る差は3.90 Vになる。正極をリン酸鉄リチウム（LiFePO₄、略称LFP）に替えれば、今度は約3.45 Vの平坦部が計算の出発点だ。どちらの場合も黒鉛の電位は組成とともに動く。正極の電位だけを調べて、電池の端子電圧がいつもいくらかを答えることはできない。','Switch to graphite in Figure 1. If a substantially lithiated graphite electrode sits near 0.10 V on the same scale, the cell gives 3.90 V at an instant when the positive electrode is at 4.00 V. With lithium iron phosphate (LiFePO₄, LFP), the starting point is a plateau near 3.45 V. Graphite potential itself varies with composition, so one electrode cannot determine the entire cell curve.','graphite mit ref']],
      [['層のすき間を使うという発見','Making use of the gaps between layers'],
       ['2019年のノーベル化学賞に至る研究の出発点に、スタンリー・ウィッティンガムが1976年に報告した二硫化チタン（TiS₂）がある。放電すると金属リチウムから電子が外部回路へ、リチウムイオンが電解液へ出ていく。電子は負荷を通ってTiS₂側に届き、イオンは硫黄の面と面の間に入る。母体となる層を大きく組み替えずに出入りできる。この挿入反応をインターカレーションと呼ぶ。室温で反応を速く往復させられることが重要だった。','A starting point for the 2019 Nobel Prize in Chemistry was Stanley Whittingham’s 1976 work on titanium disulfide. During discharge, lithium metal supplies electrons to the external circuit and lithium ions to the electrolyte. Electrons reach TiS₂ through the load. Ions enter gaps between sulfur planes. This insertion, called intercalation, retains the layered framework and could be reversed rapidly at room temperature.','ti report prize'],
       ['TiS₂と金属リチウムの組み合わせは2 Vを超えた。ジョン・グッドイナフらは、硫化物から酸化物に移れば、リチウムを受け取るときのエネルギーの変化を大きくできると考えた。水島らは初めからLiを含むLiCoO₂を合成し、先に充電してLiを引き抜いた。最初に電気を取り出せる状態で電池を組むという制約を外したことで、充電前に安定な物質まで正極の候補が広がった。金属Liを相手に比べた開回路電圧は、TiS₂系のほぼ2倍だった。','The lithium–TiS₂ couple exceeded 2 V. John Goodenough reasoned that an oxide could increase the energy change on accepting lithium. Mizushima and colleagues synthesised LiCoO₂ with lithium already present and charged it first to remove lithium. Assembling a discharged electrode widened the choice of stable starting materials. Against the same lithium reference the open-circuit voltage was nearly twice that of the sulfide system.','co history report']],
      [['リチウムは組み立てたとき、どこにあるのか','Where is the lithium at assembly?'],
       ['この順序の変更は、負極の選び方にも効いた。TiS₂にLiを送り込んで使い始める電池では、送り手の側にLiを用意する必要がある。LiCoO₂にすでにLiが入っていれば、反対側には最初は空の受け入れ場所を用意できる。吉野彰らは1985年、石油コークスを熱処理した炭素材料に着目した。結晶性の領域と不規則な領域が混じる炭素で、当時の電解液の中でもLiを繰り返し受け渡せるものを見いだした。','This reversal changed the choice of negative electrode. Feeding lithium into TiS₂ requires an initial source of lithium. If LiCoO₂ already holds the inventory, the opposite electrode can start with empty sites. In 1985 Akira Yoshino and colleagues identified heat-treated petroleum coke with a mixture of ordered and disordered regions that could reversibly store lithium in the electrolytes then available.','report carbon'],
       ['充電時には正極から抜いたLiを負極の炭素に収め、放電時には逆向きに戻す。金属Liの板を負極にして、その上で金属を析出させたり溶かしたりする必要がなくなった。選考資料によれば、当時の試作電池の充電電圧は最大4.1 Vに達した。これが図1の3.90 Vと違うのは当然で、負極の材料も組成も異なる上、充電中と開回路では測っている条件が違う。受賞した三人の貢献は、可逆性、電位差、Liを金属に戻さずに済む構成という、互いに異なる課題への答えだった。','On charge, lithium moves from the oxide into carbon. On discharge it returns. The design no longer requires repeated plating and stripping on a lithium foil. The Academy reports a charging voltage up to 4.1 V for the prototype. Its negative material, composition and operating condition all differ from the open-circuit illustration in Figure 1. The three advances addressed reversibility, voltage and the ability to cycle lithium without relying on metallic lithium.','report prize history']],
      [['電圧は、次に動くリチウムのエネルギー差','The energy difference for the next increment of lithium'],
       ['電池から電気として取り出せる仕事の上限は、温度と圧力が一定なら、反応に伴って減るギブズ自由エネルギーで決まる。一方、1 Vの電位差を1 Cの電荷が移るときにやりとりするエネルギーは1 Jである。この二つを結ぶのが、反応ギブズエネルギーΔᵣGと可逆起電力Eの関係だ。反応式どおりに1 mol反応が進む間に電子がn mol移り、ファラデー定数Fは電子1 mol当たり約96,485 Cを表す。放電の向きにΔᵣGが負ならEは正になる。','At fixed temperature and pressure the decrease in Gibbs free energy bounds the electrical work. A coulomb moving across one volt transfers one joule. For a reaction transferring n moles of electrons per mole of reaction, the Faraday constant F is about 96,485 C per mole of electrons. A negative reaction Gibbs energy ΔᵣG for discharge gives a positive reversible voltage E.','thermo constants',potential],
       ['電極に含まれるLiをわずかに増やしたときの自由エネルギーの増え方が、Liの化学ポテンシャルμだ。イオンと電子を合わせて中性のLiとして数えると、放電では負極から正極へLiが移り、1個につき電子が1個流れる。両極のμをモル当たりで書けば下式になる。4 Vならその瞬間の差は約386 kJ/molに相当する。この数字は、電池を空にするまでに得られる総エネルギーとは違う。次のごくわずかなLiを移すときの差だからだ。','The chemical potential μ is the change in free energy per incremental amount of lithium. Count an ion together with its electron as neutral Li. During discharge one electron passes through the circuit per Li transferred from negative to positive. With molar chemical potentials the expression below gives roughly 386 kJ/mol at 4 V. This is a local difference for the next increment, not the energy of a whole discharge.','mit thermo reg',mu]],
      [['電圧の曲線を横に伸ばすには','Extending the capacity axis'],
       ['1980年の論文で横軸を担うのは、LiₓCoO₂の組成xである。xが1のとき、Co原子1個に対してLi原子が1個ある。充電に伴いxが1から0.5まで下がれば、もとのLiCoO₂を1 mol使うごとに電子0.5 mol分の電気が外を通った計算になる。副反応を無視すれば、組成変化Δxの大きさから活物質1 g当たりの容量qが求まる。Mは充電前のモル質量をg/molで表した値、3.6は1 mAhに相当するクーロン数である。','The horizontal coordinate in the 1980 study was composition x in LiₓCoO₂. At x = 1 there is one Li per Co. Lowering x to 0.5 moves half a mole of electrons per initial mole of oxide if side reactions are absent. The magnitude Δx gives specific capacity q in mAh/g. M is the initial molar mass in g/mol, and one mAh is 3.6 coulombs.','co capacity atoms constants',spec],
       ['半分のLiなら計算値は約137 mAh/g。従来のLiCoO₂を3.0〜4.2 Vの範囲で往復させたときの約140 mAh/gと近い。では、全量に相当する約274 mAh/gまで使えるだろうか。電圧曲線を容量Qに沿って積分すれば、放電で得られるエネルギーWになる。QをAh、端子電圧Vをボルトで測れば面積の単位はWhだ。高電圧の領域を使えればこの面積は増えるが、同じ曲線を何度も往復できるかという別の問題が残る。','Half the lithium gives about 137 mAh/g, close to the roughly 140 mAh/g associated with conventional cycling over 3.0–4.2 V. Could one use all 274 mAh/g? Integrating terminal voltage V over delivered capacity Q in Ah gives discharge energy W in Wh. Accessing additional capacity at high voltage can enlarge this area, provided it can be recovered again on subsequent cycles.','capacity high lfp',integral]],
      [['4.6 Vで試された二種類の被膜','Two coating compounds tested at 4.6 V'],
       ['Liを深く抜くと、酸化物の層の間隔が変化したり、電解液に接する表面の状態が変わったりする。粒子の内部の結晶構造と、表面を横切るLiの通り道を同時に保てるか。2026年、ChenらはAlを添加したLiCoO₂にフッ化リチウムと酸化ジルコニウムを組み合わせた被膜を設け、改質していないLiCoO₂と比べた。充電上限を4.6 Vにしたとき、初回に取り出せた容量は0.5 Cでそれぞれ205、179 mAh/gだった。','Deep delithiation can change the oxide layer spacing and change the surface facing the electrolyte. Can one preserve the bulk structure and the paths across the surface? A 2026 study combined aluminium doping with a lithium fluoride and zirconia coating. With a 4.6 V cutoff, initial discharge at 0.5 C gave 205 mAh/g for the modified material and 179 mAh/g for the original.','high coat'],
       ['図4を容量維持率に切り替えると、100サイクル後には改質試料で81.9%、比較試料で63.5%と差が残った。ここでのCは充放電の速さを示す記号で、0.5 Cは基準の容量を2時間で出し入れする電流に当たる。比較した二つの試料では、添加元素と被膜の両方が違う。被膜だけの寄与を知るには、Alを同じ量だけ加え、被膜を付けなかった試料との比較が要る。4.6 Vもこの電極を調べた実験条件であり、市販電池の設定値には使えない。','Select retention in Figure 4. After 100 cycles the respective values were 81.9% and 63.5%. A 0.5 C rate means a current that would transfer the reference capacity in two hours. This pair changes both doping and coating. Isolating the coating would require an uncoated control with identical Al content. The 4.6 V cutoff is a research condition, not an operating instruction for commercial cells.','coat high']],
      [['空席が減ると、電位はどう動くか','How vacancies change the potential'],
       ['ここからは一方の電極に絞り、Liが入る場所を同じエネルギーの席と考えよう。埋まった割合がxなら、空席の割合は1−xである。席の数が同じでも、ほとんど空のときと半分埋まったときとでは、次のLiを置く配置の選び方が違う。配置の数の対数から混合のエントロピーを求め、自由エネルギーを組成で微分すると、化学ポテンシャルにRT ln[x/(1−x)]という項が現れる。Rは気体定数、Tは絶対温度である。','Consider one electrode with equivalent sites. If a fraction x is full, a fraction 1−x is vacant. Occupying another site changes the number of possible arrangements differently in a nearly empty lattice and a half-filled one. Taking the logarithm of the number of arrangements gives the configurational entropy. Differentiating the free energy gives a contribution RT ln[x/(1−x)] to chemical potential, with gas constant R and absolute temperature T.','mit reg'],
       ['正極がLiを受け取る側なら、化学ポテンシャルが上がるほど、その電位Uは下がる。席の間に相互作用がなく、対極を金属Liに固定した理想溶液では下式になる。基準電位U⁰は半分埋まったときの値だ。25 °CではRT/Fが約25.7 mVに相当し、占有率を0.1から0.9まで変えると約113 mV下がる。ところがLFPの長い平坦部は、このなだらかに下がり続ける曲線では説明しにくい。','A higher chemical potential in the host lowers its potential U against lithium metal. For noninteracting sites U⁰ is the half-filled value. At 25 °C, RT/F is about 25.7 mV. Raising occupancy from 0.1 to 0.9 lowers U by about 113 mV. The simple monotonic curve does not account for the long plateau of LFP.','mit constants',ideal]],
      [['平らな電圧曲線の下で、相の量が入れ替わる','Changing phase fractions at fixed potential'],
       ['Liが多い領域と少ない領域に分かれる方が、均一に混ざるよりも自由エネルギーが低くなることがある。隣り合う席の影響を取り込む最も簡単な例が、混合の自由エネルギーにΩx(1−x)を加える正則溶液モデルだ。Ωはモル当たりの相互作用の強さで、正で大きいほど混ざりにくい。組成に比例する基準項の傾きをμ⁰とすると、均一な状態の化学ポテンシャルは次のようになる。','A mixture of Li-rich and Li-poor regions can have a lower free energy than a homogeneous solid. A regular solution adds Ωx(1−x) to the molar free energy of mixing. Large positive Ω penalises mixing. With μ⁰ denoting the slope of the linear reference term, the chemical potential of the homogeneous state is given below.','reg mit',reg],
       ['図5ではΩを3RTとした。自由エネルギー曲線に下から接する直線を引くと、接点はxが約0.071と0.929にある。直線の傾き、つまり両相の化学ポテンシャルは等しい。二つの接点の間では、平均のxが増えても、Liに富むβ相の割合fβが増せばよい。両端をxα、xβと書くと、物質収支から下の「てこの法則」が得られる。電圧計の針は動かなくても、結晶内では二つの相の割合が大きく変わりうる。','For Ω = 3RT a line supporting the free energy curve from below touches it near x = 0.071 and 0.929. Both phases have the same slope, hence the same chemical potential. Between the contacts, changing the mean composition changes the fraction fβ of the Li-rich phase. Conservation of lithium gives the lever rule below, with endpoints xα and xβ. Much of a sample can transform while the potential stays still.','mit reg',lever]],
      [['黒鉛の一粒を拡大すると','Looking inside a graphite particle'],
       ['このモデルは二相の界面を作る費用も、組成に応じて結晶がひずむ効果も無視している。個々の粒子が一斉に同じ経路をたどるとも限らない。とくに負極の黒鉛では、炭素の網面の何層おきにLiの入ったすき間が現れるかで、ステージと呼ばれる構造が区別される。電池全体で同じ量の電気が流れても、各粒子のどこで次のステージへの移行が始まるのかまでは決まらない。','The model neglects the cost of forming interfaces and the strain of changing composition. Particles need not all transform alike. In graphite, a stage number describes the spacing of Li-filled galleries between carbon sheets. Measuring the total charge cannot locate where the next change of stage begins in any one particle.','reg avalanche'],
       ['2026年、Hanらは充放電しながら黒鉛を光学顕微鏡で追った結果をNature誌に報告した。Liが少ない段階を調べると、数µmの領域で数秒のうちにLiが出入りする、飛び飛びの変化が観察された。著者らはその変化を雪崩にたとえ、場所ごとに異なる乱れを取り入れたイジング模型で解析した。電極の広い範囲を平均した曲線が滑らかでも、顕微鏡の視野で反応が滑らかに進むとは限らない。実験の一例では、25 °Cで約0.05 Cというゆっくりした充電を続けながら、同じ場所の散乱光の強さを30秒前の画像と比べている。照明のむらのように時間で変わらない成分が目立ちにくくなり、今まさに変化した領域を追える。光学像が直接捉えるのは散乱光であり、個々のLiイオンの位置まで見えているわけではない。','A 2026 Nature study imaged graphite during operation. In dilute stages, micrometre-sized regions gained or lost lithium in discrete events within seconds. The authors analysed these avalanches using a modified random-field Ising model with static disorder. A smooth average need not mean gradual local change. For example, during slow lithiation near C/20 at 25 °C the authors compared scattering intensity with an image taken 30 seconds earlier. Stationary contrast, such as uneven illumination, fades in this comparison. The changing optical signal locates active regions without resolving individual lithium ions.','avalanche']],
      [['通電を止めてから、いつ電圧を読むか','When to read the meter'],
       ['電池を放電している間は、集電体や電解液の抵抗に加え、電極表面の反応を進めるためにも電位差が要る。粒子の表面から内部までLiが行き渡るのにも時間がかかる。電流を止めると、電流に比例する抵抗分の電圧降下はすぐに消えるが、濃度の偏りは徐々にしか解けない。だから「開回路にしてから何分後に読んだ値か」が大切になる。外に電流が流れていないことは、内部まで平衡に達したことを保証しない。','During discharge, the measured voltage includes losses in conductors and electrolyte and the overpotential needed for interfacial reactions. Lithium also takes time to redistribute inside a particle. When current stops, the ohmic drop disappears promptly, whereas concentration gradients relax more slowly. An open external circuit does not guarantee internal equilibrium. The time of reading matters.','mit hyst lfp'],
       ['Rehmらは市販の電池を使い、25 °Cで二通りの測定を比べた。一つは約20時間かけて基準容量を動かす0.05 Cの小電流を流し続ける方法。もう一つは充電と放電をそれぞれ40段階に分け、電流を止めてから読む方法だ。LFPを使ったセルでは、同じ残量を充電側から見るか放電側から見るかで生じる電圧差が、休止を入れた測定では半分未満になった。履歴に伴う差の大きさには、測り方そのものが関わっている。','Rehm and colleagues compared commercial cells at 25 °C under two protocols. One used a continuous 0.05 C current, equivalent to transferring the reference capacity in 20 hours. The other paused at 40 steps in each direction. For their LFP cell, the gap between charge and discharge curves fell by more than half with relaxation. The apparent size of a history effect depends on how the voltage was measured.','lfp']],
      [['電圧から残量を逆算する難しさ','Why charge is hard to infer from voltage'],
       ['充電と放電とで異なる電圧をたどる履歴依存性を、電圧ヒステリシスと呼ぶ。両方向の電圧を平均して一つの曲線を作ると、直前まで充電していた場合と放電していた場合を区別できない。2026年にはニッケル・マンガン・コバルト系の電池の実験データを使って、平均曲線を用いる方法を含む四つのモデルを比べた報告もある。履歴の表し方を検討する際には、材料系と電流の与え方をそろえて確かめる必要がある。','Different voltage paths on charge and discharge constitute voltage hysteresis. Averaging both curves discards information about the recent direction of current. A 2026 study compared four model variants on nickel manganese cobalt cells, including one based on averaging. A fair comparison of memory models requires specified chemistry and current history.','hyst lfp'],
       ['いま残量を百分率で表した値をzとし、一定温度・一定の履歴で測った電圧曲線をE(z)とする。曲線が局所的に直線であれば、電圧のずれが作る残量のずれは下式で見積もれる。1ポイント当たり2 mV動く場所では、2 mVのずれは残量の1ポイントに当たる。傾きが10分の1なら、同じずれが10ポイントに拡大する。完全に平坦な区間では式の分母がゼロになり、電圧の情報だけではそもそも残量を一意に決められない。','Let z be charge in percentage points and E(z) the curve for one temperature and history. Locally linearise it to propagate a small voltage error. Where the slope is 2 mV per point, a 2 mV offset costs one point. With a tenth of that slope it costs ten. On a perfectly flat interval the denominator vanishes and voltage alone cannot determine charge.','lfp hyst',inverse]],
      [['もう一本の電極を入れて確かめる','A third electrode to test the explanation'],
       ['では、電圧曲線に小さな段差が見えたとき、正極と負極のどちらが変わったのか。二端子の電圧計だけでは判別しにくい。そこで電池の中に、ほとんど電流を流さずに共通の目盛りを与える参照電極をもう一本設ける。実際に、LFPと黒鉛のセルにチタン酸リチウム（Li₄Ti₅O₁₂）を参照電極として組み込んだ研究がある。両極の電位を同時に追える一方、参照電極自身の電位の安定性も調べておく必要がある。','If a small step appears, which electrode changed? A two-terminal measurement alone cannot tell. A third electrode drawing negligible current supplies a common reference. Researchers have built Li₄Ti₅O₁₂ references into LFP–graphite cells to track individual potentials. The stability of the reference itself must also be checked.','ref'],
       ['例えば段差の前後で電流を止め、正極と負極のどちらに段差が残るかを比べたい。黒鉛側に残れば、同じ温度と通電履歴で層間の変化を追い、光学像が急変する時刻と突き合わせられる。電圧は、今そこにあるLiの総量を直接数える量ではない。次のわずかなLiを一方の材料から他方へ移すとき、どれだけの仕事を取り出せるか。その問いに戻ると、残量表示が止まったように見える間にも、粒子の内側では何が進みうるのかが見えてくる。','One test would interrupt the current on either side of a step and see which electrode retains it. If it is graphite, compare the timing with changes in optical contrast under matched temperature and current history. Voltage measures no inventory directly. The reversible value tells us the work available from moving the next increment between materials, even when whole regions are transforming at nearly constant potential.','ref avalanche mit']]
    ],
    see:[['batteries','電池材料の性能と資源制約','Battery materials and resource constraints'],['https://review.bussei.jp/topic/2606/2026-06-01_NMC-MACE','Review · NMC正極のリチウム拡散','Review · Lithium diffusion in NMC (Japanese)'],['https://notes.bussei.jp/'+(en?'en/':'')+'elem/3-li','Notes · リチウム','Notes · Lithium'],['nobel-introduction','序章　論文発表からノーベル賞までの時間','Introduction · From publication to the Nobel Prize']]
  })
}
