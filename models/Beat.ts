import mongoose, { Schema, model, models } from "mongoose";

const BeatSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  bpm: { type: Number },
  key: { type: String },
  genre: { type: String, default: "Afrobeat" },
  audioFile: { type: String, required: true },
  coverImage: { type: String, required: true },
  status: { type: String, enum: ["available", "sold", "reserved"], default: "available" },
  downloadCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  producer: { type: String, default: "Warren Pro" }
});

const Beat = models.Beat || model("Beat", BeatSchema);
export default Beat;
