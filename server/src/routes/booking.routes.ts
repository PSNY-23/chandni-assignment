import { Router } from "express";
import * as bookingController from "../controllers/booking.controller";

const router = Router();

router.post("/:searchId", bookingController.createBooking);

export default router;
