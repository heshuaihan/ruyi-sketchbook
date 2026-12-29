/* 小房间 · 小房间与收藏柜的存档互相独立。只加载已经登记的插图。 */
;(()=>{
'use strict'
const P=window.RuyiPaper
if(!P||!window.__ruyiPostReady)return
const S=window.RuyiDesk={},key='desk.v1',pad=n=>String(n).padStart(2,'0')
const date=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
const plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return date(d)}
const validDate=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&date(new Date(x+'T12:00:00'))===x
const text=(s,n)=>Array.from(typeof s==='string'?s:'').slice(0,n).join('').replace(/\r\n?/g,'\n').replace(/[\x00-\x09\x0b-\x1f]/g,'')
const own=(list,x,def=list[0])=>list.includes(x)?x:def, num=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,Math.round(v*100)/100)):d
const arr=a=>Array.isArray(a)?a:[],one=a=>Array.from(new Set(a))
const uid=()=>Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>n.toString(16).padStart(2,'0')).join('')
const validId=x=>typeof x==='string'&&/^[\da-z]{5,13}-[a-f\d]{10}$/.test(x)
const types=['auto','day','night','rain'],modes=['cream','mint','berry','evening']
const themes=['post','tram']
const weather=()=>{const hr=new Date().getHours();return S.state.light==='auto'?(hr<6||hr>=18?'night':'day'):S.state.light}
const story=P.data.map(x=>({id:'s'+x.i,name:x.name,hint:x.note,unit:x.id,type:'故事'}))
const charms=P.charmDefs.map(([name,hint],i)=>({name,hint,id:'c'+i,type:'挂件'}))
const bonus=[['抱信兔','今天多抱了一下，留给明天。'],['红心邮筒','寄出去的拥抱不用贴邮票。'],['领巾纽扣','这是小邮差的备用纽扣。'],['末班电车','最后一班车，等你上来才开。'],['一瓶月光','把今晚的月光收好，留给下雨天。'],['晚安兔','先把困意借给你。']].map(([name,hint],i)=>({name,hint,id:'p'+i,type:i<3?'奶油邮局':'月光电车'}))
const cats=[['喵喵打呼','小肚皮朝上，今天先睡啦。'],['喵喵开饭','一粒主粮掉在碗里，耳朵立刻竖起来了。'],['喵喵揣手','先铺块小垫子，坐着等你。'],['塔塔挠门','玻璃上又多了一个梅花印。'],['塔塔叼鱼','你扔出去，它又把小橘鱼叼回来了。'],['塔塔跑酷','刚才窗边有一朵云跑过去了。']].map(([name,hint],i)=>({name,hint,id:'m'+i,type:'猫咪'}))
// 固定编号对应 4×2 图集中的位置。各项直接沿用剧情成就，老存档不必再玩一次。
const deskAwards=[["open-door","daySofa","沙发留座券","陪塔塔扔三次小鱼，再坐到它身边。","n0"],["eighth-day","dayKite","星期八车票","帮小鲸鱼系好尾巴，送它去看落日。","n1"],["borrow-purr","dayPurr","月牙录音带","给六段床头小插曲做记号。","n2"],["let-go-duck","dayDuck","小鸭年卡","让小鸭掉个头，七点一起看灯。","n3"],["return-monday","dayRain","水花邮票","在面包房门前，集齐四双脚印。","n4"],["living-bakery","dayBake","猫耳吐司","挑好店员，挂上纸上面包房的招牌。","n5"],["three-sips","dayTea","星星茶杯","给自己调一杯勇气，去冰。","n6"]]
const dayDrops=deskAwards.filter(([slug])=>DB.stories.some(s=>s.id===slug)).map(([slug,award,name,hint,id])=>({id,name,hint,award,slug,type:'新作'}))
if(dayDrops.length===7)dayDrops.push({id:'n7',award:'dayWing',name:'海鸥邮差',hint:'玩完七篇新作的互动。它总算报对了取茶码，今天起跟着纽扣兔送信。',type:'新作'})
const awardSet=ids=>{
 const won=one(arr(ids).filter(i=>i!=='dayWing'&&unlocks.includes(i)))
 if(dayDrops.length===8&&deskAwards.every(x=>won.includes(x[1])))won.push('dayWing')
 return won
}
const all=[...story,...charms,...bonus,...cats,...dayDrops],keys=all.map(x=>x.id),pick=id=>all.find(a=>a.id===id),pics=['room',...DB.walls.map(t=>t.id)]
const cards=['Grok','Gemini','Kimi','DeepSeek','Claude','GPT','GLM','纽扣兔']
const medalNames={place:['布置师','把一件故事纪念物移到木架上。'],light:['为你留灯','点书桌的台灯，把黄昏留在窗边。'],night:['晚安，邮差','夜里让晚安兔和月光瓶待在一起。'],post:['慢慢寄','把一封信交给明天。'],open:['久等了','在约定的日子拆开自己的信。'],snap:['咔嚓','留下一张亲手摆过的书桌照。'],rain:['窗边一站','下雨天把小电车放上桌。'],birthday:['吹蜡烛','在自己约好的纪念日替朋友吹一次蜡烛。'],finish:['两趟末班车','收齐两台主题机里的小礼物。'],purr:['两份全勤奖','把喵喵和塔塔挨着摆在同一张书桌上。']}
for(const {award,name,hint} of dayDrops)medalNames[award]=[name,hint]
const unlocks=Object.keys(medalNames),giftIds=bonus.map(x=>x.id)
const safeItem=(t)=>({id:t.id,x:num(t.x,5,95,50),y:num(t.y,18,92,76),w:num(t.w,6,22,13),a:num(t.a,-35,35,0)})
const safeList=(xs,max,unique=false)=>{
 const sel=new Set();return arr(xs).filter(t=>t&&keys.includes(t.id)&&(!unique||!sel.has(t.id)&&sel.add(t.id))).slice(0,max).map(safeItem)
}
const safeRoom=(input,attach=true)=>({light:own(['day','night','rain'],input?.light),items:safeList(input?.items,18,true),pin:attach&&validId(input?.pin?.id)?safePhoto(input.pin,false):null})
const safePhoto=(o,attach=true)=>({id:validId(o?.id)?o.id:uid(),date:validDate(o?.date)?o.date:date(),src:own(pics,o?.src),style:own(modes,o?.style),note:text(o?.note,24),sign:text(o?.sign,10),items:safeList(o?.items,5),room:safeRoom(o?.room,attach)})
const clean=val=>{
 const x=val||{}
 const photos=arr(x.photos).filter(o=>validId(o?.id)&&pics.includes(o.src)).map(x=>safePhoto(x)).slice(0,120)
 const letters=arr(x.letters).filter(m=>validId(m?.id)&&validDate(m.date)&&validDate(m.open)&&typeof m.body==='string'&&m.body.trim()).map(m=>({id:m.id,date:m.date,open:m.open,to:text(m.to,16),body:text(m.body,1200),stamp:own(keys,m.stamp,'p0'),seen:!!m.seen})).slice(0,250)
 const gifts=one(['p0',...arr(x.gifts).filter(i=>giftIds.includes(i))])
 return {v:1,light:own(types,x.light),items:Array.isArray(x.items)?safeList(x.items,18,true):[{id:'p0',x:39,y:80,w:19,a:0}],gifts,won:awardSet(x.won),letters,photos,pin:photos.some(p=>p.id===x.pin)?x.pin:'',birthdays:Object.fromEntries(cards.filter(c=>validDate('2000-'+x.birthdays?.[c])).map(c=>[c,x.birthdays[c]])),draw:own(gifts,x.draw,'p0'),theme:own(themes,x.theme)}
}
// 只有第一次来才新建。已损坏或未来版本的存档留在原处。
const validRecord=x=>x?.v===1&&['letters','photos','items','gifts','won'].every(k=>Array.isArray(x[k]))
let first=false,initial
try{
 const src=localStorage.getItem(dbKey+key)
 first=src===null
 if(!first){initial=JSON.parse(src);if(!validRecord(initial)){S.readOnly=true;initial=null}}
}catch{S.readOnly=true}
S.state=clean(initial)
S.validRecord=validRecord
const mailbook=()=>stored('letters.v1',{})||{}
const access=(id)=>{
 const z=mailbook(),i=+id.slice(1),good=s=>typeof s==='string'&&/^\d{4}\.\d\d\.\d\d$/.test(s)
 if(id[0]==='n')return S.state.won.includes(pick(id)?.award)
 if(id[0]==='m')return !!cats[i]
 if(id[0]==='s')return good(z.stamps?.[P.data[i]?.id])
 if(id[0]==='c')return i===6?P.data.every((x,k)=>good(z.stamps?.[x.id])&&good(z.charms?.[k])):good(z.charms?.[i])
 return S.state.gifts.includes(id)
}
const fresh=()=>S.state.letters.filter(m=>m.open<=date()&&!m.seen).length
const persist=(label='')=>{
 const ok=!S.readOnly&&remember(key,S.state)
 S.temp=!ok
 const tip=$('#desk-no-store');if(tip)tip.hidden=ok
 if(label||!ok)notify(ok?label:'当前浏览器没能保存。请先导出本机备份。')
 return ok
}
S.temp=!!S.readOnly||(first&&!remember(key,S.state))
const win=id=>{
 if(!unlocks.includes(id)||S.state.won.includes(id))return false
 const before=S.state.won.includes('dayWing')
 S.state.won=awardSet([...S.state.won,id]);persist()
 if(!before&&S.state.won.includes('dayWing'))notify('七件集齐！海鸥邮差来报到了。')
 else notify('解锁彩蛋 · '+medalNames[id][0])
 S.refreshIssues?.()
 return true
}
const shot=()=>safeRoom({items:S.state.items,light:weather(),pin:S.state.photos.find(p=>p.id===S.state.pin)})
const art=(id,cls='')=>{
 const i=+id.slice(1)
 if(id.startsWith('n'))return `<span aria-hidden="true" class="dk-art dk-pane dk-daily ${cls}" style="background-position:${(i%4)*100/3}% ${i>3?100:0}%"></span>`
 if(id.startsWith('c'))return `<span aria-hidden="true" class="dk-art ${cls}">${P.art(P.charm(i),130,159)}</span>`
 return `<span aria-hidden="true" class="dk-art dk-pane ${id[0]==='p'?'dk-bonus':id[0]==='m'?'dk-kitty':''} ${cls}" style="background-position:${(i%3)*50}% ${i>2?100:0}%"></span>`
}
const action=(id,name,val='',cls='dk-btn',attrs='')=>`<button type="button" class="${cls}" data-desk="${id}" data-v="${esc(val)}" ${attrs}>${name}</button>`
const link=(where,name,cls='dk-btn')=>`<a class="${cls}" href="#/mine/${esc(where)}">${name}</a>`
const saveFile=(blob,name)=>{const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
const rerender=(sel='',keep=true)=>{const top=scrollY;main.innerHTML=savedPage();if(keep)window.scrollTo(0,top);else window.scrollTo(0,0);if(sel)$(sel,main)?.focus({preventScroll:true})}
const dialog=(head,body)=>showPopup(`<div class="desk"><h2 id="pop-title">${esc(head)}</h2>${body}</div>`,'dk-modal',{kind:'desk'})
const attributes=(l,v)=>l.map(([i,n])=>`<option value="${esc(i)}" ${String(v)===String(i)?'selected':''}>${esc(n)}</option>`).join('')
const actions={}
S.pdf=b=>b?.pdf||b?.trialPDF||""
const base='assets/room/'
Object.assign(S,{P,deskAwards,dayDrops,types,modes,themes,weather,date,plus,validDate,safePhoto,safeRoom,safeList,clean,persist,fresh,access,pick,story,charms,bonus,cats,all,keys,pics,cards,uid,validId,shot,text,num,own,arr,one,win,unlocks,medalNames,key,mailbook,art,action,link,saveFile,rerender,dialog,attributes,actions,base})
})()