import { Airport } from "../models/airport";

export const searchAirports = async (query: string) => {
  if (!query || query.length < 2) return [];

  return await Airport.find({
    $or: [
      { iata: { $regex: query, $options: "i" } },
      { city: { $regex: query, $options: "i" } },
      { name: { $regex: query, $options: "i" } },
      { country: { $regex: query, $options: "i" } },
      { state: { $regex: query, $options: "i" } },
    ],
  })
    .limit(20)
    .lean();
};
