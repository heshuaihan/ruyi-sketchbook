/* 拍立得 · 用画本插图或桌景快照排版。无需摄像头、上传或跨域读取本机文件。 */
;(()=>{
'use strict'
const S=window.RuyiDesk;if(!S)return
const {action:act,link,access,art,date,shot,pick,win,persist,rerender,dialog,saveFile}=S
const W=1720,H=1260,px=60,py=60,pw=1600,ph=900
const colors={cream:['奶油','#fff9e9','#48283b','#dc624b'],mint:['薄荷','#deeee2','#234b45','#36796b'],berry:['莓果','#ffdee3','#5f2f40','#bd435e'],evening:['蓝夜','#283455','#fff1ce','#f9c564']}
const palette=Object.entries(colors),options=[['room','我的书桌'],...DB.walls.map(m=>[m.id,m.title])]
let images=null,active=null,face='',choice=-1,held=null
const cache=new Map(),tickets=new WeakMap()
function load(){
 if(!images)images=new Promise((ok,fail)=>{
  if(location.protocol!=='file:'&&DB.desk.bank){ok(DB.desk.bank);return}
  if(window.RuyiDeskImages){ok(window.RuyiDeskImages);return}
  const el=document.createElement('script');el.src=S.base+'atlas.js'
  el.onload=()=>ok(window.RuyiDeskImages);el.onerror=()=>{images=null;fail(Error('图册暂时没有载入'))};document.head.append(el)
 })
 return images
}
function get(id){
 if(cache.has(id))return cache.get(id)
 const task=(async()=>{
  const el=new Image()
  if(id.startsWith('charm-')){
    const svg=S.P.art(S.P.charm(+id.slice(6)),130,159).replace('width="130" height="159"','width="520" height="636"')
    el.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  }else{const bank=await load();if(!Object.hasOwn(bank,id))throw Error('插画缺失');el.src=bank[id]}
  await el.decode();return el
 })()
 cache.set(id,task);task.catch(()=>cache.delete(id));return task
}
const sheet=id=>id[0]==='n'?'desk-dailies':id[0]==='c'?'charm-'+id[1]:id[0]==='p'?'desk-prizes':id[0]==='m'?'room-cats':'desk-objects'
function sprite(ctx,t,x,y,w,h,room=false){
 const sz=w*t.w/100,idx=+t.id.slice(1),destX=x+t.x*w/100,destY=y+t.y*h/100
 const img=cache.get(sheet(t.id))
 return {img,draw:src=>{
  const ht=t.id[0]==='c'&&!room?sz*1.223:sz
  ctx.save()
  ctx.translate(destX,destY+(room?ht*.06:0));ctx.rotate(Math.PI*t.a/180);if(room)ctx.translate(0,-ht/2)
  ctx.shadowColor=room?'#44251b80':'#4f293155';ctx.shadowBlur=room?11:6;ctx.shadowOffsetY=room?9:5
  if(t.id[0]==='c'){const actual=room?ht*.818:sz;ctx.drawImage(src,-actual/2,-ht/2,actual,ht)}
  else if(t.id[0]==='n')ctx.drawImage(src,src.width*(idx%4)/4,idx>=4?src.height/2:0,src.width/4,src.height/2,-sz/2,-sz/2,sz,sz)
  else ctx.drawImage(src,src.width*(idx%3)/3,idx>2?src.height/2:0,src.width/3,src.height/2,-sz/2,-sz/2,sz,sz)
  ctx.restore()
 }}
}
async function compose(cv,draft,scale=1){
 const ticket={};tickets.set(cv,ticket)
 const d=S.safePhoto(draft),[label,bg,ink,spot]=colors[d.style]
 const src=d.src==='room'?'room-'+d.room.light:d.src
 const objs=d.src==='room'?d.room.items.slice().sort((a,b)=>a.y-b.y):[]
 const names=S.one([src,...objs.map(t=>sheet(t.id)),...d.items.map(t=>sheet(t.id))])
 const loaded=Object.fromEntries(await Promise.all(names.map(async id=>[id,await get(id)])))
 let pin=null
 if(d.src==='room'&&d.room.pin){pin=document.createElement('canvas');await compose(pin,d.room.pin,.25)}
 if(tickets.get(cv)!==ticket)return
 cv.width=Math.round(W*scale);cv.height=Math.round(H*scale)
 const g=cv.getContext('2d');g.scale(cv.width/W,cv.height/H)
 g.fillStyle=bg;g.fillRect(0,0,W,H)
 g.save();g.beginPath();g.rect(px,py,pw,ph);g.clip()
 const b=loaded[src],r=Math.max(pw/b.width,ph/b.height)
 g.drawImage(b,px+(pw-b.width*r)/2,py+(ph-b.height*r)/2,b.width*r,b.height*r)
 if(pin){
  const ww=pw*.16,hh=ww*H/W;g.save();g.translate(px+pw*.68,py+ph*.347+hh/2);g.rotate(-5*Math.PI/180)
  g.shadowColor='#32121277';g.shadowBlur=8;g.shadowOffsetY=5;g.drawImage(pin,-ww/2,-hh/2,ww,hh)
  g.fillStyle='#f1c35bdf';g.fillRect(-ww*.09,-hh*.55,ww*.3,hh*.12);g.restore()
 }
 for(const t of objs)sprite(g,t,px,py,pw,ph,true).draw(loaded[sheet(t.id)])
 g.restore()
 g.strokeStyle='#6a3c381c';g.lineWidth=4;g.strokeRect(px,py,pw,ph)
 g.textBaseline='middle'
 const labelAt=(s,x,y,max,size,color,al='left',weight=700)=>{
  g.font=weight+' '+size+'px "Microsoft YaHei UI","PingFang SC","Microsoft YaHei",sans-serif'
  g.textAlign=al;g.fillStyle=color;g.fillText(s,x,y,max)
 }
 labelAt(d.note||'留住这一刻。',72,1058,1550,64,ink)
 g.fillStyle=spot;g.fillRect(76,1161,103,8)
 labelAt(d.date.replaceAll('-',' . '),211,1164,390,37,spot,'left',800)
 const who=d.src==='room'?'如衣的小房间':'如衣的画本 · '+(options.find(o=>o[0]===d.src)?.[1]||'对话框外')
 labelAt(who,634,1164,545,35,ink,'left',600)
 if(d.sign)labelAt(d.sign,1635,1164,400,49,spot,'right',700)
 for(const t of d.items)sprite(g,t,0,0,W,H).draw(loaded[sheet(t.id)])
 cv.dataset.ready='yes'
}
function reset(src){
 const v=options.find(([key])=>key===src)?.[1]||'我的书桌'
 return S.safePhoto({src,date:date(),note:src==='room'?'今晚，给你留盏灯。':v+'。',sign:'',style:'cream',items:src==='room'?[]:[{id:'p0',x:8.6,y:72,w:13.8,a:-8}],room:src==='room'&&S.cameraSeed?S.cameraSeed:shot()})
}
const gallery=()=>`<section class="dk-panel dk-photos"><div class="dk-row between"><h2>相册里有 ${S.state.photos.length} 张</h2>${S.state.pin?act('unpin','摘下墙上的照片','','dk-link'):''}</div>
 ${S.state.photos.length?`<div class="dk-print-grid">${S.state.photos.slice(0,S.limit||12).map(d=>`<article>
 <a href="#/mine/photos/${d.id}" aria-label="编辑照片，${esc(d.note)}"><canvas width="430" height="315" data-thumb="${d.id}"></canvas></a>
 <div class="dk-row">${act('pin',d.id===S.state.pin?'已挂上':'挂上墙',d.id,'dk-link','aria-pressed="'+(d.id===S.state.pin)+'"')}${act('print',icon('save'),d.id,'dk-link','aria-label="导出照片"')}${act('rm-photo',icon('dkbin'),d.id,'dk-delete','aria-label="从相册移除这张照片"')}</div>
 </article>`).join('')}</div>${S.state.photos.length>(S.limit||12)?act('more-photos','再翻一页','','dk-link'):''}`:'<p class="dk-sub">拍好第一张，就能把它挂在书桌旁边。</p>'}
 </section>`
const layers=()=>active.items.map((it,i)=>`<button aria-label="移动${pick(it.id).name}贴纸" type="button" aria-pressed="${i===choice}" data-layer="${i}" style="left:${it.x}%;top:${it.y}%;width:${it.w}%"></button>`).join('')
const controls=()=>`<div class="dk-tools">
 ${[['small','−','缩小'],['big','＋','放大'],['tilt','旋转','旋转'],['pop','移除','移除贴纸']].map(([v,n,t])=>act('sticker',n,v,'',`aria-label="${t}" ${choice<0?'disabled':''}`)).join('')}</div>`
function photos(){
 const target=route[2]||'room',saved=S.state.photos.find(x=>x.id===target)
 if(!active||face!==target||S.cameraSeed){
  active=saved?S.safePhoto(saved):reset(S.own(S.pics,target))
  S.cameraSeed=null;face=target;choice=-1
 }
 const d=active
 const parts=S.all.filter(t=>access(t.id))
 return `<div class="dk-split dk-camera">
 <section class="dk-panel dk-negative">
 <div class="dk-row between"><h2>${saved?'再装饰一下':'给这一刻留张相'}</h2>${link('room','布置书桌','dk-link')}</div>
 <div class="dk-film"><canvas id="desk-film" width="1720" height="1260" aria-label="拍立得预览"></canvas><div class="dk-layers">${layers()}</div></div>
 <div class="dk-row between"><span class="dk-sub">贴纸可以拖动，用方向键也能移。</span><div id="dk-tools">${controls()}</div></div>
 <div class="dk-row">${act('keep',icon('heart')+' 存入相册','','dk-btn warm')}${act('print',icon('save')+' 导出 PNG','','dk-btn golden')}</div>
 <p class="dk-notice" role="status" id="dm-report"></p>
 </section>
 <section class="dk-panel dk-editor"><label>选画面<select id="dk-src">${S.attributes(options,d.src)}</select></label>
 <div class="dk-tints" role="group" aria-label="相纸颜色">${palette.map(([k,c])=>act('tint',`<b style="background:${c[1]}"></b>${c[0]}`,k,'dk-paint','aria-pressed="'+(d.style===k)+'"')).join('')}</div>
 <label>写一句话<input id="dk-caption" autocomplete="off" value="${esc(d.note)}" maxlength="24" placeholder="今天发生了什么？"></label>
 <label>你的签名<input id="dk-sig" value="${esc(d.sign)}" maxlength="10" placeholder="可选，最多 10 字" autocomplete="off"></label>
 <div class="dk-row between"><strong>随手贴</strong><small>最多 5 枚</small></div>
 <div class="dk-stickers">${parts.map(m=>act('paste',art(m.id),m.id,'','aria-label="贴上'+m.name+'" title="'+m.name+'"')).join('')}</div>
 <p class="dk-sub">可用贴纸来自已收集的摆件。合照沿用故事画面，不调用相机。${link('toys','去找新贴纸','dk-link')}</p>
 </section></div>${gallery()}`
}
async function display(){
 const canvas=$('#desk-film')
 if(!canvas||!active)return
 if($('#dk-print-result')?.closest('.dk-negative'))resetDownload()
 try{await compose(canvas,active)}catch{$('#dm-report').textContent='这次没能载入插画，等网络恢复后再试一次。'}
}
function slide(){
 if(!active||!$('.dk-layers'))return
 $('.dk-layers').innerHTML=layers();$('#dk-tools').innerHTML=controls()
 display()
}
function correction(t){
 const low=t.w/2
 t.x=S.num(t.x,low+.6,99.4-low,50);t.y=S.num(t.y,low*1.36+1,78-low*1.36,70)
}
function paste(id){
 if(!access(id)||!pick(id))return
 if(active.items.length>=5){notify('这张相纸已有五枚贴纸，可以先移除一枚。');return}
 const i=active.items.length
 const [x,y]=[[9,72],[90,12],[90,72],[12,15],[50,73]][i]
 active.items.push({id,x,y,w:13,a:i%2?-8:8});choice=i;correction(active.items[i]);slide()
 if(matchesMedia("(max-width:880px)"))$(".dk-negative")?.scrollIntoView({block:"center"})
}
function sticker(id){
 const t=active?.items[choice]
 if(!t)return
 if(id==='pop'){active.items.splice(choice,1);choice=-1}
 if(id==='tilt')t.a=t.a>=28?-30:t.a+10
 if(id==='small'||id==='big')t.w=S.num(t.w+(id==='big'?2:-2),6,22,13)
 correction(t);slide()
}
let printUrl='',printSeq=0
function resetDownload(){
 if(printUrl){const drop=printUrl;setTimeout(()=>URL.revokeObjectURL(drop),25000);printUrl=''}
 document.querySelector('#dk-print-result')?.remove()
}
window.addEventListener('hashchange',()=>{printSeq++;resetDownload()})
// 点击时只编码一张。直接编码可避免在空闲回调队列中等待，旧浏览器保留异步导出。
async function encodePhoto(cv){
 try{
  const url=cv.toDataURL('image/png'),data=url.slice(url.indexOf(',')+1)
  if(!data||!url.startsWith('data:image/png;base64,'))throw Error('png')
  if(Uint8Array.fromBase64)return new Blob([Uint8Array.fromBase64(data)],{type:'image/png'})
  const raw=atob(data),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  return new Blob([bytes],{type:'image/png'})
 }catch{return new Promise(ok=>cv.toBlob(ok,'image/png'))}
}
async function print(id,button){
 const v=id?S.state.photos.find(p=>p.id===id):active;if(!v)return
 const cv=document.createElement('canvas'),token=++printSeq
 try{
  button?.setAttribute('aria-busy','true')
  await compose(cv,v)
  if(token!==printSeq)return
  const png=await encodePhoto(cv)
  if(!png)throw 0
  if(token!==printSeq)return
  resetDownload()
  const name='如衣的画本_拍立得_'+v.date+'.png'
  const dest=button?.closest('.dk-print-grid article')||$('.dk-negative')
  if(!dest?.isConnected){saveFile(png,name);return}
  printUrl=URL.createObjectURL(png)
  const box=document.createElement('div');box.id='dk-print-result';box.className='dk-row'
  const save=document.createElement('a'),show=document.createElement('a')
  save.className=show.className='dk-link'
  save.href=show.href=printUrl
  save.download=name;save.textContent='重新下载'
  show.target='_blank';show.rel='noopener';show.textContent='打开图片另存'
  box.append(save,show);dest.append(box)
  save.click()
  notify('拍立得已生成。')
 }catch{notify('照片没有存好，请确认浏览器允许下载。')}
 finally{button?.removeAttribute('aria-busy')}
}
function keep(){
 if(S.state.photos.length>=120){notify('相册已经有 120 张了，请先备份整理。');return}
 if(!active)return
 const p=S.safePhoto({...active,id:S.uid()})
 S.state.photos.unshift(p)
 if(!persist()){S.state.photos.shift();return}
 if(p.src==='room')win('snap')
 const n=$('.dk-photos');if(n)n.outerHTML=gallery()
 $('#dm-report').textContent='已存入相册，可在下方把它挂上墙。'
}
function pin(id){
 if(!S.state.photos.some(x=>x.id===id))return
 S.state.pin=S.state.pin===id?'':id;persist(S.state.pin?'照片已经挂到木架旁。':'从墙上取下了。')
 refresh()
}
function refresh(){if($('.dk-photos'))$('.dk-photos').outerHTML=gallery()}
function paintNew(){
 for(const el of $$('[data-pinned],[data-thumb]')){
  if(el.dataset.drawn)continue
  const d=S.state.photos.find(t=>t.id===(el.dataset.thumb||el.dataset.pinned));if(!d)continue
  el.dataset.drawn='1'
  compose(el,d,.25).catch(()=>{el.dataset.drawn='';el.setAttribute('aria-label','照片暂未载入')})
 }
 const film=$('#desk-film')
 if(film&&!film.dataset.drawn){film.dataset.drawn='1';display()}
}
document.addEventListener('input',e=>{
 if(!active)return
 if(e.target.id==='dk-caption')active.note=S.text(e.target.value,24)
 else if(e.target.id==='dk-sig')active.sign=S.text(e.target.value,10)
 else return
 display()
})
document.addEventListener('change',e=>{
 if(!active||e.target.id!=='dk-src')return
 const src=S.own(S.pics,e.target.value)
 if(src==='room')active.room=shot()
 if(active.note===reset(active.src).note){active.note=reset(src).note;$('#dk-caption').value=active.note}
 active.src=src;active.id=S.uid();display()
})
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('[data-layer]')
 if(!el||!e.isPrimary||e.button!==0)return
 const n=+el.dataset.layer,t=active?.items[n];if(!t)return
 choice=n
 held={i:e.pointerId,t,el,x:t.x,y:t.y,dx:e.clientX,dy:e.clientY,r:el.parentElement.getBoundingClientRect()}
 el.setPointerCapture(e.pointerId);el.focus({preventScroll:true})
 for(const b of $$('[data-layer]'))b.setAttribute('aria-pressed',String(el===b))
 $('#dk-tools').innerHTML=controls()
})
document.addEventListener('pointermove',e=>{
 if(!held||held.i!==e.pointerId)return
 const {t,x,y,el,dx,dy,r}=held
 t.x=x+(e.clientX-dx)*100/r.width;t.y=y+(e.clientY-dy)*100/r.height;correction(t)
 el.style.left=t.x+'%';el.style.top=t.y+'%';display()
})
for(const ev of ['pointerup','pointercancel'])document.addEventListener(ev,e=>{if(held?.i===e.pointerId)held=null})
document.addEventListener('keydown',e=>{
 const t=e.target.closest('[data-layer]')
 if(!t||popup.open)return
 const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
 choice=+t.dataset.layer
 if(e.key==='Delete'){e.preventDefault();sticker('pop');return}
 if(!m&&e.key!=='Enter'&&e.key!==' ')return
 e.preventDefault()
 const it=active.items[choice]
 if(m){it.x+=m[0];it.y+=m[1];correction(it)}
 slide();$('[data-layer="'+choice+'"]')?.focus({preventScroll:true})
})
Object.assign(S.actions,{keep,pin,print,sticker,paste,tint:k=>{active.style=S.own(S.modes,k);for(const el of $$('.dk-paint'))el.setAttribute('aria-pressed',String(el.dataset.v===k));display()},unpin:()=>{S.state.pin='';persist('已从墙上摘下。');refresh()},'more-photos':()=>{S.limit=(S.limit||12)+12;refresh()},
 'rm-photo':id=>dialog('从相册里移除吗？',`<p>本机保存的这一张会被移除，已经导出的 PNG 不受影响。</p><div class="dk-row"><button class="dk-btn" data-close type="button">保留</button>${act('confirm-photo','移除照片',id,'dk-btn warm')}</div>`),
 'confirm-photo':id=>{S.state.photos=S.state.photos.filter(m=>m.id!==id);if(S.state.pin===id)S.state.pin='';persist();popup.close()}
})
window.addEventListener('hashchange',()=>{held=null;if(route[1]!=='photos'){face='';active=null}})
Object.assign(S,{photos,paintNew})
})()