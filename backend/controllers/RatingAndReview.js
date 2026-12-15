
const mongoose = require("mongoose");
const RatingAndReview = require("../models/ratingAndReview");
const Course = require("../models/Course");

// Create Rating And Review Handler
exports.creteRating = async (req, res) => {
    try {
        const userId = req.user.id;

        const { rating, review, courseId } = req.body;

        // Validate required fields
        if (!rating || !review || !courseId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        // Validate Course ID
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID",
            });
        }

        // Validate rating
        const numericRating = Number(rating);

        if (
            !Number.isFinite(numericRating) ||
            numericRating < 1 ||
            numericRating > 5
        ) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5",
            });
        }

        // Check whether student is enrolled
        const ratingDetails = await Course.findOne({
            _id: courseId,
            studentEnrolled: userId,
        });

        if (!ratingDetails) {
            return res.status(404).json({
                success: false,
                message: "Student is not enrolled in this course",
            });
        }

        // Check whether user already reviewed the course
        const alreadyReview = await RatingAndReview.findOne({
            user: userId,
            course: courseId,
        });

        if (alreadyReview) {
            return res.status(403).json({
                success: false,
                message: "This course is already reviewed by the user",
            });
        }

        // Create rating and review
        const ratingReview = await RatingAndReview.create({
            rating: numericRating,
            review: review.trim(),
            user: userId,
            course: courseId,
        });

        // Update course with rating and review ID
        await Course.findByIdAndUpdate(
            courseId,
            {
                $push: {
                    ratingAndReview: ratingReview._id,
                },
            },
            {
                new: true,
            }
        );

        // Return success response
        return res.status(201).json({
            success: true,
            message: "Rating and review created successfully",
            data: ratingReview,
        });

    } catch (error) {
        console.error("CREATE RATING ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create rating and review",
            error: error.message,
        });
    }
};


// Get Average Rating
exports.getAverageRating = async (req, res) => {
    try {
        const { courseId } = req.body;

        // Validate Course ID
        if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: "Valid course ID is required",
            });
        }

        // Calculate average rating
        const result = await RatingAndReview.aggregate([
            {
                $match: {
                    course: new mongoose.Types.ObjectId(courseId),
                },
            },
            {
                $group: {
                    _id: null,
                    averageRating: {
                        $avg: "$rating",
                    },
                    totalReviews: {
                        $sum: 1,
                    },
                },
            },
        ]);

        // Return average rating
        return res.status(200).json({
            success: true,
            averageRating: result[0]?.averageRating || 0,
            totalReviews: result[0]?.totalReviews || 0,
        });

    } catch (error) {
        console.error("AVERAGE RATING ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to calculate average rating",
            error: error.message,
        });
    }
};


// Get All Rating And Reviews
exports.getAllRatingAndReview = async (req, res) => {
    try {
        const allReview = await RatingAndReview.find({})
            .sort({ rating: -1 })
            .populate({
                path: "user",
                select: "firstName lastName email image",
            })
            .populate({
                path: "course",
                select: "courseName",
            })
            .exec();

        return res.status(200).json({
            success: true,
            message: "All reviews fetched successfully",
            data: allReview,
        });

    } catch (error) {
        console.error("GET ALL REVIEWS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch reviews",
            error: error.message,
        });
    }
};
