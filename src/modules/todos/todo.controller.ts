import { Request, Response, NextFunction } from "express";
import { createTodoSchema, updateTodoSchema } from "./todo.schema";
import { listTodos, getTodo, createTodo, updateTodo, deleteTodo } from "./todo.service";

export async function getAll(req: Request, res: Response) {
  res.json(listTodos());
}

export async function getOne(req: Request, res: Response) {
  const todo = getTodo(req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createTodoSchema.parse(req.body);
    const result = createTodo(parsed);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateTodoSchema.parse(req.body);
    const result = updateTodo(req.params.id, parsed);
    if (!result) return res.status(404).json({ message: "Todo not found" });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response) {
  const ok = deleteTodo(req.params.id);
  if (!ok) return res.status(404).json({ message: "Todo not found" });
  res.status(204).send();
}