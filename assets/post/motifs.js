/* 如衣的画本 • 同一套可缩放的篇名章、邮票和互动道具。各图自包含，能直接绘到明信片上。 */
(function(global){
'use strict'
const ink='#42283e',paper='#fff6db',white='#fffef5',shine='#ffe168'
function line(d,fill='none',sw=3.3,color=ink){return `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${sw}"/>`}
function box(x,y,w,h,r,c,s=ink,sw=3.2){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`}
function circ(x,y,r,c=ink,s='none',sw=2.9){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`}
function star(x,y,s,c=shine,w=2.6){return `<g transform="translate(${x} ${y}) scale(${s})">${line('M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-2 0-13Z',c,w)}</g>`}
function group(a,t=''){return `<g transform="${t}" stroke-linecap="round" stroke-linejoin="round">${a}</g>`}
function heart(x,y,s,c='#ff7865'){return group(line('M0-4C-10-19-26 0 0 14C26 0 10-19 0-4Z',c,3.2),`translate(${x} ${y}) scale(${s})`)}
const cells=['...##.......##...','..#LP#.....#PL#..','..#LPP#####PSL#..','..#VLLLVVVLLLV#..','.#VLLLVVVVLLLVV#.','.#LLVVVLLLVVVVL#.','#VLVLLLVLVLLLVLV#','#VVVLCCLVLCCLVVV#','#VLVC##CCC##CVLV#','#VVVCMMCCCGGCVVV#','.##VPCC###CCPV##.','...##CCCCCCC##...','.....#######.....']
const palette={'#':'#49314f',C:'#ffe6cb',P:'#ff9397',L:'#cbabff',V:'#9062d4',M:'#ef427a',G:'#ffb424',S:'#ffec86'}
function cat(missing=false,beads=true){
 let body=''
 cells.forEach((row,y)=>Array.from(row).forEach((c,x)=>{if(c==='.')return
 const tone=missing&&c==='G'?'#eee0d4':palette[c]
 const u=4.5+x*5.36,v=15+y*5.36
 body+=box(u,v,5.7,5.7,beads?1.65:0,tone,tone,.45)
 if(beads)body+=circ(u+2.85,v+2.85,1.18,missing&&c==='G'?'#c49275':'#4c275640')+circ(u+1.65,v+1.55,.64,'#ffffff8c')
 }))
 return group(body+star(73,33,.88,'#ffd450',2.4)+circ(72,33,1.9,white))
}
const recorder=()=>group(box(16,4,68,91,15,'#fff','white',5.5)+box(17,5,66,90,14,'#49acaa')+box(17,5,66,84,13,'#9be1c8')+line('M24 24V17Q24 11 31 11H66','none',3.2,white)+[37,63].map(x=>circ(x,21,9.1,'#254255',ink,2.8)+line(`M${x-4} 21h8m-6-4h4m-4 8h4`,'none',1.5,'#a7e0db')).join('')+box(24,34,52,27,5,'#332841')+line('M29 48H33L35 42L39 55L42 38L46 54L50 44L54 50L58 40L62 54L65 47H71','none',2.35,'#fff4c4')+circ(50,75,9,'#ff6c5c',ink)+circ(48,72,2.85,white)+[29,66].map(x=>line(`M${x} 72h5m-5 5h5`,'none',2)).join('')+star(86,62,.7), 'rotate(-9 50 50)')
const cake=()=>group(line('M11 44L77 31Q86 31 86 40V77L20 88Q11 87 11 79Z',white,10,white)+line('M11 44L77 31Q86 31 86 40V77L20 88Q11 87 11 79Z','#f9bf63',3.8)+line('M12 57L85 44V63L12 76Z','#fff7ea',2.5)+[25,48,70].map((x,i)=>group(line('M-8 5C-8-9 8-9 8 5Q0 10-8 5Z','#f95e61',2.2)+line('M-4 0L-2 -2','none',2.4,white),`translate(${x} ${64-4*i}) rotate(-9)`)).join('')+line('M10 47Q1 37 16 31Q22 24 32 28Q45 20 58 26Q70 22 75 27Q94 20 90 34Q90 44 78 43Q75 53 64 47Q53 57 45 50Q35 61 27 52Q18 60 10 47Z',white)+line('M12 43Q17 46 21 42M76 35Q82 38 85 34','none',2.4,'#e49c84')+line('M33 25Q31 15 41 11Q59 2 67 14Q75 26 55 40Q46 44 33 25Z','#ff535e')+line('M46 12L37 6L49 7L56 2L58 9L70 7L63 15L65 20L54 16L46 20Z','#59b888',2.8)+line('M40 20L42 18M48 26L49 24M57 23L58 21M52 33l2-2','none',2.6,'#fff5bf')+star(85,71,.93))
const duck=()=>group(line('M40 47C25 18 54 5 69 19C81 29 74 43 71 48Q91 58 82 74Q75 87 41 85Q13 85 9 57L10 47Q23 55 40 47Z','#ffe372',8,white)+line('M40 47C25 18 54 5 69 19C81 29 74 43 71 48Q91 58 82 74Q75 87 41 85Q13 85 9 57L10 47Q23 55 40 47Z','#ffd44c',3.8)+line('M29 61Q45 55 59 61Q55 78 37 72Q31 70 29 61Z','#ffea8a',2.6)+line('M70 37Q90 29 92 38Q94 45 74 46Z','#fc9354',3)+circ(60,31,4.3)+circ(59,30,1.3,white)+circ(53,41,4.4,'#ff8766')+line('M44 28Q47 23 51 22','none',3,white)+star(24,25,.81))
const globe=()=>group(circ(50,42,36,white,white,10)+circ(50,42,36,'#8ed8ea',ink,3.8)+line('M21 56Q28 76 50 79Q72 75 79 57Q50 53 21 56',white,1.4,white)+line('M36 23L23 46H30L24 54H47L39 45H46Z','#409e7d',2.8)+box(45,42,27,13,2,'#ff6d5a',ink,2.5)+line('M43 55h31 M48 56v6 M68 56v6','none',3.2)+line('M27 22Q33 15 42 14','none',3.6,white)+[circ(52,31,2,white),circ(66,24,3,white),circ(28,35,2,white)].join('')+line('M25 70H75L83 87Q76 94 50 94Q19 94 17 87Z','#bd6344',3.7)+line('M27 77H73','none',2.4,'#ffcf64')+star(50,82,.73)+star(83,34,.8))
const camera=()=>group(box(8,23,84,62,10,white,white,10)+box(16,16,16,11,3,'#ff806f')+line('M36 25L44 13H63L71 25Z','#ffe477')+box(8,24,84,62,11,'#55bfb6',ink,3.8)+box(9,40,82,28,2,'#ffe8b9',ink,2.8)+circ(50,54,24,'#fff9ee',ink,3.5)+circ(50,54,17,'#4b7ba5',ink,3.4)+circ(44,48,6,white)+circ(55,59,3.5,'#a5f0e5')+box(73,29,11,6,2,'#ff8b82',ink,2.4)+star(83,18,.91))
const motifs={'three-seconds':recorder,'pocket-cat':cat,'tomorrow-cake':cake,duck,globe,camera}
const icon=id=>motifs[id]?motifs[id]():''
const svg=(s,w=100,h=100)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`
const api={icon,svg,cat,box,line,circ,star,group,heart}
if(typeof module!=='undefined'&&module.exports)module.exports=api
else global.RuyiTinyArt=api
})(globalThis)
