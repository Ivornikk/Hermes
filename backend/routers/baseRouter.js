import express from 'express'
import userRouter from './userRouter.js'

const router = new express()

router.use('/user', userRouter)

export default router