import { Router } from "express";

import type { Request, Response } from "express";

import todosRouter from "./todos";

const router = Router();

router.use("/todos", todosRouter);

router.get("/health", (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default router;
