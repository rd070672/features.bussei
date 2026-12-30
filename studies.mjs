import {transitions,prizeURL} from './physics.mjs'
export function studies(en,t,link,notes,app){
  const related=(id,ja,eng)=>link((en?'/en/':'/')+id+'/',t(ja,eng))
  const wire=related('wire','銅線とアルミ線','Copper and aluminium wire')
  const thermal=related('thermal','低温の熱伝導率','Thermal conductivity at low temperatures')
  const superconductivity=related('superconductivity','超伝導と圧力','Superconductivity and pressure')
  const nobel=related('nobel','ノーベル賞とトンネル効果','Nobel Prizes and tunnelling')
  const cu=link('https://www.mdpi.com/1996-1073/19/24/6019','Stamoulis et al. · Energies 19 (2026) 6019, Table 5')
  const weld=link('https://www.mdpi.com/1996-1944/19/24/5465','Qiu et al. · Materials 19 (2026) 5465, Al/Cu USW, discussion of ref. 152')
  const fits=link('https://pypi.org/project/cryoheatflow/1.1.0/','CryoHeatFlow 1.1.0 (2026) · conductivity.py, NIST fits')
  const rrr=link('https://www.mdpi.com/2226-4310/11/3/177','Neumann &amp; Brchnelova · Aerospace 11 (2024) 177, cryopump model')
  const scattering=link('https://doi.org/10.1002/cmt2.70061','Zhu et al. · cMat (2026), thermal transport in copper alloys')
  const cryo=link('https://themacs-engineering.com/wp-content/uploads/2025/05/Mesure-de-la-conductivite-thermique-du-cuivre-en-condition-cryogeniques-en-GB.pdf','Monchau · THEMACS (2025), pp. 1–3')
  const papers=(...keys)=>keys.map(k=>link('https://doi.org/'+transitions[k][5],transitions[k][4])).join(' · ')
  const tcRefs=papers('mg','ybc','s3','la')
  const prize=(...years)=>years.map(y=>link(prizeURL(y),'Nobel Prize in Physics · '+y)).join(' · ')
  const academy=link('https://www.nobelprize.org/uploads/2025/10/press-physicsprize2025.pdf#page=1',t('スウェーデン王立科学アカデミー 2025年10月7日、p. 1','Royal Swedish Academy of Sciences · 7 October 2025, p. 1'))
  const circuit=link('https://doi.org/10.1103/PhysRevLett.55.1543','Martinis et al. · Phys. Rev. Lett. 55 (1985), 1543')+' · '+link('https://doi.org/10.1103/PhysRevLett.55.1908','Devoret et al. · Phys. Rev. Lett. 55 (1985), 1908')
  const lab=link('https://www.nature.com/articles/s41586-023-06734-w','Szymanski et al. · Nature 624 (2023), Fig. 2 '+t('（訂正後）','(corrected)'))
  const fix=link('https://www.nature.com/articles/s41586-025-09992-y','Szymanski et al. · Author Correction, Nature 650 (2026), E1')
  const gnome=link('https://www.nature.com/articles/s41586-023-06735-9','Merchant et al. · Nature 624 (2023), Fig. 1b–c')
  const blog=link('https://deepmind.google/blog/millions-of-new-materials-discovered-with-deep-learning/','Google DeepMind · 29 Nov 2023')
  return {
    wire:{
      description:t('同じ直流抵抗ならアルミ線の質量は銅線の約51%。20℃での抵抗率と密度から断面積と直径、材料費の分岐点を求め、電池の接合部で生じる発熱を考える。','Match resistance, area or mass for copper and aluminium conductors at 20 °C, then compare geometry, metal costs and heating at battery joints.'),
      question:t('抵抗をそろえるためにアルミ線を太くしても、銅線より軽いのか。','Does aluminium keep its weight advantage once it is thick enough to match copper’s resistance?'),
      lead:t('長さ100 m、断面積10 mm²の銅線をアルミ線に置き換える。20℃で直流抵抗を0.168 Ωに保つには、アルミ線の断面積を約16.8 mm²まで増やす必要がある。それでも導体の質量は8.96 kgから約4.53 kgになる。軽量化と引き換えに必要になるのは、線を通すための空間だ。','A 100 m copper wire with a cross-section of 10 mm² has a resistance of 0.168 Ω at 20 °C. To match it, aluminium needs about 16.8 mm². Even with the extra metal the conductor mass falls from 8.96 to 4.53 kg. What does that saving cost in space along the cable route?'),
      refs:cu,
      figure:t('抵抗・断面積・質量のどれをそろえる？','What changes when you hold resistance, area or mass constant?'),
      guide:t('銅線の断面積と両方の線に共通の長さを決め、比較条件を切り替える。二つの円の面積は、それぞれの導体の断面積に比例する。','Set the copper cross-section and the length of both wires. Choose which quantity to match. The areas of the two circles are proportional to the conductor cross-sections.'),
      caption:t('20℃の一様な丸線について、導体部分のみを計算。被覆、より線のねじれ、端子、通電による温度上昇を除いた。抵抗率と密度は表5の代表値を使った。','Uniform round conductors at 20 °C, using representative values in Table 5. The model excludes insulation, strand lay, terminations and temperature rise.'),
      credit:cu,
      sections:[
        [t('断面積は68%増えても、直径は30%増','68% more area takes 30% more diameter'),
         t('長さ L、断面積 A の線の抵抗は R = ρL/A で決まる。Stamoulisらの表5から、抵抗率 ρ は銅に0.0168、アルミに0.0282 Ω·mm²/mを使った。図で「断面積」をそろえると、100 m、10 mm²のアルミ線は0.282 Ωになる。同じ電流を流したときの発熱量も、単位時間あたり約1.68倍だ。','For a conductor of length L and area A the resistance is R = ρL/A. Table 5 gives resistivities of 0.0168 and 0.0282 Ω·mm²/m for copper and aluminium respectively, after unit conversion. Match area at 10 mm² and the 100 m aluminium wire measures 0.282 Ω in the model. At a given current, Joule heating rises in proportion to resistance.'),
         cu,
         t('「直流抵抗」をそろえると、必要な面積の比は抵抗率の比と等しくなる。円の面積は直径の二乗に比例するため、直径の比はその平方根で約1.30。丸線の直径は3.57 mmから4.62 mmに増える。仮に通せる裸線の直径が4 mmまでなら、この置き換えはできない。','At equal resistance the ratio of areas is the ratio of resistivities. For a round wire the diameter scales with the square root of area, giving a factor of 1.30. The diameters are 3.57 and 4.62 mm. A hypothetical opening 4 mm across would admit the bare copper conductor but would rule out this aluminium replacement.'),
         cu],
        [t('質量と材料費の分岐点を求める','From weight savings to a break-even price'),
         t('1 mm²の線を1 m切り出すと、体積はちょうど1 cm³になる。密度は銅が8.96、アルミが約2.70 g/cm³。アルミ線の断面積が約1.68倍になっても、質量比は1.68×2.70/8.96で約0.51にとどまる。線の長さを変えても、この比は変わらない。','A one-metre length of wire with an area of 1 mm² occupies exactly 1 cm³. Copper has a density of 8.96 g/cm³ and aluminium about 2.70 g/cm³. Multiply the area ratio of 1.68 by 2.70/8.96 to obtain a mass ratio near 0.51. Changing both lengths by the same factor cancels out of this ratio.'),
         cu,
         t('材料費を質量と単価の積とすれば、両者の価格が釣り合うアルミの単価は、銅の約1.98倍だ。これは市場価格の予測ではない。例えば同じ金属価格でも、端子の変更や接合工程の追加にいくら掛かるかによって、配線全体での節約額は変わる。','Metal cost is mass times price per kilogram. The two conductors would cost the same if aluminium sold for about 1.98 times the price of copper per kilogram. This is a break-even condition. For an installed cable, changing the terminals or adding a joining step changes the saving even at fixed metal prices.'),
         cu+' · '+weld],
        [t('電池の接合部では、どこで電圧を測ったか','Where were the voltage probes?'),
         t('電池のタブと電流をまとめる板（バスバー）をつなぐ部分では、局所的な発熱も問題になる。Qiuらが整理したアルミと銅の超音波接合の例では、引張荷重を加えたまま200 Aを5分間流した。荷重0 Nと750 Nで、試験終了時の抵抗はそれぞれ約119 µΩと100 µΩだった。','At a battery tab welded to a busbar, heat can be concentrated in a short length. Qiu and colleagues describe an ultrasonic aluminium–copper joint tested under tension at 200 A for five minutes. Final resistances were about 119 µΩ at zero tensile load and 100 µΩ at 750 N.'),
         weld,
         t('発熱の電力 I²R に換算すると約4.76 Wと4.00 Wになる。電圧端子の間隔は20 mmで、その区間の母材の抵抗も含む。接合界面だけの寄与を見積もるには、同じ温度で測った母材の電圧降下を差し引き、端子の位置も記録したい。','Using I²R gives 4.76 and 4.00 W for the measured span. The voltage probes were 20 mm apart, so the result includes base metal on either side of the interface. Estimating the interface contribution would require recording probe positions and subtracting the base metal voltage drop at the same temperature.'),
         weld]
      ],see:[thermal,related('atlas','銅の採掘と精製','Copper mining and refining'),notes('29-cu','Cu'),notes('13-al','Al'),app('tools','tools/electromagnetics',t('Tools · 電磁界','Tools · Electromagnetics'))],sources:cu+' · '+weld
    },
    thermal:{
      description:t('残留抵抗比が50と100の銅、6061-T6アルミ合金、ステンレス鋼の熱伝導率を4〜300 Kで比較。室温から低温部へ伝わる熱量を温度積分で計算する。','Compare copper at two residual resistivity ratios, aluminium and stainless steel at 4–300 K. Integrate thermal conductivity to estimate heat flow into a cold stage.'),
      question:t('10 Kで熱伝導率が2倍の銅を使うと、室温から流れ込む熱も2倍になるのか。','If one copper conducts twice as well at 10 K, does it carry twice as much heat from room temperature?'),
      lead:t('10 Kでの銅の熱伝導率は、残留抵抗比が100なら約1,540 W/(m·K)、50なら約778 W/(m·K)だ。同じ形の棒の両端を300 Kと10 Kに保つと、棒を伝わる熱の比は約1.19に縮まる。冷凍機にかかる熱負荷を知るには、棒の途中の温度にも目を向ける必要がある。','At 10 K two grades of copper have thermal conductivities of about 1,540 and 778 W/(m·K). Yet identical rods made from them carry heat in a ratio of just 1.19 when their ends are held at 300 and 10 K. Estimating the load on the refrigerator requires looking at temperatures along the rod.'),
      refs:fits,
      figure:t('4〜300 Kの熱伝導率と侵入熱','Thermal conductivity and heat leak from 4 to 300 K'),
      guide:t('低温端を10 Kに合わせ、銅の残留抵抗比（RRR）を切り替えよう。両対数グラフは各温度での熱伝導率、図に添えた侵入熱は高温端を300 Kに固定した計算値だ。','Set the cold end to 10 K and switch between copper grades. The log–log plot gives local conductivity. Heat leak is calculated with the warm end at 300 K.'),
      caption:t('CryoHeatFlow 1.1.0が収録する既存のNIST近似式を共通範囲で評価した。2026年はソフトウェアの公開年。侵入熱は断面積1 mm²、長さ100 mmの一様な棒の定常伝導を仮定し、0.25 K刻みの台形則で求めた。','Existing NIST fits as distributed in CryoHeatFlow 1.1.0, released in 2026. Steady conduction along a uniform 1 mm² rod 100 mm long is integrated by trapezoids at 0.25 K intervals.'),
      credit:fits,
      sections:[
        [t('銅の曲線を分ける残留抵抗比','What distinguishes the two copper curves?'),
         t('残留抵抗比（RRR）は、室温の電気抵抗率を極低温で残る抵抗率で割った値だ。室温の抵抗率が同じなら、RRRが100の銅の残留抵抗率は、50の銅の半分になる。低温で電子がどれだけ散乱されやすいかを、電気抵抗の比から見ている。','The residual resistivity ratio (RRR) divides room-temperature electrical resistivity by its residual value near zero kelvin. For specimens with the same room-temperature resistivity, RRR 100 implies half the residual resistivity of RRR 50. The latter reflects how readily electrons scatter in the cold metal.'),
         rrr,
         t('銅では電子が熱も運ぶ。温度が下がると格子振動による散乱が弱まり、不純物や格子欠陥による散乱の差が効いてくる。図の銅の2曲線は300 Kでは約396と392 W/(m·K)でほぼ重なる。10 Kで大きく開き、さらに冷やすと、どちらの熱伝導率も下がる。','Electrons carry heat in copper. As scattering by lattice vibrations weakens on cooling, impurities and defects become more important. At 300 K the two curves nearly coincide at 396 and 392 W/(m·K). They diverge strongly near 10 K. Cooling further towards 4 K lowers the conductivity of both grades.'),
         scattering+' · '+fits],
        [t('熱伝導率を温度で積分する理由','Why integrate over temperature?'),
         t('断面積 A、長さ L の棒を考える。途中に発熱も放熱もなければ、定常状態では棒のどの断面を通る熱も単位時間あたり同じだ。熱伝導率 k が小さい場所ほど、同じ熱を通すために急な温度勾配が必要になる。棒に沿った温度は一般には直線にならない。','Consider a rod of area A and length L with no heat generated inside it and none exchanged through its sides. In steady state the same power crosses every section. A region of low conductivity k needs a steeper gradient to carry that power. The temperature profile along the rod will generally be curved.'),
         fits,
         t('フーリエの法則を棒の両端まで積分すると、熱流量は (A/L)×∫ k(T) dT になる。積分区間は低温端から300 Kまでだ。断面積1 mm²、長さ100 mm、低温端10 Kでは、銅のRRRが100なら1.88 W、50なら1.58 W。ステンレス鋼のモデルでは約30 mWまで下がる。','Integrating Fourier’s law along the rod gives a heat current of (A/L) × ∫ k(T) dT. Integrate from the cold end to 300 K. For 1 mm² over 100 mm and a 10 K cold end, the result is 1.88 W for RRR 100 and 1.58 W for RRR 50. The stainless steel model gives about 30 mW for the same geometry.'),
         fits],
        [t('冷却板と支持棒では選び方が変わる','A cold plate and its supports'),
         t('冷凍機と試料台の温度差を小さくしたいなら、低温で熱をよく通す銅が候補になる。反対に、室温の容器から試料台を支える棒なら、侵入熱を小さくしたい。後者では必要な荷重に耐える断面積に直してから、材料ごとに熱流量を比べることになる。','Copper can limit the temperature drop between a cold head and a sample stage. A support from the warm enclosure has a different job. It must carry the stage while limiting incoming heat. Size each candidate support for the required mechanical load before comparing the resulting heat currents.'),
         fits+' · '+rrr,
         t('近似式と実物の差を調べるには、棒に既知の熱を加え、間隔を測った2点の温度差を記録する。Monchauの2025年の試験報告では、冷凍機の温度制御の問題から50 K未満の初期測定を使用できなかった。今回の10 Kの計算値も、この試験で精度を確かめた値ではない。','To check the fit, supply known heater power and measure the temperature difference over a known distance. In a 2025 report Monchau excluded initial readings below 50 K because the cold head temperature was poorly regulated. Those tests cannot establish the accuracy of the model at 10 K.'),
         cryo]
      ],see:[wire,superconductivity,app('tools','tools/mean-free-path',t('Tools · 平均自由行程','Tools · Mean free path'))],sources:fits+' · '+rrr+' · '+scattering+' · '+cryo
    },
    superconductivity:{
      description:t('常圧のMgB₂、YBCO薄膜、加圧したニッケル酸化物とLa–Sc–Hを比較。転移開始とゼロ抵抗、冷却と昇温、試料に加えた圧力を区別して臨界温度を読む。','Compare MgB₂, YBCO, a nickelate film and La–Sc–H by pressure, transition onset, zero resistance and direction of a temperature sweep.'),
      question:t('同じ薄膜、同じ5 GPaで47.1 Kと5.3 K。どちらが臨界温度なのか。','The same film at 5 GPa gives 47.1 K and 5.3 K. Which temperature marks the transition?'),
      lead:t('ニッケル酸化物の薄膜を5 GPaに加圧して冷やすと、約47.1 Kで抵抗率が下がり始めた。ところが、抵抗がゼロになったのは約5.3 Kだった。差は41.8 K。Liらの同じ試料で得られた二つの値から、超伝導の臨界温度を比較するときに、圧力とともに何を記録すべきかを考えよう。','A nickelate film cooled at 5 GPa showed a transition onset near 47.1 K. Its resistance reached zero only at about 5.3 K. A gap of 41.8 K on a single specimen in the study by Li and colleagues shows why a pressure and a temperature alone do not specify the result.'),
      refs:papers('s3'),
      figure:t('常圧から高圧まで、四つの材料系を比べる','Four material systems at ambient and high pressures'),
      guide:t('LSP327の試料S3を常圧、5 GPa、7 GPaの順に選ぼう。棒は各行の判定基準による温度を示す。5 GPaの棒の中の縦線はゼロ抵抗の温度だ。','Compare sample S3 at ambient pressure, 5 GPa and 7 GPa. Bar lengths follow the stated criterion. The marker at 5 GPa shows the temperature of zero resistance.'),
      caption:t('2024〜2026年の4報から6条件を抜粋。常圧は外部から加圧していない条件。La–Sc–Hの圧力は論文が示す実験範囲で、262 Kを得た一点の圧力ではない。判定基準の異なる値を含む。','Six entries from four studies (2024–2026). Ambient means no applied pressure. The La–Sc–H pressure range describes the study, not a pressure assigned to the 262 K point. Criteria vary by row.'),
      credit:tcRefs,
      sections:[
        [t('常圧でも、転移の始まりをどう決めるか','Defining onset at ambient pressure'),
         t('Qiらの二ホウ化マグネシウム（MgB₂）では、添加物を含まない試料S5の臨界温度が38.0 K、転移幅が0.8 Kと記載されている。表ではこの臨界温度を論文の報告値として扱った。転移幅を機械的に差し引いても、ゼロ抵抗を観測した温度は求められない。','Qi and colleagues give 38.0 K and a transition width of 0.8 K for undoped MgB₂ sample S5. The chart retains the authors’ reported temperature. Subtracting the width does not establish where the resistance became indistinguishable from zero.'),
         papers('mg'),
         t('銅酸化物YBCOの成膜後、加工前の試料では、Juknaが転移開始を91.4 K、幅を約0.4 Kと報告した。四端子法で10 µAを流し、抵抗低下の10%と90%の点を結ぶ直線を引く。これと常伝導状態の直線を延長したものとの交点が、この実験での開始温度だ。','For an as-grown YBCO film, Jukna reports an onset of 91.4 K and a width near 0.4 K. The four-probe measurement used 10 µA. A line through 10% and 90% of the resistive drop intersects the extrapolated normal-state line at the onset. Using the first visible bend instead could give a different onset even for the same trace.'),
         papers('ybc')],
        [t('薄膜のひずみと外から加える圧力','Substrate strain and applied pressure'),
         t('Liらが調べたのは、Prを含む層とSrを含む層を組み合わせたニッケル酸化物の積層薄膜（LSP327）だ。基板に合わせて成長した膜には、面内に約2%の圧縮ひずみがある。この薄膜の「常圧」は、結晶格子が自由に緩和した状態を意味しない。','The LSP327 film studied by Li combines Pr-bearing and Sr-bearing nickelate layers. Growth on a substrate imposes about 2% in-plane compression. Ambient pressure therefore still leaves a strained lattice in this film. The heterostructure pairs (La,Pr)₃Ni₂O₇ with (La,Sr)₃Ni₂O₇. The chart follows sample S3 throughout the pressure series.'),
         papers('s3'),
         t('試料S3では常圧での転移開始は約32.4 Kで、1.5 Kでも抵抗率が残った。圧力を5 GPaにすると開始は約47.1 K、7 GPaで約48.5 Kに達した。5 GPaでのゼロ抵抗が約5.3 Kという結果と合わせると、開始温度の上昇だけから、電極間で抵抗が消える温度は推定できない。','S3 showed onset near 32.4 K at ambient pressure, with finite resistivity at 1.5 K. Onset rose to 47.1 K at 5 GPa and 48.5 K at 7 GPa. The 5.3 K zero at 5 GPa shows why onset alone cannot predict lossless transport between contacts.'),
         papers('s3')],
        [t('水素化物では冷却か昇温かも確認する','Cooling versus warming in a hydride'),
         t('2026年のLa–Sc–Hの報告では、195〜268 GPaの圧力下で転移開始が270 Kを超えた。ゼロ抵抗を記録した最高温度は冷却時262 K、昇温時287 Kだ。この二つは測定方向ごとの最高値で、差の25 Kをそのまま一つの測定サイクルの履歴幅とはみなせない。','For La–Sc–H at 195–268 GPa, a 2026 report gives onsets above 270 K. The highest zero-resistance temperatures were 262 K on cooling and 287 K on warming. These maxima need not belong to one cycle, so their difference cannot establish a hysteresis width.'),
         papers('la'),
         t('同報告では磁場を加えると転移温度が下がることも確認している。次に抵抗曲線を比べるときは、試料、圧力、磁場、測定電流、温度を変えた方向をそろえ、転移開始とゼロ抵抗を別々に読もう。どの条件が結果を変えたのかが見えやすくなる。','The study also found suppression of the transition in a magnetic field. Compare traces at matched pressure, field, current and sweep direction on an identified specimen. Read onset and zero separately to isolate the effect of each variable.'),
         papers('la','s3')]
      ],see:[thermal,nobel,link('https://review.bussei.jp/topic/2603/2026-03_superconducting-diode-effect','Review · '+t('超伝導ダイオード効果','Superconducting diode effect (in Japanese)'))],sources:tcRefs
    },
    nobel:{
      description:t('1973年と2025年のノーベル物理学賞をつなぐジョセフソン接合。電子と回路のトンネル効果の違いを、7回の受賞と原著論文から読み解きます。','The Josephson junction links the 1973 and 2025 physics prizes. Follow seven Nobel Prizes to explore tunnelling, electronic devices and resistance.'),
      question:t('1973年と2025年のノーベル物理学賞。二つの「トンネル効果」では、何が障壁を越えたのか。','The 1973 and 2025 physics prizes both recognised tunnelling. What tunnelled in each case?'),
      lead:t('1973年に注目されたのは、薄い障壁を挟んだ二つの物質の間を流れる電流だった。2025年には、超伝導回路を一つの量子系として扱い、その状態が変わる過程を観測した実験が評価された。二つの受賞をつなぐ装置がジョセフソン接合だ。','The 1973 prize recognised work on currents crossing a thin barrier between materials. The 2025 prize honoured experiments in which a superconducting circuit behaved as a quantum system and tunnelled between states. A Josephson junction connects the two stories.'),
      refs:prize(1973,2025)+' · '+academy,
      figure:t('受賞テーマを三つの経路でたどる','Explore seven prizes along three paths'),
      guide:t('「トンネル効果」「半導体デバイス」「電気抵抗を測る」から選ぶと、関連する受賞年と研究者が表示される。1973年は二つの経路に登場する。','Choose tunnelling, semiconductor devices or resistance measurements. Follow the linked years to the prize summaries. The 1973 prize appears on two paths.'),
      caption:t('1956〜2025年のノーベル物理学賞から7回を選んだ。氏名と受賞年はノーベル賞の公式記録に基づく。テーマの分類と受賞年の結び付けは本記事独自のもの。線は共通する研究テーマを示し、時間の長さや直接の因果関係は表さない。','Seven Nobel Prizes in Physics were selected from 1956–2025. Names and award years follow the official records. Our groupings connect related questions. The spacing has no time scale and the links do not imply direct causation.'),
      credit:prize(1956,1973,1985,2000,2007,2014,2025)+' · '+link('https://www.nobelprize.org/uploads/2018/06/klitzing-lecture.pdf#page=15','von Klitzing · Nobel Lecture, Fig. 13')+' · '+link('https://www.nobelprize.org/uploads/2018/06/popular-physicsprize2007.pdf#page=4','Royal Swedish Academy of Sciences · GMR (2007), p. 4'),
      sections:[
        [t('薄い絶縁層を流れる超電流','A supercurrent through a thin barrier'),
         t('1973年の物理学賞の半分を江崎玲於奈とアイヴァー・ジェーバーが分けた。江崎は半導体で、ジェーバーは超伝導体で、粒子が古典力学では通り抜けられない障壁を量子力学的に通り抜ける現象を調べた。','Leo Esaki and Ivar Giaever shared half of the 1973 prize. They investigated tunnelling in semiconductors and superconductors, respectively. Quantum mechanics allows a particle to pass through a barrier that would block it in classical mechanics.'),
         prize(1973),
         t('残る半分を受賞したブライアン・ジョセフソンは、二つの超伝導体を薄い絶縁層で隔てても、電圧をかけずに超電流が流れ得ると予言した。この接合を流れる超電流は、両側の超伝導状態を表す波の位相差に依存する。位相差が、次の実験で観測の主役になる。','Brian Josephson received the other half. He predicted that a supercurrent could flow across a thin insulating layer between superconductors even at zero voltage. That current depends on the phase difference between the superconducting states on either side. The phase difference itself became the focus of later experiments.'),link('https://www.nobelprize.org/uploads/2025/10/popular-physicsprize2025-3.pdf#page=4','Royal Swedish Academy of Sciences · Physics 2025, p. 4')],
        [t('回路が量子力学に従うことをどう確かめたか','How did the researchers test the circuit’s quantum behaviour?'),
         t('1985年の二つの論文では、接合に一定の電流を流し、電圧がゼロの状態から抜け出す過程を調べた。十分に冷やすと、単位時間当たりにその状態を抜け出す確率は温度にほとんど依存しなくなり、巨視的な量子トンネル効果の計算とよく一致した。','Two papers from 1985 studied a current-biased junction. The team measured how quickly it escaped from a state with zero voltage. At sufficiently low temperatures the escape rate became nearly independent of temperature and agreed closely with the prediction for macroscopic quantum tunnelling.'),
         circuit,
         t('さらに、位相差という回路全体に関わる量に対して、許されるエネルギーがとびとびになることも観測した。ここで越える障壁は、接合の絶縁膜そのものではなく、位相差に応じて変わるエネルギーの山だ。論文が出た1985年から受賞までは40年。この図の年は実験年ではなく受賞年である。','The researchers also resolved discrete energy levels associated with the phase difference, a collective variable. Here the barrier is a hill in the energy landscape of that phase difference. The insulating layer is part of the apparatus. The prize came 40 years after the two papers appeared, which is why the chart places this work in 2025.'),circuit+' · '+academy]
      ],see:[superconductivity,wire,related('magnets','磁石の強さ','Magnetic properties')],sources:prize(1973,2025)+' · '+circuit
    },
    discovery:{
      description:t('A-Labの合成成功率は63%か90%か。2026年の著者訂正から分母の違いを図解し、GNoMEの38万件の予測と実験による確認を区別します。','Why do the A-Lab figures give both 63% and 90%? Explore the 2026 correction and see how the results differ from GNoME’s 381,000 predicted structures.'),
      question:t('同じ実験結果から「63%」と「90%」。材料合成の成績を比べるには、どちらを使えばよいのか。','How can one materials study give both 63% and 90%, and which figure measures synthesis success?'),
      lead:t('自律実験室A-Labが合成を目指した57物質のうち、著者らが再解析で生成を確認したのは36物質。目標全体に対しては63.2%だ。一方、自動判定で成功とされた40物質に限ると、そのうち90%が再解析でも確認された。2026年1月の著者訂正を反映した数値で、二つの割合の分子は同じ36だ。','The A-Lab team confirmed formation of 36 of 57 target materials on reanalysis, or 63.2%. Among the 40 targets the automated system had flagged as successes, 90% were confirmed. Both fractions use the same 36 cases. We use the figures after the January 2026 author correction.'),
      refs:lab+' · '+fix,
      figure:t('同じ36件を何件で割るか','Which set should the 36 confirmations be divided by?'),
      guide:t('四角一つが一つの目標物質を表す。分母を切り替え、計算に含まれる物質がどのように変わるか確かめよう。','Each square represents one target material. Switch denominators to see which targets enter the calculation.'),
      caption:t('訂正後の図2と訂正文から集計した。区画は状態別の件数を表し、化合物の順序や実験順に意味はない。X線回折（XRD）だけでは判定できない4件は、生成を確認した36件に含めない。','Counts follow the corrected Fig. 2 and the amendment. Squares are grouped by outcome, with no implied order of materials or experiments. Four results that were inconclusive from X-ray diffraction (XRD) alone are excluded from the 36 confirmations.'),
      credit:lab+' · '+fix,
      sections:[
        [t('353回の実験で57物質を狙った','Why 353 experiments correspond to 57 targets'),
         t('A-Labは17日間で353回の実験を行った。一つの物質に対して条件を変えて複数回試すことがある。36を353で割ると、分子は物質数、分母は試行回数になる。各試行の成否を数えたデータがなければ、1回の実験が成功する確率は求められない。','A-Lab ran 353 experiments in 17 days. A target could be attempted more than once under different conditions. Dividing 36 by 353 would mix distinct materials with experimental runs. A per-run success rate requires an outcome for every run.'),
         lab,
         t('訂正では、学習データに誤って含まれていたZn₂Cr₃FeO₈が対象から除かれた。残る対象のうち、成功と自動判定された40物質の回折パターンを再検討すると、4件は既知の別の相と区別しきれなかった。この4件が「合成できなかった」と確定したわけでもない。','The correction excluded Zn₂Cr₃FeO₈ because it had inadvertently appeared in the training data. Among the 40 remaining positive calls, diffraction patterns for four could not conclusively distinguish the target from other known phases. The reanalysis leaves those four outcomes unresolved.'),fix+' · '+lab],
        [t('目的の結晶があることと、純粋に作れること','Detecting a target phase and making a pure sample'),
         t('確認された36件では、観測したXRDパターンを十分に再現するために、解析モデルに目的相を含める必要があった。副生成物が目立つ試料もある。仮に「目的相の質量分率が90%以上」を合格条件にすれば、各試料の相分率を調べ直す必要がある。','For the 36 confirmed outcomes, the authors needed to include the target phase to fit the measured diffraction patterns satisfactorily. Some products contained substantial secondary phases. A proposed requirement of at least 90% target phase by mass would need quantitative phase fractions for each product.'),
         lab,
         t('再現性を調べるなら、合成条件を固定して別々の試料を作り、目標ごとの試行数、相分率、判定保留の数を記録する。目的相の確認、純度、再現性を別の指標にすると、合成条件と解析法のどちらを改善すべきか検討できる。','A reproducibility study would repeat each recipe on independent samples and report attempts, phase fractions and ambiguous calls for every target. Tracking identification, purity and repeatability separately helps distinguish problems in the recipe from problems in the analysis.')],
        [t('GNoMEの38万件は何を数えたのか','What do GNoME’s 381,000 structures represent?'),
         t('別の研究で、GNoMEの著者らは計算で安定と予測した新たな結晶構造を約38万1,000件報告した。図1では、外部の研究者が実験で実現した構造との一致も736件報告している。これは既存の実験報告との照合であり、全候補を一つずつ合成した試験ではない。','In a separate study the GNoME team reported about 381,000 additional crystal structures predicted to be stable in their calculations. Figure 1 also reports 736 matches to structures independently realised by other groups. The team searched the literature for matches. The full set of candidates did not undergo a common synthesis trial.'),
         gnome+' · '+blog,
         t('したがって、736を38万1,000で割っても合成成功率にはならない。予測を実験で評価するには、事前に決めた方法で候補を抽出し、各候補に割り当てる試行回数と成功の判定基準をそろえる。比較の出発点は、実際に試した候補の数だ。','Dividing 736 by 381,000 therefore cannot estimate a synthesis success rate. A prospective test would sample candidates using a predefined rule, give each the same experimental budget and apply a common criterion for success. The denominator would count the candidates actually tested.')]
      ],see:[app('ai','stability','Data &amp; AI · '+t('0 Kの相安定性','Phase stability at 0 K')),app('ai','generation','Data &amp; AI · '+t('結晶構造生成AIの比較','Crystal generation benchmarks')),related('batteries','電池材料の組成','Battery compositions')],sources:lab+' · '+fix+' · '+gnome+' · '+link('https://pmc.ncbi.nlm.nih.gov/articles/PMC12872444/',t('訂正全文（PMC）','Correction on PMC'))+' · '+link('https://pmc.ncbi.nlm.nih.gov/articles/PMC10700131/',t('GNoME論文全文（PMC）','GNoME paper on PMC'))
    }
  }
}
