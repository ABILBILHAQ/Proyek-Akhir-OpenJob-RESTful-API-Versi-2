const { addUser, getUserById } = require("../services/userService");

const postUserHandler = async (req, res, next) => {
  try {
    const userId = await addUser(req.body);
    return res.status(201).json({ status: "success", data: { id: userId } });
  } catch (error) {
    next(error);
  }
};

const getUserByIdHandler = async (req, res, next) => {
  try {
    const { data: user, fromCache } = await getUserById(req.params.id);
    if (!user) {
      const error = new Error("User tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    res.set("X-Data-Source", fromCache ? "cache" : "database");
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

module.exports = { postUserHandler, getUserByIdHandler };
