import express from "express";
import type { Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

import apiRouter from "./routes";
import {
  notFoundHandler,
  errorHandler
} from "@/middleware/errorHandler";

const app = express();
const PORT = 3001;

// Middleware
app.use(morgan("dev"));
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api", apiRouter);

// Root route
app.get("/", (req: Request, res: Response): void => {
  res.json({
    success: true,
    name: "Todo REST API",
    version: "1.0.0",
    links: {
      health: "/api/health",
      todos: "/api/todos",
      stats: "/api/todos/stats"
    }
  });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log(`Todos: http://localhost:${PORT}/api/todos`);
});