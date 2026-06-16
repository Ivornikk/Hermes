import express from 'express'
import eventController from '../controllers/eventController.js'
const eventRouter = new express()

eventRouter.get('/:id', eventController.getOne)
eventRouter.get('/', eventController.getAll)
eventRouter.post('/', eventController.create)
eventRouter.delete('/', eventController.delete)

export default eventRouter