// Stable IDs keep tag links independent of the reading language.
export const keywords={
  resources:['金属資源','Metal resources'], supply:['供給網','Supply chains'], mining:['鉱山','Mining'],
  rare:['レアメタル','Rare metals'], copper:['銅','Copper'], aluminium:['アルミニウム','Aluminium'],
  steel:['鉄鋼','Steel'], recycling:['資源循環','Recycling'], carbon:['炭素材料','Carbon materials'],
  climate:['脱炭素','Decarbonisation'], catalysts:['触媒','Catalysts'], hydrogen:['水素','Hydrogen'],
  batteries:['電池','Batteries'], solar:['太陽電池','Solar cells'], semiconductors:['半導体','Semiconductors'],
  light:['光物性','Optical properties'], transport:['電気伝導','Electrical transport'], power:['電力','Electric power'],
  heat:['熱伝導','Heat transfer'], cooling:['冷却','Cooling'], magnets:['磁性','Magnetism'],
  superconductors:['超伝導','Superconductivity'], quantum:['量子現象','Quantum physics'],
  structure:['結晶構造','Crystal structure'], imaging:['顕微鏡','Microscopy'], mechanics:['力学特性','Mechanical properties'],
  failure:['材料劣化','Degradation'], space:['宇宙開発','Space exploration'], interfaces:['界面','Interfaces'],
  polymers:['高分子','Polymers'], history:['科学史','History of science'], data:['材料データ','Materials data'],
  ai:['材料探索','Materials discovery'], chips:['集積回路','Integrated circuits'], electrochemistry:['電気化学','Electrochemistry'],
  daily:['身近な製品','Everyday products'], elements:['元素','Elements'], nobel:['ノーベル賞','Nobel Prize']
}

const assignments=`
materials/ore-to-port copper mining interfaces supply
materials/light-loss light interfaces history
metals/atlas resources mining elements
prices rare catalysts data
rarity rare resources elements
urban recycling resources
self-sufficiency supply resources
byproducts rare supply mining
reserves mining resources data
carbon-fiber carbon mechanics
hardness mechanics carbon
wire transport copper aluminium
thermal heat copper cooling
magnets magnets rare
melting heat mechanics
superconductivity superconductors quantum
phone daily elements semiconductors
ev-minerals batteries resources supply
high-k semiconductors chips
rack-power power copper
airframes carbon mechanics
motor-core magnets steel power
element-history elements history
materials-timeline history elements
energy-product magnets history rare
bit-density magnets data
chip-scaling chips semiconductors history
nobel/quantum-tunneling quantum superconductors nobel
aluminium-energy aluminium recycling power
steel hydrogen climate steel
batteries batteries resources
solar solar semiconductors
electrolysis hydrogen catalysts electrochemistry
scrap steel recycling copper
research-map data history
title-trends data carbon
alloy-space ai data
lattice structure data
data-bias data ai
discovery ai structure data
nobel/introduction nobel history
metals/copper-mine-output mining copper
metals/rare-metal-scarcity rare supply elements
metals/tellurium-supply rare copper supply
metals/metal-reserve-life resources mining data
metals/copper-cost-price copper supply mining
metals/three-way-catalyst catalysts rare
metals/japan-metal-supply supply resources recycling
metals/copper-aluminium-joints copper aluminium interfaces
metals/copper-emission-sources climate copper mining
metals/urban-mine-grades recycling mining resources
metals/copper-in-steel-scrap recycling steel copper
metals/hydrogen-steel-emissions hydrogen climate steel
metals/copper-electrowinning electrochemistry copper power
metals/aluminium-electricity aluminium power recycling
metals/battery-mineral-demand batteries resources supply
metals/data-centre-copper power copper
nobel/blue-led light semiconductors nobel
nobel/lithium-ion-voltage batteries electrochemistry nobel
nobel/giant-magnetoresistance magnets transport nobel
nobel/semiconductor-heterostructures semiconductors interfaces nobel
nobel/cuprate-superconductivity superconductors transport nobel
nobel/carbon-cages-and-sheets carbon structure nobel
nobel/conducting-polymers polymers transport nobel
nobel/mof-adsorption structure interfaces nobel
nobel/crystals-and-quasicrystals structure history nobel
nobel/imaging-atoms imaging quantum nobel
nobel/quantum-dot-colour light quantum semiconductors
future/introduction failure heat space
future/fusion heat cooling failure
future/tandem solar failure semiconductors
future/electrolysis catalysts hydrogen electrochemistry
future/solid-cell batteries interfaces mechanics
future/pipeline hydrogen steel failure
future/cable superconductors cooling power
future/cooling cooling heat chips
future/quantum quantum superconductors interfaces
future/photonics chips light power
future/orion space heat failure
future/moon space mechanics failure
future/venus space semiconductors failure
products/introduction daily polymers interfaces mechanics
products/ballpoint daily interfaces
products/pencil daily carbon mechanics
products/eraser daily polymers mechanics
products/flask daily heat
products/pan daily heat interfaces
products/glass daily heat mechanics failure
products/sole daily polymers mechanics
products/casing daily mechanics polymers
products/temple daily mechanics structure failure
products/umbrella daily interfaces
products/towel daily interfaces polymers
products/smudge daily interfaces light
products/cover-glass daily mechanics failure
products/touch-panel daily transport light
products/graphite-sheet daily carbon heat cooling
ai-discovery/introduction ai structure mechanics
ai-discovery/fidelity ai data semiconductors light
ai-discovery/negative-results ai data structure
ai-discovery/crystal-split ai structure semiconductors
ai-discovery/polymorphs ai structure data
ai-discovery/synthesizability ai structure interfaces
ai-discovery/uncertainty ai transport heat
ai-discovery/precursors ai structure heat
ai-discovery/phase-mixtures ai structure magnets imaging
ai-discovery/atomic-order ai magnets structure
memory/sram chips semiconductors interfaces data
memory/dram chips semiconductors interfaces data
memory/hbm chips semiconductors interfaces data
memory/3d-nand chips semiconductors interfaces data
memory/nand-flash semiconductors data chips interfaces
memory/flash-retention chips semiconductors interfaces data
memory/ferroelectric-hafnia chips semiconductors interfaces data
memory/feram chips semiconductors interfaces data
memory/fefet chips interfaces semiconductors data
memory/ferroelectric-tunnelling chips interfaces semiconductors data
memory/magnetic-tunnel-junction chips interfaces data
memory/stt-mram chips data interfaces
memory/sot-mram chips data interfaces
memory/reram chips semiconductors interfaces data
memory/selectors chips data semiconductors interfaces
memory/phase-change-switching chips data interfaces semiconductors
memory/phase-change-memory chips interfaces data semiconductors
memory/heat-assisted-recording data interfaces magnets
memory/magnetic-tape data interfaces magnets
memory/optical-discs data imaging interfaces
memory/glass-storage imaging data interfaces
memory/in-memory-computing chips semiconductors data interfaces
memory/inference-drift data semiconductors chips interfaces
memory/energy-per-image chips data imaging semiconductors
memory/gold-nanoparticles chips interfaces data semiconductors
memory/and-xor chips interfaces data semiconductors
memory/device-variation chips interfaces data semiconductors
memory/phase-change-neuron chips interfaces data semiconductors
memory/synaptic-weights chips interfaces data semiconductors
memory/spike-timing chips interfaces data semiconductors
memory/firing-variability chips interfaces data semiconductors
memory/fading-memory chips interfaces data semiconductors
memory/nonlinear-response chips data imaging semiconductors
memory/magnetic-patterns chips interfaces data magnets
memory/readout-learning chips magnets data interfaces
semiconductors/tubes history semiconductors transport power
semiconductors/mosfet semiconductors chips interfaces transport
semiconductors/silicon-oxide semiconductors interfaces history transport
semiconductors/moore history chips semiconductors data
semiconductors/clock power heat chips transport
semiconductors/node chips semiconductors data imaging
semiconductors/introduction chips semiconductors interfaces transport
cold-fusion/introduction hydrogen heat history data
cold-fusion/fleischmann-pons hydrogen heat history data
cold-fusion/industrial-heat heat transport hydrogen data
cold-fusion/heat-source-lifetime hydrogen heat interfaces data
cold-fusion/independent-calorimetry heat data transport
cold-fusion/heat-and-helium heat hydrogen data quantum
cold-fusion/project-callisto heat hydrogen data history
cold-fusion/sub-kev-yield hydrogen quantum data
cold-fusion/electrochemical-loading hydrogen quantum structure data
cold-fusion/research-funding history hydrogen data interfaces
cold-fusion/eng8-hylenr heat transport data hydrogen
cold-fusion/brillouin-energy heat hydrogen interfaces data
cold-fusion/industrial-boiler heat hydrogen transport data
cold-fusion/europe-hydrogen hydrogen heat imaging data
cold-fusion/arpa-e-lenr hydrogen heat data history
cold-fusion/lattice-confinement hydrogen data quantum heat
cold-fusion/google-reassessment hydrogen history heat data
cold-fusion/quantum-hydrogen hydrogen quantum heat interfaces
cold-fusion/multilayer-heat hydrogen heat interfaces data
cold-fusion/nanocomposite-heat hydrogen interfaces imaging heat data
cold-fusion/deuterium-permeation hydrogen interfaces imaging data history
cold-fusion/many-body-fusion quantum hydrogen data heat
cold-fusion/phonon-coupling quantum hydrogen heat data
cold-fusion/nano-interfaces hydrogen structure interfaces imaging data
cold-fusion/electron-screening quantum hydrogen data structure
cold-fusion/hydrogen-traps hydrogen structure mechanics imaging
cold-fusion/quantum-diffusion hydrogen quantum structure transport
cold-fusion/hydride-transition hydrogen structure mechanics imaging
cold-fusion/palladium-hydrogen hydrogen structure data history
cold-fusion/muon-catalysis hydrogen quantum superconductors history
cold-fusion/fusion-products hydrogen quantum elements data
cold-fusion/tunnelling hydrogen quantum semiconductors data
cold-fusion/coulomb-barrier hydrogen structure quantum data
cold-fusion/iccf hydrogen heat history data
cold-fusion/fusion-terms hydrogen heat history data
cold-fusion/nickel-hydrogen hydrogen heat history data
cold-fusion/nhe-project hydrogen heat history data
cold-fusion/doe-reviews hydrogen heat history data
cold-fusion/fusion-replication hydrogen heat history data
cold-fusion/jones-neutrons hydrogen history data
memory/introduction semiconductors interfaces data imaging
industry/introduction interfaces failure data
industry/formability steel mechanics structure
industry/electrical-steel steel magnets power
industry/bearing-steel steel failure interfaces imaging
industry/crystal-pulling semiconductors structure heat
industry/planarization semiconductors mechanics interfaces
industry/photoresist chips light polymers imaging
industry/dielectric-layers power interfaces structure
industry/cofiring interfaces heat mechanics
industry/aluminium-nitride heat transport interfaces
ai-discovery/structure-match ai structure data
ai-discovery/phase-origin ai transport superconductors
ai-discovery/replication ai batteries electrochemistry
industry/carbonisation carbon structure mechanics
industry/fibre-interface carbon interfaces polymers
industry/delamination carbon failure mechanics
industry/electrode-drying batteries polymers interfaces
industry/calendering batteries carbon electrochemistry
industry/cell-formation batteries interfaces electrochemistry
industry/tungsten-carbide structure mechanics imaging
industry/cobalt-binder mechanics interfaces failure
industry/tool-coatings interfaces failure imaging
`
export const articleTags=new Map(assignments.trim().split('\n').map(line=>{
  const [key,...tags]=line.trim().split(' ')
  for(const tag of tags)if(!keywords[tag])throw Error('Unknown keyword '+tag)
  return [key,tags]
}))
