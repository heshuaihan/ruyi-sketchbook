'use strict'
function seriesTag(id){
 return id&&DB.collections[id]?`<a href="#/series/${id}" class="series-tag">${esc(titleOf(id))}</a>`:'<span class="series-tag">独立短篇</span>'
}
function readingAt(s){
 const t=String(resume[s.id]||0),g=t.startsWith('g')&&s.frames.length
 return g?'g'+clamp(t.slice(1),s.frames.length):String(clamp(t,s.pages.length))
}
function cameraLink(s,end=false){
 if(!s.interaction)return ''
 const camera='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.5 7h3.8l1.6-2.4h6.2L16.7 7h3.8a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-10A1.5 1.5 0 0 1 3.5 7Z"/><circle cx="12" cy="13.1" r="4.2"/><path d="M18.5 10h.4"/></svg>'
 return `<a class="camera-story${end?' camera-end':''}" href="${esc(s.interaction)}">${camera}${end?'我也来拍一张':'<span>拍<span class="camera-date">跨年</span>全景</span>'}${icon('arrow')}</a>`
}
function storyShelf(rows,full=false){
 const alone=rows.length===1
 return `<div class="books ${full?'full':''} ${alone?'solo':''}">${rows.map(s=>{
  const start=readingAt(s),go='#/read/'+s.id+'/'+start
  const call=start==='0'?(s.preview?'翻开试读':'开始阅读'):'接着读'
  return `<article class="story ${s.color}">
   <a class="cover" style="aspect-ratio:${s.aspect.join('/')};--fit:${Math.min(1,s.aspect[0]*4/(s.aspect[1]*3)).toFixed(5)}" href="${go}" data-story="${s.id}" aria-label="${call}《${esc(s.title)}》"><img src="${esc(s.poster)}" alt="${esc(s.title)}封面"><span class="tag">${esc(s.tag||(s.preview?'试读':'全篇'))}</span><span class="read-label">${call} ${icon('arrow')}</span></a>
   <div class="book-info"><div class="metadata">${seriesTag(s.series)}<span>${s.opening?'封面 + 开篇':(s.pages.length-Number(s.hasCover))+' 页'+(s.hasCover?' + 封面':'')}</span></div>
    <h3><a data-story="${s.id}" href="${go}">${!full&&s.titleParts?s.titleParts.map(part=>`<span>${esc(part)}</span>`).join('<wbr>'):esc(s.title)}</a></h3>
    <div class="long-note">${s.sub?`<strong>${esc(s.sub)}</strong>`:''}<p>${esc(s.blurb)}</p></div>
    <div class="book-actions"><a class="btn compact coral" data-story="${s.id}" href="${go}">${icon('book')}${call}</a>${heart('story/'+s.id)}</div>
    ${cameraLink(s)}
    ${s.kind==='pocket'?`<a class="camera-story stamp-story" href="${esc(DB.desk.zine)}">${icon('dkmail')}翻书盖爪印 ${icon('arrow')}</a>`:''}
    ${start!=='0'?`<a class="restart" href="#/read/${s.id}/0" data-story="${s.id}">从${s.hasCover?'封面':'开头'}重读</a>`:''}
   </div></article>`
 }).join('')}</div>`
}
function stickerGrid(items,mini=false){
 return `<div class="stamps ${mini?'mini':''}">${items.map(st=>`<article class="stamp">
  <button class="pick" data-emoji="${st.key}" aria-label="预览表情 ${esc(st.text)}"><img alt="${esc(st.text)}" src="${esc(st.src)}" width="240" height="240" decoding="async">${mini?'':`<span>${esc(st.text)}</span>`}</button>
  ${mini?'':heart('emoji/'+st.key)}</article>`).join('')}</div>`
}
function singleWall(w){
 const comic=DB.stories.find(s=>s.story===w.story)
 return `<div class="feature-detail"><div>${seriesTag(w.series)}</div><h3>${esc(w.title)}</h3>
  <p>${esc(w.blurb)}</p>
  ${w.preview?'':`<div class="specs">${w.downloads.map(d=>`<span>${esc(d.name)}</span>`).join('')}</div>`}
  <div class="wall-actions"><button data-wall="${w.id}" class="btn compact coral">${icon('wall')}查看壁纸</button>${heart('wall/'+w.id)}</div>
  ${comic?`<a href="#/read/${comic.id}/${readingAt(comic)}" data-story="${comic.id}" class="more">读同篇漫画 ${icon('arrow')}</a>`:''}
 </div>`
}
function wallGrid(rows,mini=false){
 return `<div class="walls ${rows.length===1?'one-wall':rows.length===2?'two-walls':''} ${mini?'compact-wall':''}">${rows.map(w=>`<article class="wall"><button data-wall="${w.id}" class="picture" aria-label="查看壁纸 ${esc(w.title)}">
  <img src="${esc(w.mini)}" loading="lazy" alt="${esc(w.title)}"><span class="tag">${w.preview?'画稿预览':esc([...new Set(w.downloads.map(d=>d.name.split(' ')[0]))].join(' · '))}</span><span class="enlarge">${icon('zoom')}</span></button>
  ${rows.length===1?singleWall(w):`<div class="wall-info"><div><h3><button data-wall="${w.id}">${esc(w.title)}</button></h3><p>${esc(w.blurb)}</p></div>${heart('wall/'+w.id)}</div>`}
 </article>`).join('')}</div>`
}
function artTitle(){
 return DB.title==='如衣的画本'?' <img class="mark" src="assets/wordmark.svg" alt="如衣的画本">':esc(DB.title)
}
function homeGallery(stories,walls){
 // 单元优先，未指定代表图时回退到该单元的第一张，保留不属于漫画的独立作品。
 const picks=new Map()
 for(const w of walls){
  if(!picks.has(w.story)||w.featured)picks.set(w.story,w)
 }
 const order=new Set([...stories.map(s=>s.story),...picks.keys()])
 return Array.from(order,id=>picks.get(id)).filter(Boolean)
}
let galleryIndex=0
const gallerySize=6
function galleryRows(){
 const rows=homeGallery(DB.stories,DB.walls)
 // 留一个位置给正在跨年的那张合照。
 const year=rows.findIndex(w=>w.id==='two-years-together')
 if(year>=gallerySize)rows.splice(gallerySize-1,0,rows.splice(year,1)[0])
 return rows
}
function galleryContents(rows){
 const groups=Math.ceil(rows.length/gallerySize)
 const start=galleryIndex*gallerySize
 return wallGrid(rows.slice(start,start+gallerySize),true)+(groups<=1?'':`<div class="pick-nav" role="group" aria-label="切换首页代表壁纸"><button class="round" type="button" data-picks="-1" aria-label="上一组壁纸">${icon('left')}</button><span role="status" aria-live="polite">${galleryIndex+1} / ${groups}</span><button class="pick-forward" type="button" data-picks="1" aria-label="下一组壁纸">换一组 ${icon('right')}</button></div>`)
}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('button[data-picks]')
 if(!btn)return
 const shelf=btn.closest('.wall-shelf'),inside=shelf?.querySelector('.pick-pages')
 if(!inside)return
 const list=galleryRows(),groups=Math.ceil(list.length/gallerySize)
 galleryIndex=(galleryIndex+Number(btn.dataset.picks)+groups)%groups
 inside.innerHTML=galleryContents(list)
 const target=inside.querySelector('[data-wall]')
 if(target)target.focus({preventScroll:true})
 shelf.scrollIntoView({behavior:'instant',block:'start'})
})
function homepage(){
 const pack=DB.packs.find(p=>p.id==='two-cats-moods')||DB.packs[0],books=DB.stories.slice(0,3),gallery=galleryRows()
 return `<section class="hero">
  <div class="container stage"><div class="intro">
   <div class="eyebrow">${arts.shine}<span>RUYI’S SKETCHBOOK</span>${arts.shine}</div>
   <h1>${artTitle()}</h1>
   <p>你好呀，我是如衣！<br>来读一篇漫画，带走一个小表情吧。</p>
   <div class="cta"><a class="btn coral" href="#/comics">${icon('book')}翻开漫画</a><a class="btn yellow" href="#/stickers">${icon('smile')}挑个表情</a></div>
  </div>
  <div class="cover-art"><img class="artist" fetchpriority="high" src="assets/sketchbook.webp" width="1536" height="1024" alt="戴红色贝雷帽的画师正画下最后一笔，纽扣兔从摊开的画本里蹦了出来。"></div>
  <div class="dashes" aria-hidden="true"><svg viewBox="0 0 330 155" fill="none"><path d="M-4 68C43 67 64 152 146 99C191 69 144 39 124 66C103 102 185 136 273 69" stroke="currentColor" stroke-linecap="round" stroke-width="2.5" stroke-dasharray="6 9"/></svg>${arts.flower}</div>
  </div>
 </section>
 <div class="container home">
 <div class="shelves${books.length===3?' trio':''}${pack?'':' books-only'}">
  <section class="shelf">${heading('漫画书架','book','#/comics','全部漫画 · '+DB.stories.length)}${storyShelf(books)}</section>
  ${pack?`<section class="shelf">${heading('表情包','patch','#/stickers','全部表情')}
   <div class="sticker-sheet">${arts.tape}
   ${stickerGrid(stickers.filter(x=>x.pack===pack).slice(0,8),true)}
   <div class="sheet-bottom"><a href="#/stickers/${pack.id}">${esc(pack.title)}</a>${packAction(pack)}</div></div>
  </section>`:''}
 </div>
 ${gallery.length?`<section class="shelf wall-shelf">${heading('壁纸画廊','frame','#/walls','全部壁纸 · '+DB.walls.length)}<div class="pick-pages">${galleryContents(gallery)}</div></section>`:''}
 </div>`
}
const shelfTypes={daily:'日常小剧场',story:'正篇单元剧',holiday:'节日特别篇',diary:'一格日记',pocket:'口袋书'}
function shelfFilters(all,group,key){
 const types=Object.keys(shelfTypes).filter(t=>all.some(x=>x.kind===t))
 const active=types.includes(key)?key:''
 const options=['',...types].map(id=>{
  const count=all.filter(x=>!id||x.kind===id).length
  return `<a href="#/${group}${id?'/'+id:''}" ${active===id?'aria-current="page"':''}>${shelfTypes[id]||'全部'}<b>${count}</b></a>`
 }).join('')
 return {active,nav:types.length>1?`<nav class="shelf-filters" aria-label="按故事类型筛选">${options}</nav>`:'',list:all.filter(s=>!active||s.kind===active)}
}
function comicsPage(){
 const {nav,list}=shelfFilters(DB.stories,'comics',route[1])
 return `<div class="container inner">${toolbar('漫画书架','每一本都是独立的小故事，挑喜欢的那本翻开就好。','book',`<a class="more" href="#/series">按系列找 ${icon('arrow')}</a>`)}
 ${nav}${storyShelf(list,true)}</div>`
}
function collectionButtons(){
 if(DB.packs.length<2)return ''
 return `<nav class="pack-tabs"><a href="#/stickers">所有表情</a>${DB.packs.map(p=>`<a href="#/stickers/${p.id}">${esc(p.title)}</a>`).join('')}</nav>`
}
function packBlock(pack){
 return `<section class="pack">
  <div class="pack-head"><div><h2>${esc(pack.title)}</h2>${seriesTag(pack.series)}</div>${packAction(pack)}</div>
  ${stickerGrid(stickers.filter(s=>s.pack===pack))}
 </section>`
}
function stickerPage(id){
 const packs=DB.packs.some(p=>p.id===id)?DB.packs.filter(p=>p.id===id):DB.packs
 return `<div class="container inner">${toolbar('表情包','点一下就能看大图，挑张表情送给聊天框里的朋友。','patch',`<button class="btn ivory compact" data-shuffle>${icon('sparkle')}随机挑一张</button>`)}
 <div class="filter-bar">${collectionButtons()}<label class="filter">${icon('search')}<input type="search" id="filter" autocomplete="off" placeholder="搜表情，比如开心、谢谢" aria-label="搜索表情或心情"><span id="found" role="status"></span></label></div>
 ${packs.map(packBlock).join('')}
 <div class="no-result" hidden><img src="assets/bunny.svg" alt=""><p>没翻到这个表情，换个词试试？</p><button data-clear class="more">看全部表情 ${icon('arrow')}</button></div></div>`
}
function filterItems(raw){
 const query=raw.trim().toLowerCase()
 let count=0
 $$('.stamp',main).forEach(el=>{
  const st=stickers.find(x=>x.key===$('[data-emoji]',el).dataset.emoji)
  el.hidden=query!==''&&![st.text,st.pack.title,...st.keys].some(s=>s.toLowerCase().includes(query))
  if(!el.hidden)count++
 })
 $$('.pack',main).forEach(el=>el.hidden=!$('.stamp:not([hidden])',el))
 $('.no-result').hidden=!!count
 $('#found').textContent=query?count+' 张':''
 $('[data-shuffle]').disabled=!count
}
function wallsPage(){
 return `<div class="container inner">${toolbar('壁纸画廊','把故事里的某一刻，留在每天点亮的屏幕上。','frame')}
 ${wallGrid(DB.walls)}
 <div class="note">选图后可以查看可用的尺寸。横屏先对照屏幕比例，再选清晰度。<a href="#/credits">查看创作与署名</a></div></div>`
}

function openSticker(key,pool,sample=false){
 const s=stickers.find(x=>x.key===key);if(!s)return
 sample=!!(sample&&s.chat)
 const art=`<img src="${esc(s.src)}" alt="${esc(s.text)}">`
 const exchange=`<div class="example"><div class="question">${esc(s.chat)}</div>${art}</div>`
 showPopup(`<div class="try-sticker">${s.chat?`<button class="more" data-sample aria-pressed="${sample}">${icon(sample?'zoom':'smile')}${sample?'看大图':'放进聊天框试试'}</button>`:''}${linkButton('#/stickers/'+s.pack.id+'/'+s.id)}</div>
  <div class="pop-art">${sample?exchange:art}${arrows(pool)}</div>
  <div class="pop-caption"><div><h2 id="pop-title">${esc(s.text)}</h2><p>${s.pack.transparent?esc(s.pack.title)+` · 透明 PNG`:`跨年特别篇 · PNG`}</p></div>
  ${heart('emoji/'+s.key,true)}</div>
  <div class="pop-end"><a data-png="${s.key}" download="如衣_${esc(s.text)}.png" class="btn coral" href="${esc(s.src)}">${icon('save')}保存这张</a>${packAction(s.pack)}</div>`,'sticker-pop',{kind:'emoji',id:key,pool,sample})
}
function openWall(id,pool){
 const w=DB.walls.find(x=>x.id===id);if(!w)return
 showPopup(`<div class="wall-pop-art"><img src="${esc(w.src)}" alt="${esc(w.title)}">${arrows(pool)}</div>
  <div class="pop-caption"><div><h2 id="pop-title">${esc(w.title)}</h2><p>${esc(w.blurb)}</p></div><div class="wall-share">${linkButton('#/walls/'+w.id)}${heart('wall/'+w.id,true)}</div></div>
  ${w.preview?`<p class="draft-note">这是画稿预览。</p>`:`${location.protocol==='file:'?'<p class="draft-note">本地浏览时，点尺寸打开原图，右键或长按就能另存。</p>':''}<div class="choices">${w.downloads.map(d=>`<a href="${esc(d.url)}" target="_blank" rel="noopener" download="如衣_${esc(w.title)}_${d.size.replace(' × ','x')}.jpg">${icon('save')}<span><b>${esc(d.name)}</b><small>${esc(d.size)} · ${(d.bytes/1e6).toFixed(1)} MB</small></span></a>`).join('')}</div>`}`,
  'wall-pop',{kind:'wall',id,pool})
}
function sectionIf(list,name,art,fn){
 return list.length?`<section class="col-block">${heading(name,art)}${fn(list)}</section>`:''
}
function seriesPage(id){
 const col=Object.hasOwn(DB.collections,id)?DB.collections[id]:null
 if(col){
  const where=t=>t.series===id
  return `<div class="container inner"><a href="#/series" class="more back-link">${icon('back')}全部系列</a>
    ${toolbar(col.name,col.bio,'flower')}
    ${sectionIf(DB.stories.filter(where),'漫画','book',s=>storyShelf(s,true))}
    ${DB.packs.filter(where).map(packBlock).join('')}
    ${sectionIf(DB.walls.filter(where),'壁纸','frame',s=>wallGrid(s))}</div>`
 }
 const entries=Object.entries(DB.collections).sort(([a],[b])=>+!!DB.packs.find(p=>p.series===b)-+!!DB.packs.find(p=>p.series===a))
 return `<div class="container inner">${toolbar('系列','从喜欢的角色出发，看看他们还有哪些故事。','flower')}
  <div class="collections">${entries.map(([key,c])=>{
   const each=x=>x.series===key
   const art=stickers.filter(each).slice(0,3),w=DB.walls.find(each),b=DB.stories.find(each)
   const counts=[[DB.stories,'本漫画'],[stickers,'张表情'],[DB.walls,'张壁纸']].map(([rows,unit])=>rows.filter(each).length?rows.filter(each).length+' '+unit:'').filter(Boolean)
   return `<a class="collection" href="#/series/${key}">
    <div class="collection-art ${art.length?'grid-paper':''}">${art.length?art.map(s=>`<img alt="" src="${esc(s.src)}">`).join(''):`<img alt="" class="landscape" src="${esc(w?.mini||b?.poster)}">`}</div>
    <div class="collection-label"><div><h2>${esc(c.name)}${c.kind?`<small class="col-kind">${esc(c.kind)}</small>`:''}</h2><p>${esc(c.bio)}</p><small>${counts.join('　·　')}</small></div>${icon('arrow')}</div>
   </a>`
  }).join('')}</div>
  ${sectionIf(DB.stories.filter(x=>!x.series),'独立短篇','book',s=>storyShelf(s,true))}
  ${DB.packs.filter(x=>!x.series).map(packBlock).join('')}
  ${sectionIf(DB.walls.filter(x=>!x.series),'独立壁纸','frame',s=>wallGrid(s))}
  </div>`
}
function empty(line,url,action){
 return `<div class="empty"><img src="assets/bunny.svg" alt=""><p>${esc(line)}</p><a class="btn coral compact" href="${url}">${esc(action)} ${icon('arrow')}</a></div>`
}
function savedPage(){
 return `<div class="container inner">${toolbar('我的收藏','小心心和阅读进度会记在这台设备的当前浏览器里。','heart')}
  ${count()?sectionIf(DB.stories.filter(t=>fav.has('story/'+t.id)),'漫画','book',s=>storyShelf(s,true))+
   sectionIf(stickers.filter(t=>fav.has('emoji/'+t.key)),'表情','patch',s=>stickerGrid(s))+
   sectionIf(DB.walls.filter(t=>fav.has('wall/'+t.id)),'壁纸','frame',s=>wallGrid(s)):
   empty('遇到喜欢的画，点一下小心心，就能在这里找到它。','#/','去逛逛')}</div>`
}
function aboutPage(){
 return `<div class="container inner"><section class="about">
 <div><h1>你好呀，我是<img src="assets/signature.svg" alt="如衣"></h1>
 <p>我喜欢画故事里特别小的事。比如下班前借来的五分钟，又比如，一只兔子想说谢谢，要鞠多深的躬才好。</p>
 <p>有些故事要画满十几页，有些只要一个表情就够了。希望你在这里翻到的那一张，刚好能发给想起的那个人。</p>
 <div class="cta"><a class="btn coral compact" href="#/series">去看系列 ${icon('arrow')}</a><a href="#/credits" class="more">创作与署名</a></div></div>
 <img class="about-art" src="assets/sketchbook.webp" alt="画师与纽扣兔"></section></div>`
}
function creditsPage(){
 const a=(url,txt)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${esc(txt)} ${icon('link')}</a>`
 const sheet='https://github.com/lmy414/ai-chan-sheets/',ref='9854f42f17dbe189cfa04f7625ebffec0b56893d'
 return `<article class="container inner credits">${toolbar('创作与署名','这里记着画本里每一位朋友的来处。','book')}
 <h2>如衣与纽扣兔</h2><p>画本策划、故事编排与二创署名为如衣。首页的画师是虚构形象。站点插画使用 AI 生成，纽扣兔的聊天表情用矢量线条绘制。可以把透明表情保存下来，送进日常聊天。</p>
 <h2>${esc(DB.collections.chat?.name||'AI 娘的故事')}</h2>
 <p>《这张照片拍了两年》里的两张合影做成了壁纸，加演里的「收到。」也能带进聊天框。《第一场雪》留住了圣诞夜拆礼物的那一刻，《今天也在摸鱼》的同名壁纸里还藏着一只小黄鸭。</p>
 <p>本系列为非官方、非商业的虚构同人作品，画面使用 AI 生成。漫画和壁纸经过重新构图、表情与服饰调整，漫画另行编写分镜、对白并排制字标。高清壁纸和漫画高清页经过超分辨率放大，字标和对白另行排印。原角色、产品名和品牌标识的权利归相应权利人。</p>
 <ul><li>AI 娘造型参考 ZipZipPipe ${a('https://www.pixiv.net/artworks/148186519','《AI娘化》')}，保留署名，仅作非商业使用。</li>
 <li>鲸鱼娘「溟月」原设为上善无形，见${a('https://www.bilibili.com/opus/1231977657712771073','原始声明')}及${a('https://www.bilibili.com/opus/1253873972180680713','非商业二创说明')}。DeepSeek 女仆造型由 ZipZipPipe 改编，见${a('https://www.bilibili.com/video/BV1tE9XBbErS/','《大AI和小AI们》')}。</li>
 <li>服饰、表情及配饰参考 lmy414 ${a(sheet+'tree/'+ref,'《AI 娘设定图集》')}。补全工作 © 2026 lmy414，见${a(sheet+'blob/'+ref+'/LICENSE','图集许可范围')}。</li>
 <li>称呼与性格参考 Mr. Denial（否定先生）编写的${a('https://github.com/Tiramisu-neko/ai-character-cards-and-lore/tree/8966f9ac485588ae298fb541c75c992d2f47b7e4','《角色设定与创作手册》及角色卡')}。</li></ul>
 <p>鲸鱼娘衍生设计和图集补全内容的改编部分按 ${a('https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans','CC BY-NC-SA 4.0')} 署名、非商业性使用、相同方式共享。${a('https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode','许可全文')}。其他角色与第三方资料沿用各自使用条件。</p>
 <p><a href="${esc(DB.credits||'CREDITS.md')}" target="_blank" rel="noopener">完整创作记录 ${icon('link')}</a></p>
 <h2>声音和相机</h2><p>翻页、拍照等音效由 OpenAI Sound 生成并剪辑。声音默认关闭，拍照用的是故事里的插图，不调用设备的相机或麦克风。《借我一会儿呼噜声》可自选一段声音在设备上试听，录音不会上传或存入画本。</p>
 <h2>关于收藏</h2><p>本页无需登录。收藏、阅读进度、画本音效偏好和夜间模式保存在当前浏览器。小房间、信件、拍立得和阅读便签也只保存在当前浏览器。换设备前，可从<a href="#/mine/archive">房间存档</a>导出房间、信件与相册，便签在<a href="#/mine/issues">新作书桌</a>单独导出。清除站点数据会一并清除本机记录。</p></article>`
}
