/* 新作书桌 · 从同一份漫画、互动及壁纸目录取图。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const {art,action:act,link,episodes:{list}}=S
const base=S.base+'stories/',tiny=base+'mini/',welcome=tiny+'welcome.webp',full='last-light'
const book=id=>DB.stories.find(s=>s.id===id)
const shelves=[['open-door',full],['eighth-day','let-go-duck'],['living-bakery','borrow-purr'],['return-monday','three-sips']]
const ids=shelves.flat().filter(id=>book(id)&&(list.has(id)||id===full))
const inSeries=(id,g)=>g==='all'||book(id)?.series===g||(id===full&&g==='cat')
const pickup=['living-bakery','three-sips','open-door','eighth-day','borrow-purr','let-go-duck','return-monday',full].filter(x=>ids.includes(x))
const count=list.size,length=pickup.reduce((a,id)=>a+book(id).pages.length-1,0)
const catpack=DB.packs.find(p=>p.id==='two-cats-moods')
const {paper:printPDF,album,zine,frames:printing}=DB.desk,pdfShop=printPDF.bakery
const zBook=book('last-letter-pocket')
const teasers={
 'open-door':'塔塔抓了半天玻璃。门一开，它扭头就跑。', 
 'last-light':'灯都关了，喵喵怎么还守着电梯？',
 'living-bakery':'喂食器一响，我给朋友画的面包房开溜了。',
 'borrow-purr':'想借五分钟呼噜声。录到第三次，床头多了个声音。',
 'eighth-day':'说好改天去放风筝。她真买到了去星期八的票。',
 'let-go-duck':'空手回家十二天，Grok 次次都说，差一点！',
 'return-monday':'会走路的纸箱来退货。要退的竟是星期一。',
 'three-sips':'单口讲不出口？来，先替我喊三单果茶。'
}
const accents=['#ffdc86','#b9e6da','#ffd0b9','#c7d9fa','#e0d4fc','#ffd68d','#ace2df','#ffb5a6']
const mark=id=>S.dayDrops.find(d=>d.slug===id)
const progress=()=>S.dayDrops.filter(d=>d.slug&&S.access(d.id)).length
const label=id=>({chat:'对话框外',cat:'喵喵和塔塔',buttons:'纽扣兔'})[id]||'如衣的画本'
const options=[['books','漫画','book'],['walls','壁纸','wall'],['paper','纸品和表情','smile'],['toys','纪念物','sparkle']]
const cats=[['all','全部'],['cat','喵喵和塔塔'],['chat','对话框外'],['buttons','纽扣兔']]
const mode=()=>options.find(t=>t[0]===route[2])?.[0]||'books'
const group=()=>cats.find(t=>t[0]===route[3])?.[0]||'all'
const pages=t=>t.pages.length-Number(t.hasCover)
const address=(m,cat='all')=>'#/mine/issues/'+m+(cat==='all'||!['books','walls'].includes(m)?'':'/'+cat)
const current=(i,key='+')=>i?' aria-current="'+(key==='+'?'page':'true')+'"':''
const headline=()=>`<header class="is-hero">
 <div class="is-copy">
 <div class="is-brow"><span>如衣的画本</span><i></i>本期上新</div>
 <h1><img src="${base}shelf.svg" alt="新作书桌" width="511" height="144"></h1>
 <p>${pickup.length} 篇故事，${length} 页正文。<br>翻到有小图案的那页，可以伸手帮个忙。</p>
 <div class="is-go">${act('pick-one',icon('sparkle')+' 让猫挑一本','','dk-btn golden')}
 ${act('peek-paws','看喵喵的四格 '+icon('arrow'),'','dk-link')}</div>
 </div>
 <button type="button" data-desk="pick-one" aria-label="请喵喵和塔塔帮我挑一本漫画" class="is-photo"><img width="1774" height="887" src="${welcome}" alt="窗边的书桌上，喵喵垫着书，塔塔把小鱼递给书里的纽扣兔。"></button>
</header>`
function nav(m,g){
 const alt=m==='books'||m==='walls'
 return `<div class="is-nav">
 <nav aria-label="新作书桌目录">${options.map(([id,t,i])=>`<a data-issue href="${address(id,alt&&id===m?g:'all')}"${current(m===id)}>${icon(i)}<span>${t}</span>${id==='toys'?'<small class="is-rank">'+progress()+'/'+count+'</small>':''}</a>`).join('')}</nav>
 ${alt?`<nav class="is-groups" aria-label="按系列挑选">${cats.map(([id,t])=>`<a data-issue href="${address(m,id)}"${current(g===id,'true')}>${t}</a>`).join('')}</nav>`:''}
 </div>`
}
const routeTo=(s,p,content,cls)=>`<a href="#/read/${s.id}/${p}" class="${cls}" data-story="${s.id}">${content}</a>`
const external=(href,t,cls,alt='')=>`<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener"${alt?' aria-label="'+esc(alt)+'"':''}>${t}</a>`
const pocket=(a,t)=>external(S.pdf(a),icon('sheet')+' '+t,'dk-link is-pdf','打开《'+a.title+'》的 PDF')
function playButton(id,label='',cls='dk-btn is-quick'){
 const it=list.get(id)
 if(id===full)return act('elevator',icon('play')+(label||'按电梯'),'desk',cls)
 return act('paper-play',icon('play')+(label||(id==='let-go-duck'?'给小鸭转个身':it.label)),id+'/desk',cls)
}
function readyRead(s){
 const v=readingAt(s)
 if(v==='0'||v==='g0')return routeTo(s,0,icon('book')+' 阅读','dk-link is-start')
 const x=v.startsWith('g')?'第 '+(+v.slice(1)+1)+' 格':'第 '+v+' 页'
 return routeTo(s,v,icon('book')+' 续读'+x,'dk-link is-start')
}
function bookCard(s){
 const id=s.id,it=list.get(id),np=mark(id),own=np&&S.access(np.id)
 return `<article class="is-volume" style="--paper-tint:${accents[pickup.indexOf(id)]}">
 ${routeTo(s,0,`<img src="${esc(s.poster)}" alt="从封面读《${esc(s.title)}》" width="768" height="1024" decoding="async">
 <span class="is-sticker">${id===full?'双猫来客串':label(s.series)}</span>
 ${np?`<span class="is-medal" title="${own?'已收到':'可收集'}${np.name}" data-won="${own}">${art(np.id)}<i>${icon('tick')}</i></span>`:''}`,'is-cover')}
 <div class="is-label"><small>${pages(s)} 页 ｜ 第 ${it?.at||10} 页有互动</small>
 <h2>${routeTo(s,0,esc(s.title),'is-title')}</h2>
 <p>${esc(teasers[id]||s.blurb)}</p></div>
 <div class="is-card-bottom"><div class="is-open">${readyRead(s)}${pocket(s,'PDF')}</div>
 ${playButton(id)}</div>
 </article>`
}
const wallLink=(it,d)=>{
 const title=esc(S.printTitle(d,it)),caption=d===S.phoneIn(it)?'锁屏':d.name
 const file='如衣_'+title+'_'+d.size.replace(' × ','x')+'.jpg'
 const verb=location.protocol==='file:'?'打开原图':'保存'
 return `<a class="is-dl" href="${esc(d.url)}" target="_blank" rel="noopener" download="${file}" aria-label="${verb}《${title}》 ${d.size}">${icon('save')}<span>${caption}<small>${d.size}</small></span></a>`
}
const pocketWall=DB.walls.find(w=>w.id==='last-letter-wall')
function walls(g){
 const pool=pickup.map(id=>DB.walls.find(w=>w.story===id)).filter(w=>w&&inSeries(w.story,g))
 const naps=DB.walls.find(w=>w.id==='two-cats-wall')
 if(naps&&['cat','all'].includes(g))pool.push(naps)
 if(['cat','buttons','all'].includes(g))pool.push(pocketWall)
 return `<section class="is-walls" aria-label="按故事选桌面壁纸和手机锁屏">${pool.map(w=>{
  const phone=S.phoneIn(w),s=book(w.story),t=phone&&S.printTitle(phone,w)
  const gull=w===pocketWall,cover=`<img src="${esc(w.mini)}" width="720" height="405" loading="lazy" alt="${esc(w.title)}">${icon('zoom')}`
  const source=gull?external(zine,'《最后一封》','dk-link'):s?routeTo(s,0,'《'+esc(s.title)+'》','dk-link'):external(album,'双猫合照簿','dk-link')
  return `<article class="is-card">
   <div class="is-pair${phone?'':' only'}">
   ${`<button type="button" data-wall="${w.id}" class="is-deskpic" aria-label="预览壁纸${esc(w.title)}">${cover}</button>`}
   ${phone?external(phone.url,`<img src="${window.RuyiMini[w.id]}" width="144" height="312" loading="lazy" alt="${esc(t)} 手机壁纸">`,'is-phone','打开《'+t+'》手机原图'):''}
   </div>
   <h2>${esc(w.title)}${phone?`<small>锁屏「${esc(t)}」</small>`:''}</h2>
   <div class="is-downloads">${w.downloads.map(d=>wallLink(w,d)).join('')}</div>
   <div class="is-links">${source}${gull?external(printPDF.fold,icon('book')+' 折一本','dk-link'):link('photos/'+w.id,icon('dkcam')+' 拍立得','dk-link')}</div>
  </article>`
 }).join('')}</section>`
}

function paper(){
 const bun=book('button-bun-letter'),bakery=book('living-bakery')
 return `<section class="is-prints" aria-label="剪贴、表情和短篇">
 <article class="is-card">
  ${external(pdfShop,`<img class="is-press" src="${tiny}print.webp" width="1000" height="708" alt="纸上面包房的两种店面与拼贴方法">`,'is-print')}
  <small>《原画跑了！》 · 横向 A4 剪贴</small><h2>客厅里开家面包房</h2>
  <p>小店面一张纸，大店面四张纸。第 7 页有四位店员和一张等你写的招牌。选实际大小，先量一量第 1 页的校准线。</p>
  <div class="is-act">${external(pdfShop,icon('sheet')+' 下载拼贴册','dk-btn golden')}${playButton(bakery.id,'用照片开店','dk-link')}</div>
 </article>
 <article class="is-card">
  ${external(DB.desk.stickers,`<span class="is-samples">${[6,4,11,12,16,17].map(i=>`<img src="${esc(catpack.items[i].src)}" alt="${esc(catpack.items[i].text)}" loading="lazy">`).join('')}</span>`,'is-print')}
  <small>猫咪日常 · 透明 PNG</small><h2>带两位店员去聊天</h2>
  <p>喵喵是实心的，塔塔是毛绒的。挑一张放进聊天框试试，或打包带走。</p>
  <div class="is-act"><a class="dk-btn golden" href="${catpack.zip}" download="如衣_喵喵和塔塔_${catpack.count}张.zip">${icon('save')}${catpack.count} 张打包</a><a href="#/stickers/${catpack.id}" class="dk-link">看单张 ${icon('arrow')}</a>${external(album,'翻合照簿','dk-link')}</div>
 </article>
 <article class="is-card is-mini is-calendar">
  ${external(album+'#month',['02','06','10'].map((n,i)=>`<img src="${tiny}month-${n}.webp" width="386" height="546" alt="${['塔塔叼红包','一起吹风扇','落叶落在喵喵头上'][i]}" loading="lazy">`).join(''),'is-months','做一张双猫月历')}
  <div><small>猫咪日常 · 12 张竖版 A4</small><h2>喵喵和塔塔的 2027 年</h2>
  <p>挑张合照，给喜欢的日子盖个爪印。还可以写一句悄悄话，挂到下个月。</p>
  <div class="is-act">${external(album+'#month',icon('sparkle')+' 自己做月历','dk-btn golden')}${external(printPDF.calendar,'全年 PDF '+icon('arrow'),'dk-link')}</div></div>
 </article>
 <article class="is-card is-mini is-gull">
  ${external(zine,'<img src="'+esc(zBook.poster)+'" alt="海鸥衔着一封信飞过海湾">','is-letter')}
  <div><small>${S.access('n7')?'海鸥邮差的回信':'时光邮局'} · 八页口袋书</small><h2>最后一封</h2>
  <p>寄给邮局里最后下班的那一位。谁收到了？翻到封底，借塔塔的爪子按个印。</p>
  <div class="is-act">${external(zine,icon('book')+' 翻开口袋书','dk-btn golden')}${external(printPDF.fold,'折一本 '+icon('arrow'),'dk-link')}${external(S.pdf(zBook),'顺读 PDF','dk-link')}</div></div>
 </article>
 <article class="is-card is-mini is-short">
  ${routeTo(bun,0,`<img src="${bun.poster}" alt="给信封一个大拥抱的纽扣兔">`,'is-letter')}
  <div><small>寄信之前 · 一格日记</small><h2>${bun.title}</h2>
  <p>给明天的自己写封信。今天想说的，今天就装进信封。</p>
  <div class="is-act">${link('post',icon('dkmail')+' 打开邮局','dk-btn golden')}${pocket(bun,'单页 PDF')}</div></div>
 </article>
 </section>`
}
function dropList(){
 return `<section class="is-toys">
  <div class="is-instruct"><div><h2>把小故事带回房间</h2><p>玩到最后一步，就会收到一件摆件。可以把它贴在拍立得和信封上。七件集齐，海鸥就来上班。</p></div>${link('room/dailies',icon('dklamp')+' 看我的抽屉','dk-btn golden')}</div>
  <div class="is-toygrid">${S.dayDrops.map(d=>{
   const won=S.access(d.id),s=book(d.slug),gull=d.id==='n7'
   return `<article class="is-card is-toy" data-trophy="${d.id}" data-have="${won}">
    <div class="is-trophy">${art(d.id)}<b>${won?'已收好':gull?'集齐礼':'待领取'}</b></div>
    <h2>${d.name}</h2><p>${esc(d.hint)}</p>
    <div class="is-card-bottom">${s?routeTo(s,0,'《'+esc(s.title)+'》','is-source'):''}
    ${gull&&won?external(zine,'《最后一封》','is-source'):''}
    ${gull?link(won?'post/gull':'room/dailies',icon(won?'dkmail':'dklamp')+(won?'盖一枚海鸥章':'看看抽屉'),'dk-btn is-quick'):playButton(d.slug,won?'再玩一次':'动手试试')}</div>
   </article>`
  }).join('')}</div>
 </section>`
}
const select=(g)=>pickup.filter(id=>inSeries(id,g))
function area(m,g){
 return m==='toys'?dropList():m==='walls'?walls(g):m==='paper'?paper():`<section aria-label="读漫画" class="is-grid">${select(g).map(id=>bookCard(book(id))).join('')}</section>`
}
function topper(){
 return `<div class="is-tail">
  ${S.noteLink?.()||""}
  ${link('room/dailies',icon('dklamp')+' 小房间','dk-link')}
  ${link('post',icon('dkmail')+' 时光邮局','dk-link')}
  ${link('photos',icon('dkcam')+' 拍立得','dk-link')}
  ${link('days',icon('sparkle')+' 我的彩蛋','dk-link')}
  <a href="#/comics" class="dk-link">全部漫画 ${icon('arrow')}</a>
 </div>`
}
let scrollTarget=''
function desk(){
 const m=mode(),g=group(),here=location.hash
 queueMicrotask(()=>{
  if(location.hash!==here)return
  document.title='新作书桌 · '+options.find(v=>v[0]===m)[1]+' · 如衣的画本'
  if(scrollTarget===here){
   scrollTarget=''
   const menu=$('.is-nav'),at=menu?.querySelector('a[href="'+here+'"]')
   at?.focus({preventScroll:true})
   menu?.scrollIntoView({block:'start',behavior:'instant'})
  }
 })
 return `<div class="container desk is-table">${headline()}${nav(m,g)}
 <p class="dk-notice" id="desk-no-store" ${S.temp?'':'hidden'}>当前浏览器不能保留进度，请在离开前导出${link('archive','房间备份','dk-link')}。</p>
 ${m==='walls'&&location.protocol==='file:'?'<p class="is-originals">点尺寸打开原图，右键或长按图片即可保存。</p>':''}
 ${area(m,g)}
 <p class="is-fine">${m==='books'?'可跳过互动，PDF 里也有完整结局。':m==='walls'?'点桌面图预览，点锁屏看竖图。原图按需打开。':m==='toys'?'摆件保存在当前浏览器里。换设备前可以导出房间备份。':'印出来，或者留在自己的屏幕上。'} <a href="#/credits">创作与署名</a></p>
 ${topper()}</div>`
}
const old={homepage,savedPage}
function lead(){
 return `<aside class="is-shortcut"><a class="desk" href="#/mine/issues">
 <img src="${welcome}" alt="" width="218" height="109"><div><strong>新作书桌</strong><span>${pickup.length} 篇互动漫画，${count} 件小礼物。</span></div>
 <b>去翻翻 ${icon('arrow')}</b></a></aside>`
}
function addLead(s){
 const match='<aside class="desk dk-entry">'
 return s.includes(match)?s.replace(match,()=>lead()+match):s
}
homepage=function(...args){
 const body=addLead(old.homepage(...args))
 return body.replace(/<aside class="is-shortcut">[\s\S]*?<\/aside><aside class="desk dk-entry">[\s\S]*?<\/aside>/,m=>'<div class="desk-pair">'+m+'</div>')
}
savedPage=function(...a){
 if(route[1]==='issues')return desk()
 return addLead(old.savedPage(...a))
}
main.addEventListener('click',e=>{
 const a=e.target.closest('a[data-issue]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
 if(a.hash!==location.hash)scrollTarget=a.hash
 else {e.preventDefault();$('.is-nav',main)?.scrollIntoView({block:'start',behavior:'instant'})}
},true)
let pile=[],person=-1
S.actions['pick-one']=()=>{
 const scope=mode()==='books'?group():'all',opts=select(scope)
 if(scope!==S.pickScope){pile=[];S.pickScope=scope}
 if(!pile.length){
  const unseen=opts.filter(id=>!Object.hasOwn(resume,id))
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  pile=[...shuffle(unseen),...shuffle(opts.filter(id=>!unseen.includes(id)))]
  if(pile.length>1&&pile[0]===S.lastPick)pile.push(pile.shift())
 }
 const id=pile.shift()||pickup[0],s=book(id);S.lastPick=id
 person=(person+1)%2
 const picker=person?'塔塔把这本叼来了。':'喵喵把手垫在这本上。'
 showPopup(`<div class="desk is-suggest"><div class="is-hold">${art(person?'m4':'m2')}<h2 id="pop-title">${picker}</h2></div>
 <div class="is-reading">${routeTo(s,0,'<img src="'+esc(s.poster)+'" alt="'+esc(s.title)+'">','is-choice')}
 <div><small>${label(s.series)} · ${pages(s)} 页</small><h2>${esc(s.title)}</h2><p>${esc(teasers[id])}</p>
 <div class="is-act">${routeTo(s,readingAt(s),(readingAt(s)==='0'?'翻开它':'接着读')+icon('arrow'),'dk-btn golden')}${opts.length>1?act('pick-one','换一本','','dk-link'):''}</div></div></div></div>`,'dk-modal is-box',{kind:'desk'})
}
S.actions['peek-paws']=()=>{
 const s=book(full)
 showPopup(`<div class="desk is-check">
 <small>《全公司只有它全勤》 · 幕后花絮</small><h2 id="pop-title">喵喵的四个镜头</h2>
 <p>并排坐着，喵喵和塔塔差不多大。跟到电梯门口，再瞧一眼它的圆脸和白围脖。</p>
 ${external(printing,'<img src="'+window.RuyiMini['four-paws']+'" alt="喵喵四个镜头，点击打开大图">','is-big')}
 <div class="is-numbs">${[4,6,7,11].map(i=>routeTo(s,i,'第 '+i+' 页','dk-btn')).join('')}</div>
 <div class="is-act">${routeTo(s,0,'从头读 '+icon('arrow'),'dk-btn golden')}${pocket(s,'整篇 PDF')}${playButton(full,'按电梯','dk-link')}${external(album,'翻合照簿 '+icon('arrow'),'dk-link')}</div>
 </div>`,'dk-modal is-box',{kind:'desk'})
}
S.refreshIssues=()=>{
 if(!$('.is-table',main))return
 const dot=$('.is-rank',main);if(dot)dot.textContent=progress()+'/'+count
}
})()
