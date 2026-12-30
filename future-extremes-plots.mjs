import {balance} from './future-energy-ui.mjs'

// Original instructional examples and reported values. No flight traces interpolated.
export const pulses=[[100,100,0,0],[100,0,0,100]]
export const sites=[103,9]
export const tensile=[[395,297],[403,260]]
export const absorptance=[0.200,0.452,0.362]
export const delay=(stages,kHz)=>1e6/(2*stages*kHz)
export const duration=[521,1440]

export function extremesPlots(L,figure,bars,calc){
 const flow=(title,labels,note,keys)=>figure(title,`<div class="energy-flow">${labels.map(p=>`<b>${p}</b>`).join('<span>→</span>')}</div>`,note,keys)
 const rows=(labels,values)=>labels.map((name,i)=>[name,values[i],values[i],i%2])
 const series=(scale,labels,contents)=>`<div class="extreme-grid" style="--steps:${scale.length}">
   <span></span>${scale.map(s=>`<span>${s}</span>`).join('')}
   ${contents.map((values,i)=>`<strong>${labels[i]}</strong>${values.map(([kind,value,span=1])=>`<span class="phase ${kind}" style="grid-column:span ${span}">${value}</span>`).join('')}`).join('')}
 </div>`
 return {
  orion:()=>flow(L('ガスはどこから抜けるか','The escape path for gas'),
   [L('熱分解層','Pyrolysis'),L('炭化層の空孔','Pores in char'),L('表面','Surface'),L('外部','Exterior')],
   L('表紙の上が高温の気流に触れる側。橙の帯で熱分解が進み、黄色のガスが灰色の炭化層を通って外に出る。右はき裂が生じた部分。','The top faces the hot flow. Gas in yellow leaves the orange pyrolysis zone through grey char. A crack opens on the right.'),'ori'),
  pulse:()=>figure(L('熱の総量は同じでも、加熱の時刻が違う','Same peak and total heat, different timing'),
   series(['0–10','10–20','20–30','30–40'],[L('連続','Steady'),L('中断','Split')],pulses.map(row=>row.map(q=>[q?'hot':'off',q]))),
   L('上段は時間（秒）。各区間に外から与える熱流束（W/cm²）を示す。各区間の熱流束に10秒を掛けて足すと、どちらも2,000 J/cm²。加熱の順序を説明する仮想例で、飛行時の測定値ではない。','Columns are seconds, cells are imposed heat flux in W/cm². Integrated input is 2,000 J/cm² in both examples. Illustrative pulses only, not flight data.'),'ori,darcy'),
  vent:()=>figure(L('浸透率を変えて同じ量の気体を流す','Holding flow fixed as permeability changes'),
   bars(L('基準の試料に対する圧力差の倍率','Pressure drop relative to reference'),[100,50,20,10].map(p=>[p+'%',balance.orion(p),balance.orion(p)]),10)+
   calc(L('基準に対する浸透率','Relative permeability'),10,100,1,50,'%',L('圧力差は基準の','Pressure ratio'),'2.0',L('倍','×')),
   L('左は浸透率の比。厚さ、断面積、粘度、体積流量を固定したダルシーの法則による試算。ガスの圧縮や発生は考慮していない。','Left labels show relative permeability. Thickness, area, viscosity and volume flow are fixed. Gas generation and compression are omitted.'),'darcy'),
  sites:()=>figure(L('炭化層の脱落は何か所で見つかったか','How many sites lost char?'),
   bars(L('皿状の耐熱シールドで確認した箇所数','Observed sites on the heat shield dish'),rows(['Artemis I','Artemis II'],sites),110),
   L('NASAの2026年10月の飛行後評価。脱落箇所の大きさは一定ではなく、ブロック数とも異なる。','NASA assessment, October 2026. Sites vary in size. Counts refer to locations, not blocks.'),'post'),
  moon:()=>flow(L('織物に触れた砂粒の行方','Following a particle through the weave'),
   [L('布の表面','Surface'),L('糸の隙間','Yarn gap'),L('裏側','Back')],
   L('表紙は織り目を拡大した模式図。砂は表面に付着したり糸の間に残ったりする。裏側に抜けた量と区別して測る。','The cover enlarges the weave. Grains on the surface, in the cloth and behind it are measured separately.'),'black,cal'),
  sizes:()=>figure(L('ドラム試験で使った砂の粒径','Grain sizes in the drum tests'),
   `<div class="extreme-ranges"><small>${L('粒径（µm）','Grain size (µm)')}</small>
   ${[['LHS-1D',0.04,35],['OB-1A',0,106],['OB-1A',106,500]].map(([name,a,b])=>`<div><span>${name}</span><i><b style="margin-left:${a/5}%;width:${(b-a)/5}%"></b></i><strong>${a}–${b}</strong></div>`).join('')}
   <div><span></span><small>0<span>250</span>500</small></div></div>`,
   L('横線は粒径の範囲。OB-1Aの0はふるいの区分表示。粒子の個数や摩耗量を示すものではない。LHS-1Dはふるい分けずに使用した。','Lines show size intervals. Zero is the lower sieve-class label. LHS-1D was used unsieved. The chart encodes neither abundance nor wear.'),'black'),
  cloth:()=>figure(L('砂を通しにくい布に残った強さ','Strength retained by a tighter weave'),
   `<div class="delivery-pairs"><div><strong>${L('加工','Finish')}</strong><strong>${L('試験前','Before')}</strong><strong>${L('8時間後','After 8 h')}</strong></div>
    ${tensile.map((pair,i)=>`<div><span>${i?L('あり','Rolled'):L('なし','None')}</span>${pair.map(x=>`<span><i style="width:${x/4.2}%"></i>${x}</span>`).join('')}</div>`).join('')}</div>`,
   L('オルソファブリックの引張強さ（lbf/in、幅1インチ当たりの破断荷重）。表2、3の平均値。加工の有無はカレンダー加工を指す。','Mean strip breaking force per inch of width (lbf/in) before and after tumbling, Tables 2 and 3. Rolled denotes calendered Ortho Fabric.'),'cal'),
  sun:()=>figure(L('清掃後の太陽光吸収率','Solar absorption after cleaning'),
   bars(L('黒い裏当てを使った太陽光吸収率','Solar absorptance with black backing'),absorptance.map((v,i)=>[[L('試験前','Clean'),L('ブラシ後','Brushed'),L('吸引後','Vacuumed')][i],v,v.toFixed(3),i===1]),0.5)+
   calc(L('受光面積','Exposed area'),0,10000,1,100,'cm²',L('吸引後の吸収電力の増加','Extra absorbed power after vacuuming'),'1.62','W'),
   L('NU-LHT-4Mを使用した別の試験。計算欄は1,000 W/m²の光が垂直に当たると仮定し、吸引後と試験前の差を示す。','Separate study with NU-LHT-4M. The slider gives the difference between vacuumed and clean samples at 1,000 W/m² normal incidence.'),'optical'),
  venus:()=>flow(L('高圧容器の外へ信号を取り出す','Getting a signal out of the vessel'),
   [L('チップ','Chip'),L('導線','Lead'),L('導入端子','Feedthrough'),L('測定器','Meter')],
   L('表紙の橙色は高温の模擬大気。容器の壁を通る導線を絶縁し、外で波形を観測する。','Orange indicates hot simulated atmosphere. Insulated leads cross the vessel wall to the measurement system.'),'osc'),
  delay:()=>figure(L('一段当たりの信号の遅れ','Effective delay per stage'),
   bars(L('平均遅延時間（ns）','Mean delay (ns)'),[[3,1260],[11,245]].map(([n,f])=>[n+L('段',' stages'),delay(n,f),delay(n,f).toFixed(1)]),200)+
   calc(L('3段の発振周波数','Three-stage frequency'),1000,2000,5,1260,'kHz',L('一段当たり','Per stage'),'132.3','ns'),
   L('3段は1,260 kHz、11段は最初の109時間に測った245 kHzから換算。計算欄は3段に固定。個々のトランジスタの速度とは区別する。','From 1,260 kHz for three stages and 245 kHz over the first 109 hours for eleven. The slider assumes three stages. Values include circuit loads.'),'osc'),
  trace:()=>figure(L('二つの回路から信号を読み出せた時間','When the signals were observable'),
   series(['0–109','109–161','161–521'],[L('3段','3 stages'),L('11段','11 stages')],[[['on',L('発振を確認','Oscillation observed'),3]],[['on','245 kHz'],['hot',L('信号が劣化','Degraded')],['off',L('信号なし','No signal')]]]),
   L('上段は経過時間（h）。列幅は時間に比例しない。11段の回路は試験後、短絡した端子を切り離し、25 ℃で動作を確認した。','Elapsed hours. Columns are not to scale. After testing, the eleven-stage circuit operated at 25 °C with the shorted feedthrough disconnected.'),'osc'),
  days:()=>figure(L('金星の大気を再現した装置での動作時間','Operation in simulated Venus conditions'),
   bars(L('動作を確認した時間（地球日）','Observed operation (Earth days)'),duration.map((h,i)=>[i?L('クロック','Clock'):L('3段発振器','3 stages'),h/24,(h/24).toFixed(1),!!i]),60),
   L('3段発振器は521時間、別のクロック回路2個は各1,440時間。いずれも動作中に試験を終えた。','521 hours for a ring oscillator and 1,440 hours each for two later clocks. All were operating when the tests ended.'),'glenn,sic,tech')
 }
}
