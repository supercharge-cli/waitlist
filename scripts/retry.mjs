import {database,deliver} from '../lib/waitlist.mjs'
const db=await database()
try{
  const pending=db.collection('waitlist').find({status:'pending',retryAt:{$lte:new Date()},attempts:{$lt:6}}).limit(50)
  for await(const row of pending)await deliver(db,row._id)
}finally{await db.client.close()}
