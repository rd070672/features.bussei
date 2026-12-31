export function writing({t,c,citations}){
 const refs=citations({
  1:['https://doi.org/10.3390/colloids7020029','Lee, Murad & Nikolov (2023) · Ballpoint/Rollerball Pens, §2.1, Figs. 1–2, 5–6'],
  2:['https://www.pilot.co.jp/support/ballpen/1120630707879.html',c('パイロット「ボールペンの仕組み」','Pilot · Ballpoint mechanism'),'https://www.pilot.co.jp/support/ballpen/post_21.html',c('パイロット「ペン先や紙が汚れる理由」','Pilot · Blotting')],
  3:['https://www.tombow.com/mamechishiki/p16/',c('トンボ鉛筆「芯の硬度・濃度とは？」HBの例','Tombow · HB composition'),'https://www.tombow.com/sp/kids/pencil/factory.html',c('トンボ鉛筆「えんぴつ工場」①③','Tombow · Pencil production, steps 1 and 3')],
  4:['https://kikakurui.com/s/S6006-2020-01.html','JIS S 6006:2020 · §8.7'],
  5:['https://doi.org/10.21203/rs.3.rs-10448967/v1','Archambault, Domino & Bertin · The physics of pencil drawing (2026), '+c('査読前','preprint')+', Table I, Figs. 1, 2, 4'],
  6:['https://www.tombow.com/mamechishiki/e68/',c('トンボ鉛筆「消しゴムで文字を消す仕組み」','Tombow · Erasing pencil marks'),'https://www.tombow.com/mamechishiki/e70/',c('トンボ鉛筆「ボールペンの字も消せる？」','Tombow · Removing ink')],
  7:['https://www.jstage.jst.go.jp/article/jseeja/2026/0/2026_3F16/_pdf/-char/ja',c('豊嶋・加登（2026）消しゴムの原理を通して分子について学習可能な教材の開発と授業の考案、3F16、手順2','Toyoshima & Kato (2026) · JSEE 3F16, classroom model, step 2')],
  8:['https://www.tombow.com/press/260723/',c('トンボ鉛筆「ippo! 折れにくい消しゴム」2026年7月23日、特長（1）（2）','Tombow · ippo! eraser, 23 July 2026, features 1–2')],
  9:['https://kikakurui.com/s/S6050-2008-01.html','JIS S 6050:2002 · §6.4, Fig. 3','https://kikakurui.com/s/S6050-2008-02.html','JIS S 6050:2008 · '+c('追補1（表示）','Amendment 1, labelling')],
  10:['https://www.pen-kanagawa.ed.jp/sagamihara-h/ssh/documents/r7report.pdf#page=16',c('県立相模原高校（2025年度）B406班「消しカスの排出量が少ない消しゴムの傾向の解明」表1、PDF 16–17頁','Sagamihara High School · B406, 2025 school year, eraser debris, Table 1, PDF pp. 16–17')]
 })
 return `<section id="ink">
<p>${c("ノートに油性ボールペンと鉛筆で一本ずつ線を引く。インクが乾いたら、二本の線にまたがるように鉛筆用の消しゴムを動かす。鉛筆の線は薄くなり、油性インクの線は残る。ふと指先を見ると、白かった消しゴムの角が黒い。","Draw two lines on a notebook page, one with an oil-based ballpoint and one with a pencil. Let the ink dry, then rub a pencil eraser across both lines. The pencil mark fades. The ink stays. Look at your fingers. One corner of the white eraser has turned black.")}</p>
<p>${c("紙の上から消えた黒いものは、どこを通ってそこまで来たのか。線を引く瞬間に戻って、紙と筆記具が触れる小さな場所をのぞいてみよう。","How did the black material get there? Go back to the moment the line was drawn and look at the tiny patch where the tip meets the paper.")}</p>
<h2><b>1-1</b>${t("ボールペンの先で、インクはどう紙に移るのか")}</h2>
<p>${c("ボールペンを右へ走らせると、横から見た先端の球は時計回りに回る。軸の中でインクに触れた面が、薄い液膜をまとって紙へ降りてくる。インクは球と紙の繊維の両方に触れ、球が離れると液膜が分かれる。紙の側に残った分が、いま引いた線だ。","Move the pen to the right. Seen from the side, the ball turns clockwise. The surface that touched the ink inside the tip carries a thin film down to the paper. For an instant the film touches both the ball and the fibres. As the ball rolls away the film splits. The part left on the paper is the line you see.")}</p>${refs("1 2")}
<figure>
<h3><span class="tag">${c("図1　模式図と顕微鏡写真","Fig. 1 · Diagram and micrograph")}</span>${c("ひと続きの線にも、紙の地がのぞく","Paper shows through even a continuous line")}</h3>
<div class="pair">
<svg viewBox="0 0 390 206" role="img" aria-label="${c("右へ動くペン先の球が時計回りに回り、右側のインク膜を紙に運ぶ。左には筆跡が残る。","A ball rolls clockwise to the right, carrying a film of ink down to the paper and leaving a trace to the left.")}">
<defs>
<radialGradient id="ball" cx=".34" cy=".24" r=".8"><stop stop-color="#fff"/><stop offset=".43" stop-color="#b5d3de"/><stop offset="1" stop-color="#4d748c"/></radialGradient>
<marker id="tip" orient="auto" markerWidth="5" markerHeight="5" refX="4" refY="2.5"><path d="M0 0L5 2.5 0 5Z" fill="#ffd38c"/></marker>
</defs>
<path d="M129 0H261V124L236 151H154L129 124Z" fill="#0a78d3"/>
<path d="M104 0H144V69Q115 112 147 145H121L104 112ZM286 0H246V69Q275 112 243 145H269L286 112Z" fill="#98b1bc"/>
<circle cx="195" cy="108" r="60" fill="url(#ball)" stroke="#86adbb"/>
<path d="M195 48A60 60 0 0 1 195 168" fill="none" stroke="#49bfff" stroke-width="7"/>
<path d="M174 87A30 30 0 1 1 170 125" fill="none" stroke="#14324b" stroke-width="4"/>
<path d="M164 111L166 134 183 126Z" fill="#14324b"/>
<path d="M0 176Q14 166 29 175T57 175 85 175 113 175 141 175 169 175 197 175 225 175 253 175 281 175 309 175 337 175 365 175L390 171V206H0Z" fill="#f4ead6"/>
<path d="M0 174Q14 164 29 173T57 173 85 173 113 173 141 173 169 173L193 168 207 168" fill="none" stroke="#39a4f9" stroke-width="6"/>
<g font-size="15" fill="#fff" font-weight="600"><text x="165" y="25">${c("インク","Ink")}</text><text x="299" y="30">${c("進む向き","Motion")}</text><text x="306" y="107">${c("液膜","Film")}</text><text x="30" y="136">${c("筆跡","Trace")}</text><text x="321" y="198" fill="#14324b">${c("紙","Paper")}</text></g>
<path d="M297 43H366M303 112L263 125M52 144V162" fill="none" stroke="#ffd38c" stroke-width="2.5" marker-end="url(#tip)"/>
</svg>
<img src="/ink-fig2.jpg" alt="${c("紙の繊維に沿って濃い部分と明るい部分が混在するインクの筆跡","Bright gaps among patches of ink along the paper fibres")}"></div>
<figcaption>${c("筆跡の写真はLee、Murad、Nikolov（2023）の図2から転載（CC BY 4.0）。写真に長さの目盛りはない。","Micrograph reproduced from Lee, Murad and Nikolov (2023), Fig. 2, CC BY 4.0. The original has no scale bar.")}${refs("1 2")}</figcaption>
</figure>
<p>${c("写真の明るい隙間に注目したい。Leeらは、球を覆う膜の厚さにむらがあり、筆跡にも濃淡がある様子を撮影した。どの繊維までインクが広がったかは、インクのぬれやすさや紙の凹凸に左右される。写真から隙間の原因を一つに絞ることはできない。","Look at the bright gaps. Lee and colleagues photographed an uneven film on the ball and a speckled trace on the paper. Wetting and the uneven surface of the paper influence how far the ink spreads along each fibre. The picture alone cannot tell us what caused any one gap.")}</p>${refs("1")}
<figure class="calc">
<h3><span class="tag">${c("図2　計算","Fig. 2 · Calculation")}</span>${c("15 mmの線を引く間に、球は何回転するか","How many turns does it take to draw a 15 mm line?")}</h3>
<div class="line"><label for="diam">${c("球の直径　","Ball diameter ")}<output id="d">1.6</output> mm</label><span>${c("約 ","About ")}<output id="n">2.98</output>${c(" 回転"," turns")}</span></div>
<input type="range" id="diam" min="0.3" max="1.6" value="1.6" step="0.1">
<div class="lineout"><span>N = 15 / (πd)</span><span>${c("0.62秒で引くと ","In 0.62 s, ")}<output id="freq">4.81</output>${c(" 回転/秒"," turns/s")}</span></div>
<figcaption>${c("Nは15 mm進む間の回転数、dは球の直径（mm）。球が滑らずに転がると仮定した。初期値はLeeらの図5・6と本文の条件。直径を変えた値は試算。","N counts turns over 15 mm and d is the ball diameter in mm, assuming no slip. The initial diameter, time and distance come from Lee et al., Figs. 5–6 and accompanying text. Other diameters are hypothetical.")}${refs("1")}</figcaption>
</figure>
<p>${c("球が小さいほど、同じ距離でも多く回る。では、インクも多く出るのか。球の端に残ったインクが、あとで紙に落ちて点になることがある。一回転ごとに紙に渡す量が分からないと、回転数から線の濃さは決まらない。","A smaller ball turns more often over the same distance. Does it deliver more ink? Some ink can stay around the rim of the tip and drop onto the paper later as a blot. Without the volume delivered per turn we cannot infer darkness from the number of turns.")}</p>${refs("2")}
</section>
<section id="pencil">
<h2><b>1-2</b>${t("鉛筆の芯の硬さと線の濃さは何で決まるのか")}</h2>
<p>${c("削りたての鉛筆で一本、先が丸くなった同じ鉛筆でもう一本。太い線のほうが多くの黒鉛を使ったように見える。書く前と後で芯の形を比べたら、どれほど減り方に差がつくだろう。","Draw one line with a freshly sharpened pencil and another with the same pencil when the tip has worn blunt. The wider line looks as if it took more graphite. How different would the wear look if we compared the tip before and after each stroke?")}</p>
<p>${c("木軸鉛筆の芯には、黒鉛と粘土を練り合わせ、焼き固めたものが使われる。一般に粘土の割合を増やすと硬くなる。トンボ鉛筆が紹介するHBの例は黒鉛65%、粘土35%。焼いたあとに油を染み込ませ、書き味を整える。HBは配合を指定する記号ではない。別の会社のHBまで同じレシピとは限らない。","One way to make a wooden pencil core is to knead graphite with clay and fire the mixture. Increasing the clay fraction generally hardens the core. Tombow gives an example of 65% graphite and 35% clay for HB. Oil is added after firing to adjust the feel. The HB grade leaves other manufacturers free to use a different recipe.")}</p>${refs("3 4 5")}
<h3>${c("記号の順に並べると、一か所だけ逆になる","One pair breaks the sequence")}</h3>
<p>${c("鉛筆の記号は、B側に行くほど軟らかく濃く、H側ほど硬く淡くなる目安だ。では、ダイヤモンドの小さな圧子を芯に押し込み、へこみにくさを測っても、その順に並ぶだろうか。","Grades towards B generally give softer cores and darker lines. Grades towards H give harder cores and lighter lines. Does pressing a tiny diamond into each core put them in the same order?")}</p>${refs("4 5")}
<figure>
<h3><span class="tag">${c("図3　実測","Fig. 3 · Measurements")}</span>${c("7種類の芯の押込み硬さ（MPa）","Indentation hardness of seven pencil grades (MPa)")}</h3>
<div class="bars" role="group" aria-label="${c("鉛筆の硬度記号ごとの押込み硬さ。横軸は0から1200メガパスカル","Indentation hardness by pencil grade on a scale from 0 to 1,200 MPa")}">
<div class="row"><span>6B</span><i style="--v:50" aria-hidden="true"></i><span>50</span></div>
<div class="row"><span>4B</span><i style="--v:117" aria-hidden="true"></i><span>117</span></div>
<div class="row hot"><span>2B</span><i style="--v:332" aria-hidden="true"></i><span>332</span></div>
<div class="row hot"><span>B</span><i style="--v:262" aria-hidden="true"></i><span>262</span></div>
<div class="row"><span>HB</span><i style="--v:600" aria-hidden="true"></i><span>600</span></div>
<div class="row"><span>2H</span><i style="--v:884" aria-hidden="true"></i><span>884</span></div>
<div class="row"><span>4H</span><i style="--v:1100" aria-hidden="true"></i><span>1,100</span></div></div>
<div class="axis" aria-hidden="true"><span>0</span><span>300</span><span>600</span><span>900</span><span>1,200</span></div>
<figcaption>${c("Archambaultら（2026年、査読前）表Iから作図。BIC製の木軸鉛筆で各硬度16回の押込み。表には測定値のばらつきの記載がない。橙色は記号の順と大小が逆転した組。","Archambault et al. (2026 preprint), Table I. Sixteen indentations per grade on BIC wooden pencils. The table gives no spread. Orange marks the pair in reversed order.")}${refs("5")}</figcaption>
</figure>
<p>${c("両端の4Hと6Bでは硬さに","The hardness of 4H is ")}<strong>${c("22倍","22 times")}</strong>${c("の差がある。ところが、2Bは332 MPa、Bは262 MPa。ここだけは2Bのほうが硬い。同じ銘柄で別の芯を測っても逆転するのか。紙に引いた線も2Bのほうが淡いのか。図の数値だけでは、どちらも決められない。"," that of 6B. Yet 2B measures 332 MPa and B measures 262 MPa. Here 2B is harder. Would another core of the same make give the same reversal? Would the 2B line look lighter? The table cannot settle either question.")}</p>${refs("5")}
<h3>${c("芯から離れた量と、紙を覆った面積","Material lost and area covered")}</h3>
<p>${c("Archambaultらの査読前の研究では、鉛筆を毎秒2 cmで動かし、試験前後に撮影した芯先の形から芯の摩耗体積を求めた。粗さを制御したすりガラスでは、他の条件をそろえると、接触部の直径が約0.5 mmの削りたての芯と約1 mmの使い込んだ芯の摩耗量は近かった。冒頭の問いには、少なくともこの実験では「太さが倍でも摩耗量はほぼ同じ」と答えられる。","In their preprint, Archambault and colleagues moved pencils at 2 cm/s and estimated the volume lost from images of the tip before and after each run. On frosted glass of controlled roughness, a sharp tip with a contact diameter near 0.5 mm and a worn tip near 1 mm lost similar volumes under otherwise similar conditions. Doubling the width made little difference in this test.")}</p>${refs("5")}
<p>${c("一方、紙の線を拡大すると、繊維に沿って黒鉛の小片が点々と残る。研究者たちは絵を一辺1.5 mmの区画に分け、黒鉛の覆う面積の割合を求めた。区画ごとにこの値で濃淡をつけると、もとの明暗がよく再現された。","On paper, magnification reveals flakes of graphite scattered along fibres. The authors divided a drawing into squares 1.5 mm across and calculated the fraction of each square covered by graphite. Shading each square by this fraction reproduced much of the original pattern of light and dark.")}</p>${refs("5")}
<div class="experiment"><p>${c("同じ大きさの黒い紙片を十枚、白い机の上に並べてみる。十枚をぴったり重ねれば、上から見える黒い面積は一枚分になる。鉛筆の線でも、芯の減りを量るだけでは、その黒鉛がどれだけ広がったかは分からない。","Spread ten identical pieces of black paper on a white desk. Stack them precisely and the visible black area shrinks to one piece. Likewise, the volume worn from a pencil tells us little about how widely the graphite spreads.")}</p></div>
</section>
<section id="rubber">
<h2><b>1-3</b>${t("消しゴムのかすに黒鉛が集まるのはなぜか")}</h2>
<p>${c("鉛筆で黒く塗ったところを、白い消しゴムの角で少しだけこする。角が黒くなったところで手を止める。今度は同じ角で、もう少し長くこすってみよう。黒い筋が入ったかすが丸まり、そのあとに白い面が現れる。","Rub a patch of pencil shading gently with the corner of a white eraser. Stop when the corner turns black. Rub a little longer with the same corner. Crumbs streaked with black roll up, exposing a fresh white surface.")}</p>${refs("6")}
<p>${c("消している間、紙の繊維に引っかかった黒鉛の小片には、紙にとどまろうとする力と、消しゴムに引かれる力が働く。こすったときに小片が紙から離れ、消しゴムの表面に移る。さらに、その表面がちぎれてかすになると、黒鉛もろとも紙の外へ運び出される。","A flake caught on paper fibres experiences competing forces. As you rub, the eraser can pull the flake free and carry it on its surface. When a piece of that surface tears off, the graphite leaves with the crumb.")}</p>${refs("6 7")}
<figure>
<h3><span class="tag">${c("図4　模式図","Fig. 4 · Diagram")}</span>${c("黒鉛の行き先を追う","Following a graphite flake")}</h3>
<svg viewBox="0 0 600 142" role="img" aria-label="${c("紙の上にある黒鉛の粒が消しゴムの下面に移り、消しゴムの一部とともにかすになって離れる三段階","Graphite moves from paper to the eraser and leaves in a crumb.")}" style="width:100%;display:block">
<defs>
<g id="strip"><path d="M0 104L15 99 32 105 48 99 65 103 80 100 99 104 113 99 129 102 145 100 160 104 180 100V127H0Z" fill="#d9c9a9"/><path d="M5 111l43 7 27-8 53 8 43-8M10 122l19-6m57 5 25-10m22 1 22 9" fill="none" stroke="#ad9878" stroke-width="2"/></g>
<g id="crumb"><path d="M0 0l14-4 2 7-14 2ZM22 1l8-5 9 5-14 4ZM48-4l13 1-4 8-11-2ZM68 1l12-5 6 6-16 2Z" fill="#25394c" stroke="#0d1724"/></g>
<g id="rub"><rect width="115" height="48" rx="8" fill="#fff" stroke="#709098" stroke-width="1.5"/><path d="M46 0H107Q115 0 115 8V40Q115 48 107 48H46Z" fill="#258f89"/><path d="M58 0V48" stroke="#a2e3d7" stroke-width="4"/></g>
</defs>
<g font-size="18" font-weight="600" text-anchor="middle" fill="currentColor"><text x="90" y="21">${c("紙に残る","On the paper")}</text><text x="300" y="21">${c("表面に移る","On the eraser")}</text><text x="510" y="21">${c("かすに巻き込む","In a crumb")}</text></g>
<use href="#strip" x="0"/><use href="#strip" x="210"/><use href="#strip" x="420"/>
<use href="#crumb" x="46" y="97"/><use href="#rub" x="31" y="35"/>
<use href="#rub" x="245" y="48"/><use href="#crumb" x="253" y="95"/>
<use href="#rub" x="478" y="39"/>
<path d="M477 85Q444 57 438 83T464 93Q476 79 455 78T451 89" stroke="#799396" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M477 85Q444 57 438 83T464 93Q476 79 455 78T451 89" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M477 85Q444 57 438 83T464 93Q476 79 455 78T451 89" stroke="#25394c" stroke-dasharray="8 7" stroke-width="5" fill="none"/>
<path d="M177 70h35l-9-8m9 8-9 8M387 70h35l-9-8m9 8-9 8" fill="none" stroke="currentColor" stroke-width="3"/>
</svg>
<figcaption>${c("紺色の粒は黒鉛。トンボ鉛筆の解説を基に、表面が入れ替わる様子を描いた。粒の大きさ、個数、移動する割合は模式的に示した。","Dark particles represent graphite. This schematic of surface renewal follows Tombow’s explanation. Particle counts, sizes and fractions transferred are illustrative.")}${refs("6")}</figcaption>
</figure>
<p>${c("豊嶋・加登は2026年、黒鉛に見立てた模型をホワイトボードから棒磁石へ移す教材を提案した。二つの面のどちらに強く引かれるかを体感できる。","In 2026 Toyoshima and Kato proposed a classroom model in which a bar magnet picks up objects representing graphite from a whiteboard. It lets pupils feel the competition between the two surfaces.")}</p>${refs("7 6")}
<p>${c("では、最初に引いたもう一本の線はどうだろう。紙の繊維に染み込んだインクは、表面の粒を拾うようには取れない。ボールペンの線を消す砂消しゴムは、研磨材で紙の表面ごと削り取る。","What about the second line? Ink that has penetrated fibres is hard to lift like loose particles. An abrasive ink eraser removes part of the paper surface too.")}</p>${refs("6")}
<h3>${c("消字率90%とは何を測った値か","What does 90% erasability measure?")}</h3>
<p>${c("トンボ鉛筆は2026年7月、学童用の消しゴムについて、自社試験で同社のMONO PEの約8倍の折れ強度と、90%以上の消字率を報告した。消しゴムの本体は折れてほしくない。けれども、紙に触れる面は少しずつ削れてほしい。二つの数値は、別々の役割を見ている。","In July 2026 Tombow reported that its school eraser had about eight times the breaking strength of its MONO PE in an internal test and at least 90% erasability. We want the eraser to stay in one piece while its surface wears away. The two numbers address different jobs.")}</p>${refs("8")}
<p>${c("プラスチック字消しのJIS試験では、HBで塗った上質紙を、ホルダーとおもりの合計を0.5 kgにして4往復こする。紙の白地をゼロに合わせた濃度計で、消す前の濃度 C と消したあとの濃度 M を測る。","In the Japanese standard test for plastic erasers, a holder and weight with a combined mass of 0.5 kg move the eraser through four round trips on fine paper shaded with HB. A densitometer zeroed on blank paper measures optical density before (C) and after (M) erasing.")}</p>${refs("9")}
<figure>
<h3><span class="tag">${c("図5　仮想実験","Fig. 5 · Try it")}</span>${c("消したあとの濃度を変えてみる","Change the optical density after erasing")}</h3>
<div class="line"><label for="after">${c("消す前 0.80　→　消したあと ","Before 0.80 → After ")}<output id="m">0.08</output></label><span>${c("消字率 ","Erasability ")}<output id="rate">90</output>%</span></div>
<input type="range" min="0" max="80" value="8" step="1" id="after">
<div class="barline"><i id="gone" style="width:90%"></i></div>
<div class="lineout"><span>${c("緑　低下した濃度の割合","Green · decrease in density")}</span><span>${c("灰　残った割合 ","Grey · fraction left ")}<output id="left">10</output>%</span></div>
<figcaption>${c("消字率をE（%）とする。E = 100 (1 − M / C)。JIS S 6050の6.4による。数字は計算用の仮定で、上の製品の測定値とは別。","Erasability E (%). E = 100 (1 − M / C). Formula from JIS S 6050 §6.4. The numbers illustrate the calculation and do not describe the product above.")}${refs("9")}</figcaption>
</figure>
<p>${c("濃度が0.80から0.08に下がれば、消字率は90%。では、黒鉛の質量も90%減ったのか。先ほどの紙片を思い出そう。残った粒の広がり方や重なり方で見え方は変わる。","A drop from 0.80 to 0.08 gives 90% erasability. Did 90% of the graphite mass leave too? Think of the paper squares. Overlap changes what we see. ")}<strong>${c("濃度計が見ているのは紙の上の濃淡だ。","The meter measures darkness on paper.")}</strong>${c(" 消しかすの中身は、別に調べる必要がある。"," The contents of the crumbs require a separate measurement.")}</p>
</section>
<section id="test">
<h2>${c("消しかすを量れば、黒鉛の量が分かるか","Can weighing crumbs tell us how much graphite came off?")}</h2>
<p>${c("神奈川県立相模原高校の生徒たちは、シャープペンシルの芯を5 mm使い切るまでノートを塗り、消しゴムで消して、かすを量った。報告書の表から、消しゴムが減った量と、集まったかすの量が違う例を見てみよう。","Students at Kanagawa Prefectural Sagamihara High School shaded notebook paper until they used up 5 mm of mechanical pencil lead, erased the shading and weighed the crumbs. Compare the mass lost by the eraser with the mass recovered.")}</p>${refs("10")}
<table>
<caption><span class="tag">${c("表1　探究活動の記録","Table 1 · Student investigation")}</span>${c("消しゴムの減量とかすの質量","Eraser loss and recovered crumbs")}</caption>
<thead><tr><th>${c("試料名","Sample")}</th><th>${c("本体の減量 A","Loss A")}</th><th>${c("かすの質量 B","Crumbs B")}</th><th>${c("差 B − A","B − A")}</th></tr></thead>
<tbody>
<tr><th>MONO</th><td>0.12 g</td><td>0.12 g</td><td>0.00 g</td></tr>
<tr><th>${c("まとまるくん","Matomaru-kun")}</th><td>0.10 g</td><td>0.09 g</td><td>−0.01 g</td></tr>
<tr><th>IPPO</th><td>0.07 g</td><td>0.09 g</td><td>+0.02 g</td></tr>
</tbody></table>
<p>${c("令和7年度『理数探究レポート集』B406班、表1の14試料から3例。名称は原表に従い、差を再計算した。はかりの表示は0.01 g刻み。繰り返し数とばらつきは示されていない。","Three of 14 samples in Table 1 of the 2025 school year report by group B406. Differences recalculated. Balance display increment 0.01 g. Replicate counts and dispersion are unspecified.")}</p>${refs("10")}
<p>${c("もし削れた消しゴムを残らず集められ、そこに加わるのが黒鉛だけなら、差は黒鉛の質量になる。実際には芯に含まれる結合材や、紙からはがれた繊維も混ざりうる。しかも、表の二行目では差が負になる。机に取り残したかすや、はかりの読み取りの影響を確かめなくては、この引き算だけで黒鉛を量るのは難しい。","If all lost eraser material were recovered and the only addition were graphite, the difference would give its mass. Binder from the lead and loose paper fibres could also contribute. The second difference is negative. Check for crumbs left on the desk and uncertainty in the readings before using this subtraction to quantify graphite.")}</p>
<div class="experiment"><h3>${c("次の実験では、白紙もこすってみる","A control experiment on blank paper")}</h3>
<p>${c("同じ紙の隣り合う二つの区画を使い、片方だけをHBで塗る。消しゴムの新しい面で、荷重・速さ・往復数をそろえて両方をこする。各条件を5回ずつ試し、前後の紙の濃度と本体の質量、回収したかすの質量を記録する。白紙でも差がばらつくなら、その幅と鉛筆で塗ったときの差を比べたい。","Shade one of two adjacent areas with HB. Rub each with a fresh eraser surface at equal load, speed and stroke count. Repeat five times per condition. Record paper density and eraser mass before and after, and weigh the crumbs. Compare the spread in the blank differences with the differences for shaded paper.")}</p></div>
<p>${c("最後に、消した跡を横から照らしてみよう。黒い線が見えなくなっても、筆圧でできた溝が残っているかもしれない。たった一本の線に、紙に移った材料と、紙そのものの変形という二つの記録がある。","Finally shine a light across the erased page. A groove left by the writing pressure may survive after the black line disappears. A single stroke can leave two records, the deposited material and a deformation of the paper itself.")}</p>
</section>`
}
