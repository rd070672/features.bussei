import {readFileSync} from 'node:fs'
export const futureChapters=JSON.parse(readFileSync(new URL('./future-plan.json',import.meta.url),'utf8'))
export const future={id:'future',title:'未来の技術を阻む材料の壁',art:'future-cover.svg',description:'核融合炉から量子コンピュータ、金星探査機まで。実験で確かめた性能と、実機で求められる条件を比べます。'}
const subjects={heat:'熱',interface:'界面',wear:'劣化',loss:'損失'}
const topics=futureChapters.flatMap(c=>c.topics)
const reference=(id,label)=>`<a href="${topics.find(item=>item.id===id).url}">${label} ↗</a>`
export function futureContents(t,choose,href){
  const heatSource=reference('fusion',choose('量研機構・ITER Japan News 116（図5と本文、2023年試験）','QST · ITER Japan News 116 (Fig. 5 and text, 2023 test)'))
  const chipSource=reference('cooling',choose('Wu ほか、Nature Electronics（2025年、要旨・図3）','Wu et al., Nature Electronics (2025, abstract and Fig. 3)'))
  const planetSource=reference('venus',choose('NASA Glenn（2016年、GEER試験）','NASA Glenn (2016 GEER test)'))
  const rows=[['ITER受熱部・5,000サイクル',10],['ITER受熱部・1,000サイクル',20],['水冷試験チップ・報告上限',3000/100]]
  const toggle=(value,label,active)=>`<button type="button" value="${value}" aria-pressed="${active}">${label}</button>`
  const prologue=`<article class="future-intro" id="overview">
    <header><small>${choose('序章','Prologue')}　${t('実験の記録をどう読むか')}</small>
    <h2>${t('核融合炉と半導体、熱を逃がすのが難しいのは？')}</h2></header>
    <p>${choose('発電、蓄電と輸送、情報処理、宇宙探査。分野が違っても、実験室で得た性能を実機で保つには、どの材料がどんな条件で傷むかを見極める必要があります。まず、核融合炉と半導体を同じ物差しで比べてみましょう。','Power generation, storage, computing and space exploration share a question. Which materials will degrade under real operating conditions? To see how far a laboratory result can take us, let’s compare a fusion component and a computer chip.')}</p>
    <p>${t('核融合炉では、プラズマから流れ込む熱を「ダイバータ」と呼ばれる機器で受け止めます。一方、半導体では、小さな面積に発熱が集中します。両者をつなぐ物理量が、単位面積あたりに毎秒移動する熱量、つまり熱流束です。')}</p>
    <figure class="flux">
      <div class="flux-head"><h3>${t('試験で扱った熱流束')}</h3>
        <div data-units hidden role="group" aria-label="${choose('熱流束の単位','Heat flux units')}">${toggle('1','MW/m²',true)}${toggle('100','W/cm²',false)}</div></div>
      <div aria-live="polite">${rows.map(([label,q])=>`<div class="flux-row"><span>${t(label)}</span><b data-flux="${q}">${q} MW/m²</b>
        <div><i style="width:${100*q/30}%"></i></div></div>`).join('')}</div>
      <figcaption>${t('1 m²は10,000 cm²。1 MW/m²は100 W/cm²に相当します。')}<br>${heatSource} · ${chipSource}</figcaption>
    </figure>
    <p>${t('同じ単位で見ると、試験チップが取り去った熱流束の最大値は、ITERの受熱部に繰り返し加えた高い方の値の1.5倍です。では、チップの冷却技術をそのまま核融合炉に使えるでしょうか。')}</p>
    <h3>${t('何を試したか')}</h3>
    <p>${t('核融合炉では、接合部が繰り返しの加熱に耐えるかが問題です。量研機構らが製作した試作受熱部の直線部は、20 MW/m²での当初の300回と追加の700回の試験を経て、冷却水の漏れや除熱性能の低下が確認されませんでした。')} <cite>${heatSource}</cite></p>
    <p>${t('チップでは、シリコンの裏側に細い流路を刻み、水を噴き付けて熱源のすぐ近くから熱を取り去りました。3,000 W/cm²のとき、ポンプ動力は面積あたり0.9 W/cm²でした。')} <cite>${chipSource}</cite></p>
    <p>${t('熱流束だけでは、材料が何度になるか、何年使えるかは決まりません。接合部の熱抵抗、冷却水の温度、加熱を繰り返した回数も必要です。')}</p>
    <h3>${t('521時間は寿命か')}</h3>
    <p>${t('NASAは金星の地表を模した460 ℃・93気圧の環境で、炭化ケイ素の発振回路を521時間動かしました。試験は日程の都合で終了しました。回路が少なくともその時間は動いたと分かりますが、故障までの時間は分かりません。')} <cite>${planetSource}</cite></p>
  </article>`
  const list=futureChapters.map(({id,name,topics},i)=>`<section class="chapter" id="${id}">
    <h2><span>${choose('第'+(i+1)+'章','Chapter '+(i+1))}</span>${t(name)}</h2>
    <ul>${topics.map(item=>`<li id="${item.id}" class="topic" data-issues="${item.tags.join(' ')}">
      <h3>${t(item.title)}</h3><small>${t('準備中')}</small>
      <p>${t(item.focus)}</p><div class="future-cite"><span>${item.tags.map(v=>t(subjects[v])).join(' · ')}</span>${reference(item.id,item.source)}</div>
    </li>`).join('')}</ul></section>`).join('')
  return `${prologue}
    <section class="future-topics" id="topics">
      <h2>${t('12の技術を材料の課題から探す')}</h2><p>${t('各テーマで、何を測ったか、どの条件で性能を保てたか、実機に移すには何を確かめる必要があるかを追います。資料名から原著論文や試験報告を開けます。')}</p>
      <div class="issue-filter" hidden>
        <div role="group" aria-label="${choose('材料の課題で絞り込む','Filter by challenge')}">${toggle('all',t('すべて'),true)}${Object.entries(subjects).map(([v,s])=>toggle(v,t(s),false)).join('')}</div>
        <output aria-live="polite"></output>
      </div>
      <div class="chapters">${list}</div>
    </section>
    <aside><h2>${t('データと出典について')}</h2><p>${t('図の2種類の試験は比較のために編集部が選びました。棒の長さは熱流束に比例します。加熱面積や継続時間はそろっていないため、機器全体の除熱能力や寿命の順位は示しません。')} ${t('表紙はトカマク型核融合炉の概念図です。')}</p>
    <p>${choose('関連特集','Related features')}　<a href="${href('materials')}">${t('金属資源の科学')}</a> · <a href="${href('nobel-materials')}">${t('物質の常識を変えた発見')}</a></p></aside>
    <script type="module" src="/future-ui.mjs"></script>`
}
