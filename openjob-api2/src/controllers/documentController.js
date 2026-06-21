const path = require("path");
const {
  addDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument,
} = require("../services/documentService");

const postDocumentHandler = async (req, res, next) => {
  try {
    if (!req.file) {
      const error = new Error("File is required");
      error.statusCode = 400;
      throw error;
    }
    const userId = req.user?.id || req.user?.userId;
    const id = await addDocument({
      user_id: userId,
      filename: req.file.filename,
      original_name: req.file.originalname,
      file_path: req.file.path,
      file_size: req.file.size,
      mime_type: req.file.mimetype,
    });
    return res.status(201).json({
      status: "success",
      data: {
        documentId: id,
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getAllDocumentsHandler = async (req, res, next) => {
  try {
    const documents = await getAllDocuments();
    return res.status(200).json({ status: "success", data: { documents } });
  } catch (error) {
    next(error);
  }
};

const getDocumentByIdHandler = async (req, res, next) => {
  try {
    const document = await getDocumentById(req.params.id);
    if (!document) {
      const error = new Error("Document tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    const filePath = path.resolve(document.file_path);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename="${document.original_name}"`,
    );
    return res.sendFile(filePath);
  } catch (error) {
    next(error);
  }
};

const deleteDocumentHandler = async (req, res, next) => {
  try {
    const deleted = await deleteDocument(req.params.id);
    if (!deleted) {
      const error = new Error("Document tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }
    return res
      .status(200)
      .json({ status: "success", message: "Document berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postDocumentHandler,
  getAllDocumentsHandler,
  getDocumentByIdHandler,
  deleteDocumentHandler,
};
