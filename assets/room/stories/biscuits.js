/* 原画跑了！在同一张纸上开一家自己的面包房。
   照片只在当前弹窗内解码，合影导出后仍由读者自己选择是否保留。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const names=['喵喵','塔塔','橘皮','猫耳包','我的照片'],flavors=['芝麻吐司','鱼松奶油卷','橘子吐司','小小餐包','店长推荐']
const pen='#552b29',mint='#116a63',clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),left=80,top=233,sw=1640,sh=805
let packs=null
function boxes(it){
 if(!packs)packs=new Promise((ok,no)=>{
  const read=()=>Promise.all(window.RuyiLoaves.map(url=>new Promise((yes,err)=>{const item=new Image();item.onload=()=>yes(item);item.onerror=err;item.src=url}))).then(ok,no)
  if(window.RuyiLoaves){read();return}
  const js=document.createElement('script');js.src=it.scene['开张.js'];js.onload=read;js.onerror=no;document.head.append(js)
 }).catch(err=>{packs=null;throw err})
 return packs
}
function say(c,str,x,y,h,width,color=pen,angle=0){
 c.save();c.fillStyle=color;c.font='850 '+h+'px "Microsoft YaHei","PingFang SC",sans-serif';c.textAlign='center'
 c.translate(x,y);c.rotate(angle);c.fillText(str,0,0,width);c.restore()
}
function dot(c,x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()
}
function shade(c,on=true){
 c.shadowColor=on?'#5c26061f':'transparent';c.shadowOffsetY=on?10:0;c.shadowBlur=on?16:0
}
function sign(c,x,y,angle,name){
 c.save();c.translate(x,y);c.rotate(angle)
 const n=Math.min(530,190+Math.max(2,Array.from(name).length-1)*53)
 c.beginPath();c.roundRect(-n/2,-60,n,120,26)
 c.fillStyle='#ffdf80';c.strokeStyle=pen;c.lineWidth=7;shade(c);c.fill();shade(c,false);c.stroke()
 c.setLineDash([6,8]);c.beginPath();c.lineWidth=2;c.roundRect(-n/2+11,-49,n-22,98,18);c.stroke()
 dot(c,-n/2+34,0,8,pen);dot(c,n/2-34,0,8,pen)
 say(c,name,0,20,56,n-112)
 c.restore()
}
S.episodes.register({
 id:'living-bakery',motif:'猫耳吐司',title:'开一家纸上面包房',at:10,label:'用这张纸开面包房',replay:'再开家面包房',prize:'猫耳吐司',award:'dayBake',ending:'你的面包房今天卖什么？铺好画纸，等一等。',
 create(it){
  let C,canvas,g,assets,shop,choices,file,save,frame,slots,mode,user=null,pending=0,pointer=null,o,z,flavor,ph,artist
  const html=`<div class="rb-table">
    <canvas class="rb-paper" width="1800" height="1370" aria-label="画纸预览。用下方按钮选择店员，选照片后可拖动照片，或用方向键移动。" tabindex="0"></canvas>
    <span class="rb-loading">正在把纸铺平……</span>
   </div>
   <div class="rb-flex"><label class="rb-heading">店名 <input type="text" maxlength="12" value="今日现烤" class="rb-name" aria-label="面包房店名，最多十二个字" autocomplete="off"></label><button class="dk-btn warm rb-save" type="button" hidden>${icon('save')} 存开业照</button></div>
   <div class="rb-choices" role="group" aria-label="最多选两位，再点一次取消">${names.slice(0,4).map((s,i)=>`<button type="button" class="rb-staff" data-i="${i}" aria-pressed="false"><img alt="" width="88" height="72"><b>${s}</b></button>`).join('')}
    <button class="rb-local" type="button" aria-pressed="false">${icon('dkcam')}选照片</button>
   </div>
   <input type="file" accept="image/jpeg,image/png,image/webp" class="rb-file" hidden>
   <div class="rb-crop" hidden><label>缩放<input class="rb-scale" type="range" min="100" max="500" step="1" value="100"></label><button class="dk-link rb-center" type="button">居中</button><button type="button" class="dk-link rb-remove">移走照片</button></div>
   <small class="rb-note">照片只在本页处理。<a target="_blank" rel="noopener" href="${esc(DB.desk.paper.bakery)}">打印纸店面 · A4 拼贴册</a></small>`
  const title=()=>Array.from(shop.value.trim()).slice(0,12).join('')||'今日现烤'
  function crop(){
   let scale=Math.min(sw/user.width,sh/user.height)*z
   const w=user.width*scale,h=user.height*scale
   const dx=Math.abs(w-sw)*.5,dy=Math.abs(h-sh)*.5
   o.x=clamp(o.x,-dx,dx);o.y=clamp(o.y,-dy,dy)
   g.save();g.beginPath();g.roundRect(left,top,sw,sh,37);g.clip()
   const a=left+(sw-w)*.5+o.x,b=top+(sh-h)*.5+o.y
   g.beginPath();g.roundRect(a,b,w,h,34);g.clip()
   g.drawImage(user,a,b,w,h);g.restore()
  }
  function draw(){
   if(!C.valid()||!assets)return
   g.fillStyle='#fff6e3';g.fillRect(0,0,1800,1370)
   g.drawImage(assets[0],32,22,1736,1158)
   if(user)crop()
   else{
    g.save()
    if(!slots.length){
     const a=assets[4]
     g.globalAlpha=.15;g.drawImage(a,694,250,412,375);g.globalAlpha=1
     say(g,'店 员 招 募 中',900,729,93,860,pen,-.045)
     say(g,'包 吃    ·    包 住    ·    包 摸 摸',900,851,53,1000,mint,-.045)
    }
    slots.forEach((idx,n)=>{
     const a=assets[idx+1],x=slots.length===1?900:n===0?542:1258
     const rate=Math.min(743/a.height,(slots.length===1?871:783)/a.width),w=a.width*rate,h=a.height*rate
     g.save();g.translate(x,995);g.rotate(n===0?-.043:.053);shade(g)
     g.drawImage(a,-w*.5,-h,w,h);g.restore()
    })
    g.restore()
   }
   sign(g,1480,128,-.06,title())
   flavor=user?flavors[4]:slots.length?slots.map(i=>flavors[i]).join('  ×  '):'欢迎来试工'
   g.save();g.fillStyle='#fff6e3';g.fillRect(0,1167,1800,203);g.restore()
   say(g,'本 店 限 定',230,1289,55,338,'#b44638')
   say(g,flavor,911,1290,66,920,mint)
   g.drawImage(assets[5],1430,1192,301,138)
   if(mode===2){
    g.save();g.translate(244,167);g.rotate(-.14)
    g.beginPath();g.roundRect(-142,-67,284,134,28);g.fillStyle='#fff3ce';g.fill()
    g.lineWidth=9;g.strokeStyle='#bd3b2a';g.stroke()
    say(g,'营业中',0,26,72,237,'#bd3b2a');g.restore()
   }
  }
  function announce(text){
   const last=mode===2
   save.hidden=!last
   if(text==null)text=last?'开张啦！'+(user?'今天轮到你的店员了。':flavor+'，趁热。'):user?'拖动画纸里的照片，把主角摆在柜台后。':slots.length?'还可以再点一次换个搭档。':'请一位店员来，或点下方让喵喵和塔塔一起上班。'
   C.announce(text,last?'明天再开':mode===1?'挂上招牌':'请它俩来',mode,2,last)
  }
  function clean(){
   pending++
   user?.close?.();user=null;file.value=''
   o={x:0,y:0};z=1;ph.value=100;pointer=null
  }
  function refresh(last=false,note){
   C.el.dataset.hasPhoto=user?'1':'0';frame.hidden=!user
   artist.setAttribute('aria-pressed',String(!!user))
   choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(slots.includes(i))))
   mode=last?2:user||slots.length?1:0;draw();announce(note)
  }
  function choose(i){
   if(!assets)return
   clean()
   if(slots.includes(i))slots=slots.filter(t=>t!==i)
   else slots=[...slots.slice(-1),i]
   refresh(false)
  }
  function step(){
   if(!assets)return
   if(mode===0){clean();slots=[0,1];refresh(false,'喵喵和塔塔就位了。给小店起个名吧。');return}
   if(mode===1)refresh(true)
  }
  async function importPhoto(){
   const src=file.files[0];if(!src)return
   const v=++pending;file.value=''
   const alert=()=>{if(C.valid()&&v===pending)C.msg.textContent='这张照片没有读出来。换张 JPG、PNG 或 WebP 试试。'}
   if(!['image/jpeg','image/png','image/webp'].includes(src.type)){alert();return}
   let temp=null
   try{
    const url=URL.createObjectURL(src)
    try{temp=new Image();temp.src=url;await temp.decode()}finally{URL.revokeObjectURL(url)}
    if(v!==pending||!C.valid())return
    const f=Math.min(1,3970/Math.max(temp.naturalWidth,temp.naturalHeight))
    const a=document.createElement('canvas');a.width=Math.max(1,Math.round(temp.naturalWidth*f));a.height=Math.max(1,Math.round(temp.naturalHeight*f))
    const t=a.getContext('2d');t.imageSmoothingQuality='high';t.drawImage(temp,0,0,a.width,a.height)
    clean();user=a;slots=[];refresh()
   }catch{alert()}finally{if(temp)temp.removeAttribute('src')}
  }
  function pan(x,y){o.x+=x;o.y+=y;draw()}
  function bind(cx){
   C=cx;canvas=C.find('.rb-paper');g=canvas.getContext('2d');g.imageSmoothingQuality='high'
   shop=C.find('.rb-name');choices=Array.from(C.el.querySelectorAll('.rb-staff'))
   save=C.find('.rb-save');frame=C.find('.rb-crop');ph=C.find('.rb-scale');artist=C.find('.rb-local');file=C.find('.rb-file')
   choices.forEach((b,i)=>b.onclick=()=>choose(i))
   shop.oninput=()=>draw();shop.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(mode!==2)step()}}
   artist.onclick=()=>{if(assets)file.click()}
   file.onchange=importPhoto
   C.find('.rb-remove').onclick=()=>{clean();refresh();artist.focus({preventScroll:true})}
   C.find('.rb-center').onclick=()=>{if(user){o={x:0,y:0};ph.value=100;z=1;draw()}}
   ph.oninput=()=>{if(user){const size=Number(ph.value)/100;o.x*=size/z;o.y*=size/z;z=size;draw()}}
   canvas.onpointerdown=e=>{
    if(!user||e.button!==0||!e.isPrimary)return
    canvas.setPointerCapture(e.pointerId);pointer={x:e.clientX,y:e.clientY,id:e.pointerId}
   }
   canvas.onpointermove=e=>{
    if(!user||pointer?.id!==e.pointerId)return
    const b=canvas.getBoundingClientRect()
    pan((e.clientX-pointer.x)*1800/b.width,(e.clientY-pointer.y)*1370/b.height)
    pointer.x=e.clientX;pointer.y=e.clientY
   }
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{pointer=null}
   canvas.onkeydown=e=>{
    const a={ArrowLeft:[-58,0],ArrowRight:[58,0],ArrowUp:[0,-58],ArrowDown:[0,58]}[e.key]
    if(!a||!user)return
    e.preventDefault();e.stopPropagation();pan(...a)
   }
   save.onclick=()=>{
    if(!assets||mode!==2)return
    const before=save.innerHTML,version=pending
    canvas.toBlob(b=>{
     if(!b||!C.valid()||pending!==version)return
     S.saveFile(b,'如衣_纸上面包房_开业照.png');save.textContent='开业照已保存'
     setTimeout(()=>{if(C.valid())save.innerHTML=before},1100)
    },'image/png')
   }
   boxes(it).then(arr=>{
    if(!C.valid())return
    assets=arr
    choices.forEach((b,i)=>b.firstElementChild.src=arr[i+1].src)
    C.find('.rb-loading').hidden=true;canvas.dataset.ready='1';C.btn.disabled=false
    draw()
   }).catch(()=>{if(C.valid())C.find('.rb-loading').textContent='画纸没铺好，可以先看后面的故事。'})
  }
  function start(){clean();shop.value='今日现烤';slots=[];C.btn.disabled=!assets;refresh()}
  function close(){clean();g.clearRect(0,0,canvas.width,canvas.height)}
  return {html,bind,start,step,close}
 }
})
})()