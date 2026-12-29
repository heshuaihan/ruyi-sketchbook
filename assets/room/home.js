/* 本机目录。网页打包时整段入口与依赖均排除。 */
;(()=>{
'use strict'
const S=window.RuyiDesk;if(!S||!S.room||!S.photos||!S.post||!S.toys)return
const {art,action,link}=S
icons.dklamp='<path d="m4 15 4-11h8l4 11H4ZM12 15v6M7 21h10M17 15v3"/>'
icons.dkmail='<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7M4 18l6-6m4 0 6 6"/>'
icons.dkcam='<path d="M8 5l2-2h5l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3l1-1"/><circle cx="12" cy="13" r="4.3"/><path d="M18.6 9h.1"/>'
icons.dklock='<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>'
icons.dkbin='<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7"/>'
icons.dkcalendar='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v5m8-5v5M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1"/>'
const sections={room:['小房间','如衣的小房间','dklamp'],post:['时光邮局','时光邮局','dkmail'],photos:['相册','拍立得相册','dkcam'],toys:['扭蛋','主题扭蛋机','sparkle'],days:['纪念日','纪念日和小秘密','dkcalendar'],archive:['备份','房间存档','save']}
const heads={room:'把喜欢的故事摆在手边。',post:'给未来的自己，留一句今天的话。',photos:'挑一张合照，贴上刚刚收到的小礼物。',toys:'邮筒在左边，末班车从右边开来。',days:'记下朋友的生日，慢慢发现房间里的彩蛋。',archive:'有些日子，值得好好收起来。'}
const old={homepage,savedPage,finishBook,openWall,storyShelf,seriesPage}
function entry(){
 const birthday=S.todayNames(),n=S.fresh()
 const title=birthday.length?'给 '+birthday.join('、')+' 留了蛋糕':n?'你有 '+n+' 封信可以拆了':'楼上的小房间，开门啦'
 return `<aside class="desk dk-entry">${art(birthday.length?'s2':n?'p1':'p0')}<div><b>${esc(title)}</b><small>摆摆书桌，寄一封信，留张拍立得。</small></div>${link(birthday.length?'days':n?'post':'room',(birthday.length?'吹蜡烛':n?'拆信':'进房间')+icon('arrow'),'dk-btn golden')}</aside>`
}
const catUrl='#/read/last-light/0'
function reading(){
 return `<aside class="dk-lift"><a href="${catUrl}"><img class="dk-floor" alt="" src="${DB.desk.art["last-light"].mark}"><div><small>小猫篇 · 正文 14 页</small><b>全公司只有它全勤</b><span>最后一个人走了，它还在等谁？</span></div><em>读漫画 ${icon('arrow')}</em></a></aside>`
}
function panel(name){
 const n=S.fresh(),now=S.todayNames()
 queueMicrotask(()=>{if(route[0]==='mine'&&route[1]===name)document.title=sections[name][1]+' · 如衣的画本'})
 return `<div class="container desk dk-main">
 <div class="dk-heading"><div class="dk-heading-text"><div class="dk-over">${link('stamps',icon('back')+' 收藏柜','dk-link')}${S.episodes?.list.size?link('issues','新作书桌','dk-link'):'<span>如衣的画本</span>'}</div><h1>${sections[name][1]}</h1><p>${heads[name]}</p></div>
 <div class="dk-end"><a href="#/read/button-bun-letter/0">${art('p0')}<span>纽扣兔的一格日记<b>抱抱，次日达 ${icon('arrow')}</b></span></a></div></div>
 <nav class="dk-tabs" aria-label="小房间">${Object.entries(sections).map(([key,[short,head,img]])=>`<a href="#/mine/${key}" ${name===key?'aria-current="page"':''}>${icon(img)}${short}${key==='post'&&n?'<em>'+n+'</em>':key==='days'&&now.length?'<em>♥</em>':''}</a>`).join('')}</nav>
 <p id="desk-no-store" class="dk-notice" role="status" ${S.temp?'':'hidden'}>浏览器暂时无法保存。请先导出本机备份，关掉页面会丢失本次进度。</p>
 ${name==='room'&&now.length?link('days',esc(now.join('、'))+' 今天有蛋糕，去许愿 '+icon('arrow'),'dk-birthday-banner'):''}
 ${S[name]()}
 ${name==='room'?reading():''}
 <div class="dk-tail"><span>只保存在当前设备的浏览器里。</span>${link(name==='archive'?'room':'archive',name==='archive'?'回书桌':'备份和恢复','dk-link')}</div></div>`
}
homepage=function(){
 const x=old.homepage()
 return x.replace('<section class="shelf wall-shelf">',()=>entry()+'<section class="shelf wall-shelf">')
}
savedPage=function(){
 if(Object.hasOwn(sections,route[1]))return panel(route[1])
 const x=old.savedPage()
 if(route[1]==='play')return x
 return x.replace('<details class="pp-options">',()=>entry()+'<details class="pp-options">')
}
openWall=function(...args){
 old.openWall(...args)
 const w=DB.walls.find(x=>x.id===args[0]),where=$('.choices',popup)
 if(w&&where)for(const a of where.querySelectorAll('a[download]')){
  const d=w.downloads.find(d=>d.url===a.getAttribute('href'))
  if(d){
   const title=printTitle(d,w)
   a.setAttribute('download','如衣_'+title+'_'+d.size.replace(' × ','x')+'.jpg')
   if(title!==w.title){
    a.title=title
    const b=a.querySelector('b')
    if(b)b.textContent='手机 · '+title
   }
  }
 }
 if(w&&where&&S.pics.includes(w.id))where.insertAdjacentHTML('afterend',`<div class="desk dk-to-film">${link('photos/'+w.id,icon('dkcam')+' 做张拍立得','dk-link')}</div>`)
}
finishBook=function(r){
 old.finishBook(r)
 if(r.story.id==='last-letter-pocket'&&popup.open){
  const body=$('.read-end',popup)||popup
  body.insertAdjacentHTML('beforeend',`<div class="desk dk-to-film"><a class="dk-btn warm" href="${DB.desk.zine}#p8">${icon('dkmail')} 让塔塔代签</a><a class="dk-btn" href="${DB.desk.paper.fold}" rel="noopener" target="_blank">${icon('sheet')} 折一本口袋书</a></div>`)
 }
 if(r.story.id==='button-bun-letter'&&popup.open){
  const target=$('.read-end',popup)||popup
  const file=S.pdf(r.story)?`<a href="${esc(S.pdf(r.story))}" class="dk-btn" target="_blank" rel="noopener">${icon('book')}单页 PDF</a>`:''
  target.insertAdjacentHTML('beforeend',`<div class="desk dk-to-film">${link('post',icon('dkmail')+' 我也想寄封信','dk-btn warm')}${file}</div>`)
 }
}
// 双猫动作只有当前画面可见。动作不会写入读者存档。
const moments=[
 [2,3,'窗边有动静','喵喵揣着手，快睡着了。塔塔挠了两下玻璃，想叫你过去。'],
 [1,3,'碗里响了一声','主粮刚落下第一粒，喵喵就坐好了。塔塔还在问，零食呢？'],
 [2,5,'嗖——','小鱼还没落地，塔塔先飞过去了。喵喵把爪子又往里收了收。'],
 [2,4,'又叼回来了','塔塔把小鱼搁在你手边。喵喵悄悄占好了垫子。'],
 [0,4,'呼噜、呼噜……','喵喵睡着了。塔塔把小鱼叼给了你，这回换你陪它。'],
 [2,4,'垫子正好','喵喵把两只手都揣好了。塔塔想把小鱼也放上去。'],
 [0,3,'轻一点儿','塔塔只挠了一下玻璃。喵喵的呼噜声比它还响。']
]
function actors(n){
 const [first,second]=moments[n]
 return [[first,'喵喵'],[second,'塔塔']].map(([m,title])=>`<div>${art('m'+m)}<b>${title}</b></div>`).join('')
}
function cue(n){
 const [a,b,heading,line]=moments[n]
 return `<h2>${heading}</h2><p>${line}</p>`
}
function catBench(){
 return `<section class="desk dk-window" aria-label="喵喵和塔塔的窗台" data-frame="0">
  <div class="dk-actors" aria-hidden="true">${actors(0)}</div>
  <div class="dk-cat-scene"><div class="dk-caption" role="status" aria-atomic="true">${cue(0)}</div>
  <div class="dk-row">${action('cat-fun','扔小鱼','fish','dk-btn golden')}${action('cat-fun','倒主粮','food')}${action('cat-fun','拍垫子','bed')}</div>
  <div class="dk-row between">${link('room/cats','带去小房间 '+icon('arrow'),'dk-link')}<a class="dk-link" target="_blank" rel="noopener" href="${DB.desk.album}">合照簿和月历 ${icon('dkcam')}</a>${action('cat-fun','再来一遍','reset','dk-link','hidden')}</div></div>
 </section>`
}
S.actions['cat-fun']=(k,b)=>{
 const box=b.closest('.dk-window');if(!box)return
 const prev=+box.dataset.frame
 const n=k==='food'?1:k==='bed'?(prev===5?6:5):k==='fish'?(prev===2?3:prev===3?4:2):0
 const q=v=>box.querySelector('[data-v="'+v+'"]')
 box.dataset.frame=n
 $('.dk-actors',box).innerHTML=actors(n)
 $('.dk-caption',box).innerHTML=cue(n)
 q('fish').textContent=n===2?'接小鱼':n===3?'再扔一次':'扔小鱼'
 q('bed').textContent=n===5?'哄它睡觉':'拍垫子'
 if(!n)q('fish').focus({preventScroll:true})
 q('reset').hidden=!n
}
// 搜这两位的名字时，在整包标题之外按角色词条筛选。
const commonFilter=filterItems
filterItems=function(raw){
 const name=raw.trim()
 if(name!=='喵喵'&&name!=='塔塔')return commonFilter(raw)
 let total=0
 for(const el of $$('.stamp',main)){
  const item=stickers.find(it=>it.key===el.querySelector('[data-emoji]')?.dataset.emoji)
  el.hidden=!(item&&(item.text.includes(name)||item.keys?.includes(name)))
  if(!el.hidden)total++
 }
 for(const pack of $$('.pack',main))pack.hidden=!pack.querySelector('.stamp:not([hidden])')
 $('.no-result').hidden=!!total
 $('#found').textContent=total+' 张'
 $('[data-shuffle]').disabled=!total
}
function printTitle(d,w){
 const name=d.url.split('/').pop().match(/^(.+?)_(?:试读|最终版)_\d+x\d+\.jpg$/)
 return d.title||name?.[1]||w.title
}
function phoneIn(w){return w?.downloads.find(d=>d.size.replace(/\s/g,'')==='1440×3120')}
Object.assign(S,{printTitle,phoneIn})
function catPair(w){
 const phone=phoneIn(w),pc=w.downloads[0]
 if(!phone||!pc)return wallGrid([w])
 const caption=(d,lead)=>{
  const name=printTitle(d,w)
  return `<figcaption><a href="${esc(d.url)}" download="如衣_${esc(name)}_${d.size.replace(' × ','x')}.jpg" rel="noopener" target="_blank">${esc(name)} ${icon('save')}</a><small>${lead} · ${esc(d.size)}</small></figcaption>`
 }
 const pair=`<div class="dk-couple">
  <figure><button type="button" class="picture" data-wall="${w.id}" aria-label="查看${esc(w.title)}所有尺寸"><img src="${esc(w.mini)}" alt="${esc(w.blurb)}" loading="lazy" decoding="async"></button>
   ${caption(pc,'桌面')}
   ${w.downloads.filter(x=>x!==pc&&x!==phone).map(d=>`<a class="dk-size" href="${esc(d.url)}" download="如衣_${esc(printTitle(d,w))}_${d.size.replace(' × ','x')}.jpg" rel="noopener" target="_blank">${icon('save')} ${esc(d.name)} 桌面 · ${esc(d.size)}</a>`).join('')}
  </figure>
  <figure><a class="picture" href="${esc(phone.url)}" target="_blank" rel="noopener" aria-label="打开${esc(printTitle(phone,w))}手机壁纸原图"><img src="${esc(window.RuyiMini?.[w.id]||phone.url)}" alt="${esc(printTitle(phone,w))}" loading="lazy" decoding="async"></a>
   ${caption(phone,'手机')}</figure>
 </div>
 <div class="desk dk-row dk-cat-tail">${heart('wall/'+w.id)}${link('photos/'+w.id,icon('dkcam')+' 做张拍立得','dk-link')}<a class="dk-link" href="#/mine/post">${icon('dkmail')} 写封信</a></div>`
 return `<div class="dk-cat-set">${pair}</div>`
}
function catPage(body){
 const p=document.createElement('template');p.innerHTML=body
 const page=p.content.querySelector('.inner')
 if(!page)return body
 page.classList.add('dk-cats')
 const title=page.querySelector('.page-title')
 title?.insertAdjacentHTML('afterend',catBench())
 const pair=page.querySelector('.walls')
 if(pair)pair.outerHTML=DB.walls.filter(w=>w.series==='cat').slice().reverse().map(catPair).join('')
 if(!page.querySelector('[data-story="last-light"]'))page.insertAdjacentHTML('beforeend','<div class="desk">'+reading()+'</div>')
 return p.innerHTML
}
function pairPreview(body){
 const art=stickers.filter(s=>s.series==='cat')
 if(art.length<6)return body
 const p=document.createElement('template');p.innerHTML=body
 const group=p.content.querySelector('a.collection[href="#/series/cat"]')
 if(!group)return body
 group.querySelectorAll('.collection-art img').forEach((node,i)=>{node.src=art[[0,4,2][i]].src})
 const line=group.querySelector('.collection-label div>small')
 if(line)line.textContent=DB.stories.filter(s=>s.series==='cat').length+' 本漫画　·　'+art.length+' 张表情　·　桌面和手机壁纸'
 group.parentNode.classList.add('dk-trio')
 return p.innerHTML
}
seriesPage=function(...args){
 const body=old.seriesPage(...args)
 if(args[0]==='cat')return catPage(body)
 if(args[0])return body
 return pairPreview(body)+`<section class="container desk dk-proposals"><h2>画本边上的小字</h2><div class="dk-row"><div><b>喵喵和塔塔</b><p>两只猫去办公室客串了一回。到底谁拿到了全勤奖？</p><a href="${catUrl}" class="dk-link">读一读小猫篇 ${icon('arrow')}</a></div><div><b>如衣的手记</b><p>有时画画，有时也想钻进自己画的故事里。</p><small>还在构思 · 书名暂定</small></div></div></section>`
}
let job
function decorate(){
 const panel=$('.pp-postplay:not([hidden])')
 if(panel&&!$('.dk-to-film',panel)){
  const id=$('.pp-play')?.dataset.play
  const w=DB.walls.find(w=>w.story===id&&w.featured)||DB.walls.find(w=>w.story===id)
  if(w)panel.insertAdjacentHTML('beforeend',`<div class="desk dk-to-film">${link('photos/'+w.id,icon('dkcam')+' 装进拍立得','dk-link')}${link('room','摆上书桌','dk-link')}</div>`)
 }
 if($('.desk'))S.paintNew()
}
const mo=new MutationObserver(()=>{if(!job)job=requestAnimationFrame(()=>{job=0;decorate()})})
mo.observe(main,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-desk]');if(!b||b.disabled)return
 const name=b.dataset.desk
 if(Object.hasOwn(S.actions,name))S.actions[name](b.dataset.v,b)
})
window.addEventListener('storage',e=>{
 if(e.key===dbKey+S.key&&e.newValue){try{const v=JSON.parse(e.newValue);if(!S.validRecord(v))throw Error('record');S.state=S.clean(v);S.readOnly=false;S.temp=false}catch{S.readOnly=S.temp=true;const tip=$('#desk-no-store');if(tip)tip.hidden=false;return}}
 else if(e.key!==dbKey+'letters.v1')return
 if(route[0]==='mine'&&['room','toys','archive','days','issues'].includes(route[1])&&!popup.open)S.rerender()
})
let last=S.date()+' '+S.weather()
function refreshTime(){
 const current=S.date()+' '+S.weather();if(current===last)return
 last=current
 if(route[0]!=='mine'||popup.open)return
 if(route[1]==='room')S.rerender()
 else if(route[1]==='post'&&$('#dk-inbox')){
  if(!$('#dk-send')?.elements.body.value)S.rerender()
  else notify('新的一天到了，写完这封信再来看看。')
 }
}
window.addEventListener('focus',refreshTime)
setInterval(()=>{if(!document.hidden&&route[0]==='mine')refreshTime()},60000)
})()