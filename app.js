const express = require('express')
const app = express()
require('dotenv').config()
const port = process.env.port
const session = require('express-session')
app.use(session({
secret:process.env.secret,
resave:false,
saveUninitialized:false,
cookie:{
secure:false,
maxAge:1000*60*60*24
}
}))
app.use(express.json())

//========import routers =======================
const userrouter = require('./routers/userrouter')
const eventrouter = require('./routers/eventrouter')

//==============define how router will work=====
app.use('/user',userrouter)
app.use('/event',eventrouter)

app.listen(port,()=>{console.log(`App is running on http://localhost:${port}`);
})