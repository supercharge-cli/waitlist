import fs from 'node:fs'
const page=fs.readFileSync('out/index.html','utf8').replace('<html>', '<html lang="en">').replace(/<script(?! id="interaction")[^>]*>[\s\S]*?<\/script>|<link[^>]*_next[^>]*>/g,'')
if(!page.includes('function hardware') || page.includes('/_next/')) throw Error('Check standalone export')
fs.writeFileSync('out/page.html',page)
