import {indicatorText,cuFigures,copperControls,copperChart} from './copper.mjs'

export function copperFigure(id,a,t){
  const extra=id==='atlas',anchor=extra?'balance':'figure'
  return `<figure class="cu-figure" data-cu="${id}" id="${anchor}" aria-labelledby="${anchor}-title">
    <h2 id="${anchor}-title">${extra?a.balance:a.figure}</h2>
    <p class="guide">${extra?a.demo:a.guide}</p>
    <div class="controls" data-params hidden>${copperControls(id,t)}</div>
    <noscript>${t('初期条件での結果を表示しています。','Results shown for the default settings.')}</noscript>
    <div class="cu-result">${copperChart(id,cuFigures[id],t)}</div>
    <div class="copy-figure" hidden><button type="button">${t('今の条件で図のリンクをコピー','Copy link with these settings')}</button><span role="status"></span></div>
    <figcaption>${extra?a.basis:a.caption}<div class="refs">${extra?a.basisRefs:a.credit}</div></figcaption>
  </figure>`
}

export function copperContents(rows,t,choose,href){
  const stats=indicatorText(1,.5)
  const units=['kg',choose('米ドル','USD'),'kg CO₂e','MJ']
  const labels=[choose('必要な鉱石量','Ore feed'),choose('地金の価格','Metal price'),choose('気候変動への影響','Climate impact'),choose('化石資源の利用量','Fossil resources')]
  const method=[choose('回収率90%の試算','Assumed 90% recovery'),choose('2025年の国際価格','2025 benchmark'),choose('電気銅の工場出荷まで','Cathode, cradle to gate'),choose('一次エネルギー生産用','For primary energy production')]
  const chapter=i=>choose('第'+(i+1)+'章','Chapter '+(i+1))
  return `<section class="cu-overview" data-cu="overview">
    <div class="cu-heading">
      <h2>${choose('銅<span class="cu-selected">1 kg</span>を四つの視点から','Four views of <span class="cu-selected">1 kg</span> of copper')}</h2>
      <div class="cu-params" data-params hidden>
      <label>${choose('銅の量','Copper')} <select name="mass"><option value="1">1 kg</option><option value="10">10 kg</option><option value="1000">1 t</option></select></label>
      <label>${choose('銅品位','Ore grade')} <input name="grade" id="grade" type="range" min="0.2" max="1.0" step="0.05" value="0.5" data-unit="%"></label>
      <output for="grade">0.50 %</output>
      </div>
    </div>
    <div class="cu-tiles" aria-live="polite">${rows.map(({slug,name},i)=>`<a href="${href(slug)}"><b>${chapter(i)}　${t(name)}</b>
      <span>${labels[i]}</span><strong><span class="cu-value">${stats[i]}</span> <small>${units[i]}</small></strong>
      <span>${method[i]}</span><b>${choose('記事を読む','Read article')} →</b></a>`).join('')}</div>
    <p>${choose('鉱石量は精鉱中に回収する銅を基準に計算。品位を変えると鉱石量だけが変わります。価格は2025年の年平均、環境とエネルギーは再生原料を含む2023年の操業データに基づく電気銅の評価です。','Ore feed uses copper recovered in concentrate. Grade changes only this figure. Price is the 2025 annual mean. Both life cycle indicators refer to cathode using 2023 operating data including secondary materials.')}</p>
    <p>${choose('計算と出典','Methods and sources')}　${rows.map(({slug,name})=>`<a href="${href(slug)}#sources">${t(name)} ↗</a>`).join('　')}</p>
  </section>
  <div class="cu-chapters">${rows.map(({id,slug,name,title,question,next},i)=>`<section id="${id}">
    <h2><small>${chapter(i)}</small> ${t(name)}</h2>
    <p>${t(question)}</p>
    <a href="${href(slug)}">${i+1}-1　${t(title)} →</a>
    <p><small>${choose('続くテーマ','Coming next')}</small>　${next.map(t).join(choose(' ／ ',' · '))}</p>
  </section>`).join('')}</div>`
}

export function copperRail(rows,id,t,choose,href){
  return `<div class="cu-rail">${rows.map((r,i)=>{
    const label=`<small>${choose('第'+(i+1)+'章','Chapter '+(i+1))}　${t(r.name)}</small>${t(r.title)}`
    return r.slug===id?`<strong aria-current="page">${label}</strong>`:`<a href="${href(r.slug)}">${label}</a>`
  }).join('')}<a href="${href('materials')}#library">${choose('材料データ記事一覧','Materials archive')} →</a></div>`
}
