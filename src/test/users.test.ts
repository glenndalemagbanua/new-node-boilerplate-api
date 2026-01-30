import request from "supertest";
import app from "../app";
import { describe, it, expect } from "vitest";

describe("Users API", () => {
  it("creates and retrieves a user", async () => {
    const create = await request(app).post("/api/users").send({
      name: "Glenn",
      email: "glenn@example.com"
    });
    expect(create.status).toBe(201);
    expect(create.body.id).toBeDefined();

    const get = await request(app).get(`/api/users/${create.body.id}`);
    expect(get.status).toBe(200);
    expect(get.body.email).toBe("glenn@example.com");
  });
});
