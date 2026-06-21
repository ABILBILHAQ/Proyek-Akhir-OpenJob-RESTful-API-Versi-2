const {
  addJob,
  getAllJobs,
  getJobById,
  getJobsByCompanyId,
  getJobsByCategoryId,
  updateJob,
  deleteJob,
} = require("../services/jobService");

const postJobHandler = async (req, res, next) => {
  try {
    const user_id = req.user?.id || req.user?.userId;
    const id = await addJob({ ...req.body, user_id });
    return res.status(201).json({ status: "success", data: { id } });
  } catch (error) {
    next(error);
  }
};

const getAllJobsHandler = async (req, res, next) => {
  try {
    const jobs = await getAllJobs(req.query);
    return res.status(200).json({ status: "success", data: { jobs } });
  } catch (error) {
    next(error);
  }
};

const getJobByIdHandler = async (req, res, next) => {
  try {
    const job = await getJobById(req.params.id);
    if (!job) {
      const error = new Error("Job tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res.status(200).json({ status: "success", data: { ...job } });
  } catch (error) {
    next(error);
  }
};

const getJobsByCompanyIdHandler = async (req, res, next) => {
  try {
    const jobs = await getJobsByCompanyId(req.params.companyId);
    return res.status(200).json({ status: "success", data: { jobs } });
  } catch (error) {
    next(error);
  }
};

const getJobsByCategoryIdHandler = async (req, res, next) => {
  try {
    const jobs = await getJobsByCategoryId(req.params.categoryId);
    return res.status(200).json({ status: "success", data: { jobs } });
  } catch (error) {
    next(error);
  }
};

const updateJobHandler = async (req, res, next) => {
  try {
    const updated = await updateJob(req.params.id, req.body);
    if (!updated) {
      const error = new Error("Job tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Job berhasil diupdate" });
  } catch (error) {
    next(error);
  }
};

const deleteJobHandler = async (req, res, next) => {
  try {
    const deleted = await deleteJob(req.params.id);
    if (!deleted) {
      const error = new Error("Job tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Job berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postJobHandler,
  getAllJobsHandler,
  getJobByIdHandler,
  getJobsByCompanyIdHandler,
  getJobsByCategoryIdHandler,
  updateJobHandler,
  deleteJobHandler,
};
