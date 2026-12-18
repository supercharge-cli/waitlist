import fs from 'node:fs'
const page=fs.readFileSync('.next/server/pages/index.html','utf8').replace('<html>', '<html lang="en">').replace(/<script(?! id="interaction")[^>]*>[\s\S]*?<\/script>|<link[^>]*_next[^>]*>/g,'')
if(!page.includes('function hardware') || page.includes('/_next/')) throw Error('Check standalone export')
fs.mkdirSync('out',{recursive:true})
fs.writeFileSync('out/page.html',page)
