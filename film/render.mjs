import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import fs from 'node:fs'
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
const p=await browser.newPage()
await p.goto('file://'+process.cwd()+'/out/page.html')
await p.addScriptTag({path:'film/draw.js'})
await p.evaluate(async()=>{await document.fonts.load('800 120px DM');await Promise.all([...document.querySelectorAll('.lineup img')].map(x=>x.decode()))})
for(const file of fs.readdirSync('public/screens')){
 const url='data:image/jpeg;base64,'+fs.readFileSync('public/screens/'+file).toString('base64')
 await p.evaluate(async ([name,url])=>{
   const img=new Image()
   img.src=url
   await img.decode()
   screens[name]=img
 },[file.split('.')[0],url])
}
const encoder=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-','-i','film/music.wav','-vcodec','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart','film/Ryzo-Fast.mp4'],{stdio:['pipe','inherit','inherit']})
for(let i=0;i<840;i++){
 const jpg=Buffer.from(await p.evaluate(i=>frame(i/30),i),'base64')
 if(!encoder.stdin.write(jpg))await once(encoder.stdin,'drain')
 if(i%90===0)console.log(i)
}
encoder.stdin.end()
const [code]=await once(encoder,'exit')
await browser.close()
if(code)throw Error('encode failed')
