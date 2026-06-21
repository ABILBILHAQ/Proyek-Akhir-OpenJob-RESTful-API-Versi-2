const {
  addApplication,
  getAllApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  updateApplicationStatus,
  deleteApplication,
} = require("../services/applicationService");
const { publishToQueue } = require("../config/rabbitmq");

const postApplicationHandler = async (req, res, next) => {
  try {
    const user_id = req.user?.id || req.user?.userId || req.body.user_id;
    const { job_id, status } = req.body;
    const id = await addApplication({ user_id, job_id, status });
    await publishToQueue({ application_id: id });
    return res.status(201).json({
      status: "success",
      data: { id, user_id, job_id, status: status || "pending" },
    });
  } catch (error) {
    next(error);
  }
};

const getAllApplicationsHandler = async (req, res, next) => {
  try {
    const applications = await getAllApplications();
    return res.status(200).json({ status: "success", data: { applications } });
  } catch (error) {
    next(error);
  }
};

const getApplicationByIdHandler = async (req, res, next) => {
  try {
    const { data: application, fromCache } = await getApplicationById(
      req.params.id,
    );
    if (!application) {
      const error = new Error("Application tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    res.set("X-Data-Source", fromCache ? "cache" : "database");
    return res.status(200).json({
      status: "success",
      data: {
        id: application.id,
        user_id: application.user_id,
        job_id: application.job_id,
        status: application.status,
        applied_at: application.applied_at,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getApplicationsByUserIdHandler = async (req, res, next) => {
  try {
    const { data: applications, fromCache } = await getApplicationsByUserId(
      req.params.userId,
    );
    res.set("X-Data-Source", fromCache ? "cache" : "database");
    return res.status(200).json({ status: "success", data: { applications } });
  } catch (error) {
    next(error);
  }
};

const getApplicationsByJobIdHandler = async (req, res, next) => {
  try {
    const { data: applications, fromCache } = await getApplicationsByJobId(
      req.params.jobId,
    );
    res.set("X-Data-Source", fromCache ? "cache" : "database");
    return res.status(200).json({ status: "success", data: { applications } });
  } catch (error) {
    next(error);
  }
};

const updateApplicationStatusHandler = async (req, res, next) => {
  try {
    const updated = await updateApplicationStatus(req.params.id, req.body);
    if (!updated) {
      const error = new Error("Application tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({
        status: "success",
        message: "Status application berhasil diupdate",
      });
  } catch (error) {
    next(error);
  }
};

const deleteApplicationHandler = async (req, res, next) => {
  try {
    const deleted = await deleteApplication(req.params.id);
    if (!deleted) {
      const error = new Error("Application tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Application berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postApplicationHandler,
  getAllApplicationsHandler,
  getApplicationByIdHandler,
  getApplicationsByUserIdHandler,
  getApplicationsByJobIdHandler,
  updateApplicationStatusHandler,
  deleteApplicationHandler,
};
