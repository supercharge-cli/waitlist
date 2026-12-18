
const SVG='http://www.w3.org/2000/svg';
function hardware(svg,kind){
 const pc=kind==='pc';const origin=pc?[180,172]:[109,125];const P=(x,y,z)=>pc?[origin[0]+x*.87-z*.61,origin[1]+x*.26+z*.33-y]:[origin[0]+x*.88-z*.65,origin[1]+x*.32+z*.5-y*.93];
 const draw=(points,cls='',close=false)=>{const p=document.createElementNS(SVG,'path');p.setAttribute('d',points.map((v,i)=>(i?'L':'M')+P(...v).map(n=>n.toFixed(2)).join(' ')).join(' ')+(close?'Z':''));if(cls)p.setAttribute('class',cls);svg.append(p)};
 const rect=(x,y,z,w,h,cls)=>draw([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],cls,true);
 const box=(x,y,z,w,h,d,cls='')=>{rect(x,y,z,w,h,cls);rect(x,y,z+d,w,h,'hiddenline');for(const [a,b] of [[0,0],[w,0],[w,h],[0,h]])draw([[x+a,y+b,z],[x+a,y+b,z+d]],cls)};
 const line=(x,y,z,len,cls='fine')=>draw([[x,y,z],[x+len,y,z]],cls);
 if(pc){
   box(-112,40,0,211,133,12,'draw');rect(-106,47,0,198,119,'fine');rect(-101,50,-.2,188,111);
   rect(-98,53,-.3,184,105,'fine');draw([[-98,147,-.4],[86,147,-.4]],'fine');
   for(let i=0;i<3;i++){rect(-92+i*8,151,-.4,3,3,'fine')}
   draw([[-60,54,-.4],[-60,147,-.4]],'fine');for(let i=0;i<8;i++)line(-93,130-i*9,-.5,20+(i%3)*4);
   for(let j=0;j<4;j++){rect(-48+j%2*11,127-j*16,-.5,78-j%2*19,10,j===1?'lcd':'fine');for(let i=0;i<2;i++)line(-45+j%2*11,130-j*16+i*3,-.6,38-j*3)}
   rect(-45,58,-.6,111,10,'fine');rect(58,60,-.6,5,5,'accent');rect(-8,43,-.4,10,2,'accent');
   box(-16,6,19,17,34,13);box(-46,1,-8,80,5,51);box(-92,-8,-104,166,7,65);
   for(let r=0;r<5;r++)for(let k=0;k<(r===4?11:14);k++){const x=-87+k*11,z=-99+r*11,w=r===4&&k===4?20:8;draw([[x,-.8,z],[x+w,-.8,z],[x+w,-.8,z+8],[x,-.8,z+8]],'fine',true)}
   box(91,-7,-99,24,6,43);draw([[103,0,-97],[103,0,-79]],'fine');
   for(let i=0;i<11;i++)draw([[88,48+i*7,12],[96,48+i*7,12]],'fine');
   draw([[-117,35,12],[-117,177,12],[103,177,12]],'hiddenline');
 }else{
   box(-45,-72,0,90,162,10,'draw');rect(-40,-66,-.2,80,150);rect(-37,-61,-.3,74,138,'fine');rect(-12,74,-.4,24,3,'fine');
   draw([[-37,60,-.5],[37,60,-.5]],'fine');rect(-27,39,-.5,49,11,'lcd');rect(-33,23,-.5,54,10,'fine');rect(-24,6,-.5,57,10,'fine');rect(-27,-54,-.5,56,10,'fine');
   for(let i=0;i<3;i++)line(-20,42+i*2,-.6,30-i*3,'fine');
   for(let i=0;i<6;i++)line(-24,-11-i*4,-.5,34-i%3*5,'fine');
   draw([[45,37,7],[45,50,7]],'accent');line(-15,-65,-.4,30,'fine');
 }
 const txt=document.createElementNS(SVG,'text');txt.setAttribute('class','micro-label');txt.setAttribute('x',pc?'213':'107');txt.setAttribute('y',pc?'239':'205');txt.textContent=pc?'01 / CLOUD WORKSTATION':'02 / CHAT CLIENT';svg.append(txt)
}
for(const svg of document.querySelectorAll('.artifact'))hardware(svg,svg.dataset.object);
const sel=s=>document.querySelector(s);
const dialog=sel('#join'),form=sel('#waitlist'),status=form.querySelector('.status'),submit=form.querySelector('[type=submit]');let opener;
document.querySelectorAll('[data-join]').forEach(b=>b.addEventListener('click',()=>{opener=b;dialog.showModal();sel('#email').focus()}));sel('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());form.addEventListener('submit',async e=>{e.preventDefault();if(submit.disabled)return;submit.disabled=true;status.textContent='Saving your request…';try{const r=await fetch('/api/waitlist',{method:'POST',body:new URLSearchParams(new FormData(form))});if(!r.ok)throw Error();form.reset();status.textContent='You’re on the list. Thanks for joining!'}catch{status.textContent='Couldn’t save your request. Please try again.'}finally{submit.disabled=false}});
