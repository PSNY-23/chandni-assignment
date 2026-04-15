import { Router } from "express";
import * as airportController from "../controllers/airport.controller";

const router = Router();

router.get("/", airportController.searchAirports);

export default router;
