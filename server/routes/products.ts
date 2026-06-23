import express from "express";
import Product from "../models/Product";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const { category, search } = req.query;
  const filter: any = {};

  if (category) filter.category = category;
  if (search) {
    filter.$or = [
      { title: { $regex: search as string, $options: "i" } },
      { description: { $regex: search as string, $options: "i" } },
    ];
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found." });
  res.json(product);
});

router.post("/", requireAdmin, async (req, res) => {
  const { title, category, price, description, images, featured } = req.body;
  const product = new Product({ title, category, price, description, images, featured });
  await product.save();
  res.status(201).json(product);
});

router.put("/:id", requireAdmin, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ error: "Product not found." });
  res.json(updated);
});

router.delete("/:id", requireAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
