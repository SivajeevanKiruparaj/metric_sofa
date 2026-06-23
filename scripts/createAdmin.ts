import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../server/models/User";

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);

    const username = "admin";
    const password = "admin123";

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      console.log("Admin user already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin user created successfully");
    console.log("Username: admin");
    console.log("Password: admin123");

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

createAdmin();