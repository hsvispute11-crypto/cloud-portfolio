
const request = require("supertest");
const app = require("../server");

describe("Visitor Counter API", () => {
  test("should return visitor count", async () => {
    const response = await request(app).get("/api/visitors");

    expect(response.status).toBe(200);
    expect(response.body.visits).toBe(1);
  });

  test("should increase visitor count", async () => {
    const response = await request(app).get("/api/visitors");

    expect(response.status).toBe(200);
    expect(response.body.visits).toBe(2);
  });
});
