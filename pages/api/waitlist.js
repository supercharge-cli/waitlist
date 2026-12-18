import isEmail from 'validator/lib/isEmail.js'
import {database,allow,signup} from '../../lib/waitlist.mjs'

export const config={api:{bodyParser:{sizeLimit:'4kb'}}}
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store')
  if(req.method!=='POST'){
    res.setHeader('Allow','POST')
    return res.status(405).end()
  }
  if(req.body?.website)return res.status(200).json({ok:true})
  const email=typeof req.body?.email==='string'?req.body.email.trim().toLowerCase():''
  if(email.length>254||!isEmail(email,{allow_utf8_local_part:false}))return res.status(400).end()
  try{
    const db=await database()
    const ip=process.env.VERCEL==='1'?req.headers['x-real-ip']||req.socket.remoteAddress:req.socket.remoteAddress
    if(!await allow(db,ip))return res.status(429).end()
    await signup(db,email)
    return res.status(200).json({ok:true})
  }catch{
    console.error('Waitlist database operation failed')
    return res.status(503).end()
  }
}
