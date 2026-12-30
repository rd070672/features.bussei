// Decorative orthographic view for the introduction. Sample the same
// Natural Earth outlines as the interactive map, without quantitative marks.
import {readFileSync,writeFileSync} from 'node:fs'
const shapes=Object.values(JSON.parse(readFileSync('land.json','utf8'))).flatMap(path=>path.split('M').slice(1).map(ring=>{
  const vertices=ring.replace(/Z$/,'').split(' ').map(v=>v.split(',').map(Number))
  const x=vertices.map(a=>a[0]),y=vertices.map(a=>a[1])
  return {vertices,w:Math.min(...x),e:Math.max(...x),n:Math.min(...y),s:Math.max(...y)}
}))
function onLand(x,y){
  return shapes.some(({vertices:v,w,e,n,s})=>{
    if(x<w||x>e||y<n||y>s)return false
    let inside=false
    for(let j=v.length-1,i=0;i<v.length;j=i++){
      const [a,b]=v[i],[c,d]=v[j]
      if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside
    }
    return inside
  })
}
const rad=Math.PI/180,lat=20*rad,lon=115,r=108
const {sin,cos,asin,atan2,sqrt}=Math
let dots='',grid=''
for(let y=-105;y<=105;y+=3)for(let x=-105;x<=105;x+=3){
  const z=sqrt(r*r-y*y-x*x)
  if(!(z>6))continue
  const lng=(540+lon+atan2(x,z*cos(lat)+y*sin(lat))/rad)%360
  const phi=asin((z*sin(lat)-y*cos(lat))/r)/rad
  if(onLand(lng*1000/360,(84-phi)*1000/360))dots+='M'+x+' '+y+'h.1'
}
for(const parallel of [true,false]){
  for(let i=parallel?-75:-180;i<(parallel?90:180);i+=15){
    let front=false
    for(let j=parallel?-180:-90;j<=(parallel?180:90);j+=5){
      const a=rad*(parallel?i:j),b=rad*(parallel?j:i)
      if(cos(a)*cos(b)*cos(lat)+sin(a)*sin(lat)<0){front=false;continue}
      grid+=(front?' ':'M')+(r*cos(a)*sin(b)).toFixed(1)+','+(r*(cos(a)*cos(b)*sin(lat)-sin(a)*cos(lat))).toFixed(1)
      front=true
    }
  }
}
const orbit='<ellipse rx="209" ry="38" transform="rotate(-19)" stroke="#fac887" stroke-width="1.5" fill="none"/>'
const tags=[[-146,36,'Au'],[112,-61,'Nd'],[145,39,'Pt']].map(([x,y,label])=>`<g transform="translate(${x} ${y})"><rect x="-20" y="-20" width="40" height="40" rx="3" fill="#11293f" stroke="#f7c183"/><text fill="#ffd799" font-family="Arial,sans-serif" font-size="19" font-weight="bold" text-anchor="middle" y="7">${label}</text></g>`).join('')
writeFileSync('cover.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 240" width="460" height="240">
<defs><radialGradient id="sea" cx=".3" cy=".25" r=".83"><stop stop-color="#266575"/><stop offset=".72" stop-color="#12394d"/><stop offset="1" stop-color="#0c213a"/></radialGradient>
<clipPath id="near"><rect x="-220" y="0" width="440" height="90" transform="rotate(-19)"/></clipPath></defs>
<g transform="translate(230 120)">${orbit}
<g transform="rotate(12)"><circle r="116" stroke="#8ccabc" stroke-width="3" stroke-dasharray=".85 4" fill="none"/>
<circle r="108" fill="url(#sea)" stroke="#8ad5cc"/>
<path d="${grid}" fill="none" stroke="#95dadc" stroke-opacity=".41" stroke-width=".55"/>
<path d="${dots}" fill="none" stroke="#8bdaca" stroke-width="2.05" stroke-linecap="round"/></g>
<g clip-path="url(#near)">${orbit}</g><circle cx="50" cy="20" r="4" fill="#ffce87"/>${tags}</g></svg>\n`)
