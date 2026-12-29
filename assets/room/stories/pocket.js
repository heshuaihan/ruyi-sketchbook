/* 《借我一会儿呼噜声》 记号随图走。下方可选的音频只在本页临时打开。 */
;(()=>{
'use strict'
const S=window.RuyiDesk
if(!S?.episodes)return
const clips=[
 ['01:28','跑酷','哒哒哒！','小鱼还没落地，塔塔先起飞了。','塔塔叼着小橘鱼，四只脚都离开了地板。',[1,4,9,3,1,3,7,10,3,2,5,11,6,2,1]],
 ['03:12','挠窗','擦擦擦。','玻璃外的雨滴，怎么捡都捡不回来。','塔塔立起两只爪子，追着玻璃上的雨点。',[3,6,7,10,9,5,3,1,2,7,9,8,9,6,1]],
 ['05:43','主粮','咔嚓。','喵喵自己吃一份，还能帮忙吃一份。','喵喵埋头大嚼。塔塔坐直了，连看都不看。',[3,2,7,2,1,4,8,2,2,7,2,3,8,2,4]],
 ['05:51','点菜','叩！','白爪一落，小红盒就该打开了。','塔塔一只爪搭桌边，另一只按住红色冻干盒。',[1,1,2,1,2,3,11,7,4,3,2,2,1,1,1]],
 ['08:23','理毛','舔。舔。','等一等，先把头顶这撮毛舔顺。','塔塔按住喵喵的脑袋，给它舔毛。',[2,3,5,7,6,4,2,1,2,3,5,7,6,3,1]],
 ['09:05','呼噜','呼噜噜……','小拖拉机开动了。胳膊有点麻。','两只猫并排靠在绿色毛衣袖子上打呼噜。',[4,6,5,6,4,6,5,6,4,6,5,6,4,6,5]],
 ['03:16','捉雨','嘤——','从窗外看，雨点也养了一只猫。','从窗外望去，塔塔的小肉垫贴在玻璃上。',[1,4,7,8,10,8,9,8,10,9,8,6,4,2,1]]
]
const curve=i=>clips[i][5].map((a,n)=>'M'+(3+n*4)+' '+(15-a)+'v'+(2*a)).join('')
const waves=clips.slice(0,6).map((c,i)=>`<button type="button" data-cut="${i}" aria-label="${c[0]} ${c[1]}"><svg viewBox="0 0 62 30" preserveAspectRatio="none" aria-hidden="true"><path stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="${curve(i)}"/></svg>${c[1]}</button>`).join('')
let archive
function spool(it){
 if(!archive)archive=new Promise((resolve,reject)=>{
  function unpack(){Promise.all(window.RuyiLullaby.map(url=>new Promise((ok,fail)=>{
    const im=new Image();im.onload=()=>ok(im);im.onerror=fail;im.src=url
  }))).then(resolve,reject)}
  if(window.RuyiLullaby){unpack();return}
  const script=document.createElement('script')
  script.src=it.scene['小夜曲.js'];script.onload=unpack;script.onerror=reject;document.head.append(script)
 }).catch(e=>{archive=null;throw e})
 return archive
}
function snapshot(a,i,cb){
 const canvas=document.createElement('canvas');canvas.width=1680;canvas.height=1056
 const pen=canvas.getContext('2d'),d=clips[i]
 pen.fillStyle='#fff5dc';pen.fillRect(0,0,1680,1056)
 pen.fillStyle='#2d5263';pen.fillRect(43,43,1594,710);pen.drawImage(a[i],48,48,1584,700)
 const label=(t,x,y,z,color='#4d293f')=>{
   pen.font='800 '+z+'px "Microsoft YaHei","PingFang SC",sans-serif'
   pen.fillStyle=color;pen.fillText(t,x,y)
 }
 pen.save();pen.translate(1151,606);pen.rotate(-.072)
 pen.font='900 80px "Microsoft YaHei","PingFang SC",sans-serif';pen.strokeStyle='#352134';pen.lineWidth=19;pen.lineJoin='round';pen.strokeText(d[2],0,0)
 label(d[2],0,0,80,'#ffdd77')
 pen.restore()
 pen.fillStyle='#184b61';pen.beginPath();pen.roundRect(48,783,322,180,22);pen.fill()
 pen.save();pen.translate(66,787);pen.scale(4.6,5.55);pen.lineWidth=2.4;pen.lineCap='round';pen.strokeStyle='#96ded7';pen.stroke(new Path2D(curve(i)));pen.restore()
 label(d[0]+'    '+d[1],424,856,64);label(d[3],424,938,46,'#126760')
 pen.drawImage(a[7],1292,785,329,144)
 pen.lineWidth=2;pen.strokeStyle='#b77b50';pen.setLineDash([8,8]);pen.beginPath();pen.moveTo(46,986);pen.lineTo(1630,986);pen.stroke()
 label('喵喵和塔塔    ·    借我一会儿呼噜声',48,1031,29,'#895846')
 label('床头手记    /    '+(i<6?'0'+(i+1):'窗外篇'),1358,1031,29,'#895846')
 canvas.toBlob(cb,'image/png')
}
// 玩家主动选文件才产生一个临时网址。没有麦克风、联网、后台播放和音频存档。
function personal(C){
 const q=C.find,input=q('input[type=file]'),audio=q('audio'),panel=q('.rs-local-purr'),out=q('.rs-note'),tools=q('.rs-night-tools'),stamp=q('[data-tape=stamp]'),seek=q('[data-tape=seek]'),clear=q('[data-tape=clear]')
 let url='',at=-1
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+Math.floor(t*10%10)
 function forget(){
  audio.pause();audio.onerror=null;audio.onloadedmetadata=null
  if(url){URL.revokeObjectURL(url);url=''}
  if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load()}
  at=-1;seek.hidden=true;audio.hidden=true;tools.hidden=true;stamp.disabled=true;out.textContent=''
 }
 function dispose(){forget();input.value=''}
 audio.addEventListener('keydown',e=>e.stopPropagation())
 panel.addEventListener('toggle',()=>{if(!panel.open)audio.pause()})
 input.onchange=()=>{
  const f=input.files?.[0]
  if(!f)return
  forget()
  if(!(f.type.startsWith('audio/')||/\.(m4a|mp3|wav|ogg|flac|opus|aac)$/i.test(f.name))){
   out.textContent='请选一份本地声音文件。';input.value='';return
  }
  url=URL.createObjectURL(f);audio.hidden=false;tools.hidden=false
  audio.onerror=()=>{if(!url||!C.valid())return;dispose();out.textContent='这段录音打不开，换成 MP3、WAV 或 M4A 试试吧。'}
  audio.onloadedmetadata=()=>{if(url&&C.valid())stamp.disabled=false}
  audio.src=url;audio.volume=.4
  out.textContent='点播放器的三角形就能听。'
 }
 clear.onclick=dispose
 stamp.onclick=()=>{if(!url)return;at=audio.currentTime;out.textContent='记在 '+clock(at)+' 了。';seek.hidden=false}
 seek.onclick=()=>{if(url&&at>=0){audio.currentTime=at;out.textContent='回到 '+clock(at)+' 啦。'}}
 return {dispose,reset(){dispose();panel.open=false}}
}
S.episodes.register({
 id:'borrow-purr',award:'dayPurr',prize:'月牙录音带',motif:'口袋录音机',at:10,title:'床头录音手记',label:'给呼噜声做个记号',replay:'翻开录音手记',ending:'窗外还有一格。给六个小插曲按下记号，就能从雨点那一面看塔塔。',
 create(it){
  const html=`<section class="rs-pocket">
   <div class="rs-tape">
    <div class="rs-tape-top"><strong>星星被电台</strong><i></i><span>图画手记 · 无声</span></div>
    <div class="rs-memo"><img class="rs-thumb" alt="" hidden><time></time><b></b><span></span></div>
    <div class="rs-tape-ctrl"><div class="rs-wave" role="group" aria-label="在六段波形上滑动，或点一段">${waves}</div>
    <button class="rs-punch" type="button" title="做记号" aria-label="做记号" aria-pressed="false">记</button></div>
   </div>
   <div class="rs-mini-opt">
    <button class="dk-link" data-tape="post" type="button">${icon('download')} 留下这张图</button>
    <button class="dk-link" data-tape="rain" type="button" hidden>从窗外看</button>
   </div>
   <details class="rs-local-purr"><summary>也想听听自己的录音？</summary>
   <div class="rs-device"><p>可选一段本机录音，听到喜欢的地方按「记在这里」。只在这里播放，退出不保留。</p>
    <input type="file" accept="audio/*,.m4a,.mp3,.wav" aria-label="挑一段本机录音">
    <audio controls preload="metadata" hidden aria-label="播放这份录音"></audio>
    <span class="rs-note" aria-live="polite"></span>
    <div class="rs-night-tools" hidden><button type="button" class="dk-link" data-tape="stamp">记在这里</button><button type="button" class="dk-link" data-tape="seek" hidden>回到记号</button><button type="button" class="dk-link" data-tape="clear">移除录音</button></div>
   </div></details>
  </section>`
  let C,book,current=0,marks,extras,post,red,buttons,rain,loaded=false
  const set=(k,message='')=>{
   if(!C.valid())return
   current=k
   const q=C.find,clip=clips[k],got=marks.has(k),done=marks.size===6
   const pic=q('.rs-thumb');pic.alt=clip[4]
   if(loaded){pic.hidden=false;pic.src=book[k].src}
   q('time').textContent=clip[0];q('.rs-memo b').textContent=clip[2];q('.rs-memo span').textContent=clip[1]+'  ·  '+(k===6?'窗外篇':(got?'已记下':'待标记'))
   for(const [n,b] of buttons.entries()){
    b.setAttribute('aria-current',String(n===k));b.toggleAttribute('data-noted',marks.has(n))
    b.setAttribute('aria-label',clips[n][0]+' '+clips[n][1]+(marks.has(n)?'，已记下':'，待标记'))
   }
   red.textContent=k===6?'↶':got?'✓':'记';red.title=k===6?'回到呼噜':got?'去下一段':'做记号'
   red.setAttribute('aria-pressed',String(got));red.setAttribute('aria-label',red.title)
   rain.hidden=!done;rain.textContent=k===6?'回到枕边':'从窗外看'
   C.announce(message||clip[3],done?'再标一次':got?'下一段':'记下这段',marks.size,6,done)
  }
  function next(){
   for(let offset=1;offset<=6;offset++)if(!marks.has((current+offset)%6))return (current+offset)%6
   return 6
  }
  function stamp(){
   if(current===6){set(5);return}
   if(marks.size===6){set(6);return}
   if(marks.has(current)){set(next());return}
   marks.add(current)
   if(marks.size===6)set(6,'六段收齐！原来雨点看见的是这张脸。')
   else set(next(),'记下了「'+clips[current][1]+'」。'+clips[next()][3])
  }
  function bind(ctx){
   C=ctx;post=C.find('[data-tape=post]');red=C.find('.rs-punch');rain=C.find('[data-tape=rain]');extras=personal(C)
   const bar=C.find('.rs-wave')
   buttons=Array.from(bar.querySelectorAll('button'))
   for(const [i,b] of buttons.entries()){
    b.onclick=e=>{if(!e.detail||!dragged)set(i);dragged=false}
    b.onkeydown=e=>{
     const n={ArrowLeft:(i+5)%6,ArrowRight:(i+1)%6,Home:0,End:5}[e.key]
     if(n==null)return;e.preventDefault();e.stopPropagation();set(n);buttons[n].focus()
    }
   }
   let pid=null,dragged=false,ix=0
   bar.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;pid=e.pointerId;ix=e.clientX;dragged=false}
   bar.onpointermove=e=>{
    if(pid!==e.pointerId)return
    if(Math.abs(e.clientX-ix)<5&&!dragged)return
    if(!dragged){dragged=true;bar.setPointerCapture(pid)}
    const b=bar.getBoundingClientRect(),n=Math.min(5,Math.max(0,Math.floor(6*(e.clientX-b.left)/b.width)))
    if(n!==current)set(n)
   }
   bar.onpointerup=bar.onlostpointercapture=bar.onpointercancel=()=>{pid=null}
   red.onclick=stamp
   rain.onclick=()=>set(current===6?5:6)
   post.onclick=()=>{
    if(!loaded){C.msg.textContent='手记还在装订中，稍等一下再留图吧。';return}
    let id=current
    snapshot(book,id,b=>{
     if(!b||!C.valid())return
     S.saveFile(b,'如衣_床头录音手记_'+clips[id][1]+'.png')
     const old=post.innerHTML
     post.disabled=true;post.textContent='已留图'
     setTimeout(()=>{if(C.valid()){post.innerHTML=old;post.disabled=false}},1100)
    })
   }
   spool(it).then(a=>{
    if(!C.valid())return
    loaded=true;book=a;C.find('.rs-thumb').src=a[current].src;C.find('.rs-thumb').hidden=false
   }).catch(()=>{if(C.valid()){post.hidden=true;C.msg.textContent='插画暂时没有载入，可以先看手记。'}})
  }
  function start(){marks=new Set();extras.reset();set(0,'滑一滑波形，按红键给这六段日常做记号。')}
  return {html,bind,start,step:stamp,close(){extras?.dispose()}}
 }
})
})()
