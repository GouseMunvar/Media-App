import mongoose from 'mongoose'

const MONGODB_URI=process.env.MONGODB_URI

if(!MONGODB_URI){
    throw new Error('Please define the MONGODB_URI environment variable')
}

let cached = global.mongoose

if(!cached){
    cached = global.mongoose = {conn:null, promise:null}
}

export default async function dbConnect(){
    if(cached.conn){
        return cached.conn
    }

    if(!cached.promise){
        mongoose.connect(MONGODB_URI).then((mongoose)=>{
            cached.conn=mongoose.connection
        })
    }

    try{
      cached.promise=  await cached.promise
    }
    catch(e){
        console.error('Failed to connect to MongoDB', e)
    }

    return cached.conn
}