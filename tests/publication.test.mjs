import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const read=file=>readFileSync('dist/'+file,'utf8')
const catalog=JSON.parse(read('catalog.json'))
const overviews=JSON.parse(readFileSync('learn.json','utf8'))
const search=JSON.parse(read('search-content.json'))
const digest=JSON.parse(read('digest.json'))

test('日英の全記事一覧は第4回の独立記事と再編した過去の特集を併記する',()=>{
  const products=JSON.parse(readFileSync('preview-plan.json','utf8')).find(p=>p.id==='products')
  const published=[products.introArticle,...products.chapters.flatMap(ch=>ch.articles??[ch.article])]
  for(const prefix of ['','en/']){
    const hub=read(prefix+'index.html')
    const directory=hub.split('<section id="catalog">')[1].split('</section>')[0]
    assert.doesNotMatch(directory,/class="keywords"|\bdata-tag=|\?tag=/)
    const panels=[...directory.matchAll(/<details\b[^>]*>/g)]
    assert.ok(panels.length>0)
    for(const [panel] of panels)assert.match(panel,/\sopen\b/)
    const group=name=>directory.split('<details class="catalog-group '+name+'" open>')[1].split('</details>')[0]
    const current=group('products')
    for(const slug of published){
      const path=prefix+'products/'+slug.replace(/^products-/,'')+'/'
      assert.ok(current.includes('href="/'+path+'"'),path)
      assert.ok(read(path+'index.html').includes('<article>'),path)
    }
    const past=group('numbers')
    assert.doesNotMatch(past.split('</summary>')[0],/<small>/)
    assert.ok(past.includes('href="/'+prefix+'materials/ore-to-port/"'))
    assert.ok(past.includes('href="/'+prefix+'materials/light-loss/"'))
    assert.equal(past.match(/class="catalog-chapter"/g).length,JSON.parse(readFileSync('plan.json','utf8')).length)
  }
})

test('数式と添字に日本語を入れず、日英で記号と式の順序を統一する',()=>{
  const extract=(url)=>{
    const body=read(url+'index.html').split('<article>')[1].split('</article>')[0]
    const formulas=Array.from(body.matchAll(/<math\b[^>]*>.*?<\/math>|<span class="cu-eq">.*?<\/span>/gs),m=>m[0])
    assert.equal(formulas.length,(body.match(/class="numbered-eq"/g)||[]).length,url)
    // MathML is checked above. The surrounding figure may also contain an equation number and explanatory prose.
    const inFigures=Array.from(body.matchAll(/<(div|span) class="(?:energy-formula|formula)">(.*?)<\/\1>/gs),m=>m[2])
      .filter(content=>!content.includes('<math'))
    for(const formula of [...formulas,...inFigures]){
      assert.doesNotMatch(formula,/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u,url)
      assert.doesNotMatch(formula,/\\(?:text|mathrm|frac)\b/,url)
    }
    return formulas
  }
  for(const [path] of catalog){
    const ja=extract(path.slice(1))
    assert.deepEqual(extract('en'+path),ja,path)
  }
})

test('検索用の本文・新着・タグ目次は日英の全記事に対応する',()=>{
  const paths=new Set(catalog.map(([url])=>url))
  assert.equal(paths.size,catalog.length)
  assert.equal(search.length,paths.size*2)
  assert.equal(digest.length,30)
  for(const [i,{path,title,detail}] of digest.entries()){
    assert.deepEqual([path,title],catalog[i].slice(0,2))
    assert.match(detail,/^\d{4}年\d\d月\d\d日 ・ .+/)
  }
  for(const prefix of ['','en/']){
    const hub=read(prefix+'index.html')
    assert.equal(hub.match(/<li data-tags=/g).length,paths.size)
    assert.doesNotMatch(hub,/class="new-stories"|catalog-archive|copper-archive/)
    assert.ok(hub.indexOf('id="catalog"')<hub.indexOf('id="past-features"'))
    assert.equal((hub.match(/<details class="catalog-group [^"]+" open>/g)||[]).length,9+Number(catalog.some(([p])=>p.startsWith('/semiconductors/'))))
    assert.ok(hub.includes(prefix?'Feature 2 Discoveries That Changed How We See Matter':'特集 第2回 物質の常識を変えた発見'))
    assert.doesNotMatch(hub,/type="search"/)
    const lang=prefix?'en':'ja'
    const rows=search.filter(row=>row[1]===lang)
    for(const [path,ja,en] of catalog){
      const item=rows.find(([url])=>url===path)
      assert.equal(item[2],prefix?en:ja)
      assert.ok(item[3].length>150,path)
      assert.doesNotMatch(item[3],/undefined|<svg|<script|<a href=/)
      if(prefix)assert.doesNotMatch(item[3],/[ぁ-んァ-ヶ一-龥]/)
      assert.ok(hub.includes('href="/'+prefix+path.slice(1)+'"'))
    }
  }
})

test('表紙に回名と掲載日を示し、記事一覧は件数を付けず各回と過去の特集に移動できる',()=>{
  for(const prefix of ['','en/']){
    const hub=read(prefix+'index.html')
    const jump=hub.split('<nav class="catalog-jump"')[1].split('</nav>')[0]
    assert.deepEqual([...jump.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[
      ...(catalog.some(([p])=>p.startsWith('/semiconductors/'))?['#articles-9']:['/'+prefix+'semiconductors/']),'#articles-8','#articles-7','#articles-6','#past-features'
    ])
    const directory=hub.split('<section id="catalog">')[1].split('</main>')[0]
    assert.doesNotMatch(directory,/<small|\d+本/)
    const marks=[...hub.matchAll(/<div class="series-mark">(.*?)<\/div>/g)].map(m=>m[1])
    const paths=['metals','nobel','future','products','ai-discovery','industry','memory','cold-fusion','semiconductors']
    assert.equal(marks.length,paths.length)
    for(const [i,path] of paths.entries()){
      const mark=marks[paths.length-1-i],label=prefix?'Feature '+(i+1):'第'+(i+1)+'回'
      assert.ok(mark.startsWith('<strong>'+label+'</strong>'))
      assert.doesNotMatch(mark,/テーマ|topics|予告|Preview|公開/)
      const contentsMark=read(prefix+path+'/index.html').match(/<div class="series-mark">(.*?)<\/div>/)[1]
      assert.ok(contentsMark.startsWith('<strong>'+label+'</strong>'))
      const articles=catalog.filter(([url])=>url.startsWith('/'+path+'/'))
      if(!articles.length&&path==='semiconductors'){
        for(const m of [mark,contentsMark])assert.match(m,/datetime="2027-01-08">2027\.01\.08/)
        continue
      }
      if(!articles.length){
        assert.doesNotMatch(mark,/<time/)
        assert.doesNotMatch(contentsMark,/<time/)
        continue
      }
      const stamp=date=>(prefix?'Published':'掲載日')+' <time datetime="'+date.replaceAll('.','-')+'">'+date+'</time>'
      const weeklyDates=['2026.11.27','2026.12.04','2026.12.11','2026.12.18','2026.12.25','2027.01.01','2027.01.01']
      assert.ok(mark.includes(stamp(weeklyDates[i]??articles.map(([url])=>read(prefix+url.slice(1)+'index.html').match(/class="kicker"[^>]*>.*?<b>([^<]+)<\/b>/)[1]).sort()[0])))
      const earliest=articles.map(([url])=>read(prefix+url.slice(1)+'index.html').match(/class="kicker"[^>]*>.*?<b>([^<]+)<\/b>/)[1]).sort()[0]
      assert.ok(contentsMark.includes(stamp(earliest)))
    }
  }
})

test('日英の各記事は目次の先頭と同じ見出し、導入の一段落、冒頭案内の順に始まる',()=>{
  for(const [path,ja,en] of catalog)for(const prefix of ['','en/']){
    const url=prefix+path.slice(1)
    const page=read(url+'index.html')
    const lead=page.split('<article>')[1].split('<div class="learn">')[0]
    const opening=lead.slice(lead.indexOf('<div class="column'))
    const link=page.split('<details class="outline">')[1].match(/<a href="#([^"]+)">(.+?)<\/a>/)
    assert.ok(link,url)
    const [,id,label]=link
    assert.notEqual(label,prefix?en:ja,url)
    assert.equal(page.split(' id="'+id+'"').length,2,url)
    assert.ok(opening.includes('id="'+id+'"'),url)
    assert.equal(opening.match(/<h2\b/g)?.length,1,url)
    assert.equal(opening.match(/<h2[^>]*>(.*?)<\/h2>/)?.[1],label,url)
    assert.match(opening,/<\/h2>\s*<p>(?:(?!<\/p>)[\s\S])+<\/p>\s*$/,url)
  }
})

test('冒頭の3項目・タグ・図と式の通し番号・出典の順序と戻り先',()=>{
  for(const [path] of catalog)for(const prefix of ['','en/']){
    const page=read(prefix+path.slice(1)+'index.html')
    const body=page.split('<article>')[1].split('</article>')[0]
    const overview=body.split('<div class="learn">')[1].split('</ul>')[0]
    const anchors=[...overview.matchAll(/<li><a href="#([^"]+)"/g)]
    assert.equal(anchors.length,3,path)
    for(const [,anchor] of anchors)assert.ok(body.includes('id="'+anchor+'"'),path)
    assert.ok(body.match(/data-tag="/g).length>=2,path)
    assert.doesNotMatch(page,/type="search"/)
    const figures=[...body.matchAll(/<figure\b[^>]*>\s*<h[23][^>]*><span class="fig-no">([^<]*)<\/span>/g)]
    assert.equal(figures.length,body.match(/<figure\b/g).length,path)
    figures.forEach(([,label],i)=>assert.equal(label,prefix?'Fig. '+(i+1):'FIG. '+String(i+1).padStart(2,'0'),path))
    for(const [i,[,label]] of [...body.matchAll(/class="numbered-eq">.*?<small>([^<]+)<\/small>/gs)].entries())
      assert.equal(label,'('+(i+1)+')',path)
    const cited=new Set()
    for(const [,id,n,end] of body.matchAll(/id="(cite-\d+)"[^>]*>\[(\d+)(?:–(\d+))?\]/g)){
      for(let i=+n;i<=+(end||n);i++){
        if(cited.has(i))continue
        assert.equal(i,cited.size+1,path)
        const entry=body.split('<li id="ref-'+i+'">')[1].split('</li>')[0]
        assert.ok(entry.includes('href="#'+id+'"'),path)
        cited.add(i)
      }
    }
    assert.ok(cited.size,path)
  }
})

test('全記事の案内は節見出しとは別の3文で、第8・9回は各18字以下または26〜36字。日英のリンク先もそろう',()=>{
  assert.deepEqual(Object.keys(overviews).sort(),catalog.map(([url])=>url.slice(1,-1)).sort())
  for(const [url] of catalog){
    const key=url.slice(1,-1),rows=overviews[key]
    assert.equal(rows.length,3,key)
    assert.equal(new Set(rows.map(r=>r[0])).size,3,key)
    assert.equal(new Set(rows.map(r=>r[1])).size,3,key)
    for(const [prefix,col] of [['',1],['en/',2]]){
      const page=read(prefix+key+'/index.html')
      const learn=page.split('<div class="learn">')[1].split('</ul>')[0]
      for(const row of rows){
        const id=row[0],s=row[col],length=Array.from(s.replace(/\s/g,'')).length
        if(col===1){
          assert.ok(length>=1&&length<=36,key+' '+length+' '+s)
          if(key.startsWith('cold-fusion/')||key.startsWith('semiconductors/'))assert.ok(length<=18||length>=26,key+' '+length+' '+s)
          assert.match(s,/^[^。！？]+[。！？]$/,key)
        }else assert.doesNotMatch(s,/[ぁ-んァ-ヶ一-龥]/,key)
        assert.ok(learn.includes('href="#'+id+'">'+s+'</a>'),key+' '+s)
        assert.ok(page.includes('id="'+id+'"'),key+' '+id)
        assert.ok(!page.includes('<h2>'+s+'</h2>'),key+' '+s)
      }
    }
  }
})

test('目次の順序、パンくず、記事上部の回と章、前後の記事が日英の全ページで一致する',()=>{
  for(const prefix of ['','en/']){
    const hub=read(prefix+'index.html')
    const sections=[...hub.matchAll(/<details class="catalog-group ([^"]+)" open>(.*?)<\/details>/gs)]
    const paths=new Map(catalog.map(([path,ja,en])=>['/'+prefix+path.slice(1),prefix?en:ja]))
    const chapters=new Map()
    for(const [i,[,key,section]] of sections.entries()){
      const urls=[...section.matchAll(/<li data-tags="[^"]+"><a href="([^"]+)"/g)].map(m=>m[1])
      for(const [j,url] of urls.entries()){
        const page=read(url.slice(1)+'index.html')
        assert.doesNotMatch(page,/<a [^>]+>(?:第\d章 )?\d-\d(?:　| · )/,url)
        const path=page.match(/<nav class="breadcrumbs"[^>]*>(.*?)<\/nav>/s)[1]
        const parts=[...path.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)]
        assert.equal(parts.length,3,url)
        assert.equal(parts[0][1],'/'+prefix)
        assert.equal(parts[0][2],prefix?'All features':'特集一覧')
        const root=parts[1][1],anchor=parts[2][1].slice(root.length+1)
        if(!chapters.has(root))chapters.set(root,read(root.slice(1)+'index.html'))
        assert.ok(parts[2][1].startsWith(root+'#')&&chapters.get(root).includes('id="'+anchor+'"'),url)
        const heading=parts[2][2].match(/^(序章|第\d+章|Introduction|Chapter \d+)(?: |$)/)?.[1]
        assert.ok(heading,url)
        const number=sections.length-1-i
        const label=key==='numbers'?(prefix?'Past features':'過去の特集'):(prefix?'Feature '+number:'特集 第'+number+'回')
        assert.ok(page.includes('><span>'+label+(prefix?' · ':' ｜ ')+heading+'</span><b>'),url)
        const nav=page.match(/<nav class="trail"[^>]*>(.*?)<\/nav>/s)[1]
        assert.ok(nav.includes('>'+(prefix?'Series contents':'特集の目次')+'</a>'),url)
        for(const [rel,index,caption] of [['prev',j-1,prefix?'← Previous article':'← 前の記事'],['next',j+1,prefix?'Next article →':'次の記事 →']]){
          const dest=urls[index]
          if(!dest)assert.ok(!nav.includes('rel="'+rel+'"'),url)
          else assert.ok(nav.includes(`rel="${rel}" href="${dest}"><small>${caption}</small>${paths.get(dest)}</a>`),url)
        }
        assert.ok(paths.has(url),url)
      }
    }
  }
})
