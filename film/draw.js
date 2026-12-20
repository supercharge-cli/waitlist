const screens={}
const canvas=document.createElement('canvas')
canvas.width=1920;canvas.height=1080
const c=canvas.getContext('2d'), crew=[...document.querySelectorAll('.lineup img')]
const black='#101013',paper='#fff9ef',orange='#ff7526',green='#91efba'
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**4
const pop=x=>1-Math.cos(clamp(x)*7)*Math.exp(-6*clamp(x))
function group(x,y,z,a,fn){
 c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);fn();c.restore()
}
function box(x,y,w,h,r,f){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()
}
function txt(str,x,y,size,f=paper,align='center',weight=750){
 c.font=weight+' '+size+'px DM';c.letterSpacing=(-size*.045)+'px';c.textAlign=align;c.textBaseline='middle';c.fillStyle=f;c.fillText(str,x,y)
}
function bot(i,x,y,w,rot=0){
 group(x,y,w/192,rot,()=>c.drawImage(crew[i],-96,-96))
}
function pointer(x,y,t){
 group(x,y,1-.24*Math.exp(-Math.abs(t)*21),-.22,()=>{
 c.beginPath();c.moveTo(0,0);c.lineTo(8,65);c.lineTo(26,48);c.lineTo(48,74);c.lineTo(60,63);c.lineTo(38,39);c.lineTo(61,32);c.closePath();c.strokeStyle=black;c.lineWidth=5;c.stroke();c.fillStyle=paper;c.fill()
 })
}
function brandedLabel(y){
 box(-115,y-27,230,54,27,black)
 bot(2,-78,y,43)
 txt('Ryzo Bot',20,y,30,paper)
}
function panel(w,h){
 c.shadowColor='#10062150';c.shadowBlur=75;c.shadowOffsetY=40
 box(-w/2,-h/2,w,h,40,black);c.shadowColor='transparent'
}
function frame(t){
 const cuts=[0,1,2.5,4,5.5,7,8.5,10,12,13,14,16.5,18,20,21.5,23,24.5,24.75,25,28]
 let j=cuts.findLastIndex(x=>t>=x),u=t-cuts[j],d=cuts[j+1]-t
 const dark=[0,2,4,6,7,9,11,13,16,18].includes(j),ink=dark?paper:black
 c.setTransform(1.5,0,0,1.5,0,0)
 let g=c.createRadialGradient(640+150*Math.sin(t*2),365,0,640,360,890)
 g.addColorStop(0,dark?'#703211':'#fffefb');g.addColorStop(.64,dark?'#180f14':'#fff1df');g.addColorStop(1,dark?'#09090f':'#ffc598')
 box(0,0,1280,720,0,g)
 for(let k=0;k<108;k++){
 const a=k*2.399+t*.085,r=(k*37+t*(j===0?220:42))%820
 group(640+Math.cos(a)*r,360+Math.sin(a)*r,1,a,()=>box(0,0,j===0?r*.13:4,2,1,dark?'#ffd2a961':'#fa801c31'))
 }
 for(let k=0;k<18;k++){
 c.beginPath()
 for(let x=-10;x<1300;x+=8){
 let y=430+90*Math.sin(x*.008+t*3+k*.09)+k*9+42*Math.cos(t+x*.015)
 c.lineTo(x,y)
 }
 c.strokeStyle=dark?'#ff914025':'#ffa35e34';c.lineWidth=1.4;c.stroke()
 }
 const enter=ease(u/.28),out=1-ease(d/.155)
 group(640,360,1+out*.14,0,()=>{
 if(j===0){
 let s=1+3*(1-ease(u/.6))-.7*out
 for(let k=0;k<4;k++){
 let a=k*1.57+.5+.46*t
 bot([0,1,3,4][k],Math.cos(a)*468,Math.sin(a)*263,145*pop((u-.1-k*.086)/.6),.23*Math.sin(a))
 }
 bot(2,0,20*Math.sin(t*4),390*s,-.18*Math.cos(t*3))
 }else if(j===1){
 bot(2,0,-132,154*pop(u/.56),.1*Math.cos(t*6))
 group(0,38,enter,0,()=>txt('Ryzo Bot',0,0,164,ink))
 group(0,160,ease((u-.32)/.4),0,()=>txt('by Supercharge AI',0,0,37,ink))
 }else if(j<15){
 const speed=ease(u/.28),travel=1-speed
 const accent=dark?orange:'#d9500a'
 const x=320, y=10*Math.sin(t*3)
 function card(name,cx,cy,w,a=0,clip=null){
   const im=screens[name]
   const src=clip||[0,0,im.width,im.height]
   const h=w*src[3]/src[2]
   group(cx,cy,1,a,()=>{
     c.shadowColor='#10081959';c.shadowBlur=45;c.shadowOffsetY=24
     box(-w/2,-h/2,w,h,20,black)
     c.shadowColor='transparent';c.clip()
     c.drawImage(im,...src,-w/2,-h/2,w,h)
   })
 }
 function headline(a,b,side=-1){
   for(const [i,line] of [a,b].entries()){
     let e=ease((u-i*.072)/.245)
     group(side*(x+12+360*(1-e)),i*86-48,1,0,()=>{
       txt(line,0,0,Math.min(91,980/line.length),i?accent:ink)
     })
   }
 }
 function top(label){
   group(0,-241-135*travel,1,0,()=>txt(label,0,0,78,ink))
 }
 function float(fn,side=1){
   group(side*(x+370*travel),y,.94+u*.051,.024*Math.sin(t*4)+side*travel*.16,fn)
 }
 if(j===2){
   headline('Build','your crew.')
   float(()=>{
     card('create',0,0,440)
     pointer(169-265*ease((u-.25)/.68),180-384*ease((u-.25)/.68),u-.98)
   })
 }else if(j===3){
   headline('Pick a','role.',1)
   float(()=>{
     const n=Math.min(4,Math.floor(u*4))
     card(['new','color0','color1','color2','blue'][n],0,0,542)
     const col=[-215,-123,-41,40,206]
     pointer(col[n],81,u%0.25)
   },-1)
 }else if(j===4){
   top('Bots talk to each other.')
   group(0,48+travel*300,1+u*.035,-.018,()=>{
     card('handoff',0,0,759)
     for(let k=0;k<4;k++){
       let open=ease((u-.12-k*.21)/.24)
       if(open<1)box(-380+760*open,-177+k*86,760*(1-open),89,2,'#0a0a0a')
     }
   })
   for(let k=0;k<2;k++)bot([0,1][k],(k?1:-1)*492,50+44*Math.sin(t*5+k),165*pop((u-.12-k*.14)/.45),.1*Math.sin(t*5))
 }else if(j===5){
   top('Add skills.')
   card('skills',0,30+420*travel,1030+30*u,-.026+u*.03)
   pointer(420-411*ease((u-.18)/.72),253-213*ease((u-.18)/.72),u-.97)
 }else if(j===6){
   headline('Choose','your model.')
   float(()=>{
     card(u<.71?'providers':'router',0,0,500)
     pointer(192-214*ease((u-.2)/.49),-157+129*ease((u-.2)/.49),u-.72)
   })
 }else if(j===7){
   headline('Connect','your apps.',1)
   float(()=>card('apps',0,0,594),-1)
   for(let k=0;k<3;k++){
     let e=pop((u-.42-k*.25)/.48)
     group(-172+45*k,96+k*76,e,-.04,()=>{
       card('apps',0,0,444,0,[30,[231,298,488][k],356,57])
     })
   }
 }else if(j===10){
   const page=u>=1.18
   const e=ease((u-(page?1.18:0))/.25)
   const side=page?-1:1
   group(-side*315,0,1,0,()=>{
     brandedLabel(-142)
     txt(page?'Track':'Schedule',0,-32,84,ink)
     txt(page?'growth.':'routines.',0,54,84,accent)
   })
   group(side*(305+345*(1-e)),0,.95+.05*u,.025*Math.sin(t*4),()=>{
     if(page){
       card('dashboard',0,0,564)
       group(-57,82,pop((u-1.54)/.6),-.04,()=>card('dashboard',0,0,396,0,[35,432,480,408]))
     }else{
       card('schedule',0,0,409)
       pointer(250-180*ease((u-.25)/.47),220-91*ease((u-.25)/.47),u-.78)
     }
   })
 }else if(j>=8&&j<=9){
   const n=j-8
   const [a,b]=[['Triage','your inbox.'],['Review','pull requests.']][n]
   const side=n===1?-1:1
   headline(a,b,-side)
   float(()=>{
     card('templates',0,0,560,-.09)
     const area=[[385,74,344,248],[32,334,344,248]][n]
     group(-28*side,15,.82+.22*ease((u-.08)/.31)+.045*u,.029,()=>{
       card('templates',0,0,539,0,area)
     })
   },side)
 }else if(j===11){
   top('Search the web.')
   group(0,0,speed,0,()=>{
     panel(1000,128)
     c.strokeStyle=orange;c.lineWidth=7;c.beginPath();c.arc(-427,-7,20,0,7);c.moveTo(-411,8);c.lineTo(-393,26);c.stroke()
     const query='Find the latest reviews of our launch'
     txt(query.slice(0,Math.floor(42*clamp((u-.12)/.83)))+'|',-350,0,39,paper,'left',520)
   })
   bot(2,0,186,170*pop((u-.52)/.55),-.09)
 }else if(j===12){
   top('One cloud computer.')
   for(let k=0;k<3;k++){
     const e=ease((u-.06-k*.14)/.41)
     group((k-1)*355,66+(k===1?-15:19)+450*(1-e),.93+.045*u,(k-1)*.075,()=>{
       panel(317,302)
       const color=[orange,'#79dfff','#bfb2ff'][k]
       if(k===0){
         c.strokeStyle=color;c.lineWidth=5;c.beginPath()
         for(const rx of [58,26])c.ellipse(0,-31,rx,58,0,0,7)
         c.moveTo(-58,-31);c.lineTo(58,-31);c.stroke()
       }else if(k===1)txt('>_',0,-42,106,color)
       else{box(-70,-82,140,92,9,color);box(-62,-74,124,76,4,black);box(-5,7,10,18,1,color);box(-38,21,76,7,3,color)}
       txt(['Browser','Terminal','Live view'][k],0,82,39)
     })
   }
   if(u>.91)group(0,214,pop((u-.91)/.42),0,()=>{
     box(-159,-38,318,76,38,orange);txt('Take control',0,0,33,black)
     pointer(224-118*ease((u-1.12)/.42),90-79*ease((u-1.12)/.42),u-1.6)
   })
 }else if(j===13){
   top('Talk to your bots.')
   for(let i=-40;i<=40;i++){
     const h=12+137*(.5+.5*Math.sin(t*15+i*.63))*Math.exp(-Math.abs(i)*.039)
     box(i*15-4,63-h,8,h*2,4,accent)
   }
   bot(1,0,62,228*speed,.09*Math.sin(t*6))
 }else{
   top('Decide when bots ask.')
   card('control',0,52+travel*300,922+26*u,.025*Math.sin(t*3))
   pointer(-180+524*ease((u-.18)/.79),253-146*ease((u-.18)/.79),u-1.03)
 }
 }else if(j===15){
   group(-307,0,1,0,()=>{
     brandedLabel(-145)
     txt('Take it',0,-31,97,ink)
     txt('with you.',0,66,97,'#d9500a')
   })
   const im=screens.phone
   for(let k=0;k<2;k++){
     const progress=ease((u-k*.14)/.38)
     group(143+298*k,(-23+46*k)+570*(1-progress),.94+.045*u,(k?1:-1)*.058,()=>{
       c.shadowColor='#22060060';c.shadowBlur=45;c.shadowOffsetY=29
       box(-139,-303,278,606,46,black)
       c.shadowColor='transparent';c.clip()
       c.drawImage(im,k?486:5,23,424,915,-139,-303,278,606)
     })
   }
 }else if(j<18){
   box(-640,-360,1280,720,0,j===16?orange:black)
   txt(j===16?'Your':'crew.',0,0,210+u*130,j===16?black:paper)
 }else{
 crew.forEach((_,i)=>bot(i,(i-2)*125,-167+Math.cos(i+t*4)*6,(i===2?162:118)*pop((u-i*.066)/.44)))
 txt('Ryzo Bot',0,0,123*enter)
 txt('by Supercharge AI',0,95,32)
 group(0,205,pop((u-.5)/.55),0,()=>{
 box(-221,-47,442,94,47,orange);txt('Join the waitlist ↗',0,0,39,black)
 })
 }
 })
 if(out&&[0,3,7,10,14,17].includes(j)){
 group(-850+1650*out,360,1,-.29,()=>box(-800,-810,1600,1620,0,j%2?black:orange))
 }
 return canvas.toDataURL('image/jpeg',.96).split(',')[1]
}
