import {historyRows,solarRows} from './records.mjs'

// Tu et al. (2025), Fig. 2b and 2a. Mean and SD (GPa) at 9.8 N, then HSD-1 by load.
export const indents={
  diamond:[208.29184,9.52518],SCD:[96.6,2.20149],PCD:[99.62553,3.20184],
  HSD2:[169,12.08643],HSD3:[140.8,7.45373],HSD4:[134.30438,9.0758]
}
export const loadSeries=[[0.98,469.46061,56.15929],[1.96,369.33982,34.87347],[2.94,304.16258,26.01533],[4.9,224.99478,14.45373],[9.8,...indents.diamond]]
export const equivalentDiagonal=(force,h)=>Math.sqrt(1854.4*force/h)
export const vickers=(force,diagonal)=>1854.4*force/diagonal**2

// Toray Carbon Fibers Europe (July 2024), impregnated strands. MPa, GPa, g/cm³.
export const fibers={
  T300:[3530,230,1.76], T700SC:[4900,230,1.80], T800H:[5490,294,1.81],
  T1000G:[6370,294,1.80], M40J:[4400,377,1.77], M60J:[3820,588,1.93]
}
export function specific(key){
  const [strength,modulus,density]=fibers[key]
  return [strength/density,modulus/density] // kN·m/kg, MN·m/kg
}

const names=[
  '水素 ヘリウム',
  'リチウム ベリリウム ホウ素 炭素 窒素 酸素 フッ素 ネオン',
  'ナトリウム マグネシウム アルミニウム ケイ素 リン 硫黄 塩素 アルゴン',
  'カリウム カルシウム スカンジウム チタン バナジウム クロム マンガン 鉄 コバルト ニッケル 銅 亜鉛 ガリウム ゲルマニウム ヒ素 セレン 臭素 クリプトン',
  'ルビジウム ストロンチウム イットリウム ジルコニウム ニオブ モリブデン テクネチウム ルテニウム ロジウム パラジウム 銀 カドミウム インジウム スズ アンチモン テルル ヨウ素 キセノン',
  'セシウム バリウム ランタン セリウム プラセオジム ネオジム プロメチウム サマリウム ユウロピウム ガドリニウム テルビウム ジスプロシウム ホルミウム エルビウム ツリウム イッテルビウム ルテチウム',
  'ハフニウム タンタル タングステン レニウム オスミウム イリジウム 白金 金 水銀 タリウム 鉛 ビスマス ポロニウム アスタチン ラドン',
  'フランシウム ラジウム アクチニウム トリウム プロトアクチニウム ウラン ネプツニウム プルトニウム アメリシウム キュリウム バークリウム カリホルニウム アインスタイニウム フェルミウム メンデレビウム ノーベリウム ローレンシウム',
  'ラザホージウム ドブニウム シーボーギウム ボーリウム ハッシウム マイトネリウム ダームスタチウム レントゲニウム コペルニシウム ニホニウム フレロビウム モスコビウム リバモリウム テネシン オガネソン'
].join(' ').split(' ')
function position(z){
  if(z<=2)return [1,z===1?1:18]
  if(z<=18){
    const col=(z-3)%8+1
    return [z<=10?2:3,col<=2?col:col+10]
  }
  if(z<=54)return [z<=36?4:5,(z-19)%18+1]
  const i=(z-55)%32
  const row=z<=86?6:7
  if(i>=2&&i<=16)return [row+2,i+2]
  return [row,i<2?i+1:i-13]
}
export const historyTable=historyRows.map(([key,name,year],i)=>({
  key,name,year,ja:names[i],z:i+1,position:position(i+1)
}))
export const datedCount=year=>historyTable.filter(r=>r.year!==null&&r.year<=year).length

// Homogeneous, parallel-plate dielectric. EOT and thickness in nm.
export const physicalThickness=(k,eot=1)=>eot*k/3.9

// Return the original records too, so the denominators and missing years are visible.
export function solarSeries(mode,end){
  return [0,1].map(type=>{
    const rows=solarRows.filter(([,year,group,,area,kind])=>group===type && year<=end &&
      (mode==='all'||(kind==='da'&&(mode==='da'||(area>=0.95&&area<=1.05)))))
    const peak=rows.reduce((best,row)=>!best||best[3]<row[3]?row:best,null)
    return {rows,peak}
  })
}
export const outputMW=(efficiency,area)=>1000*(area/1e4)*(efficiency/100)*1000
