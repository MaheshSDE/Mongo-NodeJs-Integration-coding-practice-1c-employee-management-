const express = require('express')
const router = express.Router()

const {createEmployee} = require('../controllers/employeeController')

router.post('/add-employee', createEmployee)

module.exports = router
