'use strict'
let reader=null,wide=false,scrollSpy=null
function frameView(s,f){
 const xs=f.shape.map(a=>a[0]),ys=f.shape.map(a=>a[1]),l=Math.min(...xs),t=Math.min(...ys),w=Math.max(...xs)-l,h=Math.max(...ys)-t
 const polygon=f.shape.map(([x,y])=>((x-l)/w*100)+'% '+((y-t)/h*100)+'%').join(',')
 const alt=[f.scene,...f.d.map(([speaker,text])=>[speaker,text].filter(Boolean).join('，'))].join(' ')
 return `<div class="panel-view" style="--ratio:${w/h};aspect-ratio:${w}/${h};clip-path:polygon(${polygon})"><img src="${esc(s.pages[f.p].src)}" draggable="false" alt="${esc(alt)}" style="width:${s.pages[f.p].cw/w*100}%;left:${-l/w*100}%;top:${-t/h*100}%"></div>`
}
function spoken(f){
 const lines=f.d.filter(([actor,text])=>actor!=='拟声'&&text.trim())
 if(!lines.length)return ''
 return `<div class="dialogue" aria-hidden="true">${lines.map(([actor,text])=>`<div>${actor?`<b>${esc(actor)}</b>`:''}<span>${esc(text.trim())}</span></div>`).join('')}</div>`
}
function numberLabel(r){
 if(r.frame)return (r.i+1)+' / '+r.n+' 格'
 if(r.story.opening)return r.i===0?'试读 · 封面':'试读 · 开篇'
 const n=r.story.hasCover?1:0
 return r.i===0&&n?'封面':(r.i+1-n)+' / '+(r.n-n)+' 页'
}
function readSheet(s,i,full=false){
 const p=s.pages[i],ratio=p.w+'/'+p.h
 return `<img class="page-img" width="${p.w}" height="${p.h}" style="aspect-ratio:${ratio};--sheet-ratio:calc(${ratio})" data-sheet="${i}" alt="${esc(p.alt)}" src="${esc(p.src)}" draggable="false" ${full?'loading="lazy"':'fetchpriority="high"'}>`
}
function readPage(id,raw='0'){
 const s=DB.stories.find(x=>x.id===id)
 if(!reader||reader.story.id!==id)wide=false
 const kind=raw.startsWith('g')&&s.frames.length?'g':raw.startsWith('s')?'s':'',frame=kind==='g',long=kind==='s'
 const n=(frame?s.frames:s.pages).length,i=clamp(raw.slice(kind?1:0),n),p=frame?s.frames[i].p:i
 const caption=s.pages[p].title,key=kind+i
 reader={story:s,i,p,caption,kind,frame,long,n}
 resume[id]=key;remember('resume',resume)
 const back=origin.startsWith('#/')&&!origin.startsWith('#/read/')?origin:'#/comics'
 const seg=(type,text)=>`<button data-reader="format" data-type="${type}" aria-pressed="${kind===type}">${text}</button>`
 const up=`<div class="reading-top"><div><a class="round" href="${esc(back)}" title="退出阅读" aria-label="退出阅读">${icon('back')}</a><h1>${esc(s.title)}</h1></div>
 <div class="format">${seg('','整页')}${s.frames.length?seg('g','逐格'):''}${seg('s','长卷')}</div>
 <div>${s.pages[p].hd?'<button class="hd-choice" aria-label="本页高清图与整册 PDF" data-reader="hi" title="高清图与整册 PDF">8K</button>':''}${heart('story/'+id)}<button class="theme" data-theme aria-label="切换夜间模式"></button></div></div>`
 const content=frame?frameView(s,s.frames[i])+spoken(s.frames[i]):long?s.pages.map((_,j)=>readSheet(s,j,true)).join(''):readSheet(s,p)
 return `<div class="reader" data-fit="${wide?'width':'page'}">${up}
 <div class="read-zone ${frame?'frame-zone':long?'strip':''}">${content}</div>
 <div class="reading-bottom"><div class="inkmeter"><div style="width:${(i+1)/n*100}%"></div></div>
  <div class="rail"><button class="rail-action" data-reader="index" aria-label="页码目录">${icon('all')}<span>目录</span></button>
  <div class="rail-mid"><button class="round" aria-label="上${frame?'一格':'一页'}" data-reader="before" ${i===0?'disabled':''}>${icon('left')}</button>
  <button class="position" data-reader="index" aria-label="打开目录"><b aria-live="polite">${numberLabel(reader)}</b><small>${esc(caption)}</small></button>
  <button class="round next-step" aria-label="${i===n-1?'读完了':frame?'下一格':'下一页'}" data-reader="after">${icon(i===n-1?'tick':'right')}</button></div>
  <div class="tools"><button class="rail-action" data-reader="text" aria-label="查看文字版">${icon('sheet')}<span>文字</span></button>
  <button class="rail-action" data-reader="size" aria-label="${wide?'适合窗口':'放大阅读'}" aria-pressed="${wide}">${icon(wide?'zoom':'width')}<span>${wide?'适屏':'放大'}</span></button></div></div></div></div>`
}
function changeReader(key){
 if(!reader)return
 if(popup.open)popup.close()
 const url='#/read/'+reader.story.id+'/'+key
 const focused=document.activeElement?.dataset?.reader
 try{history.replaceState(null,'',url)}catch(_){location.replace(url);return}
 draw()
 if(focused)$('[data-reader="'+focused+'"]',main)?.focus({preventScroll:true})
}
function jumpPage(j,keep=false){
 const r=reader
 if(!r)return
 if(j<0)return
 if(j>=r.n){finishBook(r);return}
 if(r.long&&keep){
  const sheet=$('[data-sheet="'+j+'"]',main)
  sheet?.scrollIntoView({block:'start',behavior:'instant'});trackScroll()
 }else changeReader(r.kind+j)
}
function turn(dir){
 if(reader)jumpPage(reader.i+dir,true)
}
function trackScroll(){
 if(!reader?.long)return
 const r=reader,line=window.innerHeight*.5
 let target=0
 for(const el of $$('.page-img',main)){
  if(el.getBoundingClientRect().top<=line)target=Number(el.dataset.sheet)
 }
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)target=r.n-1
 if(r.i===target)return
 r.i=r.p=target;r.caption=r.story.pages[target].title
 const key='s'+target,url='#/read/'+r.story.id+'/'+key
 try{history.replaceState(null,'',url);previous=url}catch(_){}
 resume[r.story.id]=key;remember('resume',resume)
 $('.position b').textContent=numberLabel(r)
 $('.position small').textContent=r.caption;$('.inkmeter div').style.width=(target+1)/r.n*100+'%'
 $('[data-reader=before]').disabled=target===0
 const after=$('[data-reader=after]');after.innerHTML=icon(target===r.n-1?'tick':'right');after.setAttribute('aria-label',target===r.n-1?'读完了':'下一页')
 document.title=r.story.title+' · '+r.caption+' · '+DB.title
}
window.addEventListener('scroll',()=>{
 if(reader?.long&&!scrollSpy)scrollSpy=requestAnimationFrame(()=>{scrollSpy=null;if(reader?.long)trackScroll()})
},{passive:true})
function prepareReader(){
 const r=reader
 if(r.long){
  requestAnimationFrame(()=>{if(reader===r)$('[data-sheet="'+r.i+'"]')?.scrollIntoView({block:'start',behavior:'instant'})})
 }else if(r.p+1<r.story.pages.length){
  const next=new Image()
  next.decoding='async';next.src=r.story.pages[r.p+1].src
 }
}
function finishBook(r){
 const s=r.story,link=DB.walls.find(w=>w.story===s.story)
 showPopup(`<div class="read-end"><img src="assets/bunny.svg" alt=""><h2 id="pop-title">${s.preview?'试读到这里啦':'读完啦，谢谢你！'}</h2>
  <p>${s.preview?(s.opening?'先替你把第一排的座位留着。':'谢谢你来翻开这个故事。'):(s.interaction?'这回，换你来按快门吧。':s.id==='front-row'?'圣诞快乐。也给你留了一个第一排的位子。':s.id==='paper-duck'?'好啦，今天也记得准点下班。':'把喜欢的这一页，留在心里吧。')}</p>
  ${cameraLink(s,true)}
  <button class="btn coral compact" data-reader="first">${icon('book')}再读一遍</button>
  ${link?`<a class="btn yellow compact" href="#/walls/${esc(link.id)}">${icon('wall')}同篇壁纸</a>`:''}
  <a class="more" href="#/comics">回到漫画书架 ${icon('arrow')}</a></div>`,'finish',{})
}
function hdChoices(r){
 const book=r.story,p=book.pages[r.p]
 if(!p.hd)return
 const no=book.hasCover&&r.p===0?'封面':'第 '+(r.p+Number(!book.hasCover))+' 页',name=esc(book.title)
 const size=b=>(b/1e6).toFixed(1)+' MB'
 showPopup(`<h2 id="pop-title">${esc(p.title)}</h2>
  <div class="hd-spec"><img src="${esc(p.mini)}" alt=""><div><p>${name}</p><strong>${no} · 8K 高清图</strong><small>${p.hdW} × ${p.hdH}　${size(p.hdBytes)}</small></div></div>
  <div class="hd-actions"><a class="btn yellow compact" href="${esc(p.src)}" rel="noopener" target="_blank">${icon('zoom')}看阅读图</a>
  <a class="btn coral compact" href="${esc(p.hd)}" download="如衣_${name}_${no}_8K.jpg">${icon('save')}下载 8K</a></div>
  ${book.pdf?`<a class="hd-pdf" href="${esc(book.pdf)}" download="如衣_${name}.pdf">${icon('book')}整册 PDF · ${book.pages.length} 页 <small>${size(book.pdfBytes)}</small>${icon('save')}</a>`:''}
  <p class="hd-note">网页与 PDF 都用宽 ${p.w} 像素的阅读版。想放大看细节，可单独下载这页的 8K 图。画面经过超分辨率放大，文字单独排印。</p>`,'hd-pop',{kind:'hd'})
}
function readIndex(r){
 const s=r.story
 showPopup(`<h2 id="pop-title">跳到哪一页？</h2><div class="thumbs">${s.pages.map((p,i)=>`<button class="thumb" data-reader="jump" data-page="${i}" ${r.p===i?'aria-current="page"':''}><img src="${esc(p.mini)}" alt="" loading="lazy"><b>${s.hasCover&&i===0?'':String(i+Number(!s.hasCover)).padStart(2,'0')+'　'}${esc(p.title)}</b></button>`).join('')}</div>`,'pages-popup',{})
 $('.thumb[aria-current]',popup)?.focus()
}
function readText(r){
 const s=r.story,rows=r.frame?[s.frames[r.i]]:s.frames.filter(f=>f.p===r.p)
 showPopup(`<h2 id="pop-title">${esc(s.pages[r.p].title)}</h2>
  ${rows.length?rows.map(f=>`<section><p>${esc(f.scene)}</p>${f.d.map(([actor,line])=>`<div><strong>${esc(actor)}</strong><span>${esc(line)}</span></div>`).join('')}</section>`).join(''):`<p>${esc(s.pages[r.p].alt)}</p>`}`,'text-popup',{})
}
function toFrame(s,p){const at=s.frames.findIndex(f=>f.p>=p);return at<0?s.frames.length-1:at}
function readerAction(a){
 if(!reader)return
 const r=reader,s=r.story
 switch(a.reader){
  case 'after':turn(1);break
  case 'before':turn(-1);break
  case 'hi':hdChoices(r);break
  case 'index':readIndex(r);break
  case 'format':
   if(a.type!==r.kind)changeReader(a.type+(a.type==='g'?toFrame(s,r.p):r.p))
   break
  case 'size':wide=!wide;changeReader(r.kind+r.i);break
  case 'text':readText(r);break
  case 'jump':changeReader(r.frame&&s.hasCover&&+a.page===0?'0':r.kind+(r.frame?toFrame(s,+a.page):+a.page));break
  case 'first':changeReader('0');break
 }
}
function readerKey(e){
 switch(e.key){
  case 'ArrowLeft':e.preventDefault();turn(-1);break
  case 'ArrowRight':e.preventDefault();turn(1);break
  case 'Home':e.preventDefault();jumpPage(0,true);break
  case 'End':e.preventDefault();jumpPage(reader.n-1,true);break
  case 'Escape':e.preventDefault();$('.reading-top a').click();break
 }
}
