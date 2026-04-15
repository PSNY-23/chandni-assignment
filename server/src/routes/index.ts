import { Router } from "express";
import airportRoutes from "./airport.routes";
import flightRoutes from "./flight.routes";
import bookingRoutes from "./booking.routes";
import * as flightController from "../controllers/flight.controller";

const router = Router();

router.use("/airports", airportRoutes);
router.use("/flight", flightRoutes);
router.use("/booking", bookingRoutes);
router.post("/search", flightController.searchFlights);
router.post("/flight-data", flightController.simulateFlightData);

export default router;
