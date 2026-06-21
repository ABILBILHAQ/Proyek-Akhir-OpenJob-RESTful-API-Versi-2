const express = require("express");
const router = express.Router();
const {
  postBookmarkHandler,
  getAllBookmarksHandler,
  getBookmarkByIdHandler,
  deleteBookmarkHandler,
} = require("../controllers/bookmarkController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/jobs/:jobId/bookmark", authMiddleware, postBookmarkHandler);
router.get("/jobs/:jobId/bookmark/:id", authMiddleware, getBookmarkByIdHandler);
router.delete("/jobs/:jobId/bookmark", authMiddleware, deleteBookmarkHandler);
router.get("/bookmarks", authMiddleware, getAllBookmarksHandler);

module.exports = router;
