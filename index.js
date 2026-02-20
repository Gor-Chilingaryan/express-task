import app from './src/app.js'
import 'dotenv/config'
import mongoose from './src/config/dataBase.js'

const port = process.env.PORT

mongoose()

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
