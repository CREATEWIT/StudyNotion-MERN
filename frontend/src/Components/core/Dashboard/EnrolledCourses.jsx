
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { getUserEnrolledCourses } from "../../../services/operations/profileAPI.js";
import { useNavigate } from "react-router-dom";

const EnrolledCourses = () => {
    const { token } = useSelector((state) => state.auth);

    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const getEnrolledCourses = async () => {
        try {
            setLoading(true);

            const response = await getUserEnrolledCourses(token);

            setEnrolledCourses(
                Array.isArray(response) ? response : []
            );
        } catch (error) {
            console.error("Unable to fetch enrolled courses:", error);
            setEnrolledCourses([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            getEnrolledCourses();
        }
    }, [token]);

    if (loading) {
        return (
            <div className="text-center text-white p-6">
                Loading enrolled courses...
            </div>
        );
    }

    if (!enrolledCourses.length) {
        return (
            <div className="text-center text-white p-6">
                <h2 className="text-2xl font-semibold">
                    Enrolled Courses
                </h2>
                <p className="mt-4">
                    You have not enrolled in any courses yet.
                </p>
            </div>
        );
    }

    return (
        <div className="p-6 text-white">

            <h2 className="text-2xl font-semibold mb-6">
                Enrolled Courses
            </h2>

            {/* Table Header */}
            <div className="hidden md:grid grid-cols-3 gap-4 border-b border-gray-600 pb-3 mb-4">
                <p>Course Name</p>
                <p>Duration</p>
                <p>Progress</p>
            </div>

            {/* Enrolled Course Cards */}
            <div className="space-y-5">

                {enrolledCourses.map((course, index) => {
                    const progress = Math.min(
                        100,
                        Math.max(0, Number(course.progressPercentage) || 0)
                    );

                    return (
                        <div
                            key={course._id || index}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center border-b border-gray-700 pb-5"
                        >

                            {/* Course Information */}
                            <div className="flex items-center gap-4 cursor-pointer"
                                onClick={()=>{
                                    navigate(
                                        `/view-course/${course?._id}/section/${course.courseContent?.[0]?._id}/sub-section/${course?.courseContent?.[0]?.subSection?.[0]?._id}`
                                    );
                                }}>

                                <img
                                    src={course.thumbnail}
                                    alt={course.courseName}
                                    className="w-20 h-16 object-cover rounded-md"
                                />

                                <div>
                                    <p className="font-semibold">
                                        {course.courseName}
                                    </p>

                                    <p className="text-sm text-gray-400">
                                        {course.courseDescription}
                                    </p>
                                </div>

                            </div>

                            {/* Course Duration */}
                            <div className="text-sm text-gray-300">
                                {course.totalDuration ||
                                    course.totalDescription ||
                                    "Not available"}
                            </div>

                            {/* Course Progress */}
                            <div>

                                <p className="text-sm mb-2">
                                    Progress: {progress}%
                                </p>

                                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">

                                    <div
                                        className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                                        style={{
                                            width: `${progress}%`
                                        }}
                                    />

                                </div>

                            </div>

                        </div>
                    );
                })}

            </div>

        </div>
    );
};

export default EnrolledCourses;
