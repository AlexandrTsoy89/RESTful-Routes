import { body, param, query, validationResult } from "express-validator";

import type { ValidationChain } from "express-validator";

import type { Request, Response, NextFunction, RequestHandler } from "express";

const priorities = ["low", "medium", "high"];

export const validateCreateTodo: ValidationChain[] = [
  body().isObject().withMessage("Request body must be an object"),

  body("text")
    .isString()
    .withMessage("Text must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Text is required"),

  body("priority")
    .optional()
    .isString()
    .withMessage("Priority must be a string")
    .bail()
    .isIn(priorities)
    .withMessage("Invalid priority"),
];

export const validateUpdateTodo: ValidationChain[] = [
  body().isObject().withMessage("Request body must be an object"),
  body("text")
    .optional()
    .isString()
    .withMessage("Text must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Text cannot be empty"),
  body("completed")
    .optional()
    .custom((value) => typeof value === "boolean")
    .withMessage("Completed must be boolean"),
  body("priority")
    .optional()
    .isString()
    .withMessage("Priority must be a string")
    .bail()
    .isIn(priorities)
    .withMessage("Invalid priority"),
];

export const validateTodoId: ValidationChain[] = [
  param("id")
    .isInt({
      min: 1,
      max: Number.MAX_SAFE_INTEGER,
    })
    .withMessage("ID must be a positive integer"),
];

export const validateTodoQuery: ValidationChain[] = [
  query("page")
    .optional()
    .isString()
    .bail()
    .isInt({
      min: 1,
      max: Number.MAX_SAFE_INTEGER,
    })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isString()
    .bail()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),

  query("completed")
    .optional()
    .isString()
    .bail()
    .isIn(["true", "false"])
    .withMessage("Completed must be true or false"),

  query("priority")
    .optional()
    .isString()
    .bail()
    .isIn(priorities)
    .withMessage("Invalid priority"),

  query("search")
    .optional()
    .isString()
    .withMessage("Search must be a string")
    .bail()
    .isLength({ max: 200 })
    .withMessage("Search must not exceed 200 characters"),
];

export function handleValidationErrors(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const details = errors.array().map((error) => {
      if (error.type === "field") {
        return {
          field: error.path || "body",
          message: String(error.msg),
          value: error.value ?? null,
        };
      }
      return {
        field: "request",
        message: String(error.msg),
        value: null,
      };
    });
    res.status(400).json({
      success: false,
      error: "Validation failed",
      details,
    });
    return;
  }
  next();
}

export function validateAndHandle(
  validators: ValidationChain[],
): RequestHandler[] {
  return [...validators, handleValidationErrors];
}
