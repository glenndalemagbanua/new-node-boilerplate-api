import { z } from "zod";

export const createTodoSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  status: z.string().min(1),
});

export const updateTodoSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  status: z.string().min(1),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;