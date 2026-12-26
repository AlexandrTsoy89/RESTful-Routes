export type TodoPriority = "low" | "medium" | "high";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: TodoPriority;
  createdAt: Date;
  updatedAt?: Date;
}

export interface CreateTodoInput {
  text: string;
  priority?: TodoPriority;
}

export interface UpdateTodoInput {
  text?: string;
  completed?: boolean;
  priority?: TodoPriority;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: PaginationMeta;
}

export interface PaginationQuery {
  page?: string;
  limit?: string;
  completed?: string;
  priority?: string;
  search?: string;
}

export interface GetTodosOptions {
  page?: number;
  limit?: number;
  completed?: boolean;
  priority?: TodoPriority;
  search?: string;
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  byPriority: Record<TodoPriority, number>;
}
