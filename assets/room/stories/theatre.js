/* 三分勇气。单独绘制杯身和海鸥，取茶条只有按保存时写入一张图，输入不留在画本里。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const W=960,H=600,ink='#512e41',cream='#fff6da',teal='#126564',type='system-ui,"Microsoft YaHei","PingFang SC",sans-serif'
const orders=[
 ['柠檬茶','#fff276','#fcaa20','#a55908','#f8db52','我有个主意，能说说吗？'],
 ['葡萄汽水','#f3a0ff','#bf49d5','#672f97','#5144a5','上次那个笑话，我想再讲一遍。'],
 ['星星果茶','#ffd76a','#ff8551','#be4d3d','#7de0b3','给我留一号！']
]
const extra=['今晚我请客！','我想你了。','可以一起走走吗？','这件事，我想再试试。','让我先来！','今天就到这里。']
let ready
function images(it){
 if(!ready)ready=new Promise((ok,no)=>{
  const get=()=>Promise.all(window.RuyiTea.map(u=>new Promise((a,b)=>{let im=new Image();im.onload=()=>a(im);im.onerror=b;im.src=u}))).then(ok,no)
  if(window.RuyiTea)return get()
  const j=document.createElement('script');j.onload=get;j.onerror=no;j.src=it.scene['夜市果茶.js'];document.head.append(j)
 }).catch(e=>{ready=null;throw e})
 return ready
}
const bound=v=>Math.max(0,Math.min(1,v))
const paint=(k,f,s,w=4,p=null)=>{
 if(f){k.fillStyle=f;p?k.fill(p):k.fill()}
 if(s){k.strokeStyle=s;k.lineWidth=w;p?k.stroke(p):k.stroke()}
}
const path=(k,d,f,s,w)=>paint(k,f,s,w,new Path2D(d))
function oval(k,x,y,rx,ry,f,s,w=4){
 k.beginPath();k.ellipse(x,y,rx,ry,0,0,Math.PI*2);paint(k,f,s,w)
}
function box(k,x,y,w,h,r,f,s,t=4){
 k.beginPath();k.roundRect(x,y,w,h,r);paint(k,f,s,t)
}
function word(k,t,x,y,h,color=ink,weight=800,a='center',m=900){
 k.fillStyle=color;k.font=weight+' '+h+'px '+type;k.textAlign=a;k.textBaseline='middle';k.fillText(t,x,y,m)
}
function gradient(k,x,y,u,v,arr){
 const q=k.createLinearGradient(x,y,u,v);arr.forEach((c,i)=>q.addColorStop(i/(arr.length-1),c));return q
}
function spark(k,x,y,s,c='#fffbce'){
 k.save();k.translate(x,y);k.scale(s,s)
 path(k,'M0-18Q1-1 13 0Q1 2 0 18Q-2 1-13 0Q-1-1 0-18',c)
 k.restore()
}
function badge(k,n,x,y,s){
 k.save();k.translate(x,y);k.scale(s,s)
 if(n===0){
  oval(k,0,0,44,44,'#ffec6b',cream,6);oval(k,0,0,36,36,'#ffac18','#fffdc6',3)
  for(let i=0;i<8;i++){k.rotate(Math.PI/4);path(k,'M0 0L0 36',null,cream,3)}
  oval(k,0,0,6,6,cream)
  path(k,'M8-41Q13-70 42-49Q30-32 8-41','#86b447',cream,4)
 }else if(n===1){
  for(const [a,b]of [[-11,-20],[15,-24],[-27,2],[0,0],[26,1],[-15,23],[14,23],[2,43]]){
   oval(k,a,b,15,15,'#713d91',cream,4);oval(k,a-4,b-4,4,3,'#c677d6')
  }
  path(k,'M0-35Q-2-57 22-53M4-46Q27-75 45-53Q34-35 4-46','#75ad42',cream,4)
 }else{
  path(k,'M-8-42Q0-58 9-42L20-21L45-18Q59-15 48-2L30 16L35 39Q37 53 20 45L0 35L-23 46Q-37 51-35 37L-31 16L-49-2Q-61-16-42-18L-21-21Z','#ffda2f','#fff1a0',4)
  oval(k,-14,-1,3.6,5,ink);oval(k,14,-1,3.6,5,ink);path(k,'M-6 7Q0 15 6 7',null,ink,3)
  oval(k,-23,6,5,3,'#ffa564');oval(k,23,6,5,3,'#ffa564')
 }
 k.restore()
}
function bird(k,x,y,s,o=0){
 k.save();k.translate(x,y);k.scale(s,s)
 path(k,'M-34-8V9L-53 13M8-8V10L-11 14',null,ink,12)
 path(k,'M-34-8V9L-53 13M8-8V10L-11 14',null,'#ffae22',6)
 path(k,'M-63-92C-101-159-12-193 15-143Q32-121 32-96C61-84 61-57 110-43L85-36Q102-28 119-24C68-2-9 6-49-18Q-84-36-63-92Z','#fffaef',ink,6)
 path(k,'M-34-163C-3-175-32-178-21-185Q11-178-9-158','#fff8e6',ink,5)
 path(k,'M-49-31Q-11-7 96-28Q22 3-29-11','#f6d9bf')
 path(k,'M-55-120Q-25-113-11-123',null,ink,5)
 oval(k,-39,-114,6,5,ink);oval(k,-25,-101,13,6,'#ffc8a9')
 path(k,'M-62-114Q-99-121-108-105L-65-92Z','#ffc742',ink,5)
 path(k,'M-89-108Q-102-105-105-105',null,'#ed6a3b',6)
 k.save();k.translate(-65,-93);k.rotate(-o*.35)
 path(k,'M0-1L-31-8Q-26 4 0 7Z','#ff9a42',ink,4);k.restore()
 k.save();k.translate(11,-70);k.rotate(-o*1.48)
 path(k,'M-8 26C-53 14-26-60 16-30L93 15L63 15L87 29Q21 36-8 26Z','#9daac4',ink,6)
 path(k,'M37-14L84 12H60L80 25L27 26Q47 15 37-14','#424566')
 path(k,'M-7-24Q12-24 22-13',null,'#edf6ff',5);k.restore()
 k.restore()
}
const pts=[[-62,451],[-31,459],[2,452],[35,457],[65,446],[-53,421],[-19,426],[17,424],[51,414],[-1,393]]
function tumbler(k,n,level,f=1,phase=0){
 const [,c1,c2,c3,tube]=orders[n]
 const body='M-117 179Q0 143 117 179L91 464Q0 498-91 464Z',r=level/3
 const lid=bound(level-2.04)*1.05,y=445-r*252,t=phase*Math.PI
 k.save()
 oval(k,0,484,142,24,'#47233970');oval(k,0,484,97,12,'#fddb793b')
 path(k,body,'#fffafa44','#54243d',12)
 path(k,body,null,'#fff8d9',6)
 k.save();k.clip(new Path2D(body))
 const surface='M-143 '+y+' q58 '+(Math.sin(t*2)*21-10)+' 124 0 t155 0V490H-145Z'
 if(level>0){
  path(k,surface,gradient(k,0,y,0,480,[c1,c2,c3]))
  k.save();k.clip(new Path2D(surface))
  for(let i=0;i<31;i++){
   const x=((i*117+25)%183)-91,yy=y+((i*49+227+Math.sin(t)*13)%(483-y))
   oval(k,x,yy,2+i%4,2+i%4,'#fff8cf38','#fffcde98',1.7)
  }
  k.restore();oval(k,0,y,103+(445-y)*.05,15,c1+'ee','#fff7c6a0',3)
 }
 if(level>1){
  pts.forEach(([u,z],i)=>{
   const a=bound((level-1)*1.48-i*.046),h=173+(z-173)*a*a-Math.max(0,Math.sin((a-.8)*Math.PI*5))*5
   if(a>0){oval(k,u,h,14,14,n===0?'#eb8935':'#421e37',n===0?'#ffc956':'#743543',2.5);oval(k,u-4,h-5,4.9,3,'#fff6cc70')}
  })
 }
 path(k,'M-105 191L-78 455Q-80 465-67 459L-88 184Z','#fffbe66c')
 path(k,'M94 201L70 444',null,'#fff6c288',5)
 k.restore()
 oval(k,0,180,118,18,'#ffffff34','#fff1db',5)
 badge(k,n,0,310,1.28)
 if(level>2){
  k.save();k.globalAlpha=bound(lid*2.2);k.translate(0,-120*(1-bound(lid*1.4))**2)
  path(k,'M-127 181L-111 140Q0 101 111 140L127 181Z','#ffe4c7',ink,5)
  oval(k,0,140,111,18,cream,'#e8a985',4)
  box(k,-130,173,260,28,12,'#fff5e0',ink,4)
  oval(k,27,141,23,6,'#cb9470')
  k.save();k.translate(27,142-100*(1-bound(lid*1.9-.82)));k.rotate(.14)
  box(k,-14,-97,28,99,4,tube,ink,4);oval(k,0,-97,14,4,ink,tube,4);path(k,'M-8-85v74',null,'#fffed2b0',3);k.restore();k.restore()
 }
 if(level>0&&level<=1&&f<1){
  const u=bound(f*7)*(1-bound((f-.81)*6))
  if(u>0){
   path(k,'M46 -60Q35 63 35 '+y,null,c1,30*u);path(k,'M40 -60Q30 55 30 '+y,null,'#fff4b3',5*u)
   for(let i=0;i<7;i++){
    const b=(i*.148+f*1.4)%1
    oval(k,29+Math.cos(i*21)*b*89,y-Math.sin(Math.PI*b)*56,5*u,8*u,c1)
   }
  }
 }
 spark(k,-114,220,1.3);spark(k,88,356,.68)
 if(level===3){spark(k,135,133,1.24);spark(k,165,174,.7)}
 k.restore()
}
function sheet(k,pics,n,level,squawk,f=1,caw=-1){
 k.save();k.lineCap='round';k.lineJoin='round'
 k.drawImage(pics[0],0,0,W,H)
 k.save();k.translate(452,34);tumbler(k,n,level,f,f);k.restore()
 const g=caw===-1?0:Math.sin(caw*Math.PI)
 oval(k,743,512,111,16,'#36132980')
 bird(k,743,497-g*19,.92,squawk>3?.96:g)
 k.save();k.translate(181,402);k.rotate(-.08)
 box(k,-98,-75,202,169,14,'#35163280')
 box(k,-104,-84,205,167,14,cream,ink,5)
 box(k,-104,-84,205,59,12,'#ffae68',ink)
 word(k,'今日特调',0,-51,32)
 word(k,orders[n][0],-2,8,n===2?38:40)
 for(let i=0;i<3;i++)oval(k,(i-1)*39,55,12,12,i<Math.ceil(level)?'#fe795a':'#ebd4b3',ink,3)
 k.restore()
 if(squawk||level===3){
  let note=['报个码？','嘎','嘎嘎','嘎嘎嘎','四位齐了！'][squawk]
  k.save();k.translate(750,209-g*13);k.rotate(-.06)
  box(k,-108,-46,216,79,39,cream,ink,5)
  path(k,'M-34 30L-46 56L-7 30',cream,ink,5)
  word(k,note,0,-4,note.length>4?32:39);k.restore()
 }
 k.restore()
}
function receipt(pics,n,note,g){
 const e=document.createElement('canvas');e.width=1440;e.height=1920
 const k=e.getContext('2d');k.scale(1.5,1.5);k.lineCap='round';k.lineJoin='round'
 k.fillStyle=gradient(k,0,0,960,1280,['#ffd88f','#fb926c','#f3907a']);k.fillRect(0,0,W,1280)
 for(let i=0;i<60;i++)for(let j=0;j<45;j++)oval(k,22*j,22*i,2,2,'#fff9c383')
 box(k,63,55,853,1192,36,'#9b423c82')
 box(k,49,41,852,1190,36,'#fff8e9',ink,6)
 k.save();k.translate(86,77);k.scale(.8104,.8104);k.beginPath();k.roundRect(0,0,W,H,22);k.clip();sheet(k,pics,n,3,g);k.restore()
 k.save();k.translate(87,77);k.scale(.811,.811)
 box(k,0,0,W,H,22,null,ink,4);k.restore()
 word(k,'码 头 夜 市   /   贝 壳 舞 台',475,635,31,teal,800)
 word(k,'三分勇气，去冰',475,718,77)
 word(k,orders[n][0]+'   ·   珍珠一勺   ·   今晚有效',475,799,34,'#9b5632')
 k.setLineDash([12,12]);path(k,'M86 861H865',null,'#d7966d',3);k.setLineDash([])
 oval(k,50,861,17,17,'#f9aa72',ink,4);oval(k,901,861,17,17,'#fb936a',ink,4)
 box(k,340,838,272,49,24,'#ffd160',ink,3)
 word(k,'我想说的第一句',476,865,27)
 word(k,note,475,955,51,ink,800,'center',752)
 k.save();k.translate(250,1112);k.rotate(-.05)
 box(k,-154,-60,318,117,12,'#ffce9d',ink,4)
 word(k,'取茶码',-82,0,33);word(k,g===4?'4444':'0001',65,2,57)
 k.restore()
 if(g===4){
  k.save();k.translate(539,1108);k.rotate(-.23)
  oval(k,0,0,82,82,null,'#c54431',5);oval(k,0,0,74,74,null,'#c54431',2)
  word(k,'海 鸥',0,-22,33,'#c54431');word(k,'已签收',0,24,34,'#c54431')
  k.restore()
 }
 k.drawImage(pics[1],642,1050,204,204*pics[1].height/pics[1].width)
 return e
}
S.episodes.register({
 id:'three-sips',award:'dayTea',prize:'星星茶杯',motif:'勇气果茶',at:9,
 title:'调一杯勇气',label:'来调一杯勇气',replay:'再调一杯',ending:'第四个数字，送给愿意等你说完的人。',
 create(it){
  let C,k,pics=null,canvas,quick,menu,n=2,level=0,calls=0,field,slip,stamp,save,round=0,h=0,committed=false
  const html=`<div class="rt-stage">
    <canvas class="rt-board" width="1536" height="960" aria-hidden="true"></canvas>
    <button type="button" class="rt-splash" aria-label="点杯子，加入一分勇气"></button>
    <button type="button" class="rt-bird" aria-label="请海鸥报一位取茶码"></button>
    <div class="rt-loading">正在拉开遮阳篷……</div>
   </div>
   <div class="rt-menu" role="group" aria-label="选一种口味">${orders.map(([name],i)=>`<button type="button" data-tea="${i}" aria-pressed="false"><canvas width="130" height="130" aria-hidden="true"></canvas>${name}</button>`).join('')}</div>
   <div class="rt-bill" hidden>
    <label><span>第一句</span><input type="text" autocomplete="off" maxlength="22" aria-label="取茶条上想写的第一句话" spellcheck="false"></label>
    <button class="dk-link rt-change" type="button">换一句</button>
    <button class="dk-btn warm rt-save" type="button">${icon('save')} 存取茶条</button></div>`
  function draw(a=level,t=1,caw=-1){if(pics)sheet(k,pics,n,a,calls,t,caw)}
  function voice(birdCall=false){
   const message=[
    '挑个口味，点杯子。海鸥也在排队取茶哦。',
    '第一分，开口问好。轮到珍珠跳水了。',
    '第二分，想到哪说到哪。封上杯就出发。',
    '第三分，轮到你了。海鸥也想按四位取茶码。'
   ]
   const notes=['','海鸥报了一位数。','还剩两位！','三位了。等等，是不是少一位？','四位数凑齐！取茶条上会盖一枚海鸥章。']
   C.announce((birdCall||level===3&&calls===4)?notes[calls]:message[level],['倒果茶','加珍珠','封杯，去冰','再来一杯'][level],level,3,level===3)
  }
  function set(i){
   if(C.busy||!pics||level>0)return
   n=i;for(const a of menu)a.setAttribute('aria-pressed',String(Number(a.dataset.tea)===n))
   field.value=orders[n][5];draw();voice()
  }
  function step(){
   if(C.busy||!pics||level>=3)return
   for(const a of menu)a.disabled=true
   const before=level
   C.animate([850,780,635][level],t=>{const v=before+(before===2?t:1-Math.pow(1-t,1.35));draw(v,t)},()=>{
    level++;draw()
    if(level===3){slip.hidden=false;quick.hidden=true;stamp.disabled=true;stamp.setAttribute('aria-label','果茶已做好')}
    voice()
   })
  }
  function gull(){
   if(C.busy||!pics)return
   calls=Math.min(4,calls+1)
   C.animate(385,t=>draw(level,1,t),()=>{draw();voice(true)})
  }
  function start(){
   round++;level=0;calls=0;h=0;committed=false;slip.hidden=true;quick.hidden=false;stamp.disabled=false
   field.value=orders[2][5];save.innerHTML=icon('save')+' 存取茶条'
   stamp.setAttribute('aria-label','点杯子，加入一分勇气')
   for(const a of menu)a.disabled=!pics
   C.btn.disabled=!pics
   if(pics)set(2);else voice()
  }
  function bind(c){
   C=c;canvas=C.find('.rt-board');quick=C.find('.rt-menu');menu=[...quick.querySelectorAll('button')];stamp=C.find('.rt-splash')
   k=canvas.getContext('2d');k.scale(1.6,1.6)
   slip=C.find('.rt-bill');field=C.find('.rt-bill input');save=C.find('.rt-save')
   stamp.onclick=step;C.find('.rt-bird').onclick=gull
   menu.forEach((a,i)=>{
    a.onclick=()=>set(i);const m=a.querySelector('canvas').getContext('2d');m.lineCap='round';m.lineJoin='round'
    badge(m,i,65,67,1.04)
   })
   C.find('.rt-change').onclick=()=>{field.value=extra[h++%extra.length];field.focus({preventScroll:true})}
   field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();field.blur()}}
   save.onclick=()=>{
    if(!pics||level!==3||committed)return
    const txt=field.value.replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g,'').trim()||orders[n][5]
    const session=round,logo=calls===4
    const out=receipt(pics,n,txt,calls)
    committed=true
    out.toBlob(b=>{
     if(!C.valid()||round!==session)return
     committed=false
     if(!b){C.msg.textContent='没能保存，请重试。';return}
     S.saveFile(b,'如衣_取茶条_'+orders[n][0]+(logo?'_海鸥签收':'')+'.png')
     save.textContent='已保存'
     setTimeout(()=>{if(C.valid()&&round===session)save.innerHTML=icon('save')+' 存取茶条'},950)
    },'image/png')
   }
   images(it).then(a=>{if(C.valid()){pics=a;canvas.dataset.ready='1';C.find('.rt-loading').hidden=true;start()}})
   .catch(()=>{if(C.valid())C.find('.rt-loading').textContent='窗口还没开。可以先去读后面的故事。'})
  }
  return {html,bind,start,step,close(){pics=null;round++;field.value=''}}
 }
})
})()