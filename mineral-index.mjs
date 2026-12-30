// Titles without a verified article stay unlinked.
export function mineralContents(rows,t,choose,href){
  return `<a class="atlas-entry" id="prologue" href="${href('atlas')}">
    <div><small>${choose('序章','Introduction')}</small><h2>${t('元素資源の世界地図')}</h2>
    <p>${choose('鉱山の所在地と、金属を精製する場所はどれほど違うのか。','Where are metals mined and where are they refined?')}</p></div>
    <img src="/cover.svg" alt="" width="460" height="240">
    <strong>${choose('序章を読む','Read the introduction')} →</strong>
  </a>
  <div class="metal-chapters">${rows.map(({id,name,heading,topics,articles=[]},i)=>`<section id="${id}">
    <p><span>${choose('第'+(i+1)+'章','Chapter '+(i+1))}</span> ${t(name)}</p>
    <h2>${t(heading)}</h2>
    <ol>${topics.map((topic,j)=>`<li><span>${i+1}-${j+1}</span>${articles[j]?`<h3><a href="${href(articles[j])}">${t(topic)}</a></h3><span aria-hidden="true">→</span>`:`<h3>${t(topic)}</h3><small>${t('準備中')}</small>`}</li>`).join('')}</ol>
  </section>`).join('')}</div>`
}

export function atlasRail(rows,t,choose,href,id){
  const item=(route,title,number)=>{const text=`<small>${number}</small>${t(title)}`
    return route===id?`<strong aria-current="page">${text}</strong>`:`<a href="${href(route)}">${text}</a>`}
  return `<div class="atlas-rail">
    ${item('atlas','元素資源の世界地図',choose('序章','Introduction'))}
    ${rows.map(({id,name,heading,topics,articles=[]},i)=>`<a href="${href('materials')}#${id}">
      <small>${choose('第'+(i+1)+'章','Chapter '+(i+1))}　${t(name)}</small>${t(heading)}</a>${articles.map((slug,j)=>item(slug,topics[j],(i+1)+'-'+(j+1))).join('')}`).join('')}
    <p>${choose('章名を選ぶと、その章の記事一覧に戻ります。','Select a chapter to return to its articles.')}</p>
  </div>`
}
