import express from 'express'
import controller from '../controllers/eventTypeController.js'

const eventTypeRouter = new express()

eventTypeRouter.get('/', controller.getAll)
eventTypeRouter.post('/', controller.create)
eventTypeRouter.delete('/', controller.delete)

export default eventTypeRouter