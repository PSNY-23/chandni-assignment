import type { Request, Response } from "express";
import * as airportService from "../services/airport.service";
import { asyncHandler } from "../utils/asyncHandler";

export const searchAirports = asyncHandler(async (req: Request, res: Response) => {
  const query = ((req.query.q as string) || "").trim();
  const suggestions = await airportService.searchAirports(query);
  res.json(suggestions);
});
