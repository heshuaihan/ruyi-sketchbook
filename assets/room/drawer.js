/* 两台主题机与隐藏纪念。抽取只影响当前设备的小房间。 */
;(()=>{
'use strict'
const S=window.RuyiDesk;if(!S)return
const {P,art,action:act,link,pick,win,persist,rerender,date,dialog,access,attributes}=S
const names={post:'奶油邮局',tram:'月光电车'}
const theme=()=>S.own(S.themes,route[2],S.state.theme)
const getSet=name=>S.bonus.slice(name==='post'?0:3,name==='post'?3:6)
const tints={post:{'#70cbb3':'#ff9484','#ffcd50':'#ffd879','#ffb182':'#f8928f'},tram:{'#70cbb3':'#a998ef','#fd7e69':'#7b85e6','#ffcd50':'#ffdb80','#ffb182':'#a0bbfc','#ed655a':'#465395','#ff886e':'#747ece','#ffc967':'#a4cefd','#ffefaa':'#e9f6ff','#ffcf62':'#b4b5f3','#ffbe95':'#ffe697','#a7393c':'#534781','#ffe5ae':'#dedafa'}}
function machine(id){
 let s=P.art(P.machine(),361,437).replace('如 衣 邮 局',id==='post'?'奶 油 邮 局':'月 光 电 车')
 for(const [a,b] of Object.entries(tints[id]))s=s.replaceAll(a,b)
 return `<div class="dk-machine">${s}${art(id==='post'?'p1':'p3','dk-toy-mark')}</div>`
}
function toys(){
 const id=theme(),list=getSet(id),have=list.filter(i=>access(i.id)),ready=have.length===3
 const drawn=have.find(o=>o.id===S.state.draw)||have.at(-1)
 return `<div class="dk-split dk-toy" data-set="${id}">
 <section class="dk-panel dk-dispenser">
 <nav class="dk-filter" aria-label="换一台主题机">${S.themes.map(i=>`<a href="#/mine/toys/${i}" aria-current="${i===id?'page':'false'}">${names[i]}</a>`).join('')}</nav>
 <button class="dk-wheel" type="button" data-desk="roll" aria-label="转动${names[id]}的旋钮">${machine(id)}</button>
 ${act('roll',icon('sparkle')+(ready?'再转一次':'转动旋钮'),'','dk-btn golden')}
 <small>点一下，或在机器上左右划动</small></section>
 <section class="dk-panel dk-prize"><div class="dk-row between"><h2>${names[id]}</h2><b>${have.length} / 3</b></div>
 <div class="dk-winner" aria-live="polite">${drawn?`${art(drawn.id)}<div><h3>${drawn.name}</h3><p>${drawn.hint}</p></div>`:`<div class="dk-silhouette">${art(list[0].id)}</div><h3>车要出发啦</h3><p>你的第一件礼物，会在哪一站上车？</p>`}</div>
 <div class="dk-case">${list.map(t=>act('inspect-prize',art(t.id)+`<span>${t.name}</span>`,t.id,'dk-object','data-lock="'+!access(t.id)+'"')).join('')}</div>
 <p class="dk-sub">${id==='post'?'抱信兔是见面礼。':''}${ready?'本盒已经集齐，再转时三款机会相同。':'集齐前不重复，每款尚未收到的礼物机会都是 1/'+(3-have.length)+'。'}免费抽取，奖品只在画本里使用。</p>
 <div class="dk-row">${link('room','回书桌布置'+icon('arrow'),'dk-btn warm')}${link('shake','原版摇摇乐','dk-link')}</div></section></div>`
}
let locked=false,timer=0,start=null
function roll(){
 if(locked||route[1]!=='toys')return
 locked=true
 const id=theme(),all=getSet(id),missing=all.filter(x=>!access(x.id))
 const pool=missing.length?missing:all
 const r=pool[Math.floor(Math.random()*pool.length)]
 S.state.draw=r.id;S.state.theme=id
 if(!access(r.id))S.state.gifts.push(r.id)
 persist()
 const toy=$('.dk-toy');toy.classList.add('rolling')
 for(const b of $$('[data-desk=roll]'))b.disabled=true
 timer=setTimeout(()=>{
  locked=false
  if(!toy.isConnected)return
  rerender('[data-desk=roll].dk-btn')
  if(S.state.gifts.length===6&&win('finish'))return
  notify((missing.length?'收到 · ':'又见面啦 · ')+r.name)
 },matchesMedia('(prefers-reduced-motion: reduce)')?40:690)
}
document.addEventListener('pointerdown',e=>{if(e.target.closest('.dk-wheel')&&e.isPrimary)start={x:e.clientX,y:e.clientY,id:e.pointerId}})
document.addEventListener('pointermove',e=>{if(start?.id===e.pointerId&&Math.abs(start.x-e.clientX)>38&&Math.abs(start.y-e.clientY)<44){start=null;roll()}})
for(const n of ['pointerup','pointercancel'])document.addEventListener(n,()=>{start=null})
window.addEventListener('hashchange',()=>{clearTimeout(timer);locked=false;start=null})
const todayNames=()=>S.cards.filter(k=>S.state.birthdays[k]===date().slice(5))
function hidden(){
 return `<section class="dk-panel dk-awards"><div class="dk-row between"><h2>悄悄收下的彩蛋</h2><strong>${S.state.won.length} / ${S.unlocks.length}</strong></div>
 <div class="dk-secrets">${S.unlocks.map((id,i)=>{
 const owned=S.state.won.includes(id),[n,h]=S.medalNames[id]
 return `<details ${owned?'class="dk-won"':''}><summary>${art(['s0','s4','p5','p1','p0','s3','p3','s2','p2','m4'][i]||S.dayDrops.find(a=>a.award===id)?.id||'p0')}<span>${owned?n:'小秘密 '+String(i+1).padStart(2,'0')}<small>${owned?'收下啦':'翻看线索'}</small></span></summary><p>${h}</p></details>`
 }).join('')}</div></section>`
}
const portraits={Grok:['pocket-cat-wall',42,38],Gemini:['pocket-cat-wall',59,36],Kimi:['three-seconds-wall',34,36],DeepSeek:['three-seconds-wall',61,35],Claude:['tomorrow-cake-wall',41,43],GPT:['tomorrow-cake-wall',65,34],GLM:['two-years-together',43,39],纽扣兔:['rabbit',48,52]}
function celebration(name,done=false){
 const [id,x,y]=portraits[name],isToday=todayNames().includes(name)
 const src=id==='rabbit'?'assets/button-bun-letter-cover.webp':DB.walls.find(w=>w.id===id).mini
 return `<div class="dk-bday"><div class="dk-party">
 <img class="dk-location" src="assets/room/scenes/birthday.webp" alt="纽扣兔和草莓蛋糕">
 <figure><div style="--px:${x}%;--py:${y}%"><img alt="${esc(name)}" src="${esc(src)}"></div><figcaption>${esc(name)}，快乐呀！</figcaption></figure>
 ${act('blow','<i></i>',name,'dk-candle'+(done?' out':''),'aria-label="点一下，吹灭蜡烛"'+(done?' disabled':''))}
 </div><p>${done?'愿你许下的小小愿望，被明天稳稳接住。':isToday?'今天是你为 '+esc(name)+' 选的日子。要不要许个愿？':'这是庆生卡片的预演，试试吹灭蜡烛。'}</p>
 ${done?link('photos/'+(id==='rabbit'?'room':id),icon('dkcam')+' 做一张纪念照','dk-btn warm'):act('blow','吹灭蜡烛',name,'dk-btn golden')}</div>`
}
function days(){
 const now=todayNames(),md=date().slice(5)
 const dates=Object.entries(S.state.birthdays).sort((a,b)=>a[1].localeCompare(b[1]))
 return `<div class="dk-split dk-days"><section class="dk-panel"><h2>约一天，给她过生日</h2><p class="dk-sub">选一个你喜欢的月日，作为画本里的私人纪念日。到了这一天再打开画本，纽扣兔会把蛋糕端上来。日期由你定。</p>
 <form id="dk-dates">
 <label>请哪位朋友<select name="who">${attributes(S.cards.map(k=>[k,k]),now[0]||'纽扣兔')}</select></label>
 <div class="dk-row"><label>月<select name="month">${attributes(Array.from({length:12},(_,i)=>[String(i+1).padStart(2,'0'),i+1+' 月']),md.slice(0,2))}</select></label><label>日<select name="day">${attributes(Array.from({length:31},(_,i)=>[String(i+1).padStart(2,'0'),i+1+' 日']),md.slice(3))}</select></label></div>
 <div class="dk-row"><button class="dk-btn warm" type="submit">记在日历上</button>${act('party','预演庆生','','dk-link')}</div><p class="dk-notice" role="status"></p></form>
 <div class="dk-date-list">${dates.map(([k,v])=>`<div><strong>${v.replace('-',' / ')}　${k}</strong>${act('party',md===v?'庆生':'预演',k,'dk-link')}${act('forget','移除',k,'dk-link')}</div>`).join('')}</div></section>
 <section class="dk-panel dk-party-body"><h2>${now.length?'今天有蛋糕':'先挑一块草莓蛋糕'}</h2>${celebration(now[0]||'纽扣兔')}</section></div>${hidden()}`
}
function party(name,done=false){
 if(!S.cards.includes(name))return
 dialog(todayNames().includes(name)?name+' 的纪念日':'生日预演',celebration(name,done))
 if(done&&todayNames().includes(name))win('birthday')
}
document.addEventListener('change',e=>{
 if(e.target.closest('#dk-dates')&&e.target.name==='who'){
  const f=e.target.form,v=S.state.birthdays[e.target.value]||date().slice(5)
  f.elements.month.value=v.slice(0,2);f.elements.day.value=v.slice(3)
  $('.dk-party-body').innerHTML=`<h2>${esc(e.target.value)} 的蛋糕</h2>${celebration(e.target.value)}`
 }
})
document.addEventListener('submit',e=>{
 const f=e.target;if(f.id!=='dk-dates')return;e.preventDefault()
 const v=f.elements.month.value+'-'+f.elements.day.value,n=f.elements.who.value
 if(!S.validDate('2000-'+v)){$('.dk-notice',f).textContent='这个月没有这一天，换一个日期吧。';return}
 if(!S.cards.includes(n))return
 S.state.birthdays[n]=v;persist('纪念日记好啦');rerender()
 if(todayNames().includes(n))party(n)
})
Object.assign(S.actions,{roll,'inspect-prize':k=>{
 const p=pick(k);if(!p)return
 dialog(p.name,`<div class="dk-unlock">${art(k)}<p>${access(k)?p.hint:'还在机器里等你。'}</p>${access(k)?link('room','去摆上书桌','dk-btn warm'):''}</div>`)
},party:n=>party(n||$('#dk-dates')?.elements.who.value),blow:n=>party(n,true),forget:n=>{if(!S.cards.includes(n))return;delete S.state.birthdays[n];persist('已经从日历上取下。');rerender()}})
Object.assign(S,{days,hidden,toys,todayNames})
})()