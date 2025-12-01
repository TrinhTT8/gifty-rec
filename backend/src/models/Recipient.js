import mongoose from "mongoose";

const recipientSchema = new mongoose.Schema({
  userSub: { type: String, required: true }, // Auth0 user sub
  name: String,
  relationship: String,
  ageRange: String,
  gender: String,
  interests: [String],
  personality: [String],
  notes: String
}, { timestamps: true });

export const Recipient = mongoose.model("Recipient", recipientSchema);
