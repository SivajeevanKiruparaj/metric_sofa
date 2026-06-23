import express from "express";
import Gallery from "../models/Gallery";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const items = await Gallery.find().sort({ createdAt: -1 });
  res.json(items);
});

router.post("/", requireAdmin, async (req, res) => {
  const { title, category, imageUrl, beforeAfter } = req.body;
  const item = new Gallery({ title, category, imageUrl, beforeAfter });
  await item.save();
  res.status(201).json(item);
});

router.delete("/:id", requireAdmin, async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
