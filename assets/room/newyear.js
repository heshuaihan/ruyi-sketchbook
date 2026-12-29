/* 跨年相机与画本相册共用同一幅插画。 */
;(()=>{
const next=document.getElementById('secondPic'),holder=document.getElementById('saveShot')
if(!next||!holder)return
const link=document.createElement('a')
link.className='pill';link.textContent='做成拍立得';link.hidden=true;link.style.textDecoration='none'
holder.after(link)
function update(){
 link.hidden=next.hidden
 link.href='index.html#/mine/photos/'+(next.getAttribute('aria-pressed')==='true'?'two-years-together':'two-years-wall')
}
new MutationObserver(update).observe(next,{attributes:true,attributeFilter:['hidden','aria-pressed']});update()
})()