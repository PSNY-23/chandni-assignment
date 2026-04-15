import mongoose, { Schema, Document } from "mongoose";

export interface IAggRes extends Document {
  searchId: string;
  provider: string;
  result: any;
  createdAt: Date;
}

const AggResSchema: Schema = new Schema({
  searchId: { type: String, required: true, unique: true },
  provider: { type: String },
  result: { type: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now},
});

export const AggRes = mongoose.model<IAggRes>("AggRes", AggResSchema);
