import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    originalUrl: {
      type: String,
      required: [true, "Original URL is required"],
    },
    shortUrl: {
      type: String,
      required: [true, "Short URL is required"],
    },
    totalClicks: {
      type: Number,
      default: 0,
    },
    urlId: {
      type: Number,
      required: [true, "URL ID is required"],
      unique: true,
      default: 500,
    },
  },
  { timestamps: true },
);

export const Url = mongoose.model("Url", urlSchema);
