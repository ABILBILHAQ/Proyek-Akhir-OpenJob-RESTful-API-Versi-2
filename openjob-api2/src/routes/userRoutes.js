const express = require("express");
const router = express.Router();
const {
  postUserHandler,
  getUserByIdHandler,
} = require("../controllers/userController");
const { validateUserPayload } = require("../validator/users");

router.post("/", validateUserPayload, postUserHandler);
router.get("/:id", getUserByIdHandler);

module.exports = router;
