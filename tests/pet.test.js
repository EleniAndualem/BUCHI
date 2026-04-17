const request = require("supertest");
const app = require("../src/app");

jest.mock("../src/services/petService", () => ({
  create: jest.fn().mockResolvedValue({ id: 1, type: "dog", gender: "male", size: "medium", age: "young", good_with_children: true, photos: [] }),
  search: jest.fn().mockResolvedValue([{ id: 1, type: "Dog", gender: "male", size: "medium", age: "young", good_with_children: true, photos: [] }]),
  findById: jest.fn().mockResolvedValue({ id: 1, type: "dog" })
}));

jest.mock("../src/services/externalPetService", () => ({
  searchPets: jest.fn().mockResolvedValue([
    {
      id: "dogapi-1",
      type: "Dog",
      gender: "unknown",
      size: "medium",
      age: "adult",
      good_with_children: null,
      photos: ["https://example.com/dog.jpg"]
    }
  ])
}));

describe("Pet Endpoints", () => {
  test("POST /create_pet - success", async () => {
    const res = await request(app).post("/create_pet").field("type", "dog").field("gender", "male").field("size", "medium").field("age", "young");
    expect(res.status).toBe(201);
    expect(res.body.status).toBe("success");
    expect(res.body.pet_id).toBe("1");
  });

  test("POST /create_pet - missing fields", async () => {
    const res = await request(app).post("/create_pet").send({});
    expect(res.status).toBe(400);
  });

  test("GET /get_pets - success", async () => {
    const res = await request(app).get("/get_pets?type=Dog&limit=3");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("success");
    expect(Array.isArray(res.body.pets)).toBe(true);
    expect(res.body.source_summary.local_count).toBe(1);
    expect(res.body.source_summary.external_count).toBe(1);
    expect(res.body.pets[0].source).toBe("local");
    expect(res.body.pets[1].source).toBe("external");
    expect(res.body.pets[1].external_provider).toBe("thedogapi");
  });

  test("GET /get_pets - missing limit", async () => {
    const res = await request(app).get("/get_pets?type=Dog");
    expect(res.status).toBe(400);
  });
});
