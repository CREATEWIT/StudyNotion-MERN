
const { instance } = require("../config/razorpay");
const User = require("../models/User");
const Course = require("../models/Course");
const mailSender = require("../utils/mailSender");
const mongoose = require("mongoose");
const crypto = require("crypto");
const { paymentSuccessEmail } = require("../utils/mailtemplate.js");

// ==========================================
// 1. CAPTURE PAYMENT AND CREATE RAZORPAY ORDER
// ==========================================

exports.capturePayment = async (req, res) => {
    try {
        const { courses } = req.body;
        const userId = req.user.id;

        // Validate courses array
        if (!Array.isArray(courses) || courses.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide course IDs",
            });
        }

        // Validate course IDs
        if (!courses.every((id) => mongoose.Types.ObjectId.isValid(id))) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID",
            });
        }

        // Prevent duplicate course IDs
        const uniqueCourses = [...new Set(courses.map(String))];

        let totalAmount = 0;

        // Find courses and calculate total amount
        for (const courseId of uniqueCourses) {
            const course = await Course.findById(courseId);

            if (!course) {
                return res.status(404).json({
                    success: false,
                    message: "Course not found",
                });
            }

            // Check existing enrollment
            const isAlreadyEnrolled = course.studentEnrolled.some(
                (studentId) =>
                    studentId.toString() === userId.toString()
            );

            if (isAlreadyEnrolled) {
                return res.status(409).json({
                    success: false,
                    message: `Already enrolled in ${course.courseName}`,
                });
            }

            const price = Number(course.price);
            console.log("price is this ",price);
            if (!Number.isFinite(price) || price <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid course price",
                });
            }

            totalAmount += price;
        }

        // Create Razorpay order
        const options = {
            amount: Math.round(totalAmount * 100),
            currency: "INR",
            receipt: crypto.randomUUID(),
            notes: {
                courses: JSON.stringify(uniqueCourses),
                userId: userId.toString(),
            },
        };

        const paymentResponse = await instance.orders.create(options);

        return res.status(200).json({
            success: true,
            message: "Order created successfully",
            order: paymentResponse,
        });

    } catch (error) {
        console.log("Capture Payment Error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not initiate order",
        });
    }
};


// ==========================================
// 2. VERIFY PAYMENT
// ==========================================

exports.verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        const userId = req.user.id;

        // Validate request
        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment details are missing",
            });
        }

        // Generate expected signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(body)
            .digest("hex");

        // Compare signatures safely
        const expectedBuffer = Buffer.from(expectedSignature, "hex");
        const receivedBuffer = Buffer.from(razorpay_signature, "hex");

        if (
            expectedBuffer.length !== receivedBuffer.length ||
            !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature",
            });
        }

        // Fetch original order and payment from Razorpay
        const [order, payment] = await Promise.all([
            instance.orders.fetch(razorpay_order_id),
            instance.payments.fetch(razorpay_payment_id),
        ]);

        // Verify payment belongs to this order
        if (
            payment.order_id !== razorpay_order_id ||
            order.id !== razorpay_order_id
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment order mismatch",
            });
        }

        // Verify payment status
        if (payment.status !== "captured") {
            return res.status(400).json({
                success: false,
                message: "Payment is not captured",
            });
        }

        // Verify amount and currency
        if (
            payment.amount !== order.amount ||
            payment.currency !== order.currency ||
            order.currency !== "INR"
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment amount or currency mismatch",
            });
        }

        // Get original purchase information from Razorpay order
        const purchasedUserId = order.notes.userId;

        let purchasedCourses;

        try {
            purchasedCourses = JSON.parse(order.notes.courses);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Invalid order course information",
            });
        }

        // Verify order belongs to logged-in user
        if (purchasedUserId !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "This order does not belong to you",
            });
        }

        if (
            !Array.isArray(purchasedCourses) ||
            purchasedCourses.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid purchased courses",
            });
        }

        // Enroll student in purchased courses
        await enrolledStudents(purchasedCourses, userId);

        return res.status(200).json({
            success: true,
            message: "Payment verified and student enrolled successfully",
        });

    } catch (error) {
        console.log("Verify Payment Error:", error);

        return res.status(500).json({
            success: false,
            message: "Payment verification or enrollment failed",
        });
    }
};


// ==========================================
// 3. ENROLL STUDENT IN COURSES
// ==========================================

const enrolledStudents = async (courses, userId) => {

    if (!courses || !userId) {
        throw new Error("Please provide courses and userId");
    }

    // Find student
    const student = await User.findById(userId);

    if (!student) {
        throw new Error("Student not found");
    }

    // Process each purchased course
    for (const courseId of courses) {

        // Find course and enroll student
        const enrolledCourse = await Course.findOneAndUpdate(
            { _id: courseId },
            {
                $addToSet: {
                    studentEnrolled: userId,
                },
            },
            { new: true }
        );

        if (!enrolledCourse) {
            throw new Error("Course not found");
        }

        // Add course to student's enrolled courses
        await User.findByIdAndUpdate(
            userId,
            {
                $addToSet: {
                    courses: courseId,
                },
            },
            { new: true }
        );

        // Send enrollment confirmation email
       // Send enrollment confirmation email
try {
    const emailResponse = await mailSender(
        student.email,
        `Congratulations ${student.firstName}, you are enrolled in ${enrolledCourse.courseName}.`,
        `Successfully Enrolled into ${enrolledCourse.courseName}`
    );

    console.log("Enrollment email sent:", emailResponse);

} catch (emailError) {
    console.log("Email sending failed:", emailError);
}
    }

    return true;
};



exports.sendPaymentSuccessEmail = async (req, res) => {
    try {
        const { orderId, paymentId, amount } = req.body;
        const userId = req.user.id;

        if (
            !orderId ||
            !paymentId ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment details",
            });
        }

        const enrolledStudent = await User.findById(userId);

        if (!enrolledStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

    await mailSender(
    enrolledStudent.email,
    paymentSuccessEmail(
        enrolledStudent.firstName,
        Number(amount) / 100,
        orderId,
        paymentId
    ),
    "Payment Received"
);

        return res.status(200).json({
            success: true,
            message: "Payment receipt email sent successfully",
        });

    } catch (error) {
        console.error("Payment Success Email Error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not send payment email",
        });
    }
};
