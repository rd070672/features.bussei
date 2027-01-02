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
const vec=x=>'<mi mathvariant="bold">'+x+'</mi>',sqrt=x=>'<msqrt>'+x+'</msqrt>'
const z=i('z'),d=i('d'),g=i('g'),x=i('x'),q=i('q'),a=i('a'),b=i('b')
const Nbar='<mover><mi>N</mi><mo>¯</mo></mover>'
const sum=(key,term)=>'<munder>'+o('∑')+i(key)+'</munder>'+term
const cube=v=>pow(v,n(3)),dg=i('Δ')+i('G')
const mass=k=>['S','Z','M','V'].map(t=>sub(t,k)).join('')
const stressWeight=sub('M','i')+sub('h','i')
const formulas={
 chipCell:i('A')+eq+br(i('m')+i('P'))+br(i('h')+i('p')),
 chipHeight:frac(sub('A',2),sub('A',1))+eq+frac(sub('m',2),sub('m',1))+o('×')+frac(n(6),n('7.5')),
 chipTiming:T+o('≥')+sub('t',1)+plus+sub('t',2)+plus+sub('t',3),
 chipDelay:i('t')+o('≈')+frac(i('C')+o('Δ')+i('V'),i('I')),
 chipPower:i('P')+eq+i('α')+i('C')+sq(i('V'))+i('f'),
 chipCost:i('c')+eq+frac(i('F'),i('N'))+plus+frac(i('b'),i('Y')),
 chipYield:i('Y')+eq+exp(minus+i('λ')+i('N')),
 chipDouble:i('N')+br(i('t'))+eq+sub('N',0)+o('×')+pow(two,frac(i('t'),i('τ'))),
 chipSigma:i('σ')+eq+i('q')+br(i('n')+sub('μ','n')+plus+i('p')+sub('μ','p')),
 chipIntrinsic:sub('n','i')+eq+sqrt(sub('N','c')+sub('N','v'))+exp(minus+frac(Eg,two+i('k')+T)),
 chipMorin:i('n')+i('p')+eq+n('3.10')+o('×')+pow(n(10),n(32))+pow(T,n(3))+exp(minus+frac(n('0.785'),i('k')+T)),
 chipGeO:'<mi mathvariant="normal">Ge</mi>'+plus+'<msub><mi mathvariant="normal">GeO</mi><mn>2</mn></msub>'+o('→')+two+'<mi mathvariant="normal">GeO</mi>'+br(i('g')),
 chipSheet:i('q')+i('n')+o('≈')+i('C')+br(i('V')+minus+sub('V','t')),
 chipCurrent:i('I')+o('≈')+i('μ')+i('C')+frac(i('W'),i('L'))+br(i('V')+minus+sub('V','t'))+i('U'),
 chipHeater:i('E')+eq+i('V')+i('I')+i('t'),
 chipSpread:i('R')+eq+frac(i('ρ'),two+i('d')),
 chipProbe:frac(two+i('π')+i('r')+i('V'),i('I'))+eq+i('ρ'),
 chipGain:i('G')+eq+n(10)+sub('log','10')+br(frac(sub('P',2),sub('P',1))),
 plantLatent:i('P')+eq+'<mover>'+i('m')+o('˙')+'</mover>'+i('x')+i('L'),

 lifeDensity:i('C')+eq+n('0.2')+exp(minus+frac(i('t'),n(90)))+plus+exp(minus+frac(i('t'),n(2500))),lifePower:i('P')+eq+br(n('0.93')+minus+n('0.46')+exp(minus+frac(i('t'),n(5))))+sq(i('C')),

 metPower:i('P')+eq+i('H')+plus+frac(i('d')+i('U'),i('d')+i('t')),metUnc:sq(i('u')+br(i('D')))+eq+sq(sub('u','in'))+plus+sq(sub('u','out')),

 heCount:i('N')+eq+frac(i('P')+i('t'),i('Q')),

 heatRatio:i('R')+eq+frac(sub('P','out'),sub('P','in')),

 relativeBeam:i('R')+br(i('E'))+eq+frac(i('Y')+br(i('E')),i('Y')+br(n('6.5')+'<mtext> keV</mtext>')),

 tbGain:i('g')+eq+frac(sub('R',2)+minus+sub('R',1),sub('R',1))+o('×')+n(100),

 fuCap:i('S')+eq+'<mi mathvariant="normal">min</mi>'+br(frac(two+i('C'),n(3))+o(',')+n(10)),

 ehInt:i('Δ')+i('h')+eq+'<msubsup>'+o('∫')+sub('T',1)+sub('T',2)+'</msubsup>'+sub('c','p')+br(T)+i('d')+T,

 brRatio:i('R')+eq+frac(frac(sub('H','H'),sub('Q','H')),frac(sub('H','L'),sub('Q','L'))),
 brEnergy:i('E')+eq+'<msubsup>'+o('∫')+n(0)+T+'</msubsup>'+i('V')+br(i('t'))+i('I')+br(i('t'))+i('d')+i('t'),

 boRate:i('G')+eq+frac(n(3600)+i('P'),n(2257)),

 euD:i('d')+eq+br(sub('V','t')+minus+sub('V','b'))+i('t'),

 aeZero:i('P')+br(n(0))+eq+exp(minus+eps+i('R')+i('t')),

 lcSpacing:ell+eq+pow(i('n'),minus+frac(one,n(3))),lcBind:i('B')+eq+br(sub('m','p')+plus+sub('m','n')+minus+sub('m','d'))+sq(i('c')),lcTransfer:frac(sub('E','max'),sub('E','n'))+eq+frac(n(4)+sub('m','n')+sub('m','d'),sq(br(sub('m','n')+plus+sub('m','d')))),

 ggAfter:i('P')+br(i('t'))+eq+i('P')+br(n(0))+exp(minus+frac(i('t'),i('τ'))),ggCop:'<mi mathvariant="normal">COP</mi>'+eq+frac(sub('E','out'),sub('E','in')),

 qhAtom:sub('E','H')+eq+frac(i('q')+i('M'),two+sub('N','A')),qhLink:i('P')+eq+i('G')+i('Δ')+T,

 mlRad:i('P')+eq+eps+sigma+i('A')+pow(T,n(4)),mlNet:sub('Q','ex')+eq+sub('Q','obs')+plus+sub('Q','H')+minus+sub('P','in'),

 koBalance:sub('n','H')+eq+two+br(sub('n','in')+minus+frac(p+i('V'),i('R')+T)),koHeat:sub('P','ex')+eq+frac(i('F')+i('ρ')+i('c')+br(sub('T','out')+minus+sub('T','in')),i('η'))+minus+sub('P','in'),

 iwBind:sub('E','B')+eq+i('h')+i('ν')+minus+sub('E','k')+minus+i('φ'),iwAtten:i('I')+br(z)+eq+sub('I',0)+exp(minus+frac(z,i('λ'))),iwQ:i('Q')+eq+br(sub('m','Cs')+plus+n(4)+sub('m','D')+minus+sub('m','Pr'))+sq(i('c')),

 mbGeo:sq(i('a'))+eq+two+sq(row(br(frac(i('a'),two))))+plus+sq(i('z')),mbRate:i('R')+eq+i('F')+i('Y'),mbChance:i('P')+eq+one+minus+exp(minus+i('λ')+i('τ')),mbQ:i('Q')+eq+br(n(4)+sub('m','d')+minus+two+sub('m','α'))+sq(i('c')),mbRel:sub('E','rel')+eq+frac(sub('E',1)+plus+sub('E',2),two)+minus+sqrt(sub('E',1)+sub('E',2))+i('cos')+i('θ'),

 phRecoil:sub('E','R')+eq+frac(sq(i('E')),two+i('M')+sq(i('c'))),phBand:sub('E','n')+eq+sub('E',0)+plus+i('n')+i('h')+i('f'),phMod:i('β')+eq+frac(two+i('π')+i('A'),i('λ')),phWeight:sub('w','n')+eq+sq(sub('J','n')+br(i('β'))),

 niCore:i('f')+eq+cube(row(br(one+minus+frac(two+i('t'),i('D'))))),

 scCoulomb:i('V')+br(i('r'))+eq+frac(sq(i('e')),n(4)+i('π')+sub('ε',0)+i('r')),scGamow:i('P')+br(i('E'))+eq+exp(minus+sqrt(frac(sub('E','G'),i('E')))),scYield:i('Y')+o('≈')+o('∫')+i('n')+br(i('z'))+sigma+br(i('E')+br(i('z')))+i('d')+i('z'),

 defRate:i("D")+eq+sub("D",0)+exp(minus+frac(i("Q"),i("k")+T)),

 qdMsd:o('⟨')+sq(i('r'))+o('⟩')+eq+n(6)+i('D')+i('t'),qdArr:i('D')+eq+sub('D',0)+exp(minus+frac(i('Q'),i('k')+T)),qdZero:sub('E',0)+eq+frac(i('ℏ'),two)+sqrt(frac(i('κ'),i('m'))),

 hydVol:frac(sub('V','β')+minus+sub('V','α'),sub('V','α'))+eq+pow(br(frac(sub('a','β'),sub('a','α'))),n(3))+minus+one,hydBragg:two+i('d')+i('sin')+i('θ')+eq+i('λ'),hydLever:'<mover><mi>x</mi><mo>¯</mo></mover>'+eq+br(one+minus+i('f'))+sub('x','α')+plus+i('f')+sub('x','β'),

 pdLoading:i('x')+eq+frac(frac(sub('m','H'),sub('M','H')),frac(sub('m','Pd'),sub('M','Pd'))),pdBalance:sub('μ','H')+br(i('Pd'))+eq+frac(one,two)+sub('μ','H₂')+br(i('g')),

 muRadius:i('a')+eq+sub('a',0)+frac(sub('m','e'),sub('m','r')),muLine:sub('E','X')+o('≈')+i('R')+frac(sub('m','r'),sub('m','e'))+br(one+minus+frac(one,n(4))),

 prQ:i('Q')+eq+br(sub('M',1)+minus+sub('M',2))+sq(i('c')),prK:i('K')+eq+frac(sq(i('p')),two+i('m')),

 tuDecay:i('κ')+eq+frac(sqrt(two+i('m')+br(i('V')+minus+i('E'))),i('ℏ')),tuTransmit:T+o('∝')+exp(minus+two+i('κ')+i('L')),tuGamow:i('G')+br(i('E'))+eq+exp(minus+sqrt(frac(sub('E','G'),i('E')))),tuSigma:sigma+br(i('E'))+eq+frac(i('S')+br(i('E')),i('E'))+i('G')+br(i('E')),

 cbSpacing:i('d')+eq+frac(i('a'),sqrt(two)),cbPotential:i('V')+br(i('r'))+eq+frac(sq(i('e')),n(4)+i('π')+sub('ε',0)+i('r')),cbHalf:i('E')+eq+frac(i('K'),two),

 icBalance:i('Δ')+i('P')+eq+sub('Q','s')+plus+sub('Q','h')+minus+i('P'),

 termThermal:sub('E','th')+eq+sub('k','B')+T,termVoltage:i('Δ')+sub('E','k')+eq+q+i('V'),

 niEnergy:i('E')+eq+i('P')+i('t'),niResistance:sub('T','rod')+minus+sub('T','wall')+eq+i('P')+i('R'),

 nhLoading:i('x')+eq+frac(two+br(sub('n',0)+minus+sub('n',1)),sub('n','Pd')),nhFlow:sub('P','ex')+eq+frac('<mover><mi>m</mi><mo>˙</mo></mover>'+i('c')+i('Δ')+T,i('η'))+minus+sub('P','in'),

 doeIntegral:i('E')+eq+sum('i',i('Δ')+sub('P','i')+i('Δ')+sub('t','i')),doeYield:i('N')+eq+frac(i('E'),i('Q')),

 repRod:frac(i('V'),i('A'))+eq+frac(d,n(4)),
 repBias:i('Δ')+i('E')+eq+b+i('t'),

 jonesNet:i('S')+eq+i('F')+minus+a+i('B'),
 jonesSigma:sub('σ','S')+eq+sqrt(i('F')+plus+sq(a)+i('B')),
 fpBalance:i('P')+eq+i('C')+frac(d+T,d+i('t'))+plus+i('K')+i('Δ')+T,
 fpNormal:sub('P',0)+eq+i('I')+br(i('U')+minus+i('f')+sub('U','t')),
 rlsum:'<mover>'+i('y')+o('^')+'</mover>'+eq+sub('w',1)+sub('x',1)+plus+sub('w',2)+sub('x',2)+plus+i('b'),
 rlangle:i('cos')+i('θ')+eq+minus+frac(one,n(3)),
 rlcost:i('L')+eq+sum('j',sq(br(sub('q','j')+minus+i('w')+sub('d','j'))))+plus+i('λ')+sq(i('w')),
 rlweight:i('w')+eq+frac(sum('j',sub('d','j')+sub('q','j')),sum('j',sq(sub('d','j')))+plus+i('λ')),
 rlerror:i('E')+eq+frac(one,sigma)+sqrt(frac(sum('j',sq(sub('e','j'))),i('N'))),
 mpanis:i('u')+eq+i('K')+sq(i('sin'))+i('θ'),
 mparea:i('m')+eq+one+minus+two+i('f'),
 mpvolt:i('Δ')+i('V')+eq+minus+two+i('I')+i('R')+i('f'),
 mpsplit:sub('v','o')+eq+frac(sub('v','+')+minus+sub('v','−'),two)+o(',')+sub('v','e')+eq+frac(sub('v','+')+plus+sub('v','−'),two),
 nllinear:i('s')+eq+sub('w',1)+i('a')+plus+sub('w',2)+i('b')+plus+i('c'),
 nldelay:i('Δ')+i('t')+eq+frac(sub('n','g')+i('Δ')+i('L'),i('c')),
 nlsquare:i('y')+eq+sq(br(i('a')+minus+i('b')))+eq+sq(i('a'))+plus+sq(i('b'))+minus+two+i('a')+i('b'),
 nlphase:i('y')+eq+sq(i('a'))+plus+sq(i('b'))+minus+two+i('a')+i('b')+i('cos')+i('φ'),
 fmdecay:frac(i('d')+i('x'),i('d')+i('t'))+eq+minus+frac(i('x'),i('τ')),
 fmexp:i('x')+br(i('t'))+eq+sub('x',0)+exp(minus+frac(i('t'),i('τ'))),
 fmstep:sub('x','n')+eq+i('a')+'<msub>'+i('x')+row(i('n')+minus+one)+'</msub>'+plus+sub('u','n')+o(',')+i('a')+eq+exp(minus+frac(i('Δ'),i('τ'))),
 fmvariance:sq(i('σ'))+eq+one+plus+sq(i('a'))+plus+pow(i('a'),n(4))+plus+o('⋯')+eq+frac(one,one+minus+sq(i('a'))),
 fmscore:sub('M','k')+eq+br(one+minus+sq(i('a')))+pow(i('a'),two+i('k')),
 fvcdf:i('F')+br(i('k'))+eq+i('P')+br(i('K')+o('≤')+i('k'))+eq+'<munderover>'+o('∑')+row(i('j')+eq+one)+i('k')+'</munderover>'+i('P')+br(i('K')+eq+i('j')),
 fvmean:'<mover>'+i('p')+o('^')+'</mover>'+eq+frac(one,i('N'))+sum('j',sub('X','j')),
 fvind:i('σ')+eq+sqrt(frac(i('p')+br(one+minus+i('p')),i('N'))),
 fvcorr:i('σ')+eq+sqrt(i('p')+br(one+minus+i('p'))+br(i('ρ')+plus+frac(one+minus+i('ρ'),i('N')))),
 stdelay:i('Δ')+i('t')+eq+sub('t','b')+minus+sub('t','a'),
 stvoltage:i('V')+br(i('t'))+eq+i('A')+br(i('t'))+minus+i('B')+br(i('t')),
 starea:i('G')+eq+br(one+minus+i('f'))+sub('G','L')+plus+i('f')+sub('G','H'),
 stmerz:i('τ')+eq+sub('τ',0)+exp(frac(sub('E','a'),abs(i('E')))),
 swdiff:i('w')+eq+i('α')+br(sub('G','+')+minus+sub('G','−')),
 swloss:i('y')+eq+sum('j',sub('w','j')+sub('x','j'))+o(',')+i('L')+eq+frac(sq(br(i('t')+minus+i('y'))),two),
 swlearn:i('Δ')+sub('w','j')+eq+i('η')+br(i('t')+minus+i('y'))+sub('x','j'),
 swsat:sub('G','N')+eq+sub('G','m')+minus+br(sub('G','m')+minus+sub('G',0))+pow(n('0.96'),i('N')),
 pnheat:i('C')+frac(i('d')+i('Δ')+i('T'),i('d')+i('t'))+eq+i('V')+i('I')+minus+frac(i('Δ')+i('T'),i('R')),
 pncool:i('Δ')+i('T')+br(i('t'))+eq+i('Δ')+i('T')+br(n(0))+exp(minus+frac(i('t'),i('R')+i('C'))),
 pngrow:i('Δ')+i('x')+eq+o('∫')+i('v')+br(i('T')+br(i('t')))+i('d')+i('t'),
 pncount:i('N')+eq+o('⌈')+frac(i('L'),i('Δ')+i('x'))+o('⌉'),
 dvpot:i('Δ')+i('φ')+eq+sum('j',frac(sub('C','j'),sub('C','Σ'))+i('Δ')+sub('V','j')),
 dvact:i('G')+eq+sub('G',0)+exp(minus+frac(sub('E','a'),i('k')+i('T'))),
 dvprob:sub('P','N')+eq+one+minus+pow(br(one+minus+i('p')),i('N')),
 dvgrad:i('Δ')+i('I')+br(i('t'))+o('≈')+frac(o('∂')+i('I'),o('∂')+i('V'))+i('A')+o('sin')+br(i('ω')+i('t')),
 axlin:i('I')+eq+i('c')+plus+i('a')+i('P')+plus+i('b')+i('Q'),
 axdiff:i('D')+eq+br(sub('I','11')+minus+sub('I','01'))+minus+br(sub('I','10')+minus+sub('I','00')),
 axmix:i('I')+eq+i('c')+plus+i('a')+i('P')+plus+i('b')+i('Q')+plus+i('D')+i('P')+i('Q'),
 axmargin:i('M')+eq+o('min')+sub('I',1)+minus+o('max')+sub('I',0),
 aupass:i('P')+o('∝')+exp(minus+two+i('κ')+i('d')),
 aucharge:sub('U',0)+eq+frac(sq(i('e')),two+sub('C','Σ')),
 aunrg:sub('E','n')+eq+frac(sq(br(i('n')+i('e')+minus+i('q'))),two+sub('C','Σ')),
 aucost:sub('E',1)+minus+sub('E',0)+eq+sub('U',0)+br(one+minus+frac(two+i('q'),i('e'))),
 eijoule:i('E')+eq+frac(one,i('N'))+'<msubsup><mo>∫</mo><mn>0</mn><mi>T</mi></msubsup>'+i('P')+br(i('t'))+'<mi mathvariant="normal">d</mi>'+i('t'),
 eicap:i('C')+eq+frac(i('ε')+i('S'),i('d')),
 eicycle:i('U')+eq+i('C')+sq(i('V')),
 eicost:i('E')+eq+i('e')+plus+frac(sub('P',0)+i('T')+plus+i('F'),i('N')),
 idpower:frac(i('G')+br(i('t')),i('G')+br(sub('t',0)))+eq+pow(br(frac(i('t'),sub('t',0))),minus+i('ν')),
 idturn:frac(sub('t','x'),sub('t',0))+eq+pow(br(frac(sub('G',1),sub('G',2))),frac(one,sub('ν',1)+minus+sub('ν',2))),
 idtemp:i('G')+o('≈')+i('A')+exp(minus+frac(i('E'),i('k')+i('T'))),
 imohm:i('I')+eq+frac(i('V'),i('R'))+eq+i('G')+i('V'),
 imsum:sub('I','j')+eq+sum('i',sub('G','ij')+sub('V','i')),
 imcharge:i('Q')+eq+i('G')+i('V')+i('t'),
 imline:frac(i('V'),sub('V',0))+eq+frac(one,one+plus+i('r')+i('N')+i('G')),
 gsphi:i('φ')+eq+frac(two+i('π')+i('Δ')+i('n')+i('ℓ'),i('λ')),
 gsbits:i('Q')+eq+i('q')+sub('log',2)+i('M'),
 gsdecay:i('η')+eq+i('a')+exp(minus+pow(br(frac(i('t'),i('τ'))),i('β'))),
 gsratio:frac(sub('τ',2),sub('τ',1))+eq+exp(frac(i('E'),i('k'))+br(frac(one,sub('T',2))+minus+frac(one,sub('T',1)))),
 odindex:i('N')+eq+i('n')+plus+i('i')+i('κ'),
 oddepth:i('δ')+eq+frac(i('λ'),n(4)+i('π')+i('κ')),
 odreflect:i('R')+eq+frac(sq(br(i('n')+minus+one))+plus+sq(i('κ')),sq(br(i('n')+plus+one))+plus+sq(i('κ'))),
 odphase:i('φ')+eq+frac(n(4)+i('π')+i('m')+i('d'),i('λ')),
 odairy:i('R')+eq+sq(abs(frac(i('a')+plus+i('b')+exp(i('i')+i('φ')),one+plus+i('a')+i('b')+exp(i('i')+i('φ'))))),
 odspot:i('ρ')+o('≈')+frac(n('0.61')+i('λ'),i('u')),
 mtroll:i('L')+i('t')+eq+i('π')+br(sq(i('R'))+minus+sq(i('r'))),
 mtbytes:i('C')+eq+frac(i('η')+i('L')+i('W')+i('b')+i('p'),n(8)),
 mtnoise:frac(sub('σ','S'),sub('μ','S'))+eq+frac(i('σ'),i('μ')+sqrt(i('N'))),
 mtstable:i('Δ')+eq+frac(i('K')+i('V'),i('k')+i('T')),
 mtgap:frac(i('A')+br(i('d')),i('A')+br(n(0)))+eq+exp(minus+frac(two+i('π')+i('d'),i('λ'))),
 hmenergy:i('E')+br(i('θ'))+eq+i('K')+i('V')+sq(i('sin'))+i('θ'),
 hmstable:i('Δ')+eq+frac(i('K')+i('V'),i('k')+i('T')),
 hmvolume:i('V')+eq+frac(i('π')+sq(i('d'))+i('h'),n(4)),
 hmtime:i('τ')+o('≈')+sub('τ',0)+exp(i('Δ')),
 hmspan:i('Δ')+i('t')+eq+frac(i('Δ')+i('T'),i('G')+i('v')),
 drpower:i('R')+br(i('t'))+eq+sub('R',0)+pow(br(frac(i('t'),sub('t',0))),i('ν')),
 drratio:frac(sub('R',2)+br(i('t')),sub('R',1)+br(i('t')))+eq+frac(sub('R',2)+br(sub('t',0)),sub('R',1)+br(sub('t',0)))+pow(br(frac(i('t'),sub('t',0))),sub('ν',2)+minus+sub('ν',1)),
 drline:i('R')+eq+two+sub('R','c')+plus+frac(i('ρ')+i('L'),i('w')+i('d')),
 drbarrier:frac(sub('I',2),sub('I',1))+eq+exp(minus+frac(i('Δ')+i('U'),i('k')+i('T'))),
 pcpower:i('P')+eq+i('V')+i('I')+eq+sq(i('I'))+i('R'),
 pcbalance:i('C')+frac(i('d')+i('T'),i('d')+i('t'))+eq+i('P')+minus+frac(i('T')+minus+sub('T',0),sub('R','t')),
 pctau:i('τ')+eq+sub('R','t')+i('C'),
 pccool:i('T')+br(i('t'))+eq+sub('T',0)+plus+i('Δ')+i('T')+exp(minus+frac(i('t'),i('τ'))),
 pcfree:i('Δ')+i('G')+eq+n(4)+i('π')+sq(i('r'))+i('γ')+minus+frac(n(4)+i('π')+pow(i('r'),n(3))+i('g'),n(3)),
 pcenergy:i('E')+eq+'<msubsup><mo>∫</mo><msub><mi>t</mi><mn>1</mn></msub><msub><mi>t</mi><mn>2</mn></msub></msubsup>'+i('V')+br(i('t'))+i('I')+br(i('t'))+'<mi mathvariant="normal">d</mi>'+i('t'),
 selparallel:i('I')+eq+frac(i('V'),i('R'))+plus+frac(i('V'),n(3)+i('r')),
 selleak:sub('I','ℓ')+eq+br(i('N')+minus+one)+i('i'),
 selwindow:sub('V',2)+o('≤')+i('V')+o('&lt;')+two+sub('V',1),
 selpf:i('J')+eq+i('A')+i('E')+exp(frac(i('β')+'<msqrt>'+i('E')+'</msqrt>'+minus+i('U'),i('k')+i('T'))),
 selcharge:i('Q')+eq+i('C')+i('Δ')+i('V'),
 rrcond:i('G')+eq+frac(i('I'),i('V')),
 rrarea:i('A')+eq+frac(i('π')+sq(i('d')),n(4)),
 rrdensity:i('J')+eq+frac(i('I'),i('A'))+o(',')+'<mspace width="1em"/>'+i('q')+eq+frac(i('P'),i('A')+i('L')),
 rrrise:i('Δ')+i('T')+eq+i('R')+i('P'),
 sor:i('R')+eq+i('ρ')+frac(i('L'),i('w')+i('t')),
 soheat:i('E')+eq+sq(i('I'))+i('R')+i('τ')+eq+i('ρ')+sq(i('J'))+i('L')+i('w')+i('t')+i('τ'),
 soarea:frac(sub('A',2),sub('A',1))+eq+frac(sub('I',2)+sub('J',1),sub('I',1)+sub('J',2)),
 sopulse:i('E')+eq+'<msubsup><mo>∫</mo><mn>0</mn><mi>τ</mi></msubsup>'+i('U')+br(i('s'))+i('I')+br(i('s'))+'<mi mathvariant="normal">d</mi>'+i('s'),
 stenergy:i('E')+eq+i('K')+i('V'),
 stfactor:i('Δ')+eq+frac(i('E'),i('k')+i('T')),
 sttime:i('τ')+o('≈')+sub('τ',0)+exp(i('Δ')),
 stcurrent:i('I')+eq+frac(i('π')+sq(i('d')),n(4))+i('J'),
 stprob:i('Q')+eq+pow(br(one+minus+i('p')),i('N')),
 mjratio:i('r')+eq+frac(sub('R','a')+minus+sub('R','p'),sub('R','p')),
 mjpol:i('P')+eq+frac(sub('D',1)+minus+sub('D',2),sub('D',1)+plus+sub('D',2)),
 mjjul:i('r')+eq+frac(two+sub('P',1)+sub('P',2),one+minus+sub('P',1)+sub('P',2)),
 mjread:sub('I','p')+eq+frac(i('V')+i('A'),i('S'))+o(',')+sub('I','a')+eq+frac(sub('I','p'),one+plus+i('r')),
 tjk:i('κ')+eq+frac(sqrt(two+pow(i('m'),o('∗'))+i('Φ')),i('ℏ')),
 tjmult:frac(sub('I',1),sub('I',2))+o('≈')+exp(two+i('κ')+i('Δ')+i('d')),
 tjheat:i('I')+o('∝')+exp(minus+frac(i('E'),i('k')+i('T'))),
 tjpar:i('I')+eq+i('f')+sub('I',1)+plus+br(one+minus+i('f'))+sub('I',2),
 ftwin:i('W')+eq+sub('V',1)+minus+sub('V',2),
 ftseries:frac(one,i('C'))+eq+frac(one,sub('C',1))+plus+frac(one,sub('C',2)),
 ftcharge:i('q')+eq+i('C')+abs(sub('V','t')+minus+sub('V',0)),
 ftfrac:i('η')+eq+frac(i('q'),sub('P','r')),
 frint:i('Δ')+i('Q')+o('≈')+'<msubsup><mo>∫</mo><mn>0</mn><mi>T</mi></msubsup>'+br(sub('I',1)+minus+sub('I',2))+'<mi mathvariant="normal">d</mi>'+i('t'),
 frdq:i('Δ')+i('Q')+eq+two+sub('P','r')+i('A'),
 frline:i('Δ')+i('V')+o('≈')+frac(i('Δ')+i('Q'),i('C')),
 frratio:i('R')+eq+frac(i('π')+i('d')+i('h'),i('π')+sq(br(frac(i('d'),two))))+eq+frac(n(4)+i('h'),i('d')),
 hfborn:sub('P','s')+o('≈')+frac(i('e'),i('Ω'))+'<munder><mo>∑</mo><mi>i</mi></munder>'+sub('Z','i')+sub('δ','i'),
 hfproj:sub('P','⊥')+eq+sub('P','s')+'<mi mathvariant="normal">cos</mi>'+i('θ'),
 hfmean:sub('P','r')+eq+i('f')+i('m')+sub('P','s'),
 hfenergy:i('Δ')+i('u')+eq+i('Δ')+i('g')+plus+frac(i('Δ')+i('γ'),i('t')),
 wearamp:i('A')+eq+frac(i('F'),i('H')),
 wearswing:i('S')+eq+frac(sub('V',2)+minus+sub('V',1),'<msub><mi mathvariant="normal">log</mi><mn>10</mn></msub>'+br(frac(sub('I',2),sub('I',1)))),
 wearpower:frac(i('Δ')+i('D')+br(i('N')),i('Δ')+i('D')+br(sub('N',0)))+eq+pow(br(frac(i('N'),sub('N',0))),i('α')),
 qlclevels:i('N')+eq+pow(n(2),i('b')),
 qlcpitch:i('d')+eq+frac(i('W'),i('N')+minus+one),
 qlcerror:i('p')+eq+frac(i('Q')+br(frac(i('d')+plus+two+i('u'),two+sigma))+plus+i('Q')+br(frac(i('d')+minus+two+i('u'),two+sigma)),two),
 nandtaper:i('Δ')+i('r')+eq+i('h')+'<mi mathvariant="normal">tan</mi>'+i('θ'),
 nandbarrier:i('w')+eq+frac(i('Φ'),i('e')+i('F')),
 nandshift:i('Δ')+sub('V','t')+eq+frac(i('e')+i('n')+i('x'),i('ε')),
 hbmwidth:i('B')+eq+frac(i('N')+i('r'),n(8)),
 hbmlittle:i('M')+eq+frac(i('B')+i('τ'),i('s')),
 hbmtherm:i('R')+eq+frac(i('L'),i('k')+i('A')),
 dramshareq:i('Δ')+i('V')+eq+frac(sub('C','s'),sub('C','s')+plus+sub('C','l'))+i('V'),
 dramholdq:i('t')+eq+frac(sub('C','s')+i('U'),i('I')),
 dramcapq:sub('C','s')+eq+sub('ε',0)+i('κ')+frac(i('A'),i('d')),
 cachemean:i('N')+eq+i('h')+sub('n',1)+plus+br(one+minus+i('h'))+sub('n',2),
 sramtime:i('t')+o('≈')+frac(i('C')+i('Δ')+i('V'),i('I')),
 srampower:i('P')+o('≈')+i('α')+i('C')+sq(i('V'))+i('f'),
 wcfraction:sub('w','C')+eq+frac(sub('M','C'),sub('M','W')+plus+sub('M','C')),
 wchard:i('H')+eq+frac(i('P'),i('A')),
 wcstress:sigma+eq+frac(i('F'),i('A')),
 wctau:i('τ')+eq+sigma+i('cos')+i('φ')+i('cos')+i('λ'),
 cosurf:frac(d+i('U'),d+i('V'))+eq+frac(two+i('γ'),i('r')),
 cok:sub('K','I')+eq+i('Y')+sigma+sqrt(i('π')+a),
 cotip:sub('K','tip')+eq+sub('K','I')+minus+sub('K','b'),
 colimit:sub('σ','c')+eq+frac(sub('K','c'),i('Y')+sqrt(i('π')+a)),
 coatstrain:eps+o('≈')+br(sub('α','f')+minus+sub('α','s'))+i('Δ')+T,
 coatstress:sigma+eq+frac(i('E')+eps,one+minus+i('ν')),
 coatenergy:i('U')+eq+frac(br(one+minus+i('ν'))+sq(sigma)+i('h'),i('E')),
 coatrate:sub('W','s')+eq+frac(i('V'),i('F')+s),
 drycap:i('Δ')+p+eq+frac(two+i('γ')+i('cos')+i('θ'),i('r')),
 dryflux:i('J')+eq+i('u')+i('c')+minus+i('D')+frac(o('∂')+i('c'),o('∂')+x),
 drype:i('Pe')+eq+frac(i('u')+i('H'),i('D')),
 drypeel:i('P')+eq+frac(i('F'),b),
 calrho:i('ρ')+eq+frac(i('m'),i('L')),
 calpor:eps+eq+one+minus+i('ρ')+sum('i',frac(sub('w','i'),sub('ρ','i'))),
 calkappa:sub('κ','e')+eq+frac(i('κ')+eps,i('τ')),
 calra:sub('R','A')+eq+frac(i('L'),sub('κ','e')),
 formloss:i('Δ')+i('Q')+eq+sub('Q','c')+minus+sub('Q','d'),
 formce:sub('η','f')+eq+frac(sub('Q','d'),sub('Q','c')),
 formv:i('U')+eq+sub('U','p')+minus+sub('U','n'),
 formj:sub('j',0)+eq+i('k')+sqrt(x+br(one+minus+x)),
 formr:sub('R',10)+eq+frac(abs(i('Δ')+sub('V',10)),abs(i('Δ')+i('I'))),
 znlength:d+eq+frac(sqrt(n(3))+a,n(4)),
 znvolume:i('V')+eq+abs(o('det')+vec('A'))+eq+frac(cube(a),n(4)),
 znwrap:d+eq+'<munder>'+o('min')+row(vec('n')+o('∈')+cube(i('ℤ')))+'</munder>'+o('‖')+vec('A')+br(vec('x')+minus+vec('y')+plus+vec('n'))+o('‖'),
 znbragg:two+d+o('sin')+i('θ')+eq+i('λ'),
 reversei:i('R')+eq+frac(i('V')+br(plus+i('I'))+minus+i('V')+br(minus+i('I')),two+i('I')),
 barres:i('ρ')+eq+frac(i('R')+i('A'),i('L')),
 shunt:sigma+eq+br(one+minus+i('f'))+sub('σ',1)+plus+i('f')+sub('σ',2),
 seriesrho:i('ρ')+eq+br(one+minus+i('f'))+sub('ρ',1)+plus+i('f')+sub('ρ',2),
 peakdrift:i('Φ')+eq+frac(i('Δ')+sub('T','f'),sub('T','f')+i('Δ')+'<msub><mo>log</mo><mn>10</mn></msub>'+i('ν')),
 ionsigma:sigma+eq+frac(i('L'),i('R')+i('A')),
 ionfreq:i('f')+eq+frac(one,two+i('π')+i('R')+i('C')),
 rrshare:i('f')+eq+one+minus+frac(sub('σ','t'),sub('σ','b')),
 rrarr:sigma+T+eq+i('B')+exp(minus+frac(sub('E','a'),i('k')+T)),
 cfdiff:i('t')+o('∼')+frac(sq(i('r')),i('D')),
 cfmod:i('E')+eq+frac(d+sigma,d+eps),
 cfsurv:i('S')+eq+exp(minus+frac(i('L'),sub('L',0))+pow(br(frac(sigma,sub('σ',0))),i('m'))),
 cfscale:frac(sigma,sub('σ','r'))+eq+pow(br(frac(sub('L',0),i('L'))),frac(one,i('m'))),
 ifdrop:i('τ')+eq+frac(i('F'),i('π')+d+ell),
 ifslope:frac(d+sigma,d+x)+eq+frac(n(4)+i('τ'),d),
 ifcrit:sub('L','c')+eq+frac(sub('σ','u')+d,two+i('τ')),
 ifextrap:sub('σ','u')+eq+n(6083)+minus+n(56.18)+i('L'),
 utimp:i('Z')+eq+i('ρ')+i('c'),
 utreflect:i('R')+eq+sq(br(frac(sub('Z',2)+minus+sub('Z',1),sub('Z',2)+plus+sub('Z',1)))),
 utdepth:z+eq+frac(i('c')+i('Δ')+i('t'),two),
 utwave:i('λ')+eq+frac(i('c'),i('f')),
 rxg:dg+eq+sum('i',sub('ν','i')+sub('G','i')),
 nucleation:dg+row(br(i('r')))+eq+n(4)+i('π')+sq(i('r'))+i('γ')+minus+frac(n(4),n(3))+i('π')+cube(i('r'))+g,
 barrier:pow(dg,o('∗'))+eq+frac(n(16)+i('π')+cube(i('γ')),n(3)+sq(g)),
 onset:sub('T','−')+o('&lt;')+sub('T',0)+o('≤')+sub('T','+'),
 cubicpeak:two+i('θ')+eq+two+i('arcsin')+frac(i('λ')+sqrt(sq(i('h'))+plus+sq(i('k'))+plus+sq(ell)),two+a),
 scherrer:i('β')+eq+frac(i('K')+i('λ'),i('L')+i('cos')+i('θ')),
 mixpattern:sub('y','i')+eq+sub('b','i')+plus+sum('j',sub('S','j')+sub('p','ij')),
 masspart:sub('w','i')+eq+frac(mass('i'),sum('j',mass('j'))),
 longorder:i('S')+eq+two+p+minus+one,
 oddlayer:sub('F','001')+eq+i('S')+br(sub('f','Fe')+minus+sub('f','Pt')),
 evenlayer:sub('F','002')+eq+sub('f','Fe')+plus+sub('f','Pt'),
 ratios:i('S')+eq+sqrt(frac(i('R'),sub('R',0))),
 layers:i('N')+o('≈')+frac(i('H'),i('t')+plus+s),
 layercap:i('C')+o('≈')+frac(sub('ε',0)+eps+i('A')+i('H'),i('t')+br(i('t')+plus+s)),
 incap:i('C')+row(br(sub('V',0)))+eq+'<msub>'+row(frac(d+i('Q'),d+i('V'))+o('|'))+sub('V',0)+'</msub>',
 grainseries:frac(sub('V','b'),sub('V','g'))+eq+frac(sub('d','b')+sub('ε','g'),sub('d','g')+sub('ε','b')),
 curvemu:i('Δ')+i('μ')+eq+i('γ')+i('Ω')+i('κ'),
 shrinkage:s+row(br(i('t')))+eq+frac(sub('L',0)+minus+i('L')+br(i('t')),sub('L',0)),
 ratebalance:sub('σ','i')+eq+sub('M','i')+br(sub('u','i')+minus+i('v')),
 corate:i('v')+eq+frac(sum('i',stressWeight+sub('u','i')),sum('i',stressWeight)),
 plateheat:i('Δ')+i('T')+eq+frac(i('P')+i('L'),i('k')+i('A')),
 phonon:i('k')+o('≈')+frac(one,n(3))+i('C')+i('v')+ell,
 massvariance:i('Γ')+eq+sq(br(frac(i('Δ')+i('M'),i('M')))),
 halftime:i('α')+eq+n('0.1388')+frac(sq(i('L')),'<msub>'+i('t')+row(one+o('/')+two)+'</msub>'),
 kdensity:i('k')+eq+i('α')+i('ρ')+sub('c','p'),
 unitvol:i('v')+eq+frac(a+b+i('c'),i('Z')),
 fracpos:vec('r')+eq+vec('L')+vec('x'),
 bragg:two+d+i('sin')+i('θ')+eq+i('λ'),
 sf:i('F')+eq+'<munder>'+o('∑')+i('j')+'</munder>'+sub('f','j')+exp(i('i')+sub('φ','j')),
 mix:sub('g','m')+eq+frac(br(b+minus+x)+sub('g','a')+plus+br(x+minus+a)+sub('g','b'),b+minus+a),
 above:i('D')+eq+g+minus+sub('g','h'),
 gibbs:i('G')+eq+i('H')+minus+T+i('S'),
 curve:i('Δ')+g+o('≈')+frac(one,two)+pow(g,o('″'))+br(x)+sq(i('δ')),
 merit:i('Z')+T+eq+frac(sq(i('S'))+sigma+T,i('κ')),
 lorenz:sub('κ','e')+eq+i('L')+sigma+T,
 positive:i('I')+eq+i('𝔼')+o('[')+i('max')+br(i('Y')+minus+b+o(',')+n(0))+o(']'),
 normalgain:i('I')+eq+d+i('Φ')+br(z)+plus+s+i('φ')+br(z),
 vacancy:sub('c','v')+o('≈')+exp(minus+frac(g,i('k')+T)),
 deflux:i('J')+eq+i('v')+i('C')+minus+i('D')+frac(o('∂')+i('C'),o('∂')+z),
 growthratio:i('ξ')+eq+frac(i('v'),i('G')),
 meanG:'<mover>'+i('G')+o('¯')+'</mover>'+eq+frac(abs(i('Δ')+T),abs(i('Δ')+z)),
 preston:i('R')+eq+i('K')+p+i('u'),
 steprate:frac(d+i('h'),d+i('t'))+eq+sub('R',2)+minus+sub('R',1),
 stepfade:i('h')+br(i('t'))+eq+sub('h',0)+exp(minus+frac(i('t'),i('τ'))),
 selectivity:i('S')+eq+frac(sub('R','o'),sub('R','n')),
 widthvar:sq(sub('σ','w'))+eq+sq(sub('σ',1))+plus+sq(sub('σ',2))+minus+two+i('ρ')+sub('σ',1)+sub('σ',2),
 photons:Nbar+eq+frac(a+i('D')+i('A')+i('λ'),i('h')+i('c')),
 shotnoise:frac(sub('σ','N'),Nbar)+eq+frac(one,sqrt(Nbar)),
 edgeblur:abs(i('δ')+x)+o('≈')+frac(abs(i('δ')+q),abs(d+q+o('/')+d+x)),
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
 rltrial:[['学習用の誤差|Training RMSE','0','1.6'],['検証用の誤差|Validation RMSE','0','1.6']],
 mptrial:[['面積率|Area fraction','0','13%'],['電圧変化の大きさ|Voltage change','0','6.5 µV']],
 nltrial:[['3 → 3','0','6'],['正解率|Accuracy','0','100%']],
 fmtrial:[['1回前|One back','0','0.25'],['3回前|Three back','0','0.25']],
 fvscale:[['独立|Independent','0','50 pp'],['ρ = 0.04','0','50 pp']],
 stwindow:[['+1.2 V','0','1 ms'],['−1.2 V','0','1 ms']],
 swbalance:[['+20 / −20 nS','0','0.4 µS'],['+20 / −18 nS','0','0.4 µS']],
 pntrial:[['14 nm','0','60'],['21 nm','0','60']],
 dvsearch:[['p = 5%','0','100%'],['p = 0.5%','0','100%']],
 axsweep:[['AND · M','0','32 pA'],['XOR · M','0','32 pA']],
 autune:[['追加に必要な量|Addition energy','0','8.1 meV'],['5 Kの熱エネルギー|Thermal scale at 5 K','0','8.1 meV']],
 eibatch:[['装置A|System A','0','800 µJ'],['装置B|System B','0','800 µJ']],
 idcross:[['ν = 0.08','0','20 µS'],['ν = 0.04','0','20 µS']],
 imload:[['各5 µS|5 µS each','0','100%'],['各20 µS|20 µS each','0','100%']],
 gstime:[['β = 0.427','0','100%'],['β = 1','0','100%']],
 odfilm:[['非晶質|Amorphous','0','100%'],['結晶|Crystalline','0','100%']],
 mtloss:[['λ = 100 nm','0','100%'],['λ = 50 nm','0','100%']],
 hmdiam:[['4.5 MJ/m³','0','330'],['3.0 MJ/m³','0','330']],
 drtime:[['ν₁ = 0.11','0','230 kΩ'],['ν₂ = 0.04','0','230 kΩ']],
 pctemp:[['τ = 0.5 ns','300 K','900 K'],['τ = 2 ns','300 K','900 K']],
 selcount:[['各2 nA|2 nA each','0','21 µA'],['各5 nA|5 nA each','0','21 µA']],
 rrlocal:[['発熱密度|Power density','0','16'],['基準の発熱密度|Reference','0','16']],
 sowidth:[['電流|Current','0','150%'],['配線の発熱|Track heating','0','150%']],
 stzero:[['試行回数の逆数|Reciprocal of trial count','0','3 ppm'],['95%信頼上限|95% upper bound','0','3 ppm']],
 mjbound:[['平行の下限|Lower bound, parallel','0','60 µA'],['反平行の上限|Upper bound, antiparallel','0','60 µA']],
 tjcalc:[['指数項の計算|Exponential estimate','0','170×'],['室温の測定値|Measured at 300 K','0','170×']],
 ftscale:[['比を固定した予測|Fixed-ratio estimate','0','0.75 µC/cm²'],['1万回後の報告値|After 10,000 cycles','0','0.75 µC/cm²']],
 frcap:[['電圧差|Voltage separation','0','1.6 V'],['基準までの余裕|Margin to midpoint','0','1.6 V']],
 hfshare:[['全て上向き|All aligned','0','34 µC/cm²'],['平均成分が80％|80% alignment','0','34 µC/cm²']],
 wearcycles:[['界面の増加分|Interface increase','0','30×'],['膜中の増加分|Bulk increase','0','30×']],
 qlcref:[['低い状態を高く|Low read as high','0','7%'],['高い状態を低く|High read as low','0','7%'],['平均|Mean','0','7%']],
 nandpos:[['チャネルまで|Distance to channel','0','12 nm'],['しきい値の上昇|Threshold shift','0','0.50 V']],
 hbmpins:[['1024本|1,024 lines','0','3.5 TB/s'],['2048本|2,048 lines','0','3.5 TB/s']],
 dramleak:[['2 fCを失う時間|Time to lose 2 fC','0','160 ms'],['64 msの損失|Loss in 64 ms','0','8 fC']],
 sramline:[['動かす電荷|Charge moved','0','9 fC'],['差がつくまで|Signal time','0','450 ps']],
 wcpress:[['柱面|Prismatic','0','0.60 µm²'],['底面|Basal','0','0.60 µm²']],
 coflaw:[['応力拡大係数|Stress intensity','0','13 MPa√m'],['進展開始応力|Onset stress','0','2,600 MPa']],
 coatpower:[['1 GPa','0','75 J/m²'],['2 GPa','0','75 J/m²']],
 dryrace:[['流れで運ぶ時間|Advection','0','400 s'],['拡散にかかる時間|Diffusion','0','400 s']],
 calturn:[['面積抵抗|Areal resistance','0','20 Ω·cm²'],['電圧降下|Voltage drop','0','100 mV']],
 formpulse:[['残量5%|5% SOC','0','10 mV'],['残量90%|90% SOC','0','10 mV']],
 znstretch:[['結合の伸び|Bond extension','0','0.10 Å'],['体積の増加率|Volume gain','0','13%']],
 bypass:[['第二相の電流比|Current share','0','100%'],['相対抵抗率|Relative resistivity','0','100%']],
 rrtemp:[['298 Kとの比|Ratio to 298 K','0','1.5']],
 cfspan:[['特性強度|Scale stress','0','5 GPa']],
 ifdistance:[['回復距離|Recovery length','0','500 µm'],['臨界繊維長|Critical length','0','500 µm']],
 uttime:[['深さ|Depth','0','3 mm'],['層数に換算|Equivalent plies']],
 seedcost:[['核生成障壁の比|Barrier ratio','0','2']],
 width:[['(311)','0','1°'],['(440)','0','1°']],
 orderratio:[['規則度 S|Order S','0','1'],['強度比 R/R₀|Intensity R/R₀','0','1']],
 thinfilm:[['容量倍率|Relative capacitance','0','5×'],['平均電場|Mean field','0','5 V/µm']],
 mismatch:[['共通の収縮速度|Shared rate','0','0.60%/min'],['電極の速度低下|Metal rate reduction','0','0.60%/min']],
 contactloss:[['180 W/(m·K)','0','12 K'],['230 W/(m·K) + ΔR','0','12 K']],
 bragg:[['面間隔 d|Spacing d','3.1','3.4 Å'],['回折角 2θ|Angle 2θ','26','29°']],
 melt:[['自由エネルギー差 Δg|Change Δg','−200','200 µeV/atom']],
 gain:[['A · 期待改善量|A · Expected gain','0','0.0065'],['B · 期待改善量|B · Expected gain','0','0.0065']],
 radial:[['中心の比|Centre ratio','0','0.50'],['外周の比|Rim ratio','0','0.50']],
 step:[['残る段差|Remaining step','0','100 nm'],['平均除去量|Mean removal','0','100 nm']],
 shots:[['平均吸収数|Mean absorbed count','0','100'],['相対標準偏差|Relative spread','0','40%']],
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
  graphic=rows.map(([label,value])=>'<div class="brow"><div>'+local(label)+'</div><strong>'+value+local(unit)+'</strong><div class="stripbar"><b style="width:'+100*value/max+'%"></b></div></div>').join('')
 }else if(kind==='table'){
  const [headers,rows]=args
  graphic='<table class="paper-table" aria-labelledby="title-'+id+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+local(h)+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(([name,...cells])=>'<tr><th scope="row">'+local(name)+'</th>'+cells.map(v=>'<td>'+local(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 }else if(kind==='steps'){
  graphic='<ol class="paper-flow">'+args[0].map(([label,value])=>'<li><b>'+local(label)+'</b>'+local(value)+'</li>').join('')+'</ol>'
 }else throw Error('Unknown chart '+id)
 return '<figure id="fig-'+id+'"><h3 id="title-'+id+'">'+esc(c(...title))+'</h3>'+graphic+'<figcaption>'+esc(c(...caption))+refs(keys,'span')+'</figcaption></figure>'
}
