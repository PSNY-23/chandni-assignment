import type { Request, Response } from "express";
import * as flightService from "../services/flight.service";
import { searchQuerySchema } from "../zod/flight.schema";
import flightData from "../data/flight.json" with { type: "json" };
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/ApiError";

export const simulateFlightData = asyncHandler(
  async (req: Request, res: Response) => {
    res.json(flightData);
  },
);

export const searchFlights = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = searchQuerySchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Invalid search Query",
        parsed.error.flatten().fieldErrors,
      );
    }

    const result = await flightService.searchFlights(parsed.data);
    res.json(result);
  },
);

export const selectFlight = asyncHandler(
  async (req: Request, res: Response) => {
    const { searchId, selectedFlights } = req.body;
    if (!searchId || !selectedFlights) {
      throw new ApiError(400, "searchId and selectedFlights are required");
    }
    const result = await flightService.selectFlight(searchId, selectedFlights);
    res.status(200).json({
      success: true,
      message: "Selections saved successfully",
      data: result,
    });
  },
);

export const getSelectedFlightDetails = asyncHandler(
  async (req: Request, res: Response) => {
    const { searchId } = req.params;
    if (!searchId) {
      throw new ApiError(400, "searchId is required");
    }
    const result = await flightService.getSelectedFlightDetails(
      searchId as string,
    );
    res.status(200).json({ success: true, data: result });
  },
);
