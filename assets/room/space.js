/* 场景使用相对坐标，换屏后保留摆放位置。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S)return
const {art,action:act,link,access,pick,weather,shot,story,bonus,charms,win,persist,rerender,dialog,num}=S
const names={auto:'自动',day:'白天',night:'夜晚',rain:'雨天'}
let sel='',tab='故事',trial=false,drag=null
const sample=[
 {id:'s4',x:58,y:32,w:11.8,a:0},{id:'s3',x:71,y:32,w:11.3,a:0},{id:'c1',x:85,y:36,w:8.1,a:7},
 {id:'s0',x:19,y:82,w:12.8,a:-13},{id:'s5',x:32,y:74,w:10.8,a:3},{id:'p0',x:46,y:83,w:18.7,a:0},{id:'s2',x:64,y:83,w:17,a:0},{id:'s1',x:79,y:72,w:11,a:9}]
let preview=[]
const pieces=()=>trial?preview:S.state.items
const style=t=>`left:${t.x}%;top:${t.y}%;width:${t.w}%;--angle:${t.a}deg;z-index:${Math.round(t.y*2)}`
function piece(t){
 const m=pick(t.id)
 return `<button type="button" data-piece="${t.id}" aria-label="移动${m.name}" title="${m.name}" aria-pressed="${sel===t.id}" style="${style(t)}">${art(t.id)}</button>`
}
const sky=()=>`<div class="dk-weather" role="group" aria-label="窗外的天气">${Object.entries(names).map(([id,title])=>act('light',title,id,'',`aria-pressed="${S.state.light===id}"`)).join('')}</div>`
function desk(){
 const pin=S.state.photos.find(p=>p.id===S.state.pin)
 return `<div class="dk-world" data-light="${weather()}" role="group" aria-label="书桌和木架，选择摆件后可拖动或用方向键移动">
 <div class="dk-rainpane" aria-hidden="true"></div>
 ${act('light',icon('sun'),weather()==='night'?'day':'night','dk-hot dk-lamp','aria-label="按台灯切换昼夜" title="按台灯切换昼夜"')}
 <a class="dk-hot dk-envelope" href="#/mine/post" aria-label="打开桌上信封，去时光邮局" title="时光邮局">${icon('dkmail')}${S.fresh()?'<b>'+S.fresh()+'</b>':''}</a>
 <a class="dk-hot dk-memo" href="#/mine/days" title="纪念日" aria-label="翻看纪念日便签">${icon('heart')}</a>
 ${pin?`<a class="dk-pin" href="#/mine/photos/${pin.id}" aria-label="打开墙上的照片"><canvas data-pinned="${pin.id}"></canvas></a>`:''}
 ${pieces().map(piece).join('')}
 </div>`
}
function controls(){
 const t=pieces().find(t=>t.id===sel)
 if(!t)return `<div class="dk-hint"><b>${trial?'借来摆一摆':'挪个好位置'}</b><span>${trial?'这套陈列可以随便挪动，回去时会恢复你原来的书桌。':'拖动摆件，或先选中它，再点桌面。靠近木架会自动摆正。'}</span></div>`
 return `<div class="dk-hint is-chosen"><div><b>${pick(t.id).name}</b><span>${pick(t.id).hint}</span></div><div class="dk-tools">
 ${[['small','−','缩小'],['big','＋','放大'],['tilt','↻','旋转'],['shelf','上架','放到木架'],['remove','收起','收回抽屉']].map(([v,n,label])=>act('move',n,v,'',`title="${label}" aria-label="${label}"`)).join('')}
 </div></div>`
}
function tray(){
 const list=tab==='新作'?S.dayDrops:tab==='故事'?story:tab==='挂件'?charms:tab==='猫咪'?S.cats:bonus
 const labels={新作:'七个动手的小故事。集齐七件，海鸥邮差会飞进抽屉。',故事:'读完一篇或玩一格，桌上就能多一样东西。',挂件:'收藏柜里摇到的挂件，都能搬来这里。',限定:'抱信兔是见面礼。其余五件在主题机里等你。',猫咪:'把喵喵和塔塔挨着摆，小鱼也跟着来了。'}
 const total=list.filter(m=>access(m.id)).length
 return `<div class="dk-tray-top"><h2>我的抽屉</h2><span>${trial?'借来试玩':total+' / '+list.length}</span></div>
 <div class="dk-filter dk-cases">${['故事','新作','挂件','限定','猫咪'].map(n=>act('tray',n,n,'',`aria-pressed="${tab===n}"`)).join('')}</div>
 <div class="dk-objects ${tab==='新作'?'dk-days':''}">${list.map(m=>{
  const have=access(m.id),out=pieces().some(t=>t.id===m.id)
  return act('take',art(m.id)+`<span>${m.name}</span>${out?(trial&&!have?'<b>借</b>':'<b>✓</b>'):have?'':'<i>'+icon('dklock')+'</i>'}`,m.id,'dk-object',`aria-label="${m.name}，${out?'已摆放':have?'摆到桌上':'查看获取方式'}" data-lock="${!have&&!out}" aria-pressed="${sel===m.id}"`)
 }).join('')}</div>
 <p class="dk-sub">${trial?'这里的借用不会改变收藏进度。回到自己的书桌就会收好。':labels[tab]}</p>
 ${tab==='新作'?link('issues','去看新作'+icon('arrow'),'dk-link'):tab==='猫咪'?'<a href="#/series/cat" class="dk-link">看两只的壁纸和表情 '+icon('arrow')+'</a>':link(tab==='故事'?'stamps':tab==='挂件'?'shake':'toys',({故事:'去收邮票',挂件:'去摇摇乐',限定:'去主题机'})[tab]+icon('arrow'),'dk-link')}
 `
}
let lastRoom=''
function room(){
 if(route[2]==='cats'&&lastRoom!=='cats'){tab='猫咪';trial=false;sel=''}
 if(route[2]==='dailies'&&lastRoom!=='dailies'){tab='新作';trial=false;sel=''}
 lastRoom=route[2]||''
 if(!pieces().some(x=>x.id===sel))sel=''
 return `<div class="dk-stage-grid"><section class="dk-panel dk-scene">
 <div class="dk-skyline">${sky()}${act('sample',trial?'回我的书桌':'看看满桌','',trial?'dk-btn golden':'dk-link')}</div>
 ${desk()}<div id="dk-actions">${controls()}</div>
 <div class="dk-row dk-stage-foot">
 ${act('pose',icon('dkcam')+' 给书桌拍张照','','dk-btn warm')}
 ${link('post',icon('dkmail')+' 写封信')}
 ${link('toys',icon('sparkle')+' 主题扭蛋')}
 </div></section>
 <aside class="dk-panel dk-tray">${tray()}</aside></div>`
}
function rerack(focus=''){
 const scene=$('.dk-world')
 if(!scene)return
 scene.querySelectorAll('[data-piece]').forEach(el=>el.remove())
 scene.insertAdjacentHTML('beforeend',pieces().map(piece).join(''))
 $('#dk-actions').innerHTML=controls()
 $('.dk-tray').innerHTML=tray()
 if(focus)$(focus)?.focus({preventScroll:true})
}
const select=(id,focus=true)=>{sel=id;rerack(focus&&id?'[data-piece="'+id+'"]':'')}
const clamp=(t,x,y,snap=false)=>{
 const dist=t.w*0.43
 t.x=num(x,dist+1,99-dist,50);t.y=num(y,Math.max(20,t.w*1.63),91,76)
 if(snap&&t.x>=50&&t.x<=92&&Math.abs(y-32)<7){
  t.w=Math.min(12.2,t.w);t.y=32;t.a=0;t.x=num(x,52+t.w*.42,91-t.w*.43,62)
 }
}
function changed(){
 if(trial)return
 persist()
 const a=pieces()
 const near=id=>a.some(m=>m.id===id)
 if(a.some(m=>(m.id[0]==='s'||m.id[0]==='n')&&m.y===32&&m.x>=51))win('place')
 if(weather()==='rain'&&near('p3'))win('rain')
 if(weather()==='night'&&near('p4')&&near('p5'))win('night')
 if(a.some(t=>/^m[012]$/.test(t.id)&&a.some(u=>/^m[345]$/.test(u.id)&&Math.abs(t.x-u.x)<=(t.w+u.w)*.65&&Math.abs(t.y-u.y)<10)))win('purr')
}
function move(what){
 const t=pieces().find(t=>t.id===sel)
 if(!t)return
 if(what==='remove'){pieces().splice(pieces().indexOf(t),1);sel=''}
 if(what==='big'||what==='small')t.w=num(t.w+(what==='big'?2:-2),6,22,13)
 if(what==='tilt')t.a=t.a>=30?-30:t.a+10
 if(what==='shelf'){
  const free=[58,70,81].find(x=>!pieces().some(o=>o!==t&&Math.abs(o.x-x)<8&&o.y===32))
  clamp(t,free||70,32,true)
 }else clamp(t,t.x,t.y)
 changed();rerack(what==='remove'?'':`[data-desk="move"][data-v="${what}"]`)
}
function take(id){
 const m=pick(id)
 if(!m)return
 if(pieces().some(t=>t.id===id)){select(sel===id?'':id);return}
 if(!access(id)&&!trial){
  if(m.type==='新作'){
   const unit=m.slug&&S.episodes?.list.get(m.slug)
   const info=unit?`<b>《${esc(unit.story.title)}》</b>`:''
   let next=unit?`<div class="dk-to-film"><a class="dk-link" href="#/read/${m.slug}/0">从封面读起</a>${act('try-day',icon('play')+unit.title,m.slug,'dk-btn warm')}</div>`:link('issues','去看新作 '+icon('arrow'),'dk-btn golden')
   dialog(m.name,`<div class="dk-unlock">${art(id)}${info}<p>${esc(m.hint)}</p>${next}</div>`)
   return
  }
  const dest=m.unit?'play/'+m.unit:id[0]==='p'?'toys/'+(id[1]<3?'post':'tram'):'shake'
  const help=m.unit?'读完《'+DB.stories.find(c=>c.id===m.unit).title+'》，或者玩一格，就能把它带回房间。':id==='c6'?'收齐六张邮票和六款基础挂件，就可以请它来送信。':'这件藏在'+(id[0]==='p'?m.type:'收藏柜的摇摇乐')+'里。抽到之后就能摆上桌。'
  dialog(m.name,`<div class="dk-unlock">${art(id)}<p>${help}</p>${link(dest,'现在就去'+icon('arrow'),'dk-btn warm')}</div>`);return
 }
 if(pieces().length>=18){notify('桌上有 18 件啦，先收起一件吧。');return}
 const coords=[[63,81],[23,82],[74,81],[51,82],[32,73],[58,32],[70,32],[81,32],[60,62],[44,85],[70,88],[31,86],[47,63]]
 const pal=id[0]==='m'&&pieces().find(t=>t.id[0]==='m'&&(+t.id[1]<3)!==(+id[1]<3))
 if(pal)for(const offset of [16,-16]){const x=pal.x+offset;if(x>=12&&x<=88&&pal.y>50)coords.unshift([x,pal.y])}
 const [x,y]=coords.find(([x,y])=>!pieces().some(o=>Math.abs(o.x-x)<11&&Math.abs(o.y-y)<12))||[50,77]
 const t={id,x,y,w:id[0]==='c'?11:id[0]==='m'?17:15,a:0};clamp(t,x,y,true);pieces().push(t)
 changed();select(id)
 if(matchesMedia('(max-width:880px)'))$('.dk-scene')?.scrollIntoView({block:'nearest'})
}
function light(k,b){
 if(!names[k])return
 S.state.light=k;changed()
 if(b?.classList.contains('dk-lamp'))win('light')
 rerender(b?.classList.contains('dk-lamp')?'.dk-lamp':`[data-desk="light"][data-v="${k}"]`)
}
window.addEventListener('hashchange',()=>{if(!/^#\/mine\/room\/(?:cats|dailies)/.test(location.hash))lastRoom=''})
S.actions['try-day']=slug=>{
 if(!S.episodes?.list.has(slug))return
 S.episodes.play(slug+'/desk')
}
Object.assign(S.actions,{light,move,take,tray:n=>{tab=n;rerack(`[data-desk="tray"][data-v="${n}"]`)},sample:()=>{trial=!trial;preview=sample.map(t=>({...t}));sel='';rerender('[data-desk="sample"]')},pose:()=>{S.cameraSeed={...shot(),items:pieces().map(t=>({...t}))};S.sampled=trial;location.hash='#/mine/photos/room'}})
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-piece]')
 if(!b||!e.isPrimary||e.button!==0||popup.open)return
 const t=pieces().find(t=>t.id===b.dataset.piece)
 if(!t)return
 const r=b.closest('.dk-world').getBoundingClientRect()
 drag={b,t,dx:e.clientX,dy:e.clientY,x:t.x,y:t.y,r,id:e.pointerId,moved:false}
 b.setPointerCapture(e.pointerId)
})
document.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const {t,b,dx,dy,x,y,r}=drag
 if(!drag.moved&&Math.hypot(e.clientX-dx,e.clientY-dy)<4)return
 drag.moved=true;b.classList.add('moving')
 clamp(t,x+100*(e.clientX-dx)/r.width,y+100*(e.clientY-dy)/r.height,true)
 b.style.cssText=style(t)
})
function stop(e){
 if(!drag||e.pointerId!==drag.id)return
 const {b,t,moved}=drag;drag=null
 if(b.hasPointerCapture(e.pointerId))b.releasePointerCapture(e.pointerId)
 b.classList.remove('moving')
 if(moved){b.dataset.moved='1';changed();sel=t.id;setTimeout(()=>{if(b.isConnected)rerack()},50)}
}
document.addEventListener('pointerup',stop);document.addEventListener('pointercancel',stop)
document.addEventListener('click',e=>{
 const field=e.target.closest('.dk-world');if(!field)return
 const b=e.target.closest('[data-piece]')
 if(b){if(!b.dataset.moved)select(sel===b.dataset.piece?'':b.dataset.piece);return}
 if(!sel||e.target.closest('a,button'))return
 const r=field.getBoundingClientRect(),t=pieces().find(o=>o.id===sel);if(!t)return
 clamp(t,(e.clientX-r.x)*100/r.width,(e.clientY-r.y)*100/r.height,true);changed();rerack()
})
document.addEventListener('keydown',e=>{
 const b=e.target.closest('[data-piece]');if(!b||popup.open)return
 const t=pieces().find(t=>t.id===b.dataset.piece);if(!t)return
 const dir={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
 if(!dir&&e.key!=='Delete'&&e.key!=='Escape')return
 e.preventDefault();sel=t.id
 if(dir){const n=e.shiftKey?5:1;clamp(t,t.x+dir[0]*n,t.y+dir[1]*n);changed();select(t.id)}
 else if(e.key==='Delete')move('remove');else select('')
})
window.addEventListener('hashchange',()=>{drag=null;if(route[1]!=='room'){trial=false;sel=''}})
S.room=room
})()