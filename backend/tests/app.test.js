
const request = require("supertest");
const app = require("../app");

describe("StudyNotion API", () => {
    test("GET / should return server status", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);

        expect(response.body.message).toBe(
            "Your Server is up and Running"
        );
    });
});
