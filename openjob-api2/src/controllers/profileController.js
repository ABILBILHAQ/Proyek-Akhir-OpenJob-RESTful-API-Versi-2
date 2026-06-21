const { getUserById } = require("../services/userService");
const { getApplicationsByUserId } = require("../services/applicationService");
const { getAllBookmarksByUser } = require("../services/bookmarkService");

const getProfileHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { data: user } = await getUserById(userId);
    if (!user) {
      const error = new Error("User tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res.status(200).json({
      status: "success",
      data: {
        id: user.id,
        name: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getProfileApplicationsHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { data: applications } = await getApplicationsByUserId(userId);
    return res.status(200).json({ status: "success", data: { applications } });
  } catch (error) {
    next(error);
  }
};

const getProfileBookmarksHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { data: bookmarks } = await getAllBookmarksByUser(userId);
    return res.status(200).json({ status: "success", data: { bookmarks } });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
};
