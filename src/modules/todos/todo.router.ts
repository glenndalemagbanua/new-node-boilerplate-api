import { Router } from "express";
import * as ctrl from "./todo.controller";

const r = Router();

r.get("/", ctrl.getAll);
r.get("/:id", ctrl.getOne);
r.post("/", ctrl.create);
r.patch("/:id", ctrl.update);
r.delete("/:id", ctrl.remove);

export default r;