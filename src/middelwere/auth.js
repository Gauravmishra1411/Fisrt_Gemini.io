const jwt = require("jsonwebtoken");
const userSchema = require("../model/userSchema");
const auth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userSchema.findOne({ _id: decoded.id });
    req.user = user;

    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
module.exports = auth;
