const express = require('express')
const router = express.Router()
const usercontroller = require('../controllers/usercontroller')

router.post('/signup',usercontroller.signup)
router.put('/update/:id',usercontroller.update)
router.get('/all',usercontroller.getuser)
router.get('/all/:id',usercontroller.get1user)
router.delete('/delete/:id',usercontroller.deluser)
router.post('/login',usercontroller.login)

module.exports = router