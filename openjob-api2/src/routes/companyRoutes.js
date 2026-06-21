const express = require("express");
const router = express.Router();
const {
  postCompanyHandler,
  getAllCompaniesHandler,
  getCompanyByIdHandler,
  updateCompanyHandler,
  deleteCompanyHandler,
} = require("../controllers/companyController");
const { validateCompanyPayload } = require("../validator/companies");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/companies", getAllCompaniesHandler);
router.get("/companies/:id", getCompanyByIdHandler);
router.post(
  "/companies",
  authMiddleware,
  validateCompanyPayload,
  postCompanyHandler,
);
router.put("/companies/:id", authMiddleware, updateCompanyHandler);
router.delete("/companies/:id", authMiddleware, deleteCompanyHandler);

module.exports = router;
