import express from "express";
import multer from "multer";
import { uploadImage } from "../utils/cloudinary";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Admin-only direct file upload (multipart/form-data)
router.post("/image", upload.single("file"), requireAdmin, async (req: any, res) => {
  const file = req.file?.buffer.toString("base64");
  if (!file) {
    return res.status(400).json({ error: "Image file required." });
  }
  const imageUrl = await uploadImage(`data:${req.file?.mimetype};base64,${file}`);
  res.json({ imageUrl });
});

// Public upload endpoint used by quote form (accepts data URL in JSON)
router.post("/public", async (req, res) => {
  const { data } = req.body;
  if (!data) return res.status(400).json({ error: "No image data provided." });

  try {
    const imageUrl = await uploadImage(data, "metricsofas/quotes");
    return res.json({ imageUrl });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Upload failed." });
  }
});

export default router;
