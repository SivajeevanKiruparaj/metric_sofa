import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./utils/db";
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import galleryRoutes from "./routes/gallery";
import enquiryRoutes from "./routes/enquiries";
import quoteRoutes from "./routes/quotes";
import settingsRoutes from "./routes/settings";
import uploadRoutes from "./routes/upload";
import dashboardRoutes from "./routes/dashboard";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/api/health", (_, res) => {
  res.json({ status: "ok" });
});

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server started on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed", error);
    process.exit(1);
  });
