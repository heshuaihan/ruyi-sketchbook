/* 读者自用的阅读便签。只保存在当前浏览器，独立存储，导出的纯文本不含本机路径。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const books=DB.stories.filter(s=>s.pages.length)
const find=id=>books.find(s=>s.id===id)
const key='ruyi.sketchbook.local-notes.v1'
const rounded=(n,a)=>Math.floor(Math.min(1,Math.max(0,n))*(a-1)+.5)
const pad=n=>String(n).padStart(2,'0'),pg=(book,p)=>book.hasCover&&!p?'封面':'第 '+(p+Number(!book.hasCover))+' 页'
const glyph='<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.3-5.8L16.6 2.9a2 2 0 0 1 2.9 0l1.6 1.6a2 2 0 0 1 0 2.9L8.8 19.7ZM14.3 5.3l4.4 4.4M4.4 15.1l4.5 4.5M13 21h8"/></svg>'
const isMark=q=>q&&typeof q==='object'&&typeof q.book==='string'&&/^[a-z0-9-]{1,70}$/.test(q.book)&&typeof q.id==='string'&&/^[a-z0-9-]{1,80}$/.test(q.id)&&Number.isInteger(q.page)&&q.page>=0&&q.page<=999&&Number.isInteger(q.panel)&&q.panel>=0&&q.panel<=99&&typeof q.msg==='string'&&q.msg.length<=240&&((q.x===null&&q.y===null)||[q.x,q.y].every(n=>Number.isFinite(n)&&n>=0&&n<=1))
let memo=[],memory=false,undo=null,editDraft=null
function load(){
 if(memory)return memo
 try{
  const data=JSON.parse(localStorage.getItem(key)||'[]')
  if(!Array.isArray(data)||!data.every(isMark)||new Set(data.map(u=>u.id)).size!==data.length)throw Error('旧便签格式不符')
  memo=data
 }catch{memory=true}
 return memo
}
function write(data){
 if(!data.every(isMark))return false
 memo=data
 if(!memory)try{localStorage.setItem(key,JSON.stringify(data))}catch{memory=true}
 badges()
 return true
}
function badges(){
 const t=load()
 for(const el of document.querySelectorAll('[data-desk="sheet-notes"]'))el.innerHTML=glyph+'阅读便签'+(t.length?' · '+t.length:'')
 const rd=$('[data-desk="mark-page"]',main)
 if(rd&&reader)rd.classList.toggle('nt-used',t.some(m=>m.book===reader.story.id))
}
const previousRead=readPage
readPage=function(...a){
 const html=previousRead(...a)
 if(!reader||!find(reader.story.id))return html
 const has=load().some(m=>m.book===reader.story.id)
 return html.replace('<button class="theme" data-theme',()=>S.action('mark-page',glyph,'','round nt-pen'+(has?' nt-used':''),'aria-label="给这一页夹便签" title="给这一页夹便签"')+'<button class="theme" data-theme')
}
S.noteLink=()=>S.action('sheet-notes',glyph+'阅读便签'+(load().length?' · '+memo.length:''),'','dk-link')
const parts=(story,p)=>story.frames.filter(f=>f.p===p)
function where(s,page,x,y){
 const frame=s.pages[page],v=x*frame.cw,w=y*frame.ch
 const out=parts(s,page).findIndex(f=>{
  let inside=false
  for(let i=0,j=f.shape.length-1;i<f.shape.length;j=i++){
   const [a,b]=f.shape[i],[c,d]=f.shape[j]
   if((b>w)!==(d>w)&&v<(c-a)*(w-b)/(d-b)+a)inside=!inside
  }
  return inside
 })
 return out+1
}
function locationText(q,detail=false){
 const b=find(q.book)
 if(!b?.pages[q.page])return '旧版，第 '+q.page+' 张'
 const im=b.pages[q.page]
 let t=pg(b,q.page)
 if(q.panel)t+=' · 第 '+q.panel+' 格'
 if(q.x!==null){
  t+=detail?' · 图上位置 ('+rounded(q.x,im.w)+', '+rounded(q.y,im.h)+') / '+im.w+' × '+im.h:' · 左起 '+Math.round(q.x*100)+'%，上起 '+Math.round(q.y*100)+'%'
 }
 return t
}
const tip=()=>memory?'这次浏览器没有保存便签。关页前请导出文字。':'只存在当前浏览器，不会自动发送。'
const all=sel=>[...popup.querySelectorAll(sel)],one=sel=>popup.querySelector(sel)
const btn=(id,txt,cls='dk-link')=>'<button type="button" class="'+cls+'" data-nt="'+id+'">'+txt+'</button>'
function present(html,cls){
 showPopup('<section class="desk nt">'+html+'</section>','dk-modal nt-modal '+cls,{kind:'desk'})
}
function point(q){return q.x===null?'':'<i aria-hidden="true" class="nt-mark" style="left:'+q.x*100+'%;top:'+q.y*100+'%"></i>'}
const txt=q=>q.msg||'留意这个位置'
function editor(entry){
 load()
 const s=find(entry.book),page=entry.page,im=s?.pages[page]
 if(!im)return shelf()
 const existing=memo.find(a=>a.id===entry.id)
 const seed=existing||{msg:'',x:null,y:null,panel:entry.panel}
 const q={...entry}
 const spot=()=>locationText(q)
 const tags=['体态','表情','手脚','位置','对白','前后衔接','喜欢这里']
 present(`<small>${esc(s.title)}　·　${pg(s,q.page)}</small>
 <div class="nt-heading"><h2 id="pop-title">给这一页夹便签</h2>${btn('closer',icon('zoom')+' 放大定位')}</div>
 <div class="nt-grid">
 <button type="button" class="nt-photo" aria-label="在画面上点出位置。方向键移动，退格键取消定位" style="--nt-r:${im.w/im.h}">
  <img src="${esc(im.src)}" draggable="false" alt="${esc(im.title)}"><span class="nt-pointer">${point(q)}</span>
 </button>
 <div class="nt-form">
  <div class="nt-locate"><b class="nt-place" aria-live="polite">${esc(spot())}</b>${btn('erase','清除定位')}</div>
  <span class="nt-hint">在图上点一下，或只写一句话。</span>
  <div class="nt-options">${tags.map((t,i)=>btn('tag'+i,t,'nt-word')).join('')}</div>
  <textarea rows="3" maxlength="240" placeholder="比如，喵喵抬头时，白围脖再圆一点。" aria-label="便签内容" autocomplete="off" spellcheck="false"></textarea>
  <p class="nt-status" role="status">${tip()}</p>
  <div class="dk-row">${btn('save',icon('tick')+(existing?'改好了':'夹好便签'),'dk-btn golden')}${btn('list','全部便签 · '+memo.length)}</div>
 </div>
 </div>`,'nt-writing')
 const t=one('textarea'),photo=one('.nt-photo'),save=one('[data-nt=save]'),erase=one('[data-nt=erase]'),pos=one('.nt-place')
 t.value=q.msg
 const closer=one('[data-nt=closer]')
 function focusMode(on){
  popup.classList.toggle('nt-closeup',on)
  closer.setAttribute('aria-pressed',String(on))
  closer.innerHTML=on?icon('tick')+' 收好位置':icon('zoom')+' 放大定位'
  popup.scrollTop=0
 }
 closer.setAttribute('aria-pressed','false')
 closer.onclick=()=>focusMode(!popup.classList.contains('nt-closeup'))
 const changed=()=>q.msg!==seed.msg||q.x!==seed.x||q.y!==seed.y||q.panel!==seed.panel
 function sync(){
  pos.textContent=spot();one('.nt-pointer').innerHTML=point(q)
  save.disabled=!q.msg.trim()&&q.x===null
  erase.hidden=q.x===null&&q.panel===0
  editDraft=changed()?{...q}:null
 }
 function set(x,y){
  q.x=+Math.min(.99999,Math.max(0,x)).toFixed(5);q.y=+Math.min(.99999,Math.max(0,y)).toFixed(5)
  q.panel=where(s,page,q.x,q.y);sync()
 }
 photo.onclick=e=>{
  if(!e.detail)return set(q.x??.5,q.y??.5)
  const r=one('.nt-photo img').getBoundingClientRect()
  set((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
 }
 photo.onkeydown=e=>{
  if(e.key==='Enter'&&popup.classList.contains('nt-closeup')&&q.x!==null){e.preventDefault();focusMode(false);return}
  const delta=e.shiftKey ? .05 : .005
  if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();erase.click();return}
  const step={ArrowRight:[delta,0],ArrowLeft:[-delta,0],ArrowDown:[0,delta],ArrowUp:[0,-delta]}[e.key]
  if(step){e.preventDefault();set((q.x??.5)+step[0],(q.y??.5)+step[1])}
 }
 erase.onclick=()=>{q.x=q.y=null;q.panel=0;sync()}
 t.oninput=()=>{q.msg=t.value;sync()}
 all('.nt-word').forEach((b,i)=>{b.onclick=()=>{
  const v=tags[i],part='「'+v+'」'
  if(t.value.includes(part))t.value=t.value.replace(part,'');else if(t.value.length+part.length<=240)t.value+=part
  else{one('.nt-status').textContent='便签最多 240 个字，先把文字缩短一点。';return}
  t.oninput();t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length)
 }})
 function submit(){
  if(save.disabled)return
  const item={book:q.book,page:q.page,panel:q.panel,x:q.x,y:q.y,msg:q.msg.trim(),id:q.id||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)}
  const all=load().slice()
  const k=all.findIndex(a=>a.id===item.id)
  if(k!==-1)all[k]=item;else all.push(item)
  if(!write(all)){one('.nt-status').textContent='没能保存，请检查内容。';return}
  editDraft=null;undo=null
  shelf(item.id)
 }
 t.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();submit()}}
 save.onclick=submit
 one('[data-nt=list]').onclick=()=>shelf()
 sync()
}
function begin(){
 const r=reader;if(!r||!find(r.story.id))return
 if(r.long)trackScroll()
 const panel=r.frame?parts(r.story,r.p).indexOf(r.story.frames[r.i])+1:0
 const q={book:r.story.id,page:r.p,panel,id:'',x:null,y:null,msg:''}
 if(editDraft&&editDraft.book===q.book&&editDraft.page===q.page&&(!r.frame||editDraft.panel===panel)){
  const draft={...editDraft}
  editor(draft)
 }else editor(q)
}
function plain(items){
 const rows=['如衣的画本 · 阅读便签','坐标从整页左上角开始，横向在前，纵向在后。','']
 for(const [i,q]of items.entries()){
  const b=find(q.book)
  rows.push(pad(i+1)+'　《'+(b?.title||q.book)+'》　'+locationText(q,true))
  if(b?.pages[q.page]){
   rows.push('页名　'+b.pages[q.page].title)
   const f=parts(b,q.page)[q.panel-1]
   if(f)rows.push('画面　'+f.scene)
  }
  rows.push('便签　'+txt(q),'')
 }
 return rows.join('\r\n')
}
function shelf(recent=''){
 const items=load().slice().reverse(),editing=!!reader&&find(reader.story.id),note=editDraft&&find(editDraft.book)?.pages[editDraft.page]
 const action=editing?'回到漫画':'回到书桌'
 const table=items.map((q,i)=>{
  const b=find(q.book),im=b?.pages[q.page]
  return `<li class="nt-card" data-new="${recent===q.id}">
   ${im?`<a class="nt-cover" href="#/read/${b.id}/${q.page}" aria-label="回看${esc(b.title)}${pg(b,q.page)}"><img src="${esc(im.mini||im.src)}" alt="">${point(q)}</a>`:''}
   <div><strong>${esc(b?.title||q.book)}</strong>
   <span>${esc(locationText(q))}</span><p>${esc(txt(q))}</p>
   <div class="nt-ops">${im?btn('edit'+i,'调整便签'):''}${btn('drop'+i,'取下')}</div>
   </div></li>`
 }).join('')
 present(`<small>如衣的画本 · 只存于本机</small><h2 id="pop-title">阅读便签 <em>${items.length}</em></h2>
 <div class="nt-top">
 <div class="dk-row">${btn('back',icon('back')+action,'dk-btn golden')}${items.length?btn('take',icon('save')+' 导出文字','dk-btn'):''}${editing?btn('add','再夹一张'):''}</div>
 <p class="nt-status" role="status">${recent?'便签已经夹好了。':''}${tip()}</p>
 ${undo?btn('undo','撤销刚才的取下'):''}${note?btn('draft','接着写刚才的草稿'):''}
 </div>
 ${items.length?`<ol class="nt-list">${table}</ol>`:`<div class="nt-empty">${glyph}<h3>先翻开一本漫画吧。</h3><p>看到想记下的地方，按右上角的小铅笔，在图上点一下。再回到这里，就能把页码、画格、位置和留言一起带走。</p></div>`}`,'nt-book')
 const bind=(id,fn)=>{const el=one('[data-nt="'+id+'"]');if(el)el.onclick=fn}
 bind('back',()=>popup.close())
 bind('add',begin)
 bind('draft',()=>editor({...editDraft}))
 bind('take',()=>{
  const url=URL.createObjectURL(new Blob(['\ufeff',plain(items)],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download='如衣的画本_阅读便签.txt';document.body.appendChild(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),15000)
 })
 bind('undo',()=>{if(!undo)return;const now=load();if(!now.some(m=>m.id===undo.id))write([...now,undo]);undo=null;shelf()})
 items.forEach((q,i)=>{
  bind('drop'+i,()=>{undo=q;write(load().filter(n=>n.id!==q.id));shelf()})
  bind('edit'+i,()=>editor({...q}))
 })
 for(const link of all('.nt-cover'))link.onclick=()=>{popup.close()}
 if(recent)one('[data-nt=back]').focus({preventScroll:true})
}
S.actions['mark-page']=begin
S.actions['sheet-notes']=()=>shelf()
window.addEventListener('storage',e=>{if(e.key===key&&!memory)badges()})
})()