import request from "supertest";
import app from "../app";
import { describe, it, expect } from "vitest";

describe("Todos API", () => {
  it("creates and retrieves a todo", async () => {
    const create = await request(app).post("/api/todos").send({
      name: "First Task",
      description: "Test1",
      status: "todo"
    });
    expect(create.status).toBe(201);
    expect(create.body.id).toBeDefined();

    const get = await request(app).get(`/api/todos/${create.body.id}`);
    expect(get.status).toBe(200);
    expect(get.body.description).toBe("Test1");
  });
});
