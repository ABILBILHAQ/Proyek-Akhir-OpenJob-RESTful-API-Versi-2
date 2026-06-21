const {
  addCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} = require("../services/companyService");

const postCompanyHandler = async (req, res, next) => {
  try {
    const id = await addCompany(req.body);
    return res.status(201).json({ status: "success", data: { id } });
  } catch (error) {
    next(error);
  }
};

const getAllCompaniesHandler = async (req, res, next) => {
  try {
    const companies = await getAllCompanies();
    return res.status(200).json({ status: "success", data: { companies } });
  } catch (error) {
    next(error);
  }
};

const getCompanyByIdHandler = async (req, res, next) => {
  try {
    const { data: company, fromCache } = await getCompanyById(req.params.id);
    if (!company) {
      const error = new Error("Company tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    res.set("X-Data-Source", fromCache ? "cache" : "database");
    return res.status(200).json({ status: "success", data: { ...company } });
  } catch (error) {
    next(error);
  }
};

const updateCompanyHandler = async (req, res, next) => {
  try {
    const updated = await updateCompany(req.params.id, req.body);
    if (!updated) {
      const error = new Error("Company tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Company berhasil diupdate" });
  } catch (error) {
    next(error);
  }
};

const deleteCompanyHandler = async (req, res, next) => {
  try {
    const deleted = await deleteCompany(req.params.id);
    if (!deleted) {
      const error = new Error("Company tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Company berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postCompanyHandler,
  getAllCompaniesHandler,
  getCompanyByIdHandler,
  updateCompanyHandler,
  deleteCompanyHandler,
};
