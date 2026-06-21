const express = require("express");
const router = express.Router();
const {
  postJobHandler,
  getAllJobsHandler,
  getJobByIdHandler,
  getJobsByCompanyIdHandler,
  getJobsByCategoryIdHandler,
  updateJobHandler,
  deleteJobHandler,
} = require("../controllers/jobController");
const { validateJobPayload } = require("../validator/jobs");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/jobs", getAllJobsHandler);
router.get("/jobs/company/:companyId", getJobsByCompanyIdHandler);
router.get("/jobs/category/:categoryId", getJobsByCategoryIdHandler);
router.get("/jobs/:id", getJobByIdHandler);
router.post("/jobs", authMiddleware, validateJobPayload, postJobHandler);
router.put("/jobs/:id", authMiddleware, updateJobHandler);
router.delete("/jobs/:id", authMiddleware, deleteJobHandler);

module.exports = router;
