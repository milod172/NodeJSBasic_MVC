const bcrypt = require('bcrypt');

const hashPassword = async (password) => (
    await bcrypt.hash(password, 10)  //10 is saltrounds
);

const comparePassword = async (password, hashedPassword) => (
    await bcrypt.compare(password, hashedPassword)
);


//Nếu username được điền vào với format là sđt thì thêm +84 vào đầu sđt
const formatPhoneFromUserName = async (userName) => {
    const phoneRegex = /^(0\d{9}|\+84\d{9})$/;

    if (!phoneRegex.test(userName)) {
        return null;
    }

    return "+84" + userName.slice(1);
}

module.exports = { hashPassword, comparePassword, formatPhoneFromUserName }