
const mongoose = require("mongoose");

const courseProgressSchema = new mongoose.Schema({
    courseID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true,
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    completedVideo: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sub_Section",
        },
    ],
});

// One progress document per student per course.
courseProgressSchema.index(
    { courseID: 1, userId: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    "CourseProgress",
    courseProgressSchema
);
