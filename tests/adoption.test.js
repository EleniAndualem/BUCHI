const request = require("supertest");
const app = require("../src/app");

jest.mock("../src/services/customerService", () => ({
  findById: jest.fn().mockResolvedValue({ id: 1, name: "John" })
}));
jest.mock("../src/services/petService", () => ({
  findById: jest.fn().mockResolvedValue({ id: 1, type: "dog" })
}));
jest.mock("../src/services/adoptionService", () => ({
  create: jest.fn().mockResolvedValue({ id: 1, customer_id: 1, pet_id: 1 }),
  findByDateRange: jest.fn().mockResolvedValue([{
    adoption_id: 1,
    customer_id: 1,
    customer_phone: "1234567890",
    customer_name: "John",
    pet_id: 1,
    type: "Dog",
    gender: "male",
    size: "small",
    age: "baby",
    good_with_children: true
  }])
}));

describe("Adoption Endpoints", () => {
  test("POST /adopt - success", async () => {
    const res = await request(app).post("/adopt").send({ customer_id: 1, pet_id: 1 });
    expect(res.status).toBe(201);
    expect(res.body.status).toBe("success");
    expect(res.body.adoption_id).toBe("1");
  });

  test("POST /adopt - missing fields", async () => {
    const res = await request(app).post("/adopt").send({});
    expect(res.status).toBe(400);
  });

  test("GET /get_adoption_requests - success", async () => {
    const res = await request(app).get("/get_adoption_requests?from_date=2024-01-01&to_date=2024-12-31");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("success");
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test("GET /get_adoption_requests - missing dates", async () => {
    const res = await request(app).get("/get_adoption_requests");
    expect(res.status).toBe(400);
  });
});
