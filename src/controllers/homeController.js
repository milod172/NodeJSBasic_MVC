const getHomePage = (req, res) => {
    //process data
    //call models
    res.send('Trang chủ')
}

const getAboutPage = (req, res) => {
    res.send('Về chúng tôi')
}

const getShopPage = (req, res) => {
    res.send('Danh sách các sản phẩm')
}

module.exports = {
    getHomePage,
    getAboutPage,
    getShopPage
}