import type { Request, Response } from "express";
import * as bookingService from "../services/booking.service";
import { bookingBodySchema, bookingParamsSchema } from "../zod/booking.schema";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/ApiError";

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const parsedParams = bookingParamsSchema.safeParse(req.params);
  if (!parsedParams.success) {
    throw new ApiError(400, "Invalid booking params", parsedParams.error.flatten().fieldErrors);
  }

  const parsedBody = bookingBodySchema.safeParse(req.body);
  if (!parsedBody.success) {
    throw new ApiError(400, "Invalid booking payload", parsedBody.error.flatten().fieldErrors);
  }

  const booking = await bookingService.createBooking(parsedParams.data.searchId, parsedBody.data);

  res.json({
    success: true,
    message: "Flight booked successfully",
    bookingId: booking._id,
  });
});
