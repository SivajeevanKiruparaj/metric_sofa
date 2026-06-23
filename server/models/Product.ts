import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document {
  title: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  featured: boolean;
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  title: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true, default: 0 },
  description: { type: String, required: true },
  images: { type: [String], default: [] },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
