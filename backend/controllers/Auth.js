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
    // Fetch email from request body
    const { email } = req.body;

    // Check if user already exists in database
    const userExist = await User.findOne({ email });

    // Send response if user exists
    if (userExist) {
      return res.status(400).json({
        success: false,
        message: "User Already Exists",
      });
    }

    // Generate 6-digit numeric OTP
    let otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    console.log("OTP Generated:", otp);

    // Ensure OTP is unique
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

    // Create entry in MongoDB
    const otpBody = await OTP.create(otpPayload);
    console.log(otpBody);

    // Return successful response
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
    // Fetch user details from request body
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

    // Validate required user input fields (contactNumber is optional)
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

    // Match password and confirmPassword fields
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and Confirm Password Do Not Match",
      });
    }

    // Check if user is already registered
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({
        success: false,
        message: "User Is Already Registered",
      });
    }

    // Find the most recent OTP for the email
    const recentOtp = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);
    console.log("Recent OTP:", recentOtp);

    // Validate recent OTP
    if (recentOtp.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No OTP Found",
      });
    } else if (String(otp) !== String(recentOtp[0].otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Profile entry in DB
    const profileDetails = await Profile.create({
      gender: null,
      dateOfBirth: null,
      about: null,
      contactNumber: contactNumber || null,
    });

    // Create User entry in DB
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

    // Send success response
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
    // Fetch data from request body
    const { email, password } = req.body;

    // Validate data
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All Fields Are Required",
      });
    }

    // Check if user exists
    const user = await User.findOne({ email }).populate("additionalDetails");
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User is not Registered, please Sign Up first",
      });
    }

    // Generate JWT after password matching
    if (await bcrypt.compare(password, user.password)) {
      const payload = {
        email: user.email,
        id: user._id,
        accountType: user.accountType,
      };

      const token = jwt.sign(
        payload,
        process.env.JWT_SECRET || process.env.JWT_SECRETE,
        {
          expiresIn: "2h",
        }
      );

      user.token = token;
      user.password = undefined;

      // Set cookie and send response
      const options = {
        expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        httpOnly: true,
      };

      return res.cookie("token", token, options).status(200).json({
        success: true,
        token,
        user,
        message: "Logged in Successfully",
      });
    } else {
      return res.status(401).json({
        success: false,
        message: "Password is Incorrect",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Login Failed, Please Try Again Later",
    });
  }
};

// Change Password function
exports.changePassword = async (req, res) => {
  try {
    // Fetch data from request body
    const { oldPassword, newPassword, confirmNewPassword } = req.body;

    // Check all input fields are filled
    if (!oldPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({
        success: false,
        message: "Please Fill All Details",
      });
    }

    // Check new password and confirm password match
    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({
        success: false,
        message: "New Password and Confirm Password Do Not Match",
      });
    }

    // Find user
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(403).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare old password
    const isPasswordCorrect = await bcrypt.compare(oldPassword, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({
        success: false,
        message: "Old Password is Not Correct",
      });
    }

    // Hash and update new password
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
