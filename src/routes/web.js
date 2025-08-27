const express = require('express')
const { getHomePage, getAboutPage, getShopPage } = require('../controllers/homeController')
const { getAllProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController')
const { signUp, login } = require("../controllers/authController")
const router = express.Router()

//Cấu trúc của route là: router.HttpMethod('/route', handler)
router.get('/', getHomePage)
router.get('/about', getAboutPage)
router.get('/shop', getShopPage)

//Product
router.get('/product', getAllProducts)
router.get('/product/:id', getProduct)
router.post('/product', createProduct)
router.put('/product/:id', updateProduct)
router.delete('/product/:id', deleteProduct)

//Auth
router.post('/auth/signup', signUp)
router.post('/auth/login', login)

module.exports = router;


