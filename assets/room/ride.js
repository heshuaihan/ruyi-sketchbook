/* 读完第十页或者翻到最后，都可以坐一趟。阅读顺序不依赖互动。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S)return
const {action:act}=S,book='last-light',scene=DB.desk.art[book].scene,button=DB.desk.art[book].mark
const beforePage=readPage,bookEnd=finishBook
const trip=story=>story.frames.reduce((k,f,i)=>f.p===10?i:k,-1)
const ticket=()=>`<div class="desk dk-ticket">${act('elevator','<img src="'+button+'" alt=""> 最后一趟电梯，换你按 '+icon('arrow'),'in','dk-btn golden')}</div>`
readPage=function(...args){
 const html=beforePage(...args),r=reader
 if(!r||r.story.id!==book)return html
 if(r.long)return html.replace(/<img class="page-img"[^>]+data-sheet="10"[^>]*>/,m=>m+ticket())
 if(r.frame?r.i!==trip(r.story):r.p!==10)return html
 return html.replace('class="reader"','class="reader has-ride"').replace('</div>\n <div class="reading-bottom">',()=>ticket()+'</div>\n <div class="reading-bottom">')
}
finishBook=function(r){
 bookEnd(r)
 if(r.story.id!==book||!popup.open)return
 const inside=$('.read-end',popup);if(!inside)return
 const line=$('p',inside)
 if(line)line.textContent='六楼到了。抱着小鱼的那位，也有一份全勤奖。'
 const badge=$('img',inside)
 if(badge)badge.src=button
 const file=S.pdf(r.story)?`<a href="${esc(S.pdf(r.story))}" class="dk-link" target="_blank" rel="noopener">${icon('book')} 整篇 PDF</a>`:''
 inside.insertAdjacentHTML('beforeend',`<div class="desk dk-to-film">${act('elevator','再坐一次电梯','end','dk-btn warm')}<a class="dk-btn" href="#/series/cat">去看喵喵和塔塔</a>${file}</div>`)
}
const lamp='<svg class="ic" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M21 11c0 5-4 4-4 9h-6c0-5-4-4-4-9a7 7 0 1 1 14 0ZM12 24h4M3 6l2 1M25 6l-2 1M2 13h1M25 13h1"/></svg>'
let timer=0
const stop=()=>{clearInterval(timer);timer=0}
popup.addEventListener('close',stop)
S.actions.elevator=where=>{
 stop()
 const r=reader
 const direct=where==='desk'
 if(!direct&&(!r||r.story.id!==book))return
 const easy=window.matchMedia('(prefers-reduced-motion: reduce)')
 const last=where==='end'
 const prompt=['最后离开的人，记得关灯。','办公室的灯灭了。按下 1，送大家下楼。','一楼到了。小克说，好像落了点东西。','叮。原来它一直在等你。']
 const wrong=['还没关灯呢。先按一下小灯泡吧。','说好六点下班。按 1，一起下楼吧。','已经到一楼了。要不要按 6 回去看看？','六楼到了。可以再坐一趟。']
 let step=0
 const current=()=>popup.open&&document.body.contains(board)
 const next=direct?'回到书桌':last?'回到书末':'继续读'
 showPopup(`<div class="desk dk-ride"><div class="dk-ride-head"><h2 id="pop-title">最后一趟电梯</h2><small>全公司只有它全勤</small></div>
 <div class="dk-view"><img src="${scene["六楼走廊.webp"]}" alt=""><img src="${scene["关灯后.webp"]}" alt=""><img src="${scene["门开了.webp"]}" alt=""><span class="dk-clock"></span></div>
 <div class="dk-board" role="group" aria-label="电梯按键">
 <div class="dk-indicator" aria-hidden="true"><i></i><b></b></div>
 <div class="dk-keys">${[[lamp,'关掉办公室的灯'],['1','乘电梯到一楼'],['6','回到六楼']].map(([txt,label],i)=>`<button type="button" data-ride="${i}" aria-label="${label}">${txt}</button>`).join('')}</div></div>
 <p role="status" aria-live="polite" class="dk-ride-line"></p>
 <div class="dk-row between"><button class="dk-link" data-ride="reset">↻ 重新来</button><button data-ride="next" class="dk-btn golden">${next} ${icon('arrow')}</button></div></div>`,'dk-modal dk-lift-panel',{kind:'desk'})
 const board=$('.dk-ride',popup),find=s=>$(s,board),keys=$$('.dk-keys button',board)
 const msg=find('.dk-ride-line'),floor=find('.dk-indicator b'),dir=find('.dk-indicator i'),finish=find('[data-ride=next]')
 function show(k){
  stop();step=k
  board.dataset.stop=k
  msg.textContent=prompt[k];dir.textContent=k===3?'♥':'•';floor.textContent=k===2?'1':'6'
  find('.dk-clock').textContent=['17:59','18:00','18:01','18:02'][k]
  keys.forEach((btn,j)=>{btn.toggleAttribute('data-lit',j===k);btn.setAttribute('aria-pressed',String(j<k))})
  finish.innerHTML=(k===3?next:'跳过，'+next)+' '+icon('arrow')
 }
 function ride(k){
  if(timer)return
  if(step!==k){msg.textContent=wrong[step];return}
  if(!k||easy.matches){show(k+1);return}
  msg.textContent=k===1?'叮。一起下楼。':'门合上了。这趟要去接谁呢？'
  dir.textContent=k===1?'↓':'↑'
  timer=setInterval(()=>{
   if(!current()){stop();return}
   const val=Number(floor.textContent)+(k===1?-1:1)
   floor.textContent=val
   if(val===(k===1?1:6))show(k+1)
  },213)
 }
 keys.forEach((btn,j)=>btn.onclick=()=>ride(j))
 find('[data-ride=reset]').onclick=()=>{show(0);keys[0].focus({preventScroll:true})}
 finish.onclick=()=>{
  stop()
  if(direct){popup.close();return}
  if(last){finishBook(r);$('.read-end [data-reader=first]',popup)?.focus({preventScroll:true});return}
  if(reader===r)changeReader(r.frame?'g'+toFrame(r.story,11):r.kind+'11')
  else popup.close()
 }
 show(0);keys[0].focus({preventScroll:true})
}
})()