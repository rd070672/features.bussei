// Source locations, definitions and scope are recorded in SOURCES.md.
// FY2024, kg and 100 million yen, MOE/METI p.22. Use the published totals.
export const urbanTotals=[43760000,93.8]
export const recovery={
  Fe:['鉄','Iron',36502000,12.6],Al:['アルミ','Aluminium',3973000,8.2],
  Cu:['銅','Copper',2394000,24.9],alloys:['ステンレス・真鍮','Stainless steel and brass',842000,1.9],
  Au:['金','Gold',254,39.8],Ag:['銀','Silver',3101,5.3],Pd:['パラジウム','Palladium',22,1.1]
}
export const share=(key,i)=>100*recovery[key][i+2]/urbanTotals[i]
// USGS MCS 2026 p.144, Engelhard annual average in USD per troy ounce, 2025 estimated.
export const quotes={
  Pd:[2419.18,2133.81,1351.66,994.90,1100],
  Pt:[1094.31,966.54,973,960.70,1200],
  Ir:[5158.40,4581.93,4672.78,4810.40,4400],
  Rh:[20254.10,15585,6660.58,4660.44,5800],
  Ru:[576.12,577.02,466.49,451.02,690]
}
export const perGram=price=>price*32150.7/1000000
export const priceNames={Pd:['パラジウム','Palladium'],Pt:['白金','Platinum'],Ir:['イリジウム','Iridium'],Rh:['ロジウム','Rhodium'],Ru:['ルテニウム','Ruthenium']}
// Lu et al. 2019 Table 1 and section 3. No interpolation of unreported slices.
export const properties={
  hc:['固有保磁力','Intrinsic coercivity','H<sub>cJ</sub>','kA/m',1180,1685,0],
  br:['残留磁束密度','Remanence','B<sub>r</sub>','T',1.407,1.395,3],
  bh:['最大エネルギー積','Maximum energy product','(BH)<sub>max</sub>','kJ/m³',351.48,347.98,2]
}
export const slices={A:1816,D:1509,G:1804}
export const change=(a,b)=>100*(b-a)/a
// USGS GIP 167, p.1. Examples, not a bill of materials.
export const parts={
 display:['画面','Display',[
   ['Si','ガラスの主原料となるシリカ','Silica in cover glass'],
   ['In · Sn','酸化インジウムスズ（ITO）の透明電極','Transparent indium tin oxide (ITO) electrodes'],
   ['Ga','液晶画面を照らすLEDの材料','LED backlighting for LCDs']]],
 board:['回路基板','Circuit board',[
   ['Si','集積回路の半導体','Semiconductor in integrated circuits'],
   ['Cu','電気や熱を伝える配線','Conducting electricity and heat'],
   ['Sn','部品を接合するはんだ','Solder for component joints'],
   ['Ta','電圧を安定させるコンデンサ','Capacitors for voltage regulation']]],
 cell:['電池','Battery',[
   ['Li','リチウムイオン電池の正極材料','Lithium-ion cathode material'],
   ['C','負極に使われる黒鉛','Graphite in the anode']]],
 motor:['音と振動','Sound and vibration',[
   ['W','振動を生むおもり','Mass in a vibration mechanism'],
   ['REE','スピーカーや振動モーターの磁石に使う希土類元素（総称）','Rare-earth elements as a group in speaker and motor magnets']]]
}
export const boardMg=(grams,pct)=>grams*pct*10
