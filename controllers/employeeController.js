const Employee = require('../models/Employee')

const createEmployee = async (req, res) => {
  try {
    const {name, email, department, salary, experience} = req.body

    // Validate required fields
    if (
      !name ||
      !email ||
      !department ||
      salary === undefined ||
      experience === undefined
    ) {
      return res.status(400).json({
        message: 'Missing required fields',
      })
    }

    // Salary validation
    if (salary < 20000) {
      return res.status(400).json({
        message: 'Salary must be at least 20000',
      })
    }

    // Department validation
    const validDepartments = ['IT', 'HR', 'Finance', 'Marketing']

    if (!validDepartments.includes(department)) {
      return res.status(400).json({
        message: 'Invalid department',
      })
    }

    // Position assignment based on experience
    let position

    if (experience < 2) {
      position = 'Junior'
    } else if (experience >= 2 && experience <= 5) {
      position = 'Mid-level'
    } else {
      position = 'Senior'
    }

    const employee = new Employee({
      name,
      email,
      department,
      salary,
      experience,
      position,
    })

    const savedEmployee = await employee.save()

    return res.status(201).json(savedEmployee)
  } catch (err) {
    return res.status(400).json({
      message: err.message,
    })
  }
}

module.exports = {createEmployee}
