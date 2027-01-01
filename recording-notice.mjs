// Only a preview is public. Do not list these topics as published articles.
export const memoryPreview={
  id:'memory',
  title:'記録デバイスと材料設計',
  description:'スマホからAIサーバーまで、情報を記憶する材料とその仕組みをたどります。'
}

const topics=[
  [
    "DRAMは、なぜ何度も電荷を補うのか",
    "Why does DRAM need to restore charge so often?"
  ],
  [
    "SSDの一つのセルで、どう16段階を見分けるのか",
    "How can an SSD distinguish 16 states in one cell?"
  ],
  [
    "HfO₂の薄膜は、どんな条件で強誘電体になるのか",
    "When does a thin HfO₂ film become ferroelectric?"
  ],
  [
    "MRAMは、磁石の向きをどう読み取るのか",
    "How does MRAM read the direction of a magnet?"
  ],
  [
    "HDDは、なぜ書き込む瞬間だけ加熱するのか",
    "Why heat a hard drive platter only when writing?"
  ],
  [
    "磁気テープは、なぜ今も大容量化できるのか",
    "How does magnetic tape keep gaining capacity?"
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
  const title=choose(memoryPreview.title,'Materials Design for Data Storage')
  const head=full?'h1':'strong'
  const copy=`<div class="recording-copy">
    <div class="recording-when" data-number="7"><span>${choose('特集 第7回','Feature 7')}</span><span>${choose('公開日未定','Release date to be announced')}</span></div>
    <${head}>${title}</${head}>
    <span>${choose(memoryPreview.description,'From smartphones to AI servers, explore the materials that store information and how they work.')}</span>
    ${full?'':'<b>'+choose('取り上げるテーマを見る','Explore the topics')+' →</b>'}
  </div>`
  if(!full)return `<a class="recording-cover" href="${href(memoryPreview.id)}">${copy}</a>`
  return `<main class="bussei-frame features collection memory">
    <nav class="collection-nav"><a href="${href('industry')}">← ${choose('第6回　日本の産業を支える材料技術','Feature 6 · Materials Behind Japanese Industry')}</a><a href="${href('')}">${choose('特集一覧','All features')}</a></nav>
    <section class="recording-plans" aria-label="${title}">
      <div class="recording-cover">${copy}</div>
      <h2>${choose('写真を撮ると、<wbr>データはどこへ行く？','Where does a photo go when you take it?')}</h2>
      <p>${choose('スマホは撮影した画像を処理するときにDRAMを使い、写真を保存するときにフラッシュメモリを使います。なぜ同じ写真に何種類ものメモリが必要なのでしょうか。','Your phone uses working memory while processing an image and flash memory to save it. Why does one photo need several kinds of memory?')}</p>
      <p>${choose('用途と材料の一覧から出発し、電荷、分極、磁化、原子の並びがどう記録に使われるかを、データと図解で読み解きます。','We start with a guide to devices, applications and materials, then use data and diagrams to explore how charge, polarization, magnetization and atomic order store information.')}</p>
      <h2>${choose('取り上げるテーマの一部','Selected topics')}</h2>
      <ol>${topics.map(([ja,en])=>'<li><span>'+choose(ja.replace(/(、|どんな条件で|なぜ書き込む|どう16段階を)/g,'$1<wbr>'),en)+'</span></li>').join('')}</ol>
      <small><a href="https://commons.wikimedia.org/wiki/File:Harddrive_platters.jpg">${choose('写真　HDDの内部','Photo · Inside a hard drive')}</a> · Vidar Løkken · Public domain</small>
    </section>
  </main>`
}
