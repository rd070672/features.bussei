import {reading} from './chapter-models.mjs'
import {diagram} from './chapter-diagrams.mjs'

const i=s=>'<mi>'+s+'</mi>',n=v=>'<mn>'+v+'</mn>',o=s=>'<mo>'+s+'</mo>'
const row=s=>'<mrow>'+s+'</mrow>',br=s=>o('(')+s+o(')')
const frac=(a,b)=>'<mfrac>'+row(a)+row(b)+'</mfrac>'
const sub=(x,y)=>'<msub>'+i(x)+(isNaN(y)?i(y):n(y))+'</msub>'
const pow=(x,y)=>'<msup>'+row(x)+row(y)+'</msup>',sq=x=>pow(x,n(2))
const exp=x=>pow('<mi mathvariant="normal">e</mi>',x)
const eq=o('='),minus=o('−'),plus=o('+'),one=n(1),two=n(2)
const alpha=j=>'<msubsup>'+i('α')+n(j)+two+'</msubsup>'
const Eg=sub('E','g'),T=i('T'),ell=i('ℓ'),s=i('s'),p=i('p'),sigma=i('σ'),eps=i('ε')
const total=x=>i('E')+'<mo lspace="0" rspace="0" stretchy="false">(</mo>'+i('N')+x+'<mo lspace="0" rspace="0" stretchy="false">)</mo>'
const weighted=x=>sub('n',x)+sub('y',x)
const comp=x=>o('∮')+sub('H',x)+i('d')+sub('B',x)
const P=i('P')+eq+frac(i('f'),i('ρ')),abs=x=>o('|')+x+o('|')
const formulas={
 phonon:i('h')+i('ν')+o('≈')+Eg+o('±')+i('ℏ')+i('Ω'),
 varshni:Eg+br(T)+eq+sub('E',0)+minus+frac(i('a')+sq(T),T+plus+i('b')),
 fund:Eg+eq+total(plus+one)+plus+total(minus+one)+minus+two+total(''),
 pool:'<mover><mi>y</mi><mo>^</mo></mover>'+eq+frac(weighted('e')+plus+weighted('c'),sub('n','e')+plus+sub('n','c')),
 diffuse:i('J')+eq+minus+i('D')+frac(i('Δ')+i('c'),ell),
 layer:sq(ell)+minus+'<msubsup>'+ell+n(0)+two+'</msubsup>'+eq+i('K')+i('t'),
 observe:i('q')+eq+frac(i('a')+p,i('a')+p+plus+i('b')+br(one+minus+p)),
 box:i('Δ')+i('E')+eq+frac(sq(i('π'))+sq(i('ℏ')),two+pow(i('m'),o('∗'))+sq(i('L'))),
 bound:frac(abs(i('y')+minus+i('u'))+plus+abs(i('y')+minus+i('v')),two)+o('≥')+frac(abs(i('u')+minus+i('v')),two),
 kin:i('P')+eq+one+minus+pow(br(one+minus+p),i('n')+minus+one),
 hole:i('λ')+eq+frac(i('d')+minus+sub('d',0),sub('d',0))+o('×')+n(100),
 load:i('F')+eq+sigma+sub('A',0)+exp(minus+eps),
 neck:frac(i('d')+sigma,i('d')+eps)+eq+sigma,
 km:i('f')+eq+one+minus+exp(minus+i('k')+br(sub('M','s')+minus+T)),
 cubic:i('E')+eq+sub('K',1)+br(alpha(1)+alpha(2)+plus+alpha(2)+alpha(3)+plus+alpha(3)+alpha(1)),
 loss:P+o('∮')+'<mi mathvariant="bold">H</mi>'+o('·')+i('d')+'<mi mathvariant="bold">B</mi>',
 vector:P+br(comp('x')+plus+comp('y')),
 size:s+eq+'<msqrt>'+i('A')+'</msqrt>',
 limit:sub('σ','w')+eq+frac(n('1.56')+br(sub('H','V')+plus+n(120)),pow(s,one+o('/')+n(6))),
 zero:i('P')+br(i('N')+eq+n(0))+eq+exp(minus+i('λ')+i('V'))
}

export function chapterMath(id){
 if(!formulas[id])throw Error('Unknown equation '+id)
 return '<math display="block">'+formulas[id]+'</math>'
}

const labels={
 pool:[['予測値|Prediction','0.70','1.20 eV'],['実験値からの低下|Drop from experiment','0','0.50 eV']],
 notes:[['記録上の合格率|Pass rate on record','0','100%'],['全実験での合格率|Pass rate across all runs','0','100%']],
 draw:[['学習用に仲間がいる|At least one in training','0','100%'],['仲間が一つもいない|None in training','0','100%']],
 hole:[['必要な穴広げ率|Expansion needed','0','60%'],['TRIP · 11.9 mm − d'],['Q&P · 14 mm − d']],
 angle:[['E / K₁','0','0.25'],['近い容易軸までの角度|Nearest easy axis','0','45°']],
 volume:[['ゼロ個の確率|Probability of zero','0','100%'],['密度の95％信頼上限|Upper 95% bound on density','0','0.30 mm⁻³']]
}

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function trial(id,[label,min,max,step,val],local){
 const name='vary-'+id,[values,bars]=reading(id,val)
 const out=v=>'<output for="'+name+'">'+v+'</output>'
 const tick=(l,h)=>'<div class="tick"><span>'+l+'</span><span>'+h+'</span></div>'
 return '<div class="trial"><label for="'+name+'">'+local(label)+out(values[0])+'</label>'+
  '<input data-model="'+id+'" type="range" id="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'">'+tick(min,max)+
  '<div class="result" aria-live="polite">'+labels[id].map(([key,l,h],j)=>
   '<div><span>'+local(key)+'</span>'+out(values[j+1])+(h?'<div class="stripbar" aria-hidden="true"><b data-track style="width:'+bars[j]+'%"></b></div>'+tick(l,h):'')+'</div>'
  ).join('')+'</div></div>'
}

export function chapterChart(id,data,c,refs){
 const {kind,args,title,caption,refs:keys}=data.figures[id]
 const local=x=>esc(x.includes('|')?c(...x.split('|')):x)
 let graphic
 if(kind==='trial')graphic=trial(id,args,local)
 else if(kind==='diagram')graphic=diagram(id,c,esc(c(...title)))
 else if(kind==='bars'){
  const [max,unit,rows]=args
  graphic=rows.map(([label,value])=>'<div class="brow"><div>'+local(label)+'</div><strong>'+value+unit+'</strong><div class="stripbar"><b style="width:'+100*value/max+'%"></b></div></div>').join('')
 }else if(kind==='table'){
  const [headers,rows]=args
  graphic='<table class="paper-table" aria-labelledby="title-'+id+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+local(h)+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(([name,...cells])=>'<tr><th scope="row">'+local(name)+'</th>'+cells.map(v=>'<td>'+local(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 }else if(kind==='steps'){
  graphic='<ol class="paper-flow">'+args[0].map(([label,value])=>'<li><b>'+local(label)+'</b>'+local(value)+'</li>').join('')+'</ol>'
 }else throw Error('Unknown chart '+id)
 return '<figure id="fig-'+id+'"><h3 id="title-'+id+'">'+esc(c(...title))+'</h3>'+graphic+'<figcaption>'+esc(c(...caption))+refs(keys,'span')+'</figcaption></figure>'
}
