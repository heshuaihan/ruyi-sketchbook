/* 漫画互动。每个故事有一个可略过的动手时刻，不接管翻页和阅读进度。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S)return
const M=new Map(),act=S.action,reduce=matchMedia('(prefers-reduced-motion: reduce)')
const old={readPage,finishBook}
const head=info=>`<div class="desk dk-ticket"><button type="button" class="dk-btn golden" data-desk="paper-play" data-v="${info.id}/in"><img src="${info.mark}" alt=""> ${esc(info.label)} ${icon('arrow')}</button></div>`
function register(info){
 const story=DB.stories.find(s=>s.id===info.id)
 const source=DB.desk.art[info.id]
 if(!story||!source||!S.pdf(story))return
 const item={...info,story,mark:source.mark,scene:source.scene,wall:DB.walls.find(w=>w.story===info.id)}
 item.frame=story.frames.reduce((k,f,i)=>f.p===info.at?i:k,-1)
 if(item.frame<0)return
 M.set(info.id,item)
}
readPage=function(...args){
 const html=old.readPage(...args),r=reader,it=M.get(r?.story.id)
 if(!it)return html
 if(r.long)return html.replace(new RegExp('<img class="page-img"[^>]+data-sheet="'+it.at+'"[^>]*>'),m=>m+head(it))
 if(r.frame?r.i!==it.frame:r.p!==it.at)return html
 return html.replace('class="reader"','class="reader has-ride"').replace('</div>\n <div class="reading-bottom">',()=>head(it)+'</div>\n <div class="reading-bottom">')
}
finishBook=function(r){
 old.finishBook(r)
 const it=M.get(r.story.id),inside=$('.read-end',popup)
 if(!it||!inside||!popup.open)return
 const image=$('img',inside),line=$('p',inside)
 if(image)image.src=it.mark
 if(line)line.textContent=it.ending
 inside.insertAdjacentHTML('beforeend',`<div class="desk dk-to-film">
  ${act('paper-play',icon('play')+it.replay,it.id+'/end','dk-btn warm')}
  <a class="dk-link" href="${esc(S.pdf(it.story))}" target="_blank" rel="noopener">${icon('book')} 整篇 PDF</a>
  <a class="dk-link" href="#/mine/issues">回新作书桌 ${icon('arrow')}</a></div>`)
}
let off=()=>{}
popup.addEventListener('close',()=>{if(!popup.open)off()})
function play(code){
 const [id,from]=code.split('/'),it=M.get(id)
 if(!it||!['in','end','desk'].includes(from))return
 const r=reader
 if(from!=='desk'&&r?.story.id!==id)return
 off()
 const nextText=from==='desk'?'回到书桌':from==='end'?'回到书末':'继续读'
 const ui=it.create(it)
 showPopup(`<section class="desk rs-play rs-${id}">
 <div class="rs-lead"><img src="${it.mark}" alt=""><div><small>${esc(it.story.title)}</small><h2 id="pop-title">${esc(it.title)}</h2></div></div>
 ${ui.html}
 <div class="rs-info"><p class="rs-status" role="status" aria-live="polite" aria-atomic="true"></p><div class="rs-progress" aria-hidden="true"></div></div>
 <div class="rs-buttons"><button type="button" class="dk-link" data-do="restart">↻ 重来</button><button type="button" class="dk-btn golden" data-do="act"></button><button type="button" class="dk-link" data-do="leave"></button></div>
 </section>`,'dk-modal rs-dlg',{kind:'desk'})
 const el=$('.rs-play',popup),find=s=>$(s,el),msg=find('.rs-status'),progress=find('.rs-progress'),btn=find('[data-do=act]'),leave=find('[data-do=leave]')
 const hadWing=S.access('n7')
 let active=true,job=0,isDone=false,serial=0,busy=false
 const valid=()=>active&&popup.open&&el.isConnected
 function stop(){cancelAnimationFrame(job);job=0;serial++;lock(false)}
 function lock(on){busy=on;el.dataset.busy=on?'1':'0';btn.setAttribute('aria-disabled',String(on))}
 off=()=>{stop();active=false;ui.close?.()}
 function animate(span,frame,after){
  if(!valid())return
  const phase=++serial,zero=performance.now()
  lock(true)
  function tick(t){
   if(!valid()||phase!==serial)return
   const f=reduce.matches?1:Math.max(0,Math.min(1,(t-zero)/span))
   frame(f)
   if(f<1){job=requestAnimationFrame(tick);return}
   lock(false);job=0;after?.()
  }
  tick(zero)
 }
 function announce(line,action,step,steps,complete=false){
  el.dataset.step=step
  msg.textContent=line
  btn.textContent=action;isDone=complete
  leave.innerHTML=(complete||from==='desk'?'':'跳过，')+nextText+' '+icon('arrow')
  progress.innerHTML=Array.from({length:steps},(_,i)=>'<i'+(i<step?' class="lit"':'')+'></i>').join('')
  if(complete){
   const got=S.state.won.includes(it.award)
   if(!got)S.win(it.award)
   const badge=document.createElement('b');badge.className='rs-award';badge.textContent=(S.temp?'本次获得 · ':got?'已收藏 · ':'收到了 · ')+it.prize
   msg.append(badge)
   if(!hadWing&&S.access('n7'))msg.append('集齐啦！海鸥邮差来报到了。')
  }
 }
 const current={it,find,el,msg,btn,announce,animate,stop,valid,reduce,get busy(){return busy}}
 function reset(){stop();ui.start(current);btn.focus({preventScroll:true})}
 btn.onclick=()=>{if(!busy){if(isDone)reset();else ui.step()}}
 find('[data-do=restart]').onclick=reset
 leave.onclick=()=>{
  off()
  if(from==='end'){finishBook(r);$('.read-end [data-reader=first]',popup)?.focus({preventScroll:true});return}
  if(from==='in'&&reader===r){changeReader(r.frame?'g'+toFrame(r.story,it.at+1):r.kind+(it.at+1));return}
  popup.close()
  if(from==='desk'&&route[1]==='room')S.rerender()
 }
 ui.bind(current);reset()
}
S.actions['paper-play']=play
S.episodes={register,list:M,play}
})()
