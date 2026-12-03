import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDb } from "./config/db.js"
import { studentRoutes } from "./routes/student.Routes.js"

dotenv.config()

const app = express()

connectDb()

app.use(express.json())

app.use(cors())


app.use("/api/crud",studentRoutes)


const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`)
    
})

//! API Base url = http://localhost:5000/api/crud 