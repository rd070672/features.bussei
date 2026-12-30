import {transitions,prizeURL} from './physics.mjs'
export function studies(en,t,link,notes,app){
  const related=(id,ja,eng)=>link((en?'/en/':'/')+id+'/',t(ja,eng))
  const wire=related('wire','銅線とアルミ線','Copper and aluminium wire')
  const thermal=related('thermal','低温の熱伝導率','Thermal conductivity at low temperatures')
  const superconductivity=related('superconductivity','超伝導と圧力','Superconductivity and pressure')
  const nobel=related('nobel','ノーベル賞とトンネル効果','Nobel Prizes and tunnelling')
  const cu=link('https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook100.pdf#page=16','NBS · Copper Wire Tables (1966), H100, pp. 10–11')
  const al=link('https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook109.pdf#page=13','NBS · Aluminum Wire Tables (1972), H109, Table 1, p. 5')
  const iec=link('https://webstore.iec.ch/en/publication/98','IEC 60028:1925 · '+t('銅の抵抗の国際標準（公開概要）','International standard of resistance for copper (public summary)'))
  const nist=(s,label)=>link('https://trc.nist.gov/cryogenics/materials/'+s,'NIST · '+label+' · Thermal Conductivity')
  const ofhc=nist('OFHC%20Copper/OFHC_Copper_rev1.htm','OFHC Copper')
  const alloy=nist('6061%20Aluminum/6061_T6Aluminum_rev.htm','6061-T6')
  const steel=nist('304Stainless/304Stainless_rev.htm','304')
  const rrr=link('https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1053.pdf#page=10','Fickett · NBS Technical Note 1053 (1982), PDF p. 10')
  const scatter=link('https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph131.pdf#page=20','NBS · Monograph 131 (1973), PDF p. 20')
  const papers=(...keys)=>keys.map(k=>link('https://doi.org/'+transitions[k][5],transitions[k][4])).join(' · ')
  const tcRefs=papers(...Object.keys(transitions))
  const pressure=link('https://www.nature.com/articles/nature17175','Errea et al. · Nature 532 (2016), abstract')
  const scale=link('https://www.nist.gov/pml/owm/si-units-temperature','NIST · SI Units, Temperature')
  const prize=(...years)=>years.map(y=>link(prizeURL(y),'Nobel Prize in Physics · '+y)).join(' · ')
  const academy=link('https://www.nobelprize.org/uploads/2025/10/press-physicsprize2025.pdf#page=1',t('スウェーデン王立科学アカデミー 2025年10月7日、p. 1','Royal Swedish Academy of Sciences · 7 October 2025, p. 1'))
  const circuit=link('https://doi.org/10.1103/PhysRevLett.55.1543','Martinis et al. · Phys. Rev. Lett. 55 (1985), 1543')+' · '+link('https://doi.org/10.1103/PhysRevLett.55.1908','Devoret et al. · Phys. Rev. Lett. 55 (1985), 1908')
  const lab=link('https://www.nature.com/articles/s41586-023-06734-w','Szymanski et al. · Nature 624 (2023), Fig. 2 '+t('（訂正後）','(corrected)'))
  const fix=link('https://www.nature.com/articles/s41586-025-09992-y','Szymanski et al. · Author Correction, Nature 650 (2026), E1')
  const gnome=link('https://www.nature.com/articles/s41586-023-06735-9','Merchant et al. · Nature 624 (2023), Fig. 1b–c')
  const blog=link('https://deepmind.google/blog/millions-of-new-materials-discovered-with-deep-learning/','Google DeepMind · 29 Nov 2023')
  return {
    wire:{
      description:t('20 ℃で銅線とアルミ線の抵抗をそろえると、必要な断面積は約1.64倍、質量は約半分。長さと断面積を変え、直径・抵抗・質量・材料費の関係を試算できます。','At equal length and resistance, aluminium wire needs 1.64 times the cross-section of copper and weighs about half as much. Compare diameter, mass and cost at 20 °C.'),
      question:t('アルミは銅より電気を通しにくい。抵抗をそろえて太くしても、軽さは残るだろうか。','Aluminium wire needs a larger cross-section to match copper’s resistance. Does it still save weight?'),
      lead:t('長さ100 m、断面積10 mm²の軟銅線は8.89 kg。同じ長さで直流抵抗をそろえると、電線用アルミニウムの質量は約4.43 kgで済む。必要な断面積は約1.64倍に増えるが、密度は銅の約3割だからだ。米国標準局（NBS）の20 ℃の値を使って計算した。','A 100 m length of annealed copper wire with a cross-section of 10 mm² weighs 8.89 kg. Aluminium wire of the same length and DC resistance weighs about 4.43 kg. It needs 1.64 times the cross-sectional area, but its density is only about 30% of copper’s. These calculations use US National Bureau of Standards (NBS) values at 20 °C.'),
      refs:cu+' · '+al,
      figure:t('抵抗・断面積・質量のどれをそろえる？','What changes when you hold resistance, area or mass constant?'),
      guide:t('銅線の断面積と両方の線に共通の長さを決め、比較条件を切り替える。二つの円の面積は、それぞれの導体の断面積に比例する。','Set the copper cross-section and the length of both wires. Choose which quantity to match. The areas of the two circles are proportional to the conductor cross-sections.'),
      caption:t('均一な丸い単線を仮定。絶縁被覆、より線のねじれ、接続部、発熱による温度変化を除いた。数値は導体だけの計算例で、許容電流や電線の選定基準を示すものではない。','The model assumes uniform, round solid conductors. It excludes insulation, twisting of strands, terminations and temperature changes due to heating. These results describe bare conductors and cannot establish a cable’s current rating or suitability.'),
      credit:cu+' · '+al,
      sections:[
        [t('導電率61%は何を基準にした値か','What does 61% conductivity mean?'),
         t('国際軟銅標準（IACS）では、20 ℃の標準軟銅の導電率58 MS/mを100%とする。MS/mはメガジーメンス毎メートル。NBSの表1で電線用アルミニウムのEC-H19を見ると、導電率は61% IACS、抵抗率は0.028264 Ω·mm²/mだ。抵抗率の逆数をとると約35.38 MS/mになる。','The International Annealed Copper Standard (IACS) assigns 100% to a conductivity of 58 megasiemens per metre (MS/m) at 20 °C. NBS Table 1 gives electrical conductor grade EC-H19 aluminium a conductivity of 61% IACS and a resistivity of 0.028264 Ω·mm²/m. Taking the reciprocal gives about 35.38 MS/m.'),
         iec+' · '+cu+' · '+al,
         t('抵抗率をρ、長さをL、断面積をAとすると抵抗は R = ρL/A。断面積を同じ10 mm²にすると、100 mの銅線が約0.172 Ω、アルミ線が約0.283 Ωになる。抵抗をそろえるには、この比だけアルミ線の断面積を増やす。直径は面積比の平方根なので、約1.28倍になる。','For resistivity ρ, length L and area A, resistance is R = ρL/A. With 100 m of each wire at 10 mm², the resistances are about 0.172 Ω for copper and 0.283 Ω for aluminium. To match resistance, multiply the aluminium cross-section by that ratio. The diameter grows by the square root of the area ratio, about 1.28 times.')],
        [t('材料費が同じになる単価を求める','At what price would the metals cost the same?'),
         t('密度は軟銅が8.89 g/cm³、EC-H19が2.703 g/cm³。抵抗をそろえたときの質量比は、断面積比と密度比の積で、1.639312 × 2.703 ÷ 8.89 ≈ 0.498。アルミの単価が銅の約2.01倍なら、導体の金属代がほぼ同じになる。これは質量から求めた分岐点で、相場を仮定する必要はない。','The densities are 8.89 g/cm³ for annealed copper and 2.703 g/cm³ for EC-H19. At equal resistance, the mass ratio is the area ratio multiplied by the density ratio, or 1.639312 × 2.703 ÷ 8.89 ≈ 0.498. The metals would cost the same if aluminium cost about 2.01 times as much per kilogram as copper. This break-even ratio requires no market price assumption.'),
         cu+' · '+al,
         t('実物で比較するなら、同じ温度で導体の長さと質量を測り、同じ長さ当たりの抵抗を比べる。さらに、配線を通す空間に直径の制約がある場合は「断面積をそろえる」に切り替える。軽量化と低抵抗化のどちらを優先するかで、比べるべき数値が変わる。','To test the comparison, measure each conductor’s length and mass and compare resistance per unit length at the same temperature. If the available space limits the diameter, choose equal cross-sections instead. A weight limit and a space limit lead to different electrical trade-offs.')]
      ],see:[thermal,related('atlas','銅の採掘と精製','Copper mining and refining'),notes('29-cu','Cu'),notes('13-al','Al'),app('tools','tools/electromagnetics',t('Tools · 電磁界','Tools · Electromagnetics'))],sources:iec+' · '+cu+' · '+al
    },
    thermal:{
      description:t('無酸素銅の熱伝導率に10 Kで約5.6倍の差がつく理由を、残留抵抗比から解説。NISTのデータに基づき4〜300 Kでアルミ合金やステンレス鋼と比較できます。','Why can two copper samples differ by a factor of 5.6 in thermal conductivity at 10 K? Explore NIST fits for copper, aluminium alloy and steel from 4 to 300 K.'),
      question:t('室温で熱の伝わり方が似ている二つの銅を、10 Kまで冷やすとどうなるか。','Two copper samples have nearly identical thermal conductivities at room temperature. What happens at 10 K?'),
      lead:t('2種類の無酸素銅の熱伝導率は、300 Kでは約392 W/(m·K)と約398 W/(m·K)。ところが10 Kでは約778 W/(m·K)と約4,320 W/(m·K)になり、約5.6倍の差がつく。米国国立標準技術研究所（NIST）の近似式で、残留抵抗比（RRR）が50と300の銅を比較した結果だ。','At 300 K, two samples of oxygen-free high-conductivity (OFHC) copper have thermal conductivities of about 392 and 398 W/(m·K). At 10 K the values diverge to about 778 and 4,320 W/(m·K), a factor of 5.6. The estimates use US National Institute of Standards and Technology (NIST) fits for residual resistivity ratios (RRR) of 50 and 300.'),
      refs:ofhc,
      figure:t('温度を変えて熱伝導率を比べる','Compare thermal conductivity across temperatures'),
      guide:t('温度を動かして、銅の2本の曲線が最も離れる領域を探してみよう。横軸も縦軸も対数目盛りで、縦方向の間隔が同じなら熱伝導率の比も同じになる。','Move the temperature slider to find where the copper curves are furthest apart. Both axes are logarithmic. Equal vertical distances represent equal ratios of thermal conductivity.'),
      caption:t('実測データの範囲が共通する4〜300 Kに限定し、NISTの係数から再計算した。原資料が示すデータに対する近似誤差は、銅のRRR 300が1%、RRR 50が2%、6061-T6が0.5%、304が2%。個別試料の測定不確かさとは区別する。','All four fits use the shared data range of 4–300 K. NIST reports fit errors relative to the source data of 1% and 2% for copper at RRR 300 and 50, respectively, 0.5% for 6061-T6 and 2% for 304. Those errors describe the fits and do not quantify measurement uncertainty for a given specimen.'),
      credit:ofhc+' · '+alloy+' · '+steel,
      sections:[
        [t('同じ銅で差が広がる理由','Why the copper curves separate'),
         t('RRRは、室温付近と極低温での電気抵抗率の比だ。NBSの技術資料では273 Kの抵抗率を4 Kの値で割っている。金属を冷やすと、格子の熱振動による電子の散乱が弱まり、不純物や欠陥の影響が見えやすくなる。低温で残る抵抗率が小さいほど、RRRは大きくなる。','RRR compares electrical resistivity near room temperature with that at very low temperature. One NBS convention divides the value at 273 K by that at 4 K. As a metal cools, thermal vibrations scatter electrons less and the effects of defects and impurities become more apparent. Lower residual resistivity gives a higher RRR for the same room-temperature value.'),
         rrr+' · '+scatter,
         t('電子は熱も運ぶ。10 Kでは二つの銅の差が大きいが、300 Kでは計算値の差は約1.4%で、近似誤差と同程度だ。室温で測った熱伝導率だけから、どちらが低温で熱をよく運ぶか判定するのは難しい。','Electrons also carry heat. The copper curves are far apart at 10 K, yet their values at 300 K differ by only about 1.4%, comparable to the fit errors. A room-temperature measurement alone would be a poor guide to which specimen conducts heat better at low temperature.'),ofhc],
        [t('77 Kで熱を逃がすか、遮るか','Conducting heat or limiting heat flow at 77 K'),
         t('77 Kでの熱伝導率は、アルミニウム合金6061-T6が約83.5 W/(m·K)、ステンレス鋼304が約7.92 W/(m·K)。同じ長さと断面積の棒に、77 K付近で同じ小さな温度差を与えると、前者は後者の約10.5倍の熱を単位時間に通す計算になる。','At 77 K, the fit gives about 83.5 W/(m·K) for 6061-T6 aluminium alloy and 7.92 W/(m·K) for 304 stainless steel. For bars of equal length and area with the same small temperature difference near 77 K, the aluminium alloy would conduct about 10.5 times as much heat per second.'),
         alloy+' · '+steel,
         t('一方の端が77 K、もう一方が300 Kなら、棒の中で熱伝導率kが変わる。側面から熱が出入りしない一様な棒の定常熱流は、断面積をA、長さをLとして、温度に沿ってkを積分した値にA/Lを掛けて求める。端の温度での値を一つ選ぶだけでは、途中の変化を取り込めない。','A bar spanning 77 to 300 K has a different conductivity at each position. For steady, one-dimensional conduction through a uniform bar with insulated sides, integrate k over the temperature interval and multiply by the cross-section divided by length. Using the conductivity at just one end misses the variation along the bar.'),link('https://cds.cern.ch/record/2929323/files/document.pdf#page=8','CERN Yellow Reports · CERN-2024-003, §II.7, Table II.7.1')+' · '+link('https://faculty.sites.iastate.edu/canfield/files/inline-files/cryo_SLB_F18.pdf#page=13','Iowa State University · Cryogenics, slide 13')]
      ],see:[wire,superconductivity,app('tools','tools/mean-free-path',t('Tools · 平均自由行程','Tools · Mean free path'))],sources:ofhc+' · '+alloy+' · '+steel+' · '+rrr
    },
    superconductivity:{
      description:t('約250 Kでの超伝導に必要だった圧力は？ 銅酸化物、MgB₂、H₃S、LaH₁₀の5報を比較し、臨界温度の読み方と常圧・高圧の違いを解説します。','Explore five reports of superconductivity in cuprates, MgB₂, H₃S and LaH₁₀. Compare transition criteria and the pressures behind the temperatures.'),
      question:t('250 Kで超伝導になるという報告は、どのくらいの圧力で得られたのか。','What pressure did researchers need to observe superconductivity at 250 K?'),
      lead:t('ランタン水素化物LaH₁₀で約250 K（約−23 ℃）の超伝導が報告されたとき、試料には約170 GPaの圧力がかかっていた。一方、1993年に銅酸化物で報告された約133 Kは、常圧での値だ。温度と圧力を一組にして、超伝導への転移を報告した5本の論文を読み比べる。','Lanthanum hydride (LaH₁₀) showed superconductivity at about 250 K (−23 °C) under about 170 GPa. A 1993 report on a copper oxide gave a lower temperature of about 133 K at ambient pressure. We pair temperature with pressure in five reports of superconducting transitions.'),
      refs:papers('la','hgc')+' · '+link('https://www.nature.com/articles/nmat716','Nature Materials · New materials from high-pressure experiments, refs. 76–77')+' · '+scale,
      figure:t('五つの報告を温度と圧力で読む','Five reported transitions and their pressures'),
      guide:t('材料を選ぶと、論文が報告した臨界温度（T<sub>c</sub>）と測定時の圧力が分かる。常圧の3件は丸、高圧の2件はひし形で示す。','Select a material to see its reported critical temperature (T<sub>c</sub>) and measurement pressure. The symbols distinguish the three ambient-pressure results from the two high-pressure ones.'),
      caption:t('横軸は論文の公表年。1987年は転移域80〜93 Kの上端、1993年は論文中の最高値。ほかは各論文の代表値。試料や転移の判定方法が異なるため、点を結んで記録の推移と解釈することはできない。摂氏温度はKの値から273.15を引いて丸めた。','The horizontal axis shows publication year. The 1987 point is the upper end of an 80–93 K transition and the 1993 point is the maximum reported in that paper. The others are representative reported values. Samples and criteria vary across studies. The points are selected examples rather than a record series. Temperatures in °C are rounded after subtracting 273.15.'),
      credit:tcRefs+' · '+pressure+' · '+scale,
      sections:[
        [t('「93 K」が表すのは転移のどこか','What did 93 K describe?'),
         t('1987年、Wuらは複数の相を含むY–Ba–Cu–O系の試料を常圧で測り、電気抵抗と磁気測定の両方で80〜93 Kの転移を報告した。表題の93 Kだけを読んでも、何Kで抵抗が測定限界を下回ったのかは決められない。','In 1987 Wu and colleagues measured a multiphase Y–Ba–Cu–O sample at ambient pressure. Both electrical and magnetic measurements indicated a transition between 80 and 93 K. The 93 K in the title alone does not tell us when resistance fell below the measurement limit.'),
         papers('ybc'),
         t('冷却時に抵抗が下がり始める温度、下がり幅の中点、抵抗をゼロと判定する温度は、転移に幅があれば異なる。1993年のHg–Ba–Ca–Cu–O系の論文も複数の相を含む試料で、抵抗と磁気測定から約133 Kという最高値を報告した。比較には、何を測り、どの点を読んだかが欠かせない。','When a transition has finite width, the onset, midpoint and zero-resistance temperatures differ. The 1993 Hg–Ba–Ca–Cu–O study also examined a multiphase material and reported a maximum near 133 K from magnetic and resistivity measurements. A comparison needs both the observable and the criterion used to read it.'),papers('hgc')],
        [t('203 Kから250 Kへの差をどう読むか','How should we interpret the gap between 203 and 250 K?'),
         t('2015年の硫黄水素化物系で報告された203 Kは約155 GPaで得られ、後の研究ではH₃S相の超伝導とされた。2019年のLaH₁₀では約170 GPaで約250 K。2019年の論文では抵抗がゼロになったことに加え、磁場をかけると転移温度が下がることや、同位体による違いも報告している。','The 203 K transition reported in sulfur hydride in 2015 occurred near 155 GPa and was assigned to H₃S in subsequent work. In 2019, LaH₁₀ reached about 250 K near 170 GPa. The team reported zero resistance, a decrease in transition temperature under a magnetic field and an isotope effect.'),
         papers('sh')+' · '+pressure+' · '+papers('la'),
         t('二つの報告では圧力と化合物の両方が変わった。47 Kの差を15 GPaで割っても、一つの物質の圧力係数にはならない。圧力の効果を調べるなら、同じ組成と結晶相を保てる範囲で圧力を変え、転移温度を同じ基準で読み取る必要がある。','Both the compound and the pressure changed between reports. Dividing 47 K by 15 GPa cannot give a material’s pressure coefficient. To measure that coefficient, vary pressure while holding composition and crystal phase fixed, and use the same transition criterion throughout.')]
      ],see:[thermal,nobel,link('https://review.bussei.jp/topic/2603/2026-03_superconducting-diode-effect','Review · '+t('超伝導ダイオード効果','Superconducting diode effect (in Japanese)'))],sources:tcRefs+' · '+pressure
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
