import type {
  Todo,
  CreateTodoInput,
  UpdateTodoInput,
  TodoPriority,
  PaginationMeta,
  GetTodosOptions,
  TodoStats,
} from "@/types/todo.types";
import { todo } from "node:test";

const todos: Todo[] = [];

let nextId = 1;

export function createTodo(input: CreateTodoInput): Todo {
  const newTodo: Todo = {
    id: nextId,
    text: input.text.trim(),
    completed: false,
    priority: input.priority ?? "medium",
    createdAt: new Date(),
  };

  todos.push(newTodo);
  nextId++;

  return newTodo;
}

export function getTodoById(id: number): Todo | null {
  const todo = todos.find((todo) => todo.id === id);

  return todo ?? null;
}

export function updateTodo(id: number, input: UpdateTodoInput): Todo | null {
  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return null;
  }
  const currentTodo = todos[index];
  const updatedTodo: Todo = {
    ...currentTodo,
    text: input.text?.trim() ?? currentTodo.text,
    completed: input.completed ?? currentTodo.completed,
    priority: input.priority ?? currentTodo.priority,
    updatedAt: new Date(),
  };
  todos[index] = updatedTodo;
  return updatedTodo;
}

export function deleteTodo(id: number): boolean {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index === -1) {
    return false;
  }
  todos.splice(index, 1);
  return true;
}

export function getTodos(options: GetTodosOptions = {}): {
  todos: Todo[];
  meta: PaginationMeta;
} {
  const { page = 1, limit = 10, completed, priority, search } = options;

  let filteredTodos = [...todos];

  if (completed !== undefined) {
    filteredTodos = filteredTodos.filter(
      (todo) => todo.completed === completed,
    );
  }

  if (priority !== undefined) {
    filteredTodos = filteredTodos.filter((todo) => todo.priority === priority);
  }

  if (search !== undefined) {
    const searchText = search.trim().toLowerCase();

    filteredTodos = filteredTodos.filter((todo) =>
      todo.text.toLowerCase().includes(searchText),
    );
  }
  const total = filteredTodos.length;
  const offset = (page - 1) * limit;
  const paginatedTodos = filteredTodos.slice(offset, offset + limit);

  return {
    todos: paginatedTodos,
    meta: {
      total,
      page,
      limit,
    },
  };
}

export function getStats(): TodoStats {
  const total = todos.length;

  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;
  const byPriority = todos.reduce<Record<TodoPriority, number>>(
    (acc, todo) => {
      acc[todo.priority]++;

      return acc;
    },
    { low: 0, medium: 0, high: 0 },
  );
  return {
    total,
    completed,
    pending,
    byPriority,
  };
}

