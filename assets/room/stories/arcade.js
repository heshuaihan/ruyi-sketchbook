/* 海港游艺厅。小鸭、海豹、抓钩、摩天轮和票根为独立的矢量道具，离线可用。 */
;(()=>{
'use strict'
const S=window.RuyiDesk,M=S?.episodes
if(!M)return
const coral='#ff796e',ink='#552b43',cream='#fff6d8'
const span=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const lerp=(v,a,b)=>span((v-a)/(b-a)),ease=t=>t*t*(3-2*t)
const stars=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,c,extras='')=>`<path d="${d}" fill="${c}" ${extras}/>`
const group=(x,y,a,d,s=1,sy=s)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s} ${sy})">${d}</g>`
const dot=(x,y,r,c,extras='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extras}/>`
const ellipse=(x,y,w,h,c,extras='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" ${extras}/>`
const box=(x,y,w,h,r,c,extras='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extras}/>`
const line=(d,c,w=5,more='')=>path(d,'none',`stroke="${c}" stroke-width="${w}" ${more}`)
const name=(x,y,m,size,c,extra='')=>`<text x="${x}" y="${y}" fill="${c}" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="${size}" font-weight="800" text-anchor="middle" ${extra}>${m}</text>`
const glint=(x,y,r,c=cream,a=0)=>group(x,y,a,path('M0-19Q2-2 15 0Q2 2 0 19Q-2 2-15 0Q-2-2 0-19Z',c),r/18)
const star=(x,y,r,c,a=0)=>group(x,y,a,path('M0-18L5-6L18-5L9 4L11 16L0 10L-11 16L-9 4L-18-5L-5-6Z',c,'stroke="'+ink+'" stroke-width="2.8"'),r/18)
const coats=['#9de5d6','#e6b6f2','#ffc3d6','#accdf8'],lights=[['烟花糖','#412061','#fd7c8b','#ffdc6f','#fff7c8','#633685'],['薄荷冰','#1d3762','#36cdc4','#85fada','#fffad7','#2a7f9b'],['蓝莓汽水','#221c55','#876ce0','#ef9bea','#fff4dc','#555ac3']]
function defs(j=0){
 const [,sky,light,gold,shine,blue]=lights[j]
 const grad=(id,a,b,c,hor=false)=>`<linearGradient id="cg${id}" x2="${hor?'100':'0'}%" y2="${hor?'0':'100'}%"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`
 return '<defs>'+grad('duck','#fff390','#ffca39','#f08928')+grad('bill','#ffb654','#ff8232','#ed5b28')+grad('foot','#ffe251','#ff9d3c','#ee5a21')+grad('sky',sky,blue,light)+grad('bay',blue,sky,'#1d193c')+grad('body','#ff888e','#e95078','#cd3863')+grad('steel','#9b97b6','#fff6e9','#a99bbe',true)+grad('floor','#ffbdb6','#ffdcc5','#ffadb9')+grad('glass','#5e3f82','#c573ab','#f4b5b5')+grad('star',shine,gold,light)+grad('scarf','#82e5ec','#41b5e4','#377fc7')+grad('stick','#ffe0cd','#f0504e','#ca294d')+
  `<radialGradient id="cgglow"><stop stop-color="${shine}"/><stop offset=".28" stop-color="${gold}" stop-opacity=".83"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
  <clipPath id="cginner"><rect x="44" y="30" width="872" height="430" rx="32"/></clipPath>
  <clipPath id="cgvista"><rect x="43" y="43" width="874" height="388" rx="23"/></clipPath></defs>`
}
const pen='stroke="'+ink+'" stroke-width="5.8"'
function seal(j,blink=0,back=false){
 const color=coats[j]
 let body=path('M-86 4C-84-84 77-96 88 1C121 33 114 64 76 49C51 80-56 83-75 50C-108 67-123 32-86 4Z',color,pen)
 body+=ellipse(-28,-44,22,6,'#fff','opacity=".41" transform="rotate(-12 -28 -44)"')
 if(back)return body+path('M0 17C-34 1-45 34 0 47C43 26 30 1 0 17Z','#fa83a3',pen)+path('M0 62C-27 51-39 80 0 74Q48 78 27 62Q16 57 0 62Z',color,pen)
 return body+ellipse(0,14,31,19,'#fff9ed','opacity=".69"')+
  [-1,1].map(i=>ellipse(i*37,-6,7,8,'#482444')+ellipse(i*50,9,10,6,'#fb92ab')+line(`M${21*i} 11l${8*i}-2m${-7*i} 8l${9*i} 3`,ink,3)).join('')+
  ellipse(0,3,8,5,ink)+line('M0 5C0 18-16 19-16 12M0 5C0 18 16 19 16 12',ink,4)+
  (blink?glint(75,-62,22):'')
}
function duck(turn=0,flap=0){
 // A half-turn passes through a side view. Move beak, seam, eyes and tail around the body.
 const side=Math.sin(Math.PI*turn),z=Math.cos(Math.PI*turn),front=z<=0,face=z<-.72?-z:Math.abs(z)
 const w=1-side*.12,offset=side*73,sgn=front?1:-1
 const tail=group(-offset+(front?-15:0),87,-34*side,path('M-23-20Q13-33 24-6C36 17-9 27-22 10Q-31-2-23-20Z','url(#cgduck)',pen))
 const feet=[-1,1].map(i=>group(i*40*w+side*17,88,i*8,path('M-38 7Q-48-25-25-24Q-12-45 3-28Q29-42 31-16Q47 6 27 22Q-5 36-38 7Z','url(#cgfoot)',pen))).join('')
 const body=group(0,40,0,ellipse(0,0,77,66,'url(#cgduck)',pen),1+side*.11,1)
 const wing=i=>group(i*71*w-10*side,30,i*(12+flap),path('M10-27Q47 21 9 35C-11 41-40 14-14-25Z','url(#cgduck)',pen),.94,1)
 const eyes=[-1,1].map(i=>{
  const x=i*45*face+offset,y=-44
  if(i===1&&z>-.5)return ''
  return group(x,y,0,dot(0,0,13,'#412339')+dot(-4,-4,4,'#fff2c1')+line(i===1?'M-14-10L15-18':'M-15-18L14-10',ink,6)+ellipse(i*16,17,13,7,'#fc9969','opacity=".65"'))
 }).join('')
 const head=path('M-88-29C-93-125 91-135 89-30C93 26-89 25-88-29Z','url(#cgduck)',pen)+
  line('M-63-67Q-51-83-30-84','#fff4ac',6)+
  line('M'+(-side*77)+'-89q14 26 0 93','#db883d',2.6,'stroke-dasharray="3 6"')+
  path('M-6-95Q-29-139-53-119Q-27-120-16-94M5-96C27-144 54-128 51-116Q33-123 18-95','#ffdb3a',pen)
 const scarf=front?group(offset,4,0,path('M-69-3Q-24 8 69-3Q61 22 0 53Q-35 38-69-3Z','url(#cgscarf)',pen)+star(0,22,20,'#ffdc4c'),Math.max(.26,-z),1):
  group(-offset,11,0,path('M-71-12Q0 2 71-12Q67 12 9 5C49 15 37 46 0 10C-31 39-50 19-11 5Q-70 11-71-12Z','url(#cgscarf)',pen)+dot(0,7,10,'#55bfe0',pen)+star(0,37,19,'#269ed1',-9),Math.max(.26,z),1)
 const bill=group(offset+side*13,-18,-5*side,path('M-46 3C-26-20-7-9 0-15C12-9 25-19 46 3Q48 21 0 10Q-49 20-46 3Z','url(#cgbill)',pen)+line('M-35 4Q0-3 35 4','#a24823',3),.5+.5*face,1)
 return (front?tail:feet)+wing(1)+body+wing(-1)+scarf+group(0,0,0,head,w,1)+
 (z<.28?eyes+bill:'')+(front?feet:tail)
}

function skyline(j,f=1,sealPass=false){
 const [,sky,light,gold,shine,blue]=lights[j]
 let art=box(0,0,960,435,0,'url(#cgsky)')
 art+=stars(61,i=>dot((97*i+23)%925,12+(17*i*i+37*i)%230,1.2+(i%3)*.6,i%6===0?gold:'#fff','opacity=".74"'))
 art+=glint(252,137,17,shine)+glint(884,90,16,shine)+glint(442,68,9,gold)
 art+=stars(49,i=>{const h=27+((i*17)%21)*3+(i%13===1?42:0),x=i*20;return box(x,304-h,19,h,2,i%2?sky:'#312844')+stars(3,k=>box(x+6,312-h+k*12,6,4,1,k%2?gold:light))})
 art+=box(0,305,960,130,0,'url(#cgbay)')
 art+=stars(75,i=>line('M'+((i*129+33)%950)+' '+(309+(i*i*73+5*i)%120)+'h'+(4+(i*71)%44),i%4?blue:gold,3.2,'opacity=".83"'))
 art+=path('M461 301Q539 218 617 302Q695 218 773 301Q850 218 929 301H969V247H458Z',sky)+
 line('M458 248H941',cream,5)+line('M461 301Q539 218 617 302Q695 218 773 301Q850 218 929 301',gold,4)
 // Light travels out from the hub into each spoke.
 let wheel=line('M-56 136L0 0L57 136',ink,13)+line('M-56 136L0 0L57 136',light,6)
 for(const r of [114,103,51])wheel+=dot(0,0,r,'none','stroke="'+(f>.8?gold:'#b0a6bf')+'" stroke-width="3"')
 wheel+=stars(18,i=>{
  const a=20*i+f*9,r=114,rad=(a-90)*Math.PI/180
  return group(0,0,a,line('M0 0V-113','#cd9baf',2)+line('M0 0V-'+Math.round(r*f),shine,2.6)+dot(0,-r,4,f>.77?shine:blue))+
    group(Math.cos(rad)*r,Math.sin(rad)*r,0,line('M0 0v9',ink,3)+box(-9,8,18,15,4,i%3?light:gold,'stroke="#562948" stroke-width="2"')+box(-6,10,12,6,2,shine))
 })
 wheel+=dot(0,0,15,light)+dot(0,0,9,shine)+dot(0,0,150*f,'url(#cgglow)','opacity=".48"')
 art+=group(726,180,0,wheel,.94)
 if(f>.55){
  art+=group(483,124,-8,stars(12,i=>group(0,0,i*30,line('M0-25v-23',i%2?light:cream,4)+dot(0,-60,3,gold))),ease(lerp(f,.55,1)))
  art+=group(131,215,3,stars(11,i=>group(0,0,i*33,line('M0-14v-17',i%2?shine:gold,3))),ease(lerp(f,.6,1)))
 }
 art+=path('M0 379L960 347V448H0Z',sky)+line('M-11 381L946 349',gold,5)+line('M-11 399L946 367',light,5)
 art+=group(315,282,5,duck(1,-21),1.14)
 if(sealPass)art+=group(519,336,-5,seal(0,1),1.04)
 art+=glint(144,115,29,gold)+glint(181,161,15)+glint(550,293,19,gold)+glint(837,311,23,shine)
 return art
}
const svg=(body,j=0,h=598)=>`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="${h*2}" viewBox="0 0 960 ${h}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${defs(j)}${body}</svg>`
function ticket(j,f,guest,sealPass){
 const [,sky,light,gold,shine]=lights[j]
 const outer=box(8,8,944,582,45,cream)+box(24,24,912,550,34,'none','stroke="'+sky+'" stroke-width="4"')+
  box(38,38,884,397,29,sky)+'<g clip-path="url(#cgvista)">'+skyline(j,f,sealPass)+'</g>'+
  box(69,57,218,49,25,cream)+name(178,91,'海 港 摩 天 轮',26,sky)+
  line('M650 446v120',sky,3,'stroke-dasharray="5 11"')+
  name(210,510,'小鸭年卡',57,sky)+name(207,550,'海湾游艺厅    /    19:00',22,sky)+
  name(495,495,guest?esc(guest):'陪它等灯的人',29,sky)+line('M374 511H614',light,4)+
  name(496,548,sealPass?'带一位海豹朋友':'每晚都能坐头排',22,sky)+
  group(778,502,-5,box(-109,-39,218,78,14,'none','stroke="'+sky+'" stroke-width="3"')+name(0,-4,'NO. 0012',29,sky)+name(0,25,'如衣的画本',21,sky))+
  dot(24,454,15,sky)+dot(936,454,15,sky)+star(874,473,21,gold,17)
 return svg(outer,j)
}
const aimPoint=570
function cabBack(){
 let layer=box(0,0,960,598,26,'url(#cgbody)')+
  box(22,8,916,478,45,'#96345c',pen)+box(32,18,896,455,42,'#ffdf9a',pen)+box(44,30,872,430,32,'url(#cgglass)',pen)
 layer+=stars(16,i=>dot(85+i*52.6,20,8,'#fffad1','stroke="#bc593f" stroke-width="1.7"'))
 layer+='<g clip-path="url(#cginner)">'+line('M81 408V45H880V414','#ea8fb1',5)+path('M0 440L143 378H841L950 439V484H0Z','#e695a5')
 for(const [x,y,r]of [[108,165,23],[748,132,22],[821,221,14],[311,206,11],[137,209,10],[605,102,12]])layer+=glint(x,y,r)
 layer+=group(152,341,-8,seal(1),1.08)+group(364,349,4,seal(2),1.03)+group(814,324,-4,seal(3),1.16)+group(714,391,4,seal(2),1.02)
 layer+=group(230,380,-7,seal(0),1.21)+group(391,436,8,seal(3),1.13)+group(92,448,-5,seal(2),1.2)+group(861,451,-9,seal(1),1.23)
 layer+=ellipse(584,441,118,13,'#752747','opacity=".32"')+'</g>'
 layer+=box(11,475,938,107,31,'url(#cgfloor)',pen)+
  ellipse(221,542,81,28,ink)+ellipse(221,534,70,21,'url(#cgsteel)',pen)+ellipse(221,534,42,13,'#271e34')+
  box(376,496,225,64,18,'#462f57','stroke="#a53d66" stroke-width="4"')
 return layer
}
const hook=(x,y,open,degrees)=>{
 const claw=[-1,1].map(i=>{
  const d='M'+(i*19)+' 5Q'+(i*(95+open*28))+' 69 '+(i*(38+open*41))+' 108'
  return line(d,'#432d4a',18)+line(d,'#babcd3',11)+line(d,'#fff4e9',3)
 }).join('')
 return line('M'+x+' 30V'+y,ink,15)+line('M'+x+' 30V'+y,'#a79cac',9,'stroke-dasharray="3 4"')+
  group(x,y,degrees,line('M0 0v66','#4b344e',14)+line('M0 0v66','#cdcbdd',7)+claw+box(-38,-35,76,48,13,'url(#cgsteel)',pen)+line('M-35-2h70','#685569',4)+box(-22,-48,44,15,4,'url(#cgsteel)',pen)+dot(0,-18,8,coral,pen))
}
const base=cabBack()
function machine(x,y,xDuck,yDuck,turn,tilt,fold,tip,ready,busy,sneak,push){
 let detail=base+'<g clip-path="url(#cginner)">'
 if(!busy){
  detail+=line('M'+x+' 167V325',ready?'#96ffe5':'#fff7d8',5,'stroke-dasharray="5 10"')
 }
 detail+=group(xDuck,yDuck,tilt,duck(turn,Math.abs(tilt)*1.3),.94)
 detail+=hook(x,y,1-fold,tip)
 if(!busy){
  detail+=dot(493,350,33,'none','stroke="#fff2db" stroke-width="6" stroke-dasharray="6 11"')
  if(ready)detail+=glint(x,224,26,'#9dffdc')
 }
 if(sneak)detail+=path('M231 298C172 256 202 232 231 255C252 221 277 259 231 298Z','#ff6474',pen)+glint(284,252,23)
 detail+=path('M40 32H171L44 306Z M203 33H243L43 410V362Z M908 210V315L836 458H790Z','#fff','opacity=".13"')+'</g>'
 const sx=221+((x-470)/363)*52
 detail+=line('M221 534L'+sx+' 467',ink,28)+line('M221 534L'+sx+' 467','#c7b0bd',14)+dot(sx,465,47,'url(#cgstick)',pen)+ellipse(sx-17,448,12,8,'#fff1d4')+
 path('M103 483L76 509L103 535M336 483L364 509L336 535','none','stroke="'+ink+'" stroke-width="11"')+
 name(489,540,busy?'别眨眼':ready?'拨翅膀':sneak?'我也去':'左右移',32,ready?'#87ffe5':cream)+
 ellipse(753,536,99,31,'#8e4641',pen)+box(665,501+push,176,43-push,20,'#e58131',pen)+ellipse(753,500+push,88,31,'#ffd34a',pen)+ellipse(710,487+push,18,5,'#fffbdc')+
 name(753,510+push,'下爪',28,ink)
 return svg(detail)
}

M.register({
 id:'let-go-duck',motif:'星星小鸭',at:10,award:'dayDuck',prize:'小鸭年卡',title:'给小鸭转个身',
 label:'借你一枚星星币，试着拨一下',replay:'回来陪它看灯',
 ending:'游艺厅又多了一位想看灯的客人。小鸭旁边，还能坐下一只小海豹。',
 create(){
 const html=`<div class="rc-bay">
 <div class="rc-case" tabindex="0" role="group" aria-label="娃娃机。点击或横向拖动对准位置，也可以用左右方向键和空格下爪。"></div>
 <div class="rc-drops">
 <button type="button" class="rc-left" aria-label="左移一格">◀</button>
 <button type="button" class="rc-hint">帮我瞄准</button>
 <button type="button" class="rc-right" aria-label="右移一格">▶</button>
 </div>
 <div class="rc-pass" hidden>
 <div class="rc-colors">${lights.map(([label,sky,col],i)=>`<button type="button" data-color="${i}" aria-pressed="false"><i style="background:${col}"></i>${label}</button>`).join('')}</div>
 <div class="rc-flex"><label>持卡人 <input class="rc-name" maxlength="16" autocomplete="off" placeholder="陪它等灯的人" type="text"></label>
 <button class="dk-link rc-save" type="button">${icon('save')} 保存年卡</button></div></div>
 </div>`
 let C,area,bar,fields,guest,get,save,idx,step,x,sneak,hit,streak,drag,loading,serial=0
 const ready=()=>Math.abs(x-494)<=37||Math.abs(x-643)<=37
 const identify=()=>x<410?(Math.abs(x-231)<68?'海豹':'左边'):x>716?'右边':Math.abs(x-aimPoint)<36?'头顶':ready()?'翅膀':'旁边'
 const currentName=()=>{
   const raw=guest.value.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim()
   return Array.from(raw).slice(0,7).join('').replace(/[\uD800-\uDFFF]/gu,'')
 }
 function toggle(){
  for(const b of fields.querySelectorAll('button[data-color]'))b.setAttribute('aria-pressed',String(+b.dataset.color===idx))
 }
 function showCard(){if(step===3){toggle();area.innerHTML=ticket(idx,1,currentName(),sneak)}}
 function redrop(line){
  step=ready()?1:0
  bar.hidden=false;fields.hidden=true
  C.announce(line||(step?'爪尖对准翅膀了。按下小黄钮。':'点玻璃或左右拖，把虚线对准小鸭的翅膀。'),'下爪',step,3)
  area.innerHTML=machine(x,81,aimPoint,325,0,0,0,0,ready(),false,sneak,0)
  area.dataset.place=identify()
 }
 function aim(v){
  if(step>=2||C.busy)return
  x=span(Math.round(v),111,849)
  redrop()
 }
 function assist(){
  if(C.busy||step>=2)return
  const start=x
  C.animate(480,t=>{x=start+(494-start)*ease(t);area.innerHTML=machine(x,81,aimPoint,325,0,0,0,10*Math.sin(2*t*Math.PI),false,true,sneak,0)},()=>{x=494;redrop()})
 }
 function lower(){
  if(step>=2||C.busy)return
  const place=identify()
  hit=ready()
  const lift=place==='头顶',brush=place==='海豹',direction=x<aimPoint?1:-1
  let success=hit||lift
  C.msg.textContent=hit?'轻轻地，拨一下……':lift?'咦，怎么真夹中了？':'爪尖慢慢落下……'
  C.animate(success?1940:1260,t=>{
   const down=ease(lerp(t,.03,.35)),up=ease(lerp(t,.5,.8)),spin=ease(lerp(t,.44,.82))
   const wobble=Math.sin((t-.5)*Math.PI*5)*lerp(t,.5,.58)*(1-lerp(t,.63,1))
   const phase=lift?142:hit?171:184
   const y=81+phase*(down-up)
   const sway=7*wobble,fold=ease(lerp(t,.31,.49))-ease(lerp(t,.69,.94))
   const tilt=success?direction*(Math.sin(spin*Math.PI)*15-4*wobble):0
   const turn=success?spin:0
   const motion=lift?103*(ease(lerp(t,.49,.67))-lerp(t,.72,.87)**2)+11*Math.sin(Math.PI*lerp(t,.87,.99)):hit?14*Math.sin(spin*Math.PI):0
   const xx=x+(hit?direction*16*Math.sin(Math.PI*spin):0)
   area.innerHTML=machine(xx,y,aimPoint+(hit?direction*13:0)*Math.sin(Math.PI*spin),325-motion,turn,tilt,fold,sway,false,true,sneak||brush&&t>.45,12*span(1-t*6))
  },()=>{
   if(!success){
    if(brush)sneak=true
    streak++
    redrop(brush?'小海豹也想去！年卡上给它留个位置。':streak<2?'差一点点。试试对准白色虚线圈。':'想请人帮忙的话，试试「帮我瞄准」。')
    return
   }
   step=2;bar.hidden=true
   C.announce(lift?'夹起来……又坐回去了！正好能看见灯。':'转过来啦，原来它长这样！','七点，亮灯',2,3)
  })
 }
 function illuminate(){
  step=3;area.classList.add('rc-print')
  area.setAttribute('aria-label','小鸭年卡。可在下方选择灯光颜色、填上持卡人、保存。')
  C.animate(1270,t=>{area.innerHTML=ticket(idx,ease(t),currentName(),sneak)},()=>{
   showCard();fields.hidden=false
   C.announce(sneak?'两位客人都坐上了头排。':'每天这一趟，年卡管够。','再抓一次',3,3,true)
  })
 }
 function advance(){if(!C.busy){if(step===2)illuminate();else if(step<2)lower()}}
 function saveCard(){
  if(loading||C.busy||step!==3)return
  loading=true
  const id=++serial,card=ticket(idx,1,currentName(),sneak),img=new Image(),filename='如衣_小鸭年卡_'+lights[idx][0]+(sneak?'_海豹同行':'')+'.png'
  const finish=ok=>{
   if(id!==serial||!C.valid())return
   loading=false
   save.textContent=ok?'已留一份':'请再试一次'
   setTimeout(()=>{if(id===serial&&C.valid())save.innerHTML=icon('save')+' 保存年卡'},1500)
  }
  img.onload=()=>{
   if(id!==serial||!C.valid())return
   try{
    const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=1196
    canvas.getContext('2d').drawImage(img,0,0)
    canvas.toBlob(blob=>{if(!C.valid()||id!==serial)return;if(blob)S.saveFile(blob,filename);finish(!!blob)},'image/png')
   }catch{finish(false)}
  }
  img.onerror=()=>finish(false)
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(card)
 }
 function bind(cx){
  C=cx;get=C.find
  area=get('.rc-case');bar=get('.rc-drops');fields=get('.rc-pass');guest=get('.rc-name');save=get('.rc-save')
  get('.rc-left').onclick=()=>aim(x-35)
  get('.rc-right').onclick=()=>aim(x+35)
  get('.rc-hint').onclick=assist
  save.onclick=saveCard
  guest.oninput=showCard
  fields.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{idx=+b.dataset.color;showCard()})
  const point=e=>{const r=area.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*598/r.height]}
  area.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||C.busy||step>=3)return
   const [px,py]=point(e)
   if(step===2||py>446&&px>628){advance();return}
   let stick=py>439&&px<385
   area.setPointerCapture(e.pointerId);drag={id:e.pointerId,px,x,stick,moved:false}
   if(!stick)aim(px)
  }
  area.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.id||C.busy)return
   const dx=point(e)[0]-drag.px
   if(Math.abs(dx)>6)drag.moved=true
   aim(drag.stick?drag.x+dx*2.5:drag.px+dx)
  }
  area.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return
   if(!drag.moved&&drag.stick)aim(x+(drag.px<221?-35:35))
   drag=null
  }
  area.onlostpointercapture=area.onpointercancel=()=>{drag=null}
  area.onkeydown=e=>{
   if(![' ','Enter','ArrowLeft','ArrowRight'].includes(e.key)||step===3)return
   e.preventDefault();e.stopPropagation()
   if(e.key==='ArrowLeft'||e.key==='ArrowRight')aim(x+(e.key==='ArrowLeft'?-35:35))
   else if(!e.repeat)advance()
  }
 }
 function start(){
  serial++;idx=0;hit=sneak=loading=false;streak=0;step=0;x=366;drag=null;guest.value=''
  save.innerHTML=icon('save')+' 保存年卡'
  area.classList.remove('rc-print')
  area.setAttribute('aria-label','娃娃机。点击或横向拖动，键盘可用左右方向键和空格下爪。')
  redrop()
 }
 function close(){drag=null;serial++;guest.value=''}
 return {html,bind,step:advance,start,close}
 }
})
})()