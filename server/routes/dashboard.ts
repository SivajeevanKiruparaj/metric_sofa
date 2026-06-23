import express from "express";
import Product from "../models/Product";
import Gallery from "../models/Gallery";
import Enquiry from "../models/Enquiry";
import QuoteRequest from "../models/QuoteRequest";
import { requireAdmin } from "../middleware/auth";

const router = express.Router();

router.get("/stats", requireAdmin, async (req, res) => {
  const totalProducts = await Product.countDocuments();
  const totalGalleryImages = await Gallery.countDocuments();
  const totalEnquiries = await Enquiry.countDocuments();
  const totalQuoteRequests = await QuoteRequest.countDocuments();

  res.json({ totalProducts, totalGalleryImages, totalEnquiries, totalQuoteRequests });
});

export default router;
