import type { Request, Response, NextFunction } from "express";

import type {
  Todo,
  TodoStats,
  ApiResponse,
  CreateTodoInput,
  UpdateTodoInput,
  GetTodosOptions,
} from "@/types/todo.types";

import * as todoService from "@/services/todoService";

export function getAllTodos(
  req: Request,
  res: Response<ApiResponse<Todo[]>>,
  next: NextFunction,
): void {
  try {
    const { page, limit, completed, priority, search } = req.query;

    const options: GetTodosOptions = {
      page: typeof page === "string" ? Number(page) : undefined,

      limit: typeof limit === "string" ? Number(limit) : undefined,

      completed:
        completed === "true" || completed === "false"
          ? completed === "true"
          : undefined,

      priority:
        priority === "low" || priority === "medium" || priority === "high"
          ? priority
          : undefined,

      search: typeof search === "string" ? search : undefined,
    };
    const { todos, meta } = todoService.getTodos(options);

    res.status(200).json({
      success: true,
      data: todos,
      meta,
    });
  } catch (error) {
    next(error);
  }
}

export function getTodoById(
  req: Request<{ id: string }>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): void {
  try {
    const id = Number(req.params.id);

    const todo = todoService.getTodoById(id);

    if (!todo) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
}

export function createTodo(
  req: Request<Record<string, string>, ApiResponse<Todo>, CreateTodoInput>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): void {
  try {
    const { text, priority } = req.body;

    const newTodo = todoService.createTodo({
      text,
      priority,
    });

    res.status(201).json({
      success: true,
      data: newTodo,
      message: "Todo created successfully",
    });
  } catch (error) {
    next(error);
  }
}

export function updateTodo(
  req: Request<{ id: string }, ApiResponse<Todo>, UpdateTodoInput>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): void {
  try {
    const id = Number(req.params.id);

    const { text, completed, priority } = req.body;

    const updatedTodo = todoService.updateTodo(id, {
      text,
      completed,
      priority,
    });

    if (!updatedTodo) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: "Todo updated successfully",
    });
  } catch (error) {
    next(error);
  }
}

export function patchTodo(
  req: Request<{ id: string }, ApiResponse<Todo>, UpdateTodoInput>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): void {
  try {
    const id = Number(req.params.id);

    const { text, completed, priority } = req.body;

    if (
      text === undefined &&
      completed === undefined &&
      priority === undefined
    ) {
      res.status(400).json({
        success: false,
        error: "No fields provided for update",
      });

      return;
    }

    const updatedTodo = todoService.updateTodo(id, {
      text,
      completed,
      priority,
    });

    if (!updatedTodo) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: "Todo partially updated successfully",
    });
  } catch (error) {
    next(error);
  }
}

export function deleteTodo(
  req: Request<{ id: string }>,
  res: Response<ApiResponse<never>>,
  next: NextFunction,
): void {
  try {
    const id = Number(req.params.id);

    const deleted = todoService.deleteTodo(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
      });

      return;
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

export function getTodoStats(
  req: Request,
  res: Response<ApiResponse<TodoStats>>,
  next: NextFunction
): void {
  try {
    const stats = todoService.getStats();

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
}