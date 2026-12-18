
const tour=sel('#workflow'), buttons=[...document.querySelectorAll('.tabs button')], stack=sel('.stack')
let index=0, pending=false
function display(n){
 if(index===n)return
 tour.style.setProperty("--direction",n>index?"22px":"-22px")
 index=n
 tour.style.setProperty("--travel",(n+1)/4)
 buttons.forEach((button,i)=>{
  button.setAttribute('aria-pressed',i===n)
  for(const group of ['.chapter','.scene'])document.querySelectorAll(group)[i].hidden=i!==n
 })
 sel('.progress span').textContent='0'+(n+1)+' / 04'
}
function pinned(){return getComputedStyle(sel('.pin')).position==='sticky'}
function choose(i){
 const n=(i+4)%4
 if(pinned())window.scrollTo({top:tour.offsetTop+(tour.offsetHeight-sel('.pin').offsetHeight)*n/3,behavior:'instant'})
 display(n)
}
buttons.forEach((b,i)=>{
 b.onclick=()=>choose(i)
 b.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   choose(i+(e.key==='ArrowRight'?1:-1))
   buttons[index].focus({preventScroll:true})
  }
 }
})
sel('.progress button').onclick=()=>choose(index-1)
sel('.progress button:last-child').onclick=()=>choose(index+1)
function sync(){
 pending=false
 const rect=tour.getBoundingClientRect(), box=stack.getBoundingClientRect()
 if(pinned()&&rect.bottom>0&&rect.top<innerHeight){
  const progress=Math.max(0,Math.min(1,-rect.top/(rect.height-sel(".pin").offsetHeight)))
  display(Math.round(3*progress))
  tour.style.setProperty("--travel",.25+.75*progress)
 }
 if(box.bottom>0&&box.top<innerHeight)stack.style.setProperty('--collapse',Math.max(0,Math.min(1,(box.top-innerHeight*.35)/(innerHeight*.6))))
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(sync)}}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
sync()
const filters=document.querySelectorAll('.filters button')
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(f=>f.setAttribute('aria-pressed',f===b))
 document.querySelectorAll('.preview .row').forEach(row=>row.hidden=b.textContent!=='All'&&row.dataset.level!==b.textContent)
})
sel('.desktop button').onclick=e=>{
 const control=sel('.desktop').classList.toggle('control')
 e.target.textContent=control?'Return control':'Take control'
 sel('.desktop span').textContent=control?'●　You have control':'●　Live view'
}
const architecture=sel('.architecture'), motion=sel('.motion')
let inView=false, stopped=false
function playStack(){
 architecture.style.setProperty('--play',inView&&!stopped?'running':'paused')
}
new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting
 playStack()
},{threshold:0.15}).observe(stack)
motion.onclick=()=>{
 stopped=!stopped
 motion.textContent=stopped?'▶':'Ⅱ'
 motion.setAttribute('aria-label',stopped?'Play layer animation':'Pause layer animation')
 playStack()
}

// A travelling lift on entry, then individual damped springs under the pointer.
{
 const word=sel('footer strong'), letters=Array.from(word.children,el=>({el,y:0,v:0,x:0}))
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false, start=null, pointer=null, raf=0, previous=0
 function measure(){
  const bounds=word.getBoundingClientRect()
  for(const l of letters)l.x=(l.el.offsetLeft+l.el.offsetWidth/2)/bounds.width
 }
 function wake(){
  if(!raf&&visible&&!quiet.matches)raf=requestAnimationFrame(move)
 }
 function move(now){
  raf=0
  const dt=Math.min(32,now-previous||16)/1000
  previous=now
  let moving=false
  letters.forEach((l,i)=>{
   const t=start===null?2:(now-start-i*62)/1000
   const wave=t>0&&t<.64?Math.sin(t*Math.PI/.64)**2:0
   const distance=pointer===null?10:(l.x-pointer)*12
   const target=-.23*wave-.19*Math.exp(-distance*distance)-[0,0,0,0,0,0,.012,.064,.155][i]
   l.v+=(target-l.y)*210*dt
   l.v*=Math.exp(-17*dt)
   l.y+=l.v*dt
   if(t<.64||Math.abs(target-l.y)>.00015||Math.abs(l.v)>.002)moving=true
   l.el.style.transform='translateY('+l.y+'em) rotate('+(-l.v*3.2+distance*Math.exp(-distance*distance)*7)+'deg)'
  })
  if(moving)wake()
  
 }
 function reset(){
  cancelAnimationFrame(raf);raf=0;pointer=null;start=null
  letters.forEach(l=>{l.v=l.y=0;l.el.style.transform=''})
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting&&entry.intersectionRatio>=.35
  reset()
  if(visible){measure();start=performance.now();wake()}
 },{threshold:[0,.35]}).observe(word)
 function hover(e){
  if(quiet.matches)return
  const r=word.getBoundingClientRect()
  pointer=(e.clientX-r.left)/r.width
  start=null;wake()
 }
 function release(){pointer=null;wake()}
 word.addEventListener('pointermove',hover,{passive:true})
 word.addEventListener('pointerdown',e=>{hover(e);if(e.pointerType==='touch'&&!quiet.matches){for(const l of letters)l.v=-3*Math.exp(-((l.x-pointer)**2)*100)}},{passive:true})
 word.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')release()})
 word.addEventListener('pointerleave',release)
 word.addEventListener('pointercancel',release)
 quiet.addEventListener('change',reset)
 addEventListener('resize',measure)
}

const reveal=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.classList.add('enter')
  reveal.unobserve(entry.target)
 }
},{threshold:.14})
document.querySelectorAll('.architecture h2,.choice h2,.choice>div+div,.compare h2,.faq h2,#access h2').forEach(el=>reveal.observe(el))

// A finite stream of points follows the existing contour lines on entry and pointer movement.
{
 const area=sel('#access'), canvas=area.querySelector('canvas'), ctx=canvas.getContext('2d')
 const quiet=matchMedia('(prefers-reduced-motion:reduce)')
 let width,height,id=0,origin=0,inside=false,x=-500,y=0,energy=0
 function size(){
  width=area.clientWidth;height=area.clientHeight
  const ratio=Math.min(devicePixelRatio,2)
  canvas.width=width*ratio;canvas.height=height*ratio
  ctx.setTransform(ratio,0,0,ratio,0,0)
 }
 function draw(now){
  id=0
  ctx.clearRect(0,0,width,height)
  if(!inside||quiet.matches)return
  const t=Math.min(1,(now-origin)/2700)
  energy*=.945
  ctx.fillStyle='#3b1b0f'
  for(let i=0;i<(width<700?160:460);i++){
   const side=i%2?1:-1, u=(i*.618034)%1, v=(i*.37129)%1
   const a=u*3.7+t*2.7+side
   const px=width*(.5+side*(.49-.39*u)),py=height*(.48+.24*Math.sin(a)+(.65-.4*u)*(v-.5))
   const dx=px-x,dy=py-y,force=energy*Math.exp(-(dx*dx+dy*dy)/10500)
   ctx.globalAlpha=Math.min(1,t*6)*(1-u)*(.3+.42*v)
   ctx.beginPath();ctx.arc(px+dx*force,py+dy*force,1.5-v,0,Math.PI*2);ctx.fill()
  }
  if(t<1||energy>.003)id=requestAnimationFrame(draw)
 }
 function request(){if(!id&&inside&&!quiet.matches)id=requestAnimationFrame(draw)}
 new IntersectionObserver(([e])=>{
  inside=e.isIntersecting
  if(inside){size();origin=performance.now();request()}
 },{threshold:.15}).observe(area)
 area.addEventListener('pointermove',e=>{
  const r=area.getBoundingClientRect()
  x=e.clientX-r.left;y=e.clientY-r.top;energy=1.6;request()
 },{passive:true})
 addEventListener('resize',()=>{size();request()})
 quiet.addEventListener('change',()=>{size();request()})
}

// Queue only visible rows so a slow scroll doesn't finish the drawing offscreen.
{
 const rows=[...document.querySelectorAll('.compare tbody tr')]
 sel(".compare").classList.add("draw-ready")
 let next=0
 const watch=new IntersectionObserver(entries=>{
  const now=performance.now()
  for(const entry of entries){
   const row=entry.target
   if(!entry.isIntersecting){
    row.classList.remove('inking')
    if(!sel(".compare .inking"))next=0
    continue
   }
   next=Math.max(now,next)
   row.style.setProperty('--start',(next-now)+'ms')
   row.classList.add('inking')
   next+=390
  }
 },{threshold:.12})
 rows.forEach(row=>watch.observe(row))
}
