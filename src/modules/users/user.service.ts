// src/modules/users/user.service.ts
import { randomUUID } from "node:crypto";

type User = { id: string; name: string; email: string; createdAt: Date };
const users = new Map<string, User>();

export function listUsers(): User[] {
  return Array.from(users.values());
}

export function getUser(id: string): User | undefined {
  return users.get(id);
}

export function createUser(input: { name: string; email: string }): User {
  const id = randomUUID();
  const user: User = { id, createdAt: new Date(), ...input };
  users.set(id, user);
  return user;
}

export function updateUser(
  id: string,
  input: Partial<Omit<User, "id" | "createdAt">>
): User | undefined {
  const existing = users.get(id);
  if (!existing) return undefined;
  const updated = { ...existing, ...input };
  users.set(id, updated);
  return updated;
}

export function deleteUser(id: string): boolean {
  return users.delete(id);
}