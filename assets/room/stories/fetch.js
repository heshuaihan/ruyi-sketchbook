/* 从门边到沙发。玩家抛出同一条小鱼，塔塔会把它带回不同的地方。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const slipper=`<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><g id="rs-shoe" stroke="#713d2e" stroke-width="3.1"><rect x="11" y="5" width="67" height="33" rx="15" fill="#ac7658"/><rect x="10" y="3" width="67" height="31" rx="14" fill="#ffe8bb"/>
<path d="M42 3H62C82 3 82 34 62 34H42Q32 18 42 3Z" fill="#7ed4c4"/><path d="M47 6Q40 16 47 31" fill="none" stroke="#fff7d6" stroke-width="2.5" stroke-dasharray="3 2"/>
<g fill="#fff7d6" stroke="none"><ellipse cx="55" cy="18" rx="4.6" ry="5"/><circle cx="61" cy="11" r="2.2"/><circle cx="64" cy="18" r="2.5"/><circle cx="61" cy="25" r="2.2"/></g></g></defs>
<use href="#rs-shoe" transform="rotate(-6 45 20)"/><use href="#rs-shoe" transform="translate(0 48) rotate(5 45 17)"/></svg>`
S.episodes.register({
 id:'open-door',motif:'小橘鱼',at:5,title:'最后一次，真的',label:'把小鱼抛出去',replay:'再陪塔塔玩一会儿',
 ending:'小鱼收好了。明天，还在沙发见。',award:'daySofa',prize:'沙发留座券',
 create(it){
  const image=name=>it.scene[name+'.webp']
  const html=`<div class="rs-mat" role="group" aria-label="书房左侧有拖鞋，客厅右侧有地毯。抛出小鱼，看看塔塔会把它放在哪里。">
   <img class="rs-room" alt="" src="${image('木地板')}" draggable="false">
   <svg class="rs-aim" viewBox="0 0 1000 607" aria-hidden="true"><path vector-effect="non-scaling-stroke"/><ellipse cx="720" cy="300" rx="57" ry="30"/></svg>
   <div class="rs-shoes">${slipper}</div>
   <i class="rs-shade"></i><i class="rs-fishshade"></i>
   <div class="rs-cat" aria-hidden="true">${['蓄势','跃起','叼鱼','招手'].map(n=>`<img src="${image(n)}" alt="" draggable="false" hidden>`).join('')}</div>
   <div class="rs-fish"><img src="${it.mark}" alt="" draggable="false"></div>
   <button type="button" class="rs-mia" aria-label="摸摸睡着的喵喵"></button>
   <span class="rs-dream" hidden>呼噜噜…</span>
   <img class="rs-frame" src="${image('留座')}" alt="塔塔在沙发上举起爪子，请你坐下。" hidden>
   <img class="rs-frame" src="${image('呼噜')}" alt="两只猫挨着坐上你的膝盖，睡着了。" hidden>
  </div>`
  let C,mat,fish,feet,cat,shadow,shape,shade,dot,path,guide,photos,nap,dream,step,aim,drag,scratches,home,loc,speech,veil,burst
  const tips=[
   ['把鱼拖到地毯上，或点想扔的地方。','扔小鱼'],
   ['第一趟，端端正正地放在你手心。','再扔一次'],
   ['这回还差一点点。伸手去够门边的小鱼。','够一够'],
   ['勾到流苏啦。说好只扔三次哦。','最后一次'],
   ['塔塔在地毯边坐下了，鱼也在那儿。','自己去捡'],
   ['你一动，它就叼着小鱼往沙发跑。','跟上塔塔'],
   ['啪，啪。它给你留了个位置。','挨着它坐'],
   ['塔塔跑了三趟，成功把你遛到了沙发上。','再玩一回']
  ]
  const pt=(el,x,y)=>{el.style.left=x+'%';el.style.top=y+'%'}
  const mix=(a,b,t)=>a+(b-a)*t,blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
  const cut=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),smooth=t=>t*t*(3-2*t),hop=t=>Math.sin(t*Math.PI)
  function pounce(i,x,y,lift=0){
   if(shape!==i){
    shape=i;cat.dataset.pose=i
    Array.from(cat.children).forEach((n,j)=>{n.hidden=i!==j})
   }
   pt(cat,x,y-lift);pt(shadow,x,y-1)
   shadow.style.opacity=.34-lift*.014
  }
  function throwTo(x,y,z=0,angle=0){
   pt(fish,x,y-z);fish.style.transform='translate(-50%,-50%) rotate('+angle+'deg)'
   pt(shade,x,y+4);shade.style.opacity=Math.max(.1,.41-.012*z)
  }
  function guideAt(t){
   aim=t
   const [x,y]=home,[a,b]=t
   path.setAttribute('d','M'+10*x+' '+6.07*y+' Q'+(x+a)*5+' '+(Math.min(y,b)*6.07-155)+' '+a*10+' '+b*6.07)
   dot.setAttribute('cx',a*10);dot.setAttribute('cy',b*6.07)
  }
  function show(n){
   step=n;drag=null
   const throwing=[0,1,3].includes(n)
   mat.dataset.toss=throwing?'1':'0'
   photos.forEach((e,j)=>e.hidden=n!==6+j)
   guide.hidden=!throwing;guide.style.visibility=throwing?'visible':'hidden'
   fish.hidden=shade.hidden=n>=5
   nap.hidden=n>=6;dream.hidden=true
   home=n===2?[26,70]:n===4?[52,64]:n===3?[23,67]:[14,76]
   loc=n<2?[32,80]:n<4?[40,78]:n===4?[65,73]:[88,69]
   pounce(n>=2?3:0,...loc);throwTo(...home)
   pt(feet,...(n<3?[9,89]:n===3?[17,88]:n===4?[22,84]:[47,80]))
   if(throwing)guideAt(n===0?[70,55]:n===1?[66,74]:[76,50])
   if(n>=2&&!throwing&&n<=4)fish.classList.add('rs-reach');else fish.classList.remove('rs-reach')
   C.announce(...tips[n],n,7,n===7)
   speech=C.msg.firstChild?.textContent||''
  }
  function toss(){
   const n=step,a=home.slice(),b=aim.slice(),from=loc.slice()
   const drop=n===0?[14,76]:n===1?[26,70]:[52,64]
   const line=n===0?'一！':n===1?'二！':'三！'
   C.msg.textContent=line+'　嗖——'
   guide.style.visibility='hidden'
   const end=[drop[0]+10,drop[1]+7]
   C.animate(1480,f=>{
    const t=cut(f/.39),u=cut((f-.12)/.40),v=cut((f-.52)/.44)
    const [x,y]=blend(a,b,t)
    fish.hidden=shade.hidden=f>=.505&&f<.938
    if(f<.52)throwTo(x,y,17*hop(t)+2.6*hop(cut((f-.39)/.11)),310*t)
    if(f>=.938)throwTo(drop[0],drop[1],4*(1-cut((f-.938)/.062)))
    if(f<.52){
     const pos=blend(from,[b[0]-7,b[1]+7],smooth(u))
     pounce(u<.12||u>.94?0:1,...pos,10*hop(u))
    }else{
     const pos=blend([b[0]-7,b[1]+7],end,smooth(v))
     pounce(2,...pos,3*Math.abs(Math.sin(v*3*Math.PI)))
    }
   },()=>show(n===0?1:n===1?2:4))
  }
  function walk(){
   let n=step,a=n===4?[22,84]:[47,80],b=n===4?[47,80]:[76,70]
   C.animate(n===4?970:730,t=>{
    const [x,y]=blend(a,b,smooth(t))
    pt(feet,x,y-Math.abs(Math.sin(t*3*Math.PI))*1.7)
    feet.style.rotate=(6*Math.sin(t*4*Math.PI))+'deg'
    if(n===4){
     if(t<.42)return
     const u=cut((t-.42)/.58)
     fish.hidden=shade.hidden=true;cat.classList.add('rs-turn')
     pounce(2,...blend([48,70],[87,66],smooth(u)),9*hop(u))
    }
   },()=>{cat.classList.remove('rs-turn');show(n+1)})
  }
  function advance(){
   if(C.busy)return
   drag=null;dream.hidden=true
   if(step<2||step===3){toss();return}
   if(step===2){
    fish.classList.remove('rs-reach')
    C.animate(380,t=>{throwTo(...blend([26,70],[23,67],t),5*hop(t));pt(feet,...blend([9,89],[17,88],t))},()=>show(3))
   }else if(step===4||step===5)walk()
   else if(step===6)show(7)
  }
  function coords(e){
   const r=mat.getBoundingClientRect()
   return [(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]
  }
  function aimAt(e){
   const [x,y]=coords(e)
   guideAt([cut(x,53,78),cut(y,40,85)])
  }
  function bind(cx){
   C=cx
   const get=C.find
   mat=get('.rs-mat');fish=get('.rs-fish');feet=get('.rs-shoes');cat=get('.rs-cat');shadow=get('.rs-shade');shade=get('.rs-fishshade')
   guide=get('.rs-aim');path=get('.rs-aim path');dot=get('.rs-aim ellipse');photos=$$('.rs-frame',mat);nap=get('.rs-mia');dream=get('.rs-dream')
   nap.onclick=()=>{
    if(C.busy)return
    dream.hidden=false;dream.textContent=['呼噜噜…','翻个身…','开饭了？'][scratches%3]
    const say=['喵喵没醒。呼噜声大了点儿。','喵喵翻了半圈，爪子还揣着。','你只说了个「粮」字，耳朵就竖起来了。']
    C.msg.textContent=say[scratches++%3]
    clearTimeout(burst);const at=step;burst=setTimeout(()=>{if(C.valid()&&step===at&&!C.busy){dream.hidden=true;C.msg.textContent=speech}},2500)
   }
   mat.onpointerdown=e=>{
    if(e.target.closest('button')||C.busy||e.button!==0||!e.isPrimary||step===7)return
    mat.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,point:coords(e)}
    if(mat.dataset.toss==='1'&&drag.point[0]>=35)aimAt(e)
   }
   mat.onpointermove=e=>{if(!C.busy&&drag?.id===e.pointerId&&mat.dataset.toss==='1')aimAt(e)}
   mat.onpointercancel=()=>{drag=null}
   mat.onlostpointercapture=()=>{drag=null}
   mat.onpointerup=e=>{
    if(C.busy||drag?.id!==e.pointerId)return
    if(mat.dataset.toss==='1'&&coords(e)[0]>=35)aimAt(e)
    advance()
   }
  }
  function start(){clearTimeout(burst);scratches=0;cat.classList.remove('rs-turn');feet.style.rotate='0deg';show(0)}
  return {html,bind,start,step:advance,close(){clearTimeout(burst)}}
 }
})
})()
