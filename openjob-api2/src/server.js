const express = require("express");
require("dotenv").config();
const app = express();

app.use(express.json());

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const companyRoutes = require("./routes/companyRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");
const documentRoutes = require("./routes/documentRoutes");
const profileRoutes = require("./routes/profileRoutes");

app.use("/", authRoutes);
app.use("/users", userRoutes);
app.use("/", companyRoutes);
app.use("/", categoryRoutes);
app.use("/", jobRoutes);
app.use("/", applicationRoutes);
app.use("/", bookmarkRoutes);
app.use("/", documentRoutes);
app.use("/", profileRoutes);

// 404 Handler
app.use((req, res, next) => {
  const error = new Error("Halaman tidak ditemukan");
  error.statusCode = 404;
  next(error);
});

const errorMiddleware = require("./middlewares/errorMiddleware");
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
