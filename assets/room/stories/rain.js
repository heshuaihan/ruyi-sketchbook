/* 面包房门口。水面取自本篇画稿，位移随每次落脚扩散，允许随手重叠。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const W=960,H=600,pi=Math.PI,col=['#e7494e','#f5b62c','#488e71','#fff4ed'],ink='#573436'
const shoes=['小红靴','小黄靴','大绿靴','小白脚'],who=['小松果','星期一','松鼠爸爸','纽扣兔']
const lines=['小松果跳了起来。','星期一溅了自己一脸水。','爸爸说，慢点儿！自己跳得最高。','邮差的袜子呢？它没穿呀。']
const auto=[[296,218],[510,169],[662,315],[453,370]], xy=(x,a,b)=>Math.max(a,Math.min(x,b)),sq=x=>x*x
let ready
function load(it){
 if(!ready)ready=new Promise((ok,bad)=>{
  const get=()=>Promise.all(window.RuyiRain.map(src=>new Promise((resolve,reject)=>{const a=new Image();a.onload=()=>resolve(a);a.onerror=reject;a.src=src}))).then(ok,bad)
  if(window.RuyiRain){get();return}
  const j=document.createElement('script');j.onload=get;j.onerror=bad;j.src=it.scene['水花邮票.js'];document.head.append(j)
 }).catch(e=>{ready=null;throw e})
 return ready
}
function ellipse(k,x,y,a,b,f,s,w=2){
 k.beginPath();k.ellipse(x,y,a,b,0,0,2*pi)
 if(f){k.fillStyle=f;k.fill()}
 if(s){k.strokeStyle=s;k.lineWidth=w;k.stroke()}
}
function path(k,d,c,s,b=2){
 const p=new Path2D(d)
 if(c){k.fillStyle=c;k.fill(p)}
 if(s){k.lineWidth=b;k.strokeStyle=s;k.stroke(p)}
}
function caption(k,str,x,y,h,color,align='center',weight=800){
 k.font=weight+' '+h+'px "Microsoft YaHei","PingFang SC",sans-serif';k.textAlign=align;k.fillStyle=color;k.fillText(str,x,y)
}
function print(k,x,y,j,r=1,rot=0){
 k.save();k.translate(x,y);k.rotate(rot);k.scale(r,r*.86)
 if(j===2)k.scale(1.25,1.18)
 for(const f of [-1,1]){
  k.save();k.translate(f*23,f*6);k.scale(f,1);k.rotate(.2)
  k.lineJoin='round';k.lineCap='round'
  if(j===3){
   path(k,'M-14 14 C-23 4-11-15-3-13 Q6-15 15-3 Q24 14 10 17 Q-1 14-8 17 Q-13 17-14 14Z',col[j],ink,2.5)
   for(const t of [-1,0,1])ellipse(k,t*13,-25+5*Math.abs(t),5.7,8,'#ffa2a2',ink,2)
   ellipse(k,1,4,11,8,'#ffabab')
  }else{
   const sole='M-12 11 C-9-3-21-4-18-21 C-16-40 12-36 16-25 C23-10 12-2 14 10 Q2 14-12 11 Z M-12 17 Q1 19 13 15 L13 25 C11 36-8 35-12 28Z'
   path(k,sole,col[j],ink,2.6)
   if(j===1){
    for(let n=0;n<5;n++)ellipse(k,9*Math.cos(1.257*n),-14+8*Math.sin(1.257*n),4,4,'#fffce7')
    ellipse(k,0,-14,5,5,'#be6139')
   }else if(j===0)path(k,'M0-19 C-9-29-17-14 0-7 C19-14 9-30 0-19Z','#fffce7')
   else path(k,'M-10-2L-2 2M-11-13L-1-8M-8-22L-2-19M4 1L10-2M4-9L12-13M4-20L9-23',null,'#fff5ca',2.8)
   path(k,'M-8 24Q1 27 9 22',null,'#fff5cb',2.4)
  }
  k.restore()
 }
 k.restore()
}
function splash(k,x,y,t,j){
 k.save();k.translate(x,y)
 for(let s=0;s<3;s++){
  let p=xy(1.2*t-s*.13,0,1),a=35+197*p
  if(!p)continue
  k.globalAlpha=(1-p)*.85
  ellipse(k,0,0,a,a*.49,null,'#1b6792',4)
  ellipse(k,0,-2,a,a*.49,null,'#fffcec',4)
 }
 for(let i=0;i<27;i++){
  let a=i*2.4,p=t*(1.43+i%3*.13)
  if(p>1)continue
  let d=26+p*(54+i*3.7),v=34+37*(i%4),h=4*v*p*(1-p),b=5+i%5
  k.save();k.translate(Math.cos(a)*d,Math.sin(a)*d*.51-h);k.rotate(Math.cos(a)*.93)
  k.globalAlpha=(1-p*p)*.98;ellipse(k,0,0,b*.59,b*1.22,i%5===0?col[j]:'#a8e9ff','#fffbe6',2.5)
  k.restore()
 }
 k.restore()
}
function postage(k,im,i,x,y,order){
 // 圆孔、面值和边线始终留在相纸范围内。
 k.save();k.translate(x,y)
 const edge=i===3?'#cc7671':col[i]
 k.shadowColor='#69293555';k.shadowBlur=11;k.shadowOffsetY=6
 k.fillStyle='#fffcf0';k.fillRect(0,0,352,476);k.shadowColor='transparent'
 for(let t=0;t<4;t++){
  const w=t<2?352:476,h=t<2?16:22
  for(let n=0;n<h;n++){
   const a=(n+.5)*w/h;ellipse(k,t<2?a:(t===2?0:352),t<2?(t===0?0:476):a,5.5,5.5,'#fadaad')
  }
 }
 k.fillStyle=edge;k.fillRect(20,20,312,371)
 k.drawImage(im,26,26,300,359)
 ellipse(k,68,341,31,31,'#fffbea',edge,4)
 print(k,68,341,i,.5,-.15)
 caption(k,who[i],25,447,40,ink,'left')
 caption(k,'0'+order,330,449,40,edge,'right',900)
 k.restore()
}
function sheet(play,pics,marks,lucky){
 const c=document.createElement('canvas');c.width=1728;c.height=1816
 const k=c.getContext('2d')
 k.fillStyle='#fff8e9';k.fillRect(0,0,1728,1816)
 k.drawImage(play,40,40,1648,1030)
 k.fillStyle='#fadaad';k.fillRect(40,1070,1648,555)
 marks.forEach(({j},i)=>postage(k,pics[j+1],j,90+399*i,1108,i+1))
 caption(k,lucky?'踩到太阳啦！':'哇！又是星期一！',64,1755,70,ink,'left')
 caption(k,lucky?'晒一晒，四双脚就都干了。':'奶油邮局  ·  雨后首日封',766,1751,41,'#13716f','left')
 k.drawImage(pics[5],1374,1652,302,131)
 return c
}
S.episodes.register({
 id:'return-monday',award:'dayRain',prize:'水花邮票',motif:'黄靴小雨滴',at:11,title:'来踩一场雨',label:'来踩一场雨',replay:'再去踩一场雨',ending:'周一的面包房不营业。有谁要一起去踩水吗？',
 create(it){
  let C,play,k,pics,marks=[],j=0,frame=0,lucky=false,source,staging,usePicks,save,active,settled
  const html=`<div class="rm-mat">
   <canvas width="1728" height="1080" tabindex="0" role="button" aria-label="点水面留下脚印，也可以按空格跳进水洼"></canvas>
   <div class="rm-load">等一等，雨快停了……</div></div>
   <div class="rm-bar" role="group" aria-label="选一双脚">${who.map((t,i)=>`<button type="button" data-foot="${i}" aria-label="${t}的${shoes[i]}"><canvas width="130" height="98" aria-hidden="true"></canvas><span>${shoes[i]}</span></button>`).join('')}</div>
   <div class="rm-keep" hidden><button class="dk-btn warm rm-save" type="button">${icon('save')} 保存邮票</button><a class="dk-link rm-post" href="#/mine/post/monday">${icon('dkmail')} 给下周一的我</a></div>`
  function draw(t=Infinity){
   if(!pics||!C.valid())return
   const moving=C.reduce.matches?[]:marks.filter(a=>t-a.at<915),r=play.width/W
   k.save();k.scale(r,r)
   k.drawImage(pics[0],0,0,W,H)
   if(moving.length){
    // 只重采样波纹附近的水面，静止时直接使用高清原稿。
    const field=source.data,buf=staging.tmp.data,ctx=staging.ctx,gw=source.width
    for(let a of moving){
     const p=xy((t-a.at)/915,0,1),wave=35+210*p
     const left=xy((a.x-wave-52)|0,0,W),top=xy((a.y-wave*.5-27)|0,0,H)
     const right=xy((a.x+wave+52)|0,0,W),btm=xy((a.y+wave*.5+27)|0,0,H)
     if(p<.99){
      for(let iy=top;iy<btm;iy++)for(let ix=left;ix<right;ix++){
       let dx=ix-a.x,dy=2*(iy-a.y),d=Math.sqrt(dx*dx+dy*dy)||1,q=(d-wave)/40
       if(Math.abs(q)>1.22)continue
       const shift=(1-p)*8*Math.cos(7*q)*Math.exp(-3*q*q)/d
       const src=4*(xy(Math.round(ix+shift*dx),0,gw-1)+gw*xy(Math.round(iy+shift*dy),0,H-1)),dest=4*(ix+gw*iy)
       buf[dest]=field[src];buf[dest+1]=field[src+1];buf[dest+2]=field[src+2];buf[dest+3]=xy((1.22-Math.abs(q))*470,0,255)
      }
      ctx.putImageData(staging.tmp,0,0,left,top,right-left,btm-top)
      k.drawImage(staging.c,left,top,right-left,btm-top,left,top,right-left,btm-top)
      buf.fill(0,4*top*gw,4*btm*gw)
     }
     splash(k,a.x,a.y,p,a.j)
    }
   }
   for(const a of marks){
    const p=C.reduce.matches?1:xy((t-a.at)/310,0,1)
    k.save();k.translate(a.x,a.y)
    ellipse(k,0,1,67,30,'#fcfcff38','#fffbdc',2.7)
    ellipse(k,0,5,82,38,null,'#fffbdcac',2)
    k.shadowColor='#49376273';k.shadowBlur=6;k.shadowOffsetY=4
    print(k,0,-9,a.j,1.25+.36*Math.sin(p*pi),a.roll)
    if(lucky&&a.star){
     k.translate(58,-30)
     path(k,'M0-24Q4-2 19 0Q3 3 0 24Q-4 2-20 0Q-3-3 0-24Z','#ffcf40','#fff9da',3.5)
    }
    k.restore()
   }
   k.restore()
   if(moving.length&&t<Infinity)frame=requestAnimationFrame(draw)
   else settled=true
  }
  function record(){
   cancelAnimationFrame(frame);settled=true;draw()
   return sheet(play,pics,marks,lucky)
  }
  function choose(n,text){
   j=n;active=marks.length===4
   usePicks.forEach((b,i)=>{
    const used=marks.some(a=>a.j===i)
    b.setAttribute('aria-pressed',String(i===j))
    b.classList.toggle('rm-done',used)
    b.lastElementChild.textContent=used?who[i]:shoes[i]
   })
   C.find('.rm-keep').hidden=!active
   C.announce(text,active?'再跳一回':shoes[j]+'，跳！',marks.length,4,active)
  }
  function stomp(x,y){
   if(!pics)return
   x=xy(x,127,833);y=xy(y,126,475)
   // 脚尖靠近朝阳时保留这个小彩蛋。反复踩同一个点，脚印排开一点。
   let star=Math.hypot(x-375,y-470)<81
   const hit=(u,v)=>marks.some(a=>a.j!==j&&sq((a.x-u)/145)+sq((a.y-v)/101)<1)
   if(hit(x,y)){
    outer:for(let d=112;d<530;d+=38)for(let t=.25;t<6.4;t+=.42){
     const u=x+d*Math.cos(t),v=y+.88*d*Math.sin(t)
     if(u>124&&u<836&&v>113&&v<478&&!hit(u,v)){x=u;y=v;break outer}
    }
   }
   let i=j,mark={j,x,y,roll:Math.cos(x*2+y)*.32,star,at:performance.now()},past=marks.findIndex(a=>a.j===i)
   if(past<0)marks.push(mark)
   else marks[past]=mark
   lucky=marks.some(a=>a.star)
   cancelAnimationFrame(frame);settled=false;draw(C.reduce.matches?Infinity:mark.at)
   const id=who.findIndex((_,idx)=>!marks.some(a=>a.j===idx))
   choose(id<0?(i+1)%4:id,id<0?(lucky?'踩到太阳啦！邮票也晒干了。':'四个朋友都来啦。换双鞋，还能再踩。'):star?'哎呀，你踩到太阳了！':lines[i])
  }
  const step=()=>stomp(...auto[j])
  function bind(cx){
   C=cx;play=C.find('.rm-mat canvas');k=play.getContext('2d')
   usePicks=[...C.el.querySelectorAll('[data-foot]')];save=C.find('.rm-save')
   usePicks.forEach((b,i)=>{
    print(b.querySelector('canvas').getContext('2d'),65,49,i,1.12,-.2)
    b.onclick=()=>{if(pics)choose(i,who[i]+'准备好啦，点一点水面。')}
   })
   play.onclick=e=>{
    if(!e.detail){step();return}
    let r=play.getBoundingClientRect()
    stomp(W*(e.clientX-r.left)/r.width,H*(e.clientY-r.top)/r.height)
   }
   play.onkeydown=e=>{
    if(![' ','Enter','ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault();e.stopPropagation()
    if(e.key===' '||e.key==='Enter'){if(!e.repeat)step()}
    else usePicks[(j+(e.key==='ArrowLeft'?3:1))%4].click()
   }
   save.onclick=()=>{
    if(!active||!pics)return
    const before=save.innerHTML
    record().toBlob(b=>{
     if(!b||!C.valid())return
     S.saveFile(b,lucky?'如衣_水花邮票_踩到太阳.png':'如衣_水花邮票.png')
     save.textContent='已保存'
     setTimeout(()=>{if(C.valid())save.innerHTML=before},1150)
    },'image/png')
   }
   C.find('.rm-post').onclick=()=>popup.close()
   load(it).then(a=>{
    if(!C.valid())return
    const c=document.createElement('canvas');c.width=W;c.height=H
    const ctx=c.getContext('2d',{willReadFrequently:true})
    ctx.drawImage(a[0],0,0,W,H);source=ctx.getImageData(0,0,W,H)
    staging={c,ctx,tmp:ctx.createImageData(W,H)}
    pics=a;C.find('.rm-load').hidden=true;play.dataset.ready='1';C.btn.disabled=false;start()
   }).catch(()=>{if(C.valid())C.find('.rm-load').textContent='水面还没载入。先去看故事吧。'})
  }
  function start(){
   cancelAnimationFrame(frame);marks=[];lucky=false
   C.btn.disabled=!pics
   choose(0,'点哪里，就跳到哪里。四双脚印能换一套邮票。');draw()
  }
  function close(){cancelAnimationFrame(frame);pics=null;staging=null;source=null}
  return {html,bind,start,step,close}
 }
})
})()