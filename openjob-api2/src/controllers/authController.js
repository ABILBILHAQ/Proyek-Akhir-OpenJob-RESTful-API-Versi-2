const jwt = require("jsonwebtoken");
const { verifyUser } = require("../services/userService");
const {
  addToken,
  verifyToken,
  deleteToken,
} = require("../services/authService");
// dan
expiresIn: "3h"; // ganti dari 15m
const postLoginHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await verifyUser(email, password);

    const accessToken = jwt.sign(
      { userId: user.id },
      process.env.ACCESS_TOKEN_KEY,
      { expiresIn: "15m" },
    );
    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.REFRESH_TOKEN_KEY,
    );

    await addToken(refreshToken); // Token disimpan ke DB di sini

    return res
      .status(200)
      .json({ status: "success", data: { accessToken, refreshToken } });
  } catch (error) {
    next(error);
  }
};

const putRefreshTokenHandler = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    await verifyToken(refreshToken);
    const { userId } = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
    const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_KEY, {
      expiresIn: "15m",
    });
    return res.status(200).json({ status: "success", data: { accessToken } });
  } catch (error) {
    next(error);
  }
};

const deleteAuthenticationHandler = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    await verifyToken(refreshToken);
    await deleteToken(refreshToken);
    return res
      .status(200)
      .json({ status: "success", message: "Refresh token berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postLoginHandler,
  putRefreshTokenHandler,
  deleteAuthenticationHandler,
};
