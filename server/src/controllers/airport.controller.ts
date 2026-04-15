import type { Request, Response } from "express";
import * as airportService from "../services/airport.service";

export const searchAirports = async (req: Request, res: Response) => {
  try {
    const query = ((req.query.q as string) || "").trim();
    const suggestions = await airportService.searchAirports(query);
    res.json(suggestions);
  } catch (error: any) {
    console.error("Airport search error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Internal server error",
    });
  }
};
