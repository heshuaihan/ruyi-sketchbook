'use strict'
const DB=window.RUYI, main=document.getElementById('main'), header=document.getElementById('masthead'), foot=document.getElementById('foot'), popup=document.getElementById('popup');
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s))
const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const clamp=(i,n)=>Math.max(0,Math.min(n-1,Math.trunc(+i)||0))
const icons={
 book:'<path d="M12 6C9 3 4 3 2 4v15q5-2 10 1 4-3 10-1V4c-2-1-7-1-10 2v14"/><path d="M5.5 8h2M5.5 11h3M18 8l-2 2 2 2"/>',
 heart:'<path d="M12 21C6 16.5 2 13 2 8.5 2 2 9 2 12 6.8 15 2 22 2 22 8.5 22 13 18 16.5 12 21Z"/>',
 moon:'<path d="M20.4 15a9 9 0 1 1-11-11.7C7.8 10 13 16.8 20.4 15Z"/><path d="M18 2v6m-3-3h6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 smile:'<path d="M20.5 13.5A9.2 9.2 0 1 0 13.5 21Z"/><path d="M13.5 21v-4a3.5 3.5 0 0 1 3.5-3.5h3.5M8 9v1m6-1v1m-6 3q2 3 4 1"/>',
 wall:'<rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="8" cy="9" r="2"/><path d="m3 18 5-5 3 3 5-6 6 7"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 back:'<path d="M20 12H4m6-6-6 6 6 6"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
 all:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 tiles:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M13 10l-3 11"/>',
 width:'<path d="M3 4v16m18-16v16M6 12h12m-3-3 3 3-3 3M9 9l-3 3 3 3"/>',
 play:'<path d="M6 4 20 12 6 20Z"/>',
 zoom:'<path d="M3 9V3h6M3 15v6h6M15 3h6v6m0 6v6h-6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 tick:'<path d="m4 12 6 6L21 6"/>',
 sheet:'<path d="m5 4 13-2 3 17-14 2-3-17Zm3 4 7-1m-6 5 7-1"/>',
 top:'<path d="M4 5h16M12 21V9m-5 5 5-5 5 5"/>',
 link:'<path d="M11 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6m-9 2L21 3m-8 0h8v8"/>',
 sparkle:'<path d="M9 3q1.4 8.1 8 9.4Q10 14 9 21q-1-7-7-8.6Q8 11 9 3Z"/><path d="M19 2v6m-3-3h6"/>'
}
function icon(id){return `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${icons[id]||''}</svg>`}
const makeArt=(name,body,v='0 0 60 60')=>`<svg class="art ${name}" aria-hidden="true" viewBox="${v}" fill="none" stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">${body}</svg>`
const arts={
 shine:makeArt('spark','<path d="M29 4Q31 25 53 29Q34 32 29 55Q25 33 6 29Q25 26 29 4Z" fill="var(--gold)"/>'),
 flower:makeArt('floret','<path fill="#ff8b78" d="M30 14C45 -7 60 20 45 27C68 31 53 56 38 44C39 64 12 59 18 40C-3 49 -3 17 16 23C5 6 30 -1 30 14Z"/><circle fill="#ffdd7d" cx="29" cy="30" r="9"/>'),
 book:makeArt('booklet','<path fill="#ff8c76" d="M5 15Q15 11 29 18Q43 12 54 14L55 48Q43 46 29 53Q17 47 5 49Z"/><path d="M7 10Q24 7 30 14Q40 7 52 9L52 42Q42 41 30 46Q17 40 7 43Z" fill="#fffbea"/><path d="M30 14V46M13 19Q18 17 24 21M13 26L22 28M38 9V24L42 20L45 23V9" fill="#ffbd4e"/>'),
 patch:makeArt('roundface','<path d="M54 34C48 59 13 63 5 36C-4 7 39 -9 52 16Q57 24 54 34" fill="#ffda65"/><path d="M17 23v5M35 18v6M20 35Q28 45 37 31"/><path d="M36 53L54 34Q38 28 36 53Z" fill="#fffbe9"/><path stroke="#f57e60" d="M13 32l3-1M39 26l3-1" stroke-width="4"/>'),
 frame:makeArt('frame','<g transform="rotate(-7 30 30)"><rect x="5" y="7" width="50" height="45" rx="4" fill="#fff9e6"/><path fill="#9adee1" d="M10 12H50V41H10Z"/><path d="M10 34 23 21 36 35 43 28 50 34V41H10Z" fill="#6dc8ad"/><circle cx="39" cy="20" r="4" fill="#ffcb6e"/></g>'),
 tape:makeArt('tape','<path d="M4 6L157 3L153 10L158 15L154 23L159 28L155 34L2 37L6 31L1 25L7 18L1 12Z" fill="#ffd870" opacity=".88" stroke="none"/><path d="M12 28L28 11M36 28L52 10M60 27L76 10M84 27L100 10M108 26L124 9M132 26L148 8" stroke="#ffedb0" stroke-width="7" opacity=".72"/>','0 0 160 40'),
 heart:makeArt('love','<path fill="#ff8276" d="M30 53C-17 32 12 -8 29 19C46 -8 78 26 30 53Z"/>'),
 bloom:makeArt('bloom','<path d="M12 47Q29 22 13 9M27 48Q36 23 48 19M37 52L54 44" stroke="#ff765d" stroke-width="6"/>')
}
const dbKey='ruyi.book.v1.', matchesMedia=q=>typeof matchMedia==='function'&&matchMedia(q).matches
const stored=(key,init)=>{try{const raw=localStorage.getItem(dbKey+key);return raw===null?init:JSON.parse(raw)}catch(_){return init}}
const remember=(key,value)=>{try{localStorage.setItem(dbKey+key,JSON.stringify(value));return true}catch(_){return false}}
let fav=new Set([stored('saves',[])].flat().filter(s=>typeof s==='string')),resume=stored('resume',{})||{}
if(Array.isArray(resume)||typeof resume!=='object')resume={}
let mode=stored('theme','light')==='dark'?'dark':'light',toastTimer,route=[],previous='#/',origin='#/',sessionFocus=null,overlay=null
const stickers=DB.packs.flatMap(p=>p.items.map((s,i)=>({...s,series:p.series,key:p.id+'--'+s.id,pack:p})))
const indexList=[...DB.stories.map(s=>'story/'+s.id),...stickers.map(s=>'emoji/'+s.key),...DB.walls.map(s=>'wall/'+s.id)]
const count=()=>indexList.filter(id=>fav.has(id)).length
function notify(text){const t=$('#toast');t.textContent=text;t.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),2300)}
function setTheme(){
 document.documentElement.dataset.mode=mode
 $('meta[name="theme-color"]').content=mode==='light'?'#fffaf0':'#241f2a'
 $$('[data-theme]').forEach(b=>{const l=mode==='light';b.innerHTML=icon(l?'moon':'sun');b.title=l?'切换到夜间':'切换到白天';b.setAttribute('aria-label',b.title)})
}
function heart(key,label=false){
 return `<button type="button" class="love-btn ${label?'with-text':''}" data-fav="${key}" aria-pressed="${fav.has(key)}" aria-label="${fav.has(key)?'取消收藏':'收藏'}" title="${fav.has(key)?'取消收藏':'收藏'}">${icon('heart')}${label?'<span>'+(fav.has(key)?'已收藏':'收藏')+'</span>':''}</button>`
}
function syncFav(){
 $$('[data-fav]').forEach(b=>{const on=fav.has(b.dataset.fav);b.setAttribute('aria-pressed',String(on));b.title=on?'取消收藏':'收藏';b.setAttribute('aria-label',b.title);if($('span',b))$('span',b).textContent=on?'已收藏':'收藏'})
 $$('[data-total]').forEach(t=>{t.textContent=count()||'';t.hidden=!count()})
}
function flipFav(key){
 const had=fav.has(key)
 if(had)fav.delete(key);else fav.add(key)
 const ok=remember('saves',[...fav]);syncFav()
 notify((had?'已从收藏移除':'已放进收藏')+(ok?'':'，仅本次打开有效'))
 if(route[0]==='mine'&&!popup.open)main.innerHTML=savedPage()
}
function brand(){return `<a class="brand" href="#/" aria-label="${esc(DB.title)}，回首页"><img class="bun" src="assets/bunny.svg" alt=""><img class="sig" src="assets/signature.svg" alt="如衣"></a>`}
function topBar(group){
 const tabs=[['','首页'],['comics','漫画'],['stickers','表情包'],['walls','壁纸'],['series','系列']]
 header.innerHTML=`<div class="container topbar">${brand()}<nav class="links" aria-label="主导航">${tabs.map(([url,n])=>`<a ${group===url?'aria-current="page"':''} href="#/${url}">${n}</a>`).join('')}</nav>
 <div class="account"><a class="saves" href="#/mine" aria-label="我的收藏" ${group==='mine'?'aria-current="page"':''}>${icon('heart')}<span>收藏</span><sup data-total hidden></sup></a><button class="theme" data-theme type="button" aria-label="切换夜间模式"></button></div></div>`
 foot.innerHTML=`<div class="container bottom"><div>${brand()}<span>给平常的日子，画点小表情。</span></div><nav aria-label="关于本站"><a href="#/about">关于如衣</a><a href="#/credits">创作与署名</a><button data-top>回到顶部 ${icon('top')}</button></nav></div>`
 setTheme();syncFav()
}
function heading(title,graphic,url='',action='',sub=''){
 return `<div class="heading"><div>${arts[graphic]||''}<h2>${esc(title)}</h2>${sub?'<span class="byline">'+esc(sub)+'</span>':''}</div>${url?`<a class="more" href="${url}">${esc(action)} ${icon('arrow')}</a>`:''}</div>`
}
function toolbar(name,line,art,action=''){
 return `<header class="page-title"><div><h1>${arts[art]||''}${esc(name)}</h1><p>${esc(line)}</p></div>${action}</header>`
}

function packAction(pack){
 if(pack.count===1)return `<a class="btn yellow compact" href="${esc(pack.zip)}" download="如衣_${esc(pack.title)}.zip">${icon('save')}下载 ZIP</a>`
 return `<a class="btn yellow compact" href="${esc(pack.zip)}" download="如衣_${esc(pack.title)}.zip">${icon('save')}整包下载<span>· ${pack.count} 张</span></a>`
}

const titleOf=id=>DB.collections[id]?.name||'独立短篇'
function showPopup(content,type,ctx){
 const active=popup.open&&document.activeElement?.dataset?.move
 popup.className=type
 popup.innerHTML=`<button class="dismiss round" aria-label="关闭" data-close>${icon('close')}</button>${content}`
 overlay=ctx
 if(!popup.open)popup.showModal()
 if(active)$('[data-move="'+active+'"]',popup)?.focus({preventScroll:true})
 popup.scrollTop=0
}
function clearPopup(){
 const update=overlay&&route[0]==='mine'
 const detail=route[0]==='walls'&&route[1]||route[0]==='stickers'&&route[2]
 if(detail&&location.hash===previous){const url='#/'+route.slice(0,route[0]==='walls'?1:2).join('/');try{history.replaceState(null,'',url);previous=url;route=url.slice(2).split('/')}catch(_){location.replace(url)}}
 overlay=null
 if(update)main.innerHTML=savedPage()
}
function movePopup(dir){
 if(!overlay?.pool)return
 const {pool,id,kind}=overlay,i=(pool.findIndex(x=>x.id===id||x.key===id)+pool.length+dir)%pool.length
 if(kind==='emoji')openSticker(pool[i].key,pool,overlay.sample)
 if(kind==='wall')openWall(pool[i].id,pool)
}
function arrows(pool){
 if(pool.length<2)return ''
 return `<button class="round prev" data-move="-1" aria-label="上一张">${icon('left')}</button><button class="round next" data-move="1" aria-label="下一张">${icon('right')}</button>`
}
function draw(){
 const hash=location.hash||'#/'
 if(hash==='#main'){main.focus();return}
 if(popup.open)popup.close()
 route=hash.replace(/^#\/?/,'').split('/')
 let [group,id,page]=route
 if(group==='read'&&!DB.stories.some(t=>t.id===id))group='missing'
 const reading=group==='read',wasReading=previous.startsWith('#/read/')
 if(reading&&!wasReading)origin=previous
 previous=hash
 document.body.classList.toggle('reading',reading)
 if(!reading)topBar(group)
 let body='',title=''
 switch(group){
  case '': body=homepage(); title='漫画与表情包';break
  case 'comics':body=comicsPage();title='漫画书架';break
  case 'stickers':body=stickerPage(id);title='表情包';break
  case 'walls':body=wallsPage();title='壁纸';break
  case 'mine':body=savedPage();title='我的收藏';break
  case 'series':body=seriesPage(id);title=DB.collections[id]?.name||'系列';break
  case 'about':body=aboutPage();title='关于如衣';break
  case 'credits':body=creditsPage();title='创作与署名';break
  case 'read':body=readPage(id,page);title=reader.story.title+' · '+reader.caption;break
  default:body=empty('没有找到这页，回画本看看吧。','#/','回首页');title='没有找到这页'
 }
 main.innerHTML=body
 if(group==='stickers'&&page)openSticker(id+'--'+page,currentItems('emoji'))
 if(group==='walls'&&id)openWall(id,currentItems('wall'))
 document.title=(group?title+' · '+DB.title:DB.title+' · '+title)
 if(reading){setTheme();prepareReader()}else reader=null
 if(!reading||!wasReading)main.focus({preventScroll:true})
 window.scrollTo(0,0)
 if(!reading&&wasReading&&sessionFocus?.hash===hash){
  const {scroll,key}=sessionFocus;window.scrollTo(0,scroll)
  $$('[data-story]').find(el=>el.dataset.story===key)?.focus({preventScroll:true})
  sessionFocus=null
 }
}
function currentItems(kind){
 const a=kind==='emoji'?'emoji':'wall', list=a==='emoji'?stickers:DB.walls
 const keys=new Set($$('[data-'+a+']',main).filter(b=>!b.closest('[hidden]')).map(b=>b.dataset[a]))
 const lookup=new Map(list.map(x=>[x.key||x.id,x]))
 return Array.from(keys,key=>lookup.get(key)).filter(Boolean)
}
popup.addEventListener('close',clearPopup)
popup.addEventListener('click',e=>{
 if(e.target===popup){
  const r=popup.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()
 }
})
document.addEventListener('click',e=>{
 const b=e.target.closest('a,button')
 if(!b||e.defaultPrevented)return
 const a=b.dataset
 if(b.matches('.skip')){e.preventDefault();main.focus();return}
 if('theme' in a){mode=mode==='light'?'dark':'light';remember('theme',mode);setTheme()}
 else if(a.png&&location.protocol==='file:'){e.preventDefault();saveLocalPNG(b)}
 else if(a.fav)flipFav(a.fav)
 else if(a.emoji)openSticker(a.emoji,currentItems('emoji'))
 else if(a.wall)openWall(a.wall,currentItems('wall'))
 else if(a.move)movePopup(+a.move)
 else if('sample' in a&&overlay?.kind==='emoji'){
  openSticker(overlay.id,overlay.pool,!overlay.sample)
  $('[data-sample]',popup).focus({preventScroll:true})
 }
 else if(a.permalink)copyVisitorLink(b)
 else if('close' in a)popup.close()
 else if('top' in a)window.scrollTo({top:0,behavior:matchesMedia('(prefers-reduced-motion: reduce)')?'instant':'smooth'})
 else if('shuffle' in a){
  const pool=currentItems('emoji')
  if(pool.length)openSticker(pool[Math.floor(Math.random()*pool.length)].key,pool)
 }
 else if('clear' in a){const q=$('#filter');q.value='';filterItems('');q.focus()}
 else if(a.story)sessionFocus={hash:location.hash||'#/',scroll:window.scrollY,key:a.story}
 else if(a.reader)readerAction(a)
 if(b.matches('a[href^="#/"]')&&b.hash===location.hash&&!e.ctrlKey&&!e.metaKey){e.preventDefault();draw()}
})
document.addEventListener('input',e=>{if(e.target.id==='filter')filterItems(e.target.value)})
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.matches('input,textarea,select'))return
 if(popup.open){
  if(overlay?.pool&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();movePopup(e.key==='ArrowRight'?1:-1)}
  return
 }
 if(reader)readerKey(e)
})
function swipe(area,fn){
 let from
 area.addEventListener('touchstart',e=>{from=e.touches.length===1?e.touches[0]:null},{passive:true})
 area.addEventListener('touchcancel',()=>{from=null},{passive:true})
 area.addEventListener('touchend',e=>{
  if(!from||e.touches.length||window.visualViewport?.scale>1.05)return
  const x=e.changedTouches[0].clientX-from.clientX,y=e.changedTouches[0].clientY-from.clientY;from=null
  if(Math.abs(x)>50&&Math.abs(x)>1.6*Math.abs(y))fn(x<0?1:-1)
 },{passive:true})
}
window.localPNG=Object.create(null)
const pendingPNG=new Map()
function saveLocalPNG(link){
 const st=stickers.find(s=>s.key===link.dataset.png)
 const save=()=>{
  const bytes=localPNG[st.pack.id]?.[st.id]
  if(!bytes){link.removeAttribute('data-png');link.target='_blank';link.textContent='打开原图另存';return}
  const a=document.createElement('a')
  a.href='data:image/png;base64,'+bytes
  a.download=link.download
  document.body.append(a);a.click();a.remove()
 }
 if(localPNG[st.pack.id])return save()
 if(!pendingPNG.has(st.pack.id))pendingPNG.set(st.pack.id,new Promise(resolve=>{
  const sc=document.createElement('script')
  sc.src=st.pack.offline;sc.onload=resolve;sc.onerror=resolve;document.head.append(sc)
 }))
 pendingPNG.get(st.pack.id).then(save)
}
function linkButton(path){
 if(!['https:','http:'].includes(location.protocol))return ''
 return `<button class="more permalink" data-permalink="${esc(path)}">${icon('link')}复制链接</button>`
}
async function copyVisitorLink(button){
 if(!['https:','http:'].includes(location.protocol))return
 const u=new URL(location.href)
 u.search='';u.hash=button.dataset.permalink
 try{
  await navigator.clipboard.writeText(u.href)
  if(button.isConnected){button.innerHTML=icon('tick')+'已复制';setTimeout(()=>{button.innerHTML=icon('link')+'复制链接'},2200)}
 }catch(_){
  const field=document.createElement('input')
  field.className='link-field';field.readOnly=true;field.setAttribute('aria-label','可复制的单张链接')
  field.value=u.href;button.replaceWith(field);field.focus();field.select()
 }
}
swipe(main,dir=>{if(reader&&!(wide&&matchesMedia('(max-width:720px)')))turn(dir)})
swipe(popup,dir=>movePopup(dir))
window.addEventListener('hashchange',draw)
if('scrollRestoration'in history)history.scrollRestoration='manual'
document.addEventListener('DOMContentLoaded',draw)
