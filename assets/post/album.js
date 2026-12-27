/* 如衣的收藏柜 · 纯静态小站，路由位于 #/mine/。所有互动可跳过。
   只读画本索引，收藏柜使用单独的本机存档，不会改动原有小心心和阅读进度。 */
;(()=>{
'use strict'
if(!window.RuyiPaper||!window.RUYI||window.__ruyiPostReady)return
const PA=window.RuyiPaper
const {art,item,txt,stamp,stampMark,medal,charm,postBun,machine,mail,charmDefs,ink,coral,mint,paper,gold}=PA
const stamps=PA.data.filter(it=>DB.stories.some(book=>book.id===it.id))
if(!stamps.length)return
const newBooks=stamps.filter(s=>s.i<3),of=id=>stamps.find(s=>s.id===id)
const getBook=it=>DB.stories.find(b=>b.id===it.id),getWall=it=>DB.walls.find(w=>w.story===it.id&&w.featured)||DB.walls.find(w=>w.story===it.id)
const key='letters.v1',prizes=charmDefs.map((_,i)=>i).slice(0,6).filter(i=>stamps.some(s=>s.i===i))
const unique=a=>[...new Set(a)]
const day=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('.')
const when=()=>{const m=new Date().getMonth()+1,d=new Date().getDate();return m===12&&d>=20||m===1&&d<=7}
const valid=d=>typeof d==='string'&&/^\d{4}\.\d{2}\.\d{2}$/.test(d)&&Number.isFinite(Date.parse(d.replaceAll('.','-')))
const only=(x,list)=>Object.fromEntries(list.map(id=>[id,x?.[id]]).filter(([,d])=>valid(d)))
function clean(input={}){
 const ids=PA.data.map(s=>s.id), charms=only(input?.charms,[0,1,2,3,4,5])
 return {v:1, stamps:only(input?.stamps,ids),plays:only(input?.plays,ids),charms,
  card:valid(input?.card)?input.card:'',last:Number.isInteger(input?.last)&&Object.hasOwn(charms,input.last)?input.last:-1}
}
const storedRaw=stored(key,null)
let state=clean(storedRaw)
let canSave=true,busy=false,seq=0,shakeTimer=0,lastResult=null
try{const n=dbKey+'post.check';localStorage.setItem(n,'1');localStorage.removeItem(n)}catch{canSave=false}
function merge(into,other){
 const s=clean(other)
 for(const bucket of ['stamps','plays','charms'])for(const [name,date] of Object.entries(s[bucket])){
   if(!into[bucket][name]||date<into[bucket][name])into[bucket][name]=date
 }
 if(s.card&&(!into.card||s.card<into.card))into.card=s.card
 if(s.last>=0&&into.last<0)into.last=s.last
 return into
}
const qty=(arr,bucket)=>arr.reduce((n,v)=>n+Number(!!state[bucket][v.id??v]),0)
const postCount=()=>qty(stamps,'stamps'),giftCount=()=>qty(prizes,'charms'),playCount=()=>qty(stamps,'plays')
const isFull=()=>postCount()===stamps.length&&giftCount()===prizes.length
const secret=()=>isFull()&&stamps.length===6
const labelN=(n,t)=>n+' / '+t
const pct=(n,t)=>Math.round(100*n/Math.max(1,t))+'%'
function achievements(){
 const rows=[
 [0,'第一封信','收下第一枚故事邮票',Math.min(postCount(),1),1,'stamps'],
 [1,'从午饭到零点','集齐三篇日常的邮票',qty(newBooks,'stamps'),3,'stamps'],
 [2,'一页贴满','集齐这册故事邮票',postCount(),stamps.length,'stamps'],
 [3,'咕噜一声','第一次摇出挂件',Math.min(giftCount(),1),1,'shake'],
 [4,'小小陈列家','集齐这一盒挂件',giftCount(),prizes.length,'shake'],
 [5,'轮到我啦','玩过每篇的互动彩蛋',playCount(),stamps.length,'stamps'],
 [6,'见字如面','制成一张明信片',state.card?1:0,1,'card'],
 [7,'邮差来敲门','集齐六枚邮票和六只挂件',postCount()+giftCount(),12,'shake']
 ]
 return rows.filter(([i])=>(i!==1||newBooks.length===3)&&(i!==7||stamps.length===6)).map(([i,title,hint,n,total,where])=>({i,title,hint,n,total,where,won:n>=total}))
}
function save(change,phrase){
 const had=achievements().filter(t=>t.won).map(t=>t.i)
 if(canSave)merge(state,stored(key,{}))
 change()
 canSave=remember(key,state)
 const news=achievements().filter(t=>t.won&&!had.includes(t.i)).map(t=>t.title)
 if(phrase||news.length)notify([phrase,...(news.length?['成就「'+news.join('」「')+'」']:[]),...(canSave?[]:['仅本次打开有效'])].filter(Boolean).join(' · '))
 sync()
 return news
}
function earn(it,played=false){
 if(!it)return []
 const fresh=!state.stamps[it.id]
 if(!fresh&&(!played||state.plays[it.id]))return []
 return save(()=>{ state.stamps[it.id]??=day();if(played)state.plays[it.id]??=day() },fresh?'收到「'+it.name+'」邮票':'')
}
function sync(){
 for(const el of $$('[data-pp-count]'))el.textContent=({stamps:postCount(),shake:giftCount(),play:playCount(),awards:achievements().filter(a=>a.won).length,mine:count()})[el.dataset.ppCount]
 for(const el of $$('[data-pp-temp]'))el.hidden=canSave
}
const rs=(label,i,n)=>`<span class="pp-tally" aria-label="${label}"><b data-pp-count="${i}">${n}</b></span>`
const smallArrow=icon('arrow')
const postage=(it,ghost=false)=>art(stamp(it,ghost),188,204)
const artBun=()=>art(postBun(),168,166)
const pend=i=>art(charm(i),130,159)
const makeBadge=i=>art(medal(i))
const bend=[-5,4,-2,3,-4,4]
const goto=(it,restart=false)=>'#/read/'+it.id+'/'+(restart?'0':readingAt(getBook(it)))
const routeLink=(to,cap,cls='more',sym='')=>`<a href="#/mine/${to}" class="${cls}">${sym?icon(sym):''}${cap}${cls==='more'?smallArrow:''}</a>`
const plain=(a,b,t='',cls='btn compact ivory',extra='')=>`<button type="button" data-pp="${a}" data-value="${esc(b)}" class="${cls}" ${extra}>${t}</button>`
const mood=()=>matchesMedia('(prefers-reduced-motion: reduce)')
const rootTitle={stamps:'故事邮票',shake:'摇摇乐',medals:'成就',card:'明信片',play:'玩一格',likes:'我的喜欢'}
const tabID=()=>Object.hasOwn(rootTitle,route[1])?route[1]:'likes'
const statusLine=()=>`<p class="pp-temp" data-pp-temp role="status" ${canSave?'hidden':''}>浏览器没有开放本地存储。进度只在这次打开期间有效，可以下载一份备份。</p>`
const headers=()=>[
 ['stamps','邮票册','sheet',rs('邮票','stamps',postCount())],
 ['shake','摇摇乐','sparkle',rs('挂件','shake',giftCount())],
 ['medals','成就','tick',rs('已达成','awards',achievements().filter(a=>a.won).length)],
 ['card','明信片','nib',''],
 ['likes','喜欢','heart',rs('小心心','mine',count())]
]
icons.nib='<path d="M5 15 16 4l4 4L9 19l-6 2zM13 7l4 4M5 15l4 4M13 21h8"/>'
const bkey='postmark'
icons[bkey]='<path d="M4 3h3a2 2 0 0 0 4 0h2a2 2 0 0 0 4 0h3v4a2 2 0 0 0 0 4v2a2 2 0 0 0 0 4v4h-3a2 2 0 0 0-4 0h-2a2 2 0 0 0-4 0H4v-4a2 2 0 0 0 0-4v-2a2 2 0 0 0 0-4z"/><path d="M8 9l4 4 4-4M9 16h6"/>'
const tabs=current=>`<nav class="pp-tabs" aria-label="收藏柜分类">${headers().map(([to,name,sym,num])=>`<a href="#/mine${to==='likes'?'':'/'+to}" ${(current==='play'?'stamps':current)===to?'aria-current="page"':''}>${icon(sym==='sheet'?bkey:sym)}<span>${name}</span>${num}</a>`).join('')}</nav>`
const storagePanel=()=>`<details class="pp-options"><summary>${icon('sheet')}进度保存在这里</summary><p>邮票、互动、挂件和成就只保存在这个浏览器里。换设备或清理数据前，可以先导出备份。导入会合并已收集的物件，保留较早的收件日。小心心、阅读位置和明信片留言都不在备份里。</p><div>${plain('backup','','导出进度')+plain('restore','','导入进度')}<input type="file" hidden id="ppfile" accept=".json,application/json"></div><p id="ppmsg" role="status"></p></details>`
const progress=(n,total,text)=>`<span class="pp-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}" aria-label="${text}"><i style="width:${pct(n,total)}"></i></span>`
function banner(){
 const select=stamps.filter(it=>state.stamps[it.id])
 const show=unique([...select.reverse(),...stamps]).slice(0,3)
 return `<section class="pp-invite" aria-label="如衣的收藏柜">
  <div class="pp-display" aria-hidden="true">${show.map(s=>postage(s)).join('')}</div>
  <div class="pp-caption"><h2>如衣的收藏柜</h2><p>${isFull()?'邮差来敲门啦，写张明信片吧。':postCount()?'邮票收了 '+postCount()+' 枚，挂件收了 '+giftCount()+' 只。':'读一篇，贴一枚。再来摇只小挂件。'}</p></div>
  <div class="pp-inline">${routeLink('stamps','翻开邮票册','btn compact yellow',bkey)}${routeLink('shake','摇摇乐','btn compact ivory','sparkle')}</div>
 </section>`
}
function shelf(){
 const all=postCount()===stamps.length
 return `<section class="pp-album">
  <div class="pp-band"><div><h2>对话框外 <span>·</span> 故事邮票</h2><p>${all?'这一页贴满啦。挑一枚，印到明信片上。':'读到漫画最后一页，或玩一格，就能收下这枚邮票。'}</p></div>
  <div class="pp-number"><b>${labelN(postCount(),stamps.length)}</b>${progress(postCount(),stamps.length,'故事邮票')}</div></div>
  <div class="pp-paper">
   <div class="pp-stamp-grid">${stamps.map(it=>{
    const story=getBook(it),own=state.stamps[it.id]
    return `<article class="pp-spot${own?' collected':''}">
      <button class="pp-print" type="button" data-pp="view-stamp" data-value="${it.id}" aria-label="${own?'查看':'如何领取'}${it.name}邮票" style="--tilt:${bend[it.i]}deg">${postage(it,!own)}${own?`<span class="pp-received">${art(item(stampMark(own.slice(2),'已收'),50,48,.94,-14),160,102)}</span>`:''}</button>
      <h3><a href="${goto(it)}" data-story="${it.id}">${esc(story.title)}</a></h3>
      <div class="pp-links">${own?routeLink('card/'+it.id,'做明信片','pp-link') :`<a href="${goto(it)}" data-story="${it.id}">${readingAt(story)==='0'?'翻开漫画':'接着看'}</a>`}<span>·</span>${routeLink('play/'+it.id,state.plays[it.id]?'再玩一格':'玩一格','pp-link')}</div>
     </article>`
   }).join('')}</div></div>
  <div class="pp-rail"><span>${when()?'12 月 20 日至 1 月 7 日，加盖跨年纪念戳。':'想给谁留句话？选一枚喜欢的邮票吧。'}</span>${routeLink('card','写明信片')}</div></section>`
}
function bookFile(s){
 const src=s.pdf||s.trialPDF
 return src?`<a target="_blank" rel="noopener" href="${esc(src)}">${s.pdf?'整册 PDF':'试读 PDF'}</a>`:''
}
function viewStamp(it){
 if(!it)return
 const own=state.stamps[it.id],story=getBook(it)
 showPopup(`<div class="pp-sheet">
 <div class="pp-large">${postage(it)}</div>
 <h2 id="pop-title">${it.name}</h2><p>${esc(own?it.note:'读到尾页或完成这篇的小互动就能收下。')}</p>
 <div class="pp-record">${own?own+' 收到':'还没贴上'}　·　${it.station}</div>
 <div class="pp-inline">${own?plain('stamp-png',it.id,icon('save')+'存邮票','btn coral compact'):`<a class="btn compact coral" href="${goto(it)}" data-story="${it.id}">${icon('book')}翻开漫画</a>`}${routeLink('play/'+it.id,it.action,'btn compact yellow','play')}</div>
 ${own?routeLink('card/'+it.id,'贴在明信片上'):''}
 <div class="pp-links"><a href="${goto(it,true)}" data-story="${it.id}">《${esc(story.title)}》</a>${bookFile(story)}</div>
 </div>`,'pp-pop',{kind:'post'})
}
function achievementsPage(){
 const rows=achievements(),n=rows.filter(t=>t.won).length
 return `<section class="pp-medals"><div class="pp-band"><div><h2>画本成就</h2><p>${n===rows.length?'一枚不落。好好收着这页小小的纪念吧。':'做过的事，一件件记在这里。没有连续签到。'}</p></div><div class="pp-number"><b>${labelN(n,rows.length)}</b>${progress(n,rows.length,'成就完成数')}</div></div>
  <div class="pp-medal-grid">${rows.map(({i,title,hint,n,total,where,won})=>`<a class="pp-trophy${won?' won':''}" href="#/mine/${where}"><div>${makeBadge(i)}</div><article><h3>${title}</h3><p>${hint}</p><span>${won?icon('tick')+'已达成':labelN(n,total)+smallArrow}</span></article></a>`).join('')}</div></section>`
}


// 摇摇乐只送画本里的数字挂件。先写入结果，再播开球动作，半路切页也不会丢。
const missing=()=>prizes.filter(i=>!state.charms[i])
const owned=i=>i===6?secret():!!state.charms[i]
function chance(){
 const n=missing().length
 return n?`还差 ${n} 款。这次每个没抽到的款式，抽中的机会都是 1/${n}。`:`已经集齐啦。接下来每款机会都是 1/${prizes.length}，抽到同款也不会叠加。`
}
function showGift(i){
 if(!owned(i)||!charmDefs[i])return
 const [name,hint]=charmDefs[i]
 showPopup(`<div class="pp-sheet"><div class="pp-large pp-gift-big">${pend(i)}</div>
 <h2 id="pop-title">${name}</h2><p>${hint}</p><div class="pp-record">${i===6?'邮票和挂件集齐纪念':state.charms[i]+' 摇到'}</div>
 <div class="pp-inline">${plain('charm-png',i,icon('save')+'存挂件','btn compact coral')}${routeLink('card/gift-'+i,'贴到卡片','btn compact yellow','nib')}</div>
 </div>`,'pp-pop',{kind:'post'})
}
function prizeCard(i,good=false){
 if(i<0||!owned(i))return `<div class="pp-first">${artBun()}<div><h3>来摇一只吧！</h3><p>${prizes.length===6?'六款故事挂件，前六次不重样。':`${prizes.length} 款故事挂件，集齐前不重样。`}</p></div></div>`
 return `<div class="pp-first hit"><button class="pp-gift" data-pp="gift" data-value="${i}" aria-label="放大查看${charmDefs[i][0]}">${pend(i)}</button><div><small>${good?'新挂件！':lastResult?.i===i?'这次摇到了':'上次摇到了'}</small><h3>${charmDefs[i][0]}</h3><p>${charmDefs[i][1]}</p>
 ${plain('charm-png',i,'存挂件 '+icon('save'),'pp-take')}</div></div>`
}
function rack(){
 const all=stamps.length===6?[...prizes,6]:prizes
 return `<div class="pp-rack-head"><h2>挂件盒</h2><b>${labelN(giftCount(),prizes.length)}${secret()?' ＋ 1':''}</b></div>
 <div class="pp-chain">${all.map(i=>{
  const [name]=charmDefs[i],isGift=owned(i)
  return `<button class="pp-slot${isGift?' full':''}" data-pp="gift" data-value="${i}" aria-label="${isGift?'查看'+name:i===6?'神秘彩蛋，集齐邮票和挂件解锁':'未抽到'+name}" ${isGift?'':'disabled'}><span>${i===6&&!secret()?art(PA.b(9,12,82,72,24,'#fffced',ink,3)+txt(50,65,53,'？',ink)):pend(i)}</span><b>${i===6&&!secret()?'彩蛋':name}</b></button>`
 }).join('')}</div>
 ${stamps.length===6?`<p class="pp-secret">${secret()?'邮差纽扣兔来报到啦！':postCount()===stamps.length?'再集齐挂件，就有人来送信了。':'六枚邮票和六只挂件都到齐，就有人来送信。'} ${routeLink('stamps','去集邮')}</p>`:''}`
}
function shaker(){
 return `<section class="pp-fair" aria-label="摇摇乐">
  <div class="pp-toy"><div class="pp-toy-inner">
  <span class="pp-flag">摇 摇 乐</span>
  <div class="pp-machine" data-machine>${art(machine(),361,437)}</div>
  <button type="button" class="btn yellow pp-crank" data-pp="roll" ${busy?'disabled':''}>${icon('sparkle')}${busy?'咕噜咕噜…':giftCount()?'再摇一次':'摇一摇'}</button>
  <p>点按钮，或在机器上左右划动</p>
  ${window.isSecureContext&&window.DeviceMotionEvent&&navigator.maxTouchPoints?`<div class="pp-sensor">${plain('motion','','用手机轻摇','pp-link','aria-pressed="false"')}<small role="status" id="pp-sensor">开启一次有效，不保存动作数据。</small></div>`:''}</div></div>
  <div class="pp-board">
   <div class="pp-outcome" aria-live="polite" aria-atomic="true">${prizeCard(state.last)}</div>
   <div class="pp-display-case">${rack()}</div>
   <details class="pp-how"><summary>免费随时摇 · 看看抽取规则</summary><p>${chance()}</p><p>每次只抽一只，集齐前不会重复。收藏品仅用于这本画册，不用充值，不可交易，没有实物奖品。${stamps.length===6?'彩蛋由收集进度解锁。':''}</p></details>
  </div>
 </section>`
}
function randomIndex(n){
 if(!Number.isInteger(n)||n<1)return 0
 if(!window.crypto?.getRandomValues)return Math.floor(Math.random()*n)
 const z=new Uint32Array(1),cap=4294967296-(4294967296%n)
 do{window.crypto.getRandomValues(z)}while(z[0]>=cap)
 return z[0]%n
}
function drawGift(){
 const root=$('.pp-fair')
 if(!root||busy||!prizes.length)return
 stopMotion()
 busy=true
 const btn=$('.pp-crank',root)
 btn.disabled=true;btn.innerHTML=icon('sparkle')+'咕噜咕噜…'
 const machine=$('[data-machine]',root)
 machine.classList.add('rolling')
 let i=-1,good=false,was=secret()
 save(()=>{
  const rest=missing(),pool=rest.length?rest:prizes
  i=pool[randomIndex(pool.length)];good=!owned(i)
  state.last=i;state.charms[i]??=day()
 })
 lastResult={i,good}
 const unveil=()=>{
  busy=false;shakeTimer=0
  if(!root.isConnected)return
  btn.disabled=false;btn.innerHTML=icon('sparkle')+'再摇一次'
  machine.classList.remove('rolling')
  $('.pp-outcome',root).innerHTML=prizeCard(i,good)
  $('.pp-display-case',root).innerHTML=rack()
  $('.pp-how p',root).textContent=chance()
  if(!was&&secret())notify('集齐啦！邮差纽扣兔藏在挂件盒里。')
  if(document.activeElement===document.body)btn.focus({preventScroll:true})
  const rect=$('.pp-outcome',root).getBoundingClientRect()
  if(rect.top>innerHeight-70&&!mood())root.querySelector('.pp-outcome').scrollIntoView({block:'nearest',behavior:'smooth'})
 }
 shakeTimer=setTimeout(unveil,mood()?100:850)
}
let touch=null
document.addEventListener('pointerdown',e=>{
 const area=e.target.closest('[data-machine]')
 if(!area||!e.isPrimary||busy||e.button!==0)return
 touch={id:e.pointerId,x:e.clientX,y:e.clientY}
 try{area.setPointerCapture(e.pointerId)}catch{}
})
document.addEventListener('pointermove',e=>{
 if(!touch||touch.id!==e.pointerId)return
 const dx=Math.abs(e.clientX-touch.x),dy=Math.abs(e.clientY-touch.y)
 if(dy>22&&dy>dx){touch=null;return}
 if(dx>39&&dx>1.8*dy){touch=null;drawGift()}
})
for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,()=>{touch=null})

// 点击开启后只观察这一摇。没有设备动作权限、开发者模式或传感器时，按钮和划动不受影响。
let motId=0,motRun=false,motTimer=0,motLast=null,motHit=0
function stopMotion(message='开启一次有效，不保存动作数据。'){
 ++motId;clearTimeout(motTimer);motRun=false;motLast=null;motHit=0
 window.removeEventListener('devicemotion',motionPoint)
 const btn=$('[data-pp=motion]')
 if(btn){btn.textContent='用手机轻摇';btn.setAttribute('aria-pressed','false');btn.disabled=false;$('#pp-sensor').textContent=message}
}
function motionPoint(e){
 if(!motRun||document.hidden||busy)return
 const a=e.accelerationIncludingGravity??e.acceleration
 if(!a||![a.x,a.y,a.z].every(Number.isFinite))return
 const t=performance.now()
 if(!motLast){motLast=[a.x,a.y,a.z,t];return}
 if(t-motLast[3]<39)return
 const delta=Math.hypot(a.x-motLast[0],a.y-motLast[1],a.z-motLast[2])
 motLast=[a.x,a.y,a.z,t]
 if(delta<7.9)return
 if(motHit&&t-motHit<800){stopMotion();drawGift();return}
 motHit=t
}
async function armMotion(){
 if(motRun){stopMotion();return}
 const btn=$('[data-pp=motion]'),ver=++motId
 if(!btn||busy)return
 btn.disabled=true
 try{
  if(typeof DeviceMotionEvent.requestPermission==='function'){
   const ok=await DeviceMotionEvent.requestPermission()
   if(ver!==motId)return
   if(ok!=='granted')throw Error('disabled')
  }
  if(ver!==motId||!btn.isConnected)return
  motRun=true;btn.disabled=false;btn.textContent='取消轻摇';btn.setAttribute('aria-pressed','true')
  $('#pp-sensor').textContent='握稳手机，轻摇两下。'
  window.addEventListener('devicemotion',motionPoint,{passive:true})
  motTimer=setTimeout(()=>stopMotion('没有检测到轻摇，也可以点黄色按钮。'),8000)
 }catch{if(ver===motId)stopMotion('未启用动作感应，用划动或按钮也能抽。')}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion()})


// 每篇的互动只玩道具，不修改静态页。切页、重玩或离开会取消尚未完成的演出。
const games=[
 ['哪一声是主唱？','点亮录音机，看看三秒里都录到了什么。','这张椅子一响，就知道有人在等你。'],
 ['少了一颗拼豆','Gemini 笑得眼睛都闭上了。偷看一眼，画面右边那只眼睛该用哪颗？','两只眼睛对上啦。去大钟下认领你的猫吧。'],
 ['十秒钟的快递','送给明天的自己。等到零点，就能签收这块蛋糕。','快递已签收。第一颗草莓，留给陪你等的人。'],
 ['这回都在','按下定时快门，多留十秒，让她赶上合照。','留足了位置，大家都在镜头里。'],
 ['南方的第一场雪','轻轻摇一下，把红长椅上的初雪留下来。','雪落到第一排了。最好的座位留给你。'],
 ['别把她吵醒','把小鸭子轻轻放下，别让它叫出声。','嘘……没醒！到底是谁先笑出来的？']
]
let playing=null
function playPage(it){
 if(!it)return shelf()
 const [head,sub]=games[it.i],story=getBook(it),wall=getWall(it)
 const id=it.id
 return `<section class="pp-play" data-play="${id}">
  <div class="pp-scene" style="--pp-tone:${it.pale}">
  ${wall?`<img src="${esc(wall.mini)}" alt="${esc(wall.title)}">`:''}
  ${it.i===1?`<div class="pp-clue" hidden><img src="${esc(story.pages[1].src)}" alt="Gemini 抬起眼，画面里她左边那只眼睛是粉色，右边那只是金色。"></div>`:''}
  <div class="pp-film"><span>${esc(story.title)}</span>${it.i===1?plain('clue','','偷看一眼','pp-hint','aria-pressed="false"'):''}${wall?`<button data-wall="${esc(wall.id)}" aria-label="查看同篇壁纸">${icon('zoom')}</button>`:''}</div>
  <div class="pp-stage" aria-label="${it.action}">${stage(it,0)}</div>
  </div>
  <div class="pp-acts">
   <span class="pp-chapter">玩一格　/　${it.station}</span>
   <h2>${head}</h2><p id="ppline" aria-live="polite">${sub}</p>
   <div class="pp-gamebuttons">${gameActions(it)}</div>
   <div class="pp-postplay" hidden></div>
   <div class="pp-links"><a href="${goto(it,true)}" data-story="${it.id}">${icon('book')}从封面读</a>${bookFile(story)}${routeLink('stamps','回邮票册','pp-link')}</div>
   ${it.id==='two-years'?cameraLink(story,true):''}
   ${it.id==='front-row'&&story.preview===false&&DB.credits.startsWith('制作/')?`<a class="camera-story camera-end" href="互动试读.html">${icon('sparkle')}去看完整雪景球 ${icon('arrow')}</a>`:''}
  </div>
 </section>`
}
const beats=[['叮！','电饭锅'],['吱——','木椅'],['嗒。','碗落桌']]
function stage(it,n){
 const big=body=>`<span class="pp-object">${art(body)}</span>`
 switch(it.i){
 case 0:return `<div class="pp-listen">${big(PA.icon(it.key))}<div class="pp-track"><div class="pp-wave" aria-hidden="true">${Array.from({length:36},(_,i)=>`<i class="${i<n*12?'active':''}" style="--h:${9+(i<12?(12-i)*2.1:i<24?10+20*Math.abs(Math.sin(i)):7+Math.abs(Math.sin(i*.3))*10)}px"></i>`).join('')}</div><div class="pp-times">${beats.map(([v],i)=>`<span class="${i<n?'on':''}">${n>i?v:'0'+(i+1)+' 秒'}</span>`).join('')}</div></div></div>`
 case 1:return `<div class="pp-bead">${big(PA.cat(!n))}<span>${n?'一粉一金，完成！':'粉色　＋　？'}</span></div>`
 case 2:return `<div class="pp-clock">${big(PA.icon(it.key))}<time>${n===0?'23:59:50':n<10?'23:59:'+String(50+n):'00:00:00'}</time></div>`
 case 3:return `<div class="pp-clock">${big(PA.icon(it.key))}<span>${n<1?'定时 10 秒':n<4?'准备　'+(4-n):'咔嚓！'}</span></div>`
 case 4:return `<div class="pp-glass ${n?'falling':''}">${big(PA.icon(it.key))}${n?Array.from({length:23},(_,i)=>`<i style="left:${5+(i*23)%91}%;top:${4+(i*17)%84}%;animation-delay:-${i*.21}s"></i>`).join(''):''}</div>`
 default:return `<div class="pp-duck step-${n}">${big(PA.icon(it.key))}<div class="pp-pillow"><span>${n===1?'嘎！':'z  z  Z'}</span></div></div>`
 }
}
function gameActions(it){
 const act=(code,title,clr='yellow',semantic='')=>plain(code,it.id,title,'btn compact '+clr,semantic)
 switch(it.i){
 case 0:return act('listen',icon('play')+'点播三秒')+`<small>拟声字幕版</small>`
 case 1:return [['#ef6b8d','粉色'],['#ffc246','金色'],['#7cd2bc','薄荷色']].map(([h,k])=>plain('bead',k,`<i style="--bead:${h}"></i>${k}`,'pp-bead-btn')).join('')
 case 2:return act('wait','开始倒计时')+act('midnight','快进到零点','ivory')
 case 3:return act('photo','按下快门')+`<small>快放倒计时</small>`
 case 4:return act('snow','摇一摇雪景球')
 case 5:return act('peep','捏一下','ivory')+act('duck','轻轻放下')
 }
}
const later=(ms,fn)=>{
 const current=seq
 setTimeout(()=>{if(seq===current&&$('.pp-play'))fn()},ms)
}
function updateScene(it,n){
 const area=$('.pp-stage')
 if(area)area.innerHTML=stage(it,n)
}
function say(s){const l=$('#ppline');if(l)l.textContent=s}
function played(it){
 const panel=$('.pp-postplay');if(!panel||!panel.hidden)return
 ++seq;playing=null
 const first=!state.stamps[it.id],news=earn(it,true)
 say(games[it.i][2])
 $('.pp-gamebuttons').hidden=true
 panel.hidden=false
 panel.innerHTML=`<div class="pp-won">${postage(it)}<span>${first?'邮票已贴好':'纪念邮票'}<strong>${it.name}</strong></span></div>
 ${news.length?`<p class="pp-award-msg">${icon('sparkle')} ${news.join(' · ')}</p>`:''}
 <div class="pp-inline">${routeLink('card/'+it.id,'写明信片','btn compact yellow','nib')+plain('replay',it.id,'再玩一次')}</div>`
 $('[data-pp=replay]',panel).focus({preventScroll:true})
 sync()
}
function setMidnight(it){
 ++seq;playing=null
 updateScene(it,10)
 say('零点到了。昨天寄来的草莓蛋糕，请本人签收。')
 $('.pp-gamebuttons').innerHTML=plain('receive',it.id,'本人签收','btn compact coral')
 $('[data-pp=receive]').focus({preventScroll:true})
}
function playMove(kind,val){
 const it=of($('.pp-play')?.dataset.play)
 if(!it)return
 const actions=$('.pp-gamebuttons')
 if(kind==='replay'){
  ++seq;playing=null
  updateScene(it,0);say(games[it.i][1]);actions.innerHTML=gameActions(it);actions.hidden=false
  $('.pp-postplay').hidden=true
  $('button',actions)?.focus({preventScroll:true})
  return
 }
 if(actions.hidden)return
 if(kind==='midnight'){setMidnight(it);return}
 if(playing)return
 switch(kind){
 case 'listen':
  playing=it.id;$('button',actions).disabled=true
  function step(k){
   updateScene(it,k);say('第 '+k+' 秒　'+beats[k-1].join('　'))
   later(1000,()=>{if(k<3)step(k+1);else{
    playing=null
    say('录音结束。你猜，大肥鱼最舍不得剪掉哪一声？')
    actions.innerHTML=beats.map(([v,label],j)=>plain('answer',j,v+' '+label,'btn compact ivory')).join('')
    $('button',actions)?.focus({preventScroll:true})
   }})
  }
  step(1);break
 case 'answer':
  if(val==='1')played(it)
  else say(val==='0'?'电饭锅负责前奏。再听听中间那声？':'这只碗是最后的伴奏。再猜一次？')
  break
 case 'bead':
  if(val==='金色'){updateScene(it,1);played(it)}
  else say(val==='粉色'?'左边已经有一颗粉色啦。再看一眼右边？':'这颗像录音机的颜色。再找找星星的颜色。')
  break
 case 'wait':{
  playing=it.id
  $('[data-pp=wait]',actions).disabled=true
  const tick=n=>{
   if(n>=10){setMidnight(it);return}
   updateScene(it,n)
   later(1000,()=>tick(n+1))
  }
  tick(0);break}
 case 'receive':played(it);break
 case 'photo':{
  playing=it.id;$('button',actions).disabled=true
  const tick=n=>{updateScene(it,n);if(n===4){played(it);return};later(mood()?50:460,()=>tick(n+1))}
  tick(1);break}
 case 'snow':updateScene(it,1);played(it);break
 case 'duck':updateScene(it,2);played(it);break
 case 'peep':updateScene(it,1);say('嘎！她翻了个身。再轻一点试试？');break
 }
}


// 明信片只在内存中绘制。文字在输入时做 XML 转义，避免把输入当成标记；存档不含留言。
let draft={stamp:'',pendant:-1,note:'',mode:0,custom:false}
function cleanLine(s,max=34){
 const stripped=String(s).normalize('NFC').replace(/[\u0000-\u001F\u007f-\u009F\u202a-\u202e\u2066-\u2069]/g,' ').replace(/[\ufffe\uffff]/g,'')
 const parts=typeof Intl!=='undefined'&&Intl.Segmenter?Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(stripped),x=>x.segment):[...stripped]
 return parts.slice(0,max)
}
function choice(){
 const target=of(route[2])
 const pick=target&&state.stamps[target.id]?target:of(draft.stamp)&&state.stamps[draft.stamp]?of(draft.stamp):stamps.find(t=>state.stamps[t.id])
 if(pick&&pick.id!==draft.stamp){draft.stamp=pick.id;if(!draft.custom)draft.note=pick.note}
 const number=/^gift-[0-6]$/.test(route[2]||'')?Number(route[2].slice(-1)):-1
 if(number>=0&&owned(number))draft.pendant=number
 if(!owned(draft.pendant))draft.pendant=-1
 if(!draft.note&&!draft.custom)draft.note=pick?.note||'愿你今天也遇到一件小小的好事。'
}
function postcard(){
 const it=of(draft.stamp),obj=it&&state.stamps[it.id]?stamp(it):PA.b(0,0,178,197,8,'#fff7df',ink,2.5)+item(PA.bunny(),19,11,1.41)+txt(89,174,21,'如衣的画本')
 const {b,p,c,star,heart,dash,g}=PA
 const [base,accent,band]=[['#fffaf0','#c04942','#fac36a'],['#ecfaf3','#20796c','#78cdae'],['#f5effd','#765291','#c9a2ee']][draft.mode]
 let out=b(0,0,960,640,0,base,'none')
 // 全部矢量纸纹与邮戳，圆角框保留印刷出血。
 for(let i=0;i<31;i++){
   const x=9+i*31
   out+=p(`M${x} 17l8-9 M${x} 615l8-9`,'none',5,i%2?accent:'#3d877e')
 }
 out+=b(27,32,906,570,12,'none',ink,3)+dash('M50 142H909',accent,2,'7 7')+dash('M616 163V564',ink,1.6,'7 8')
 out+=txt(62,105,43,'如衣的画本',ink,'start',900,'letter-spacing="3"')+txt(355,104,17,'RUYI  /  POSTCARD',accent,'start',800,'letter-spacing="2"')
 out+=star(550,78,1.13,band)+star(575,102,.62,coral)+heart(323,63,.98,coral)
 out+=item(obj,744,48,.85,5)+item(stampMark(day().slice(2),when()?'跨年戳':'日常戳',accent),676,167,1.25,-11)
 const count=cleanLine(draft.note),rows=[]
 // 最多 3 行，中文满行时按标点微调换行。
 let chunks=count.slice()
 while(chunks.length&&rows.length<3){
   let take=Math.min(12,chunks.length)
   if(chunks.length>take&&/[。！？，、…》”）」]/u.test(chunks[take]))take++
   rows.push(chunks.splice(0,take).join(''))
 }
 out+=txt(68,210,22,'留给你的一句话',accent,'start',700,'letter-spacing="4"')
 for(let j=0;j<3;j++){
  const y=293+j*80,line=rows[j]||''
  out+=p('M66 '+(y+21)+'H578','none',1.6,'#dac4b2')+txt(65,y,line.length>13?31:36,line,ink,'start',640)
 }
 out+=item(postBun(),646,273,1.46,-4)
 out+=txt(775,546,21,'如 衣  ·  小 小 邮 局',accent)+txt(775,576,16,day(),ink,'middle',700,'letter-spacing="3"')
 out+=txt(67,544,22,it?getBook(it).title:'见字如面',accent,'start')+txt(67,574,17,'如衣  /  纪念明信片',ink,'start',700,'letter-spacing="1"')
 if(owned(draft.pendant))out+=item(charm(draft.pendant),455,483,.66,-10)
 else out+=item(PA.mail(band),437,482,.93,-9)+star(555,508,1.02,band)
 return art(g(out),960,640)
}
function cardPage(){
 choice()
 const selected=stamps.filter(it=>state.stamps[it.id]),available=charmDefs.filter((_,i)=>owned(i))
 const stampBar=selected.map(it=>plain('choose',it.id,postage(it),'pp-pick',`aria-label="贴上${it.name}" title="${it.name}" aria-pressed="${it.id===draft.stamp}"`)).join('')
 const giftBar=charmDefs.map(([name],i)=>owned(i)?plain('pin',i,pend(i),'pp-pick',`aria-label="挂上${name}" title="${name}" aria-pressed="${i===draft.pendant}"`):'').join('')
 return `<section class="pp-studio">
 <div class="pp-desk"><div class="pp-cardview" role="img" aria-label="明信片预览">${postcard()}</div><p><span>${when()?'跨年纪念戳 · 12 月 20 日至 1 月 7 日':'日常纪念戳'}</span><small>1800 × 1200</small></p></div>
 <div class="pp-form">
  <h2>写一张明信片</h2>
  <div><div class="pp-field"><label for="pp-note">想留的话</label><output id="pp-len" for="pp-note">${cleanLine(draft.note).length} / 34</output></div>
  <textarea id="pp-note" rows="2" maxlength="160" placeholder="哪件小事，想和谁分享？" autocomplete="off" spellcheck="false">${esc(draft.note)}</textarea></div>
  <div><div class="pp-field"><span>邮票</span>${routeLink('stamps','去集邮')}</div>
   ${stampBar?`<div class="pp-picks" role="group" aria-label="选邮票">${stampBar}</div>`:'<p>先用纽扣兔的信纸，收到的邮票也可以贴上来。</p>'}</div>
  <div><div class="pp-field"><span>挂件</span>${routeLink('shake','去摇摇乐')}</div>
   ${available.length?`<div class="pp-picks" role="group" aria-label="选挂件">${plain('pin',-1,'无','pp-pick',`aria-pressed="${draft.pendant<0}"`)+giftBar}</div>`:'<p>摇到的小挂件会放在这里。</p>'}</div>
  <div class="pp-field pp-choices"><span>信纸</span>${['杏仁','薄荷','香芋'].map((s,i)=>plain('tint',i,s,'pp-tint',`aria-pressed="${i===draft.mode}"`)).join('')}</div>
  ${plain('card-png','',icon('save')+'保存明信片','btn coral')}
  <small>只在浏览器里制图，留言不会上传或存入进度。</small>
 </div></section>`
}
function refreshCard(){
 const dest=$('.pp-cardview');if(!dest)return
 dest.innerHTML=postcard()
 const note=$('#pp-note')
 if(note.value!==draft.note)note.value=draft.note
 $('#pp-len').textContent=cleanLine(draft.note).length+' / 34'
 for(const t of $$('.pp-pick,.pp-tint'))t.setAttribute('aria-pressed',String(String(({choose:draft.stamp,pin:draft.pendant,tint:draft.mode})[t.dataset.pp])===t.dataset.value))
}
function noteChange(e){
 if(e.target.id!=='pp-note'||e.isComposing)return
 draft.note=cleanLine(e.target.value).join('')
 draft.custom=true
 refreshCard()
}
document.addEventListener('input',noteChange)
document.addEventListener('compositionend',noteChange)
function download(blob,file){
 const u=URL.createObjectURL(blob),a=document.createElement('a')
 a.href=u;a.download=file;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(u),45000)
}
async function exportArt(which,name){
 const it=of(name),i=Number(name)
 let svg,w,h,file
 if(which==='stamp-png'&&it&&state.stamps[it.id]){
   svg=postage(it);w=1128;h=1224;file='如衣_邮票_'+it.name
 }else if(which==='charm-png'&&owned(i)){
   svg=pend(i);w=910;h=1113;file='如衣_挂件_'+charmDefs[i][0]
 }else if(which==='card-png'){
   svg=postcard();w=1800;h=1200;file='如衣_明信片_'+day()
 }else return
 const image=new Image()
 const loaded=new Promise((ok,no)=>{image.onload=ok;image.onerror=no})
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ',`<svg preserveAspectRatio="xMidYMid meet" `).replace(/width="\d+" height="\d+"/,`width="${w}" height="${h}"`))
 await loaded
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 const context=canvas.getContext('2d')
 context.drawImage(image,0,0,w,h)
 const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 if(!png||png.size<800)throw Error('导出失败')
 download(png,file+'.png')
 if(which==='card-png')save(()=>{if(!state.card)state.card=day()},'明信片做好了')
}
function backup(){
 const bank=JSON.stringify({format:'ruyi-post-v1',book:clean(state)},null,2)
 download(new Blob([bank],{type:'application/json'}),'如衣_收藏柜_'+day()+'.json')
}
async function restore(file){
 if(!file)return
 const feedback=$('#ppmsg')
 try{
  if(file.size>24576)throw Error()
  const obj=JSON.parse(await file.text())
  if(obj?.format!=='ruyi-post-v1'||obj.book?.v!==1||!['stamps','charms','plays'].every(k=>Object.hasOwn(obj.book,k)&&obj.book[k]&&typeof obj.book[k]==='object'&&!Array.isArray(obj.book[k])))throw Error()
  save(()=>merge(state,obj.book),'收藏柜进度已合并')
  if(route[0]==='mine')draw()
 }catch{
  if(feedback)feedback.textContent='没有合并。请选择从如衣的收藏柜导出的小份 JSON 文件。'
 }
}
document.addEventListener('change',e=>{
 if(e.target.id==='ppfile'){restore(e.target.files?.[0]);e.target.value=''}
})


// 一层很小的接入代码，移除扩展后，原书架、阅读器、喜欢和全景相机均可单独工作。
const orig={savedPage,homepage,finishBook,topBar,openWall,prepareReader,trackScroll,storyShelf,readingAt,creditsPage}
const setTitle=s=>queueMicrotask(()=>{if(route[0]==='mine')document.title=s+' · 如衣的收藏柜'})
function likes(){
 const groups=sectionIf(DB.stories.filter(x=>fav.has('story/'+x.id)),'漫画','book',list=>storyShelf(list,true))+
 sectionIf(stickers.filter(x=>fav.has('emoji/'+x.key)),'表情','patch',list=>stickerGrid(list))+
 sectionIf(DB.walls.filter(x=>fav.has('wall/'+x.id)),'壁纸','frame',list=>wallGrid(list))
 return `<section class="pp-likes"><div class="pp-band"><div><h2>我喜欢的</h2><p>给漫画、壁纸或表情点一颗心，它就会出现在这里。</p></div></div>${groups||empty('从喜欢的那一页开始吧。','#/','去画本逛逛')}</section>`
}
savedPage=function(){
 const tab=tabID()
 const validPlay=tab==='play'&&of(route[2])
 const sub=validPlay?of(route[2]).action:rootTitle[tab]
 const section=({stamps:shelf,shake:shaker,medals:achievementsPage,play:()=>playPage(of(route[2])),card:cardPage,likes})[tab]
 setTitle(sub)
 return `<div class="container pp-page" data-room="${tab}">
  <div class="pp-intro"><div class="pp-title"><div class="pp-mascot">${artBun()}</div><div><h1>如衣的收藏柜</h1><p>把故事里的小东西，一件件收好。</p></div></div>
   <div class="pp-headpiece">${art(item(stampMark(day().slice(2),when()?'跨年戳':'今日戳','#b54c43'),53,50,1,-8),166,104)}</div></div>
  ${tabs(tab)}${statusLine()}${section()}${storagePanel()}
 </div>`
}
topBar=function(...a){
 orig.topBar(...a)
 const nav=$('.links',header)
 if(nav){
  const tab=document.createElement('a')
  tab.textContent='收藏柜';tab.href='#/mine/stamps'
  if(a[0]==='mine'&&tabID()!=='likes')tab.setAttribute('aria-current','page')
  nav.append(tab)
 }
 const loved=$('.saves',header)
 if(loved){
  loved.title='我喜欢的';loved.setAttribute('aria-label','我喜欢的')
  $('span',loved).textContent='喜欢'
  if(a[0]==='mine'&&tabID()!=='likes')loved.removeAttribute('aria-current')
 }
}
homepage=function(){
 const page=orig.homepage()
 const at='<section class="shelf wall-shelf">'
 const marker=page.indexOf(at)
 const content=marker<0?page+banner():page.slice(0,marker)+banner()+page.slice(marker)
 return content
}
creditsPage=function(){
 const node=document.createElement('div')
 node.innerHTML=orig.creditsPage()
 const ref=$('.container',node)||node
 if(newBooks.length)ref.insertAdjacentHTML('beforeend',`<section class="pp-provenance"><h2>对话框外 · 日常</h2><p>${newBooks.map(it=>'《'+esc(getBook(it).title)+'》').join('、')}由如衣编写故事与分镜，使用 AI 辅助绘图，沿用上方角色来源与许可。篇名字标、邮票和挂件为这一册绘制。</p></section>`)
 return node.innerHTML
}
// 修复原画本在长卷模式返回后总从封面重开的情况。
readingAt=function(s){
 const pos=String(resume[s.id]||'0')
 if(/^s\d+$/.test(pos))return 's'+clamp(pos.slice(1),s.pages.length)
 return orig.readingAt(s)
}
storyShelf=function(rows,full=false){
 const block=orig.storyShelf(rows,full)
 if(!full)return block
 const n=document.createElement('div')
 n.innerHTML=block
 $$('.story',n).forEach((e,i)=>{
  const s=rows[i],it=of(s.id)
  if(!it)return
  const info=$('.book-info',e)
  if(!info)return
  const status=state.stamps[s.id]?'已收邮票':'玩一格'
  const gift=state.stamps[s.id]?plain('view-stamp',s.id,icon(bkey)+status,'pp-link'):routeLink('play/'+it.id,icon('play')+status,'pp-link')
  info.insertAdjacentHTML('beforeend',`<div class="pp-minilinks">${gift}${bookFile(s)}</div>`)
 })
 return n.innerHTML
}
openWall=function(id,pool){
 const w=DB.walls.find(a=>a.id===id)
 if(w&&w.preview&&w.downloads?.length){
   orig.openWall(id,pool)
   const note=$('.draft-note',popup)
   if(note){
    note.textContent='本地试读 · 选尺寸打开原图，右键或长按可另存。'
    note.insertAdjacentHTML('afterend',`<div class="choices">${w.downloads.map(o=>`<a target="_blank" rel="noopener" href="${esc(o.url)}" download="如衣_${esc(w.title)}_${esc(o.size.replace(' × ','x'))}.jpg">${icon('save')}<span><b>${esc(o.name)}</b><small>${esc(o.size)} · ${(o.bytes/1e6).toFixed(1)} MB</small></span></a>`).join('')}</div>`)
   }
 }else orig.openWall(id,pool)
}
// 到达尾页后就收票，长卷模式需真正滑到底部。最后一页和「读完」二者都可触发，发放幂等。
function lastPage(){
 if(!reader||reader.i!==reader.n-1||reader.long&&window.innerHeight+window.scrollY<document.documentElement.scrollHeight-12)return
 const it=of(reader.story.id)
 if(!it||state.stamps[it.id])return
 const current=reader
 const el=$('.read-zone img[data-sheet="'+reader.p+'"]')||$('.read-zone img')
 if(!el)return
 function grant(){
   if(reader!==current||reader.i!==reader.n-1||!el.isConnected||!el.naturalWidth)return
   earn(it)
 }
 if(el.complete)grant();else el.addEventListener('load',grant,{once:true})
}
prepareReader=function(){
 if(!reader.long){orig.prepareReader();lastPage();return}
 // 页宽、高在清单里已给定。首次排版后立即定位，下一帧不再覆盖读者自己的滑动。
 const current=reader
 queueMicrotask(()=>{
  if(reader!==current)return
  $('[data-sheet="'+current.i+'"]',main)?.scrollIntoView({block:'start',behavior:'instant'})
  trackScroll()
 })
}
trackScroll=function(){orig.trackScroll();lastPage()}
finishBook=function(r){
 const it=of(r.story.id)
 if(!it)return orig.finishBook(r)
 const awarded=earn(it)
 orig.finishBook(r)
 const el=$('.read-end',popup)
 if(!el)return
 $('img',el)?.remove()
 $('#pop-title',el).textContent='收好这枚邮票啦！'
 $('p',el).textContent=it.note
 const photo=$('.camera-end',el)
 if(photo)photo.classList.add('pp-photo-link')
 el.insertAdjacentHTML('afterbegin',`<div class="pp-endstamp">${postage(it)}</div>`)
 $('p',el).insertAdjacentHTML('afterend',`<div class="pp-endlinks">${routeLink('play/'+it.id,it.action,'btn yellow compact','play')+routeLink('stamps','收藏柜','btn ivory compact',bkey)}</div>`)
 if(awarded.length)el.insertAdjacentHTML('beforeend',`<div class="pp-award-msg">${awarded.join(' · ')}</div>`)
}
// 相册的弹窗不应重绘正在计时或刚完成的互动；喜欢列表删掉项目时仍沿用原逻辑。
popup.removeEventListener('close',clearPopup)
popup.addEventListener('close',()=>{
 if(popup.open)return
 if(route[0]==='mine'&&tabID()!=='likes'){overlay=null;sync();return}
 clearPopup()
})
function act(e){
 const btn=e.target.closest('[data-pp]')
 if(!btn||btn.disabled||e.defaultPrevented)return
 const {pp:k,value:v}=btn.dataset
 if(k==='clue'){
  const on=btn.getAttribute('aria-pressed')!=='true'
  const hint=$('.pp-clue')
  if(hint){hint.hidden=!on;btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'看合照':'偷看一眼'}
 }
 else if(k==='motion')armMotion()
 else if(k==='view-stamp')viewStamp(of(v))
 else if(k==='gift')showGift(+v)
 else if(k==='roll')drawGift()
 else if(k==='choose'||k==='pin'||k==='tint'){
   if(k==='choose'&&of(v)&&state.stamps[v]){
    draft.stamp=v
    if(!draft.custom)draft.note=of(v).note
   }else if(k==='pin'&&(+v===-1||owned(+v)))draft.pendant=+v
   else if(k==='tint'&&[0,1,2].includes(+v))draft.mode=+v
   refreshCard()
 }
 else if(k.endsWith('-png'))exportArt(k,v).catch(()=>{const msg='图片暂时没存好，请再试一次。';if(popup.open){const p=$('.pp-record',popup);if(p)p.textContent=msg}else notify(msg)})
 else if(k==='backup')backup()
 else if(k==='restore')$('#ppfile')?.click()
 else playMove(k,v)
}
document.addEventListener('click',act)
function cancel(){
 seq++;playing=null;touch=null;stopMotion()
 if($('#toast')?.classList.contains('visible')){clearTimeout(toastTimer);$('#toast').classList.remove('visible')}
 clearTimeout(shakeTimer);busy=false;shakeTimer=0
}
window.addEventListener('hashchange',cancel,{capture:true})
window.addEventListener('pagehide',cancel)
window.addEventListener('pageshow',e=>{if(e.persisted&&route[0]==='mine')draw()})
window.addEventListener('storage',e=>{
 if(e.key!==dbKey+key||!e.newValue)return
 try{
  const incoming=clean(JSON.parse(e.newValue))
  merge(state,incoming);if(incoming.last>=0&&!busy)state.last=incoming.last
  sync()
  if(route[0]==='mine'&&!popup.open&&!busy&&['stamps','shake','medals'].includes(tabID())&&!$('.pp-options[open]')){const y=scrollY;main.innerHTML=savedPage();window.scrollTo(0,y)}
 }catch{}
})
window.__ruyiPostReady=true
})()
