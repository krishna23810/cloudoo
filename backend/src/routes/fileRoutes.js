import { Router } from "express";
import multer from "multer";
import { uploadFile, listFiles, deleteFile, getStats } from "../controllers/fileController.js";
import { requireAuth, requireAuthOrApiKey } from "../middleware/auth.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit by default
  },
});

router.post("/upload", requireAuthOrApiKey, upload.single("file"), uploadFile);
router.get("/", requireAuth, listFiles);
router.delete("/:id", requireAuth, deleteFile);
router.get("/stats", requireAuth, getStats);

export default router;
