/* 如衣的画本 · 单元邮票。印刷图形不依赖外网和字体下载。 */
;(()=>{
'use strict'
const {icon,svg,cat,box:b,line:p,circ:c,star,group:g,heart}=window.RuyiTinyArt
const ink='#462b39',paper='#fffaf0',gold='#ffcd50',coral='#fd7e69',mint='#70cbb3',purple='#a776cd',blue='#83bfea',blush='#ffaba3'
const xml=v=>String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[s]))
const txt=(x,y,n,string,col=ink,align='middle',weight=800,extra='')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-family="Microsoft YaHei UI, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif" font-size="${n}" font-weight="${weight}" fill="${col}" ${extra}>${xml(string)}</text>`
const item=(body,x,y,s=1,deg=0)=>g(body,`translate(${x} ${y}) rotate(${deg}) scale(${s})`)
const dash=(d,col=ink,w=1.8,len='5 5')=>`<path d="${d}" fill="none" stroke="${col}" stroke-linecap="round" stroke-width="${w}" stroke-dasharray="${len}"/>`
const art=(s,w=100,h=100)=>svg(g(s),w,h).replace('<svg ','<svg aria-hidden="true" focusable="false" ')
const curl=(x,y,s,deg,clr)=>item(p('M-18 -4C-9 7 14 6 8-6C4-11-6-7-2 3S14 6 22 1','none',3,clr),x,y,s,deg)
const face=(x=50,y=56)=>item(c(-9,1,2.45)+c(9,1,2.45)+p('M-3 4Q0 9 3 4','none',2.3)+c(-15,5,2.7,blush)+c(15,5,2.7,blush),x,y)
const mail=(color='#fff4cc',wax=coral)=>g(b(7,21,86,58,7,color,ink,4)+p('M11 75L42 48M90 75L59 48','none',3.5)+p('M9 25L46 53Q50 56 54 53L91 25',paper,3.1)+heart(50,53,.81,wax))
const button=(x,y,r)=>c(x,y,r,gold,ink,3)+c(x,y,r*.7,'none','#ec8e39',1.8)+[-.2,.2].map(k=>c(x+r*k,y-2,1.4)+c(x+r*k,y+2,1.4)).join('')
function bunny(){
 return g(p('M23 42C3 15 20-7 34 14L44 34Q50 32 55 34C56 6 70-2 77 8Q86 17 72 39Q94 47 89 68C84 90 18 93 10 69Q4 51 23 42Z',paper,3.6)+p('M27 32Q19 19 24 16Q28 15 33 30M63 27Q67 10 71 14T69 29','none',4,'#ffb6a7')+c(36,58,3.8)+c(66,57,3.8)+c(37,57,1,paper)+c(67,56,1,paper)+c(22,66,5,blush)+c(79,65,5,blush)+p('M46 63q2 4 5 0q2 4 5 0','none',2.7)+p('M24 79Q49 88 79 76L83 85Q62 97 18 90Z',coral,3)+p('M69 90l15 5 9-10-12-4z',coral,2.5)+button(53,86,9))
}
function postBun(){
 return g(item(bunny(),14,15,1.37,-5)+item(mail(),33,86,1.02,7)+p('M48 131q-20-9-19 6q1 10 16 11c9 0 12-10 3-17M113 133q21-12 24 3q0 11-19 13Q108 148 113 133',paper,3.4)+star(26,61,.84)+star(148,82,.81)+heart(128,24,.75))
}
const chair=()=>g(p('M22 23L26 83 M78 20L75 83 M34 65L32 91 M70 67L72 91','none',8)+p('M22 23L26 83 M78 20L75 83 M34 65L32 91 M70 67L72 91','none',3.2,'#f6be7a')+b(16,15,68,35,13,'#ec9a60',ink,3.8)+b(20,19,59,23,10,'#ffd69d','none')+face(50,30)+p('M17 55Q49 48 83 55L88 68Q50 76 12 68Z','#ffb372',3.5)+p('M16 62Q50 66 85 61','none',2.8,paper)+star(79,20,.75))
const tinyBat=()=>g(p('M24 44Q7 28 3 59L11 56L17 64L24 58 M75 45Q93 32 97 59L89 56L84 64L78 56','#975499',3.6)+p('M18 66Q8 25 50 25Q90 25 82 68L86 83L67 80Q57 92 48 85Q35 94 30 80L16 83Z','#ffc275',3.5)+p('M27 55Q47 52 51 39Q57 50 73 54Q75 78 51 79Q22 78 27 55Z','#fff1ce',2.8)+face(50,61)+p('M34 32L17 16L14 35L18 47Z M66 33L83 14L86 35L82 47Z','#51314d')+p('M36 28L31 15L45 20L50 9L57 20L69 16L65 28Z',gold,3)+c(51,23,3,coral))
const berry=()=>g(p('M19 34C26 20 78 19 83 38Q86 64 56 87Q49 93 41 85Q9 58 19 34Z','#ff706a',4)+p('M19 35L25 21L43 24Q46 10 52 11L58 24L73 20L82 34L60 33L51 44L40 33Z','#74ca92',3.5)+p('M47 17L44 9','none',5)+face(50,55)+p('M27 42l1 2 M35 65l1 2M49 72l1 2M63 66l-1 2M71 42l-1 3','none',3.5,'#fff1b4')+star(76,23,.8,shine()))
function shine(){return '#ffe680'}
const firework=()=>g(p('M27 56L57 28L77 51L49 79Z','#7fbdf6',3.3)+p('M34 51L39 46L62 68L55 75Z','#ffe59d',2.6)+p('M51 28L86 15L77 52Q54 48 51 28Z','#ff8572',3.6)+p('M28 57L14 58L10 76L33 69L26 92L46 82L49 76Z',gold,3.2)+c(59,48,9,paper,ink,2.8)+c(59,48,4,blue)+star(26,25,1.05)+star(76,81,.76))
const gift=()=>g(b(19,37,63,50,7,mint,ink,3.6)+b(12,29,76,18,5,'#99edd9',ink,3.5)+p('M43 31H57V87H43Z','#ff7b69',3.1)+p('M50 28C7 35 16-11 50 28C82-12 95 33 50 28Z',coral,3.2)+c(50,28,7,gold,ink)+star(81,56,.8)+star(28,71,.56))
const sleeping=()=>g(p('M19 78C-2 77 1 51 20 51Q26 18 52 34Q75 21 79 51C99 48 103 74 83 79Z',paper,3.6)+p('M27 54Q33 61 39 54 M58 54Q64 61 70 54','none',3.4)+c(49,64,3.5,'#f8a9b7',ink,1.9)+c(24,63,4,blush)+c(73,63,4,blush)+star(18,35,.66)+p('M56 18L66 14L60 25L69 22 M73 10L84 8L78 18L88 15','none',3.6))
const charmDefs=[
 ['主唱餐椅','今晚也留了你的位子。',chair,'#f4ad71'],
 ['金毛本人','领回前请核对两颗小虎牙。',tinyBat,'#c09cec'],
 ['加班草莓','只许夹奶油，不许夹表格。',berry,'#fd837b'],
 ['倒数烟花','按快门的朋友也在照片里。',firework,'#87b4fa'],
 ['一排一座','这次换圣诞老人拆礼物。',gift,mint],
 ['午休云朵','谁先笑，谁帮小克分文件。',sleeping,'#ffcb51'],
 ['邮差纽扣兔','一册贴满，一盒装满。辛苦啦！',bunny,'#ffe5ae']
]
function charm(i){
 const fn=charmDefs[i][2],color=charmDefs[i][3]
 return g(c(65,22,14,'none',ink,9)+c(65,22,14,'none','#ffcc59',4.8)+p('M61 9q-7 2-8 9','none',2,paper)+b(60,33,10,17,4,gold,ink,3.5)+c(65,97,54,color,ink,3.6)+c(65,97,48,'#fff6df',ink,2.5)+item(fn(),23,55,.84)+star(107,64,.7)+star(24,130,.62))
}
function perforation(){
 const h=d=>'h'+(d*4.5)+'a3.5 3.5 0 0 0 '+d*7+' 0h'+(d*4.5)
 const v=d=>'v'+(d*4.5)+'a3.5 3.5 0 0 0 0 '+d*7+'v'+(d*4.5)
 return 'M6 6'+h(1).repeat(11)+v(1).repeat(12)+h(-1).repeat(11)+v(-1).repeat(12)+'Z'
}
const pec=perforation()
const data=[
 ['three-seconds','three-seconds','薄荷录音机','03','厨房点播','3 秒','三秒点播','再忙也要回来吃饭呀。','#c9edd5','#348272','#ffcf59'],
 ['pocket-cat','pocket-cat','拼豆小猫','02','市集寻猫','2 名','拼上金瞳','挂件各自保管，本人请互相牵好。','#e4d0f6','#8751a0','#facb59'],
 ['tomorrow-cake','tomorrow-cake','零点蛋糕','00','雨夜专递','0 点','零点签收','今天给明天留颗草莓。','#ffd4cd','#b74458','#f49176'],
 ['two-years','camera','跨年相机','10','跨年快门','10 秒','按下快门','这回，都在。','#d1e6fd','#4869a1','#ecc859'],
 ['front-row','globe','第一场雪','01','一排一座','1 座','摇落初雪','今年也给你留了第一排。','#c6ecef','#297485','#ff9481'],
 ['paper-duck','duck','摸鱼小鸭','05','午休特快','5 分','轻放小鸭','今天也记得准点下班。','#ffe6a9','#925529','#fa9576']
].map(([id,key,name,no,station,value,action,note,pale,color,spot],i)=>({id,key,name,no,station,value,action,note,pale,color,spot,i}))
function stamp(it,ghost=false){
 const {key,name,no,station,pale,color,spot,i}=it
 const board=ghost?'#f2e9d9':pale,co=ghost?'#805448':color
 let deco=''
 const point=(d,fill=paper)=>p(d,fill,0)
 // 每枚票都有独立底纹，轮廓齿孔固定。
 if(i===0)for(let j=0;j<15;j++){const h=15+Math.sin(j*.9)*11;deco+=b(26+j*9.4,90-h,3.7,2*h,2,white(),'none')}
 if(i===1)for(let j=0;j<9;j++)for(let k=0;k<4;k++)deco+=c(31+15.6*j,64+k*18,3,'#fff9ee')
 if(i===2)for(let j=0;j<5;j++)deco+=item(heart(0,0,.56,white()),41+j*26,76+j%2*34,1,-13)
 if(i===3)for(let j=0;j<10;j++){const t=j/5*Math.PI;deco+=p(`M94 92l${66*Math.sin(t)} ${54*Math.cos(t)}`,'none',3,white())}
 if(i===4)for(let j=0;j<38;j++)deco+=c(27+(j*17)%134,47+j*31%90,1.4+j%2,white())
 if(i===5)for(let j=0;j<4;j++)deco+=p('M25 '+(82+15*j)+'q7 6 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0','none',3.2,white())
 return g(p(pec,ghost?'#fffaf4':'#fffdf0',2.5,ghost?'#997862':ink)+b(17,17,154,170,0,board,co,2.4)+b(23,23,142,158,0,'none',co,1)+deco+
 txt(31,44,15,station,co,'start')+txt(155,44,15,no,co,'end',800,'letter-spacing="1"')+star(37,77,.55,spot,2.1)+star(151,119,.46,'#fff4af',2.4)+
 `<g opacity="${ghost?.46:1}">${item(icon(key),43,46,1.02,i===1?-2:0)}</g>`+b(24,148,140,32,0,co,'none')+txt(94,171,19,name,'#fffefa'))
}
function white(){return '#fffdf2'}
function stampMark(text,short,clr='#b34745'){
 return g(c(0,0,44,'none',clr,2.6)+c(0,0,39,'none',clr,1.4)+p('M-37-10H37 M-37 11H37','none',1.9,clr)+txt(0,-17,11,'如衣画本',clr)+txt(0,5,13,text,clr)+txt(0,27,12,short,clr)+
 [-9,0,9].map(v=>p('M44 '+v+'q10 -6 21 0t21 0t21 0','none',2.5,clr)).join(''))
}
function medal(idx){
 const hues=[gold,mint,coral,'#bd99f5','#fd9b54','#9ed3ef','#f8a6b2',gold]
 const icons=[()=>mail(),()=>icon('tomorrow-cake'),()=>item(star(0,0,3.2),50,52),()=>berry(),()=>gift(),()=>icon('camera'),()=>mail(mint),bunny]
 let scallop=''
 for(let i=0;i<24;i++){const t=(i-6)*Math.PI/12,r=i%2?35:40;scallop+=(i?'L':'M')+(50+r*Math.cos(t))+' '+(43+r*Math.sin(t))}
 return g(p('M29 63L18 97L36 91L47 99L56 65M59 67L69 99L79 88L93 95L76 58',idx%2?'#68c3ad':'#ec756d',3.2)+p(scallop+'Z',hues[idx],3.3)+c(50,43,29,paper,ink,2.7)+item(icons[idx](),27,20,.46))
}
function capsule(x,y,r,co,spin=0){
 return item(c(0,0,24,'#fffdf5',ink,3.6)+p('M-24 0A24 24 0 0 1 24 0Z',co,3.4)+p('M-14-10q4-6 11-6','none',3.4,'#fffdec')+c(12,11,2.4,co),x,y,r/24,spin)
}
function machine(){
 const balls=[[100,152,32,coral,-25],[160,136,29,mint,15],[213,143,26,blue,35],[261,159,28,gold,-48],[100,201,28,gold,13],[159,201,33,'#bea1ea',-17],[225,197,30,coral,48],[253,216,28,'#8adab9',-1],[129,228,31,blue,-52],[193,228,31,gold,16]]
 return g(
 `<ellipse cx="181" cy="415" rx="142" ry="13" fill="#51263528"/>`+
 item(bunny(),122,-2,1.14)+
 b(59,70,241,199,72,'#e6f7ff',ink,5.5)+
 p('M69 165Q71 82 139 81H225Q292 81 290 171Q163 95 69 165Z','#fff9eb',0)+
 `<g class="pp-balls">${balls.map(o=>capsule(...o)).join('')}</g>`+
 p('M79 130Q81 100 117 89M76 146V157','none',9,white())+p('M279 158L274 186','none',7,'#ffffffd6')+
 b(72,60,214,40,20,coral,ink,5)+b(91,64,175,28,12,'#ffbe95','none')+
 item(star(0,0,1.18),92,83)+item(star(0,0,1.18),269,83)+txt(181,88,20,'如 衣 邮 局',ink)+
 p('M59 248H301L309 392Q309 404 294 404H64Q50 404 51 392Z','#ed655a',5.6)+
 p('M68 264H291L295 387H61Z','#ff886e',0)+b(41,228,278,38,16,'#ffc967',ink,5.4)+p('M60 237H298','none',5.4,'#ffefaa')+
 b(47,389,268,27,12,'#ffcf62',ink,5)+b(83,290,86,81,13,'#ffb182',ink,4.5)+c(126,331,34,'#ffe4a1',ink,4)+c(126,331,26,'#ffca54',ink,3.5)+
 `<g class="pp-handle">${b(92,322,68,18,8,'#fff4cd',ink,4)+c(127,331,5,coral,ink,2.4)}</g>`+
 b(190,295,89,79,18,'#a7393c',ink,4.4)+b(194,303,81,62,14,'#563043','none')+
 `<g class="pp-drop">${capsule(235,337,24,mint,9)}</g>`+p('M186 361H282V373H186Z','#ffda85',4.4)+
 star(41,195,1.42,gold)+star(317,111,1.1,'#ffc389')+star(333,182,.72,mint)+star(27,315,.87,paper)+heart(39,88,1.16)
 )
}
const definitions={xml,txt,art,item,g,b,c,p,star,heart,dash,curl,icon,cat,mail,bunny,postBun,button,stamp,stampMark,medal,charm,face,machine,charmDefs,data,ink,paper,coral,mint,gold}
window.RuyiPaper=definitions
})()
