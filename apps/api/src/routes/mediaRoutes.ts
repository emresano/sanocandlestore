import { Router } from "express";
import { requireAdmin } from "../middleware/auth";
import * as mediaService from "../services/mediaService";
import multer from "multer";

const router = Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow only images
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Get all media (admin only)
router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const media = await mediaService.getAllMedia();
    res.json(media);
  } catch (error) {
    next(error);
  }
});

// Upload media (admin only)
router.post("/upload", requireAdmin, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const userId = req.user?.id;
    const media = await mediaService.uploadMedia(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      userId
    );

    res.status(201).json(media);
  } catch (error) {
    next(error);
  }
});

// Delete media (admin only)
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    await mediaService.deleteMedia(parseInt(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
