import mongoose from "mongoose";

const AirportSchema = new mongoose.Schema({
  icao: { type: String, required: false },
  iata: { type: String, required: false, index: true },
  name: { type: String, required: true },
  city: { type: String, required: false },
  state: { type: String, required: false },
  country: { type: String, required: false },
  lat: { type: Number, required: false },
  lon: { type: Number, required: false },
  tz: { type: String, required: false },
});

AirportSchema.index({ 
  name: "text", 
  city: "text", 
  iata: "text", 
  country: "text", 
  state: "text" 
}, {
  weights: {
    iata: 10,
    city: 5,
    name: 3,
    country: 2,
    state: 1
  }
});

export const Airport = mongoose.model("Airport", AirportSchema);
