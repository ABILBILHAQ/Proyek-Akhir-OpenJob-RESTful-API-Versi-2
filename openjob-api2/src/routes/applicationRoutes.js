const express = require("express");
const router = express.Router();
const {
  postApplicationHandler,
  getAllApplicationsHandler,
  getApplicationByIdHandler,
  getApplicationsByUserIdHandler,
  getApplicationsByJobIdHandler,
  updateApplicationStatusHandler,
  deleteApplicationHandler,
} = require("../controllers/applicationController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/applications", authMiddleware, postApplicationHandler);
router.get("/applications", authMiddleware, getAllApplicationsHandler);
router.get(
  "/applications/user/:userId",
  authMiddleware,
  getApplicationsByUserIdHandler,
);
router.get(
  "/applications/job/:jobId",
  authMiddleware,
  getApplicationsByJobIdHandler,
);
router.get("/applications/:id", authMiddleware, getApplicationByIdHandler);
router.put("/applications/:id", authMiddleware, updateApplicationStatusHandler);
router.delete("/applications/:id", authMiddleware, deleteApplicationHandler);

module.exports = router;
