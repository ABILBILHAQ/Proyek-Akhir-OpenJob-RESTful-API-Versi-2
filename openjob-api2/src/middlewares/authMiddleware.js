const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res
      .status(401)
      .json({ status: "failed", message: "Token tidak ditemukan" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const user = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
    req.user = user;
    next();
  } catch (e) {
    return res
      .status(401)
      .json({ status: "failed", message: "Token tidak valid" });
  }
};

module.exports = authMiddleware;
