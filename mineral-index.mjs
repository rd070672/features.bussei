// Only the prologue has a published route. The chapter list contains titles only.
export function mineralContents(rows,t,choose,href){
  return `<a class="atlas-entry" id="prologue" href="${href('atlas')}">
    <div><small>${choose('序章','Introduction')}</small><h2>${t('元素資源の世界地図')}</h2>
    <p>${choose('鉱山の所在地と、金属を精製する場所はどれほど違うのか。','Where are metals mined and where are they refined?')}</p></div>
    <img src="/cover.svg" alt="" width="460" height="240">
    <strong>${choose('序章を読む','Read the introduction')} →</strong>
  </a>
  <div class="metal-chapters">${rows.map(({id,name,heading,topics},i)=>`<section id="${id}">
    <p><span>${choose('第'+(i+1)+'章','Chapter '+(i+1))}</span> ${t(name)}</p>
    <h2>${t(heading)}</h2>
    <ol>${topics.map((topic,j)=>`<li><span>${i+1}-${j+1}</span><h3>${t(topic)}</h3><small>${t('準備中')}</small></li>`).join('')}</ol>
  </section>`).join('')}</div>`
}

export function atlasRail(rows,t,choose,href){
  return `<div class="atlas-rail">
    <strong aria-current="page"><small>${choose('序章','Introduction')}</small>${t('元素資源の世界地図')}</strong>
    ${rows.map(({id,name,heading},i)=>`<a href="${href('materials')}#${id}">
      <small>${choose('第'+(i+1)+'章','Chapter '+(i+1))}　${t(name)}</small>${t(heading)}</a>`).join('')}
    <p>${choose('各章のリンクから掲載予定の記事を確認できます。','Chapter links show the planned articles.')}</p>
  </div>`
}
