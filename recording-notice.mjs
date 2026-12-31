// The live chapter keeps the same #recording anchor as its announcement.
const topics=[
  [
    "HDDは、なぜ書き込む瞬間だけ加熱するのか",
    "Why heat a hard drive platter only when writing?"
  ],
  [
    "磁気テープは、なぜ今も大容量化できるのか",
    "How does magnetic tape keep gaining capacity?"
  ],
  [
    "SSDの一つのセルで、どう16段階を見分けるのか",
    "How can an SSD distinguish 16 states in one cell?"
  ],
  [
    "光ディスクは、原子の並びをどう読み取るのか",
    "How does an optical disc reveal the arrangement of atoms?"
  ],
  [
    "相変化メモリは、なぜ書いた情報が変化するのか",
    "Why can a value stored in phase-change memory drift?"
  ]
]
export function recordingNotice(choose,href,full=false){
  const title=choose('記録デバイスと材料設計','Materials Design for Data Storage')
  const head=full?'h2':'strong'
  const copy=`<div class="recording-copy">
    <div class="recording-when"><span>${choose('特集 第6回 ｜ 第7章','Feature 6 · Chapter 7')}</span><time datetime="2027-01-08">${choose('2027年1月8日 公開予定','Coming 8 January 2027')}</time></div>
    <${head}>${title}</${head}>
    <span>${choose('電源を切ったあと、情報は物質のどこに残るのでしょうか。','Where does information stay when the power goes off?')}</span>
    ${full?'':'<b>'+choose('全5記事の題目を見る','See all five topics')+' →</b>'}
  </div>`
  if(!full)return `<a class="recording-cover" href="${href('industry')}#recording">${copy}</a>`
  return `<section id="recording" class="recording-plans" aria-label="${title}">
    <div class="recording-cover">${copy}</div>
    <ol>${topics.map(([ja,en])=>'<li><span>'+choose(ja.replace("、","、<wbr>"),en)+'</span></li>').join('')}</ol>
    <small><a href="https://commons.wikimedia.org/wiki/File:Harddrive_platters.jpg">${choose('写真　HDDの内部','Photo · Inside a hard drive')}</a> · Vidar Løkken · Public domain</small>
  </section>`
}
