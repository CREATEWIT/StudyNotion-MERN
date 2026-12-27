
jest.mock("jsonwebtoken");
const JWT = require("jsonwebtoken");
const { auth, isStudent,isAdmin,isInstructor} = require("../middlewares/auth");

describe(" Authentication Middleware",()=>{
    beforeEach(() => {
    jest.resetAllMocks();
});
test("should return 401 when token is missing:",async()=>{
        const req = {headers:{},cookies:{},body:{}};

        const res = {
            status:jest.fn().mockReturnThis(),
            json:jest.fn()
        };

        const next = jest.fn();
        await auth(req,res,next);

        expect(res.status).toHaveBeenCalledWith(401);

        expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "Authentication token missing"
        });

        expect(next).not.toHaveBeenCalled();
    
});
test("should return 401 when token is invalid", async () => {
        JWT.verify.mockImplementation(() => {
    throw new Error("jwt malformed");
});

    const req = {
        headers: {
            authorization: "Bearer invalid-token"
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

    expect(res.status).toHaveBeenCalledWith(401);

    expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "Invalid or expired token"
    });

    expect(next).not.toHaveBeenCalled();
});

test("should call next when token is valid", async () => {

    const decodedUser = {
        id: "user123",
        email: "aman@example.com",
        accountType: "Student"
    };

    JWT.verify.mockReturnValue(decodedUser);

    const req = {
        headers: {
            authorization: "Bearer valid-token"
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

    expect(JWT.verify).toHaveBeenCalledWith(
        "valid-token",
        process.env.JWT_SECRET
    );

    expect(req.user).toEqual(decodedUser);
    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
});

test("should return 401 when decoded token has no user Id:",async()=>{
    JWT.verify.mockReturnValue({
        email:"aman@example.com",
        accountType:"Student"
    });

    const req = {
        headers:{
            authorization:"Bearer valid-token"
        },
        cookies:{},
        body:{}
    };

    const res= {
        status :jest.fn().mockReturnThis(),
        json:jest.fn()
    };
    const next = jest.fn();
    await auth(req,res,next);
    expect(req.user).toBeDefined();
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith(
        {
            success : false,
            message:"Token does not contain a user ID"
        }
    );

    expect(next).not.toHaveBeenCalled();
});

test("should authenticate using cookie token", async () => {

    const decodedUser = {
        id: "user123",
        email: "aman@example.com",
        accountType: "Student"
    };

    JWT.verify.mockReturnValue(decodedUser);

    const req = {
        headers: {},
        cookies: {
            token: "valid-cookie-token"
        },
        body: {}
    };

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };

    const next = jest.fn();

    await auth(req, res, next);

    expect(JWT.verify).toHaveBeenCalledWith(
        "valid-cookie-token",
        process.env.JWT_SECRET
    );

    expect(req.user).toEqual(decodedUser);
    expect(next).toHaveBeenCalledTimes(1);
});

test("should authenticate using body token:", async()=>{
    const decodedUser = {
        id:"user1234",
        email:"aman@example.com",
        accountType:"Student"
    };

    JWT.verify.mockReturnValue(decodedUser);

    const req = {
        headers:{},
        cookies:{},
        body:{
            token:"valid body-token"
        },
    };
    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    await auth(req,res,next);

    expect(JWT.verify).toHaveBeenCalledWith(
        "valid body-token",
        process.env.JWT_SECRET
    );

    expect(req.user).toEqual(decodedUser);
    expect(next).toHaveBeenCalledTimes(1);
});

test("should allow student to access student route:",async()=>{
    const req={
        user:{
            id:"user1234",
            accountType:"Student"
        }
    };
    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    await isStudent(req,res,next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();

});

test("should reject Instructor from accessing student route", async () => {

    const req = {
        user: {
            id: "user456",
            accountType: "Instructor"
        }
    };

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };

    const next = jest.fn();

    await isStudent(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);

    expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "This is protected Route, Only For Students"
    });

    expect(next).not.toHaveBeenCalled();
});

test("should allow Admin to access admin route  :",async()=>{
    const req = {
        user:{
            id:"admin1234",
            accountType:"Admin"
        }
    };

    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    await isAdmin(req,res,next)

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
});

test("should reject Student to access the admin route:", async()=>{
    const req = {
        user:{
            id:"student1234",
            accountType:"Student"
        }
    };

    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    await isAdmin(req,res,next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
        success:false,
        message:"This Route is Protected for only Admin"
    });
    expect(next).not.toHaveBeenCalled();
});

test("should reject Instructor from accessing admin route", () => {
    const req = {
        user: {
            id: "instructor123",
            accountType: "Instructor"
        }
    };

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };

    const next = jest.fn();

    isAdmin(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
});
test("should allow Instructor to access instructor route", () => {

    const req = {
        user: {
            id: "instructor123",
            accountType: "Instructor"
        }
    };

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };

    const next = jest.fn();

    isInstructor(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
});


test("should reject Student from accessing instructor route", () => {

    const req = {
        user: {
            id: "student123",
            accountType: "Student"
        }
    };

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };

    const next = jest.fn();

    isInstructor(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);

    expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "The Route Is Only For Instructor"
    });

    expect(next).not.toHaveBeenCalled();
});

test("should reject expired token", async()=>{
    JWT.verify.mockImplementation(()=>{
        throw new Error("jwt expired");
    });

    const req ={
        header:{
            authorization:"Bearer Token expired"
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
        message:"Authentication token missing"
    });
    expect(next).not.toHaveBeenCalled();
});

test("should return 401 when the when user is not authenticated",()=>{
    const req = {};
    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    isAdmin(req,res,next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
        success:false,
        message:"Authentication Required",
    });
    expect(next).not.toHaveBeenCalled();
});

test("should return 403 when user is not a Admin", ()=>{
    const req = {
        user:{
            id:"instructor123",
            accountType:"Instructor"
        }
    };

    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    isAdmin(req,res,next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
        success:false,
        message:"This Route is Protected for only Admin"
    });
    expect(next).not.toHaveBeenCalled();
});

test("should reject Admin from accessing student route", () => {
    const req = {
        user: {
            id: "admin123",
            accountType: "Admin"
        }
    };

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };

    const next = jest.fn();

    isStudent(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);

    expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "This is protected Route, Only For Students"
    });

    expect(next).not.toHaveBeenCalled();
});

test("should reject 401 when req.user is missing in student route",()=>{
    const req ={};

    const res = {
        status:jest.fn().mockReturnThis(),
        json:jest.fn()
    };

    const next = jest.fn();
    isStudent(req,res,next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
        success:false,
        message:"Authentication Required"
    });
    expect(next).not.toHaveBeenCalled();
});
})