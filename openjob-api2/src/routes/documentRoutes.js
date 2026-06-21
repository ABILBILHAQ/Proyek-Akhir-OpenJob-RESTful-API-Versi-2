const express = require("express");
const router = express.Router();
const {
  postDocumentHandler,
  getAllDocumentsHandler,
  getDocumentByIdHandler,
  deleteDocumentHandler,
} = require("../controllers/documentController");
const authMiddleware = require("../middlewares/authMiddleware");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Pastikan folder uploads ada
const uploadDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// Validasi MIME type - hanya PDF
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    const error = new Error("File is required");
    error.statusCode = 400;
    cb(error, false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

// Error handler khusus multer
const multerErrorHandler = (err, req, res, next) => {
  if (err && err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      status: "failed",
      message: "File size is required to be less than 5MB",
    });
  }
  if (err) {
    return res.status(400).json({ status: "failed", message: err.message });
  }
  next();
};

router.get("/documents", getAllDocumentsHandler);
router.get("/documents/:id", getDocumentByIdHandler);
router.post(
  "/documents",
  authMiddleware,
  (req, res, next) => {
    upload.single("document")(req, res, (err) => {
      if (err) return multerErrorHandler(err, req, res, next);
      next();
    });
  },
  postDocumentHandler,
);
router.delete("/documents/:id", authMiddleware, deleteDocumentHandler);

module.exports = router;
