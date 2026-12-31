// Both languages use the same formula. Variables and units are introduced in the prose.
// Native MathML keeps indices, limits and fractions attached at every screen width.
import {fraction} from './chapter-figures.mjs'
const mi=x=>'<mi>'+x+'</mi>'
const upright=x=>'<mi mathvariant="normal">'+x+'</mi>'
const op=x=>'<mo>'+x+'</mo>'
const num=x=>'<mn>'+x+'</mn>'
const row=x=>'<mrow>'+x+'</mrow>'
const par=x=>op('(')+x+op(')')
const sub=(x,i)=>'<msub>'+mi(x)+(/^\d+$/.test(i)?num(i):upright(i))+'</msub>'
const pow=(x,n)=>'<msup>'+row(x)+num(n)+'</msup>'
const root=x=>'<msqrt>'+x+'</msqrt>'
const sign=op('='),approx=op('≈'),minus=op('−'),mul=op('×')
const trig=(fn,x)=>upright(fn)+mi(x)
const integral=(end,expr)=>'<msubsup><mo>∫</mo><mn>0</mn>'+mi(end)+'</msubsup>'+expr
const sum=i=>'<munder><mo>∑</mo>'+mi(i)+'</munder>'
const v=(...xs)=>xs.map(mi).join('')
const d=x=>upright('d')+mi(x)
const change=x=>upright('Δ')+mi(x)
const frac=fraction
const one=num(1),two=num(2),pi=mi('π')
const cosAt=i=>upright('cos')+sub('θ',i)
const force=approx+v('k','γ','w')+par(cosAt('r')+minus+cosAt('f'))
const equations={
  diffusionTime:mi('t')+approx+frac(pow(mi('L'),2),mi('α')),
  work:mi('W')+sign+integral('x',mi('F')+par(mi('u'))+d('u')),
  strip:sub('B',1)+sign+frac(v('E','b')+pow(mi('h'),3),num(12)),
  bond:frac(sub('B','b'),sub('B','s'))+sign+frac(pow(two,3),two)+sign+num(4),

  compression:[mi('σ')+sign+frac(mi('F'),sub('A',0)),mi('ε')+sign+frac(mi('x'),sub('h',0))],
  foamWork:[mi('W')+sign+integral('x',mi('F')+par(mi('u'))+d('u')),mi('W')+sign+sub('A',0)+sub('h',0)+integral('ε',mi('σ')+par(mi('e'))+d('e'))],
  rebound:[mi('η')+sign+frac(sub('W','out'),sub('W','in')),change('W')+sign+sub('W','in')+minus+sub('W','out')],
  stiffness:mi('k')+sign+frac(sub('F',2)+minus+sub('F',1),sub('x',2)+minus+sub('x',1)),
  impulse:integral('T',par(mi('R')+minus+v('m','g'))+d('t'))+sign+mi('m')+change('v'),

  tension:[two+v('N','ℓ')+sign+two+v('p','r','ℓ'),mi('N')+sign+v('p','r')],
  cord:[v('E','A')+sign+frac(mi('E')+pi+pow(mi('d'),2),num(4)),v('E','I')+sign+frac(mi('E')+pi+pow(mi('d'),4),num(64))],
  bias:sub('ε','f')+approx+sub('ε','c')+pow(upright('cos'),2)+mi('θ')+op('+')+sub('ε','w')+pow(upright('sin'),2)+mi('θ'),
  footprint:[mi('F')+sign+op('∫')+mi('q')+d('A'),mi('A')+approx+frac(mi('F'),mi('p'))],
  rolling:mi('P')+sign+sub('C','rr')+v('F','v'),

  bend:sub('ε','s')+approx+frac(mi('t'),two+mi('R')),
  cantilever:[mi('I')+sign+frac(mi('b')+pow(mi('t'),3),num(12)),mi('F')+sign+frac(num(3)+v('E','I','δ'),pow(mi('L'),3))],
  limit:[sub('ε','e')+approx+frac(sub('σ','e'),mi('E')),sub('ε','r')+sign+frac(num(3)+v('t','δ'),two+pow(mi('L'),2))],
  transform:change('g')+approx+upright('Δ')+sub('g',0)+par(mi('T'))+minus+mi('σ')+sub('ε','tr'),

  young:mi('γ')+cosAt(0)+sign+sub('γ','SV')+minus+sub('γ','SL'),
  cassie:trig('cos','θ')+sign+mi('f')+cosAt(0)+minus+par(one+minus+mi('f')),
  downhill:sub('F','g')+sign+v('ρ','V','g')+trig('sin','α'),
  retention:sub('F','r')+force,
  tilt:trig('sin','α')+par(mi('V'))+approx+upright('sin')+num(6)+op('°')+mul+'<msup>'+row(par(frac(num(10),mi('V'))))+frac(two,num(3))+'</msup>',
  weber:upright('We')+sign+frac(mi('ρ')+pow(mi('U'),2)+mi('D'),mi('γ')),

  volume:mi('V')+par(mi('T'))+sign+integral('T',mi('q')+par(mi('t'))+d('t')),
  laplace:change('p')+sign+frac(two+mi('γ')+trig('cos','θ'),mi('r')),
  rise:sub('h','eq')+sign+frac(two+mi('γ')+trig('cos','θ'),v('ρ','g','r')),
  capillaryRate:frac(d('L'),d('t'))+sign+frac(pow(mi('r'),2)+change('p'),num(8)+v('η','L')),
  washburn:pow(mi('L'),2)+sign+frac(v('r','γ')+trig('cos','θ'),two+mi('η'))+mi('t'),

  fresnel:mi('R')+sign+pow(par(frac(sub('n',1)+minus+sub('n',2),sub('n',1)+op('+')+sub('n',2))),2),
  adhesion:mi('W')+sign+mi('γ')+par(one+op('+')+trig('cos','θ')),
  fibreArea:frac(mi('A'),mi('V'))+sign+frac(num(4),mi('d')),
  lightness:change('L')+sign+sub('L',0)+minus+mi('L'),
  balance:sub('m','u')+sign+sub('m',0)+minus+sub('m','s')+minus+sub('m','c'),

  flexure:mi('σ')+sign+frac(num(3)+v('F','L'),two+mi('b')+pow(mi('h'),2)),
  intensity:sub('K','I')+sign+v('Y','σ')+root(pi+mi('a')),
  residual:sub('σ','r')+sign+frac(mi('E')+par(mi('ε')+minus+sub('ε',0)),one+minus+mi('ν')),
  coreStress:mi('T')+sign+frac(two+v('C','d'),mi('h')+minus+two+mi('d')),
  fick:frac(op('∂')+mi('c'),op('∂')+mi('t'))+sign+mi('D')+frac(pow(op('∂'),2)+mi('c'),op('∂')+pow(mi('z'),2)),

  charge:mi('Q')+sign+v('C','V'),
  signal:change('Q')+sign+par(sub('C',0)+minus+sub('C',1))+mi('V'),
  response:mi('S')+sign+num(100)+frac(sub('C',0)+minus+sub('C',1),sub('C',0)),
  centroid:'<mover accent="true"><mi>x</mi><mo>^</mo></mover>'+sign+frac(sum('i')+sub('x','i')+sub('w','i'),sum('i')+sub('w','i')),
  sheet:[mi('σ')+sign+v('n','e','μ'),sub('R','□')+sign+frac(one,v('σ','t'))],
  noise:upright('SNR')+sign+num(20)+'<msub><mi mathvariant="normal">log</mi><mn>10</mn></msub>'+par(frac(mi('A'),mi('N'))),

  velocity:sub('v','i')+sign+frac(op('∂')+mi('ω'),op('∂')+sub('q','i')),
  phonons:sub('κ','i')+approx+sum('λ')+sub('C','λ')+'<msubsup><mi>v</mi><mrow><mi>λ</mi><mo>,</mo><mi>i</mi></mrow><mn>2</mn></msubsup>'+sub('τ','λ'),
  resistance:mi('R')+sign+frac(change('T'),mi('P'))+sign+frac(mi('L'),v('κ','A')),
  directions:[sub('R','∥')+sign+frac(mi('L'),sub('κ','∥')+v('w','t')),sub('R','⊥')+sign+frac(mi('t'),sub('κ','⊥')+mi('A'))],
  diffusivity:mi('α')+sign+frac(mi('κ'),mi('ρ')+sub('c','p')),
  spread:mi('ℓ')+sign+root(two+v('α','t'))
}

export function productEquation(key){
 const expression=equations[key]
 if(!expression)throw Error('Unknown product equation '+key)
 const content=Array.isArray(expression)
  ? '<mtable rowspacing="0.45em">'+expression.map(line=>'<mtr><mtd>'+line+'</mtd></mtr>').join('')+'</mtable>'
  : expression
 return '<math display="block">'+content+'</math>'
}
