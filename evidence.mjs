import {historyRows,solarRows} from './records.mjs'

// Dub et al., Tables 1 and 2. The nano compact is discussed separately.
export const indents={
  diamond:[4.91,60.05,10.96,79.7,1.9501],
  '111A':[1.96,38.46,8.77,48.9,1.9184],
  '111B':[1.96,39.05,8.84,48.2,1.9184],
  '001-100':[1.96,38.04,8.72,49.4,1.9184],
  '001-110':[1.96,43.36,9.31,43.4,1.9184]
}
export const equivalentDiagonal=area=>Math.sqrt(2*area)
export const vickers=(force,diagonal,coefficient)=>1000*coefficient*force/diagonal**2

// Toray, nominal properties of impregnated strands. MPa, GPa, g/cm³.
export const fibers={
  T300:[3530,230,1.76], T700S:[4900,230,1.80], T800S:[5880,294,1.80],
  T1100G:[7000,324,1.79], M40J:[4400,377,1.77], M60J:[3820,588,1.93]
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
