import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { Airport } from "../models/airport";
import "dotenv/config";

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URL!);
  
  const rawData = fs.readFileSync(path.join(__dirname, "..", "data", "airports.json"), "utf8");
  const airports = Object.values(JSON.parse(rawData));

  await Airport.deleteMany({});
  await Airport.insertMany(airports);

  console.log("✅Database seeding completed!");
  process.exit();
};

seed();
