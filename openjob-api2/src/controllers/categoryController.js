const {
  addCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../services/categoryService");

const postCategoryHandler = async (req, res, next) => {
  try {
    const id = await addCategory(req.body);
    return res.status(201).json({ status: "success", data: { id } });
  } catch (error) {
    next(error);
  }
};

const getAllCategoriesHandler = async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    return res.status(200).json({ status: "success", data: { categories } });
  } catch (error) {
    next(error);
  }
};

const getCategoryByIdHandler = async (req, res, next) => {
  try {
    const category = await getCategoryById(req.params.id);
    if (!category) {
      const error = new Error("Category tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res.status(200).json({
      status: "success",
      data: {
        id: category.id,
        name: category.name,
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateCategoryHandler = async (req, res, next) => {
  try {
    const updated = await updateCategory(req.params.id, req.body);
    if (!updated) {
      const error = new Error("Category tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Category berhasil diupdate" });
  } catch (error) {
    next(error);
  }
};

const deleteCategoryHandler = async (req, res, next) => {
  try {
    const deleted = await deleteCategory(req.params.id);
    if (!deleted) {
      const error = new Error("Category tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Category berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postCategoryHandler,
  getAllCategoriesHandler,
  getCategoryByIdHandler,
  updateCategoryHandler,
  deleteCategoryHandler,
};
