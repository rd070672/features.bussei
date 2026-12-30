export function evidence(en,t,link,notes,app){
  const refs=(...a)=>a.join(' · ')
  const related=(slug,ja,eng)=>link((en?'/en/':'/')+slug+'/',t(ja,eng))
  const review=(path,ja,eng)=>link('https://review.bussei.jp/topic/'+path,'Review · '+t(ja,eng+' (in Japanese)'))
  const elements=app('tools','tools/elements','Tools · '+t('元素周期表と物性データ','Periodic table and material properties'))
  const mechanical=app('ai','elastic-2015','Data &amp; AI · '+t('無機結晶の弾性特性','Elastic properties of inorganic crystals'))
  const hard=link('https://www.mdpi.com/2073-4352/7/12/369','Dub et al. · Crystals 7 (2017) 369, §3.3, Tables 1–2 &amp; Fig. 2')
  const nist=link('https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication702.pdf#page=27','Westbrook · NBS SP 702 (1985), Vickers Hardness, p. 17')
  const manual=link('https://www.toraycma.com/wp-content/uploads/Torayca-Technical-Manual_4-28-2020.pdf#page=8','Toray · TORAYCA Technical Manual (2020), Typical Fiber Properties, p. 5')
  const sheets=refs(link('https://www.toraycma.com/wp-content/uploads/T1100G-Data-Sheet.pdf#page=1','Toray · T1100G, p. 1'),link('https://www.toraycma.com/wp-content/uploads/M60J-Data-Sheet.pdf#page=1','Toray · M60J, p. 1'))
  const carbon=link('https://doi.org/10.1088/0022-3727/20/3/007','Johnson · J. Phys. D 20 (1987) 286, abstract')
  const zhou=link('https://doi.org/10.1016/j.carbon.2014.04.073','Zhou et al. · Carbon 76 (2014) 232–239, abstract &amp; experimental section')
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
      description:t('ダイヤモンドのビッカース硬さ79.7 GPaを原子間力顕微鏡による圧痕の測定から再計算。cBNの結晶方位と、対角線の読み方による違いを調べます。','Recalculate the reported 79.7 GPa Vickers hardness of diamond from an AFM measurement and compare two orientations of cubic boron nitride.'),
      question:t('同じ圧痕でも、対角線の読み方で硬さはどれだけ変わる？','How much can two readings of one indent change the hardness?'),
      lead:t('合成ダイヤモンドの (111) 面を4.91 Nで押したとき、Dubらが報告したビッカース硬さは79.7 GPaでした。ところが画像の対角線をそのまま式に入れると、同じ補正係数でも56.1 GPaになります。違いを生むのは、圧子が触れた範囲をどこまでと見るかです。','Dub and colleagues reported a Vickers hardness of 79.7 GPa for the (111) face of synthetic diamond under 4.91 N. Using the diagonal visible in the image gives 56.1 GPa with the same correction. The difference comes down to how the contact area is defined.'),
      refs:hard,
      figure:t('圧痕の対角線を変えてみる','Vary the indentation diagonal'),
      guide:t('試料を選び、対角線を5%長くしてみてください。実線は論文の換算値、破線は試算に使う正方形です。変化率が0%なら重なります。','Select a sample and increase the diagonal by 5%. The solid square uses the published equivalent diagonal. The dashed square shows the trial value. They coincide at 0%.'),
      caption:t('表は荷重、等面積の正方形の対角線、ビッカース硬さの報告値。cBN (111) B は表の8.84 µmで計算すると48.1 GPa、報告値は48.2 GPaです。±10%は仮定した範囲で、測定の不確かさを表しません。','The table lists reported loads, equivalent diagonals and Vickers hardness. For cBN (111) B, the printed 8.84 µm gives 48.1 GPa versus the reported 48.2 GPa. The ±10% range is hypothetical and carries no estimate of measurement uncertainty.'),
      credit:refs(hard,link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+' · '+t('数値を抜粋し再計算・作図','Selected values, recalculated and replotted')),
      sections:[
        [t('硬さの式に長さの二乗が入る理由','Why the diagonal is squared'),
        t('四角すいの圧子を押し込むと、試料にくぼみが残ります。相似な圧痕では面積が長さの二乗に比例します。荷重 F を N、対角線 d を µm で入れると、硬さは H [GPa] = 1000 C F / d²。理想的な圧子での係数 C は1.8544です。式の1000は単位換算によるものです。','A square pyramid pressed into a surface leaves an impression. For geometrically similar impressions, area scales with the square of length. With force F in N and diagonal d in µm, H [GPa] = 1000 C F / d². The ideal indenter gives C = 1.8544. The factor of 1000 converts the units.'),nist,
        t('ダイヤモンドの圧子自体も弾性変形します。論文の補正係数はダイヤモンドで1.9501、立方晶窒化ホウ素（cBN）で1.9184。係数と荷重を固定すると、d を5%長く読むだけで H は 1/1.05² 倍、約9.3%小さくなります。','The diamond tip also deforms elastically. The authors used 1.9501 for diamond and 1.9184 for cubic boron nitride (cBN). Holding load and coefficient fixed, a 5% longer diagonal reduces H by about 9.3%, since it multiplies H by 1/1.05².'),hard],
        [t('画像の13.06 µmが10.96 µmになるまで','From 13.06 to 10.96 µm'),
        t('原子間力顕微鏡（AFM）の像に見える対角線は13.06 µm。著者らは、黒鉛への相変化を示す領域から投影接触面積 A を約60.05 µm²と見積もりました。同じ面積を持つ正方形に置き換えると d = √(2A) ≈ 10.96 µm。これで79.7 GPaを再現できます。','The diagonal in the atomic force microscope (AFM) image measures 13.06 µm. The authors used the region they identified as transformed to graphite to estimate a projected contact area A of about 60.05 µm². A square of that area has d = √(2A) ≈ 10.96 µm, reproducing 79.7 GPa.'),hard,
        t('ナノ多結晶cBN焼結体については、表2の81.40 µm²を式(4)に入れると12.76 µmとなり、表の12.51 µmとは一致しません。どの値に差異の原因があるかは表だけでは判定できず、この試料は操作図から外しました。','For the nanopolycrystalline cBN compact, inserting 81.40 µm² from Table 2 into equation (4) gives 12.76 µm. The table lists 12.51 µm. The table alone cannot resolve the discrepancy, so we omitted this specimen from the interactive figure.'),hard],
        [t('同じ面でも圧子の向きで変わるか','Does the orientation matter on one face?'),
        t('cBNの (001) 面で荷重を1.96 Nにそろえると、⟨100⟩方向は49.4 GPa、⟨110⟩方向は43.4 GPaでした。差は6.0 GPa。材料名だけを頼りに一つの硬さを割り当てると、この差は見えなくなります。','For cBN (001) under 1.96 N, the reported values are 49.4 GPa along ⟨100⟩ and 43.4 GPa along ⟨110⟩. Assigning a single number to cBN would hide a 6.0 GPa difference.'),hard,
        t('方位差の再現性を検証するなら、同じ結晶で圧痕の位置を変え、各方位で反復します。面積の判定者も変え、方位間の差と読み取りのばらつきを比べる必要があります。この表から全物質の硬さの順位は決められません。','To test reproducibility, repeat the indents at different positions on one crystal and have multiple readers trace the contact areas. Compare the orientation effect with the variation between readings. These measurements cannot establish a universal ranking of materials.'),hard]
      ],
      see:[related('carbon-fiber','炭素繊維の強度と弾性率','Carbon fibre strength and stiffness'),notes('6-c',t('炭素','Carbon')),mechanical],
      sources:refs(hard,nist)
    },
    'carbon-fiber':{
      description:t('炭素繊維の引張強度と弾性率を東レの6品種で比較。T1100GとM60Jの比強度・比弾性率を密度から計算し、軽さと伸びにくさの関係を読み解きます。','Compare tensile strength, modulus and density across six carbon fibre grades. See why T1100G and M60J trade places when you change the property.'),
      question:t('引っ張っても切れにくい繊維は、伸びにくい？','Does the fibre that withstands the most stress also stretch the least?'),
      lead:t('東レの炭素繊維T300とT700Sは、引張弾性率がともに230 GPaです。一方、引張強度は3,530 MPaと4,900 MPa。弾性域で同じ応力をかけたときの伸び方は似ていても、破断までに耐える応力はT700Sのほうが約39%大きくなります。','Toray reports the same tensile modulus, 230 GPa, for T300 and T700S. Their tensile strengths are 3,530 and 4,900 MPa. Similar stretching under a small applied stress can coexist with a 39% difference in strength.'),
      refs:manual,
      figure:t('密度と引張特性を6品種で比べる','Six grades plotted against density'),
      guide:t('縦軸を強度から弾性率に切り替え、T1100GとM60Jの位置を比べてください。品種を選ぶと密度で割った値も表示します。','Switch the vertical axis from strength to modulus and watch T1100G and M60J. Select a grade to see both properties divided by density.'),
      caption:t('標準・中・高弾性率の各区分から2品種ずつ選択。横軸は密度1.75〜1.95 g/cm³を拡大しています。表は左から品種、密度、引張強度、引張弾性率。樹脂含浸ストランド試験による引張特性の公称値です。','We selected two grades from each modulus class. The density axis spans 1.75–1.95 g/cm³. The table gives grade, density, tensile strength and modulus. Nominal tensile properties were measured on resin-impregnated strands.'),
      credit:refs(manual,sheets),
      sections:[
        [t('応力とひずみのグラフで何を見るか','Two readings from a stress–strain curve'),
        t('力を断面積で割ると応力、伸びを元の長さで割るとひずみです。縦軸に応力、横軸にひずみを取ると、弾性率は弾性域での傾き、引張強度は耐えた最大の引張応力です。','Stress is force per cross-sectional area. Strain is extension divided by original length. On a plot of stress against strain, modulus measures the elastic slope. Tensile strength is the highest tensile stress sustained.'),refs(carbon,zhou),
        t('この6品種の中で引張強度が最大なのはT1100Gの7,000 MPa、弾性率が最大なのはM60Jの588 GPaです。仮に応力を100 MPaとし、線形弾性を仮定すると、ひずみはT1100Gで約0.031%、M60Jで約0.017%です。','T1100G has the highest strength in this set at 7,000 MPa. M60J has the highest modulus at 588 GPa. Assuming linear elasticity at a stress of 100 MPa, strain would be about 0.031% for T1100G and 0.017% for M60J.'),sheets],
        [t('重さと長さが同じならどうなるか','Comparing fibres of equal mass and length'),
        t('一様な棒の質量を m、長さを L、密度を ρ とすると、断面積は m/(ρL) です。同じ質量と長さなら、耐えられる引張力の目安は引張強度を密度で割った比強度に、軸方向のばね定数は比弾性率 E/ρ に比例します。','A uniform rod of mass m, length L and density ρ has cross-section m/(ρL). At fixed mass and length, its ideal tensile load capacity scales with strength divided by density. Its axial spring constant scales with specific modulus E/ρ.'),manual,
        t('T1100Gの比強度は約3,911 kN·m/kgで、M60Jの約1.98倍です。逆にM60Jの比弾性率は約305 MN·m/kgで、T1100Gの約1.68倍。これは繊維方向だけを考えた換算で、積層板の強度や設計許容値には使えません。','T1100G has a specific strength of about 3,911 kN·m/kg, 1.98 times that of M60J. M60J has a specific modulus of about 305 MN·m/kg, 1.68 times that of T1100G. These axial comparisons do not establish laminate properties or design allowables.'),sheets],
        [t('繊維の中で何が違うのか','What changes inside a fibre?'),
        t('Johnsonは、弾性率と炭素層面の配向、強度と欠陥や組織の関係を整理しています。ZhouらはT300の受入材と1,400 ℃、1,600 ℃で熱処理した繊維を単繊維引張試験と透過電子顕微鏡で調べ、微結晶間の荷重伝達に着目しました。','Johnson linked modulus to the alignment of carbon layers and strength to flaws and structural organisation. Zhou and colleagues studied as-received T300 and fibres heat-treated at 1,400 and 1,600 °C, combining single-fibre tension tests and transmission electron microscopy to examine load transfer between crystallites.'),refs(carbon,zhou),
        t('公称値の表には個々の試験結果の分布がありません。配向の影響を確かめるには、試験長をそろえた単繊維で、配向分布と弾性率を測り、破断起点の観察結果を強度の分布と突き合わせるのが一案です。','The nominal values give no distribution of individual tests. One way to probe the role of orientation would be to measure alignment and modulus at a common gauge length, then compare fracture origins with the distribution of single-fibre strengths.'),refs(manual,zhou)]
      ],
      see:[related('hardness','ダイヤモンドの硬さ','Diamond hardness'),related('wire','銅線とアルミ線の質量','Copper and aluminium wire mass'),notes('6-c',t('炭素','Carbon'))],
      sources:refs(manual,sheets,carbon,zhou)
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
