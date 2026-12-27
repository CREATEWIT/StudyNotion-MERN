const JWT = require("jsonwebtoken");

process.env.JWT_SECRET = "test-secret-for-jwt-testing";

const { auth } = require("../middlewares/auth");

describe("Real JWT Authentication Tests", () => {

    test("should authenticate using a real valid JWT", async () => {

        const payload = {
            id: "user123",
            email: "aman@example.com",
            accountType: "Student"
        };

        // Create a real JWT
        const token = JWT.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        const req = {
            headers: {
                authorization: `Bearer ${token}`
            },
            cookies: {},
            body: {}
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        await auth(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
        expect(req.user.id).toBe("user123");
        expect(req.user.accountType).toBe("Student");
        expect(res.status).not.toHaveBeenCalled();
    });
});