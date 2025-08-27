const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const secretKey = process.env.JWT_SECRET;

const createToken = (payload) => {
    return jwt.sign(payload, secretKey, { expiresIn: "7d" });
};

const extractToken = (req) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        const token = authHeader.split(" ")[1];
        return token;
    }
    return null;
}

const verifyToken = (req, res, next) => {
    const token = extractToken(req);

    if (!token) {
        return res.status(401).json({ message: "Token không hợp lệ, vui lòng đăng nhập lại" })
    }

    try {
        const decoded = jwt.verify(token, secretKey); // decode payload
        req.user = decoded;       // lưu thông tin user
        next();                  // chuyển tiếp cho route gọi

    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token đã hết hạn' });
        }

        return res.status(401).json({ message: 'Token không hợp lệ' });
    }
}


module.exports = {
    createToken,
    verifyToken
}
