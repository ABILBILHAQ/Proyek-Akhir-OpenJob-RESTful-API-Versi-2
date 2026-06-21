const express = require("express");
const router = express.Router();
const {
  postCategoryHandler,
  getAllCategoriesHandler,
  getCategoryByIdHandler,
  updateCategoryHandler,
  deleteCategoryHandler,
} = require("../controllers/categoryController");
const { validateCategoryPayload } = require("../validator/categories");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/categories", getAllCategoriesHandler);
router.get("/categories/:id", getCategoryByIdHandler);
router.post(
  "/categories",
  authMiddleware,
  validateCategoryPayload,
  postCategoryHandler,
);
router.put(
  "/categories/:id",
  authMiddleware,
  validateCategoryPayload,
  updateCategoryHandler,
);
router.delete("/categories/:id", authMiddleware, deleteCategoryHandler);

module.exports = router;
