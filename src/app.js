import express from 'express'
import 'dotenv/config'
import ordersRouter from './routes/orders.route.js'


const app = express()

app.use(express.json())
app.use(ordersRouter)

app.get('/', (req, res) => {
  res.send('Hello World')
})

export default app
