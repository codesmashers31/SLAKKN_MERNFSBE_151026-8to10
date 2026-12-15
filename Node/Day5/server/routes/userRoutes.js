import express from 'express'
import { resgiterProcess,getDatas } from '../controllers/userController.js'

// http://localhost:5000/api/users/register
// http://localhost:5000/api/users/getdata

// {
//   "name":"React",
//   "age":2,
//   "email":"react@gmail.com",
//   "mobile":456456456
// }

// response - {msg:"Successfully added in the array",myarr:arr}

const routes = express.Router()

routes.post("/register",resgiterProcess)
routes.get("/getdata",getDatas)
export default routes