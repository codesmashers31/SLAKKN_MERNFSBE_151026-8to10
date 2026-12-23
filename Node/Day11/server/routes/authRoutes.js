import express from 'express'
import { addingDatas, loginDatas, currentUser, logout } from '../controllers/authController.js'

const routes = express.Router()

routes.post('/register', addingDatas)
routes.post('/login', loginDatas)
routes.get('/session', currentUser)
routes.post('/logout', logout)

export default routes
