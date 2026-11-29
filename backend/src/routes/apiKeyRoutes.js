import { Router } from "express";
import { listKeys, createKey, deleteKey } from "../controllers/apiKeyController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);
router.get("/", listKeys);
router.post("/", createKey);
router.delete("/:id", deleteKey);

export default router;
