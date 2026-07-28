const express = require('express')
const authController = require("../controllers/auth.controller")
const { authSystemUserMiddleware } = require("../middleware/auth.middleware")


const router = express.Router()



router.post('/register',authController.userregisterController)
router.post('/loginuser',authController.userloginController)
router.post('/register-system', authSystemUserMiddleware, authController.createSystemUserController)
router.post("/logout" , authController.userLogoutController ,)

module.exports = router;
