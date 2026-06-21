const errorMiddleware = (err, req, res, next) => {
  console.error("--- ERROR TERJADI ---");
  console.error(err);
  console.error("---------------------");

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: "failed",
    message: err.message || "Terjadi kesalahan pada server",
  });
};

module.exports = errorMiddleware;
