import express from "express";
import Enquiry from "../models/Enquiry";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 });
  res.json(enquiries);
});

router.post("/", async (req, res) => {
  const { name, email, phone, message } = req.body;
  const enquiry = new Enquiry({ name, email, phone, message });
  await enquiry.save();
  res.status(201).json(enquiry);
});

router.delete("/:id", async (req, res) => {
 const user = await requireAdmin(req as any, res as any, () => {});
if (!user) return;

  await Enquiry.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

router.put("/:id/contacted", async (req, res) => {
  const user = await requireAdmin(req as any, res as any, () => {})
  if (!user) return;

  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { contacted: true }, { new: true });
  if (!enquiry) return res.status(404).json({ error: "Enquiry not found." });
  res.json(enquiry);
});

export default router;
