import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// ROUTES
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import qualificationRoutes from "./routes/qualificationRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

// MIDDLEWARE
import authMiddleware from "./middleware/authMiddleware.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());

// ---------- PUBLIC ROUTES ----------
app.use("/api/auth", authRoutes); // signup + login

// ---------- PROTECTED ROUTES (AUTH REQUIRED) ----------
app.use("/api/users", authMiddleware, userRoutes);
app.use("/api/qualifications", authMiddleware, qualificationRoutes);
app.use("/api/contacts", authMiddleware, contactRoutes);
app.use("/api/projects", authMiddleware, projectRoutes);

// ---------- SERVER LISTEN ----------
const PORT = process.env.PORT || 5001;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
