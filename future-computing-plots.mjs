// Point values and bounds. Formulas reconstruct the chart quantities from reported inputs.
import {balance} from './future-energy-ui.mjs'
export const pressure=[75.3,70.5,76.9,66.4]
export const resistance=[0.041,0.036]
export const internalQ=[4.1e6,25e6]
export const bandwidth=[59,97,null] // third result exceeds 110 GHz
export const frontEnd=[50,70]

export function computingPlots(L,figure,bars,calc){
 const flow=(title,labels,note,keys)=>figure(title,`<div class="energy-flow">${labels.map(p=>`<b>${p}</b>`).join('<span>→</span>')}</div>`,note,keys)
 const shapes=[25,50].flatMap(w=>[L('直線','straight'),L('のこぎり歯','teeth')].map(s=>w+' µm<br>'+s))
 return {
  cooling:()=>flow(L('発熱面から水までの熱の通り道','Heat from the source to water'),
   [L('発熱面','Heat source'),'Si',L('流路の壁','Wall'),L('水','Water')],
   L('表紙の下端が発熱面。上から分配流路、噴流をつくる穴、微細流路の順に描いた。青い矢印は水の流れを示す。','Heat originates at the bottom of the cover diagram. From the top down are the manifold, jets and microchannels. Blue arrows show water flow.'),'wu'),
  rise:()=>figure(L('溝の幅を半分、本数を倍にすると3 K下がる','Doubling the channel count at half the width lowers the peak by 3 K'),
   bars(L('入口水温からの上昇幅（K）','Peak rise above inlet (K)'),resistance.map((r,i)=>[[50,25][i]+' µm',600*r,(600*r).toFixed(1)]),30),
   L('直線状の側壁、蒸留水120 mL/min、熱流束600 W/cm²。図3cの熱抵抗の報告値から再計算した。','Straight walls, distilled water at 120 mL/min and 600 W/cm². Calculated from resistances reported for Fig. 3c.'),'wu'),
  pressure:()=>figure(L('同じ流量で比べた四つの水路','Four designs at the same flow'),
   bars(L('圧力損失（kPa）','Pressure drop (kPa)'),pressure.map((p,i)=>[shapes[i],p,p,!!(i%2)]),80),
   L('蒸留水120 mL/min。各幅で直線状の壁とのこぎり歯の壁を比較した実測値。','Measured at 120 mL/min with distilled water. Each pair compares straight and sawtooth walls.'),'wu'),
  pump:()=>figure(L('水を押すのに必要な仕事率','From pressure drop to hydraulic power'),
   bars(L('水に与える仕事率（mW）','Hydraulic power (mW)'),pressure.map((p,i)=>[shapes[i],balance.cooling(p),balance.cooling(p).toFixed(1),!!(i%2)]),160)+
   calc(L('圧力差','Pressure drop'),50,90,0.1,66.4,'kPa',L('仕事率','Power'),132.8,'mW'),
   L('図3の圧力差を換算。計算欄は流量を120 mL/minに固定。ポンプやモーターで失われる分は含まない。','Calculated from Fig. 3. The slider holds flow at 120 mL/min. Pump and motor losses are excluded.'),'wu'),
  quantum:()=>flow(L('電極の縁を横切る断面','Through the edge of an electrode'),
   [L('表面酸化物','Oxide'),'Ta',L('中間層','Interlayer'),'Si'],
   L('表紙では、銀色の電極に接する表面酸化物を緑、シリコンとの中間層を橙で示した。曲線は電場の広がりを示す模式図。','Green marks oxide on the silver-coloured electrodes. Orange marks the buried layer. Curves suggest fringing fields.'),'tap,bland'),
  survival:()=>figure(L('待ち時間と励起確率','Excited population versus delay'),
   bars(L('1を読み出す確率（％）','Probability of reading 1 (%)'),[0,50,500,1000].map(t=>[t+' µs',balance.quantum(t),balance.quantum(t).toFixed(1)]),100)+
   calc(L('待ち時間','Delay'),0,1000,5,50,'µs',L('励起確率','Excited population'),'90.5','%'),
   L('T₁ を500 µsと仮定した指数減衰。熱励起と読み出し誤差を無視した計算例。','Illustrative exponential decay with T₁ set to 500 µs. Thermal excitation and readout errors are neglected.'),'guide'),
  growth:()=>figure(L('どの温度でα相が得られたか','Where alpha tantalum first appeared'),
   bars(L('基板温度の最低値（℃）','Lowest reported substrate temperature (°C)'),[['Ar',350,350],['Kr',200,200,true]],400),
   L('シリコン上への直接成膜。プレプリント図1と本文による。この実験で観察した最低温度で、再現を保証する値ではない。','Direct growth on silicon, preprint Fig. 1 and text. Observed minima in this experiment, with some run-to-run variation.'),'tap,ta'),
  microwave:()=>figure(L('弱い信号で見えてくる損失','Loss revealed by a weak probe'),
   bars(L('共振器の内部損失 1/Qᵢ（ppm）','Internal resonator loss 1/Qᵢ (ppm)'),internalQ.map((q,i)=>[i?L('強い信号','High power'):L('弱い信号','Low power'),1e6/q,(1e6/q).toFixed(3),!i]),0.25),
   L('Kr、350 ℃。共振器内の平均光子数は弱い信号で1未満、強い信号で10万。プレプリントの Qᵢ の中央値を逆数に換算。','Kr at 350 °C. Mean photon number below one or 100,000, respectively. Inverses of median Qᵢ in the preprint.'),'tap'),
  photonics:()=>flow(L('電気信号を光に載せて届ける','Carrying an electrical signal on light'),
   [L('駆動回路','Driver'),L('変調器','Modulator'),L('光配線','Optical path'),L('受信器','Receiver')],
   L('別の光源から変調器へ光を入れる。表紙は穴を並べたシリコンを上から見た模式図。中央で光が強まる様子を黄色で示す。','A separate laser feeds the modulator. The cover shows perforated silicon from above, with the confined light in yellow.'),'zhong'),
  bandwidth:()=>figure(L('波長をずらすと広がる帯域','Laser detuning extends bandwidth'),
   bars(L('透過光のピークからの低下量と電気光学帯域（GHz）','Transmission below peak and electro-optic bandwidth (GHz)'),bandwidth.map((x,i)=>[(i+1)+' dB',x??110,x??'＞110',x===null]),120),
   L('逆バイアス−3 V。3 dBの位置では110 GHzを超えたため、棒は確認できた下限の110 GHzまで。','Bias of −3 V. At 3 dB the bandwidth exceeds 110 GHz. The bar stops at this lower bound.'),'zhong'),
  drive:()=>figure(L('1ビット当たり5.9 fJなら何mWか','Power at 5.9 fJ per bit'),
   bars(L('接合の充放電に使う電力（mW）','Junction switching power (mW)'),[110,130].map(r=>[r+' Gbit/s',balance.photonics(r),balance.photonics(r).toFixed(3)]),0.8)+
   calc(L('ビットレート','Bit rate'),10,130,5,110,'Gbit/s',L('変調電力','Switching power'),'0.649','mW'),
   L('5.9 fF、2 V、独立で等確率のビット列。駆動回路、光源、受信器を除いた計算値。','5.9 fF, 2 V and independent equiprobable bits. Estimate excludes driver, laser and receiver.'),'zhong'),
  front:()=>figure(L('受信回路でも電力を使う','The receiver consumes power too'),
   bars(L('1ビット当たりのエネルギー（fJ）','Energy per bit (fJ)'),frontEnd.map((x,i)=>[i?L('受信側','Receive'):L('送信側','Transmit'),x,x,!!i]),80),
   L('Daudlinらの試作機。1チャネル当たり10 Gbit/s。送受信回路の合計は120 fJ/bit。光源は含まない。','A different prototype from Daudlin et al. at 10 Gbit/s per channel. The two front ends total 120 fJ/bit excluding the laser.'),'daudlin')
 }
}
