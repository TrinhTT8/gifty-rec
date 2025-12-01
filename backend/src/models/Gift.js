import mongoose from "mongoose";

const giftSchema = new mongoose.Schema({
  title: String,
  shortDescription: String,
  price: Number,
  currency: String,
  category: String,
  tags: [String],
  suitableRelationships: [String],
  suitableAgeRanges: [String],
  suitableOccasions: [String],
  imageUrl: String,
  productUrl: String,
  rating: Number,
  brand: String,
  notes: String
}, { timestamps: true });

export const Gift = mongoose.model("Gift", giftSchema);
