
const JWT = require("jsonwebtoken");
require("dotenv").config();

// Authentication middleware
exports.auth = async (req, res, next) => {
    try {
        // Extract token safely
        const authHeader = req.headers?.authorization;

        let token = req.cookies?.token || req.body?.token;

        if (!token && authHeader?.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token missing",
            });
        }

        // Verify token
        const decoded = JWT.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach decoded payload to request
        req.user = decoded;

        if (!req.user.id) {
            return res.status(401).json({
                success: false,
                message: "Token does not contain a user ID",
            });
        }

        return next();
    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};


//isStudent
exports.isStudent = (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication Required"
            });
        }

        if (req.user.accountType !== "Student") {
            return res.status(403).json({
                success: false,
                message: "This is protected Route, Only For Students"
            });
        }

        return next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User Role Cannot Be Verified, Please Try Again Later"
        });
    }
};

//isAdmin Route
exports.isAdmin = (req,res,next) =>{
    try{

        if(!req.user){
            return res.status(401).json({
            success: false,
            message: "Authentication Required"
        });
        }
        if(req.user.accountType !== "Admin"){
            return res.status(403).json({
                success : false,
                message : "This Route is Protected for only Admin",
            });
        }
        return next()

    }catch(error){
        return res.status(500).json({
            success : false,
            message : "User Role Can Not Be verified,Please Try Again Later",
        });

    }
}
//Instructor Route
exports.isInstructor = (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication Required"
            });
        }

        if (req.user.accountType !== "Instructor") {
            return res.status(403).json({
                success: false,
                message: "The Route Is Only For Instructor"
            });
        }

        return next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User Role Cannot Be Verified, Please Try Again Later"
        });
    }
};