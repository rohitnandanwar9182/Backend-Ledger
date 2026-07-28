const express = require('express')
const authmiddleware = require ("../middleware/auth.middleware") 
const accountController = require("../controllers/account.controller")

const router = express.Router();



//post api/account/  these creates a new account 
//protected valid token 
router.post("/",authmiddleware.authMiddleware,accountController.createAccountController)


//api/accounts/ get all accounts 
//get all acc of logged in users //
//protected -route //
router.get("/" ,authmiddleware.authMiddleware , accountController.getUserAccountsController)

//get api/accounts/balance/:accountId

router.get("/balance/:accountId",authmiddleware.authMiddleware,accountController.getAccountBalanceController)


module.exports = router ;