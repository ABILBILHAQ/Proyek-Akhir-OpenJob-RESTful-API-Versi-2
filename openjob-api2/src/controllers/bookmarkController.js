const {
  addBookmark,
  getAllBookmarksByUser,
  getBookmarkById,
  deleteBookmarkByUserAndJob,
} = require("../services/bookmarkService");

const postBookmarkHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { jobId } = req.params;
    const id = await addBookmark({ user_id: userId, job_id: jobId });
    return res.status(201).json({ status: "success", data: { id } });
  } catch (error) {
    next(error);
  }
};

const getAllBookmarksHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { data: bookmarks, fromCache } = await getAllBookmarksByUser(userId);
    res.set("X-Data-Source", fromCache ? "cache" : "database");
    return res.status(200).json({ status: "success", data: { bookmarks } });
  } catch (error) {
    next(error);
  }
};

const getBookmarkByIdHandler = async (req, res, next) => {
  try {
    const bookmark = await getBookmarkById(req.params.id);
    if (!bookmark) {
      const error = new Error("Bookmark tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res.status(200).json({ status: "success", data: { ...bookmark } });
  } catch (error) {
    next(error);
  }
};

const deleteBookmarkHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { jobId } = req.params;
    const deleted = await deleteBookmarkByUserAndJob(userId, jobId);
    if (!deleted) {
      const error = new Error("Bookmark tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Bookmark berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postBookmarkHandler,
  getAllBookmarksHandler,
  getBookmarkByIdHandler,
  deleteBookmarkHandler,
};
