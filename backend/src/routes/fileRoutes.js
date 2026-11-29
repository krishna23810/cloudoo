import { Router } from "express";
import multer from "multer";
import { uploadFile, listFiles, deleteFile, getStats } from "../controllers/fileController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit by default
  },
});

router.use(requireAuth);
router.post("/upload", upload.single("file"), uploadFile);
router.get("/", listFiles);
router.delete("/:id", deleteFile);
router.get("/stats", getStats);

export default router;
