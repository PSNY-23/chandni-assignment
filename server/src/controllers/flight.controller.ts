import type { Request, Response } from "express";
import * as flightService from "../services/flight.service";
import { searchQuerySchema } from "../zod/flight.schema";
import flightData from "../data/flight.json" with { type: "json" };

export const simulateFlightData = async (req: Request, res: Response) => {
  res.json(flightData);
};

export const searchFlights = async (req: Request, res: Response) => {
  try {
    const parsed = searchQuerySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid search Query",
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const result = await flightService.searchFlights(parsed.data);
    res.json(result);
  } catch (error: any) {
    console.error("Search error full details:", error);
    res.status(500).json({
      success: false,
      error: "Search failed",
      details: error instanceof Error ? error.message : String(error),
    });
  }
};

export const selectFlight = async (req: Request, res: Response) => {
  try {
    const { searchId, selectedFlights } = req.body;
    const result = await flightService.selectFlight(searchId, selectedFlights);
    res.status(200).json({
      success: true,
      message: "Selections saved successfully",
      data: result,
    });
  } catch (error: any) {
    console.error("Selection Error:", error);
    res.status(500).json({ success: false, message: error.message || "Internal server error" });
  }
};

export const getSelectedFlightDetails = async (req: Request, res: Response) => {
  try {
    const { searchId } = req.params;
    const result = await flightService.getSelectedFlightDetails(searchId as string);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error("Error fetching selections:", error);
    res.status(500).json({ success: false, message: error.message || "Fetching selection failed" });
  }
};
