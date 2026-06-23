import mongoose, { Document, Schema } from "mongoose";

export interface IGallery extends Document {
  title: string;
  category: string;
  imageUrl: string;
  beforeAfter?: boolean;
  createdAt: Date;
}

const GallerySchema = new Schema<IGallery>({
  title: { type: String, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true },
  beforeAfter: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Gallery || mongoose.model<IGallery>("Gallery", GallerySchema);
