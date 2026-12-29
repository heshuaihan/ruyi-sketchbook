/* 《本次列车开往星期八》的一次放飞。
   风筝从手边放远，纸结沿一根柔软的绳子摆动。没有读秒和失败判定。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
let preload
function coast(it){
 if(!preload)preload=new Promise((resolve,reject)=>{
  const ready=()=>Promise.all(['shore','sign'].map(k=>new Promise((ok,bad)=>{
   let a=new Image()
   a.onload=()=>ok(a);a.onerror=bad;a.src=window.RuyiCoast[k]
  }))).then(resolve,reject)
  if(window.RuyiCoast){ready();return}
  const script=document.createElement('script')
  script.src=it.scene['海边.js'];script.onload=ready;script.onerror=reject;document.head.append(script)
 })
 return preload
}
const pi=Math.PI,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,curve=t=>.5-.5*Math.cos(pi*t)
const gold='#ffe586',white='#fffced',pen='#47263b',deep='#654042'
function path(k,d,c,s,b){
 const p=new Path2D(d)
 if(c){k.fillStyle=c;k.fill(p)}
 if(s){k.lineWidth=b;k.strokeStyle=s;k.stroke(p)}
}
function label(k,t,x,y,size,col=pen,weight=800,align='center'){
 k.font=weight+' '+size+'px "Microsoft YaHei","PingFang SC",sans-serif';k.textAlign=align;k.fillStyle=col;k.fillText(t,x,y)
}
function bokeh(k,x,y,r,fill){
 k.beginPath();k.arc(x,y,r,0,2*pi);k.fillStyle=fill;k.fill()
}
function tie(k,x,y,a,s,red=false){
 k.save();k.translate(x,y);k.rotate(a);k.scale(s,s)
 const f=red?'#fe7858':'#ffe37b',line=red?'#853733':'#995934'
 if(red)path(k,'M0 2Q-5 20-19 25L-9 24L-8 31Q4 18 1 3M1 3Q12 26 32 19L26 13Q15 16 5 2','#ff8964',line,2)
 path(k,'M0 -2Q-18 -20-21 -11Q-25 0-22 11Q-18 16 0 5Q17 19 22 11Q25 0 22 -10Q17 -17 0 -2Z',f,line,2)
 path(k,'M-20 -9L-4 -2M5 -2L18 -10M-20 5Q-14 3-8 3M10 3L19 5',null,'#fff8ca',2)
 path(k,'M-5 -4Q0 -8 5 -4L4 5Q1 7-4 5Z',red?'#ffa56c':'#ffbe51',line,1.8)
 k.restore()
}
function kite(k,x,y,s,a){
 k.save();k.translate(x,y);k.rotate(a);k.scale(s,s)
 k.shadowColor='#66353352';k.shadowBlur=12;k.shadowOffsetY=6
 path(k,'M0 -142Q94 -66 119 -35Q31 79 0 132Q-87 13-119 -34Z','#ffeab0',pen,4)
 k.shadowColor='transparent'
 const color=k.createLinearGradient(-50,-130,63,123)
 color.addColorStop(0,'#81f2ea');color.addColorStop(.43,'#20aec7');color.addColorStop(1,'#2167a7')
 path(k,'M0 -133L110 -34 0 120 -110 -32Z',color)
 path(k,'M0 -130L108 -34 0 121Z','#15328122')
 path(k,'M-107 -34L-1 -132 108 -34 -106 -34Z','#ebeaff29')
 path(k,'M0 -142L0 131M-118 -34Q0 -47 119 -35',null,'#b17a3a',6)
 path(k,'M-2 -142L-1 131M-118 -35Q3 -48 119 -36',null,'#ffe4ac',3.5)
 path(k,'M-62 -10C-60 -41-21 -39-5 -24C18 -1 41 -9 43 -20Q38 -29 30 -31Q44 -39 53 -29Q64 -39 75 -36Q76 -28 57 -19C48 30 -29 48 -53 14Q-28 14-22 6Q-39 10-57 -2Z','#fffdf5')
 bokeh(k,-43,-18,3.2,deep)
 path(k,'M-32 -49Q-35 -75-51 -65Q-54 -60-46 -58L-38 -56Z M-28 -50Q-23 -86-12 -77Q-7 -73-14 -67Z',white)
 for(let [xx,yy] of [[0,-142],[119,-35],[0,132],[-119,-34]]){bokeh(k,xx,yy,7,'#83412c');bokeh(k,xx-1,yy-1,5,'#ffc358');bokeh(k,xx-2,yy-2,2,white)}
 tie(k,0,132,.09,1.18,true);k.restore()
}
function slip(k,x,y,a,index){
 k.save();k.translate(x,y);k.rotate(a)
 k.shadowColor='#4426386b';k.shadowBlur=14;k.shadowOffsetY=6
 path(k,'M-77 -73H76V52L58 72H-77Z','#fff0ac','#9b623e',2)
 k.shadowColor='transparent'
 path(k,'M58 72L58 52L76 52Z','#ffbc58','#c5895b',1.7)
 path(k,'M-76 -72H74V-47H-76Z','#ffdd77')
 k.save();k.translate(-4,-10);k.rotate(.14);k.scale(.238,.238)
 path(k,'M0 -132L-125 -40L0 128L126 -40Z M0 128L0 -132M-125 -40L126 -40M0 128Q-69 104-31 165L0 128Q73 91 31 161L0 128M-53 -10Q-38 -36-10 -13Q32 12 38 -11L26 -23L46 -20L58 -34L51 -11C42 41 -65 33 -53 -10Z',null,'#866044',7)
 k.restore()
 label(k,index===0?'上周日':'今天',0,51,24,'#885039')
 k.restore()
}
function twinkle(k,x,y,r,a){
 k.save();k.translate(x,y);k.scale(r,r);k.globalAlpha=a
 path(k,'M0 -18Q0 -1 13 0Q0 1 0 18Q-1 1-13 0Q-1 -1 0-18Z','#fff9dc','#e68b37',1)
 k.restore()
}
// 24 个绳段使用定长约束。以固定步长积分，标签页恢复时不追算离开的时间。
class Tail{
 constructor(x,y){this.nodes=Array.from({length:25},(_,i)=>({x:x+i*14,y:y+i*3,dx:0,dy:0}))}
 update(x,y,f){
  const ns=this.nodes
  ns[0].x=x;ns[0].y=y
  const old=ns.map(n=>[n.x,n.y])
  for(let j=1;j<ns.length;j++){
   const n=ns[j],gust=f*2-j*.28
   n.x+=n.dx*.94+.52+.14*Math.cos(gust);n.y+=n.dy*.94+.14+.32*Math.sin(gust)
  }
  for(let k=0;k<10;k++){
   ns[0].x=x;ns[0].y=y
   for(let i=1;i<ns.length;i++){
    const a=ns[i-1],b=ns[i],dx=b.x-a.x,dy=b.y-a.y
    const factor=1-14.2/(Math.hypot(dx,dy)||1),correction=i===1?1:.5
    b.x-=dx*factor*correction;b.y-=dy*factor*correction
    if(i!==1){a.x+=dx*factor*.5;a.y+=dy*factor*.5}
   }
  }
  for(let i=1;i<ns.length;i++){const n=ns[i];n.dx=clamp(n.x-old[i][0],-8,8);n.dy=clamp(n.y-old[i][1],-6,6)}
 }
 draw(k){
  const ns=this.nodes
  k.beginPath();k.moveTo(ns[0].x,ns[0].y)
  for(const n of ns.slice(1))k.lineTo(n.x,n.y)
  k.strokeStyle='#fff6ce';k.lineWidth=3;k.stroke()
  for(let i=3;i<=24;i+=3)tie(k,ns[i].x,ns[i].y,Math.atan2(ns[i].y-ns[i-1].y,ns[i].x-ns[i-1].x),.77)
 }
}
const table=[
 ['两张便签，两个空位。点一张，或拖到线上。','先系一张'],
 ['还差最后一张。','系好最后一个'],
 ['一、二……这次等她一起数。','三！放飞'],
 ['往上拖，放长一点线。','再放一段'],
 ['拖动调整风筝的位置，挑个喜欢的角度。','按下快门'],
 ['八个星期天，一起飞起来了。','再放一次']
]
S.episodes.register({
 id:'eighth-day',award:'dayKite',prize:'星期八车票',motif:'鲸鱼风筝',at:10,title:'风把改天吹来了',label:'把改天系到风筝上',replay:'再去海边放风筝',ending:'下一班，早上六点。别忘了那把小铲子。',
 create(it){
  const html=`<div class="rs-flight"><canvas width="1536" height="960" tabindex="0" aria-label="风筝和纸结。用下方按钮操作，飞起来后可用方向键移动，按回车拍照。"></canvas>
   <button type="button" class="dk-btn rs-save" hidden>${icon('save')} 存明信片</button></div>`
  let C,canvas,k,shore,sign,frame,step,born,last,elapsed,paper,pulling,fold,pieces,kx,ky,targetX,targetY,tail,tied,shot,saveBtn,settle=0
  const notes=[[624,416,-.09],[804,419,.14]]
  const anchors=Array.from({length:8},(_,i)=>[334+i*75,214+Math.sin(i*.76+.1)*48])
  function background(g){
   if(shore)g.drawImage(shore,0,0,960,600)
   else {g.fillStyle='#d19fd7';g.fillRect(0,0,960,600)}
  }
  function drawPaper(g){
   g.save()
   g.beginPath();g.moveTo(233,315)
   for(const [x,y]of anchors)g.lineTo(x,y)
   g.quadraticCurveTo(898,194,938,161)
   g.strokeStyle='#fff8dc';g.lineWidth=4.2;g.stroke()
   for(let i=0;i<8;i++){
    let [x,y]=anchors[i]
    if(i<6+tied)tie(g,x,y,Math.cos(i*.76)*.39,1.13)
    else{g.setLineDash([5,8]);g.lineWidth=3.5;g.strokeStyle=white;g.beginPath();g.arc(x,y,28,0,2*pi);g.stroke();g.setLineDash([])}
   }
   kite(g,195,195,1.03,-.23)
   for(let i of [0,1]){
    if(pieces.has(i))continue
    let [x,y,a]=notes[i]
    if(i===paper){
     if(pulling){x=pulling[0];y=pulling[1]}
     if(fold){
      const [endX,endY]=anchors[tied+6]
      x=mix(fold.from[0],endX,fold.f);y=mix(fold.from[1],endY,fold.f)-hop(fold.f)*55
      if(fold.f>.74)tie(g,x,y,.2,1.12)
      else{g.save();g.translate(x,y);g.scale(1-fold.f*.68,1-fold.f*.91);slip(g,0,0,a+fold.f,i);g.restore()}
      continue
     }
    }
    slip(g,x,y,a,i)
   }
   if(step<2){g.fillStyle='#362046c9';g.beginPath();g.roundRect(32,491,239,64,29);g.fill();label(g,'已系好  '+(tied+6)+' / 8',152,535,32,white,700)}
   else{twinkle(g,332,135,1.2,1);twinkle(g,840,291,1,1)}
   g.restore()
  }
  const hop=t=>Math.sin(t*pi)
  function pose(){
   let still=C.reduce.matches||step===5
   return {x:kx,y:ky,s:step<4?.74:.586,a:-.21+(still?0:Math.sin(elapsed*1.5)*.075)}
  }
  const baseP=({x,y,s,a})=>[x-132*s*Math.sin(a),y+132*s*Math.cos(a)]
  function fly(g,small=false){
   const P=pose()
   const [x,y]=baseP(P)
   g.save()
   g.beginPath();g.moveTo(80,612);g.quadraticCurveTo(x*.57,414,x,y)
   g.strokeStyle='#69423e8f';g.lineWidth=3.4;g.stroke()
   g.strokeStyle='#fffcea';g.lineWidth=2.4;g.stroke()
   if(!tail){tail=new Tail(x,y);for(let i=0;i<48;i++)tail.update(x,y,elapsed)}
   tail.draw(g);kite(g,P.x,P.y,P.s,P.a)
   if(!small){
    for(let i=0;i<6;i++)twinkle(g,[92,336,829,805,653,510][i],[332,74,297,68,356,110][i],.53,.7+.25*Math.cos(elapsed*3+i))
   }
   g.restore()
  }
  function paint(){
   if(!C.valid())return
   k.save();k.setTransform(canvas.width/960,0,0,canvas.height/600,0,0);k.lineCap='round';k.lineJoin='round'
   background(k)
   if(step<3)drawPaper(k)
   else fly(k,step===5)
   k.restore()
  }
  function running(t){
   frame=0
   if(!C.valid()||step<3||step===5||C.reduce.matches)return
   const dt=clamp((t-last)*.001,0,.05)
   last=t
   if(dt>0&&!C.busy&&!document.hidden){
    elapsed+=dt;settle+=dt
    while(settle>=1/60){
     kx+=(targetX+5*Math.sin(elapsed*2)-kx)*.165
     ky+=(targetY+8*Math.sin(elapsed*1.3)-ky)*.165
     if(tail)tail.update(...baseP(pose()),elapsed)
     settle-=1/60
    }
    paint()
   }
   frame=requestAnimationFrame(running)
  }
  function tracking(){
   cancelAnimationFrame(frame);frame=0;last=performance.now()
   if(C.reduce.matches){kx=targetX;ky=targetY;tail=null;paint();return}
   if(step>=3&&step<5)frame=requestAnimationFrame(running)
  }
  function move(x,y){
   targetX=clamp(x,122,538);targetY=clamp(y,125,286)
   if(C.reduce.matches){kx=targetX;ky=targetY;tail=null;paint()}
  }
  function enter(n){
   step=n;paper=-1;pulling=fold=null
   saveBtn.hidden=n!==5
   C.announce(...table[n],n,5,n===5)
   paint();tracking()
  }
  function foldUp(i,start){
   paper=i;pulling=null
   C.animate(545,t=>{fold={from:start||notes[i],f:curve(t)};paint()},()=>{pieces.add(i);tied++;enter(tied)})
  }
  function launch(n,x,y){
   const prevX=kx,prevY=ky
   step=n;targetX=x;targetY=y
   C.animate(n===3?1020:820,t=>{
    const z=curve(t)
    kx=mix(prevX,x,z);ky=mix(prevY,y,z)-(n===3?37:18)*hop(z)
    if(tail){for(let i=0;i<3;i++)tail.update(...baseP(pose()),elapsed+t)}
    paint()
   },()=>{tail=null;enter(n)})
  }
  function snap(){
   cancelAnimationFrame(frame)
   // 先让整串纸结进入镜头，再把当前摆位定格在同一张卡上。
   kx=targetX;ky=targetY;tail=null;enter(5)
   if(!sign||!shore){C.msg.textContent='海风还没到齐。稍等一会儿再拍一张吧。';enter(4);return}
   shot=document.createElement('canvas');shot.width=1920;shot.height=1376
   const g=shot.getContext('2d')
   g.fillStyle='#fff7e6';g.fillRect(0,0,shot.width,shot.height)
   g.drawImage(canvas,36,34,1848,1155)
   g.save();g.translate(0,1190)
   g.strokeStyle='#f0bd89';g.lineWidth=2;g.setLineDash([10,10]);g.beginPath();g.moveTo(68,31);g.lineTo(1530,31);g.stroke()
   label(g,'星期八   ·   海湾站',64,127,67,pen,850,'left')
   label(g,'今天用不着「改天」了。',782,123,46,'#13686a',700,'left')
   g.drawImage(sign,1570,30,285,126);g.restore()
   canvas.width=1664;canvas.height=1039
   k.setTransform(1,0,0,1,0,0);k.fillStyle='#60758f';k.fillRect(0,0,1664,1039)
   k.save();k.translate(715,520);k.rotate(-.036);k.shadowColor='#22172a77';k.shadowBlur=21
   k.drawImage(shot,-664,-476,1328,952);k.restore()
  }
  function advance(){
   if(C.busy)return
   if(step<2){foldUp(pieces.has(0)?1:0);return}
   if(step===2){launch(3,276,289);return}
   if(step===3){launch(4,398,173);return}
   if(step===4)snap()
  }
  function point(e){
   let b=canvas.getBoundingClientRect()
   return [clamp((e.clientX-b.left)/b.width)*960,clamp((e.clientY-b.top)/b.height)*600]
  }
  function bind(cx){
   C=cx;canvas=C.find('canvas');k=canvas.getContext('2d');saveBtn=C.find('.rs-save')
   saveBtn.onclick=()=>{
    if(!shot||step!==5)return
    const prev=saveBtn.innerHTML
    shot.toBlob(b=>{
     if(!b||!C.valid())return
     S.saveFile(b,'如衣_星期八_海湾站.png')
     saveBtn.textContent='已留一份'
     setTimeout(()=>{if(C.valid())saveBtn.innerHTML=prev},1300)
    },'image/png')
   }
   let id=null
   canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||C.busy||step===5)return
    id=e.pointerId;canvas.setPointerCapture(id)
    const [x,y]=point(e)
    if(step<2){const j=x>713?1:0;paper=pieces.has(j)?1-j:j;pulling=[x,y];paint()}
    if(step===4)move(x,y)
   }
   canvas.onpointermove=e=>{
    if(C.busy||id!==e.pointerId)return
    const [x,y]=point(e)
    if(step<2&&paper>=0){pulling=[x,y];paint()}
    if(step===4)move(x,y)
   }
   canvas.onpointerup=e=>{
    if(C.busy||id!==e.pointerId)return
    id=null
    const [x,y]=point(e)
    if(step<2&&paper>=0)foldUp(paper,pulling)
    else if(step===2)advance()
    else if(step===3)launch(4,clamp(x,162,530),clamp(y,126,214))
    else if(step===4)move(x,y)
   }
   canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(id!==e.pointerId)return;id=null;paper=-1;pulling=null;paint()}
   canvas.onkeydown=e=>{
    if(![' ','Enter','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
    e.preventDefault();e.stopPropagation()
    if(C.busy)return
    if(e.key==='Enter'||e.key===' '){advance();return}
    if(step===3){advance();return}
    if(step!==4)return
    const dir={ArrowLeft:[-23,0],ArrowRight:[23,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key]
    move(targetX+dir[0],targetY+dir[1])
   }
   coast(it).then(([a,b])=>{if(C.valid()){shore=a;sign=b;if(step!==5)paint()}}).catch(()=>{if(C.valid())C.msg.textContent='海湾图板暂时没有载入，仍可继续阅读漫画。'})
   C.reduce.addEventListener('change',tracking)
  }
  function close(){cancelAnimationFrame(frame);C.reduce.removeEventListener('change',tracking);shot=null}
  function start(){
   cancelAnimationFrame(frame);elapsed=0;settle=0;tail=null;shot=null
   canvas.width=1728;canvas.height=1080
   pieces=new Set();tied=0;kx=targetX=191;ky=targetY=311;enter(0)
  }
  return {html,bind,start,step:advance,close}
 }
})
})()
