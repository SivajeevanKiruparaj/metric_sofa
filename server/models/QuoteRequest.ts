import mongoose, { Document, Schema } from "mongoose";

export interface IQuoteRequest extends Document {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  description: string;
  imageUrl?: string;
  status: string;
  createdAt: Date;
}

const QuoteRequestSchema = new Schema<IQuoteRequest>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  serviceType: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String },
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.QuoteRequest || mongoose.model<IQuoteRequest>("QuoteRequest", QuoteRequestSchema);
