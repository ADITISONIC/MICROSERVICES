import {Router} from 'express'
import {validateBody} from 'shared'
import {registerSchema,loginSchema} from '../schemas/auth.schemas'
import * as authController from '../contollers/auth.controller'

const router = Router()

router.post('/register',validateBody(registerSchema),authController.register)
router.post('/login',validateBody(loginSchema),authController.login)
router.get('/me',authController.getme)

export default router