import titles from './title-breaks.json' with {type:'json'}

// Match the complete title so a shared word never inserts breaks in another article.
const breaks=new Map(titles.map(line=>[line.replaceAll('|',''),line.replaceAll('|','<wbr>')]))
export function articleTitle(title){
  return (breaks.get(title)??title).replace(/(\d) (V|nm)\b/g,'$1&nbsp;$2')
}

// Templates supply localized inline HTML, including links and scientific notation.
// publication.mjs fills the kicker and references.mjs fills the bibliography.
export function coverCopy({number,date,title,summary}){
  const stamp=date?'<b>'+date.replaceAll('-','.')+'</b>':''
  return `<div class="copy"><div class="kicker" data-number="${number}">${stamp}</div><h1>${articleTitle(title)}</h1><p>${summary}</p></div>`
}

export function sourceCheck(date,subject='図表'){
  return `資料は${date}に確認。${subject}は独自に作成し、計算条件と手順を明記。`
}

export function sourceSection(heading,{notes=[],details=[]}={}){
  const paragraphs=notes.map(note=>'<p>'+note+'</p>').join('')
  const links=details.map(detail=>'<div class="refs">'+detail+'</div>').join('')
  return `<h2 id="sources">${heading}</h2><!--bibliography-->${paragraphs}${links}`
}
