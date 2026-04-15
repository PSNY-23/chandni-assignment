import mongoose, { Schema } from "mongoose";

const selectionSchema = new Schema({
  searchId: { type: String, required: true, unique: true },
  selectedFlights: [
    {
      flUnqiueId: { type: String, required: true },
      fareId: { type: String, required: true }
    }
  ],
  createdAt: { type: Date, default: Date.now },
});

export const Selection = mongoose.model("selection", selectionSchema,);

