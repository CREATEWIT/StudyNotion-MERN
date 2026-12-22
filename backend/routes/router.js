const express = require("express");
const router = express.Router();
const { auth, isInstructor,isStudent } = require("../middlewares/auth");

const { sendOTP, signUp, Login, changePassword } = require("../controllers/Auth");
const { createCourse, showAllCourses, getCourseDetails, editCourse,  getInstructorCourses,deleteCourse,getFullCourseDetails, getInstructorCourseDetails, updateCourseProgress} = require("../controllers/Course");
const { createSection, updateSection, deleteSection } = require("../controllers/Section");
const { createSubSection, updateSubSection, deleteSubSection } = require("../controllers/SubSection");
const { updateDisplayPicture, updateProfile, deleteProfile, getAllUserProfile, instructorDashboard} = require("../controllers/Profile");
const { resetPasswordToken, resetPassword } = require("../controllers/ResetPassword");
const { creteRating, getAverageRating, getAllRatingAndReview } = require("../controllers/RatingAndReview");
const { capturePayment, verifyPayment , sendPaymentSuccessEmail,} = require("../controllers/Payments");
const { createCategory, showAllCategory, categoryPageDetails } = require("../controllers/Category");
const {getEnrolledCourses,} = require("../controllers/Profile");

// ==================== AUTH ROUTES ====================
router.post("/auth/sendotp", sendOTP);
router.post("/auth/signup", signUp);
router.post("/auth/login", Login);
router.post("/auth/changepassword", auth, changePassword);
router.post("/auth/reset-password-token", resetPasswordToken);
router.post("/auth/reset-password", resetPassword);

// ==================== PROFILE ROUTES ====================
router.put("/profile/updateDisplayPicture", auth, updateDisplayPicture);
router.put("/profile/updateProfile", auth, updateProfile);
router.delete("/profile/deleteProfile", auth, deleteProfile);
router.get("/profile/getUserDetails", auth, getAllUserProfile);
router.get("/profile/getEnrolledCourses", auth, getEnrolledCourses);
router.get("/profile/instructorDashboard",auth,isInstructor,instructorDashboard);

// ==================== COURSE & CATEGORY ROUTES ====================
router.post("/course/createCourse", auth, createCourse);
router.post("/course/editCourse", auth, editCourse);
router.get("/course/getAllCourses", showAllCourses);
router.delete("/course/deleteCourse", auth, deleteCourse);
router.get("/course/getInstructorCourses",auth,getInstructorCourses);
router.post("/course/getCourseDetails", getCourseDetails);
router.post(
    "/course/getInstructorCourseDetails",
    auth,
    isInstructor,
    getInstructorCourseDetails
);
router.post(
    "/course/updateCourseProgress",
    auth,
    isStudent,
    updateCourseProgress
);
router.post("/course/getFullCourseDetails",auth,getFullCourseDetails);
router.post("/course/addSection", auth, createSection);
router.put("/course/updateSection", auth, updateSection);
router.delete("/course/deleteSection", auth, deleteSection);
router.post("/course/addSubSection", auth, createSubSection);
router.put("/course/updateSubSection", auth, updateSubSection);
router.delete("/course/deleteSubSection", auth, deleteSubSection);
router.post("/course/createCategory", auth, createCategory);
router.get("/course/showAllCategories", showAllCategory);
router.post("/course/getCategoryPageDetails", categoryPageDetails);

// ==================== RATING & REVIEW ROUTES ====================
router.post("/course/createRating", auth, creteRating);
router.post("/course/getAverageRating", getAverageRating);
router.get("/course/getReviews", getAllRatingAndReview);

// ==================== PAYMENT ROUTES ====================
router.post("/course/capturePayment", auth,isStudent, capturePayment);
router.post("/course/verifyPayment", auth,isStudent, verifyPayment);
router.post("/course/sendPaymentSuccessEmail",auth,isStudent,sendPaymentSuccessEmail);

module.exports = router;
