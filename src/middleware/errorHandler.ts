import type {
  Request,
  Response,
  NextFunction
} from "express";

import { STATUS_CODES } from "node:http";

function isErrorStatus(
  value: unknown
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
  );
}

function getErrorStatus(error: unknown): number {
  if (typeof error === "object" && error !== null) {
    if (
      "status" in error &&
      isErrorStatus(error.status)
    ) {
      return error.status;
    }

    if (
      "statusCode" in error &&
      isErrorStatus(error.statusCode)
    ) {
      return error.statusCode;
    }
  }

  return 500;
}

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const statusCode = getErrorStatus(error);

  const message =
    error instanceof Error
      ? error.message
      : "Internal Server Error";

  const stack =
    error instanceof Error
      ? error.stack
      : undefined;

  const isProduction =
    process.env.NODE_ENV === "production";

  console.error({
    method: req.method,
    path: req.path,
    statusCode,
    message,
    stack
  });

  if (res.headersSent) {
    next(error);
    return;
  }

  res.status(statusCode).json({
    success: false,
    error: isProduction
      ? STATUS_CODES[statusCode] ?? "Request failed"
      : message,

    ...(!isProduction ? { stack } : {})
  });
}

export function notFoundHandler(
  req: Request,
  res: Response
): void {
  res.status(404).json({
    success: false,
    error: "Not Found",
    message: `Route ${req.method} ${req.path} not found`
  });
}