import {chapterArticle,curve} from './nobel-article.mjs'
import {bars,columns,modes,formula,fraction,sub,sup,digits} from './chapter-figures.mjs'

const e=1.602176634e-19,h=6.62607015e-34
export const faceCounts=n=>[n,3*n/2,12,n/2-10]
export const flightRatio=(n,z=1)=>Math.sqrt(n/(60*z))
export function isotope(n,k,p=.0107){
  let a=(1-p)**n
  for(let i=1;i<=k;i++)a*=((n-i+1)/i)*p/(1-p)
  return a
}
export const sheetN=(v,d=300)=>3.9*8.8541878188e-12*v/(d*1e-9*e)*1e-4
export const fermiMeV=n=>1000*Math.sign(n)*h*1e6*Math.sqrt(Math.PI*Math.abs(n)*1e4)/(2*Math.PI*e)
export const hallKOhm=nu=>h/(nu*e*e)*1e-3
export const landauMeV=(j,b)=>Math.sign(j)*1e9*Math.sqrt(2*e*h*Math.abs(j)*b/(2*Math.PI))/e

// Truncate a regular icosahedron one third of the way along each directed edge.
export function carbonNet(){
  const p=(1+Math.sqrt(5))/2,icosa=[]
  for(const a of [1,-1])for(const b of [p,-p])icosa.push([0,a,b],[b,0,a],[a,b,0])
  const d=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
  const sites=[]
  for(const a of icosa)for(const b of icosa)if(Math.abs(d(a,b)-2)<1e-7)sites.push(a.map((x,i)=>(2*x+b[i])/3))
  const edges=[]
  sites.forEach((a,i)=>sites.slice(0,i).forEach((b,j)=>{if(Math.abs(d(a,b)-2/3)<1e-7)edges.push([i,j])}))
  return {sites,edges}
}
export function cage(){
  const {sites,edges}=carbonNet()
  const pts=sites.map(([x,y,z])=>[x,(y+.5*z)/Math.sqrt(1.25),(z-.5*y)/Math.sqrt(1.25)])
  return edges.map(([i,j])=>{
    const [x,y,z]=pts[i],[u,v,w]=pts[j]
    return `<path opacity="${z+w<0 ? .23 : 1}" d="M${(x*55).toFixed(2)} ${(y*55).toFixed(2)}L${(u*55).toFixed(2)} ${(v*55).toFixed(2)}"/>`
  }).join('')
}
export function honeycomb(){
  let rings=''
  for(let r=-2;r<=2;r++)for(let j=-2;j<=2;j++){
    const x=j*37.5,y=(r+(j%2?.5:0))*25*Math.sqrt(3)
    if(Math.abs(y)>80)continue
    rings+=`<path d="M${x+25} ${y.toFixed(2)}l-12.5 21.65h-25l-12.5-21.65 12.5-21.65h25Z"/>`
  }
  return rings
}
export function carbonForms(ctx){
  const {t}=ctx
  const sources={
    first:['Kroto et al. · Nature 318, 162 (1985), C₆₀: Buckminsterfullerene','https://doi.org/10.1038/318162a0'],
    curl:['R. F. Curl · Nobel Lecture (1996), Figs. 1 and 5, structure and cluster spectra','https://www.nobelprize.org/uploads/2018/06/curl-lecture.pdf'],
    acs:['American Chemical Society · Discovery of Fullerenes, Rice University','https://www.acs.org/education/whatischemistry/landmarks/fullerenes.html'],
    mass:['Iowa State University · Time-of-flight mass spectrometry, p. 6','https://www.cif.iastate.edu/files/inline-files/QTOF%20Manual.pdf#page=6'],
    iso:['CIAAW · Atomic Weight of Carbon, isotope masses and abundances','https://www.ciaaw.org/carbon.htm'],
    euler:['The Classification of 1-Embeddable Fullerenes · trivalent graphs and Euler’s formula','https://etd.ohiolink.edu/acprod/odb_etd/ws/send_file/send?accession=bgsu1180115123&disposition=inline#page=22'],
    shift:['University of California, Santa Barbara · Chemical Shift Referencing','https://nmr.chem.ucsb.edu/protocols/refppm.html'],
    nmr:['Taylor et al. · J. Chem. Soc., Chem. Commun. 1423 (1990), Fig. 3','https://doi.org/10.1039/C39900001423'],
    ged:['Hedberg et al. · Science 254, 410 (1991), gas electron diffraction','https://doi.org/10.1126/science.254.5030.410'],
    oblate:['Zhou et al. · Nat. Commun. 17, 11845 (2026), C₇₂ structure','https://doi.org/10.1038/s41467-026-78886-y'],
    method:['NIST · Resistivity and Hall Measurements, field reversal','https://www.nist.gov/pml/nanoscale-device-characterization-division/popular-links/hall-effect/resistivity-and-hall'],
    fields:['Novoselov et al. · Science 306, 666 (2004), Fig. 2 and gate capacitance','https://doi.org/10.1126/science.1102896'],
    academy:['Royal Swedish Academy of Sciences · Physics 2010, graphene, structure and transport','https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2010.pdf'],
    dirac:['Novoselov et al. · Nature 438, 197 (2005), Fig. 1 and half-integer quantisation','https://doi.org/10.1038/nature04233'],
    berry:['Zhang et al. · Nature 438, 201 (2005), Hall effect and Berry phase','https://doi.org/10.1038/nature04235'],
    fill:['Electronic quantities in two dimensions · arXiv:0811.1212, Table I','https://arxiv.org/pdf/0811.1212#page=14'],
    level:['Evolution of Landau levels into edge states in graphene · Nat. Commun. 4, 1744 (2013)','https://doi.org/10.1038/ncomms2767'],
    double:['Mayorov et al. · Nat. Commun. 17, 2003 (2026), Fig. 1 and low-field measurements','https://doi.org/10.1038/s41467-026-68695-8'],
    network:['Hou et al. · Nature 606, 507 (2022), Figs. 3–4 and bonding in the monolayer','https://doi.org/10.1038/s41586-022-04771-5'],
    constants:['NIST SP 959 · CODATA (2024), e, h and vacuum permittivity','https://physics.nist.gov/cuu/pdf/wallet_2022.pdf']
  }
  const flight=formula('t = L √(m / 2zeU)','<mi>t</mi><mo>=</mo><mi>L</mi><msqrt>'+fraction('<mi>m</mi>','<mn>2</mn><mi>z</mi><mi>e</mi><mi>U</mi>')+'</msqrt>')
  const prob=formula('P(k) = C(N,k) p^k (1−p)^(N−k)','<mi>P</mi><mo>(</mo><mi>k</mi><mo>)</mo><mo>=</mo><mo>(</mo><mfrac linethickness="0"><mi>N</mi><mi>k</mi></mfrac><mo>)</mo><msup><mi>p</mi><mi>k</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo>)</mo></mrow><mrow><mi>N</mi><mo>−</mo><mi>k</mi></mrow></msup>')
  const euler=formula('V − E + F = 2','<mi>V</mi><mo>−</mo><mi>E</mi><mo>+</mo><mi>F</mi><mo>=</mo><mn>2</mn>')
  const gate=formula('n = ε₀ εᵣ (Vg − VD) / (e d)','<mi>n</mi><mo>=</mo>'+fraction(sub('ε','0')+sub('ε','r'),'<mi>e</mi><mi>d</mi>')+'<mo>(</mo>'+sub('V','g')+'<mo>−</mo>'+sub('V','D')+'<mo>)</mo>')
  const ef=formula('EF = ± ℏvF √(π |n|)',sub('E','F')+'<mo>=</mo><mo>±</mo><mi>ℏ</mi>'+sub('v','F')+'<msqrt><mi>π</mi><mo>|</mo><mi>n</mi><mo>|</mo></msqrt>')
  const landau=formula('Eⱼ = sgn(j) vF √(2eℏB |j|)',sub('E','j')+'<mo>=</mo><mi>sgn</mi><mo>(</mo><mi>j</mi><mo>)</mo>'+sub('v','F')+'<msqrt><mn>2</mn><mi>e</mi><mi>ℏ</mi><mi>B</mi><mo>|</mo><mi>j</mi><mo>|</mo></msqrt>')
  const hall=formula('σxy = ± 4 (j + 1/2) e²/h',sub('σ','xy')+'<mo>=</mo><mo>±</mo><mn>4</mn><mo>(</mo><mi>j</mi><mo>+</mo>'+fraction('<mn>1</mn>','<mn>2</mn>')+'<mo>)</mo>'+fraction(sup('e',2),'<mi>h</mi>'))
  const figures=[
    [0,['閉じたかごと、平面に広がる網','A closed cage and a planar net'],
      `<svg viewBox="0 0 456 231" width="100%" role="img" aria-label="${t('切頂二十面体の炭素60個と、蜂の巣格子の一部','A truncated icosahedron and part of a honeycomb lattice')}"><g fill="none" stroke-width="2.2"><g transform="translate(107 99)" stroke="var(--sea)">${cage()}</g><g transform="translate(345 98)" stroke="#c27928">${honeycomb()}</g></g><g fill="currentColor" font-size="17" text-anchor="middle"><text x="107" y="221">C₆₀</text><text x="345" y="221">${t('グラフェン','Graphene')}</text></g></svg>`,
      '左は正二十面体の辺を三等分して作った切頂二十面体。奥の辺を薄くした。右はグラフェンの一部。頂点が炭素原子、線は結合で、距離と結合次数は描き分けていない。','Left, a truncated icosahedron with rear edges faded. Right, a patch of graphene. Vertices denote carbon atoms. Lines show connectivity only.','curl academy'],
    [2,['質量が違っても同時に届くイオン','Different masses, identical flight times'],
      columns([t('イオン','Ion'),'m/z',t('時間比','Time ratio')],[['C₆₀⁺',720,1],['C₇₀⁺',840,digits(flightRatio(70),4)],['C₁₂₀²⁺',720,1]]),
      '全原子が¹²Cの場合の公称質量。C₆₀⁺の飛行時間を1とした理想計算。C₁₂₀²⁺は電荷数の影響を示す仮想例で、1985年の報告に帰属させていない。','Nominal masses for pure carbon-12, normalised to the flight time of C₆₀⁺. The doubly charged ion is a hypothetical example, not an assignment in the 1985 paper.','iso mass'],
    [3,['炭素の同位体が作る隣のピーク','Isotopes give neighbouring peaks'],
      modes('isotopes',t('炭素原子の数','Carbon atoms'),[60,70].map(n=>['C'+n,bars([0,1,2,3,4].map(k=>[''+(12*n+k),100*isotope(n,k),k===1]),55,2,'%')])),
      '横棒は一価イオンの公称m/zごとの確率。¹³Cの割合を1.07%と仮定。¹³Cが5個以上の項は省き、残りを100%に再規格化していない。','Percentage probability at each nominal m/z for singly charged ions, assuming 1.07% carbon-13. Terms above four substitutions are omitted without renormalising.','iso mass'],
    [4,['かごを大きくしても五角形は十二枚','Twelve pentagons even in a larger cage'],
      columns(['C',t('辺','Edges'),t('五角形','Pentagons'),t('六角形','Hexagons')],[60,70,72,84].map(faceCounts)),
      '球面と同じつながり方で各頂点に三辺が集まり、五角形と六角形だけで閉じるときの計算。原子の配置は一意に決まらない。','Counts for a spherical topology with three edges per vertex and only five- and six-sided faces. They do not determine a unique arrangement.','euler curl'],
    [5,['炭素の位置は一種類、結合距離は二種類','One carbon environment, two bond lengths'],
      columns([t('隣り合う環','Rings'),t('辺の数','Edges'),t('距離','Length')],[['5 / 6',60,'1.458(6) Å'],['6 / 6',30,'1.401(10) Å']]),
      'Hedbergらの気体電子回折。正二十面体対称を仮定した熱平均距離。括弧内は原著の末尾桁の不確かさ。辺の本数は構造から数えた。','Thermally averaged distances from gas electron diffraction assuming icosahedral symmetry. Parentheses reproduce the reported uncertainty in the final digits. Edge counts follow from geometry.','ged nmr'],
    [8,['ゲート電圧でフェルミ準位を動かす','Tuning the Fermi level with a gate'],
      modes('oxide',t('酸化膜厚','Oxide thickness'),[300,150].map(d=>{
        const vs=[-40,-10,0,10,40],f=v=>fermiMeV(sheetN(v,d))
        return [d+' nm',curve({name:t('電荷中性点からのフェルミ準位の変化','Fermi energy relative to neutrality'),xTitle:'Vg − VD (V)',yTitle:'EF (meV)',xTicks:[-40,-20,0,20,40],yTicks:[-300,-150,0,150,300],fn:f,marks:vs})+
          columns(['V','n (10¹² cm⁻²)','meV'],vs.map(v=>[v,digits(sheetN(v,d)/1e12,2),digits(f(v),1)]))]
      })),
      '単層の線形分散と平行板容量からの計算。比誘電率3.9、速度10⁶ m/s。正が電子側。150 nmは比較用。熱や電荷の不均一性を無視した。','Parallel-plate and linear-band model with relative permittivity 3.9 and velocity 10⁶ m/s. Positive is the electron side. The 150 nm case is hypothetical. No thermal broadening or inhomogeneity.','fields dirac fill constants'],
    [9,['磁場で変わる準位の間隔','Landau levels as the field changes'],
      modes('magnetic',t('垂直磁場','Perpendicular field'),[1,4,9].map(b=>[b+' T',bars([0,1,2,3,4].map(j=>['j = '+j,landauMeV(j,b),j===1]),225,1,' meV')])),
      '単層の電子側の準位。速度は図6と同じ。棒は中性点からのエネルギーで、隣り合う棒の長さの差が準位間隔。相互作用による分裂は省いた。','Electron branch of ideal monolayer graphene, using the speed in Figure 6. Differences in bar length give level spacings. Interaction-induced splitting is omitted.','level dirac constants'],
    [10,['ホール伝導率と抵抗の読み分け','Hall conductivity and resistance'],
      columns(['|ν|','|σₓᵧ| (e²/h)','|Rₓᵧ| (kΩ)'],[2,6,10,14].map(n=>[n,n,digits(hallKOhm(n),3)])),
      '縦抵抗がゼロになる理想的な単層の台地での絶対値。νは充填率。縦抵抗が残るときは、抵抗率テンソル全体を反転する。','Magnitudes on ideal plateaux with zero longitudinal resistance. ν is the filling factor. Otherwise the full resistivity tensor must be inverted.','dirac berry constants']
  ]
  return chapterArticle(ctx,{sources,figures,
    question:['炭素原子が隣の三つの原子と結び付くと、なぜ丸いかごにも平らなシートにもなるのでしょうか。','How can carbon form both a rounded cage and a flat sheet when each atom bonds to three neighbours?'],
    description:['C₆₀の質量スペクトルとグラフェンの量子ホール効果を起点に、炭素の結合、かごの形、電子が動ける範囲を、回折や電気測定から考えます。','Explore carbon cages and sheets through mass spectra, diffraction, field effects and the quantum Hall effect.'],
    lead:['サッカーボールに似た分子、フラーレンC₆₀は60個の炭素原子からできている。では、その分子を一面に敷き詰め、隣の分子と共有結合でつないだら、グラフェンと同じように電気が流れるだろうか。この問いを実験で確かめたのが、2022年のHouらの研究だ。研究チームはかごの形を残したままC₆₀を平面につなぎ、単層の結晶を取り出した。電気伝導の測定で求めたバンドギャップは約1.6 eV。理想的な単層グラフェンでは、価電子帯と伝導帯がディラック点で接する。どちらも炭素の単層結晶なのに、なぜこれほど電気的な性質が違うのだろう。','If sixty carbon atoms form a football-shaped molecule, would a sheet of such molecules joined by covalent bonds conduct like graphene? Hou and colleagues made just such a crystal in 2022. The cages survived and the isolated monolayer had a transport gap of about 1.6 eV. In ideal graphene the occupied and empty bands touch at the Dirac points. What makes two single layers of carbon so different?','network academy'],
    sections:[
      [['黒鉛を蒸発させると現れたピーク','An unexpected peak in graphite vapour'],
       ['最初の手掛かりは、宇宙に漂う炭素の研究から生まれた。1985年、ハロルド・クロトーとライス大学のロバート・カール、リチャード・スモーリーらは、炭素を多く含む星の周りで長い炭素鎖がどう生まれるかを調べていた。黒鉛の表面に短いレーザーパルスを当てる。蒸発した炭素はヘリウム中で冷え、いくつかの原子が集まったクラスターを作る。研究チームはこれをイオン化し、クラスターの大きさの分布を質量分析計で調べた。','The first clue came from a question about space. In 1985 Harold Kroto joined Robert Curl, Richard Smalley and their colleagues at Rice University to explore how long chains of carbon could form around carbon-rich stars. A short laser pulse vaporised graphite. Carbon cooled and aggregated in helium. The team ionised the clusters and used mass spectrometry to examine the distribution of sizes.','first acs curl'],
       ['カールのノーベル講演の図5には、同じ黒鉛から得た質量スペクトルが並んでいる。ヘリウムの圧力を変えたり、クラスターが衝突を繰り返す小さな容器を取り付けたりすると、ピークの高さが変わった。特定の条件でひときわ目立ったのが炭素原子60個に相当する山だった。原子数がわずかに違うだけで、なぜ60個のクラスターがこれほど多く残るのか。この安定性を説明しようとした研究がフラーレンの発見につながり、三人は1996年のノーベル化学賞を受けた。','Curl’s Nobel lecture compares spectra obtained with different helium pressures and different opportunities for clusters to collide before expansion. The graphite source was the same, yet one peak became particularly prominent under certain conditions. It corresponded to 60 carbon atoms. The discovery of fullerenes, recognised by the 1996 Nobel Prize in Chemistry, began with evidence of unusual stability in a molecule whose shape was still unknown.','curl acs first']],
      [['飛行時間から炭素を数える','Counting carbon atoms by timing a flight'],
       ['質量分析計の横軸には、イオンの質量を原子質量単位で表した値を電荷数で割ったm/zが使われる。飛行時間型の原理を、初速度を無視できるイオンで考えよう。質量m、電荷の大きさzeのイオンを電位差Uで加速すると、得る運動エネルギーはzeUになる。電場のない区間を距離Lだけ飛ぶ時間tは、次のように質量と電荷数の比の平方根に比例する。ここでeは電気素量。飛行時間を正確に比べるには、イオンが飛び始める時刻をそろえる必要がある。','The horizontal axis in mass spectrometry is mass divided by charge number, m/z. Consider an ion of mass m and charge magnitude ze starting with negligible speed. Acceleration through a potential U gives it kinetic energy zeU, where e is the elementary charge. Its flight time t over a field-free distance L scales with the square root of the mass-to-charge ratio. A well-defined start time is essential.','mass constants',flight],
       ['炭素の安定同位体のうち、¹²Cの質量は定義によってちょうど12 uである。すべて¹²Cからなる一価のC₆₀イオンなら、公称質量を使ったm/zは720。C₇₀は840で、同じ装置を飛ぶ時間は約8%しか延びない。しかも、質量も電荷数も二倍になったイオンなら、元と同じ時刻に着く。質量から原子数を読むときには、どの元素でできているかと、何価のイオンを測ったのかという二つの情報が必要になる。','Carbon-12 has a mass of exactly 12 u by definition. With only this isotope, the nominal m/z values of singly charged C₆₀ and C₇₀ are 720 and 840. The heavier ion takes only about 8% longer to arrive. An ion with twice the original mass and twice its charge would arrive at the same time. Inferring atom counts depends on both elemental composition and charge state.','iso mass']],
      [['隣のピークも炭素原子60個で説明できる','Does the next peak mean one more carbon?'],
       ['m/zが720のピークのすぐ隣、721にもピークが見えたら、何が増えたのだろう。炭素原子が一個増えれば、ずれは約12になる。ここで考えたいのは、質量が約13 uの¹³Cが一個だけ混じる可能性だ。天然の試料で¹³Cの割合は一定ではない。国際純正・応用化学連合の委員会が示す範囲は0.96〜1.16%。その中から例として1.07%を選び、これをpと置く。各位置に入る同位体が独立に決まるなら、N個のうちk個が¹³Cになる確率は二項分布で表せる。','A peak at 721 sits one nominal mass unit above 720. Adding another carbon atom would shift the peak by about twelve units. One carbon-13 atom is a possible explanation for a shift of one. The abundance interval given by CIAAW is 0.96–1.16%. Choose p = 1.07% for illustration. If isotopes are sampled independently, the probability of k carbon-13 atoms among N atoms follows a binomial distribution.','iso mass',prob],
       ['右辺でNとkを縦に並べた記号は、重い炭素が入る位置の選び方が何通りあるかを表す。C₆₀では、全原子が¹²Cの確率が約52%、¹³Cが一個だけの確率は約34%にもなる。個々の原子ではまれな同位体が、分子の集団では目立つ。図3でC₇₀に切り替えると、最初の二本の棒の長さの差が縮まる。実際のスペクトルには別の組成のイオンも重なり得るから、ピークを一つだけ見るより、隣り合うピークの間隔と相対強度が予想に合うかを調べる方が確かだ。','The binomial coefficient counts the possible positions for the heavier atoms. About 52% of the C₆₀ molecules contain only carbon-12, while about 34% contain a single carbon-13. A rare isotope becomes conspicuous in an ensemble of molecules. Switch Figure 3 to C₇₀ and the first two bars draw closer in height. Other ions may overlap in a real spectrum, so testing spacing and relative intensities together gives a stronger assignment.','iso mass']],
      [['五角形を十二枚使う理由','Why exactly twelve pentagons?'],
       ['原子数が分かっても、60個を輪につないだのか、かごにしたのかは決まらない。構造の候補に条件を付けよう。一つの炭素原子が隣接する三つの炭素原子と結合し、五角形と六角形だけで、穴の開いていない球の表面を覆うとする。ここでいう穴はドーナツの中央を貫くような穴である。頂点数をV、辺の数をE、面の数をFと書くと、曲面のへこみや出っ張りに左右されないオイラーの多面体公式が使える。','Sixty atoms might form a ring or a cage. Impose three conditions on the cage. Every vertex has three neighbours, the only faces are pentagons and hexagons, and the surface has the topology of a sphere with no handle through it. Euler’s formula relates the numbers of vertices V, edges E and faces F independently of any dents or bulges.','euler curl',euler],
       ['一本の辺は両端で二度数えるので、3V＝2Eとなる。五角形をP枚、六角形をH枚とすれば、各面の周りを歩いて数えた辺の総数も、境界を二度ずつ通るから5P＋6H＝2Eだ。F＝P＋Hとともに上式に代入すると、六角形の数が消えてP＝12が残る。平面では正六角形の内角120度が三つ集まって一周する。その一つを内角108度の正五角形に替えると12度足りない。紙で模型を組むと、この差が網を曲げる。','Counting both ends of every edge gives 3V = 2E. With P pentagons and H hexagons, counting around the faces gives 5P + 6H = 2E, since each edge borders two faces. Substitute these identities and F = P + H into Euler’s formula. H cancels and P = 12 remains. Three regular hexagons meet at 120° each. Replace one by a pentagon with a 108° corner and a 12° deficit bends the model out of the plane.','euler curl']],
      [['NMRでは一種類、回折では二種類','One environment in NMR, two distances in diffraction'],
       ['五角形どうしが辺を共有しないようにC₆₀を組むと、サッカーボールでおなじみの切頂二十面体になる。どの炭素から出発しても、一つの五角形と二つの六角形に囲まれている。この構造なら、溶液中で分子が自由に回転しているとき、どの位置の炭素核も同じ周波数で共鳴するはずだ。基準物質からの共鳴周波数のずれを、測定周波数に対して百万分率で表したものが化学シフトである。1990年にTaylorらが分離した試料の¹³C核磁気共鳴（NMR）スペクトルには、C₆₀で約143 ppmに一本、C₇₀では五本の主な信号が現れた。','Keeping pentagons apart in C₆₀ gives the familiar truncated icosahedron. Each carbon lies at the meeting of a pentagon and two hexagons. All sites should resonate at the same frequency in a freely tumbling molecule in solution. The shift relative to a reference, divided by the operating frequency, is reported in parts per million. In 1990 Taylor and colleagues separated the molecules and recorded carbon-13 nuclear magnetic resonance spectra. C₆₀ showed one principal line near 143 ppm, C₇₀ five.','nmr curl shift'],
       ['一方、一本の辺に注目すると、五角形と六角形の境にある辺と、六角形二枚に挟まれた辺がある。1991年、HedbergらはC₆₀を気化し、電子線を当てて散乱の強さを測った。分子の対称性を仮定し、原子間距離を変えて回折パターンに合わせると、二種類の長さが得られた。図5の差は0.057 Å。長い方の結合は、十二枚の五角形の周りを一周ずつたどれば数えられる。五角形は辺を共有しないから重複がなく、合計60本。残る30本が短い結合だ。どの炭素にも長い結合が二本、短い結合が一本集まる。NMRでは炭素の置かれた環境を、回折では原子間の距離を見ていたのだ。','There are nevertheless two kinds of edge. One separates a pentagon from a hexagon, the other two hexagons. In 1991 Hedberg and colleagues vaporised C₆₀ and fitted electron diffraction intensities under an assumption of icosahedral symmetry. The refined distances differ by 0.057 Å. Counting five edges around each of twelve isolated pentagons gives 60 long bonds without double counting. The remaining 30 are short. Every carbon has two long bonds and one short one. NMR tests the site environment, whereas diffraction distinguishes distances.','ged nmr']],
      [['扁平なかごを作るC₇₂','How far can a cage depart from a sphere?'],
       ['五角形を十二枚使うという条件は、かごの縦横の長さには触れていない。2026年、Zhouらが単離を報告したC₇₂はその好例だ。炭素数が60から96までの範囲で、五角形が互いに辺を共有しないかごのうち、C₇₂の分子をそのまま取り出すことが長く課題だった。単結晶X線回折と¹³C NMRから決めた構造は、六回対称の回転軸を持ち、点群はD₆dで、短軸の長さはわずか5.79 Åだった。','The rule of twelve says nothing about the aspect ratio. In 2026 Zhou and colleagues reported pristine C₇₂, a long-missing member of the isolated-pentagon cages in the C₆₀–C₉₆ range. Single-crystal X-ray diffraction and carbon-13 NMR established a flattened structure of point group D₆d with a minor axis only 5.79 Å long.','oblate euler'],
       ['質量分析でC₇₂に対応する山が見えたとしても、どこに五角形があり、どれだけ扁平かまでは読み取れない。対称性に敏感なNMRと、距離や角度を与える回折を組み合わせる意味がここにある。では、かごを閉じるという条件を外し、六角形がどこまでも続く一枚の網にしたらどうなるか。今度は、電極にかける電圧を変えることで、網の中で電流を運ぶ電子や正孔の数を調整できる。','A mass peak for C₇₂ alone could locate neither its pentagons nor its short axis. NMR tests the equivalence of sites while diffraction constrains distances and angles. Remove the requirement of closure and extend a network of hexagons into a sheet. Now electrodes can control the electronic population over the entire region between contacts.','oblate fields']],
      [['原子一層のグラフェンを見つける','Finding a single atomic layer'],
       ['黒鉛から粘着テープで薄片を剥がす。この操作以上に厄介なのは、厚さの異なる無数の破片から一層だけのものを見つけることだった。アンドレ・ガイムとコンスタンチン・ノボセロフらは、表面に酸化膜を付けたシリコン基板を使った。空気と薄膜の境界や酸化膜の下で反射した光が干渉すると、炭素が一層ある場所と裸の基板とで反射光の強さに差が生じる。酸化膜の厚さが、顕微鏡で薄片を探すときの見やすさを左右する。','Peeling flakes from graphite with adhesive tape left a harder task. How could one pick out a monolayer among countless thicker pieces? Andre Geim, Konstantin Novoselov and colleagues used silicon coated with oxide. Light reflected at different interfaces interferes. One layer of carbon changes the reflected intensity relative to the bare substrate. The oxide thickness influences how readily a flake can be located under an optical microscope.','academy fields'],
       ['薄片を見つけるのに使った基板は、電気測定でも役に立つ。導電性のシリコンと炭素の薄片が二枚の電極、間の酸化膜が絶縁体となり、コンデンサーを作るからだ。2004年の論文には、厚さ300 nmの酸化膜を使い、ゲート電圧を変えながら薄片の抵抗率とホール係数を測ったデータがある。二つの量を同じ電圧軸で追うのが肝心だ。抵抗の大小からは、電流を運ぶ電荷の符号は分からない。磁場の向きを反転して横方向の電圧を比較すれば、符号が反転する成分だけを取り出し、電圧端子の位置のずれで紛れ込む縦方向の電圧と区別できる。薄い黒鉛の実験を出発点に、一層で際立つ電子の性質の研究が進んだ。二人はグラフェンに関する実験で2010年のノーベル物理学賞を受けた。','The substrate also serves an electrical purpose. Conducting silicon and the flake form the plates of a capacitor separated by insulating oxide. The 2004 report shows resistivity and Hall coefficient in thin flakes as the gate voltage was swept across a 300 nm oxide. Resistance alone cannot tell the sign of the carriers. Reversing the magnetic field isolates the odd transverse voltage, suppressing longitudinal pickup from misaligned probes. Those experiments on thin graphite led to studies of properties specific to monolayers. Geim and Novoselov shared the 2010 Nobel Prize in Physics for their experiments on graphene.','fields academy method']],
      [['ゲートの電圧をエネルギーに換算する','From gate voltage to electron energy'],
       ['抵抗が最も大きくなる付近で、磁場をかけたときに電流と直角に生じるホール電圧の符号が変わる。電荷を運ぶ主役が正孔から電子へ交代するためだ。交代する電荷中性点のゲート電圧をV<sub>D</sub>とし、電子が余る側を正とする面密度nを考える。平行板近似では、酸化膜の厚さd、真空の誘電率ε₀、酸化膜の比誘電率εᵣを使って次のように書ける。中性点を引くのは、基板や吸着分子の影響で電圧ゼロと中性点が必ずしも重ならないからだ。','Near the resistance maximum, the Hall voltage measured transverse to the current in a magnetic field changes sign. Holes give way to electrons as the dominant carriers. Write V<sub>D</sub> for the gate voltage at neutrality, and count excess electrons as a positive sheet density n. The parallel-plate estimate uses oxide thickness d, vacuum permittivity ε₀ and relative permittivity εᵣ. Charge on the substrate or adsorbates can shift neutrality away from zero applied voltage.','fields dirac constants',gate],
       ['300 nmの酸化膜なら電圧1 V当たり約7.2 × 10¹⁰ cm⁻²。2005年の単層の実験でホール係数から得た約7.3 × 10¹⁰ cm⁻²/Vに近い。単層では、ディラック点に近い電子のエネルギーが波数にほぼ比例する。スピン二通りと、バンドが接する互いに異なる二つの谷を数えると、占有する円の半径に当たるフェルミ波数は√(π|n|)となる。比例定数に換算プランク定数ℏとフェルミ速度v<sub>F</sub>の積を使い、電子側で正、正孔側で負の符号を選ぶ。','At 300 nm this gives about 7.2 × 10¹⁰ cm⁻² per volt, close to the 7.3 × 10¹⁰ measured from the Hall coefficient in the 2005 monolayer work. Near a Dirac point, energy is almost linear in wave number. Counting two spins and two inequivalent valleys gives a Fermi circle of radius √(π|n|). Multiply by the reduced Planck constant ℏ and the Fermi velocity to obtain the energy, positive on the electron side and negative for holes.','dirac fill constants',ef]],
      [['等間隔に並ばないランダウ準位','Uneven spacing in a magnetic field'],
       ['図6で酸化膜を300 nmにし、中性点からの電圧を10 Vから40 Vへ増やす。電子の面密度は四倍だが、フェルミ準位の変化は約99 meVから約198 meVへと二倍にしかならない。波数空間で半径を二倍にすると、円の面積が四倍になるためだ。反対に、電圧を掃引しながら別の手段でフェルミ準位を測れば、エネルギーと波数の関係を調べられる。ただし中性点のすぐ近くでは、場所による電子密度のむらが無視できず、単一種類の電荷を仮定するホール測定から密度を求めるのは難しい。','In Figure 6 use a 300 nm oxide and increase the offset from 10 to 40 V. The density quadruples, yet the Fermi energy only doubles from about 99 to about 198 meV. Doubling the radius in reciprocal space quadruples the area. Close to neutrality, spatial variations in charge density can leave both holes and electrons present. Converting a Hall measurement to density under a single-carrier assumption then becomes unreliable.','fields dirac fill double'],
       ['電子のエネルギーの並びには、膜に垂直な磁束密度Bを加えるともう一つ特徴が現れる。磁場で曲げられた電子の軌道には、波の位相が一周して元に戻れるという条件が付く。許されたエネルギーをランダウ準位という。理想的な単層では整数jで準位に番号を付けると、ゼロ番がちょうど中性点に残る。正の番号は電子側、負の番号は正孔側に対応し、sgnはその符号を返す。図7では磁場を四倍にしても、ゼロ番から一番までの間隔は二倍にしかならない。','A perpendicular induction B reveals another signature. As a magnetic field bends the orbit, the wave must return with a consistent phase. The allowed energies form Landau levels. Label them with an integer j. The zeroth level stays at neutrality, with positive and negative indices for the electron and hole branches. Here sgn gives the sign. In Figure 7 quadrupling the field only doubles the separation between levels zero and one.','level dirac berry',landau]],
      [['ホール伝導率に現れる2、6、10の階段','Why the Hall sequence begins at two'],
       ['2005年、ノボセロフらとZhangらの二つのグループが、独立に単層グラフェンのホール測定を報告した。磁場をかけたまま電子の密度を変えると、ホール伝導率がほとんど動かない区間が階段状に現れる。各準位にはスピンと谷の組み合わせが四つある。段差は電気伝導の単位e²/hの四倍だが、中性点にあるゼロ番の準位を電子と正孔が分け合うため、中性点の両隣でホール伝導率は±2e²/hになる。下式のjは0以上の整数である。','In 2005 Novoselov and colleagues and, independently, Zhang and colleagues in Philip Kim’s group reported Hall measurements on graphene. Varying density at fixed field gives plateaux of nearly constant Hall conductivity. The two spins and two valleys give steps of four units of e²/h. The zero level is shared between the electron and hole branches, so the plateaux next to neutrality start at plus and minus two units. Here j is a nonnegative integer.','dirac berry academy',hall],
       ['第2章で電流を決めるために使った量子ホール抵抗h/(2e²)は、図8の最初の行にも登場する。抵抗の値が一つ合っただけでは、電子がグラフェン中を動いたことの証明にはならない。半導体の界面に作った二次元電子系でも同じ値が現れるからだ。グラフェンの手掛かりは、次が6、その次が10と続く一連の段と、その並びが正孔側にも現れることにある。質量スペクトルの一本の山から形が決まらなかった事情とよく似ている。','The resistance h/(2e²) used to set a current in the preceding chapter also appears in the first row of Figure 8. That one value cannot identify graphene. A two-dimensional electron system at a semiconductor interface can give the very same resistance. The sequence continuing to 6 and 10, and the corresponding plateaux for holes, carry the extra information. A single mass peak posed a similar problem at the start of the article.','dirac berry academy']],
      [['わずか2ミリテスラで見えた兆候','A signature at just two millitesla'],
       ['2026年、Mayorovらが報告した実験では、磁場を0.002 Tまで弱くしても整数量子ホール効果の特徴が見えた。試料の断面を原著の図1で確かめておこう。二枚のグラフェンの間に絶縁体の六方晶窒化ホウ素を数層だけ挟み、外側も保護した構造だ。隣のグラフェンで電荷が再分布し、荷電不純物のつくる電位のむらを和らげる。この遮蔽が、密度の低い領域でも電子の動きを追ううえで役に立つ。','In 2026 Mayorov and colleagues reported integer quantum Hall signatures down to 0.002 T. Figure 1 of their paper shows the key geometry. A few insulating layers of hexagonal boron nitride separate two encapsulated graphene sheets. Charges in a neighbouring sheet redistribute to smooth potential fluctuations from charged impurities. This screening helps to resolve transport at very low densities.','double'],
       ['ランダウ準位の式から見積もると、理想的な孤立単層のゼロ番と一番の準位の間隔は、1 Tで約36 meV、0.002 Tでは約1.6 meVしかない。準位の幅が広がれば、隣の準位と重なって段を見分けにくくなる。弱い磁場で量子化の兆候が残ることは、試料の乱れを評価する一つの手掛かりになる。ただしこの試料では二枚とも電極につながる。測定された全体の充填率に図8に示した単層の数列を機械的に当てはめることはできない。','For a hypothetical isolated sheet the gap from level zero to one is about 36 meV at 1 T and only 1.6 meV at 0.002 T. Disorder broadens the levels, so seeing quantisation at low field tells us something about the sample quality. In the actual devices both sheets are contacted. Their total filling factor cannot be read directly from the single-sheet sequence in Figure 8.','double level constants']],
      [['かごをつないでもグラフェンにならない理由','Why joining cages gives a different sheet'],
       ['冒頭の結晶に戻ろう。グラフェンでは、面内の三つの結合に加えて、面の上下に伸びる軌道が隣の炭素の軌道と重なり、電子の動けるπ電子系が面全体に広がる。C₆₀をつないだ結晶では、かごと隣のかごを共有結合で連結するために、一部の炭素の結合相手が三つから四つに増える。Houらが研究した擬六方晶の単層では、かご一個当たり60個のうち、π電子系に参加する炭素を52個と数えている。','Return to the fullerene crystal. In graphene the orbitals projecting above and below the plane overlap with those of neighbouring carbon atoms to form an extended π system. Joining fullerene cages adds a fourth neighbour to some carbon sites. In the quasi-hexagonal monolayer studied by Hou and colleagues, the authors count 52 of the 60 carbon atoms per cage as retaining π states.','network academy'],
       ['網目が平面に続いていることと、電子が同じように網目を渡れることは別の問題だ。約1.6 eVという値を炭素八個の差から計算することはできない。残る軌道の向き、隣のかごとの重なり、結晶の対称性まで知る必要がある。実際、原著の図4には、同じシートでも面内の向きによって電気伝導率が異なることが示されている。かごをつなぐ結合の違いが、電子が進む方向の違いとなって現れる。次の記事ではこの問いを一本の高分子鎖に移し、鎖に沿う電子と、隣の鎖へ移る電子を追う。','Connectivity of the sheet alone cannot specify electronic motion. Counting eight sites lost to the π network cannot predict a gap of 1.6 eV. Orbital orientation, overlap between cages and symmetry also matter. Indeed, Figure 4 of the original study shows that conductivity depends on direction even within the same sheet, a signature of the anisotropic network between the cages. The next article asks what lets charge move along one polymer chain and across to another.','network']]
    ],
    see:[['nobel','量子ホール抵抗で電流を決める','Setting current with a quantum Hall resistance'],['title-trends','グラフェンとMXeneの論文数','Publication trends for graphene and MXenes'],['https://ai.bussei.jp/transport','Data &amp; AI · 磁気抵抗とホール効果','Data &amp; AI · Hall effect (Japanese)'],['https://review.bussei.jp/topic/2612/2026-12-28_rhombohedral-graphene-spin-gap-splitting','Review · 五層グラフェンの光学ギャップ','Review · Optical gaps in five-layer graphene (Japanese)']]
  })
}
