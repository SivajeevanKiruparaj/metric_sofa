import express from "express";
import QuoteRequest from "../models/QuoteRequest";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const quotes = await QuoteRequest.find().sort({ createdAt: -1 });
  res.json(quotes);
});

router.post("/", async (req, res) => {
  const { name, email, phone, serviceType, description, imageUrl } = req.body;
  const quote = new QuoteRequest({ name, email, phone, serviceType, description, imageUrl });
  await quote.save();
  res.status(201).json(quote);
});

router.put("/:id", async (req, res) => {
  const user = await requireAdmin(req as any, res as any, () => {});
if (!user) return;

  const quote = await QuoteRequest.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!quote) return res.status(404).json({ error: "Request not found." });
  res.json(quote);
});

router.delete("/:id", async (req, res) => {
  const user = await requireAdmin(req as any, res as any, () => {})
  if (!user) return;

  await QuoteRequest.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
