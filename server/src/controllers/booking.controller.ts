import type { Request, Response } from "express";
import * as bookingService from "../services/booking.service";
import { bookingBodySchema, bookingParamsSchema } from "../zod/booking.schema";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const parsedParams = bookingParamsSchema.safeParse(req.params);
    if (!parsedParams.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid booking params",
        details: parsedParams.error.flatten().fieldErrors,
      });
    }

    const parsedBody = bookingBodySchema.safeParse(req.body);
    if (!parsedBody.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid booking payload",
        details: parsedBody.error.flatten().fieldErrors,
      });
    }

    const booking = await bookingService.createBooking(parsedParams.data.searchId, parsedBody.data);

    res.json({
      success: true,
      message: "Flight booked successfully",
      bookingId: booking._id,
    });
  } catch (error: any) {
    console.error("Booking Error:", error);
    res.status(500).json({ success: false, message: error.message || "Booking failed" });
  }
};
