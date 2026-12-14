import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const app = express()


const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get("/api/users",(req,res)=>{

    console.log(req);
    

})


app.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
    
})


// http://localhost:5000/api/users