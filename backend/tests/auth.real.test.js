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

    test("should reject Invalid Token",async()=>{
        const req ={
            header:{
                Authorization:"Bearer Invalid Token"
            },
            cookies:{},
            body:{}
        };

        const res ={
            status:jest.fn().mockReturnThis(),
            json:jest.fn()
        };

        const next = jest.fn();
        await auth(req,res,next)

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            success:false,
            message:"Invalid or expired token"
        });

        expect(next).not.toHaveBeenCalled()
    });

    test("should reject an expired JWT",async()=>{
        const token = JWT.sign(
            {
                id:"user1234",
                email:"aman@example.com",
                accountType:"Student"
            },
            process.env.JWT_SECRET,
            { expiresIn:"-1s"}
        );
        const req = {
            header:{
                authorization:`Bearer ${token}`
            },
            cookies:{},
            body:{}
        };
        const res = {
            status:jest.fn().mockReturnThis(),
            json:jest.fn()
        };

        const next = jest.fn();
        await auth(req,res,next)

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            success:false,
            message:"Invalid or expired token"
        });
        expect(next).not.toHaveBeenCalled();
    });

    test("should reject a Tampered JWT",async()=>{
        const token = JWT.sign(
            {
                id:"user1234",
                email:"aman@example.com",
                accountType:"Student"

            },
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        );

        const tamperedToken = token.slice(0,-2)+"xx";
        const req = {
            headers:{
                authorization:`Bearer ${tamperedToken}`
            },
            cookies:{},
            body:{}
        };

        const res = {
            status:jest.fn().mockReturnThis(),
            json:jest.fn()
        };
        const next = jest.fn();
        await auth(req,res,next);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            success:false,
            message:"Invalid or expired token"
        });

        expect(next).not.toHaveBeenCalled();
        
    });
});