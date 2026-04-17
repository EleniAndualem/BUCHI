const request = require("supertest");
const app = require("../src/app");
const customerService = require("../src/services/customerService");

jest.mock("../src/services/customerService", () => ({
  create: jest.fn().mockResolvedValue({ id: 1, name: "John", phone: "1234567890" }),
  findByPhone: jest.fn().mockResolvedValue(null),
  findById: jest.fn().mockResolvedValue({ id: 1, name: "John" })
}));

describe("Customer Endpoints", () => {
  test("POST /add_customer - success", async () => {
    const res = await request(app).post("/add_customer").send({ name: "John", phone: "1234567890" });
    expect(res.status).toBe(201);
    expect(res.body.status).toBe("success");
    expect(res.body.customer_id).toBe("1");
  });

  test("POST /add_customer - existing phone", async () => {
    customerService.findByPhone.mockResolvedValueOnce({ id: 2, name: "Jane", phone: "1111111111" });
    const res = await request(app).post("/add_customer").send({ name: "Jane", phone: "1111111111" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("success");
    expect(res.body.customer_id).toBe("2");
  });

  test("POST /add_customer - missing fields", async () => {
    const res = await request(app).post("/add_customer").send({});
    expect(res.status).toBe(400);
  });
});
