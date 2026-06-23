import express from "express";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();

const settings = {
  businessName: "Metric Sofas",
  tagline: "Comfort • Quality • Custom Made",
  address: "35 Market Street, Watford, WD18 0PN, United Kingdom",
  phone: "+44 7448 352971",
  email: "Metricsofas@gmail.com",
  instagram: "metric.sofas",
};

router.get("/", async (_, res) => {
  res.json(settings);
});

router.put("/", async (req, res) => {
  const user = await requireAdmin(req as any, res as any, () => {});
  if (!user) return;
  Object.assign(settings, req.body);
  res.json(settings);
});

export default router;
