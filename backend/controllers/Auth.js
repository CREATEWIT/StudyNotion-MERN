
const User = require("../models/User");
const OTP = require("../models/OTP");
const bcrypt = require("bcrypt");
const otpGenerator = require("otp-generator");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const Profile = require("../models/Profile");

// Send OTP function
exports.sendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({
                success: false,
                message: "User Already Exists",
            });
        }

        let otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });

        console.log("OTP Generated:", otp);

        let result = await OTP.findOne({ otp });

        while (result) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false,
            });

            result = await OTP.findOne({ otp });
        }

        const otpPayload = { email, otp };

        await OTP.create(otpPayload);

        return res.status(200).json({
            success: true,
            message: "OTP Sent Successfully",
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// SignUp function
exports.signUp = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            accountType,
            confirmPassword,
            contactNumber,
            otp,
        } = req.body;

        if (
            !email ||
            !firstName ||
            !lastName ||
            !password ||
            !confirmPassword ||
            !accountType ||
            !otp
        ) {
            return res.status(400).json({
                success: false,
                message: "All Fields Are Required",
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and Confirm Password Do Not Match",
            });
        }

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({
                success: false,
                message: "User Is Already Registered",
            });
        }

        const recentOtp = await OTP.find({ email })
            .sort({ createdAt: -1 })
            .limit(1);

        if (recentOtp.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No OTP Found",
            });
        }

        if (String(otp) !== String(recentOtp[0].otp)) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const profileDetails = await Profile.create({
            gender: null,
            dateOfBirth: null,
            about: null,
            contactNumber: contactNumber || null,
        });

        const user = await User.create({
            firstName,
            lastName,
            email,
            contactNumber: contactNumber || null,
            password: hashedPassword,
            accountType,
            additionalDetails: profileDetails._id,
            image: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
                `${firstName} ${lastName}`
            )}`,
        });

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            user,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "User Cannot Be Registered. Please try again later",
        });
    }
};


// Login function
exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All Fields Are Required",
            });
        }

        const user = await User.findOne({ email })
            .populate("additionalDetails");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User is not Registered, please Sign Up first",
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Password is Incorrect",
            });
        }

        const payload = {
            email: user.email,
            id: user._id,
            accountType: user.accountType,
        };

        // Generate JWT
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const token = jwt.sign(payload, secret, {
            expiresIn: "2h",
        });

        user.token = token;
        user.password = undefined;

        // Production cookie settings
        const options = {
            expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        };

        return res.cookie("token", token, options).status(200).json({
            success: true,
            token,
            user,
            message: "Logged in Successfully",
        });

    } catch (error) {
        console.log("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Login Failed, Please Try Again Later",
        });
    }
};


// Change Password function
exports.changePassword = async (req, res) => {
    try {
        const {
            oldPassword,
            newPassword,
            confirmNewPassword,
        } = req.body;

        if (!oldPassword || !newPassword || !confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: "Please Fill All Details",
            });
        }

        if (newPassword !== confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: "New Password and Confirm Password Do Not Match",
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(403).json({
                success: false,
                message: "User not found",
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            oldPassword,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Old Password is Not Correct",
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password Changed Successfully",
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Something Went Wrong, Please Try Again Later",
        });
    }
};
