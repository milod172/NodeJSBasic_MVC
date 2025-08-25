const express = require('express')
const { getHomePage, getAboutPage, getShopPage } = require('../controllers/homeController')
const router = express.Router()

//Cấu trúc của route là: router.HttpMethod('/route', handler)
router.get('/', getHomePage)
router.get('/about', getAboutPage)
router.get('/shop', getShopPage)

module.exports = router;


