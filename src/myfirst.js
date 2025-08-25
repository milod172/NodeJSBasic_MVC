const express = require('express')  //commonJS
const path = require("path");       //config đường dẫn
require('dotenv').config()          //config .env
//import express from 'express'     //ES modules

const app = express() //Tạo app express
const port = process.env.PORT

console.log(process.env.PORT)
//config template engine
app.set('views', path.join(__dirname, "views"))
app.set('view engine', 'ejs')  //Định nghĩa template engine mà ta sử dụng

//config static file
app.use(express.static(path.join(__dirname, 'public')))


//Khai báo route
app.get('/', (req, res) => {
  res.render('sample.ejs')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
