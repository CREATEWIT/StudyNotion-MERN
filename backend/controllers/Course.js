const User = require("../models/User");
const Category = require("../models/Category");
const Course = require("../models/Course");
const {uploadImageToCloudinary} = require("../utils/imageUploader");
const Section = require("../models/Section");
const SubSection = require("../models/SubSection");
const mongoose = require("mongoose");
const CourseProgress = require("../models/CourseProgress");

//Create Course Handler Function
exports.createCourse = async(req,res) =>{
    try{
        //fetch data from user
        const {courseName, courseDetails,whatYouWillYouLearn,price,Category: categoryId,} = req.body;

        //fetch thumbnail
        const thumbnail = req.files?.thumbnailImage;
        if (!thumbnail) {
        return res.status(400).json({
        success: false,
        message: "Thumbnail file is missing",
    });
}

        //validation
        if (!courseName || !courseDetails || !whatYouWillYouLearn || price === undefined || price === "" || !categoryId || !thumbnail) {
        return res.status(400).json({
        success: false,
        message: "All fields are required",
        });
        }
        //check for instructor
        const userId = req.user.id;
        const instructorDetails = await User.findById(userId);
        console.log("instructor Details : ", instructorDetails);
        if(!instructorDetails){
            return res.status(404).json({
                success : false,
                message : "instructor Details not found",
            });
        }

        //check given tag is valid or not
        const CategoryDetails = await Category.findById(categoryId);
        if(!CategoryDetails){
            return res.status(404).json({
                success : false,
                message : "Category Details Not Found",
            });
        }

        //uploadImage TO Cloudinary
        const thumbnailImage = await uploadImageToCloudinary(thumbnail,process.env.FOLDER_NAME);

        //create User Entry In DB
        const newCourse = await Course.create({
    courseName,
    courseDetails,
    whatYouWillYouLearn,
    price,
    courseInstructor: [instructorDetails._id],
    category: CategoryDetails._id,
    tag: [CategoryDetails.name],
    thumbnail: thumbnailImage.secure_url,
});

        //add course Schema in user Schema
        await User.findByIdAndUpdate(
    instructorDetails._id,
    {
        $push: {
            courses: newCourse._id,
        }},
    { returnDocument: "after" }
    );

        //add course entry in Tag
    await Category.findByIdAndUpdate(
    CategoryDetails._id,
    { $push: { courses: newCourse._id } },
    { returnDocument: "after" }
);

    //return successfully
    return res.status(201).json({
    success: true,
    message: "Course created successfully",
    data: newCourse,
});

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "Failed To Create Course",
            error : error.message,
        });

    }
}

//ShowAllCourse Handler
exports.showAllCourses = async(req,res) =>{
    try{
        const allCourse = await Course.find({},{
            courseName : true,
            price : true,
            thumbnail : true,
            courseInstructor : true,
            ratingAndReview : true,
            studentEnrolled : true,
        }).populate("courseInstructor")
        .exec();

        return res.status(200).json({
            success : true,
            message : "Data for All Courses Successfully",
            data : allCourse,
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "Cannot fetch course data",
            error : error.message,
        });
    }
}


//getCourseDetails
exports.getCourseDetails = async (req, res) => {
    try {
        const { courseId } = req.body;

        const courseDetails = await Course.findById(courseId)
            .populate({
                path: "courseInstructor",
                populate: {
                    path: "additionalDetails",
                },
            })
            //.populate("ratingAndReview")
            .populate("category")
            .populate({
                path: "courseContent",
                populate: {
                    path: "subSection",
                },
            });

        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: `Could not find course with ID: ${courseId}`,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course details fetched successfully",
            data: courseDetails,
        });
    } catch (error) {
        console.error("Get Course Details Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// Edit Course Handler
exports.editCourse = async (req, res) => {
    try {
        const { courseId, status } = req.body;

        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: "Course ID is required",
            });
        }

        if (!["Draft", "Published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course status",
            });
        }

        const userId = req.user.id;

        const updatedCourse = await Course.findOneAndUpdate(
            {
                _id: courseId,
                courseInstructor: userId,
            },
            {
                status: status,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                success: false,
                message: "Course not found or you are not authorized",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            data: updatedCourse,
        });

    } catch (error) {
        console.error("EDIT COURSE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update course",
            error: error.message,
        });
    }
};


// Get all courses created by the logged-in instructor
exports.getInstructorCourses = async (req, res) => {
    try {
        // Get instructor ID from authentication middleware
        const instructorId = req.user.id;

        // Fetch instructor courses
        const instructorCourses = await Course.find({
            courseInstructor: instructorId,
        })
            .populate("category")
            .populate("courseContent")
            .sort({ _id: -1 });

        return res.status(200).json({
            success: true,
            message: "Instructor courses fetched successfully",
            data: instructorCourses,
        });

    } catch (error) {
        console.error("GET INSTRUCTOR COURSES ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch instructor courses",
            error: error.message,
        });
    }
};

// Delete Course Handler

exports.deleteCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user.id;

        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: "Course ID is required",
            });
        }

         // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID",
            });
        }

        // 1. Verify course ownership
        const course = await Course.findOne({
            _id: courseId,
            courseInstructor: userId,
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found or unauthorized",
            });
        }

        // 2. Get all section IDs
        const sectionIds = course.courseContent || [];

        // 3. Find all sections and collect subsection IDs
        const sections = await Section.find({
            _id: { $in: sectionIds },
        });

        const subSectionIds = sections.flatMap(
            (section) => section.subSection || []
        );

        // 4. Delete all subsections
        if (subSectionIds.length > 0) {
            await SubSection.deleteMany({
                _id: { $in: subSectionIds },
            });
        }

        // 5. Delete all sections
        if (sectionIds.length > 0) {
            await Section.deleteMany({
                _id: { $in: sectionIds },
            });
        }

        // 6. Remove course from instructor
        await User.findByIdAndUpdate(userId, {
            $pull: { courses: courseId },
        });

        // 7. Remove course from category
        await Category.findByIdAndUpdate(course.category, {
            $pull: { courses: courseId },
        });

        // 8. Delete course
        await Course.findByIdAndDelete(courseId);

        return res.status(200).json({
            success: true,
            message: "Course and related content deleted successfully",
        });

    } catch (error) {
        console.error("DELETE COURSE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete course",
            error: error.message,
        });
    }
};



exports.getFullCourseDetails = async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user.id;

        if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: "Valid Course ID is required",
            });
        }

        // Find course
        const courseDetails = await Course.findById(courseId)
            .populate({
                path: "courseInstructor",
                populate: {
                    path: "additionalDetails",
                },
            })
            .populate("category")
            .populate({
                path: "courseContent",
                populate: {
                    path: "subSection",
                },
            });

        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        // Verify student enrollment
        const isEnrolled = courseDetails.studentEnrolled.some(
            (studentId) => studentId.toString() === userId.toString()
        );

        if (!isEnrolled) {
            return res.status(403).json({
                success: false,
                message: "You are not enrolled in this course",
            });
        }

        // Fetch student progress
        const courseProgress = await CourseProgress.findOne({
            courseID: courseId,
            userId: userId,
        });

        const completedVideos =
            courseProgress?.completedVideo || [];

        return res.status(200).json({
            success: true,
            message: "Full course details fetched successfully",
            data: {
                courseDetails,
                completedVideos,
            },
        });

    } catch (error) {
        console.error("GET FULL COURSE DETAILS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch full course details",
            error: error.message,
        });
    }
};


exports.getInstructorCourseDetails = async (req, res) => {
    try {
        const { courseId } = req.body;
        const instructorId = req.user.id;

        if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: "Valid Course ID is required",
            });
        }

        const courseDetails = await Course.findOne({
            _id: courseId,
            courseInstructor: instructorId,
        })
            .populate({
                path: "courseInstructor",
                populate: {
                    path: "additionalDetails",
                },
            })
            .populate("category")
            .populate({
                path: "courseContent",
                populate: {
                    path: "subSection",
                },
            });

        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "Course not found or unauthorized",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Instructor course details fetched successfully",
            data: courseDetails,
        });

    } catch (error) {
        console.error("GET INSTRUCTOR COURSE DETAILS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch instructor course details",
            error: error.message,
        });
    }
};




exports.updateCourseProgress = async (req, res) => {
    try {
        const { courseId, subSectionId } = req.body;
        const userId = req.user.id;

        if (!courseId || !subSectionId) {
            return res.status(400).json({
                success: false,
                message: "Course ID and subsection ID are required",
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(courseId) ||
            !mongoose.Types.ObjectId.isValid(subSectionId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid course or subsection ID",
            });
        }

        // Fetch course and populate sections.
        const course = await Course.findById(courseId).populate({
            path: "courseContent",
            populate: {
                path: "subSection",
            },
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        // Verify that the student is enrolled.
        const isEnrolled = course.studentEnrolled.some(
            (studentId) => studentId.toString() === userId.toString()
        );

        if (!isEnrolled) {
            return res.status(403).json({
                success: false,
                message: "You are not enrolled in this course",
            });
        }

        // Verify lecture belongs to the course.
        const lectureExists = course.courseContent.some((section) =>
            section.subSection.some(
                (lecture) => lecture._id.toString() === subSectionId
            )
        );

        if (!lectureExists) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found in this course",
            });
        }

        // Create or update student progress.
        const progress = await CourseProgress.findOneAndUpdate(
            {
                courseID: courseId,
                userId: userId,
            },
            {
                $addToSet: {
                    completedVideo: subSectionId,
                },
            },
            {
                new: true,
                upsert: true,
                setDefaultsOnInsert: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Lecture marked as completed",
            completedVideos: progress.completedVideo,
        });

    } catch (error) {
        console.error("UPDATE COURSE PROGRESS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update course progress",
            error: error.message,
        });
    }
};
