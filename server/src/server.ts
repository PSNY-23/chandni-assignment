import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db";
import routes from "./routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const PORT = process.env.PORT || 5000;
const app = express();

// Connect to Database
connectDB();

// Middlewares
app.use(express.json());
app.use(cors());

// Health Check
app.get("/health", (req, res) => {
  res.send("ok");
});

// Routes
app.use("/api", routes);

// Global Error Handler
app.use(errorMiddleware);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on PORT:${PORT}`);
});
