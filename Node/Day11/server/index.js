import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import { randomBytes } from 'node:crypto'
import authRoutes from './routes/authRoutes.js'
import connectDB from './config/db.js'

const db = await connectDB()
const app = express()

app.use(cors())
app.use(express.json())
app.use(session({
    name: 'alpine.sid',
    secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
    store: MongoStore.create({ client: db.getClient(), dbName: db.name }),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    }
}))
app.use('/api/auth', authRoutes)

const PORT = process.env.PORT || 5000


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
