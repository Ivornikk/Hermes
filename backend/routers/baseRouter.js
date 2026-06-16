import express from 'express'
import userRouter from './userRouter.js'
import eventRouter from './eventRouter.js'
import eventTypeRouter from './eventTypeRouter.js'

const router = new express()

router.use('/user', userRouter)
router.use('/event', eventRouter)
router.use('/eventType', eventTypeRouter)

export default router