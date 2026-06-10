const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const employeeRoutes = require('./routes/employeeRoutes')
const app = express()

dotenv.config()

app.use(express.json())
app.use('/employees/', employeeRoutes)

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('DB was Connected Succesfully...!')
  })
  .catch(err => {
    console.log(`Error: ${err}`)
  })

app.listen(3000, () => {
  console.log('Server is started at port : 3000')
})

module.exports = app
