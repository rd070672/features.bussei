import {futureIntro,futureTitle} from './routes.mjs'
import {readFileSync} from 'node:fs'
export const futureChapters=JSON.parse(readFileSync(new URL('./future-plan.json',import.meta.url),'utf8'))
export const future={id:'future',title:'未来の技術を阻む材料の壁',art:'west-cover.jpg',description:'核融合炉から量子コンピュータ、金星探査機まで。実験で確かめた性能と、実機で求められる条件を比べます。'}
const subjects={heat:'熱',interface:'界面',wear:'劣化',loss:'損失'}
const topics=futureChapters.flatMap(c=>c.topics)
const reference=(id,label)=>`<a href="${topics.find(item=>item.id===id).url}">${label} ↗</a>`
export const westCredit=L=>`<a href="https://commons.wikimedia.org/wiki/File:Int%C3%A9rieur_Tokamak_WEST.jpg">${L('表紙写真　核融合実験装置WESTの内部（2018年）','Cover photograph of the WEST tokamak interior (2018)')}</a> · Christophe Roux / IRFM · Wikimedia Commons · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> ${L('（表示時にトリミング・色調調整）','(cropped and toned for display)')}`
export function futureContents(t,choose,href){
  const toggle=(value,label,active)=>`<button type="button" value="${value}" aria-pressed="${active}">${label}</button>`
  const prologue=`<a id="overview" class="prize-intro" href="${href(futureIntro)}"><small>${choose("序章","Introduction")}</small><strong>${t(futureTitle)} →</strong><span>${choose("熱、圧力、時間。実験の数字から12の技術を見渡します。","Explore twelve technologies through heat, pressure and time.")}</span></a>`
  const list=futureChapters.map(({id,name,topics},i)=>`<section class="chapter" id="${id}">
    <h2><span>${choose('第'+(i+1)+'章','Chapter '+(i+1))}</span>${t(name)}</h2>
    <ul>${topics.map(item=>`<li id="${item.id}" class="topic" data-issues="${item.tags.join(' ')}">
      ${item.article?`<h3><a href="${href(item.article)}">${t(item.title)} →</a></h3><strong>${t('公開中')}</strong>`:`<h3>${t(item.title)}</h3><small>${t('準備中')}</small>`}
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
    <aside><h2>${t('データと出典について')}</h2><p id="photo">${westCredit(choose)}</p>
    <p>${choose('関連特集','Related features')}　<a href="${href('materials')}">${t('金属資源の科学')}</a> · <a href="${href('nobel-materials')}">${t('物質の常識を変えた発見')}</a></p></aside>
    <script type="module" src="/future-ui.mjs"></script>`
}
