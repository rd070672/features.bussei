import {discoveries} from './routes.mjs'
import {bars,columns,chapterCharts,formula,fraction,sub,modes,refs,digits} from './chapter-figures.mjs'

// Each row names a representative publication, not an official date of discovery.
// [topic, publication, selected prize, JA, EN, variable JA/EN, observable JA/EN, citation, DOI]
export const experiments=[
 ['N01',1994,'P2014','青色LED','Blue LED','注入電流','Current','発光波長と光出力','Spectrum and power','Nakamura, Mukai &amp; Senoh · Appl. Phys. Lett. 64, 1687','10.1063/1.111832'],
 ['N02',1980,'C2019','正極材料','Cathode','Liの組成','Li content','金属Liに対する電位','Potential vs Li','Mizushima et al. · Mater. Res. Bull. 15, 783','10.1016/0025-5408(80)90012-4'],
 ['N03',1988,'P2007','磁気抵抗','GMR','外部磁場','Field','Fe/Cr多層膜の抵抗率','Fe/Cr resistivity','Baibich et al. · Phys. Rev. Lett. 61, 2472','10.1103/PhysRevLett.61.2472'],
 ['N04',1948,'P1956','トランジスタ','Transistor','入力信号','Input','出力の増幅','Amplification','Bardeen &amp; Brattain · Phys. Rev. 74, 230','10.1103/PhysRev.74.230'],
 ['N05',1985,'P2025','量子トンネル','Tunnelling','バイアス電流','Bias current','電圧状態への脱出率','Escape rate','Devoret, Martinis &amp; Clarke · Phys. Rev. Lett. 55, 1908','10.1103/PhysRevLett.55.1908'],
 ['N06',1986,'P1987','銅酸化物','Cuprate','温度と電流','Temperature, current','抵抗率の急減','Resistivity drop','Bednorz &amp; Müller · Z. Phys. B 64, 189','10.1007/BF01303701'],
 ['N07',1985,'C1996','フラーレン','Fullerene','炭素の凝集条件','Cluster formation','質量スペクトル','Mass spectrum','Kroto et al. · Nature 318, 162','10.1038/318162a0'],
 ['N08',1977,'C2000','導電性高分子','Polymers','ハロゲンの量','Halogen uptake','薄膜の電気伝導率','Film conductivity','Shirakawa et al. · J. Chem. Soc., Chem. Commun., 578','10.1039/C39770000578'],
 ['N09',1999,'C2025','多孔性結晶','MOF-5','細孔内の溶媒','Pore solvent','骨格の安定性','Framework stability','Li et al. · Nature 402, 276','10.1038/46248'],
 ['N10',1984,'C2011','準結晶','Quasicrystal','試料の方位','Orientation','電子回折の対称性','Diffraction symmetry','Shechtman et al. · Phys. Rev. Lett. 53, 1951','10.1103/PhysRevLett.53.1951'],
 ['N11',1968,'C1982','三次元再構成','3D imaging','投影の向き','Projection angle','電子顕微鏡像の濃淡','Image contrast','De Rosier &amp; Klug · Nature 217, 130','10.1038/217130a0'],
 ['N12',1993,'C2023','量子ドット','Quantum dots','ナノ結晶の粒径','Crystal diameter','光の吸収スペクトル','Optical absorption','Murray, Norris &amp; Bawendi · J. Am. Chem. Soc. 115, 8706','10.1021/ja00072a025']
]
const topics=discoveries.flatMap(c=>c.topics)
const awards=topics.flatMap(r=>r.prizes)
const prizeUrl=key=>'https://www.nobelprize.org/prizes/'+(key[0]==='P'?'physics':'chemistry')+'/'+key.slice(1)+'/summary/'
export const photonEV=nm=>6.62607015e-34*299792458/(nm*1e-9*1.602176634e-19)
export const eqe=(mw,ma,nm)=>100*mw/(ma*photonEV(nm))
export const scatteringAngle=(spacing,lambda=.154)=>360/Math.PI*Math.asin(lambda/(2*spacing))

function timeline(t,en){
  function chart(key){
    const position=y=>((y-1940)/90*100).toFixed(3)+'%'
    const items=experiments.map((r,i)=>({i,name:r[en?4:3],year:r[1],award:Number(r[2].slice(1))}))
    if(key)items.sort((a,b)=>a[key]-b[key])
    return `<div class="discover-clock">
      <div class="clock-key"><span>${t('テーマ','Topic')}</span><b>${t('原著','Paper')}</b><div><span>1940</span><span>1970</span><span>2000</span><span>2030</span></div><b>${t('受賞','Prize')}</b></div>
      ${items.map(({name,i,year,award})=>`<a class="clock-row" data-soon="${award-year<=3}" href="#section-${i+2}"><span>${name}</span><b>${year}</b><i aria-hidden="true"><em style="left:${position(year)};right:${(100-parseFloat(position(award))).toFixed(3)}%"></em></i><b>${award}</b></a>`).join('')}
    </div>`
  }
  return modes('clock',t('年表の並べ方','Sort timeline'),[[t('章順','Chapter'),chart()],[t('論文発表順','Publication'),chart('year')],[t('受賞順','Prize'),chart('award')]])
}
function matrix(t,en){
  return modes('matrix',t('実験と受賞の対照表','Experiments and prizes'),discoveries.map(({topics:rows},i)=>[
    t('第'+(i+1)+'章','Ch. '+(i+1)),`<div class="prize-matrix">${rows.map(r=>{
      const x=experiments.find(v=>v[0]===r.id)
      return `<div><strong>${x[en?4:3]}</strong><span>${x[en?6:5]} → ${x[en?8:7]}</span><span>${r.prizes.map(id=>`<a href="${prizeUrl(id)}">${id.slice(1)} ${id[0]==='P'?t('物理','Physics'):t('化学','Chemistry')} ↗</a>`).join(' ')}</span></div>`
    }).join('')}</div>`
  ]))
}
function spins(t){
  const one=(parallel)=>`<div class="spin-case"><strong>${parallel?t('平行','Parallel'):t('反平行','Antiparallel')}</strong>
    <div class="spin-stack" aria-hidden="true"><b>Fe ↑</b><span>Cr</span><b>Fe ${parallel?'↑':'↓'}</b></div>
    <p>${parallel?t('一方のスピンは両層で散乱が弱い。','One spin channel has weaker scattering in both layers.'):t('どちらのスピンも一方の層で強く散乱される。','Each spin channel scatters strongly in one layer.')}</p>
    <b>${parallel?t('低抵抗','Lower resistance'):t('高抵抗','Higher resistance')}</b></div>`
  return '<div class="spin-grid">'+one(false)+one(true)+'</div>'
}
export function introduction({t,en,link}){
  const path=id=>(en?'/en/':'/')+id+'/'
  const paper=Object.fromEntries(experiments.map(row=>[row[0],[row[9]+' ('+row[1]+')','https://doi.org/'+row[10]]]))
  const refsMap=refs(link,{
    ledger:['Bussei · '+t('授賞記録と12テーマの対応表','Prize register and topic IDs (CSV)'),'https://github.com/rd070672/features.bussei/blob/main/editorial/nobel-1901-2026.csv'],
    api:['Nobel Prize API · 1914–2025 selection','https://api.nobelprize.org/2.1/nobelPrizes?limit=1500&amp;sort=asc'],
    ...paper,
    amano:['H. Amano · Nobel Lecture (2014), p-type GaN','https://www.nobelprize.org/uploads/2018/06/amano-lecture.pdf'],
    led:['Royal Swedish Academy of Sciences · Blue LEDs (2014)','https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2014.pdf'],
    efficiency:['Fan et al. · ECS J. Solid State Sci. Technol. 12, 096001 (2023), p. 4','https://doi.org/10.1149/2162-8777/acf39d'],
    constants:['NIST · CODATA, SP 959 (2024)','https://physics.nist.gov/cuu/pdf/wallet_2022.pdf'],
    battery:['Royal Swedish Academy of Sciences · Lithium-ion batteries (2019), pp. 4–5','https://www.nobelprize.org/uploads/2019/10/popular-chemistryprize2019.pdf#page=4'],
    volt:['OpenStax · Chemistry 2e, section 17.4','https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium'],
    spin:['Royal Swedish Academy of Sciences · GMR (2007), pp. 3–5','https://www.nobelprize.org/uploads/2018/06/popular-physicsprize2007.pdf#page=4'],
    het:['Royal Swedish Academy of Sciences · Semiconductor heterostructures (2000)','https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2000.pdf'],
    levels:['Martinis et al. · Phys. Rev. Lett. 55, 1543 (1985), Fig. 2','https://doi.org/10.1103/PhysRevLett.55.1543'],
    jj:['Royal Swedish Academy of Sciences · Circuits (2025), Figs. 1–4','https://www.nobelprize.org/uploads/2025/10/advanced-physicsprize2025.pdf'],
    mag:['Bednorz, Takashige &amp; Müller · Europhys. Lett. 3, 379 (1987)','https://doi.org/10.1209/0295-5075/3/3/021'],
    gra:['Novoselov et al. · Science 306, 666 (2004)','https://doi.org/10.1126/science.1102896'],
    stereo:['G. Natta · Nobel Lecture (1963)','https://www.nobelprize.org/uploads/2018/06/natta-lecture.pdf'],
    dop:['Royal Swedish Academy of Sciences · Conductive polymers (2000)','https://www.nobelprize.org/uploads/2018/06/advanced-chemistryprize2000.pdf'],
    mof:['Royal Swedish Academy of Sciences · MOFs (2025), Fig. 5','https://www.nobelprize.org/uploads/2025/10/advanced-chemistryprize2025.pdf'],
    water:['Song et al. · Nat. Water 1 (2023), field trials','https://doi.org/10.1038/s44221-023-00103-7'],
    chen:['Chen et al. · Nat. Commun. 17, 10837 (2026), Fig. 5d–g','https://doi.org/10.1038/s41467-026-76774-z'],
    bragg:['W. L. Bragg · Nobel Lecture, p. 3','https://www.nobelprize.org/uploads/2018/06/wl-bragg-lecture.pdf#page=3'],
    quasi:['Royal Swedish Academy of Sciences · Quasicrystals (2011)','https://www.nobelprize.org/uploads/2018/06/popular-chemistryprize2011.pdf'],
    stm:['Binnig &amp; Rohrer · Nobel Lecture (1986)','https://www.nobelprize.org/uploads/2018/06/rohrer-lecture.pdf'],
    feContrast:['Fe-Ordering-Dependent Surface Electronic Contrast and Site-Selective Defect Responses in FeₓTaS₂ · ACS Omega 11 (2026), Fig. 2a–c','https://pubs.acs.org/acsodf/article/11/50/80134/5483443/Fe-Ordering-Dependent-Surface-Electronic-Contrast'],
    siContrast:['Si(100)-2 × 1-H dimer rows contrast inversion · Surface Science 632 (2015), L13–L17','https://doi.org/10.1016/j.susc.2014.10.016'],
    dot:['Royal Swedish Academy of Sciences · Quantum dots (2023), CdSe spectra','https://www.nobelprize.org/uploads/2023/10/advanced-chemistryprize2023-2.pdf']
  })
  const cite=(...keys)=>keys.map(k=>{
    if(awards.includes(k))return link(prizeUrl(k),'Nobel · '+(k[0]==='P'?'Physics ':'Chemistry ')+k.slice(1))
    if(!refsMap[k])throw Error('Missing introduction source '+k)
    return refsMap[k]
  }).join(' · ')
  const cross=(id,label)=>link(path(id),label)
  const charts=chapterCharts(t,[
    [0,'原著の発表から受賞まで','From publication to the prize',timeline(t,en),
      '行を選ぶと、その実験の解説へ移動します。緑の丸は原著の発表年、橙の四角は関連する賞の年。各テーマから1組を選びました。年の差は研究期間を表しません。',
      'Choose a row to read about the experiment. A green circle marks one paper and an orange square a related prize. The interval does not measure the duration of the research.',cite('ledger','api')+' · <a href="#sources">'+t('12本の原著','All 12 papers')+' ↓</a>'],
    [1,'何を変え、何を測ったか','What changed and what was measured',matrix(t,en),
      '章を選ぶと、材料や素子、実験条件と観測量の組、関連する賞を表示します。年から公式の授賞理由を開けます。',
      'Select a chapter to see the system, the variable and the observable. Each year links to the official prize motivation.',cite('api','ledger')],
    [2,'同じ光出力でも、光子の数は変わる','Equal power, different photon counts',
      modes('light-output',t('光の尺度','Light output'),[
        [t('光子のエネルギー','Photon energy'),bars([450,530,630].map(w=>[w+' nm',photonEV(w),w===450]),3,2,' eV')],
        [t('外部量子効率','Quantum efficiency'),bars([450,530,630].map(w=>[w+' nm',eqe(1.5,20,w),w===450]),4,2,'%')]]),
      '光出力1.5 mW、電流20 mA。橙の450 nmは原著の発光ピーク。いずれも単色光とした計算で、530、630 nmは波長だけを変えた仮想例です。',
      'At 1.5 mW and 20 mA. Orange marks the reported 450 nm peak. All values assume monochromatic light. The two longer wavelengths are hypothetical.',cite('N01','constants','efficiency')],
    [4,'磁化の向きと電気抵抗の関係','Why the direction of magnetisation matters',spins(t),
      '矢印は鉄の磁化。二つのスピンに分けて散乱を考えるための模式図です。原著の多層膜を磁性層2枚に簡略化し、層厚や散乱確率の大小は図の寸法に反映していません。',
      'Arrows denote iron magnetisation. This qualitative two-current picture reduces a multilayer to two magnetic films. Dimensions do not encode thickness or scattering rates.',cite('spin','N03')],
    [7,'電気と磁気の測定で何を確かめたか','What the signal establishes',columns([t('実験','Test'),t('観測量','Observable'),t('確かめること','Question')],[
       [t('回路の脱出','Escape'),t('切替電流の分布','Switching currents'),t('熱で説明できるか','Can heat explain it?')],
       [t('分光','Spectroscopy'),t('脱出率のピーク','Escape peaks'),t('準位は離散的か','Discrete levels?')],
       [t('電気抵抗','Transport'),t('抵抗率の急減','Resistivity drop'),t('導電経路があるか','Conducting path?')],
       [t('帯磁率','Susceptibility'),t('反磁性の出現','Diamagnetism'),t('磁場を遮蔽するか','Field screening?')]]),
      '上の2行はジョセフソン接合、下の2行はBa–La–Cu–O系。測定はそれぞれ別の報告です。',
      'The first two experiments used Josephson junctions and the last two used Ba–La–Cu–O ceramics. Each row refers to a separate paper.',cite('N05','levels','N06','mag')],
    [10,'空気から集めた水の量をどう比べるか','How to compare harvested water',
      modes('water-method',t('運転条件','Operating conditions'),[
        [t('太陽光・野外','Sunlight outdoors'),bars([[t('デスバレー','Death Valley'),210],[t('バークレー','Berkeley'),285]],300,0,' g')],
        [t('排熱・密閉試験','Battery heat'),columns([t('脱着','Desorption'),t('吸着','Adsorption'),t('1日','Cycles/day'),t('回収水','Water')],[['60 min','30 min','16','6.95 g']])]]),
      '野外試験はMOF-303 1 kg当たり1日の採水量、密閉試験は装置1台での24時間の総量。熱源と分母が違うため、棒の長さで両実験を比較していません。',
      'The field option gives daily water per kilogram of MOF-303. The second reports the total from one closed chamber over 24 h. The heat sources and denominators differ.',cite('water','chen')],
    [11,'結晶面が離れると回折角はどう動くか','Plane spacing and diffraction angle',
      modes('x-rays',t('X線波長','X-ray wavelength'),[.154,.071].map(w=>['λ = '+w+' nm',bars([.15,.2,.25,.3].map(d=>[digits(d,2)+' nm',scatteringAngle(d,w),d===.2]),65,1,'°')])),
      '横棒は散乱角2θ。一次反射を仮定したブラッグの式の計算例です。波長と面間隔は説明用で、準結晶の測定値ではありません。',
      'Bars show the scattering angle 2θ for a first-order reflection. Wavelengths and spacings are illustrative, not quasicrystal measurements.',cite('bragg')],
    [13,'色の変化を二つの実験で見分ける','Two ways to study colour',columns([t('試料','Sample'),t('与えるもの','Input'),t('記録するもの','Output')],[
      ['InGaN LED',t('電流','Current'),t('放出光の強度と波長','Emission spectrum')],
      [t('CdSe分散液','CdSe colloid'),t('波長を変えた光','Light at several wavelengths'),t('波長ごとの吸収','Absorption spectrum')]]),
      '発光のピークと吸収の立ち上がりは異なる観測量。粒径や組成に加え、光を入れたのか、電流を流したのかを確認します。',
      'An emission maximum and an absorption edge are distinct observables. Check how the sample was excited as well as its size and composition.',cite('N01','N12','dot')]
  ])
  const light=formula('E = hc / λ','<mi>E</mi><mo>=</mo>'+fraction('<mi>h</mi><mi>c</mi>','<mi>λ</mi>'))
  const efficiency=formula('η ext ≈ P λ e / (h c I)',sub('η','ext')+'<mo>≈</mo>'+fraction('<mi>P</mi><mi>λ</mi><mi>e</mi>','<mi>h</mi><mi>c</mi><mi>I</mi>'))
  const voltage=formula('E° = − ΔrG° / nF','<msup><mi>E</mi><mo>∘</mo></msup><mo>=</mo><mo>−</mo>'+fraction(sub('Δ','r')+'<msup><mi>G</mi><mo>∘</mo></msup>','<mi>n</mi><mi>F</mi>'))
  const bragg=formula('2d sin θ = nλ','<mn>2</mn><mi>d</mi><mi>sin</mi><mi>θ</mi><mo>=</mo><mi>n</mi><mi>λ</mi>')
  const tunnel=cross('nobel',t('ノーベル物理学賞でたどる量子トンネル効果','Quantum tunnelling through the lens of the Nobel Prize in Physics'))
  return {
    checked:'2026-12-31',figure:charts.title,primary:charts.primary,panels:charts.panels,
    question:t('発表の翌年に受賞した研究と、40年後に受賞した研究。実験で何を測り、どこまでを証明したのか。','One study was recognised a year after publication, another 40 years later. What did each experiment measure and establish?'),
    description:t('物理学賞と化学賞に関わる12本の原著を、発表年と受賞年の年表で比較。青色LED、超伝導回路、多孔性結晶、準結晶を測った実験から4章を見渡します。','Explore 12 papers linked to Nobel Prizes in Physics and Chemistry through an interactive timeline, from blue LEDs to quasicrystals.'),
    lead:t('1985年、超伝導体を使った小さな回路に電流を流し、電圧が突然現れる瞬間を数えた研究者たちがいた。翌年、別の研究者たちは、セラミックスを冷やしたときに電気抵抗が急に下がると報告した。二つの論文が世に出たのは、わずか1年違いだ。ところが、先にノーベル物理学賞に選ばれたのは後者の銅酸化物で、1987年のことだった。回路の実験が受賞するのは2025年である。','In 1985 physicists passed a current through a small superconducting circuit and recorded the instant a voltage appeared. A year later another group reported a sudden fall in resistivity as a ceramic cooled. The papers were published only a year apart. The ceramic came first in the Nobel chronology, winning the Physics Prize in 1987. The circuit experiments were recognised in 2025.'),
    refs: cite('N05','N06','P1987','P2025'),
    sections:[
      [t('受賞年の順に読むと、何が隠れるか','What a prize chronology leaves out'),
        t('年表を「論文発表順」に切り替えると、1984年から1986年の間に、準結晶、量子トンネル、フラーレン、銅酸化物が集まる。四つの実験で決め手になったのは、回折点の並び、電圧が現れる確率、質量スペクトルの山、抵抗率の温度変化だった。同時代の研究者たちが、これほど違う信号を使って、物質の中で何が起きているかを調べていた。','Sort the timeline by publication. Four studies appear in 1984–86. Quasicrystals emerged from a pattern of diffraction spots, circuit tunnelling from switching probabilities, fullerenes from a peak in a mass spectrum and superconducting ceramics from a change in resistivity with temperature. Researchers working at the same time had remarkably different ways of looking inside matter.'),cite('N10','N05','N07','N06'),
        t('この特集では、物理学賞11件と化学賞8件を、材料をめぐる12の問いに組み直した。同じ年の二つの部門は別々に数え、共同受賞は1件とした。例えば2000年の物理学賞には半導体ヘテロ構造と集積回路という二つの業績がある。ここでは発光素子につながる前者を取り上げる。第1章は製品の働き、第2章は電流の通り道、第3章は原子や分子のつながり、第4章は構造を裏づける証拠から入る。年表には各テーマを理解する助けになる原著を1本ずつ選んだ。図の線が長いほど、実用化に時間がかかったという意味にはならない。','This selection groups 11 Physics and 8 Chemistry prizes into 12 questions. We count a shared prize once and two categories in the same year separately. The 2000 Physics Prize included both heterostructures and integrated circuits. We follow the part about heterostructures into light-emitting devices. Chapter 1 starts with devices, Chapter 2 with current paths, Chapter 3 with bonds and Chapter 4 with evidence for structure. Each row pairs a representative paper with one relevant prize. The line length tells us nothing about the time to commercialisation.'),cite('ledger','api','P2000')],
      [t('青色LEDの光子を数える','Counting photons from a blue LED'),
        t('青い光が見えたとき、発明はどこまで進んだと言えるだろう。発光ダイオードでは電子と正孔を発光層で出合わせる。窒化ガリウムでは、正孔を供給するp型の層を作ることが難しかった。天野浩らはマグネシウムを加えた結晶に低エネルギーの電子線を当て、p型の電気伝導を確かめた。青い光を得るには、光の色を決める材料に加えて、電荷を送り込む層の作り方も問われた。','How much has been achieved once blue light is visible? In a light-emitting diode, electrons and holes meet in an active layer. A major hurdle in gallium nitride was making a p-type layer to supply holes. Hiroshi Amano and colleagues demonstrated p-type conduction after exposing magnesium-doped crystals to a low-energy electron beam. The layers delivering charge mattered as much as the material setting the colour.'),cite('amano','led','P2014'),
        t('1994年、中村修二らが報告したInGaN系の素子は、室温、電流20 mAで光出力が代表値1.5 mW、発光ピークが450 nmだった。波長λの光子1個のエネルギーEは、プランク定数hと光速cから求まる。光出力PをEで割ると、毎秒外に出る光子の数になる。電流Iを電気素量eで割った毎秒の電子数との比が外部量子効率だ。全ての光を450 nmとみなすと約2.72%になり、原著の2.7%とよく合う。実際のスペクトルには半値全幅70 nmの広がりがあり、精密な計算では波長ごとに光子を数える。','Nakamura and colleagues reported an InGaN device in 1994 with a typical optical output of 1.5 mW at 20 mA and room temperature. Emission peaked at 450 nm. Planck’s constant h and the speed of light c give the energy E per photon of wavelength λ. Dividing optical power P by E gives photons emitted per second. Divide again by the electron rate I/e, with e the elementary charge, to obtain external quantum efficiency. Assigning all light to 450 nm gives 2.72%, close to the reported 2.7%. The actual spectrum was 70 nm wide at half maximum, so precise photon counting requires integration over wavelength.')+light+efficiency,cite('N01','constants','efficiency')],
      [t('電池の4 Vは何を基準にした値か','Four volts relative to what?'),
        t('青色LEDの光子のエネルギーを電子ボルトで表すと約2.76 eVになる。では、4 Vの電池の「4」も材料一つの性質だろうか。1980年、水島公一らは、層状のコバルト酸リチウムのリチウム量を変え、金属リチウムを相手にしたときの電圧が約4 Vに達することを示した。正極の名前だけでこの数値を引用すると、電位差のもう一方の端が分からなくなる。','The blue photon carries about 2.76 eV. Does the 4 in a four-volt battery also describe a single material? In 1980 Koichi Mizushima and colleagues varied lithium content in layered lithium cobalt oxide. The reported voltage of about 4 V was measured against lithium metal. Quoting the positive electrode alone leaves the other end of the potential difference unspecified.'),cite('N02','battery'),
        t('標準状態の電池反応では、標準起電力E°と反応ギブズエネルギーの標準値ΔᵣG°が次のように結びつく。nは反応式に沿って移動する電子の数、Fはファラデー定数である。負極を替えれば全反応が変わる。さらに充放電に伴って電極の組成が動き、電流が流れれば内部抵抗や反応の遅れも端子電圧に表れる。2019年の受賞研究を読むときは、電極が対極とつくる電圧と、電池から実際に取り出せるエネルギーを分けて考えたい。','The standard electromotive force E° is tied to the standard Gibbs energy of the full cell reaction. Here n counts the electrons transferred in that reaction and F is the Faraday constant. Replacing the negative electrode changes the reaction. During cycling the composition changes, and under load resistance and reaction kinetics also affect terminal voltage. Read the 2019 prize with two quantities in mind, the potential difference for an electrode pair and the usable energy of the complete cell.')+voltage,cite('volt','C2019','battery')],
      [t('磁化の向きを抵抗として読み出す','Reading magnetisation as resistance'),
        t('記録された磁気情報を電気信号に変えるには、磁場の小さな変化で抵抗が変わる材料が役に立つ。1988年にBaibichらが調べたのは、鉄とクロムを交互に重ねた膜だ。クロム層が0.9 nmの試料を4.2 Kに冷やして2 Tの磁場を加えると、抵抗率はほぼ半分に下がった。試料の厚さ、温度、磁場まで書いて初めて、どの実験で「半分」になったのかが決まる。','A magnetic read head turns a small field change into an electrical signal. In 1988 Baibich and colleagues studied alternating films of iron and chromium. In a sample with 0.9 nm chromium layers at 4.2 K, a 2 T field almost halved the resistivity. Thickness, temperature and field belong with the claim that the resistance was halved.'),cite('N03','P2007'),
        t('仕組みを考えるには、電子をスピンの向きで二つの集団に分ける。隣り合う鉄層の磁化が反平行だと、一方の層を進みやすい電子はもう一方で強く散乱される。磁場で磁化がそろうと、両方で散乱されにくい集団が生まれ、全体の抵抗が下がる。読み出しヘッドにこの巨大磁気抵抗を使うときの課題は、室温でどれだけ弱い磁場の違いを見分けられるかだ。','A useful model divides electrons into two spin channels. For antiparallel iron layers, electrons that scatter weakly in one encounter stronger scattering in the other. Aligning the layers opens a channel with weak scattering in both. The total resistance falls. A practical read head also needs sensitivity to small fields at room temperature, a different performance test from the large change in the original multilayer.'),cite('spin','N03')],
      [t('点接触から薄い層の設計へ','From point contacts to layers'),
        t('1948年のトランジスタの報告を開くと、ゲルマニウムの表面に二つの接点が並ぶ。間隔は約0.005〜0.025 cm、つまり50〜250 μmだ。片方から電荷を注入すると、もう片方に流れる電流が変わる。接点を近くに置く理由を考えると、半導体の中を電荷がどれだけ移動できるかという、素子の寸法と物性のつながりが見えてくる。','The 1948 transistor paper places two contacts on germanium about 0.005 to 0.025 cm apart, or 50 to 250 μm. Injecting charge at one changes the current at the other. Their proximity turns a question about dimensions into a question about transport. How far can injected carriers travel through the semiconductor?'),cite('N04','P1956'),
        t('次に、異なる半導体を接するように重ねてみる。電子が取り得るエネルギーの範囲が境界でずれると、電子や正孔が集まりやすい薄い層を設けられる。2000年の物理学賞のうち、アルフョーロフとクレーマーの業績に関わるヘテロ構造である。第1章の青色LEDの論文に戻ると、題名に「ダブルヘテロ構造」とある。発光層の両側の境界が、光る場所を決める役目を果たす。','At an interface between unlike semiconductors the allowed energy bands can shift. The offsets can confine electrons and holes to a thin layer. This is the heterostructure part of the 2000 Physics Prize awarded to Alferov and Kroemer. Return to the title of the blue LED paper. Its double heterostructure uses boundaries on both sides of the active region to help determine where emission occurs.'),cite('P2000','het','N01')],
      [t('超伝導回路は何を通り抜けるのか','Which barrier does a circuit cross?'),
        t('1973年の物理学賞を手がかりに、薄い絶縁膜を挟んだ二つの超伝導体を考えよう。膜は電子にとって障壁になるが、量子力学では反対側に到達する確率がある。接合の両側で超伝導を表す波の位相に差があると、電圧がゼロでも電流が流れ得る。ここで一歩進め、位相差そのものが動くと考えるのが、1985年の実験を読むこつだ。','Start with the 1973 prize and two superconductors separated by an insulating film. Electrons have a finite quantum probability of crossing the barrier. A phase difference between the superconductors can sustain current at zero voltage. To follow the 1985 experiments, treat that phase difference itself as a variable that can move.'),cite('P1973','jj'),
        t('位相差がエネルギーの谷にとどまっている間は電圧が現れない。谷から抜けて動き続けると電圧が生じる。研究者はこの切り替わりを何度も測り、十分に冷やしても残る脱出の確率を調べた。別の実験では、マイクロ波を当てて谷の中のエネルギー準位を探った。2025年の授賞理由に並ぶ「巨視的な量子トンネル」と「エネルギーの量子化」は、それぞれ違うグラフから確かめられる。','The voltage vanishes while the phase is trapped in a potential well. A running phase produces voltage. Repeated switching events established an escape probability that persisted upon cooling. A second experiment probed energy levels in the well with microwaves. Two different graphs therefore support the two parts of the 2025 citation, macroscopic tunnelling and energy quantisation.'),cite('N05','levels','P2025')+' · '+tunnel],
      [t('抵抗が下がった試料を磁場に入れる','A second test for a superconductor'),
        t('1986年、ベドノルツとミュラーが調べたバリウム、ランタン、銅を含む酸化物は、複数の相が混じった焼結体だった。冷やすと30 K台で抵抗率が急に下がり、その変化は最大で約3桁に及んだ。流す電流を大きくすると異常は弱くなった。試料の一部に電流が通りやすい経路がつながれば、全体に占める体積が小さくても端子間の抵抗は大きく変わり得る。','The barium–lanthanum–copper oxide ceramics examined by Bednorz and Müller in 1986 contained several phases. On cooling, resistivity fell by up to about three orders of magnitude, with an onset in the 30 K range. High current density suppressed the effect. A connected path can dominate a transport measurement even when it occupies only a small fraction of a specimen.'),cite('N06'),
        t('そこで効くのが、外から磁場をかけて磁化の応答を測る方法である。続く報告では、0.1 T未満の弱い磁場で、抵抗率が下がり始める温度よりやや低いところで反磁性が現れた。最も高温での変化は33 ± 2 Kだった。電流が試料を横切る条件と、磁場を遮るように電流が巡る条件は異なる。二つの温度のずれにも、粒子どうしのつながりを調べる手がかりがある。','A complementary experiment probes magnetic response. In fields below 0.1 T a follow-up study found diamagnetism slightly below the resistive onset. The highest diamagnetic shift occurred at 33 ± 2 K. A path across a sample and a loop shielding it from a magnetic field impose different connectivity requirements. Their onset temperatures can therefore tell us about contact between grains.'),cite('mag','P1987')],
      [t('炭素60個のかごと、薄い炭素のシート','Carbon cages and carbon sheets'),
        t('炭素原子をいくつ集めると、安定なまとまりができるのか。1985年のKrotoらの実験では、黒鉛にレーザー光を当てて炭素の集団を作り、質量を調べた。凝集する条件を調整すると、炭素原子60個に対応する信号がひときわ強くなった。ここで測定器が教えるのは、どの質量のイオンがどれだけ検出されたかである。','How many carbon atoms make a particularly stable cluster? In 1985 Kroto and colleagues used a laser to vaporise graphite and measured the resulting clusters by mass spectrometry. Adjusting the aggregation conditions brought out an unusually strong signal corresponding to 60 carbon atoms. The instrument reported how many ions appeared at particular mass-to-charge ratios.'),cite('N07','C1996'),
        t('五角形と六角形からなる閉じたかごは、その安定性を説明するために提案された構造だ。対照的に、2004年のNovoselovらは、極めて薄く剥がした炭素のシートに電極を付け、ゲート電圧を変えた。電流を運ぶ主役が電子から正孔へ切り替わる様子を電気測定で追える。同じ炭素でも、フラーレンでは質量分布から安定な分子の形を推定し、グラフェンでは電気伝導の変化から薄いシートの中を動く電荷の性質を探った。','A closed cage of pentagons and hexagons was proposed to explain this stability. In 2004 Novoselov and colleagues attached electrodes to very thin carbon sheets and varied a gate voltage. They could switch the dominant carriers between electrons and holes. Both fullerenes and graphene consist of carbon, yet the key graphs show a mass distribution for one and electrical transport for the other.'),cite('N07','gra','P2010')],
      [t('高分子の鎖を作り、電気を通す','Building chains and making them conduct'),
        t('同じ単位が繰り返しつながる高分子では、鎖から突き出した原子団がどちらを向くかによって、鎖の並びやすさが変わる。1963年の化学賞に関連する例が、ポリプロピレンの立体規則性だ。ナッタの講演には、触媒を選んで側鎖の配置をそろえ、規則的な構造を作るという考え方が登場する。','In a polymer, the orientation of groups sticking out from a chain affects the packing of neighbouring chains. The stereoregularity of polypropylene is one example linked to the 1963 Chemistry Prize. Natta’s lecture explains how a catalyst can direct side-group arrangements and produce regular structures.'),cite('C1963','stereo'),
        t('2000年の化学賞へつながる実験では、鎖を作った後にも手を加えた。白川英樹らは、単結合と二重結合が交互に続くポリアセチレンの薄膜をハロゲンの蒸気にさらした。1977年の論文では、ヨウ素を取り込ませたときの電気伝導率の増加が7桁を超えた。ヨウ素との電荷のやり取りで、鎖に沿って動ける電荷が生じる。増加率を比較するときは、処理前の膜がどれほど電気を通したか、どれだけヨウ素を取り込んだかにも目を向けたい。','In work leading to the 2000 Chemistry Prize, the researchers also intervened after making a chain. Hideki Shirakawa and colleagues exposed films of polyacetylene, with alternating single and double bonds, to halogen vapours. In their 1977 paper iodine increased conductivity by more than seven orders of magnitude. Charge transfer creates mobile charges along a chain. The starting conductivity and the amount of iodine taken up matter when comparing increases.'),cite('N08','dop','C2000')],
      [t('結晶の空洞から水を取り出す','Getting water out of a porous crystal'),
        t('金属イオンを有機分子で橋渡しすると、内部に空間が残る結晶を作れる。金属有機構造体（MOF）でまず確かめたいのは、合成のときに入っていた溶媒を抜いても空間が残るかどうかだ。1999年、LiらはMOF-5から溶媒を取り除いても結晶性が保たれることを単結晶X線回折で確かめた。次の問いは、そこに分子を取り込み、使いたいときに取り出せるかである。','Metal-containing nodes and organic linkers can form porous crystals called metal–organic frameworks, or MOFs. A first test asks whether the pores survive removal of the solvent used in synthesis. In 1999 Li and colleagues used single-crystal X-ray diffraction to show that MOF-5 remained crystalline after solvent removal. Can a guest then be taken up and released on demand?'),cite('N09','mof','C2025'),
        t('採水実験に使われたのは別の骨格を持つMOF-303だ。Songらは太陽光で動く装置で、吸着材1 kg当たり1日にデスバレーで210 g、バークレーで285 gの水を得た。2026年にChenらが報告した密閉試験では、電池の放電時の排熱を脱着に使い、半導体冷却器で水を凝縮させた。脱着60分、吸着30分を16回繰り返し、24時間で6.95 gを回収した。細孔に一度に入る水の量と、装置から一日に取り出せる水の量は、再生に使える熱や繰り返し回数を介してつながっている。','A different framework, MOF-303, was used to harvest water. Song and colleagues collected 210 g in Death Valley and 285 g in Berkeley per kilogram of sorbent per day using sunlight. In a 2026 closed-chamber test, Chen and colleagues used battery discharge heat to release water and a thermoelectric cooler to condense it. Sixteen cycles of 60 min of desorption and 30 min of adsorption yielded 6.95 g in 24 h. Regeneration heat and cycle count connect the amount held in the pores at one time to the amount collected in a day.'),cite('water','chen')],
      [t('鋭い回折点と繰り返しのない構造','Sharp spots without a repeating unit'),
        t('MOFの骨格が保たれたことを、なぜX線で調べられるのか。結晶中の原子で散乱された波は、特定の方向で強め合う。平行な結晶面の間隔をd、入射するX線と面のなす角をθとすると、隣り合う面で散乱した波の道のりの差は2d sin θになる。これが波長λの整数n倍になる条件を示すのがブラッグの式だ。装置で入射方向からの散乱角を読むときは、横軸が2θであることに注意したい。','Why can X-rays reveal whether a framework survives? Waves scattered by atoms reinforce one another in particular directions. For a family of planes separated by d, let θ be the angle of the incident beam to the planes. Waves from neighbouring planes differ in path length by 2d sin θ. Bragg’s law sets this equal to an integer n times the wavelength λ. A diffractometer typically reports 2θ, the angle from the incoming beam.')+bragg,cite('P1914','P1915','bragg'),
        t('では、鋭い回折点があれば、同じ単位を規則正しく繰り返した構造と言えるだろうか。1984年、Shechtmanらはマンガンを原子数で14%含むアルミニウム合金で、鋭い電子回折点が通常の周期結晶では許されない対称性を示すと報告した。目を引くのは十角形に並ぶ点だ。遠くまで秩序が続くことと、ある距離だけ平行移動すると全ての原子が重なることは、区別して検証する必要がある。','Do sharp diffraction spots guarantee a repeating unit? In 1984 Shechtman and colleagues reported sharp electron diffraction spots with symmetry incompatible with an ordinary periodic crystal in aluminium containing 14 atomic percent manganese. The tenfold pattern is striking. Order over long distances and repetition under translation are properties that have to be tested separately.'),cite('N10','quasi','C2011')],
      [t('顕微鏡で明るく見える原子は高い位置にあるか','Do bright atoms sit higher?'),
        t('一枚の電子顕微鏡写真から、奥行きを読み取るのは難しい。1968年、De RosierとKlugは異なる方向からの投影像を使って三次元構造を再構成する方法を示し、細菌に感染するウイルス、T4ファージの尾部の密度分布を求めた。らせん状に繰り返す構造なら、同じ部品が違う向きで写っている。その規則性を手がかりに、二次元像から立体を組み直せる。','Depth is elusive in a single electron micrograph. In 1968 De Rosier and Klug showed how to reconstruct a three-dimensional structure from projections and applied the method to the tail of bacteriophage T4, a virus that infects bacteria. Helical repetition presents copies of a component in different orientations. That symmetry supplies information for recovering the three-dimensional density.'),cite('N11','C1982'),
        t('1986年の物理学賞で評価された走査トンネル顕微鏡では、電流を一定に保つように探針を上下させると、表面の像が得られる。では、明るく写った場所ほど高いのだろうか。まず、鉄を層間に入れた二硫化タンタル（Fe₁/₄TaS₂）の論文で図2a〜cを見比べよう。赤い点で示した欠陥を目印に、同じ二つの位置を追う。試料の電圧を−0.8 Vから＋0.4 Vに変えると、格子の2倍の周期は変わらず、明暗が逆転する。固定した凹凸だけでは説明しにくい。電圧によってトンネル電流に寄与する電子状態が変わり、探針の高さも変わるからだ。水素で覆ったシリコンでも、原子の列が半周期ずれて見える。ただし図2aと2cでは、電流の設定値も2.0 nAと0.4 nAで異なる。電流をそろえ、電圧を元に戻して明暗も戻るか確かめたい。','The scanning tunnelling microscope, recognised by the 1986 Physics Prize, maps a surface by moving a tip up and down to keep the current constant. Must brighter sites sit higher? Start with Fig. 2a–c in the paper on iron intercalated in tantalum disulfide (Fe₁/₄TaS₂). Use the defect marked in red to follow the same two sites. Between −0.8 V and +0.4 V the pattern still repeats every two lattice spacings, yet the sites exchange brightness. Fixed relief alone struggles to explain this. Bias selects which electronic states carry the current, so it also affects the recorded tip height. On hydrogen-terminated silicon, a similar reversal makes rows appear to shift by half a period. Check the caption again. The current setpoint is 2.0 nA in Fig. 2a and 0.4 nA in Fig. 2c. A useful test would be to hold that setpoint fixed and see if the original contrast returns when the bias is restored.'),cite('P1986','stm','feContrast','siContrast')],
      [t('粒径を変え、光の吸収を追う','Size changes what a crystal absorbs'),
        t('第1章で見た青色LEDから、もう一度、色の問題に戻ろう。同じ組成の半導体でも、電子や正孔をナノメートルほどの領域に閉じ込めると、許されるエネルギーが粒子の大きさで変わる。量子ドットと呼ばれる微結晶では、粒子が小さいほど、電子を励起するために高いエネルギーが必要になる。吸収の特徴が短波長側へ移るかどうかは、分光器で検証できる。','Return to the colour question from Chapter 1. Even at fixed composition, confining electrons and holes to a region only nanometres wide makes the allowed energies sensitive to its size. In semiconductor nanocrystals called quantum dots, smaller particles require more energy to excite an electron. A spectrometer can test for the corresponding shift of absorption features to shorter wavelengths.'),cite('dot','C2023'),
        t('1993年のMurrayらの研究では、結晶の核を一斉に作る段階と、その後で結晶を成長させる段階を分け、粒径をそろえた。2023年のノーベル賞解説に収録されたセレン化カドミウムの吸収スペクトルは、直径約1.2〜11.5 nmの試料を比べている。一つの容器に大小の粒子が混じると、それぞれの吸収が重なって山が広がる。合成で粒径の分布を狭めることが、サイズの効果を検証する実験の一部だった。','In 1993 Murray and colleagues separated a brief stage of nucleation from subsequent crystal growth to produce narrow size distributions. The 2023 scientific background compares absorption spectra of cadmium selenide samples about 1.2–11.5 nm in diameter. When a vial contains many sizes, different absorption features overlap. Narrowing the size distribution during synthesis was part of the experiment that isolated the size effect.'),cite('N12','dot')],
      [t('次に読む一枚を選ぶ','Choosing the next graph'),
        t('12の実験をつなげるには、同じ言葉が出てくる二つの図を選ぶとよい。「抵抗」なら、磁場を加えたFe/Cr多層膜と、冷やした銅酸化物がある。どちらも抵抗が下がるが、片方では磁化がそろったこと、もう片方では電流の通り道がつながったことが候補になる。横軸を温度から磁場に替えるとどうなるか。さらに磁化や帯磁率を測れば、どの説明を絞り込めるだろう。','Choose two graphs that share a word. For resistance, compare Fe/Cr in a magnetic field with a cuprate on cooling. The resistance falls in both. Alignment of magnetic layers is one explanation, and a connected conducting path is another. What happens if the horizontal axis changes from temperature to field? Which alternatives can measurements of magnetisation or susceptibility distinguish?'),cite('N03','N06','mag'),
        t('もう一組は「トンネル」だ。顕微鏡では電流が距離に敏感なことを利用して表面を調べる。超伝導回路では、電圧が出るまでの時間や、同じ操作を繰り返したときの切り替わりの分布に注目する。第2章の量子トンネル効果では、1985年の二つの実験で、研究者が温度と電流をどう変えたかを追う。測定器の読みから、回路全体の量子状態を語るまでに、どんな確かめ方が必要だったのかを見ていこう。','Or follow tunnelling. The microscope exploits the sensitivity of current to distance. A superconducting circuit reveals itself in the time to a voltage switch and the distribution of repeated switching events. Chapter 2 follows two experiments from 1985 through their temperature and current settings to see what it took to infer quantum states of an entire circuit.'),cite('stm','N05','levels')]
    ],
    see:[cross('blue-led',t('なぜ青色LEDは難しかったのか？','Why was a blue LED so hard to make?')),cross('lithium-ion-voltage',t('リチウムイオン電池の電圧を決めるのは何か？','What sets lithium-ion cell voltage?')),cross('giant-magnetoresistance',t('磁化の向きでなぜ抵抗が変わるのか？','Why does resistance depend on magnetisation?')),cross('semiconductor-heterostructures',t('半導体の接合からヘテロ構造へ','From semiconductor junctions to heterostructures')),tunnel,cross('cuprate-superconductivity',t('銅酸化物の超伝導をどう確かめるか？','How can we establish superconductivity in cuprates?')),cross('carbon-cages-and-sheets',t('フラーレンとグラフェン、同じ炭素で何が違う？','Fullerenes and graphene, two forms of carbon')),cross('conducting-polymers',t('高分子に電流を流すには何を変えるか？','How can a polymer conduct electricity?')),cross('mof-adsorption',t('金属有機構造体の吸着性能をどう測るか？','How do we measure adsorption in metal–organic frameworks?')),cross('crystals-and-quasicrystals',t('結晶には必ず繰り返しがあるのか？','Must a crystal have a repeating pattern?')),cross('imaging-atoms',t('顕微鏡の明るい点は原子なのか？','Is a bright spot in a microscope image an atom?')),cross('quantum-dot-colour',t('量子ドットはなぜ粒径によって色が変わるのか？','Why does the colour of a quantum dot depend on its size?')),cross('superconductivity',t('超伝導の臨界温度と圧力','Superconductivity and pressure')),cross('battery-mineral-demand',t('電池の正極と鉱物需要','Cathode composition and mineral demand')),cross('nobel-materials',t('物質の常識を変えた発見の目次','All four chapters'))],
    sources:t('年表のテーマ名に続けて原著論文を示します。対応する賞は図2から確認できます。','Each paper is listed under its topic in the timeline. Figure 2 links to the prize records.')+'<br>'+[...experiments.map(([id,,,ja,en])=>t(ja,en)+'　'+refsMap[id]),...Object.entries(refsMap).filter(([k])=>!/^N\d\d$/.test(k)).map(([,v])=>v)].join('<br>')
  }
}
