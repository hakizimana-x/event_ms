const express = require('express')
const router = express.Router()
const eventcontroller = require('../controllers/eventcontroller')
const checklogin = require('../middlewares/checklogin')

router.post('/add',checklogin.isloggedin,eventcontroller.addevent)
router.get('/available',checklogin.isloggedin,eventcontroller.getevent)
router.get('/available/:u_id',checklogin.isloggedin,eventcontroller.getsingleevent)
router.put('/update/:u_id',checklogin.isloggedin,eventcontroller.updateevent)
router.delete('/delete/:u_id',checklogin.isloggedin,eventcontroller.delevent)

module.exports = router