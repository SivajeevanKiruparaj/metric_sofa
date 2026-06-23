import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDb } from "./utils/db";
import User from "./models/User";
import Product from "./models/Product";
import Gallery from "./models/Gallery";
import Testimonial from "./models/Testimonial";

dotenv.config();

async function run() {
  await connectDb();

  const adminUser = await User.findOne({ username: process.env.ADMIN_USERNAME || "admin" });
  if (!adminUser) {
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);
    await User.create({ username: process.env.ADMIN_USERNAME || "admin", password: hash, role: "admin" });
    console.log("Admin user created.");
  } else {
    console.log("Admin user already exists.");
  }

  // Create sample products if none exist
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.create([
      { title: "Monaco Luxe Curve Sofa", category: "Custom Sofas", price: 2499, description: "A premium curved sofa.", images: [], featured: true },
      { title: "Studio Dining Chair Set", category: "Dining Chairs", price: 899, description: "Elegant dining chairs.", images: [], featured: true },
    ]);
    console.log("Sample products created.");
  }

  // Sample gallery
  const gCount = await Gallery.countDocuments();
  if (gCount === 0) {
    await Gallery.create([{ title: "Workshop", category: "Home Projects", imageUrl: "", beforeAfter: false }]);
    console.log("Sample gallery created.");
  }

  const tCount = await Testimonial.countDocuments();
  if (tCount === 0) {
    await Testimonial.create([{ name: "Sophie Carter", role: "Restaurant Owner", quote: "Metric Sofas transformed our dining room." }]);
    console.log("Sample testimonial created.");
  }

  console.log("Seeding complete.");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
