import { Router } from "express";

import * as todoController from "@/controllers/todoController";

import {
  validateAndHandle,
  validateCreateTodo,
  validateUpdateTodo,
  validateTodoId,
  validateTodoQuery,
} from "@/middleware/validation";

const router = Router();

router.get(
  "/",
  ...validateAndHandle(validateTodoQuery),
  todoController.getAllTodos,
);

router.get("/stats", todoController.getTodoStats);

router.get<"/:id">(
  "/:id",
  ...validateAndHandle(validateTodoId),
  todoController.getTodoById,
);

router.post(
  "/",
  ...validateAndHandle(validateCreateTodo),
  todoController.createTodo,
);

router.put<"/:id">(
  "/:id",
  ...validateAndHandle([...validateTodoId, ...validateUpdateTodo]),
  todoController.updateTodo,
);

router.patch<"/:id">(
  "/:id",
  ...validateAndHandle([...validateTodoId, ...validateUpdateTodo]),
  todoController.patchTodo,
);

router.delete<"/:id">(
  "/:id",
  ...validateAndHandle(validateTodoId),
  todoController.deleteTodo,
);

export default router;
