import { Router } from "express";
import multer from "multer";
import { uploadFile } from "../controllers/fileController.js";
import { requireApiKey } from "../middleware/auth.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB
  },
});

// The public Developer API for secondary apps
// Just pass: headers: { "x-api-key": "pk_live_..." } and body: FormData with "file"
router.post("/upload", requireApiKey, upload.single("file"), uploadFile);

export default router;
