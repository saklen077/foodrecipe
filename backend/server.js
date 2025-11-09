const express = require('express')
const app = express()
const dotenv = require("dotenv").config()
const connectDB = require('./config/connectionDb.js')
const cors = require("cors")
const PORT = process.env.PORT || 5000
connectDB();

app.use(cors())
app.use(express.json())
app.use("/recipe",require('./routers/recipe.js'))
app.listen(PORT,(err)=>{
    console.log(`app is listening on port ${PORT}`)
})