const express = require("express");
const router = express.Router();
const {
  postLoginHandler,
  putRefreshTokenHandler,
  deleteAuthenticationHandler,
} = require("../controllers/authController");
const {
  validateLoginPayload,
  validateRefreshToken,
} = require("../validator/authentications");
const authMiddleware = require("../middlewares/authMiddleware"); // ✅ tambah import ini

router.post("/authentications", validateLoginPayload, postLoginHandler);
router.put("/authentications", validateRefreshToken, putRefreshTokenHandler);
router.delete(
  "/authentications",
  authMiddleware, // ✅ tambah middleware ini
  validateRefreshToken,
  deleteAuthenticationHandler,
);

module.exports = router;
