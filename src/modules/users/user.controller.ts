import { Request, Response, NextFunction } from "express";
import { createUserSchema, updateUserSchema } from "./user.schema";
import { listUsers, getUser, createUser, updateUser, deleteUser } from "./user.service";

export async function getAll(req: Request, res: Response) {
  res.json(listUsers());
}

export async function getOne(req: Request, res: Response) {
  const user = getUser(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createUserSchema.parse(req.body);
    const result = createUser(parsed);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateUserSchema.parse(req.body);
    const result = updateUser(req.params.id, parsed);
    if (!result) return res.status(404).json({ message: "User not found" });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response) {
  const ok = deleteUser(req.params.id);
  if (!ok) return res.status(404).json({ message: "User not found" });
  res.status(204).send();
}