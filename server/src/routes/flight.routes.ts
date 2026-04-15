import { Router } from "express";
import * as flightController from "../controllers/flight.controller";

const router = Router();

router.post("/search", flightController.searchFlights);
router.post("/select", flightController.selectFlight);
router.get("/select/:searchId", flightController.getSelectedFlightDetails);
router.post("/data", flightController.simulateFlightData);

export default router;
