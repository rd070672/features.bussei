export function kitchen({t,c,citations,chapter}){
 const refs=citations({
  report:['https://sts.kahaku.go.jp/diversity/document/browse/2025_yoshida/',c('吉田正弘「魔法瓶技術の系統化調査」国立科学博物館、図3.2・真空保温調理器の開発','M. Yoshida · National Museum of Nature and Science, vacuum flask survey, Fig. 3.2 and insulated cooking vessels')],
  foil:['https://www.thermos.jp/craftmanships/',c('サーモス「魔法びんの秘密」真空断熱構造と金属箔','Thermos · Evacuated walls and metal foil')],
  flask:['https://www.thermos.jp/product/detail/jou-500.html',c('サーモス JOU-500、仕様・保温効力の試験条件','Thermos JOU-500 · Specifications and test conditions')],
  pan:['https://www.irisohyama.co.jp/news/2016/0830.html',c('アイリスオーヤマ（2016）Style Chef、特長1・3層底の断面','Iris Ohyama (2016) · Style Chef, feature 1, three-layer base')],
  heat:['https://web.ics.purdue.edu/~dchavas/download/teaching/EAPS53600_S20/EAPS53600_S20_Lec01b_ClimateContext.pdf#page=14','Purdue University · EAPS 53600 (2020), Thermal conductivity at 25 °C, p. 14'],
  sim:['https://doi.org/10.15282/ijame.11.2015.8.0189','Sedighi & Dardashti · IJAME 11 (2015) 2253–2261, Figs. 1–2, Table 1'],
  stress:['https://media.schott.com/api/public/content/c650869220ec4bc0aee589c16deeed3e?download=true&v=5fd99f61','SCHOTT · Technical Glasses, Thermal stresses'],
  boro:['https://media.schott.com/api/public/content/69b4abd8191246e3869c46c717f07b29?download=true&v=3b812f89','SCHOTT · BOROFLOAT 33, Thermal properties, p. 1'],
  soda:['https://media.schott.com/api/public/content/4966c6052bc9459a82b302461c3521c3','SCHOTT · AR-GLAS, Physical Data, p. 1'],
  temper:['https://doi.org/10.3390/ma19132794','An et al. · Materials 19 (2026) 2794, Figs. 28–29, Discussion'],
  caa:['https://www.caa.go.jp/policies/policy/representation/household_goods/guide/zakka/zakka_22.html',c('消費者庁「ほうけい酸ガラス又はガラスセラミックス製器具」1–4、使用区分・耐熱温度差・取扱い上の注意','Consumer Affairs Agency, Japan · Borosilicate and glass-ceramic utensils, §§1–4')]
 })
 const p=(ja,en,s)=>`<p>${c(ja,en)}</p>${s?refs(s):''}`
 const h=i=>`<h2><b>2-${i+1}</b>${t(chapter.topics[i])}</h2>`
 return `<section id="flask">
 ${p('朝、水筒には熱いお茶を入れ、フライパンでは薄いパンケーキを焼く。どちらの底にもステンレス鋼が使われている。片方では昼まで熱を逃がしたくない。もう片方では、火の真上から少し離れた生地にも早く熱が届いてほしい。','Fill a flask with hot tea and cook a thin pancake. Both the bottle and the pan may have stainless steel bases. One should keep the tea hot until lunch. The other must deliver heat quickly even to the batter between the flames.','foil pan')}
 ${p('同じ金属に、どうして逆の仕事を任せられるのだろう。底を切ったつもりで、中身から外まで指で線を引いてみる。水筒では線が途中で途切れる。フライパンでは、線の向きを変えたくなる。','How can one metal do both jobs? Imagine cutting each base in half and tracing a path from the contents to the outside. In the flask the path breaks. In the pan it makes sense to turn a corner.')}
 ${h(0)}
 ${p('水筒の底には、もう一枚、底がある。内びんと外びんの間から空気を抜くと、気体分子が衝突して熱を伝える機会が減り、空気の流れが熱を運ぶ対流も起こりにくくなる。ところが、赤外線は真空の隙間を渡れる。内びんの外側に放射率の低い金属箔を巻くのは、この放射による熱のやり取りを減らすためだ。','The flask has a second bottom. Pumping air out of the gap leaves fewer molecules to transfer heat through collisions. It also suppresses convection, the transport of heat by moving gas. Infrared radiation still crosses the gap. Low-emissivity foil around the inner vessel reduces this exchange.','report foil')}
 <figure><h3><span class="tag">${c('図1　断面模式図','Fig. 1 · Section')}</span>${c('真空を渡る熱と、迂回する熱','Across the gap and around it')}</h3>
 <svg viewBox="0 0 510 283" role="img" aria-label="${c('内外の壁がつながった口と栓を通る熱伝導、真空層を横切る熱放射','Conduction via the rim and stopper and radiation across the vacuum')}">
 <defs><marker id="flow" orient="auto" markerWidth="5" markerHeight="5" refX="4" refY="2.5"><path d="M0 0L5 2.5 0 5Z" fill="#db692a"/></marker></defs>
 <path d="M72 62V85Q32 94 32 127V233Q32 262 64 262H209Q241 262 241 233V127Q241 94 201 85V62H180V106Q208 114 208 135V229H65V135Q65 114 93 106V62Z" fill="#bed9e5" fill-opacity=".45" stroke="#6d92a5" stroke-width="6"/>
 <path d="M69 133Q98 127 136 133T204 133V225H69Z" fill="#f2b766"/>
 <rect x="59" y="35" width="155" height="28" rx="6" fill="#248b85"/><path d="M97 60H176V101H97Z" fill="#58b1a6"/>
 <g fill="none" stroke="#db692a" stroke-width="4" marker-end="url(#flow)"><path d="M136 121V11"/><path d="M207 131L181 105V66H202V82L237 103"/><path d="M206 177q5-15 10 0t10 0 10 0h17"/></g>
 <path d="M222 46H279M248 104H279M257 177H279M158 245H279" stroke="currentColor" stroke-width="1.5" opacity=".65" stroke-dasharray="4 3"/>
 <g font-size="19" font-weight="600" fill="currentColor"><text x="292" y="52">${c('栓を通る','Through the lid')}</text><text x="292" y="110">${c('口のつなぎ目','Joined rim')}</text><text x="292" y="183">${c('放射で渡る','Radiation')}</text><text x="292" y="251">${c('真空層','Vacuum gap')}</text><text x="136" y="188" text-anchor="middle" fill="#152839">${c('お茶','Tea')}</text></g></svg>
 <figcaption>${c('橙の矢印は熱が移る向き。矢印の長さや太さは熱量を表さない。','Orange arrows show directions. Neither length nor width measures heat flow.')}${refs('report foil')}</figcaption></figure>
 ${p('底で行き止まりになった線を、今度は側面に沿って上へ引こう。飲み口で内びんと外びんがつながる。ここには金属を伝わって熱が逃げる道がある。口をふさぐ栓も熱を通す。口を狭くすれば断熱には有利でも、洗いにくくなる。','Trace the line up the wall instead. At the lip the two steel shells meet. Heat can follow that metal bridge, and it can also pass through the stopper. A narrow neck favours insulation but makes washing harder.','report')}
 ${p('国立科学博物館が公開した吉田正弘の技術調査には、豆を魔法瓶で煮るという利用者の発想から、真空保温調理器が生まれた経緯がある。試作では、鍋と断熱容器を分け、広い口に保温蓋を載せても調理ができた。大きく開けた場所を、使うときだけ断熱する工夫だ。','A survey by Masahiro Yoshida for Japan’s National Museum of Nature and Science traces an insulated cooker to a customer cooking beans in a vacuum flask. A prototype separated the pot from its insulating shell. An insulated lid let it cook even with a wide opening. The large opening needed insulation only while in use.','report')}
 <figure><h3><span class="tag">${c('図2　計算','Fig. 2 · Calculation')}</span>${c('室温との温度差はどれだけ残るか','How much of the initial temperature gap remains?')}</h3>
 <div class="line"><span>${c('開始時','Start')}　95 °C</span><span>95 − 20 = 75 K</span></div><div class="barline"><i style="width:100%"></i></div>
 <div class="line"><label for="endtemp">${c('6時間後','After 6 h')}　<output id="finalT">68</output> °C</label><span><output id="gap">48 K · 64%</output></span></div>
 <div class="barline"><i id="heatleft" style="width:64%"></i></div>
 <input id="endtemp" type="range" min="20" max="95" step="1" value="68">
 <figcaption>${c('サーモス JOU-500（0.5 L）の表示は6時間後に68℃以上。室温20±2℃、開始時95±1℃、栓の下端まで満たし、栓をして直立。室温と初期温度を公称値に固定。スライダーは計算用で、測定結果ではない。','Thermos JOU-500 (0.5 L) specifies at least 68 °C at 6 h, starting at 95 ± 1 °C in a room at 20 ± 2 °C, filled to the bottom of the stopper, closed and upright. The calculation uses nominal starting and room temperatures.')}${refs('flask')}</figcaption></figure>
 ${p('初期設定の68℃は表示の下限を選んだ値だ。室温を引くと、75℃あった温度差が48℃になり、48÷75で64%が残る。温度差はケルビン（K）で表しても同じ数値になる。ここから「逃げた熱の何割が栓を通ったか」は分からない。栓と胴で別々に熱の流れを測る必要がある。','The initial setting uses the lower limit of the rating. Subtract room temperature and the difference falls from 75 to 48 degrees, leaving 48/75 or 64%. Temperature intervals have the same numerical value in kelvins and degrees Celsius. To find what share of heat escaped through the lid, we would need separate heat-flow measurements at the lid and body.','flask')}
 </section>
 <section id="pan">
 ${h(1)}
 ${p('パンケーキを裏返すと、輪の形に濃く焼けている。仮に熱源も輪の形なら、その真上に熱が伝わるだけでは、中央や縁の焼き色は薄いままだ。焼きむらを減らすには、底板に沿って横に熱が流れる必要がある。','Turn over a pancake and imagine a dark ring on its underside. If the burner heats a ring, heat travelling straight up would leave the centre and the edges pale. To even out the heating, the base has to carry energy sideways too.')}
 ${p('例えばアイリスオーヤマの「Style Chef」には、ステンレス鋼の間にアルミニウムを挟んだ底がある。25℃での熱伝導率の例は、ステンレス鋼が16、アルミニウムが205 W/(m·K)。同じ断面積の板に同じ温度勾配をつけると、アルミニウムには約13倍の熱が単位時間に流れる。','One Style Chef pan from Iris Ohyama sandwiches aluminium between stainless steel sheets. Representative conductivities at 25 °C are 16 for stainless steel and 205 W/(m·K) for aluminium. For identical dimensions and temperature gradients, aluminium carries about 13 times the heat per second.','pan heat')}
 <figure><h3><span class="tag">${c('図3　仮想断面','Fig. 3 · Model')}</span>${c('同じ底を、横と縦から比べる','Two directions through one base')}</h3>
 <svg viewBox="0 0 510 188" role="img" aria-label="${c('全厚3ミリの底板。ステンレス鋼の間のアルミニウムの厚さを変える','A 3 mm base with adjustable aluminium core and two steel skins')}">
 <defs><marker id="side" orient="auto-start-reverse" markerWidth="5" markerHeight="5" refX="4" refY="2.5"><path d="M0 0L5 2.5 0 5Z" fill="#144263"/></marker></defs>
 <rect x="10" y="33" width="295" height="120" rx="2" fill="#778ea3"/>
 <rect id="core" x="10" width="295" y="53" height="80" fill="#f3be72"/>
 <path d="M39 93H210" fill="none" stroke="#144263" marker-start="url(#side)" marker-end="url(#side)" stroke-width="4"/>
 <path d="M269 147V39" fill="none" stroke="#144263" marker-end="url(#side)" stroke-width="4"/>
 <g font-size="18" fill="currentColor"><text x="10" y="21">${c('食材側','Food')}</text><text x="10" y="178">${c('熱源側','Heat source')}</text>
 <rect x="325" y="47" width="14" height="14" fill="#778ea3"/><text x="347" y="60">${c('ステンレス鋼','Stainless steel')}</text>
 <rect x="325" y="86" width="14" height="14" fill="#f3be72"/><text x="347" y="99">${c('アルミニウム','Aluminium')}</text><text x="325" y="142">${c('全厚','Total')} 3.0 mm</text></g></svg>
 <label for="thickness">${c('アルミニウムの厚さ','Aluminium thickness')}　<output id="mm">2.0</output> mm</label>
 <input type="range" id="thickness" min="0" max="3" step="0.1" value="2">
 <div class="line"><span>${c('面内方向（横）','In plane')}</span><output id="parallel">142.0 W/(m·K)</output></div>
 <div class="barline"><i id="pbar" style="width:69.27%"></i></div>
 <div class="line"><span>${c('厚さ方向（縦）','Through thickness')}</span><output id="series">41.5 W/(m·K)</output></div>
 <div class="barline"><i id="sbar" style="width:20.25%"></i></div>
 <figcaption>${c('棒の目盛りは共通で左端0、右端205 W/(m·K)。両側の鋼板を等厚とし、端点は単一金属。熱伝導率は25℃の例で固定し、界面の熱抵抗を無視した定常計算。市販品の厚さや実測値ではない。','Both bars run from 0 to 205 W/(m·K). Equal steel skins, single metals at the endpoints. Steady conduction with constant example values at 25 °C and perfect contact. These dimensions and results are illustrative.')}${refs('heat pan')}</figcaption></figure>
 ${p('厚さ3 mmのうち2 mmをアルミニウムにすると、横方向の熱伝導率は142 W/(m·K)。熱は各層を並んで流れるので、厚さの割合を重みにして、(205 × 2 ＋ 16 × 1) ÷ 3 と平均できる。熱の大半はアルミニウムの層を通る。','With 2 mm of aluminium in a 3 mm plate the in-plane value is 142 W/(m·K). Each layer conducts alongside its neighbours, so we weight conductivities by thickness, (205 × 2 + 16 × 1) / 3. Most of that flow is in the aluminium.','heat')}
 ${p('一方、縦方向では熱は必ず二枚の鋼板も通る。各層の厚さを熱伝導率で割った単位面積当たりの熱抵抗を足すと、全体の熱伝導率は 3 ÷ (2/205 ＋ 1/16) ≈ 41.5 W/(m·K)。鋼板の厚さは合計で全体の3分の1なのに、縦方向の熱抵抗の約86%を占める。','Heat crossing the thickness passes through both steel sheets. Add their thermal resistances per unit area to that of the core. The effective conductivity is 3 / (2/205 + 1/16) ≈ 41.5 W/(m·K). Steel accounts for one third of the thickness but about 86% of the resistance in this direction.','heat')}
 <h3>${c('平均温度が高いほど、むらも小さいか','Does a hotter average mean more even cooking?')}</h3>
 ${p('SedighiとDardashtiは、底の一部を輪状に773 Kに保ち、厚さ10 mmの板を625通りの材料配置で計算した。論文の表1で、銅だけの板（1111）は調理面の平均温度が758.0 K、面内の温度差が37.6 K。4層のうち1層をクロムニッケル鋼に替えた板（1114）は平均757.2 K、温度差35.2 Kだった。平均は1 Kも変わらないのに、温度差は約2.4 K縮まった。','Sedighi and Dardashti held a ring under a 10 mm plate at 773 K and simulated 625 material arrangements. In Table 1 the all-copper plate (1111) had a mean cooking surface temperature of 758.0 K and a spread of 37.6 K. Replacing one of four layers with chromium–nickel steel (1114) gave 757.2 K and 35.2 K. The mean shifted by less than 1 K while the spread narrowed by about 2.4 K.','sim')}
 ${p('これは一定の境界条件を置いた数値実験だ。実際の焼き色を比べるなら、火力の分布に加え、冷たい生地を置いた直後から温度がどう戻るかも知りたい。図3の熱伝導率だけでは、底板が何度下がるかを決める熱容量が分からない。','This is a numerical experiment with prescribed boundaries. To explain browning we also need the burner pattern and temperature recovery after cold batter lands. Conductivity alone cannot give the heat capacity that helps determine the initial temperature drop.')}
 </section>
 <section id="glass">
 ${h(2)}
 ${p('熱いガラスの外側だけが急に冷えた瞬間を考える。表面は縮もうとするが、内側はまだ熱く、長さがほとんど変わらない。二つはつながっているので、表面は自由に縮めず、引き伸ばされた状態になる。そこに小さな傷があれば、傷の先に力が集中してき裂が進むことがある。','Imagine just the outside of a hot glass cooling abruptly. Its surface wants to contract while the still-hot interior barely changes length. Bonded to that interior, the surface cannot contract freely. This puts it in tension. Stress concentrates at the tip of a surface flaw and a crack can grow.','stress')}
 <figure><h3><span class="tag">${c('図4　計算','Fig. 4 · Calculation')}</span>${c('長さ100 mmのガラスが自由に伸びるとき','Free expansion over 100 mm')}</h3>
 <label for="change">${c('20℃からの温度上昇','Temperature rise from 20 °C')}　<output id="rise">100</output> K</label>
 <input id="change" type="range" min="0" max="280" step="10" value="100">
 <div class="line"><span>${c('ほうけい酸ガラス','Borosilicate')} · BOROFLOAT 33</span><output id="boro">32.5 μm</output></div><div class="barline"><i id="bbar" style="width:12.5%"></i></div>
 <div class="line"><span>${c('ソーダ石灰ガラス','Soda-lime')} · AR-GLAS</span><output id="soda">91.0 μm</output></div><div class="barline"><i id="gbar" style="width:35%"></i></div>
 <figcaption>${c('横軸は0〜260 μm。ΔL = LαΔT。ΔLは伸び、Lは元の長さ、αは平均線膨張係数、ΔTは温度上昇。20〜300℃の平均値を順に3.25、9.1（単位10⁻⁶/K）とした近似。二つのガラス材の例で、器の耐熱試験ではない。','Scale 0–260 μm. ΔL = LαΔT. Here ΔL is the extension, L the initial length, α the mean linear expansion coefficient and ΔT the temperature rise. Constant approximations of 3.25 and 9.1 in units of 10⁻⁶/K, averaged over 20–300 °C. These are example materials, not vessel tests.')}${refs('boro soda')}</figcaption></figure>
 ${p('100 Kの温度変化で生じる自由な伸びは、二つの材料で約2.8倍違う。冷える向きで考えると、ほうけい酸ガラスの例では、表面と内部の温度差が同じでも、縮みたい長さの食い違いが小さい。これが熱応力を抑える一つの理由だ。','The free extensions for a 100 K change differ by a factor of about 2.8. On cooling, the borosilicate example has a smaller contraction mismatch for the same surface-to-interior temperature difference. This helps limit thermal stress.','stress boro soda')}
 ${p('では、耐えられる温度差も2.8倍になるだろうか。2026年にAnらが報告した低ほうけい酸ガラス容器の強化工程の解析では、冷却風の流れが器の形に沿って変わり、著者らが示した残留応力は楕円形の焼き皿の中央で35.35 MPa、縁で41.56 MPaだった。これは製造時の空冷の研究だ。使うときの割れにくさを考えるには、形や厚さ、加工後に残る応力、傷の状態も調べる必要がある。','Can it survive 2.8 times the temperature difference? In 2026 An and colleagues modelled air tempering of low-borosilicate vessels. Cooling air followed the curved shape, and the authors report residual stresses of 35.35 MPa at the centre of the oval baking dish and 41.56 MPa at the rim. This concerned manufacturing. In service, geometry, thickness, residual stress and surface damage also matter.','temper stress')}
 </section>
 <section id="test"><h2>${c('「耐熱温度差120℃」の二つの温度はどこで測るか','Which two temperatures define a 120 °C thermal shock rating?')}</h2>
 ${p('図4ではガラス全体の温度を一様に変えた。割れる仕組みを考えたときは、表面と内部を比べた。製品表示に使う温度差は、このどちらとも測る場所が違う。','Figure 4 heats the whole piece uniformly. To explain cracking we compared the surface and the interior. The product rating uses a third pair of readings.')}
 <table><caption><span class="tag">${c('表1　日本の表示基準','Table 1 · Japanese labelling')}</span>${c('耐熱ガラス製器具の試験','Testing heat-resistant glassware')}</caption>
 <thead><tr><th>${c('比較する温度','Temperatures')}</th><th>${c('試験条件','Test condition')}</th></tr></thead>
 <tbody><tr><th>${c('恒温器の温度','Oven')}</th><td>${c('ガラス部分を30分間保持','Hold the glass part for 30 min')}</td></tr>
 <tr><th>${c('冷水の温度','Cold water')}</th><td>${c('取り出して直ちに1分間浸す','Immediately immerse for 1 min')}</td></tr>
 <tr><th>${c('両者の温度差','Difference')}</th><td>${c('破損しない温度差。直火用は150℃以上、それ以外は120℃以上','No breakage. At least 150 °C for direct flame and 120 °C for other uses')}</td></tr></tbody></table>
 ${p('消費者庁の表示基準による。対象は「耐熱ガラス製器具」。耐熱温度差400℃以上の「超耐熱ガラス製器具」は別区分だ。','Source: Consumer Affairs Agency of Japan. A separate category applies to glassware rated for a difference of at least 400 °C.','caa')}
 <div class="experiment"><h3>${c('台所では、表示を二つ探そう','Find two labels in the kitchen')}</h3>
 ${p('家にある容器の説明書で、耐熱温度差と使用区分を探してみよう。仮に同じ120℃でも、「熱湯用」と「オーブン用」では使える場所が違う。120℃は最高使用温度を示す数値ではない。急冷試験を家庭でまねせず、熱い器をぬれた場所に置かないなど、製品の注意書きに従おう。','Look for both the temperature difference and the permitted use in the instructions. Two items with the same 120 °C rating may be labelled for hot water and for oven use respectively. The rating gives no maximum operating temperature. Never recreate the quench test at home. Follow the instructions, including keeping hot glassware off wet surfaces.','caa')}</div>
 ${p('水筒では壁が途切れた場所を探し、フライパンでは熱が横に流れる層を探した。ガラスでは、隣り合う場所が同じ速さで冷えないことが問題になった。次に器を手にしたら、材料名の横に、熱がどこからどこへ動くかを矢印で描いてみてほしい。','In the flask we looked for a break in a solid path. In the pan we looked for a layer that carries heat sideways. In glass we saw what happens when neighbouring regions cool at different rates. Next time you pick up a vessel, draw the heat paths beside the material names.')}
 </section>`
}
