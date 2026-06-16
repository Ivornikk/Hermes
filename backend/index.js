import { config } from 'dotenv'
config()
import express from 'express'
import router from './routers/baseRouter.js'

import cors from 'cors'

const PORT = process.env.PORT || 5000

const app = express()
app.use(cors())
app.use('/api', router)

const start = async () => {
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
}

start()