/* 封好与拆开都在浏览器中完成。日历按读者所在地区计算。 */
;(()=>{
'use strict'
const S=window.RuyiDesk;if(!S)return
const {date,plus,validDate,text,uid,link,act,action,art,access,attributes,rerender,persist,dialog,win,saveFile}=S
const pretty=d=>d.replace('-',' 年 ').replace('-',' 月 ')+' 日'
function inbox(){
 const list=[...S.state.letters].sort((a,b)=>Number(a.open>date())-Number(b.open>date())||(a.open>date()?a.open.localeCompare(b.open):b.open.localeCompare(a.open)))
 return `<div class="dk-row between"><h2>桌上信箱</h2><b>${list.length} 封</b></div>
 ${list.length?`<div class="dk-letters">${list.map(m=>{
  const ready=m.open<=date(),state=ready?m.seen?'再读一遍':'可以拆啦':'待开启'
  return `<article class="dk-letter ${ready?'ready':''}">
  ${art(m.stamp)}<div><strong>给${esc(m.to)}</strong><small>${pretty(m.open)} 开启</small></div>
  ${action('open-letter',state,m.id,'dk-link',ready?'':'disabled')}${action('remove-letter',icon('dkbin'),m.id,'dk-delete','aria-label="移除给'+esc(m.to)+'的信"')}</article>`
 }).join('')}</div>`:`<p class="dk-sub">今天还没有信。下一封，留给什么时候的自己？</p>`}
 <a class="dk-tale" href="#/read/button-bun-letter/0"><img src="assets/button-bun-letter-cover.webp" alt="纽扣兔抱紧一封信"><div><small>纽扣兔的一格日记</small><h3>抱抱，次日达</h3><span>寄之前，我用力抱过了。</span><b>去读这一格 ${icon('arrow')}</b></div></a>
 ${DB.stories.filter(x=>x.id==='return-monday').map(x=>`<a class="dk-tale" href="#/read/return-monday/0"><img src="${esc(x.poster)}" alt="纽扣兔和黄靴小水滴"><div><small>奶油邮局 · 周日夜班</small><h3>${esc(x.title)}</h3><span>这只包裹，是自己走进来的。</span><b>去看退件 ${icon('arrow')}</b></div></a>`).join('')}
 <a class="dk-tale" href="${DB.desk.zine}"><img src="${DB.stories.find(o=>o.id==='last-letter-pocket').poster}" alt="海鸥邮差衔着一封信"><div><small>口袋书 · 八页</small><h3>最后一封</h3><span>给邮局里最后下班的那一位。</span><b>我来签收 ${icon('arrow')}</b></div></a>
 <div class="dk-row">${S.pdf(DB.stories.find(o=>o.id==='button-bun-letter'))?`<a class="dk-link" href="${esc(S.pdf(DB.stories.find(o=>o.id==='button-bun-letter')))}" target="_blank" rel="noopener">单页 PDF</a>`:''}${link('archive','本机备份','dk-link')}${link('room','回书桌','dk-link')}</div>`
}
function post(){
 const letterBird=route[2]==='gull'&&access('n7'),mon=route[2]==='monday',days=mon?((8-new Date().getDay())%7||7):1
 return `<div class="dk-split dk-post"><section class="dk-panel dk-writing">
 <h2>写给未来的自己</h2>
 <form id="dk-send">
 <div class="dk-row"><label>收信人<input name="who" value="${mon?'下周一的我':'明天的我'}" required maxlength="16" autocomplete="off"></label><label>开信日<input required min="${plus(1)}" max="${plus(36525)}" type="date" name="day" value="${plus(days)}"></label></div>
 <div class="dk-presets">${[1,7,30,365].map((d,i)=>action('when',['明天','一周后','30 天后','一年后'][i],String(d),'dk-link')).join('')}</div>
 <label class="dk-content">信笺<textarea name="body" required rows="6" placeholder="${letterBird?'今天，海鸥邮差第一次送信……':mon?'下周一，有件事我很期待……':'等你读到这封信的时候……'}" maxlength="1200"></textarea></label>
 <div class="dk-row between"><label>信封图案<select name="stamp">${attributes(S.all.filter(m=>access(m.id)).map(m=>[m.id,m.name]),letterBird?'n7':mon&&S.all.some(x=>x.id==='n4')&&access('n4')?'n4':'p0')}</select></label>
 <button type="submit" class="dk-btn warm">${icon('dkmail')}封好这封信</button></div>
 <p class="dk-notice" role="status"></p></form>
 <p class="dk-sub">信只存在这个浏览器里，到期后回来拆。不上网寄送，也不会提醒。信件以明文保存，清除浏览器数据会丢失，请别写密码等私密信息。</p></section>
 <section class="dk-panel" id="dk-inbox">${inbox()}</section></div>`
}
function open(id){
 const m=S.state.letters.find(z=>z.id===id)
 if(!m||!validDate(m.open)||m.open>date()){notify('还没到开信那天。');return}
 m.seen=true;persist();win('open')
 dialog('给'+m.to,`<div class="dk-unfold"><div class="dk-row between"><span>寄于 ${pretty(m.date)}</span>${art(m.stamp)}</div><p>${esc(m.body)}</p><footer>${pretty(m.open)} · 如衣的时光邮局</footer></div>
 <div class="dk-row">${action('letter-txt',icon('save')+' 存这封信',m.id,'dk-btn golden')}<button class="dk-btn" type="button" data-close>收好</button></div>`)
}
document.addEventListener('submit',e=>{
 const f=e.target;if(f.id!=='dk-send')return;e.preventDefault()
 const {who,body,day,stamp}=f.elements
 const tip=$('.dk-notice',f)
 if(!validDate(day.value)||day.value<=date()||day.value>plus(36525)){tip.textContent='请选一个明天或更晚的日子。';return}
 if(!who.value.trim()||!body.value.trim()){tip.textContent='请写下收信人和想说的话。';return}
 if(S.state.letters.length>=250){tip.textContent='信箱装满了，请先导出备份，腾出位置。';return}
 const m={id:uid(),date:date(),open:day.value,to:text(who.value.trim(),16),body:text(body.value.trim(),1200),stamp:access(stamp.value)&&S.keys.includes(stamp.value)?stamp.value:'p0',seen:false}
 S.state.letters.unshift(m)
 if(!persist()){S.state.letters.shift();tip.textContent='当前浏览器没有保存成功。信还在输入框里，请先复制留存。';return}
 body.value='';tip.textContent='已封好。'+pretty(m.open)+' 再来看吧。';$('#dk-inbox').innerHTML=inbox()
 win('post')
})
const kitname='如衣的小房间'
const archive=()=>`<div class="dk-split dk-backup"><section class="dk-panel">
 <h2>带走这个房间</h2><p>书桌、主题机、彩蛋、照片、纪念日和信件放在同一份备份里。照片存的是摆放位置和画面选择，可以随时重新排版。</p>
 <div class="dk-counts">${[['摆件',S.state.items.length],['拍立得',S.state.photos.length],['书信',S.state.letters.length],['彩蛋',S.state.won.length]].map(([n,c])=>`<div><b>${c}</b><span>${n}</span></div>`).join('')}</div>
 <p class="dk-sub">备份含未拆信的明文，仅供自己保管。邮票册与原版摇摇乐仍用收藏柜原有的备份。</p>
 <div class="dk-row">${action('backup',icon('save')+' 导出本机备份','','dk-btn golden')}${link('stamps','去收藏柜','dk-link')}</div>
 </section><section class="dk-panel"><h2>把收藏搬回来</h2><p>从这里选择以前导出的房间备份。相同的信件、照片只留一份。新收集到的礼物、彩蛋和纪念日将与本机记录合并。</p>
 <label class="dk-check"><input type="checkbox" id="dk-layout">也换成备份里的书桌摆法和天气</label>
 <label class="dk-upload">导入房间备份<input type="file" id="dk-import" accept=".json,application/json"></label><p class="dk-notice" id="dk-reply" role="status"></p>
 <p class="dk-sub">只在本地读取。这里不会上传文件，也不会合并或改动原来点过的喜欢和阅读进度。</p>
 </section></div>`
document.addEventListener('change',async e=>{
 if(e.target.id!=='dk-import')return
 const f=e.target.files?.[0],msg=$('#dk-reply'),replace=$('#dk-layout').checked
 if(!f||!msg)return
 e.target.value=''
 try{
  if(f.size>3500000||!f.name.toLowerCase().endsWith('.json'))throw 0
  const x=JSON.parse(await f.text())
  if(x.name!==kitname||x.data?.v!==1||['letters','photos','items','gifts','won'].some(k=>!Array.isArray(x.data[k])))throw 0
  const next=S.clean(x.data)
  if(next.letters.length!==x.data.letters.length||next.photos.length!==x.data.photos.length||next.items.length!==x.data.items.length)throw 0
  if(!msg.isConnected)return
  const old=S.state,newer={...S.state}
  for(const cat of ['photos','letters']){
   const index=new Map(old[cat].map(m=>[m.id,m]))
   for(const n of next[cat])if(!index.has(n.id))index.set(n.id,n)
   newer[cat]=Array.from(index.values())
  }
  for(const cat of ['gifts','won'])newer[cat]=S.one([...old[cat],...next[cat]])
  newer.birthdays={...next.birthdays,...old.birthdays}
  if(replace){newer.light=next.light;newer.items=next.items;newer.pin=next.pin}
  if(newer.photos.length>120||newer.letters.length>250){msg.textContent='存档太大，未合并。原来的收藏还在。';return}
  S.state=S.clean(newer)
  if(!persist()){S.state=old;msg.textContent='保存失败，已恢复原来的存档。';return}
  rerender();$('#dk-reply').textContent='已合并，原来的收藏还在。'
 }catch{msg.textContent='这份文件读不出来，请选择小房间导出的 JSON 备份。'}
})
Object.assign(S.actions,{
 'open-letter':open,when:s=>{const f=$('#dk-send'),n=+s;if(!f)return
 const d=new Date();d.setFullYear(d.getFullYear()+1);f.elements.day.value=n===365?date(d):plus(n)
 const names=['明天的我','下周的我','30 天后的我','明年的我']
 if(names.includes(f.elements.who.value))f.elements.who.value=names[[1,7,30,365].indexOf(n)]
 },'letter-txt':id=>{const m=S.state.letters.find(z=>z.id===id);if(m&&m.open<=date())saveFile(new Blob(['\ufeff给'+m.to+'\n\n'+m.body+'\n\n寄于 '+m.date+' · '+m.open+' 开启\n'],{type:'text/plain;charset=utf-8'}),'时光邮局_'+m.open+'.txt')},
 'remove-letter':id=>{const m=S.state.letters.find(x=>x.id===id);if(!m)return
 dialog('要移除这封信吗？',`<p>写给${esc(m.to)}，约定 ${m.open} 拆开。移除后只能用之前的备份找回。</p><div class="dk-row"><button class="dk-btn" type="button" data-close>再留一留</button>${action('confirm-letter','移除这封信',id,'dk-btn warm')}</div>`)},
 'confirm-letter':id=>{S.state.letters=S.state.letters.filter(m=>m.id!==id);persist('信已取下。');popup.close()},
 backup:()=>saveFile(new Blob([JSON.stringify({name:kitname,date:date(),data:S.state},null,2)],{type:'application/json'}),'如衣的小房间_'+date()+'.json')
})
Object.assign(S,{post,archive})
})()