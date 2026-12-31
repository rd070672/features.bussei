import {cuFigures,copperControls,copperChart} from './copper.mjs'

export function copperFigure(id,a,t){
  const anchor='figure'
  return `<figure class="cu-figure" data-cu="${id}" id="${anchor}" aria-labelledby="${anchor}-title">
    <h2 id="${anchor}-title">${a.figure}</h2>
    <p class="guide">${a.guide}</p>
    <div class="controls" data-params hidden>${copperControls(id,t)}</div>
    <noscript>${t('初期条件での結果を表示しています。','Results shown for the default settings.')}</noscript>
    <div class="cu-result">${copperChart(id,cuFigures[id],t)}</div>
    <div class="copy-figure" hidden><button type="button">${t('今の条件で図のリンクをコピー','Copy link with these settings')}</button><span role="status"></span></div>
    <figcaption>${a.caption}<div class="refs">${a.credit}</div></figcaption>
  </figure>`
}

export function copperRail(rows,id,t,choose,href){
  return `<div class="cu-rail">${rows.map((r,i)=>{
    const label=`<small>${choose('旧版','Archive')}　${t(r.name)}</small>${t(r.title)}`
    return r.slug===id?`<strong aria-current="page">${label}</strong>`:`<a href="${href(r.slug)}">${label}</a>`
  }).join('')}<a href="${href('materials')}#copper-archive">${choose('銅の計算例（旧版）','Copper calculations (archive)')} →</a></div>`
}
