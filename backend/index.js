require('dotenv').config()
const express = require('express')

const cors = require('cors')

const PORT = process.env.PORT || 5000

const test = async (req, res) => {
    return res.json('Test')
}

const app = express()
app.use(cors())
app.use('/', test)

const start = async () => {
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
}

start()