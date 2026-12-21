import express from 'express'
import { addingDatas,gettingDatas,getByIdDatas,updateDatas,deletedatas } from '../controllers/crudControllers.js'


const routes = express.Router()

// http://localhost:5000/api/crud/register
// http://localhost:5000/api/crud/getdatas
// http://localhost:5000/api/crud/getdatasone
// http://localhost:5000/api/crud/updatedatas
// http://localhost:5000/api/crud/deletedata

routes.post("/register",addingDatas)

routes.get("/getdatas",gettingDatas)

routes.get("/getdatasone/:userid",getByIdDatas)

routes.put("/updatedatas/:userid",updateDatas)
routes.delete("/deletedata/:userid",deletedatas)

export default routes