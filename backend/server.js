const express = require("express")
const cors = require('cors')
const app = express()
const dotenv = require("dotenv").config()
const connectDb = require("./config/connectionDb")


const PORT = process.env.PORT || 3000
connectDb()
app.use(cors())
app.use(express.json()) 
app.use(express.static("public"))

app.use("/",require("./routes/User"))
app.use("/recipe",require("./routes/recipe"))


app.listen(PORT, (err)=>{
    if(err)
        console.log(err)
    else
        console.log("Backend is on:",PORT); 
})


