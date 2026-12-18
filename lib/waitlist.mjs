import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {confirmation} from './confirmation.mjs'
import { MongoClient } from 'mongodb'
import nodemailer from 'nodemailer'
import { createHash } from 'node:crypto'

let connection
export async function database(){
  const uri=process.env.MONGODB_URI || process.env.MONGO_URI
  if(!uri) throw Error('Missing MongoDB configuration')
  if(!connection){
    const client=new MongoClient(uri,{maxPoolSize:5,serverSelectionTimeoutMS:4000})
    connection=client.connect().then(async()=>{
      const db=client.db(process.env.MONGODB_DB || 'vectrabot_waitlist')
      await db.collection('waitlist_limits').createIndex({expiresAt:1},{expireAfterSeconds:0})
      return db
    }).catch(async err=>{connection=null; await client.close(); throw err})
  }
  return connection
}

export async function allow(db,ip){
  const bucket=Math.floor(Date.now()/600000)
  const _id=createHash('sha256').update(bucket+':'+ip).digest('hex')
  const row=await db.collection('waitlist_limits').findOneAndUpdate({_id},
    {$inc:{count:1},$setOnInsert:{expiresAt:new Date(Date.now()+1200000)}},
    {upsert:true,returnDocument:'after'})
  return row.count<=10
}

export async function signup(db,email){
  const list=db.collection('waitlist')
  const _id=createHash('sha256').update(email).digest('hex')
  await list.updateOne({_id},{$setOnInsert:{email,createdAt:new Date(),attempts:0,
    status:'pending',retryAt:new Date()}},{upsert:true})
  await deliver(db,_id)
}

export async function deliver(db,_id){
  const list=db.collection('waitlist')
  // A single worker owns each attempt. A crashed worker's lease expires.
  const row=await list.findOneAndUpdate({_id,status:'pending',retryAt:{$lte:new Date()}},
    {$inc:{attempts:1},$set:{retryAt:new Date(Date.now()+300000)}},{returnDocument:'after'})
  if(!row)return
  const env=process.env
  const port=Number(env.EMAIL_SMTP_PORT||465)
  const local=['localhost','127.0.0.1'].includes(env.EMAIL_SMTP_HOST)
  const secure=env.EMAIL_SMTP_TLS ? env.EMAIL_SMTP_TLS==='true' : port===465
  try{
    if(!env.EMAIL_SMTP_HOST||!env.EMAIL_FROM||(!local&&(!env.EMAIL_USERNAME||!env.EMAIL_PASSWORD)))throw Error('Missing mail settings')
    const transport=nodemailer.createTransport({
      host:env.EMAIL_SMTP_HOST,port,secure,requireTLS:!local&&!secure,
      auth:local?undefined:{user:env.EMAIL_USERNAME,pass:env.EMAIL_PASSWORD},
      connectionTimeout:4000,greetingTimeout:4000,socketTimeout:7000
    })
    await transport.sendMail({
      from:{name:'Vektail',address:env.EMAIL_FROM},html:confirmation,to:row.email,messageId:'<waitlist-'+_id+'@'+env.EMAIL_FROM.split('@').pop()+'>',
      attachments:[{filename:'vektail.png',content:readFileSync(join(process.cwd(),'public/brand/email.png')),cid:'vektail-logo'}],
      subject:'You’re on the Vektail waitlist',
      text:'Thanks for joining the Vektail waitlist!\n\nWe’ll email you here when early access is ready. You don’t need to do anything else.\n\nIf you didn’t request this, you can ignore this email.\n\nThe Vektail team'
    })
  }catch{
    console.warn('Waitlist confirmation pending. Check SMTP settings or delivery.')
    return
  }
  await list.updateOne({_id},{$set:{status:'sent',sentAt:new Date()},$unset:{retryAt:1}})
}
