import mongoose, { Schema } from "mongoose";


const BookingSchema = new Schema({
  selectedFlight: { type: Object, required: true },
  traveller: {
    fullName: {type: String, required: true},
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },
  createdAt: { type: Date, default: Date.now }
});

export const Booking = mongoose.model("Booking", BookingSchema);

