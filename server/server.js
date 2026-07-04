import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env file FIRST before any other imports that use environment variables
dotenv.config({ path: path.join(__dirname, ".env") });

// Now import other modules that depend on environment variables
import connectDB from "./config/db.js";
import userRouter from "./routes/UseRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js"
import aiRouter from "./routes/aiRoutes.js"

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Body:', {
      title: req.body.title,
      contentLength: req.body.content?.length || 0,
      contentPreview: req.body.content?.substring(0, 50) || 'N/A'
    });
  }
  if (req.headers.authorization) {
    console.log('Authorization:', req.headers.authorization.substring(0, 20) + '...');
  } else {
    console.log('Authorization: Missing');
  }
  next();
});

// Test Route
app.get("/", (req, res) => {
  res.send("Server is live...");
});
app.use('/api/users',userRouter)
app.use('/api/resumes', resumeRouter)
app.use('/api/ai',aiRouter)
// Start Server Properly
const startServer = async () => {
  try {
    console.log(" Starting server...");

    // Connect Database
    await connectDB();

    // Start Listening
    app.listen(PORT, () => {
      console.log(` Server is running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error(" Server failed to start:", error);
  }
};

startServer();