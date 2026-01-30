import { Router } from "express";
import userRouter from "../modules/users/user.router";
import todoRouter from "../modules/todos/todo.router";

const router = Router();

router.use("/users", userRouter);
router.use("/todos", todoRouter);

export default router;