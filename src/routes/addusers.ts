import {Router} from "express"
import {userDataAdd} from '../controllers/addusers.js'
import {validateUserData} from '../middleware/userDataValidation.js'

export const router = Router()

router.post('/add', validateUserData, userDataAdd)