export function evidence(en,t,link,notes,app){
  const refs=(...a)=>a.join(' · ')
  const related=(slug,ja,eng)=>link((en?'/en/':'/')+slug+'/',t(ja,eng))
  const review=(path,ja,eng)=>link('https://review.bussei.jp/topic/'+path,'Review · '+t(ja,eng+' (in Japanese)'))
  const elements=app('tools','tools/elements','Tools · '+t('元素周期表と物性データ','Periodic table and material properties'))
  const mechanical=app('ai','elastic-2015','Data &amp; AI · '+t('無機結晶の弾性特性','Elastic properties of inorganic crystals'))
  const hard=link('https://doi.org/10.1038/s41467-025-66456-7','Tu et al. · Nature Communications 16 (2025) 11303, Fig. 2a–b, Methods Eq. (1)')
  const sourceData=link('https://pmc-oa-opendata.s3.amazonaws.com/PMC12722708.1/41467_2025_66456_MOESM5_ESM.xlsx','Tu et al. (2025) · Source Data, Fig.2a &amp; Fig.2b (XLSX)')
  const composites=link('https://www.mdpi.com/1996-1944/18/3/634','Jaworska · Materials 18 (2025) 634, Table 3')
  const manual=link('https://toray-cfe.com/wp-content/uploads/2025/02/Torayca-Typical-Fibers-Properties.pdf#page=1','Toray Carbon Fibers Europe · Typical Fiber Properties, AQ. 863, July 2024, p. 1')
  const draw=link('https://www.mdpi.com/2079-4991/15/17/1335','Yu et al. · Nanomaterials 15 (2025) 1335, §§2–3, Table 1, Figs. 4–5')
  const pc=link('https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV','NCBI · PubChem Periodic Table, CSV, YearDiscovered (2026-12-30)')
  const rsc=link('https://periodic-table.rsc.org/element/13/','Royal Society of Chemistry · Aluminium, History')
  const riken=link('https://www.riken.jp/pr/news/2016/20161130_1/',t('理化学研究所「113番元素の名称・記号が正式決定」2016年11月30日','RIKEN · Naming element 113, 30 November 2016 (in Japanese)'))
  const chain=link('https://www.riken.jp/en/news_pubs/research_news/pr/2015/20151231_1/','RIKEN · Element 113, 31 December 2015')
  const iupac=refs(link('https://iupac.org/discovery-and-assignment-of-elements-with-atomic-numbers-113-115-117-and-118/','IUPAC · Discovery and assignment (2015)'),link('https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/','IUPAC · Names of elements 113, 115, 117 and 118 (2016)'))
  const intel=link('https://www.intel.com/pressroom/archive/releases/2007/20070128comp.htm','Intel · 45 nm transistor announcement, 28 January 2007')
  const explainer=link('https://www.intel.com/pressroom/kits/advancedtech/doodle/ref_HiK-MG/high-k.htm','Intel · High-k, Quantum Mechanical Tunneling and Gate Leakage')
  const mistry=link('https://doi.org/10.1109/IEDM.2007.4418914','Mistry et al. · IEDM (2007), abstract &amp; process flow')
  const eot=link('https://libna.mntl.illinois.edu/pdf/publications/141_dorvel.pdf#page=4','Dorvel et al. · ACS Nano (2012), Fig. 1D &amp; EOT model, DOI 10.1021/nn301495k')
  const nlr=link('https://www.nlr.gov/pv/cell-efficiency','NLR · Best Research-Cell Efficiency Chart (2026-12-15)')
  const workbook=link('https://www.nlr.gov/docs/libraries/pv/cell-efficiency-data-table.xlsx','DOE/NLR/ALLIANCE · PIP &amp; NREL data (XLSX)')
  const notice=link('https://features.bussei.jp/solar-notice.txt',t('データ利用条件（原文）','Full data notice'))
  const guide=link('https://www.nlr.gov/docs/libraries/pv/nrel-record-cell-efficiency-data-table-guide.pdf#page=4','NLR · Record Cell Efficiency Data Table Guide, PDF pp. 4–5')
  const longi=link('https://www.longi.com/en/news/crystalline-silicon-perovskite-tandem-solar-cell-new-world-efficiency-2026/','LONGi · ESTI certification, 14 July 2026')
  const tandem=link('https://pubmed.ncbi.nlm.nih.gov/33303611/','Al-Ashouri et al. · Science 370 (2020) 1300–1309, abstract')
  const v68=link('https://doi.org/10.1016/j.joule.2026.102494','Solar cell efficiency tables, Version 68 · Joule (2026), Table 2')
  const doe=link('https://www.energy.gov/cmei/systems/perovskite-research-directions','US DOE · Perovskite Research Directions, Tandem Devices')
  return {
    hardness:{
      description:t('ダイヤモンドのビッカース硬さを、圧痕の対角線と試験力から計算。積層欠陥を導入した試料と単結晶の実測値を比べ、荷重依存性と測定のばらつきを読み解く。','Calculate Vickers hardness from diagonal length and force. Compare diamond samples at the same load and explore scatter and load dependence.'),
      question:t('同じ試料で469 GPaと208 GPa。何が違うのか。','How can one diamond specimen give both 469 GPa and 208 GPa?'),
      lead:t('ダイヤモンドをダイヤモンドで押す。残ったくぼみの幅がわずか10 µmほどでも、硬さの違いを読み取れるだろうか。Tuらが2025年に発表したダイヤモンドの試料HSD-1では、試験力を0.98 Nから9.8 Nに増やすと、ビッカース硬さの平均は469.5 GPaから208.3 GPaに下がった。まず力をそろえ、圧痕のどこを測るかを確かめよう。','Press a diamond tip into diamond and the mark may span only ten micrometres. In 2025 Tu and colleagues reported two strikingly different mean Vickers hardness values for sample HSD-1. Increasing the force from 0.98 to 9.8 N lowered the result from 469.5 to 208.3 GPa. How much does reading the mark matter?'),
      refs:refs(hard,sourceData),
      figure:t('圧痕の対角線とビッカース硬さ','Indent diagonals and Vickers hardness'),
      guide:t('試料を選び、対角線を5%長く読んだ場合を試そう。破線が試算に使う圧痕だ。下の表ではHSD-1だけに絞り、試験力を変えた結果を比較できる。','Choose a sample and increase the diagonal by 5%. The dashed outline shows the trial reading. The lower table follows HSD-1 across five loads.'),
      caption:t('原論文の図2a、bの公開データを小数第1位に丸めた。SDは7回の測定の標準偏差。図の対角線は平均硬さから式（1）を逆算した値で、各圧痕の対角線の平均とは異なり得る。','Means and standard deviations (SD) for seven measurements are rounded to one decimal from Fig. 2a,b. Inverting Eq. (1) at the mean hardness need not yield the mean diagonal.'),
      credit:refs(hard,sourceData,link('https://creativecommons.org/licenses/by-nc-nd/4.0/',t('原論文のライセンス','Article licence')+' · CC BY-NC-ND 4.0')),
      sections:[
        [t('ひし形のどこまでが圧痕か','Where does the impression end?'),
         t('ビッカース試験では、先端が正四角すいの圧子を試料に押し込み、荷重を取り除いてから、残った四つの角を結ぶ。向かい合う角の間の距離を2方向で測り、その平均を d とする。角から細く延びる亀裂まで含めると、圧痕を実際よりも大きく見積もってしまう。','A Vickers indenter has a square pyramidal tip. After unloading, locate the four corners of the residual impression. Measure both diagonals and take their arithmetic mean d. Following a thin crack beyond a corner would overstate the size of the impression.'),
         hard,
         t('試験力 F をN、対角線 d をµmで表すと、論文の式は H = 1854.4 F/d²（GPa）となる。9.8 N、208.3 GPaから逆算した対角線は約9.34 µm。同じ荷重で単結晶ダイヤモンド（SCD）の平均硬さ96.6 GPaに相当するのは約13.72 µmだ。幅の差は約4.4 µmでも、硬さの比は2倍を超える。','With F in newtons and d in micrometres, the paper gives H = 1854.4 F/d² in GPa. At 9.8 N, 208.3 GPa implies 9.34 µm. For single-crystal diamond (SCD), 96.6 GPa implies 13.72 µm. Just 4.4 µm separates the two lengths, yet the hardness ratio exceeds two.'),
         refs(hard,sourceData)],
        [t('読み取り誤差と測定のばらつきを分ける','Sensitivity and repeatability'),
         t('対角線を5%長く読むと、計算される硬さは元の値の1/1.05²倍、すなわち9.3%小さくなる。反対に5%短く読むと10.8%大きくなる。この非対称性は、硬さが長さの二乗に反比例するためだ。スライダーで与えた5%は測定器の精度を示す数字ではない。','Overreading the diagonal by 5% multiplies hardness by 1/1.05², a decrease of 9.3%. Reading it 5% short raises hardness by 10.8%. The inverse square explains the asymmetry. The assumed 5% is a sensitivity test, not an instrument specification.'),
         hard,
         t('実際のばらつきはどうか。HSD-1の標準偏差を平均で割ると、0.98 Nでは約12%、9.8 Nでは約4.6%になる。小さい荷重で平均値が高いときほど、相対的なばらつきも大きい。この表だけで、荷重による差のすべてを画像の読み取り誤差に帰すことはできない。仮に同じ場所を撮った画像を複数の人が独立に読み、さらに別の場所に付けた圧痕でも同じ手順を繰り返せば、角の判定による差と、試料内の位置による差を分けて調べられる。','For HSD-1 the standard deviation divided by the mean falls from about 12% at 0.98 N to 4.6% at 9.8 N. The higher mean at low load comes with greater relative scatter. These data alone cannot attribute the load dependence to image reading. To isolate that contribution, ask several readers to mark the corners of the same image independently. Repeat the exercise at different sites to separate differences between readers from variation across the wafer.'),
         refs(hard,sourceData)],
        [t('積層欠陥を入れるとなぜ硬くなるのか','What changes when the stacking sequence breaks?'),
         t('Tuらは化学気相成長中に窒素の供給を周期的に切り替えた。供給時間を1周期あたり6秒としたHSD-1では、原子面の積み重ねの順序が局所的にずれた積層欠陥が三次元的に交差していた。著者らは、その網目が変形を担う転位の運動を妨げると解釈している。同じ9.8 NでHSD-2は169.0 GPa、HSD-4は134.3 GPaだった。','Tu’s team pulsed nitrogen during chemical vapour deposition. In HSD-1, grown with six seconds of nitrogen per cycle, local interruptions in the stacking sequence formed a three-dimensional network. The authors propose that this network impedes dislocation motion. At the same 9.8 N load the means for HSD-2 and HSD-4 were 169.0 and 134.3 GPa. Reporting only the chemical identity of a specimen would obscure these differences in its internal structure.'),
         hard,
         t('多結晶ダイヤモンド（PCD）では粒と粒をつなぐ相にも注目したい。Jaworskaの総説には、炭化チタンを結合相に用いた焼結体の例がある。工具の刃先を選ぶときは、結合相や作製条件を記録し、同じ荷重での圧痕に加えて、同じ被削材を切った後の欠けや摩耗幅も比べる必要がある。','For polycrystalline diamond (PCD), the phase joining the grains matters too. Jaworska reviews compacts bonded with titanium carbide. A tool comparison could document binder and processing, match indentation loads, then measure edge chipping and wear on the same workpiece material.'),
         composites]
      ],
      see:[related('carbon-fiber','炭素繊維の強度と弾性率','Carbon fibre strength and stiffness'),notes('6-c',t('炭素','Carbon')),mechanical],
      sources:refs(hard,sourceData,composites)
    },
    'carbon-fiber':{
      description:t('炭素繊維6品種の引張強度、弾性率、密度を比較。等質量の繊維が支える力と伸びを計算し、炭素化時の延伸と結晶構造の関係をたどる。','Compare strength, stiffness and density for six carbon fibres. Calculate extension at equal mass and see how drawing during carbonisation affects structure.'),
      question:t('同じ重さの繊維で、切れにくさと伸びにくさを両立できるか。','Would you choose the same fibre to carry a load as to limit extension?'),
      lead:t('長さ1 mの炭素繊維を100 MPaの応力で引っ張ると、T300もT700SCも約0.43 mm伸びる。ところが、切れるまでに耐えられる応力はT700SCの方が約39%大きい。繊維の「強さ」を一つの数字で表そうとすると、この違いを見落とす。東レの6品種を使って、荷重を支える場合と、寸法を保つ場合を考えよう。','Under 100 MPa of tension, a metre of T300 or T700SC carbon fibre extends by about 0.43 mm. Yet T700SC sustains about 39% more stress before failure. Which grade would you choose to carry a load, and which to hold a dimension? Six Toray grades show how the answers can differ.'),
      refs:manual,
      figure:t('炭素繊維6品種の密度と引張特性','Density and tensile properties of six fibres'),
      guide:t('縦軸を引張強度から弾性率に切り替え、T1000GとM60Jを比べよう。品種を選ぶと、密度で割った値と100 MPaでの弾性ひずみが分かる。','Switch from strength to modulus and compare T1000G with M60J. Select a grade to see its specific properties and calculated elastic strain at 100 MPa.'),
      caption:t('横軸は密度の1.75〜1.95 g/cm³を拡大した。表の列は品種、密度、引張強度、引張弾性率。樹脂含浸ストランド試験による代表値で、設計許容値ではない。','The density scale spans 1.75–1.95 g/cm³. The table lists grade, density, strength and modulus. The tensile data are typical impregnated-strand results, not design allowables.'),
      credit:manual,
      sections:[
        [t('同じだけ伸びても、破断荷重は違う','Equal extension, different breaking loads'),
         t('引張試験で繊維に加えた力を断面積で割ると応力、伸びを元の長さで割るとひずみになる。応力とひずみの関係を直線で近似したとき、その傾きが引張弾性率 E だ。T300とT700SCはいずれも230 GPa。冒頭の伸びは、1,000 mmに100 MPaと230,000 MPaの比を掛けて求めた。','Stress is force divided by cross-sectional area. Strain is extension divided by initial length. In a linear approximation, the slope of stress against strain is the tensile modulus E. Both grades have E = 230 GPa. Multiply 1,000 mm by 100 MPa / 230,000 MPa to reproduce the extension.'),
         manual,
         t('一方、引張強度は破断までの最大応力を表す。断面積を1 mm²と仮定すると、1 MPaは1 Nの荷重に対応する。T300の3,530 MPaとT700SCの4,900 MPaの差は、力に直すと1,370 Nだ。中弾性率のT800HとT1000Gでも、弾性率はともに294 GPaだが、強度には約16%の差がある。','Tensile strength is the maximum stress sustained in the test. For a hypothetical area of 1 mm², each MPa corresponds to 1 N. The difference between 3,530 and 4,900 MPa amounts to 1,370 N. T800H and T1000G also share a modulus, 294 GPa, yet their strengths differ by 16%.'),
         manual],
        [t('長さ1 m、質量1 gにそろえる','One metre and one gram'),
         t('同じ質量を使えるなら、密度の小さい繊維ほど太くできる。長さ L、質量 m、密度 ρ の一様な束では、繊維の総断面積は m/(ρL)。強度を σ とすると、破断荷重の目安は (σ/ρ)×m/L となる。長さと質量を固定した途端に、比強度 σ/ρ が力の大小を決める。','A less dense fibre gives more area for the same mass. A uniform bundle of length L, mass m and density ρ has a fibre area of m/(ρL). Multiplying by strength σ gives a nominal breaking load of (σ/ρ) × m/L. At fixed mass and length the deciding factor is specific strength.'),
         manual,
         t('全繊維が均等に荷重を負担すると仮定しよう。1 m、1 gでの計算値はT1000Gが約3.54 kN、M60Jが約1.98 kN。逆に、同じ力で伸びを小さくしたければ、軸方向のばね定数 (E/ρ)×m/L² を比べる。M60Jの比弾性率はT1000Gの約1.87倍で、伸びは約54%に抑えられる。','Assume equal load sharing. For 1 m and 1 g the estimates are 3.54 kN for T1000G and 1.98 kN for M60J. To limit extension, compare axial stiffness (E/ρ) × m/L². The specific modulus of M60J is 1.87 times that of T1000G, so it extends only about 54% as far under the same force. For the same fibre length, doubling the mass doubles both stiffness and load capacity. The two performance ratios stay fixed.'),
         manual],
        [t('炭素化の途中で繊維を引くとどうなるか','Drawing the fibre during carbonisation'),
         t('弾性率が変わる過程を、Yuらはポリアクリロニトリル（PAN）系繊維で調べた。1,400℃の炭素化工程で延伸率を0、5、10、15%に変え、続いて無張力で2,400℃まで加熱して黒鉛化した。延伸率10%の試料では、単繊維の弾性率が408.6 GPaに達した。','Yu and colleagues drew polyacrylonitrile (PAN) fibres by 0, 5, 10 or 15% during carbonisation at 1,400 °C. They then graphitised the fibres at 2,400 °C without tension. The single-filament modulus reached 408.6 GPa after 10% drawing.'),
         draw,
         t('X線回折から推定した黒鉛層の面内の結晶子サイズは、延伸なしで3.94 nm、10%で8.78 nm、15%では5.13 nmに戻った。引くほど結晶子が大きくなるわけではない。市販品の強度差の原因を調べるには、同じ試験長での単繊維の破断応力の分布と、破断が始まった場所の観察も組み合わせたい。','The in-plane crystallite size inferred from X-ray diffraction rose from 3.94 nm at zero draw to 8.78 nm at 10%, then fell to 5.13 nm at 15%. To explain the commercial strength differences, one could compare failure stress distributions at a common gauge length and examine fracture origins. The test geometry matters here. Yu’s group pulled individual filaments, whereas Toray reports resin-impregnated bundles. None of the four laboratory draw ratios can be assigned to a commercial grade from this comparison.'),
         refs(draw,manual)]
      ],
      see:[related('hardness','ダイヤモンドの硬さ','Diamond hardness'),related('wire','銅線とアルミ線の質量','Copper and aluminium wire mass'),notes('6-c',t('炭素','Carbon'))],
      sources:refs(manual,draw)
    },
    'element-history':{
      description:t('元素の発見年を118元素の周期表でたどります。ニホニウムの初合成・発見認定・命名、アルミニウムの単離を例に、PubChemの年を読み解きます。','Explore discovery dates for 118 elements and see why synthesis, recognition and naming give different dates for nihonium.'),
      question:t('ニホニウムの発見は2004年、2015年、それとも2016年？','Which year belongs to nihonium, 2004, 2015 or 2016?'),
      lead:t('理研が113番元素の合成に初めて成功したのは2004年。発見が認定されたのは2015年、ニホニウム（Nh）という名前が正式に発表されたのは2016年です。PubChemの周期表には、この三つのうち最初の年が入っています。','RIKEN first synthesised element 113 in 2004. Credit for the discovery came in 2015, followed by the official announcement of the name nihonium (Nh) in 2016. PubChem uses the first of those years.'),
      refs:refs(pc,riken,iupac),
      figure:t('発見年を周期表でたどる','Explore discovery dates on the periodic table'),
      guide:t('1869年と1900年を切り替え、色の付いた元素がどこに増えるか比べてください。元素を選ぶと、現在の名前と原表の記載を確認できます。','Switch between 1869 and 1900 and see where new entries appear. Select an element to check its modern name and the value in the source.'),
      caption:t('PubChemの YearDiscovered 欄を現代の周期表に配置しました。数値の105件だけを累計し、Ancientの13件は斜線で示します。各時代に知られていた元素の総数を復元した図ではありません。','The modern table is coloured by PubChem’s YearDiscovered field. Counts cover 105 numerical entries. Hatching marks 13 entries labelled Ancient. The display cannot reconstruct how many elements people knew at the time.'),
      credit:pc,
      sections:[
        [t('1869年に色が付くのは51元素','Why 51 cells light up in 1869'),
        t('1669年ではリン（P）だけが該当し、1869年で51、1900年で70、2010年で105に達します。これは原表で年が数字の行に限り、その値が指定年以下なら1件として数えた結果です。','Phosphorus (P) is the only dated entry through 1669. The count reaches 51 in 1869, 70 in 1900 and 105 in 2010. Each entry counts once if its year is numeric and no later than the selected year.'),pc,
        t('たとえばアルミニウム（Al）は原表でAncientに分類されます。一方、英国王立化学会はエルステッドによる金属アルミニウムの単離を1825年としています。Ancientをすべて古代の単離例として足すと、この違いを取りこぼします。','PubChem marks aluminium (Al) as Ancient. The Royal Society of Chemistry dates Hans Christian Ørsted’s isolation of the metal to 1825. Counting every Ancient entry as a metal or other element isolated in antiquity would erase distinctions like this one.'),refs(pc,rsc)],
        [t('113番元素をどう見分けたか','How did the team identify element 113?'),
        t('理研のグループはビスマスに亜鉛イオンを照射しました。目的の原子核は短時間で別の原子核に変わります。そこで、アルファ崩壊で次々に生じる原子核を追い、既知の原子核の崩壊とつながるかを調べました。','The RIKEN team bombarded bismuth with zinc ions. The nucleus they sought quickly transformed into another one. The team followed successive alpha decays to see whether the sequence connected to known nuclei.'),chain,
        t('理研は2004年7月、2005年4月、2012年8月に合成に成功しました。2012年には既知の原子核に至る崩壊の連なりが得られ、出発点を113番元素と同定する根拠が強まりました。','RIKEN reported successful synthesis in July 2004, April 2005 and August 2012. In 2012, a decay chain leading to known nuclei strengthened the identification of element 113 as the starting point.'),refs(chain,riken)],
        [t('一つの年にまとめると何が消えるか','What a single date leaves out'),
        t('IUPACによる発見の帰属の発表と、名称・記号の発表は別の手続きです。初合成から認定までの差は暦年で11年、名称発表までなら12年。現在の記号Nhが2004年に決まっていたわけではありません。','IUPAC announced the attribution of the discovery and the approval of the name and symbol separately. The differences in calendar years from first synthesis are 11 and 12 respectively. The symbol Nh came later than the 2004 experiment.'),iupac,
        t('新元素の確認にかかる時間は短くなったのでしょうか。検証するには、初観測の論文、確認実験、認定、命名に日付を分け、同じ定義で追える元素同士を比較します。発見年の列だけではこの問いに答えられません。','Has confirmation become faster? A test would need separate dates for first reports, confirming experiments, recognition and naming, with consistent definitions across elements. A single discovery-year column cannot answer that question.'),refs(pc,iupac)]
      ],
      see:[elements,notes('13-al',t('アルミニウム','Aluminium')),related('atlas','元素資源の世界地図','World map of mineral resources')],
      sources:refs(pc,rsc,riken,chain,iupac)
    },
    'high-k':{
      description:t('半導体のゲート絶縁膜にハフニウム系材料を使う理由を、Intelの45 nm世代の報告と酸化膜換算厚さ（EOT）の計算で解説します。','Explore the role of hafnium in Intel’s 45 nm transistors and calculate how a high-k gate dielectric changes physical thickness at fixed capacitance.'),
      question:t('絶縁膜を厚くしても、なぜゲートで電流を制御できる？','How can a thicker insulator preserve gate control?'),
      lead:t('ゲート絶縁膜を厚くすると、トンネル効果で膜を通り抜ける電子が減る一方、静電容量も小さくなります。厚みを増しても容量を保てるように、比誘電率の高い材料を使います。Intelは2007年、45 nm世代でハフニウム（Hf）系の膜を採用し、従来の二酸化ケイ素（SiO₂）に比べてゲートの漏れ電流が10分の1未満になったと発表しました。','A thicker gate insulator makes it harder for electrons to tunnel through. A high dielectric constant helps retain capacitance as thickness increases. In 2007 Intel reported that its 45 nm process used a hafnium-based film and reduced gate leakage to less than a tenth of the value with silicon dioxide (SiO₂).'),
      refs:refs(intel,explainer),
      figure:t('トランジスタの絶縁膜を厚くできる条件','How thick can the dielectric be at fixed capacitance?'),
      guide:t('断面の各部を選んで役割を確認できます。比誘電率 k を変えると、厚さ1.0 nmのSiO₂と同じ静電容量になる仮想膜の厚さが変わります。','Select a layer to explore its role. Vary k to find the thickness of a model film with the same capacitance as 1.0 nm of SiO₂.'),
      caption:t('2007年の報告をもとに接合や配線を簡略化した断面です。棒の長さだけが膜厚に比例します。k = 4〜30は試算範囲で、実製品の膜の組成や厚さを推定したものではありません。','The schematic simplifies junctions and wiring in the 2007 process. Only the bars scale with thickness. The range k = 4–30 is for exploring the model. It does not establish the composition or thickness of the production film.'),
      credit:refs(mistry,intel,eot),
      sections:[
        [t('45 nmと1.0 nmは何を表すか','What do 45 nm and 1.0 nm measure?'),
        t('45 nmはここではプロセス世代の呼び名です。Mistryらの報告には、ひずみシリコンのトランジスタ、ハフニウム系のゲート絶縁膜、金属ゲート、9層の銅配線が登場します。金属元素のHfは絶縁膜の成分に、銅は電気を通す配線に使われています。','Here 45 nm identifies a process generation. Mistry and colleagues describe strained silicon transistors, a hafnium-based gate dielectric, metal gates and nine copper interconnect layers. The elements serve distinct functions in different parts of the chip.'),mistry,
        t('同報告の1.0 nmは酸化膜換算厚さ（EOT）です。同じ面積で同じ静電容量を与えるSiO₂の厚さに換算した値です。一方、Intelが前世代の65 nmプロセスで最薄1.2 nmとしたのはSiO₂膜そのものの厚さです。','The 1.0 nm value is the equivalent oxide thickness (EOT), the thickness of SiO₂ that would give the same capacitance over the same area. Intel’s figure of as little as 1.2 nm for its previous 65 nm process described the physical SiO₂ film.'),refs(mistry,intel)],
        [t('比誘電率を20とすると5.13 nm','Why k = 20 gives 5.13 nm'),
        t('平行板の間を一様な誘電体で満たすと、単位面積あたりの静電容量は C/A = ε₀k/t。ε₀ は真空の誘電率、t は膜厚です。SiO₂の比誘電率を3.9とすると、同じ容量を保つ条件は t = EOT × k/3.9。k = 20なら t ≈ 5.13 nmです。','For a uniform dielectric between parallel plates, capacitance per area is C/A = ε₀k/t, with vacuum permittivity ε₀ and film thickness t. Using 3.9 for SiO₂ gives t = EOT × k/3.9. At an EOT of 1.0 nm and k = 20, t is about 5.13 nm.'),eot,
        t('界面にも絶縁層があれば、直列のコンデンサーとして各層のEOTが足し合わされます。たとえば全体の1.0 nmのうち0.4 nmをSiO₂が占めると仮定すれば、k = 20の層に残るのは換算で0.6 nm、実厚で約3.08 nmです。','An insulating interface adds another capacitor in series, so the layers contribute separately to EOT. Suppose 0.4 nm of a 1.0 nm EOT budget comes from SiO₂. The layer with k = 20 then contributes 0.6 nm of EOT, corresponding to about 3.08 nm of physical thickness.'),eot],
        [t('絶縁膜と配線で逆の性質を求める理由','Why the wiring uses a low-k insulator'),
        t('ゲートでは電圧をかけてチャネルに電荷を誘起したいため、大きな容量が役立ちます。配線同士では電位差の変化に伴って充放電する電荷を抑えたいので、小さな容量が有利です。報告にはゲートの高誘電率膜と、配線間の低誘電率膜が共存しています。','At the gate, a large capacitance helps a voltage induce charge in the channel. Between wires, a small capacitance reduces the charge that must move when voltages change. The process uses both high-k gate insulation and low-k insulation between interconnects.'),refs(mistry,explainer),
        t('漏れ電流の低減を膜厚だけで説明できるでしょうか。容量の式に電流の情報はありません。検証には、同じEOTで界面層を変えた試料を作り、温度と印加電圧をそろえて電流密度を比較する必要があります。','Could thickness alone explain the leakage reduction? The capacitance equation gives no leakage current. A test could vary the interface layer at fixed EOT and compare current densities at matched temperature and voltage.'),refs(explainer,eot)]
      ],
      see:[notes('14-si',t('シリコン','Silicon')),app('ai','dielectric','Data &amp; AI · '+t('無機結晶の誘電特性','Dielectric properties')),review('2612/2026-12-17_mattergen2-high-k-dielectrics','高誘電率材料の設計','Designing high-k materials'),related('nobel','量子トンネル効果','Quantum tunnelling')],
      sources:refs(mistry,intel,explainer,eot)
    },
    solar:{
      description:t('ペロブスカイト太陽電池とシリコンタンデムの変換効率を、2013〜2026年の研究セル44件で比較。面積と測定年をそろえたときの違いを調べます。','Compare 44 perovskite and perovskite/silicon research-cell results from 2013 to 2026. Filter by area and year to see which efficiencies can be compared.'),
      question:t('変換効率28.0%と35.5%。測定面積までそろえると？','28.0% and 35.5% efficiency. What happens when we match the areas?'),
      lead:t('2026年の研究セルで、ペロブスカイト単接合の28.0%と、シリコンを重ねたタンデムの35.5%を比べると、差は7.5ポイントです。ところが測定面積はそれぞれ0.051 cm²と1.003 cm²で、約20倍違います。この2件だけでは、積層による効果を切り分けられません。','A 2026 perovskite single junction reached 28.0% efficiency and a perovskite/silicon tandem reached 35.5%. The gap is 7.5 percentage points. Their measured areas, 0.051 and 1.003 cm², differ by a factor of nearly 20. These results alone cannot isolate the effect of stacking the two absorbers.'),
      refs:refs(workbook+' · #560, #567',v68,longi),
      figure:t('研究セルの効率を測定面積で比べる','Filter research-cell efficiency by measurement area'),
      guide:t('まず測定年の上限を2020年に戻し、次に2026年で面積を約1 cm²に絞ってみてください。輪で囲んだ点は各方式でその年までに得られた最高値です。','Set the last measurement year to 2020. Then return to 2026 and narrow the area to about 1 cm². Rings mark the highest efficiency in each series through the selected year.'),
      caption:t('米国の国立研究所NLRの表から1 sun（非集光）の2区分を抽出。横軸は測定年、縦軸は原表の統合効率です。1点が1件で、点が重なる場合があります。面積区分の空欄は「—」。出力は放射照度を1,000 W/m²と仮定した計算値です。','Two cell types at one sun from the NLR table. Each point plots the combined efficiency of one measurement against its year. Some points overlap. A dash indicates a missing area type. Power is calculated assuming an irradiance of 1,000 W/m².'),
      credit:refs(nlr,workbook,guide,notice),
      sections:[
        [t('太陽光を二つの材料で分けて受ける','Splitting sunlight between two absorbers'),
        t('ペロブスカイトは組成によって吸収する光の波長域を調節できます。タンデムでは上の層が光の一部を吸収し、透過した光を下のシリコンで利用します。2020年、Al-Ashouriらは上層のバンドギャップを1.68 eVとし、界面での正孔の取り出しを改善して認証効率29.15%を報告しました。','Changing a perovskite’s composition shifts the light it absorbs. In a tandem, silicon uses light transmitted by the top cell. In 2020 Al-Ashouri and colleagues reported a certified 29.15% efficiency with a 1.68 eV perovskite absorber and improved hole extraction at the interface.'),refs(doe,tandem),
        t('全記録を選び、年の上限を2020年にすると、タンデムの最高値は29.5%です。論文と同じ29.15%の記録（#491）のほかに、同年12月のOxford PVの記録（#501）があるためです。年ごとの最高値だけを残すと、先行研究の到達点を見落とします。','With all areas included, why does the 2020 filter show 29.5% for the tandem? In addition to the 29.15% entry (#491), the table includes an Oxford PV cell measured in December (#501). Keeping only the annual maximum would hide the earlier result.'),refs(workbook+' · #491, #501',tandem)],
        [t('面積をそろえると測定年がずれる','Matching area can separate the years'),
        t('開口面積（ap）は主要な電極などを含む開口部の面積です。指定照射面積（da）では電極などの一部が照射範囲の外にあります。単接合28.0%のセルは小面積で、効率表第68版でも通常の同分類の記録とは別の表に載っています。','The aperture area (ap) includes essential components such as contacts within the opening. With designated illumination area (da), some major components lie outside the illuminated region. The small 28.0% cell appears among notable exceptions in version 68 of the efficiency tables.'),refs(guide,v68),
        t('ここで独自に da かつ0.95〜1.05 cm²に限ると、単接合は26件から4件、タンデムは18件から10件に減ります。単接合の最高値は2019年の21.6%。この条件での差13.9ポイントには7年の隔たりがあり、2026年同士の比較にはなりません。','Our filter for da and 0.95–1.05 cm² leaves 4 of 26 single junctions and 10 of 18 tandems. The highest remaining single-junction value is 21.6% from 2019. The resulting 13.9-point gap spans seven years. There is no matched 2026 pair under this filter.'),workbook+' · #477, #567'],
        [t('35.5%のセルから何ワット取り出せるか','How much power does the 35.5% cell deliver?'),
        t('放射照度1,000 W/m²なら、1.003 cm²に入射する光のパワーは100.3 mWです。効率を掛けると、最大出力の計算値は約35.6 mW。これは研究セルの一点の換算です。パネルの発電量を求めるには、設置場所の日射や温度、配線などの損失も必要です。','At 1,000 W/m², the incident power on 1.003 cm² is 100.3 mW. Applying 35.5% efficiency gives about 35.6 mW at maximum power. Estimating a panel’s energy yield would also require site irradiance, temperature and system losses over time.'),refs(workbook+' · #567',guide),
        t('元表は全製品や全実験の調査ではありません。測定機関ごとに不確かさの評価があり、#560の不確かさ欄は空欄です。方式の効果を検証するには、面積と定義、スペクトル、温度をそろえ、複数の試料で安定出力とそのばらつきを比較する必要があります。','The source selects research results and does not cover every product or experiment. Test centres assess uncertainty individually. The workbook leaves that field blank for #560. To test architecture effects, match area, area definition, spectrum and temperature, then compare stabilised power and its spread across replicate devices.'),refs(nlr,guide,workbook)]
      ],
      see:[notes('14-si',t('シリコン','Silicon')),review('2605/2026-05-30_hybrid-perovskite-alloy-stability-ML','ペロブスカイト合金の安定性','Perovskite alloy stability'),related('high-k','半導体とハフニウム','Hafnium in chips')],
      sources:refs(nlr,workbook,notice,guide,v68,tandem,longi,doe)
    }
  }
}
