import {Router} from "express"
import {userDataAdd} from '../controllers/addusers.js'

export const router = Router()

router.post('/add',userDataAdd)