import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import apiKeyRoutes from "./routes/apiKeyRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import publicApiRoutes from "./routes/publicApiRoutes.js";
import { getStorageProvider } from "./services/storage/index.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve local fallback uploads if enabled
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

// Developer Public Storage API (for secondary apps)
// Example: POST /v1/files/upload with header "x-api-key: pk_live_..."
app.use("/v1/files", publicApiRoutes);

// Dashboard Management APIs
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/keys", apiKeyRoutes);
app.use("/api/files", fileRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  const provider = getStorageProvider();
  res.json({
    status: "ok",
    storageProvider: provider.name,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 Simple Cloud Storage Gateway running on port ${PORT}`);
  console.log(`📡 Secondary Apps API: http://localhost:${PORT}/v1/files/upload`);
  console.log(`🩺 Health check:       http://localhost:${PORT}/health`);
  console.log(`======================================================\n`);
  // Initialize storage provider check
  getStorageProvider();
});
