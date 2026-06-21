const express = require("express");
const router = express.Router();
const {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
} = require("../controllers/profileController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/profile", authMiddleware, getProfileHandler);
router.get(
  "/profile/applications",
  authMiddleware,
  getProfileApplicationsHandler,
);
router.get("/profile/bookmarks", authMiddleware, getProfileBookmarksHandler);

module.exports = router;
