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
function panel(w,h){
 c.shadowColor='#10062150';c.shadowBlur=75;c.shadowOffsetY=40
 box(-w/2,-h/2,w,h,40,black);c.shadowColor='transparent'
}
function frame(t){
 const cuts=[0,2,4,6,9,12,15,18,21,23,23.5,24,25,28]
 let j=cuts.findLastIndex(x=>t>=x),u=t-cuts[j],d=cuts[j+1]-t
 const dark=[0,2,4,6,8,10,12].includes(j),ink=dark?paper:black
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
 const enter=ease(u/.48),out=1-ease(d/.27)
 group(640,360,1+out*.14,0,()=>{
 if(j===0){
 let s=1+3*(1-ease(u/1.2))-.7*out
 for(let k=0;k<4;k++){
 let a=k*1.57+.5+.46*t
 bot([0,1,3,4][k],Math.cos(a)*468,Math.sin(a)*263,145*pop((u-.55-k*.105)/.6),.23*Math.sin(a))
 }
 bot(2,0,20*Math.sin(t*4),390*s,-.18*Math.cos(t*3))
 }else if(j===1){
 bot(2,0,-132,154*pop(u/.56),.1*Math.cos(t*6))
 group(0,38,enter,0,()=>txt('Ryzo Bot',0,0,164,ink))
 group(0,160,ease((u-.32)/.4),0,()=>txt('by Supercharge AI',0,0,37,ink))
 }else if(j<=8){
 const names=['create','new','apps','handoff','control','templates','providers']
 const titles=[['Build your','own crew.'],['Give each bot','a role.'],['Connect','your apps.'],['Let your bots','collaborate.'],['You set','the rules.'],['Start with','a template.'],['Pick your','model.']]
 const index=j-2
 const wide=j===5||j===6
 const side=[3,4,8].includes(j)?-1:1
 const center=wide?0:side*305
 const line=wide?-224:-44
 const tint=['#ff8236','#4ba9ff','#ff7927','#ff822c','#ffab52','#d96414','#fea535'][index]
 const [first,last]=titles[index]
 const tx=wide?0:-side*335
 group(tx,line,1,0,()=>{
   const size=wide?76:78
   if(wide){
     txt(first+' '+last,0,80*(1-enter),size,ink)
   }else{
     txt(first,0,-25+80*(1-enter),size,ink)
     txt(last,0,56+80*(1-ease((u-.12)/.43)),size,dark?tint:'#d4520b')
     const y=137,base=-115
     for(let m=0;m<7;m++)box(base+m*34,y,26,5,3,m<=index?tint:'#88888840')
   }
 })
 function card(name,x,y,w,angle=0,amount=1){
   const img=screens[name],h=w*img.height/img.width
   group(x,y,amount,angle,()=>{
     c.shadowColor='#17090360';c.shadowBlur=70;c.shadowOffsetY=38
     box(-w/2,-h/2,w,h,23,black)
     c.shadowColor='transparent';c.clip()
     c.drawImage(img,-w/2,-h/2,w,h)
   })
 }
 const rot=.13*(1-enter)+.025*Math.sin(t*2)-out*.14
 const scale=.78+.22*enter+.028*u
 const y=320*(1-enter)+Math.sin(t*3)*5
 let shot=names[index]
 if(j===3)shot=['new','color0','color1','color2','blue'][Math.min(4,Math.floor(u*2))]
 if(j===8&&u>1)shot='router'
 if(j===5){
   group(0,y+58,scale,rot,()=>{
     card(shot,0,0,744)
     for(let k=0;k<4;k++){
       const reveal=ease((u-.42-.39*k)/.28)
       box(-372+744*reveal,-169+k*82,744*(1-reveal),86,0,'#0a0a0a')
     }
   })
   for(let k=0;k<2;k++)bot([0,1][k],(k?1:-1)*482,34+50*Math.sin(t*4+k),164*pop((u-.3-k*.28)/.6),.12*Math.sin(t*3))
 }else if(j===6){
   group(0,y+48,scale,rot,()=>{
     card(shot,0,0,860)
     pointer(-305+638*ease((u-.55)/1.12),200-168*ease((u-.55)/1.12),u-1.72)
   })
 }else{
   group(center,y,scale,rot,()=>{
     const w=[418,536,609,0,0,594,485][index]
     card(shot,0,0,w)
     if(j===2)pointer(200-266*ease((u-.47)/.86),213-400*ease((u-.47)/.86),u-1.4)
     if(j===3){
       let x=-208
       for(const [i,step] of [86,82,81,161].entries())x+=step*ease((u-.28-i*.5)/.25)
       pointer(x,79,[.5,1,1.5,2].reduce((a,b)=>Math.min(a,Math.abs(u-b)),1))
     }
     if(j===8)pointer(245-224*ease((u-.35)/.69),122-155*ease((u-.35)/.69),u-1.04)
   })
   if(j===4||j===7){
     const zoom=ease((u-1.05)/.58)
     const img=screens[shot]
     group(center-side*78,y+96,zoom,.035*Math.sin(t*3),()=>{
       c.shadowColor='#0009';c.shadowBlur=42
       box(-278,-103,556,206,24,black);c.shadowColor='transparent';c.clip()
       if(j===4)c.drawImage(img,30,225,356,132,-278,-103,556,206)
       else c.drawImage(img,393,74,336,125,-278,-103,556,206)
     })
   }
 }
 }else if(j<12){
 if(j===9)box(-640,-360,1280,720,0,orange)
 group(0,0,.67+.33*ease(u/.24),0,()=>txt(['Your bots.','Your rules.','Your crew.'][j-9],0,0,176,ink))
 }else{
 crew.forEach((_,i)=>bot(i,(i-2)*125,-167+Math.cos(i+t*4)*6,(i===2?162:118)*pop((u-i*.066)/.44)))
 txt('Ryzo Bot',0,0,123*enter)
 txt('by Supercharge AI',0,95,32)
 group(0,205,pop((u-.5)/.55),0,()=>{
 box(-221,-47,442,94,47,orange);txt('Join the waitlist ↗',0,0,39,black)
 })
 }
 })
 if(out&&j<12&&j!==9&&j!==10){
 group(-850+1650*out,360,1,-.29,()=>box(-800,-810,1600,1620,0,j%2?black:orange))
 }
 return canvas.toDataURL('image/jpeg',.96).split(',')[1]
}
