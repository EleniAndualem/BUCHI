const request = require("supertest");
const app = require("../src/app");

jest.mock("../src/services/reportService", () => ({
  generate: jest.fn().mockResolvedValue({
    adopted_pet_types: { Dog: 5 },
    weekly_adoption_requests: { "2024-01-01": 3 }
  })
}));

describe("Report Endpoints", () => {
  test("POST /generate_report - success", async () => {
    const res = await request(app).post("/generate_report").send({ from_date: "2024-01-01", to_date: "2024-12-31" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("success");
    expect(res.body.data.adopted_pet_types.Dog).toBe(5);
  });

  test("POST /generate_report - missing dates", async () => {
    const res = await request(app).post("/generate_report").send({});
    expect(res.status).toBe(400);
  });
});
