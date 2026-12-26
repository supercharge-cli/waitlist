;(()=>{
 const buttons=document.querySelectorAll('.lineup button')
 const chats=document.querySelectorAll('#example article')
 buttons.forEach((button,index)=>button.onclick=()=>{
   buttons.forEach((item,i)=>{
     item.setAttribute('aria-pressed',String(i===index))
     chats[i].hidden=i!==index
   })
   document.querySelector('#example').scrollIntoView({block:'nearest'})
 })
 const form=document.querySelector('form')
 const status=document.querySelector('.status')
 const submit=form.querySelector('button')
 const email=form.elements.email
 email.oninput=()=>{if(!submit.disabled)status.textContent=''}
 form.onsubmit=async event=>{
   event.preventDefault()
   if(submit.disabled)return
   const submitted=email.value
   submit.disabled=true
   status.textContent='Joining…'
   try{
     const response=await fetch(form.action,{method:'POST',body:new URLSearchParams(new FormData(form))})
     if(response.ok && (await response.json()).ok){
       if(email.value===submitted)form.reset()
       status.textContent='Thanks! You’re on the list.'
     }else if(response.status>=500)throw Error('Unavailable')
     else status.textContent=response.status===429?'Too many attempts. Try again later.':'Check your email address and try again.'
   }catch{
     status.textContent='Couldn’t join right now. Please try again later.'
   }finally{submit.disabled=false}
 }
})()
;(()=>{
 const video=document.querySelector('#launch')
 const chapters=[...document.querySelectorAll('[data-start]')]
 function playAt(seconds){
   video.currentTime=seconds
   video.play().catch(()=>video.focus())
 }
 document.querySelector('.watch').onclick=()=>{
   video.scrollIntoView({block:'center'})
   playAt(0)
 }
 chapters.forEach(button=>button.onclick=()=>playAt(Number(button.dataset.start)))
 function highlight(){
   const active=chapters.findLast(button=>Number(button.dataset.start)<=video.currentTime)
   chapters.forEach(button=>button.setAttribute('aria-current',String(button===active)))
 }
 video.addEventListener('timeupdate',highlight)
 video.addEventListener('seeked',highlight)
 const tour=document.querySelector('#tour')
 const slides=[...tour.querySelectorAll('.slide')]
 const picker=tour.querySelector('select')
 const [previous,next]=tour.querySelectorAll('.tour-controls button')
 const distance=slides.length-.2
 tour.style.setProperty('--steps',slides.length)
 function jump(index){
   const span=tour.offsetHeight-tour.firstElementChild.offsetHeight
   window.scrollTo(0,scrollY+tour.getBoundingClientRect().top+span*(index+.4)/distance)
 }
 picker.onchange=()=>jump(picker.selectedIndex)
 previous.onclick=()=>jump(picker.selectedIndex-1)
 next.onclick=()=>jump(picker.selectedIndex+1)
 const crew=[...document.querySelectorAll('.lineup button')]
 crew.forEach((el,i)=>el.style.setProperty('--i',i))
 const motion=matchMedia('(prefers-reduced-motion:no-preference)')
 const limit=x=>Math.min(1,Math.max(0,x))
 let queued=false
 function paint(){
   queued=false
   tour.classList.toggle('live',motion.matches)
   if(!motion.matches){
     slides.forEach(s=>{s.inert=false;[s,s.lastChild].forEach(el=>el.removeAttribute('style'))})
     crew.forEach(el=>el.style.translate='')
     return
   }
   const top=crew[2].parentElement.getBoundingClientRect().top
   const rise=limit(1-top/innerHeight)
   crew.forEach((el,i)=>el.style.translate='0 '+(Math.abs(i-2)*16*(.3-rise))+'px')
   const rect=tour.getBoundingClientRect()
   const p=limit(-rect.top/(rect.height-tour.firstElementChild.offsetHeight))
   tour.style.setProperty('--progress',p)
   tour.style.setProperty('--spot',(75-45*p)+'%')
   const position=Math.min(slides.length-1,Math.max(0,p*distance-.4))
   const current=Math.round(position)
   if(picker.selectedIndex!==current)picker.selectedIndex=current
   previous.disabled=current===0
   next.disabled=current===slides.length-1
   slides.forEach((el,i)=>{
     const shift=i-Math.floor(position)-limit((position%1-.2)/.6)
     el.style.visibility=Math.abs(shift)>=1?'hidden':'visible'
     el.style.opacity=limit(1.25-Math.abs(shift)*1.1)
     el.style.transform='translateY('+shift*Math.min(innerHeight,innerWidth<=760?680:575)+'px)'
     el.lastChild.style.transform='perspective(900px) rotateY('+(-shift*40)+'deg) rotate('+shift*13+'deg) scale('+(1-.23*Math.abs(shift))+')'
     el.inert=i!==current
   })
 }
 function update(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 addEventListener('scroll',update,{passive:true})
 addEventListener('resize',update)
 motion.addEventListener('change',update)
 paint()
})()
;(()=>{
 const large=document.querySelector('.large')
 const image=large.querySelector('img')
 for(const card of document.querySelectorAll('.capture')){
   card.onclick=()=>{
     image.src=card.firstElementChild.src
     image.alt=card.firstElementChild.alt
     large.showModal()
   }
 }
 large.onclick=e=>{if(e.target!==image)large.close()}
})()
;(()=>{
 const toggle=document.querySelector('.theme-toggle')
 const root=document.documentElement
 function apply(theme){
   root.dataset.theme=theme
   const label=theme==='dark'?'Switch to light theme':'Switch to dark theme'
   toggle.setAttribute('aria-label',label)
   toggle.title=label
   document.querySelectorAll('meta[name="theme-color"]').forEach(meta=>meta.setAttribute('content',theme==='dark'?'#0B0B0C':'#FAF9F6'))
 }
 apply(root.dataset.theme==='dark'?'dark':'light')
 function persist(theme){
   apply(theme)
   try{localStorage.setItem('ryzo-theme',theme)}catch{}
   const url=new URL(location.href)
   if(url.searchParams.has('theme')){
     url.searchParams.set('theme',theme)
     history.replaceState(history.state,'',url)
   }
 }
 let active=null, pending=false
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function switchTheme(){
   if(active){pending=!pending;active.skipTransition();return}
   const theme=root.dataset.theme==='dark'?'light':'dark'
   if(reduce.matches||typeof document.startViewTransition!=='function'){
     persist(theme)
     return
   }
   const rect=toggle.getBoundingClientRect()
   const x=rect.left+rect.width/2, y=rect.top+rect.height/2
   const radius=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+2
   root.style.setProperty('--theme-x',x+'px')
   root.style.setProperty('--theme-y',y+'px')
   root.style.setProperty('--theme-radius',radius+'px')
   root.dataset.themeMotion=theme
   function clean(){
     active=null
     delete root.dataset.themeMotion
     for(const prop of ['--theme-x','--theme-y','--theme-radius'])root.style.removeProperty(prop)
     if(pending){pending=false;switchTheme()}
   }
   try{
     active=document.startViewTransition(()=>persist(theme))
     // A hidden tab or interrupted capture can skip the animation; the update still runs.
     active.ready.catch(()=>{})
     active.finished.then(clean,clean)
   }catch{
     persist(theme)
     clean()
   }
 }
 toggle.onclick=switchTheme
 reduce.addEventListener('change',()=>{if(reduce.matches&&active)active.skipTransition()})
 addEventListener('storage',event=>{
   if(event.key==='ryzo-theme'&&(event.newValue==='light'||event.newValue==='dark')){
     pending=false
     if(active){active.skipTransition();active.finished.then(()=>apply(event.newValue),()=>apply(event.newValue))}
     else apply(event.newValue)
   }
 })
})()
