const express = require("express");
const router = express.Router();

// Import controller yang sudah kita buat tadi
const {
  postLoginHandler,
  putRefreshTokenHandler,
  deleteAuthenticationHandler,
} = require("../controllers/authController");

// Definisikan route-nya
router.post("/authentications", postLoginHandler);
router.put("/authentications", putRefreshTokenHandler);
router.delete("/authentications", deleteAuthenticationHandler);

module.exports = router;
