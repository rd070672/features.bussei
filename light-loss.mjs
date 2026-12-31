import text from './light-loss.json' with {type:'json'}
import {storyKit} from './numbers-story.mjs'
import {power} from './numbers-models.mjs'

export const fibreSources=[
  [
    "https://opg.optica.org/jlt/abstract.cfm?uri=jlt-43-4-1837",
    "S. Sato et al. · Journal of Lightwave Technology 43 (2025), 1837–1842, abstract, measured loss at both wavelengths"
  ],
  [
    "https://doi.org/10.1038/s41566-025-01747-5",
    "M. Petrovich et al. · Nature Photonics (2025), Figs. 1–3, HCF1 and HCF2, cutbacks and OTDR"
  ],
  [
    "https://www.nobelprize.org/uploads/2018/06/kao-lecture-slides.pdf#page=22",
    "C. K. Kao · Nobel Lecture (2009), slides 18–22, conclusions of the 1966 paper with G. A. Hockham"
  ],
  [
    "https://sumitomoelectric.com/jp/sites/japan/files/2021-10/download_documents/J192-04.pdf",
    "T. Hasegawa et al. · SEI Technical Review 192 (2018, Japanese), Figs. 1, 5, 6 and 8, Raman calibration"
  ],
  [
    "https://www.itu.int/epublications/publication/itu-t-g-650-1-2024-01-definitions-and-test-methods-for-linear-deterministic-attributes-of-single-mode-fibre-and-cable",
    "ITU-T G.650.1 (01/2024), §6.4.1, Fig. 13, cut-back technique"
  ],
  [
    "https://patents.google.com/patent/US3659915A/en",
    "R. D. Maurer and P. C. Schultz · US3659915A (1972), Fused silica optical waveguide, claims 1–2"
  ],
  [
    "https://group.ntt/jp/newsrelease/2021/09/01/210901b.html",
    "NTT · 100 km VAD single-mode fibre (1 Sep 2021), §1 and notes on vapour-phase axial deposition"
  ],
  [
    "https://www.itu.int/epublications/en/publication/itu-t-g-suppl-47-2025-03-general-aspects-of-optical-fibres-and-cables",
    "ITU-T G Supplement 47 (03/2025) · General aspects of optical fibres and cables, attenuation spectrum and Rayleigh scattering"
  ],
  [
    "https://sumitomoelectric.com/press/2024/03/prs013",
    "Sumitomo Electric · OFC 2024 announcement, loss at 1,566 nm"
  ],
  [
    "https://doi.org/10.1364/AOP.470592",
    "E. Numkam Fokoua et al. · Advances in Optics and Photonics 15 (2023), Eq. 1 and Fig. 6"
  ],
  [
    "https://www.itu.int/rec/dologin_pub.asp?id=T-REC-G.650.3-201708-I%21%21PDF-E&lang=e&type=items#page=14",
    "ITU-T G.650.3 (08/2017), Appendix I, bidirectional OTDR traces, Figs. I.1–I.2"
  ],
  [
    "https://doi.org/10.1038/s41566-025-01803-0",
    "M. Petrovich et al. · Author Correction (17 Oct 2025), Fig. 2c, wavelength axis"
  ],
  [
    "https://opg.optica.org/jlt/abstract.cfm?uri=jlt-44-3-1094",
    "D. Ge et al. · Journal of Lightwave Technology 44 (2026), 1094–1112, abstract, four field deployments"
  ],
  [
    "https://techcommunity.microsoft.com/blog/AzureNetworkingBlog/hollow-core-fiber-in-azure%E2%80%99s-network-delivering-in-2026-and-scaling-what%E2%80%99s-next/4582365",
    "Microsoft Azure Networking · Hollow Core Fiber in Azure’s network (15 Dec 2026), deployment update"
  ]
]

// Three concentric-looking tubes in each nest touch on the jacket side only.
function fibres(t){
  const tube=[26,17,9].map(r=>`<circle cy="${r-72}" r="${r}"/>`).join('')
  const ring=Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i})">${tube}</g>`).join('')
  const diagram=inner=>`<svg aria-hidden="true" viewBox="-80 -80 160 160" fill="none" stroke="var(--m-water)" stroke-width="2.2"><circle r="74" stroke-width="4"/>${inner}</svg>`
  return '<div class="measure-row fibre-pair"><div>'+diagram('<circle r="72" fill="currentColor" fill-opacity=".09"/><circle r="18" fill="var(--m-accent)" stroke="none"/>')+
    '<strong>'+t('石英コア','Solid silica')+'</strong>'+t('屈折率の高い中心','Higher index at the centre')+'</div><div>'+
    diagram(ring+'<circle r="20" stroke="var(--m-accent)" stroke-dasharray="3 3"/>')+
    '<strong>'+t('中空コア','Hollow core')+'</strong>'+t('空気を囲む薄い管壁','Thin walls around air')+'</div></div>'
}
export function fibreArticle({t,link,notes,en}){
  const {fig,eq,table,controls,story}=storyKit(t,fibreSources)
  const heading=t('光は1 km先までどれだけ届くか','How much light survives one kilometre?')
  const milestones=[
    [t('1966年の目標','1966 target'),20],[t('1970年','1970'),17],[t('1979年','1979'),.20],
    [t('2025年 石英','2025 silica'),.1406],[t('2025年 中空','2025 hollow'),.091]
  ]
  const primary=fig(1,heading,table([t('年代と試料','Year and sample'),'dB/km',t('残る光','Power left')],
    milestones.map(([name,a])=>[name,a===.20?'0.20':a,power(a,1).toFixed(2)+'%'])),
    t('各年代の値を式（1）で1 km当たりに換算した。1966年は目標、以後は測定値。初期の結果には測定波長の違いがある。最後の2行はともに1,550 nm。','Power calculated using Eq. (1). The 1966 figure is a target. Early measurements used different wavelengths. Only the last two rows are a matched pair at 1,550 nm.'),[3,4,1,2])
  const panels={
    4:fig(2,t('石英コアの最小損失と通信波長の損失','Minimum loss and loss at the operating wavelength'),
      table([t('報告','Report'),t('最小の波長','Wavelength at minimum'),t('最小値','Minimum'),'1,550 nm'],[
        [t('長谷川ら','Hasegawa et al.'),'1,560 nm','0.1419','0.1424'],[t('Satoら','Sato et al.'),'1,566 nm','0.1397','0.1406']]),
      t('右の2列は同じ行にある試料の減衰係数（dB/km）。波長を指定して読み比べるには右端を使う。','The last two columns give attenuation in dB/km for the same specimen in each row. Compare across rows in the last column.'),[4,1]),
    6:fig(3,t('光を閉じ込める二つの断面','Two cross-sections that confine light'),fibres(t),
      t('塗りつぶした円は石英コア、破線は空気の通り道の目安。中空側には三重の管を5組描いた。径の比と壁厚を誇張した模式図で、光の強度分布は示していない。','The filled disc marks the silica core. The dashed circle locates the air core between five sets of nested tubes. Schematic, with exaggerated proportions and wall thickness. No optical field is plotted.'),[4,2,10]),
    8:fig(4,t('同じ15 kmの中空ファイバーを二通りで測る','Two measurements on the same 15 km hollow fibre'),
      table([t('波長','Wavelength'),t('切り戻し法','Cutback'),'OTDR'],[['1,310 nm','0.128','0.123'],['1,550 nm','0.091','0.095']]),
      t('試料HCF2。単位はdB/km。切り戻し法の4回の測定と、戻り光を調べるOTDRの結果を比べた。原著本文の数値と訂正後の図2cを参照。','HCF2, in dB/km. Four cutbacks are compared with optical time-domain reflectometry (OTDR). Values from the original text, read with corrected Fig. 2c.'),[2,12]),
    10:fig(5,t('受信端で光が多く残るのはどちらか','Which fibre delivers more power?'),
      controls('link',[[t('伝送距離','Length'),1,150,1,100,'km'],[t('中空側の追加損失','Extra loss in hollow core'),0,6,.1,0,'dB']],
        [t('石英の受光率','Solid core'),t('中空の受光率','Hollow core'),t('中空側の受光差','Hollow-core advantage')]),
      t('波長1,550 nm。石英0.1406、中空0.091 dB/kmを全長に仮定し、式（1）で計算。初期値は100 km、追加損失0 dB。差が負なら石英側で多く受光する。増幅器なし。','At 1,550 nm assume 0.1406 and 0.091 dB/km over the entire length, with no amplification. Equation (1) starts at 100 km and 0 dB extra loss. Negative differences favour silica.'),[1,2])
  }
  const out=s=>'<msub><mi>P</mi><mtext>'+s+'</mtext></msub>'
  return story({text,heading,primary,panels,
    summary:t('ガラスを透明にする研究が、なぜガラスを取り去る発想に行き着いたのか。100 km先の光を比べる。','Decades of work went into making glass transparent. Why take it out of the core? Compare the light reaching a receiver 100 km away.'),
    parts:{1:t('石英コアの開発','Building silica fibres'),4:t('ガラスの構造と光の散乱','Glass structure and scattering'),7:t('中空コアの原理','Guiding light in air'),9:t('測定と実用化','Measurement and deployment')},
    refs:[[1,2],[[3],[5]],[[3,4],[6,4]],[[4],[7]],[[8,4],[8]],[[4],[4]],[[4],[9,1,2]],[[2,10],[10]],[[10],[10,2]],[[2],[5]],[[11,5],[2,12]],[[8,2],[2,10]],[[1,2],[1,2]],[[13,14],[10,13]]],
    equations:{
      1:eq('P / P₀ = 10^(−α L / 10)','<mfrac><mi>P</mi><msub><mi>P</mi><mn>0</mn></msub></mfrac><mo>=</mo><msup><mn>10</mn><mrow><mo>−</mo><mi>α</mi><mi>L</mi><mo>/</mo><mn>10</mn></mrow></msup>'),
      4:eq('αᵣ = A / λ⁴','<msub><mi>α</mi><mi>r</mi></msub><mo>=</mo><mfrac><mi>A</mi><msup><mi>λ</mi><mn>4</mn></msup></mfrac>'),
      8:eq('λₘ = 2 t √(n² − 1) / m','<msub><mi>λ</mi><mi>m</mi></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mi>t</mi><msqrt><msup><mi>n</mi><mn>2</mn></msup><mo>−</mo><mn>1</mn></msqrt></mrow><mi>m</mi></mfrac>'),
      9:eq('α = (10 / ΔL) log₁₀(Pshort / Plong)','<mi>α</mi><mo>=</mo><mfrac><mn>10</mn><mrow><mi>Δ</mi><mi>L</mi></mrow></mfrac><msub><mi>log</mi><mn>10</mn></msub><mo>(</mo><mfrac>'+out('short')+out('long')+'</mfrac><mo>)</mo>')
    },
    see:[link((en?'/en/':'/')+'future/photonics/',t('光でチップをつなぐ','Optical links between chips')),notes('14-si',t('ケイ素','Silicon'))]
  })
}
