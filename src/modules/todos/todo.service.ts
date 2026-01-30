import { randomUUID } from "node:crypto";

type Todo = { id: string; name: string; description: string; status: string; createdAt: Date };
const todos = new Map<string, Todo>();

export function listTodos(): Todo[] {
  return Array.from(todos.values());
}

export function getTodo(id: string): Todo | undefined {
  return todos.get(id);
}

export function createTodo(input: { name: string; description: string; status: string }): Todo {
  const id = randomUUID();
  const todo: Todo = { id, createdAt: new Date(), ...input };
  todos.set(id, todo);
  return todo;
}

export function updateTodo(
  id: string,
  input: Partial<Omit<Todo, "id" | "createdAt">>
): Todo | undefined {
  const existing = todos.get(id);
  if (!existing) return undefined;
  const updated = { ...existing, ...input };
  todos.set(id, updated);
  return updated;
}

export function deleteTodo(id: string): boolean {
  return todos.delete(id);
}