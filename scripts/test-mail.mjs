import { SMTPServer } from 'smtp-server'
import { MongoClient } from 'mongodb'
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {randomUUID} from 'node:crypto'
const env={...process.env,MONGODB_URI:'mongodb://127.0.0.1:27881',MONGODB_DB:'test_'+randomUUID(),EMAIL_SMTP_HOST:'127.0.0.1',EMAIL_SMTP_PORT:'25255',EMAIL_SMTP_TLS:'false',EMAIL_FROM:'test@example.com'}
const messages=[]
let fail=false
const smtp=new SMTPServer({disabledCommands:['STARTTLS','AUTH'],authOptional:true,onData(stream,session,cb){
  let raw=''
  stream.on('data',data=>raw+=data)
  stream.on('end',()=>{if(fail)return cb(Error('offline')); messages.push([session.envelope.rcptTo[0].address,raw]);cb()})
}})
smtp.listen(25255,'127.0.0.1')
const client=new MongoClient(env.MONGODB_URI,{serverSelectionTimeoutMS:3000})
const db=client.db(env.MONGODB_DB),list=db.collection('waitlist')
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','34187'],{env,stdio:'inherit'})
let browser
try{
 await client.connect()
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
 const p=await browser.newPage()
 p.setDefaultTimeout(8000)
 const url='http://127.0.0.1:34187'
 for(let i=0;i<50;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 await p.goto(url)
 await p.locator('nav .cta').click()
 await p.fill('#email','Test@example.com')
 await p.click('.submit')
 await p.waitForSelector('.status:text("Thanks")')
 const post=async (email,website='')=>(await fetch(url+'/api/waitlist',{method:'POST',body:new URLSearchParams({email,website})})).status
 assert.equal(await post('test@example.com'),200)
 assert.equal(await post('no'),400)
 assert.equal(await post('fake@example.com','spam'),200)
 assert.equal(messages.length,1)
 assert.equal(messages[0][0],'test@example.com')
 assert.match(messages[0][1],/Ryzo Bot waitlist/)
 assert.match(messages[0][1],/Content-ID: <ryzo-logo>/i)
 assert.match(messages[0][1],/Content-ID: <ryzo-crew>/i)
 assert.equal(await list.countDocuments(),1)
 assert.equal(await list.countDocuments({status:'sent'}),1)
 fail=true
 assert.equal(await post('retry@example.com'),200)
 assert.equal(await list.countDocuments({status:'pending'}),1)
 fail=false
 await list.updateOne({status:'pending'},{$set:{retryAt:new Date(0)}})
 const retry=spawn(process.execPath,['scripts/retry.mjs'],{env,stdio:'inherit'})
 assert.equal((await once(retry,'exit'))[0],0)
 assert.equal(messages.length,2)
 assert.equal(await list.countDocuments({status:'sent'}),2)
 const simultaneous=await Promise.all([' Crew@Example.com ','crew@example.com','CREW@example.COM','crew@example.com'].map(email=>post(email)))
 assert.deepEqual(simultaneous,[200,200,200,200])
 assert.equal(await list.countDocuments({email:'crew@example.com'}),1)
 assert.equal(messages.filter(([to])=>to==='crew@example.com').length,1)
 assert.equal((await list.findOne({email:'crew@example.com'})).attempts,1)
 assert.equal(await post('crew@example.com'),200)
 assert.equal(messages.length,3)
 console.log('Concurrent signups and repeat confirmation suppression passed')
 console.log('Browser signup, duplicate, invalid, honeypot, SMTP failure and retry passed')
}finally{
 server.kill();smtp.close();await browser?.close()
 await db.dropDatabase();await client.close()
}
