// Each result row holds the label, value, unit, full scale and decimal places.
export function measurements(model,x,en=false){
 const c=(ja,english)=>en?english:ja
 const rad=Math.PI/180
 switch(model){
  case 'ball':return [[c('回転数','Turns'),15/(Math.PI*x),'',16,2],[c('半周','Half-turn'),620*Math.PI*x/30,' ms',105,1]]
  case 'stacked':return [[c('一枚ずつ','Single'),60,'%',60,0],[c('重ねたとき','Stacked'),60/x,'%',60,0]]
  case 'erasing':return [[c('残る濃度','Remaining'),8/x,'%',100,1],[c('消字率','Erased'),100-8/x,'%',100,1]]
  case 'bottle':return [[c('指数関数','Exponential'),20+75*.64**(x/6),' °C',100,1],[c('直線','Linear'),95-4.5*x,' °C',100,1]]
  case 'pan':return [[c('面内','In plane'),(205*x+16*(3-x))/3,'',205,1],[c('厚さ方向','Through'),3/(x/205+(3-x)/16),'',205,1]]
  case 'plate':return [[c('代表時間','Time scale'),(x*.0005)**2*2230*830/1.2,' s',25,1]]
  case 'pull':return [[c('三角形','Peak'),24,' mJ',60,0],[c('一定の力','Constant'),6*x,' mJ',60,0]]
  case 'foam':return [[c('沈み込み','Travel'),x*.4,' mm',16,1],[c('仕事','Work'),x*.4,' J',16,1]]
  case 'air':return [[c('接地面積','Contact area'),4000/x,' cm²',20,1],[c('帯の張力','Strip force'),.15*x,' N',90,1]]
  case 'arm':return [[c('先端の力','Tip force'),.3*x**3,' N',1.02,2],[c('根元のひずみ','Root strain'),.075*x,'%',.1125,4]]
  case 'rain':{
   const a=Math.sin(6*rad)*(10/x)**(2/3)
   return [[c('滑落角','Tilt'),Math.asin(a)/rad,'°',20,1],[c('保持力','Retention'),9.81*x*a,' μN',15,1]]
  }
  case 'yarn':{
   const v=Math.cos(30*rad)
   return [[c('毛管圧','Suction'),146*v/x,' kPa',26,1],[c('到達距離','Distance'),Math.sqrt(36.5*v*x),' mm',40,1]]
  }
  case 'edge':return [[c('角度差','Angle gap'),72-x,'°',30,0],[c('余弦の差','Cosine gap'),Math.cos(x*rad)-Math.cos(72*rad),'',.45,3]]
  case 'glass':{
   const stress=.69/Math.sqrt(Math.PI*x*1e-6)
   return [[c('圧縮なし','Uncompressed'),stress,' MPa',700,0],[c('圧縮あり','Compressed'),stress+300,' MPa',700,0]]
  }
  case 'centre':return [[c('推定位置','Position'),(30+10*x)/(7+x),' mm',10,2],[c('左を除外','Left omitted'),(30+10*x)/(6+x),' mm',10,2]]
  case 'flow':return [[c('面内','In plane'),1e6/(1600*x),' K/W',62.5,1],[c('厚さ方向','Through plane'),x/1200,' K/W',.06,3]]
  default:throw Error('Unknown product model '+model)
 }
}
const units={ball:' mm',stacked:'',erasing:'',bottle:' h',pan:' mm',plate:' mm',pull:' mm',foam:' mm',air:' kPa',arm:' mm',rain:' μL',yarn:' μm',edge:'°',glass:' μm',centre:'',flow:' μm'}
export function mountModels(){
 for(const box of document.querySelectorAll('.product-detail [data-model]')){
  const en=document.documentElement.lang==='en',input=box.querySelector('input'),model=box.dataset.model
  const update=()=>{
   const x=Number(input.value),label=x+units[model]
   box.querySelector('b').textContent=label
   input.setAttribute('aria-valuetext',label)
   if(model==='stacked'){
    box.closest('figure').querySelectorAll('.swatches i').forEach((cell,index)=>cell.classList.toggle('filled',index<24/x))
   }
   if(model==='pull'){
    const fig=box.closest('figure')
    for(const area of fig.querySelectorAll('.pull-area'))area.style.transform='scaleX('+(x/8)+')'
    const end=fig.querySelector('.pull-label')
    end.textContent=x
    end.setAttribute('x',222+14*x)
    end.setAttribute('y',x>8?146:130)
   }
   const bars=measurements(model,x,en).map(([l,v,u,max,n])=>{
    const val=(Math.round((v+Number.EPSILON)*10**n)/10**n).toFixed(n)
    return '<span><span>'+l+'</span><span class="track"><i style="width:'+Math.min(100,100*v/max)+'%"></i></span><strong>'+val+u+'</strong></span>'
   })
   box.querySelector('output').innerHTML='<span class="kBars">'+bars.join('')+'</span>'
  }
  input.addEventListener('input',update)
  update()
 }
}
