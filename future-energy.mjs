import {seriesRail} from './series-rail.mjs'
import {readFileSync} from 'node:fs'
import {future,futureChapters} from './future.mjs'
import {energyArt} from './future-energy-art.mjs'
import {equation,plots} from './future-energy-plots.mjs'

const chapters=['one','two','three','four'].map(key=>JSON.parse(readFileSync(new URL('./future-chapter-'+key+'.json',import.meta.url),'utf8')))
const checks=JSON.parse(readFileSync(new URL('./future-chapter-checks.json',import.meta.url),'utf8'))
const stories=futureChapters.flatMap(c=>c.topics.filter(t=>t.article))
const sources={
 burstSlide:["ISSCC 2018 · Paper 16.3, slides 17–18, receiver power and start-up", "https://picture.iczhiku.com/resource/eetop/wykTJeHORAFEiNxX.pdf#page=27"],
 burstRx:["IBM · ISSCC 2018, paper 16.3, burst-mode optical receiver", "https://research.ibm.com/publications/a-56gbs-burst-mode-nrz-optical-receiver-with-68ns-power-on-and-cdr-lock-time-for-adaptive-optical-links-in-14nm-finfet-cmos"],
 recoveryFilm:["Operando visualization of void formation and recovery at lithium-solid electrolyte interfaces · Matter (2026), video microscopy and cross sections", "https://www.sciencedirect.com/science/article/pii/S2590238526003127"],
 twoLayer:["Thermal Behavior of Carbon-Phenolic/Silica Phenolic Dual-Layer Ablator Specimens · Materials 16 (2023), §3.2, Fig. 10 and Table 5", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10488554/"],
 stackLoss:["Evaluation of AC losses in stacked REBCO tapes · Plasma and Fusion Research 16 (2021), 2405071, abstract", "https://doi.org/10.1585/pfr.16.2405071"],
 freqSteel:["Yamabe et al. · Procedia Structural Integrity 2 (2016), abstract, room-temperature SM490B tests", "https://doi.org/10.1016/j.prostr.2016.06.068"],
 arrayShade:["Key challenges in perovskite–silicon tandems · Carbon Energy, § on shading", "https://doi.org/10.1002/cey2.70241"],
 operating:["Measuring metal halide perovskite single cell degradation · Sustainable Energy &amp; Fuels (2024), p. 3 of PDF", "https://doi.org/10.1039/D3SE01268A"],
 irPath:["Röttcher et al. · ChemElectroChem (2025), abstract", "https://doi.org/10.1002/celc.202500098"],
 supply:["Study of Void Formation · OSTI 2447916, discussion of lithium transport", "https://www.osti.gov/servlets/purl/2447916#page=28"],
 rates:["Slifka et al. · NIST, Fatigue measurement of pipeline steels, abstract", "https://www.nist.gov/publications/fatigue-measurement-pipeline-steels-application-gaseous-hydrogen-transport"],
 paths:["On-chip embedded cooling · Engineering, etched cooling technologies", "https://www.sciencedirect.com/science/article/pii/S2095809923001406"],
 arcjet:["NASA · Performance envelope for PICA, NTRS 20160000305", "https://ntrs.nasa.gov/citations/20160000305"],
 targetFlux:["ITER · Divertor, vertical target heat loads", "https://www.iter.org/machine/divertor"],
 cast:["Self-castellation · Nucl. Mater. Energy (2016), Table 1", "https://doi.org/10.1016/j.nme.2016.10.025"],
 wSurface:["ITER-W monoblocks · J. Nucl. Mater., abstract", "https://doi.org/10.1016/j.jnucmat.2014.11.002"],
 pulse:["Long-pulse high heat flux tests · Nucl. Mater. Energy (2024), abstract", "https://doi.org/10.1016/j.nme.2024.101687"],
 shade:["Cell-Level Reliability Testing · OSTI 1821614, Shading-Induced Damage", "https://www.osti.gov/servlets/purl/1821614#page=8"],
 barrier:["Barrier Reinforcement · OSTI 2406171, abstract", "https://www.osti.gov/servlets/purl/2406171#page=1"],
 nickel:["NiOₓ hole-transport layers · EES Solar (2026), p. 323", "https://doi.org/10.1039/D5EL00206K"],
 porous:["Porous Ir electrodes · Adv. Mater., abstract", "https://doi.org/10.1002/adma.202409386"],
 lattice:["La-assisted anchoring · Nature Communications (2025), abstract", "https://doi.org/10.1038/s41467-025-63577-x"],
 twinned:["Ir–IrO₂ interfaces · Adv. Mater. (2026), abstract", "https://doi.org/10.1002/adma.73818"],
 precip:["Degradation Mechanisms · OSTI 1889748, p. 22", "https://www.osti.gov/pages/servlets/purl/1889748#page=22"],
 pore:["Dixit et al. · ACS Appl. Energy Mater. (2021), abstract", "https://doi.org/10.1021/acsaem.0c02053"],
 voids:["Linking Void and Interphase Evolution · OSTI 1812022, abstract", "https://www.osti.gov/pages/servlets/purl/1812022#page=3"],
 alloy:["Imaging the evolution of lithium–solid electrolyte interfaces · PMC12062494, abstract", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12062494/"],
 x100:["Slifka et al. · NIST (2013), X52 and X100, abstract", "https://www.nist.gov/publications/fatigue-crack-growth-two-pipeline-steels-pressurized-hydrogen-environment"],
 twoX:["Slifka et al. · NIST, two X52 pipes, abstract", "https://www.nist.gov/publications/fatigue-crack-growth-two-x52-pipeline-steels-pressurized-hydrogen-environment"],
 threeX:["Drexler et al. · NIST (2017), three steels, abstract", "https://www.nist.gov/publications/fatigue-crack-growth-rates-api-x70-pipeline-steels-pressurized-hydrogen-gas-compared"],
 joint:["Drexler et al. · J. Res. NIST 124 (2019), abstract", "https://doi.org/10.6028/jres.124.008"],
 acLine:["Development of REBCO HTS power cables · Fig. 2", "https://doi.org/10.1016/j.phpro.2012.06.193"],
 acHeat:["ORNL · OSTI 639729, AC loss calorimetry", "https://www.osti.gov/servlets/purl/639729#page=10"],
 acAngle:["Angular dependence of AC losses · arXiv:1109.2747", "https://arxiv.org/abs/1109.2747"],
 acRound:["Hysteresis loss scaling of round REBCO cables · Superconductivity (2025)", "https://doi.org/10.1016/j.supcon.2025.100165"],
 single:["Single-phase silicon sensor cooling · arXiv:1604.08776, §2", "https://arxiv.org/abs/1604.08776"],
 velo:["LHCb VELO Upgrade I · arXiv:2112.12763, abstract", "https://arxiv.org/abs/2112.12763"],
 steam:["STEAM · IEEE ICCAD (2013), abstract", "https://doi.org/10.1109/ICCAD.2013.6691127"],
 gradient:["Semi-analytical thermal modelling · IEEE TCAD (2014), abstract", "https://doi.org/10.1109/TCAD.2014.2323194"],
 wangLoss:["Wang et al. · Surface participation, arXiv:1509.01854, abstract", "https://arxiv.org/abs/1509.01854"],
 taLoss:["Disentangling Losses in Tantalum · arXiv:2301.07848, abstract", "https://arxiv.org/abs/2301.07848"],
 oxide:["Localisation of circuit losses · arXiv:2012.07604, abstract", "https://arxiv.org/abs/2012.07604"],
 boron:["Acceptor-induced bulk loss · arXiv:2402.17155, abstract", "https://arxiv.org/abs/2402.17155"],
 miller:["Miller · Attojoule Optoelectronics, arXiv:1609.05510", "https://arxiv.org/abs/1609.05510"],
 ring:["Silicon microring modulator · arXiv:2509.01555, abstract", "https://arxiv.org/abs/2509.01555"],
 receiver:["1.024 Tb/s receiver · arXiv:2601.07709, abstract", "https://arxiv.org/abs/2601.07709"],
 pam:["3D-integrated BiCMOS receiver · arXiv:2511.23196, abstract", "https://arxiv.org/abs/2511.23196"],
 eft:["NASA · Avcoat post-flight assessment, EFT-1, NTRS 20160009110", "https://ntrs.nasa.gov/citations/20160009110"],
 history:["NASA Langley · EFT-1 to Artemis II, NTRS 20260004998", "https://ntrs.nasa.gov/citations/20260004998"],
 charModel:["NASA · CHAR, NTRS 20160005889, Fig. 6", "https://ntrs.nasa.gov/citations/20160005889"],
 apollo:["NASA · Apollo spacesuit systems, NTRS 20090015239", "https://ntrs.nasa.gov/citations/20090015239"],
 cloth:["NASA · Abrasion of candidate fabrics, NTRS 20090040698", "https://ntrs.nasa.gov/citations/20090040698"],
 optTest:["NASA · Effect of simulant type, NTRS 20100033112", "https://ntrs.nasa.gov/citations/20100033112"],
 orbit:["NASA · Spacesuit fabrics in low Earth orbit, NTRS 20120013873", "https://ntrs.nasa.gov/citations/20120013873"],
 htcc:["NASA · HTCC packages, NTRS 20230005430", "https://ntrs.nasa.gov/citations/20230005430"],
 pack:["NASA · Packaging technologies, NTRS 20130013849", "https://ntrs.nasa.gov/citations/20130013849"],
 uv:["NASA · UV imaging electronics, NTRS 20250003274", "https://ntrs.nasa.gov/citations/20250003274"],
 ori:['NASA · Artemis I (2024), Investigation Process','https://www.nasa.gov/missions/artemis/nasa-identifies-cause-of-artemis-i-orion-heat-shield-char-loss/'],
 under:['J. C. Ferguson et al. · Under Pressure (2026), abstract','https://ntrs.nasa.gov/citations/20260006849'],
 post:['NASA · Artemis II (2026-10-15), post-flight assessment','https://www.nasa.gov/missions/artemis/artemis-2/rigorous-analysis-confirms-nasas-artemis-ii-heat-shield-performance/'],
 darcy:['A. B. Oliver · NASA NTRS 20170004352 (2017), p. 5','https://ntrs.nasa.gov/api/citations/20170004352/downloads/20170004352.pdf#page=5'],
 black:['J. Black &amp; A. Fritz · IEEE Aerospace (2023), Figs. 11–12, 19, Tables 8–12','https://ntrs.nasa.gov/citations/20230000758'],
 cal:['R. J. Jones et al. · ICES-2026-264, Tables 2–3','https://ntrs.nasa.gov/citations/20260002935'],
 roll:['S. McFarland et al. · ICES (2026), Ortho Fabric Tumbler Dust Results','https://ntrs.nasa.gov/citations/20260005416'],
 optical:['R. J. Jones et al. · ICES-2026-164, Table 3, Fig. 4','https://ntrs.nasa.gov/citations/20260002937'],
 venera:['NASA Astrobiology · Venus’ Role in Understanding Habitable Worlds','https://astrobiology.nasa.gov/news/venus-role-in-understanding-habitable-worlds/'],
 osc:['P. G. Neudeck et al. · AIP Advances (2016), Figs. 1–4','https://doi.org/10.1063/1.4973429'],
 glenn:['NASA Glenn · GEER, April 2016 test','https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/electronics-demonstrate-operability-in-simulated-venus-conditions/'],
 sic:['P. G. Neudeck et al. · IEEE JEDS (2018 online), Fig. 3','https://doi.org/10.1109/JEDS.2018.2882693'],
 clock:['NASA Glenn · Venus Overview (2023), slide 21','https://ntrs.nasa.gov/api/citations/20230009203/downloads/VSE%20311%20Venus%20Overview%20Hunter%20fin%201.pdf#page=21'],
 guide4:['NASA Glenn · JFET IC Technical Guide','https://www.nasa.gov/glenn/research/silicon-carbide-electronics-sensors/junction-field-effect-transistor-integrated-circuit-technical-guide/'],
 gap:['NASA · Wide Band-Gap Devices (2023), slide 18','https://ntrs.nasa.gov/api/citations/20230010437/downloads/20230010437-Osheroff-2023-SC-Presentation_v2.pdf#page=18'],
 gaa:['A. Masurkar et al. · APL Electronic Devices (2026), abstract','https://doi.org/10.1063/5.0350448'],
 sensor:['NASA · Sensor System Development for Long-Lived Venus (2025), chemical microsensors','https://ntrs.nasa.gov/citations/20250007557'],
 tech:['NASA Glenn · 175-transistor clock ICs, 2018 tests','https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/integrated-circuits-to-enable-exploration-of-the-harshest-environments-in-solar-system/'],
 wu:['Z. Wu et al. · Nature Electronics (2025), Figs. 1–4, Methods','https://doi.org/10.1038/s41928-025-01449-4'],
 erp:['R. van Erp et al. · Nature (2020), abstract','https://doi.org/10.1038/s41586-020-2666-1'],
 xiao:['W. Xiao et al. · Nature Electronics (2026), abstract','https://doi.org/10.1038/s41928-026-01724-y'],
 guide:['P. Krantz et al. · A quantum engineer’s guide to superconducting qubits (2019), Fig. 4, pp. 13–14','https://arxiv.org/abs/1904.06560'],
 ta:['M. W. Olszewski et al. · Nature Materials (2026), abstract','https://doi.org/10.1038/s41563-026-02718-z'],
 tap:['M. W. Olszewski et al. · arXiv:2601.20091v1 (2026), Sections II–III, Figs. 1–4','https://arxiv.org/html/2601.20091v1'],
 bland:['M. P. Bland et al. · Nature (2025), Figs. 1–3','https://doi.org/10.1038/s41586-025-09687-4'],
 princeton:['Princeton University · 2025-11-05','https://www.princeton.edu/news/2025/11/05/princeton-puts-quantum-computing-fast-track-new-qubit'],
 zhong:['H. Zhong et al. · Nature Communications (2026), Figs. 1–4, Methods','https://doi.org/10.1038/s41467-025-67826-x'],
 daudlin:['S. Daudlin et al. · Nature Photonics (2025), abstract, Fig. 1','https://doi.org/10.1038/s41566-025-01633-0'],
 comb:['J. Chen et al. · IEEE JSTQE (2024 online), abstract','https://doi.org/10.1109/JSTQE.2024.3432313'],
 intel:['Intel · Optical I/O chiplet (2024)','https://www.intel.com/content/www/us/en/newsroom/news/intel-unveils-first-integrated-optical-io-chiplet.html'],
 sch:['J. Schubert et al. · J. Electrochem. Soc. (2026), Figs. 2, 3, 7','https://doi.org/10.1149/1945-7111/aea0a2'],
 sang:['Sang et al. · Nature Communications (2026), Fig. 5d–e, Table S1','https://doi.org/10.1038/s41467-026-73012-4'],
 chen:['Chen et al. · Nature Communications (2026), abstract','https://doi.org/10.1038/s41467-026-79379-8'],
 mass:['Kravchyk et al. · Communications Chemistry (2026), Fig. 1','https://doi.org/10.1038/s42004-026-02293-z'],
 ahmed:['N. Ahmed et al. · Metals 16 (2026), §§3–4, Figs. 1–7','https://doi.org/10.3390/met16080828'],
 nist:['M. Martin et al. · NIST (2022), Figs. 4–8, §§4–5','https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=933855'],
 strain:['M. Martin et al. · Engineering Fracture Mechanics (2025), abstract','https://doi.org/10.1016/j.engfracmech.2025.111461'],
 nedo:['NEDO / SWCC / BASF (2021), Figs. 5–8','https://www.nedo.go.jp/news/press/AA5_101496.html'],
 adachi:['K. Adachi et al. · SWCC Review 67 (2021), Figs. 1–4, 11, Eqs. 1–9','https://www.swcc.co.jp/jpn/tech/review/67/A1_67.pdf'],
 noe:['M. Noe et al. · Supercond. Sci. Technol. 39 (2026), Figs. 19–21','https://doi.org/10.1088/1361-6668/ae15c2'],
 wata:['H. Watanabe et al. · J. Phys.: Conf. Ser. 1054 (2018), abstract','https://doi.org/10.1088/1742-6596/1054/1/012076'],
 q:['QST · ITER Japan News 116 (2023), Fig. 4–5','https://www.fusion.qst.go.jp/ITER/iter/ITER_Japan_News_116.html'],
 mhi:['MHI / QST · OVT (2025-10-02)','https://www.mhi.com/news/25100201.html'],
 fan:['F. Fan et al. · Nuclear Fusion (2026), Figs. 2–3, 8, 10–12, Table 5','https://doi.org/10.1088/1741-4326/ae97f5'],
 east:['Y. Wang et al. · Nuclear Fusion 66 (2026), 016044, abstract','https://doi.org/10.1088/1741-4326/ae2341'],
 iea:['IEA PVPS · T13-30:2025, PVFS 1-19','https://iea-pvps.org/wp-content/uploads/2025/02/IEA-PVPS-T13-30-2025-PVFS-ANNEX-Degradation-and-Failure.pdf#page=58'],
 zhang:['X. Zhang et al. · EcoEnergy (2026), Figs. 1–3, S2–4','https://doi.org/10.1002/ece2.70059'],
 wang:['L. Wang et al. · Nature Energy (2026), abstract','https://doi.org/10.1038/s41560-026-02067-w'],
 doe:['US DOE · PEM electrolysis, 2026 targets, notes d–g','https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis'],
 kim:['E. T. Kim et al. · Nature Communications (2026), Figs. 1–3, Methods','https://doi.org/10.1038/s41467-026-75113-6'],
 mn:['D. Wang et al. · Nature Communications (2024), Supplementary Fig. 60','https://doi.org/10.1038/s41467-024-54646-8']
}
const reading={
 orion:[['future-fusion','核融合炉の壁が受ける熱','Heat flux in fusion'],['future-pipeline','き裂の成長を測る','Measuring crack growth'],['future-cooling','熱流束と最高温度','Heat flux and peak temperature']],
 moon:[['future-orion','耐熱材とガスの通り道','Permeability of a heat shield'],['future-solid-cell','圧力で変わる接触面','Contact under pressure'],['future-tandem','太陽光の吸収と発電','Solar absorption and conversion']],
 venus:[['future-cooling','チップを冷やす水路','Cooling microchannels'],['future-quantum','回路の寿命を測る','Measuring lifetime'],['https://review.bussei.jp/topic/2604/2026-04_TBC-Ga2O3-SiC','炭化ケイ素と酸化物の界面','Silicon carbide and oxide interfaces (Japanese)']],
 cooling:[['future-fusion','核融合炉の冷却','Cooling a fusion reactor'],['thermal','銅の熱伝導率','Thermal conductivity of copper'],['future-photonics','光変調器と発熱','Modulation and heat']],
 quantum:[['superconductivity','超伝導の臨界温度','Superconducting transitions'],['nobel','量子トンネル効果','Quantum tunnelling'],['future-cable','超電導ケーブルの損失','Superconducting cable losses']],
 photonics:[['future-cooling','チップの冷却','Cooling chips'],['future-quantum','共振器の損失','Resonator losses'],['wire','銅線とアルミ線','Copper and aluminium wires']],
 'solid-cell':[['lithium-ion-voltage','リチウムイオン電池の電圧','Lithium-ion cell voltage'],['https://tools.bussei.jp/tools/fem','有限要素法シミュレーション','Finite element tool (Japanese)']],
 pipeline:[['future-electrolysis','水素をつくる触媒','Making hydrogen'],['https://review.bussei.jp/topic/2604/2026-04_H-diffusion-kMC-Ni','多結晶ニッケル中の水素拡散','Hydrogen diffusion in nickel (Japanese)'],['https://tools.bussei.jp/tools/fem','応力とき裂のシミュレーション','Stress and crack model (Japanese)']],
 cable:[['future-fusion','核融合炉の熱収支','Heat transfer in fusion'],['wire','銅線とアルミ線','Copper and aluminium wires'],['superconductivity','超伝導の臨界温度','Superconducting transitions']],
 fusion:[['thermal','銅の熱伝導率','Thermal conductivity of copper'],['https://tools.bussei.jp/tools/fem','有限要素法シミュレーション','Finite element tool (Japanese)']],
 tandem:[['solar','研究セルの変換効率','Research cell efficiencies'],['nobel','量子トンネル効果','Quantum tunnelling'],['https://ai.bussei.jp/dielectric','結晶の誘電率','Permittivity of crystals (Japanese)']],
 electrolysis:[['electrolysis','水電解の白金族必要量','Platinum group metals in electrolysers'],['steel','水素還元製鉄','Hydrogen in steelmaking']]
}
export function energyArticle({t,choose:L,href,shareOnX},index){
 const item=stories[index], id=item.id
 const chapterIndex=futureChapters.findIndex(c=>c.topics.includes(item))
 const chapter=futureChapters[chapterIndex],body=chapters[chapterIndex]
 const number=String(index+1).padStart(2,'0')
 const series=t(future.title), title=t(item.title), description=t(item.focus)
 const headline=title.replace(/(全固体電池は、|強く|押さえなくても|天然ガスの配管で|超電導送電は、|冷却を含めても|チップに|水路を刻むと、|量子ビットの|情報は、|どこへ|光で|チップをつなぐと、|電力は|宇宙船の耐熱材は、|なぜ予想外に|月の砂は、|宇宙服を|どれだけ|金星の地表で、|電子回路は)/g,'$1<wbr>')
 const nav=seriesRail(future.id,item.article,t,L,href)
 const ref=keys=>keys.split(',').map(k=>{
   const [name,url]=sources[k]
   return `<a href="${url}">${name} ↗</a>`
 }).join(' · ')
 const diagrams=plots(id,L,ref)
 function comparison(){
   const {title,rows,note,keys}=checks[id]
   const n=1+body[id].flatMap(section=>section.rows).filter(r=>typeof r==='string'&&r.startsWith('@')&&r!=='@comparison').length
   const local=pair=>L(...pair)
   const head=rows[0].map(label=>'<th scope="col">'+local(label)+'</th>').join('')
   const lines=rows.slice(1).map(([first,...cells])=>'<tr><th scope="row">'+local(first)+'</th>'+cells.map(c=>'<td>'+local(c)+'</td>').join('')+'</tr>').join('')
   return '<figure class="probe-plot energy-plot evidence" id="figure-'+n+'"><h3 id="comparison-title">'+L('図','Fig. ')+n+'　'+local(title)+'</h3><table aria-labelledby="comparison-title"><thead><tr>'+head+'</tr></thead><tbody>'+lines+'</tbody></table><figcaption>'+local(note)+'<span class="refs">'+ref(keys)+'</span></figcaption></figure>'
 }
 const rows=data=>data.map(r=>{
   if(r==='@comparison')return comparison()
   if(typeof r==='string')return r.startsWith('@')?diagrams[r.slice(1)]():equation(r.slice(1))
   const [jp,keys]=r
   return `<p>${t(jp)}</p>${keys?`<div class="refs">${ref(keys)}</div>`:''}`
 }).join('\n')
 const sections=body[id]
 const toc=L('目次','On this page'),related=L('関連ページ','Related reading'),methods=L('出典','Sources')
 const outline=sections.map(({heading},i)=>['section-'+(i+1),t(heading)]).concat([['related',related],['sources',methods]])
 const html=`<main class="bussei-frame story prologue chapter-story reader future-reader energy-story" data-chapter="${chapter.id}">
   <div class="reader-tools">
    <details class="series-index"><summary>${L('記事一覧','Articles')}</summary><nav aria-label="${series}"><a class="rail-title" href="${href(future.id)}">${series}</a>
      ${nav}</nav></details>
    <details class="outline"><summary>${toc}</summary><nav aria-label="${toc}"><div class="rail-title">${toc}</div>
      ${outline.map(([key,text])=>`<a href="#${key}">${text}</a>`).join('')}</nav></details>
   </div>
   <div class="story-content">
    <!--article-path-->
    <article>
     <div class="feature-cover"><div class="copy"><div class="kicker" data-number="${number}"><b>2026.12.31</b></div><h1>${headline}</h1><p>${description}</p></div>
      ${shareOnX(item.article,title)}
      ${energyArt(id)}</div>
     <div class="column intro" id="section-1"><h2>${t(sections[0].heading)}</h2>${rows(sections[0].rows)}</div>
     <div class="column">
      ${sections.slice(1).map(({heading,rows:data},i)=>`<section id="section-${i+2}"><h2>${t(heading)}</h2>${rows(data)}</section>`).join('')}
      <aside><h2 id="related">${related}</h2>
       <div class="related-links">${reading[id].map(([route,ja,en])=>`<a href="${route.startsWith('https:')?route:href(route)}">${L(ja,en)}</a>`).join('')}</div>
       <h2 id="sources">${methods}</h2>
       <!--bibliography-->
       <p>${L('表紙の図は構造を説明する模式図です。','The opening illustration is schematic.')}</p>
       <div class="refs">${L('資料確認日','Accessed')} 2026-12-31 · <a href="https://github.com/rd070672/features.bussei/blob/main/SOURCES.md#source-${item.article}">${L('出典・利用条件・計算方法','Sources, terms and calculations (Japanese)')} ↗</a></div>
      </aside>
      <!--article-trail-->
     </div>
    </article>
   </div>
  </main>`
 return {html,title,description}
}
