import express from 'express'
import userController from '../controllers/userController.js'
const userRouter = express()

userRouter.post('/register', userController.register)
userRouter.post('/login', userController.login)

export default userRouter