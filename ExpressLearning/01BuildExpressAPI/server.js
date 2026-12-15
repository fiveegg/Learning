import express from 'express'
import { startups } from './data/data.js'
import { apiRouter } from './routes/apiRputes.js'

const PORT = 8000

const celebrity = {
  type: "action hero",
  name: "JSON Statham"
}

const app = express()

app.use('/api', apiRouter)

app.listen(PORT, () => console.log(`server connected on port ${PORT}`))
