import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'


dotenv.config()

connectDB()

const dbapp = express()


dbapp.use(cors())
dbapp.use(express.json())

const PORT = process.env.PORT || 3000


dbapp.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
    
})