import supertest from "supertest";
import app from "../app";

const request = supertest(app);

describe("POST/weather", () => {
  it("it should return 400 if the request body is completly empty", async () => {
    const response = await request.post("/weather");
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("weatherText", "City is not found!");
  });
  it("it should return 400 if the request body is missing a cityname", async () => {
    const response = await request.post("/weather").send({});
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("weatherText", "City is not found!");
  });

  it("It should return 400 if the city name is a number", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "123455" });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("weatherText", "City is not found!");
  });
  it("It should return 404 if the cityname does not exist", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "fake city" });
    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("weatherText", "City is not found!");
  });
  it("It should return weather information if the correct city name is provided", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "Rotterdam" });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("name", "Rotterdam");
    expect(response.body).toHaveProperty("temperature");
  });
});
