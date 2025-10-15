require('dotenv').config();
const express = require('express')

app = express()

app.get('/',(req,res)=>{
  res.send("server running")
})

app.listen(3000,()=>{
  console.log(`Your secret is ${process.env.SECRET_PASSWORD}`)
  console.log("on port 3000")
})
