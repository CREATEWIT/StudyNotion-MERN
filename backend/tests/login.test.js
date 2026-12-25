const request = require("supertest");
const app = require("../app.js");
jest.mock("../models/User");
const User = require("../models/User");
jest.mock("bcrypt");
const bcrypt = require("bcrypt");
jest.mock("jsonwebtoken")
const jwt = require("jsonwebtoken");

describe("Login API test:", ()=>{
    test("should return 400 when email or password anything is missing:",async()=>{
        const response = await request(app)
        .post("/api/v1/auth/login")
        .send({});

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("All Fields Are Required");
    });

    test("should return 400 when user is not registered:",async()=>{
        User.findOne.mockReturnValue({
            populate:jest.fn().mockResolvedValue(null)
        });

        const response = await request(app)
        .post("/api/v1/auth/login")
        .send({
            email:"unKnown@example.com",
            password:"Test12345"
        });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("User is not Registered, please Sign Up first");
    });

    test("should return 401 when password is incorrect:",async()=>{
        User.find.mockReturnValue({
            populate:jest.fn().mockResolvedValue({
                id:"user123",
                email:"aman@example.com",
                password:"hashPassword123",
                accountType:"Student"

            })
        });

        bcrypt.compare.mockResolvedValue(false);
        const response = await request(app)
        .post("/api/v1/auth/login")
        .send({
            email:"aman@example.com",
            password:"WrongPassword123"
        });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "User is not Registered, please Sign Up first"
        );
    });

    test("should return 200 when login credential are correct:",async()=>{
        User.findOne.mockReturnValue({
            populate:jest.fn().mockResolvedValue({
                _id:"user123",
                email:"aman@example.com",
                password:"hashPassword@123",
                accountType:"Student"
            })
        });

        console.log(
    "USER MOCK:",
    await User.findOne({ email: "aman@example.com" })
        .populate("additionalDetails")
);

        bcrypt.compare.mockResolvedValue(true);
        jwt.sign.mockReturnValue("fake-jwt-token");
        const response = await request(app)
        .post("/api/v1/auth/login")
        .send({
            email:"aman@example.com",
            password:"CorrectPassword123"
        });
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.token).toBe("fake-jwt-token");
        expect(response.body.message).toBe("Logged in Successfully");
        expect(response.body.user.password).toBeUndefined();
        expect(response.headers["set-cookie"]).toBeDefined();
    });
});

