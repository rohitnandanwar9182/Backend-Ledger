const express = require("express")
const cookieParser = require("cookie-parser")




const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);




const app = express();


app.use(express.json())
app.use(cookieParser())


//routes required
const authRouter = require('../src/routes/auth.routes')
const accountRouter = require("./routes/account.routes")
const transactionRoutes = require("./routes/transaction.routes") 


app.get("/" , (req , res)=>{
    res.send("Ledger service is up and running!")
})

//use routes
app.use('/api/auth',authRouter);
app.use('/api/accounts',accountRouter)
app.use("/api/transactions" , transactionRoutes)


module.exports = app;   