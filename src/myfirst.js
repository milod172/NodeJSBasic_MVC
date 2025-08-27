require('dotenv').config()          //config .env
const express = require('express')  //commonJS
const configViewEngine = require('./config/viewEngine');
const webRoutes = require('./routes/web')
//import express from 'express'     //ES modules

const app = express() //Tạo app express
const port = process.env.PORT
app.use(express.json())
app.use(express.urlencoded())

// Sử dụng file config view engine template
configViewEngine(app);

//Khai báo route
app.use('/', webRoutes)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
