/* 如衣的画本 · 轻触音效。只在用户操作后播放已录好的短片段。 */
(() => {
 'use strict'
 const script = document.currentScript
 if (!script || document.querySelector('#ry-audio')) return
 const area = script.dataset.area || 'site'
 const bankURL = new URL('clips.js', script.src).href
 const doc = document, q = (selector, parent=doc) => parent.querySelector(selector)
 const each = (selector,fn) => doc.querySelectorAll(selector).forEach(fn)
 const pref = 'ruyi.sketchbook.ui-sound.v1'
 const choices = [
  ['leaf','翻漫画','纸页轻翻','M4 5q4-1 8 2 4-3 8-2v13q-4-1-8 2-4-3-8-2z M12 7v13 M7 9l2 .4 M15 10l2-.4'],
  ['nib','换一格','铅笔轻划','M4 16L16 4q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z M14 6l4 4M4 16l4 4M12 20h8'],
  ['photo','看壁纸','相纸滑动','M5 5h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2z M3 16l5-5 4 4 3-3 6 5 M16 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2'],
  ['pop','挑表情','泡泡啵','M14 14a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0 M6 13q.5-1.5 2-1.5 M17 2v5 M14.5 4.5h5 M18 14l3-1 M15 19l2 2'],
  ['button','点按钮','小木扣','M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M18 12a6 6 0 0 1-5 6 M10 10.5v.1M14 10.5v.1M10 14v.1M14 14v.1'],
  ['charm','收藏','玻璃坠','M11 21C7 18 2 14 2 9a5 5 0 0 1 9-3 5 5 0 0 1 5-2 M19 12c-1 3-5 7-8 9 M19 4v6M16 7h6 M5 9q0-1.5 1.6-2']
 ]
 const icon = path => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`
 const speaker = 'M3 9v6h4l5 4V5L7 9z '
 const speakerOff = icon(speaker+'M16 10l5 5m0-5-5 5')
 const speakerOn = icon(speaker+'M16 8q4 4 0 8 M19 5q7 7 0 14')
 const arrow = icon('M6 9l6 6 6-6')
 const sheet = doc.createElement('dialog')
 sheet.id='ry-audio'
 sheet.setAttribute('aria-labelledby','ry-title')
 sheet.setAttribute('aria-describedby','ry-hint')
 doc.documentElement.dataset.ryArea=area
 sheet.innerHTML=`<div class="ry-inside">
   <div class="ry-head"><span class="ry-badge">${icon('M8 18c0 4-6 4-6 1 0-2 3-3 6-2V6l11-3v12c0 4-6 4-6 1 0-2 3-3 6-2 M8 9l11-3')}</span>
   <h2 id="ry-title">画本音效</h2>
   <button type="button" class="ry-close" aria-label="关闭音效设置" autofocus>${icon('M6 6l12 12M18 6 6 18')}</button></div>
   <div class="ry-rail"><button type="button" class="ry-power" aria-label="画本操作音效" aria-pressed="false"></button>
   <label for="ry-level">音量</label><input id="ry-level" type="range" min="0" max="100" step="1"><output for="ry-level"></output></div>
   <p id="ry-hint">点一张小卡试听，不会改变开关。</p>
   <div class="ry-samples">${choices.map(([id,name,line,path])=>`<button type="button" data-audition="${id}" aria-label="试听${name}，${line}"><span>${icon(path)}</span><b>${name}</b><small>${line}</small></button>`).join('')}</div>
   <p class="ry-notice" role="status" aria-live="polite"></p>
 </div>`
 doc.body.append(sheet)
 const range=q('#ry-level'), notice=q('.ry-notice',sheet), power=q('.ry-power',sheet)
 const usable=n=>Number.isInteger(n)&&n>=0&&n<=100
 let enabled=false,volume=58,stored=true
 const read = value=>{
  enabled=value?.on===true
  volume=usable(value?.level)?value.level:58
 }
 try{read(JSON.parse(localStorage.getItem(pref)))}catch{stored=false}
 const tip=()=>volume===0?'音量为 0%，调高即可试听。':!stored?'浏览器未保存偏好，设置仅在本页有效。':({winter:'雪景球和音乐盒在画面下方单独开启。',year:'拍全景时，快门声由相机旁的开关控制。'})[area]||'只在操作时响一声，滚动和悬停都保持安静。'
 function reflect(){
  const art=enabled?speakerOn:speakerOff
  const title=enabled?'关闭画本音效':'开启画本音效'
  each('[data-ry-toggle]',btn=>{
   btn.setAttribute('aria-pressed',String(enabled))
   btn.title=title
   btn.innerHTML=art
  })
  power.setAttribute('aria-pressed',String(enabled))
  power.innerHTML=art+'<span>'+(enabled?'已开启':'已关闭')+'</span>'
  power.title=title
  levelDisplay()
 }
 function levelDisplay(){
  range.value=String(volume)
  range.setAttribute('aria-valuetext',volume+'%')
  range.style.setProperty('--percent',volume+'%')
  q('output',sheet).textContent=volume+'%'
  notice.textContent=tip()
 }
 function save(){
  try{localStorage.setItem(pref,JSON.stringify({on:enabled,level:volume}));stored=true}catch{stored=false}
 }
 // 文件和 HTTPS 两种方式都延迟载入。默认静音时不创建播放器，也不读音频。
 let bank=null,context=null,master=null,active=null,pending=0,previous='',last=0
 const decoded=new Map()
 function loadBank(){
  if(window.RuyiSketchbookClips)return Promise.resolve(window.RuyiSketchbookClips)
  if(!bank)bank=new Promise((resolve,reject)=>{
   const src=doc.createElement('script')
   const failed=()=>{src.remove();bank=null;reject(new Error('sound'))}
   src.onerror=failed
   src.onload=()=>window.RuyiSketchbookClips?resolve(window.RuyiSketchbookClips):failed()
   src.src=bankURL
   doc.head.append(src)
  })
  return bank
 }
 function stop(){
  ++pending
  const playing=active
  active=null
  if(!playing)return
  if(playing.player){playing.player.pause();return}
  const {src,edge}=playing
  const now=context.currentTime
  edge.gain.cancelScheduledValues(now)
  edge.gain.setValueAtTime(edge.gain.value,now)
  edge.gain.linearRampToValueAtTime(0,now+.012)
  try{src.stop(now+.014)}catch{}
 }
 function gain(){
  const value=volume/100
  if(master)master.gain.setTargetAtTime(value,context.currentTime,.008)
  if(active?.player)active.player.volume=value
  if(!volume)stop()
 }
 function ensureContext(){
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  if(!context||context.state==='closed'){
   context=new AC()
   master=context.createGain()
   master.gain.value=volume/100
   master.connect(context.destination)
   decoded.clear()
  }
  if(context.state!=='running')return context.resume()
 }
 function bytes(code){
  const raw=atob(code),out=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i)
  return out.buffer
 }
 function mark(id){
  if(!sheet.open)return
  each('#ry-audio [data-audition]',b=>b.classList.toggle('ry-heard',b.dataset.audition===id))
  const item=choices.find(c=>c[0]===id)
  if(item)notice.textContent='刚刚试听了「'+item[2]+'」'
 }
 async function play(id,preview=false){
  if(!id||(!preview&&!enabled)||doc.hidden||!volume)return
  const now=performance.now()
  if(!preview&&id===previous&&now-last<(id==='button'?82:132))return
  previous=id;last=now
  stop()
  const request=pending
  const valid=()=>request===pending&&(preview||enabled)&&volume&&!doc.hidden
  try{
   const start=ensureContext()
   const [clips]=await Promise.all([loadBank(),start])
   if(!valid())return
   if(!context){
    const player=new Audio('data:audio/mpeg;base64,'+clips[id])
    player.volume=volume/100
    active={player}
    player.onended=()=>{if(active?.player===player)active=null}
    await player.play()
   }else{
    if(!decoded.has(id)){
     const buffer=context.decodeAudioData(bytes(clips[id])).catch(err=>{decoded.delete(id);throw err})
     decoded.set(id,buffer)
    }
    const buffer=await decoded.get(id)
    if(!valid()||(!preview&&performance.now()-now>850))return
    const src=context.createBufferSource(),edge=context.createGain()
    src.buffer=buffer
    edge.connect(master);src.connect(edge)
    active={src,edge}
    src.onended=()=>{src.disconnect();edge.disconnect();if(active?.src===src)active=null}
    src.start()
   }
   if(preview&&valid())mark(id)
  }catch{
   if(request===pending){
    notice.textContent='声音暂时没有加载好。可以再点一次试听。'
    each('[data-ry-toggle]',el=>el.title='声音未载入，请打开音效设置重试')
   }
  }
 }
 function toggle(){
  enabled=!enabled
  if(enabled&&!volume)volume=58
  save();reflect();gain()
  if(enabled){previous='';play('button')}
  else stop()
 }
 range.addEventListener('input',()=>{volume=range.valueAsNumber;save();levelDisplay();gain()})
 power.onclick=toggle
 q('.ry-close',sheet).onclick=()=>sheet.close()
 sheet.addEventListener('click',event=>{
  const sample=event.target.closest('[data-audition]')
  if(sample)play(sample.dataset.audition,true)
  if(event.target===sheet){
   const r=sheet.getBoundingClientRect()
   if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)sheet.close()
  }
 })
 sheet.addEventListener('close',()=>{
  stop();previous=''
  each('#ry-audio .ry-heard',el=>el.classList.remove('ry-heard'))
 })
 sheet.addEventListener('keydown',event=>event.stopPropagation())
 function settings(){
  if(sheet.open)return
  stop();reflect()
  sheet.showModal()
  sheet.scrollTop=0
 }
 function mount(where,before,compact=false){
  if(!where||q(':scope > .ry-keys',where))return
  const box=doc.createElement('span')
  box.className='ry-keys'+(compact?' ry-tight':'')
  box.innerHTML=`<button type="button" aria-label="画本音效" data-ry-toggle aria-pressed="${enabled}" title="${enabled?'关闭':'开启'}画本音效">${enabled?speakerOn:speakerOff}</button><button type="button" aria-label="音效设置与试听" data-ry-options title="音效设置与试听" aria-haspopup="dialog" aria-controls="ry-audio">${arrow}</button>`
  q('[data-ry-toggle]',box).onclick=toggle
  q('[data-ry-options]',box).onclick=settings
  where.insertBefore(box,before?q(before,where):null)
 }
 function controls(){
  if(area==='site'){
   mount(q('#masthead .account'),'.theme')
   mount(q('.reading-top>div:last-child'),'.theme')
   mount(q('#popup.wall-pop'),null,true)
   mount(q('#popup.sticker-pop .try-sticker'),null,true)
  }else if(area==='duck'){
   mount(q('header .tools'))
   mount(q('#solo .barActions'),null,true)
  }else if(area==='santa')mount(q('header nav'))
  else mount(q('body > header')||q('header'))
 }
 function bind(){
  controls();reflect()
  if(area==='site'){
   const changes=new MutationObserver(controls)
   for(const el of ['#masthead','#main','#popup'])if(q(el))changes.observe(q(el),{childList:true})
  }
  if(new URLSearchParams(location.search).get('listen')==='1')settings()
 }
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',bind,{once:true})
 else bind()
 window.addEventListener('storage',e=>{
  if(e.key===pref||e.key===null)try{
   read(JSON.parse(e.newValue));gain();reflect();if(!enabled)stop()
  }catch{}
 })
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop()})
 window.addEventListener('pagehide',stop)
 // 只读交互前后的实际状态。翻到边界、长卷滚动和没有完成的滑动都不发声。
 const text=s=>q(s)?.textContent||''
 function state(){
  if(area==='site'){
   const r=typeof reader==='object'&&reader
   const modal=q('#popup')?.open&&typeof overlay==='object'&&overlay
   return {page:r?.i,frame:!!r?.frame,kind:r?.kind,item:modal?.id,view:modal?.kind,done:!!q('#popup.finish[open],#popup.finish-pop[open]')}
  }
  if(area==='duck'){
   const frame=!!q('#solo[open]')
   return {frame,page:text(frame?'#pos':'#count')}
  }
  if(area==='santa')return {page:text('#list'),done:!!q('#thanks[open]')}
  if(area==='year')return {page:text('#counter'),tab:q('nav [aria-current]')?.dataset.to}
  return {}
 }
 const memory=new WeakMap()
 function before(e){
  if(!enabled||!volume||sheet.open||!e.isTrusted||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.repeat)return
  const target=e.target
  if(target.closest?.('#ry-audio,input,textarea,select,[contenteditable]'))return
  if(e.type!=='keydown'&&target.closest?.('.ry-keys,#shutter,#sound,#globe,#box,#shake,#slider,#pan,.skip'))return
  const b=target.closest?.('button,a')
  if(e.type==='click'&&(!b||b.disabled||b.getAttribute('aria-disabled')==='true'))return
  if(e.type==='keydown'&&!['ArrowLeft','ArrowRight','Home','End','PageDown','PageUp'].includes(e.key))return
  if(e.type==='touchend'&&e.changedTouches.length!==1)return
  memory.set(e,{b,pressed:b?.getAttribute('aria-pressed'),was:state()})
 }
 function effect(e,{b,pressed,was}){
  const next=state()
  if(next.done&&!was.done)return 'charm'
  if(next.item&&was.item!==next.item)return next.view==='wall'?'photo':'pop'
  if(next.frame===was.frame&&next.kind===was.kind&&was.page!==next.page)return next.frame?'nib':'leaf'
  if(e.type!=='click')return
  const a=b.dataset
  if(a.fav)return pressed==='true'?'button':'charm'
  if(b.matches('[data-story],[href*="#/read/"]'))return 'leaf'
  if(b.matches('[data-wall],[data-version],[data-picture],#full,[href*="#/walls/"]'))return a.picture==='book'?'leaf':'photo'
  if(b.matches('[data-emoji],[data-sample],[data-shuffle]'))return 'pop'
  if(b.matches('a[download]'))return 'charm'
  if(b.matches('#byPanel'))return 'nib'
  if(b.matches('[data-reader=before],[data-reader=after],[data-reader=jump],#next,#prev,#back,#forward,#toc a,#pages button,#dots button')&&next.tab===was.tab)return
  return 'button'
 }
 for(const type of ['click','keydown','touchend']){
  window.addEventListener(type,before,{capture:true,passive:true})
  window.addEventListener(type,e=>{
   const event=memory.get(e)
   if(event&&!sheet.open)play(effect(e,event))
  },{passive:true})
 }
})()
