import mongoose from "mongoose"


export const connectDb = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`DB run in : ${conn.connection.host}`)
    } catch (error) {
        console.log(`server error :${error.message}`)
        process.exit(1)
    }
}



