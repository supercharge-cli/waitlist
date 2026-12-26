import fs from 'node:fs'
const page=fs.readFileSync('.next/server/pages/index.html','utf8').replace('<html>', '<html lang="en">').replace(/<script(?! id="(?:interaction|theme-init)")[^>]*>[\s\S]*?<\/script>|<link[^>]*_next[^>]*>/g,'')
if(!page.includes('onsubmit') || page.includes('/_next/')) throw Error('Check standalone export')
fs.mkdirSync('out',{recursive:true})
fs.writeFileSync('out/page.html',page.replaceAll('/fonts/','fonts/').replaceAll('/screens/','screens/').replace('/ryzo.mp4','ryzo.mp4').replaceAll(/[/]brand[/]([a-z0-9.-]+)/g,(_,file)=>'data:image/'+file.split('.').pop()+';base64,'+fs.readFileSync('public/brand/'+file).toString('base64')))
fs.copyFileSync('public/ryzo.mp4','out/ryzo.mp4')
fs.cpSync('public/screens','out/screens',{recursive:true})
fs.cpSync('public/fonts','out/fonts',{recursive:true})
