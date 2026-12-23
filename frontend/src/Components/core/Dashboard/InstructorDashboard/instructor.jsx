
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchInstructorCourses } from "../../../../services/operations/courseDetailsAPI.js"; 
import { getInstructorData } from "../../../../services/operations/profileAPI.js";
import InstructorChart from "./InstructorChart.jsx";

const Instructor = () => {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);

    const [loading, setLoading] = useState(true);
    const [instructorData, setInstructorData] = useState([]);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const getCourseDataWithStats = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);

                const [instructorApiData, result] = await Promise.all([
                    getInstructorData(token),
                    fetchInstructorCourses(token),
                ]);

                setInstructorData(
                    Array.isArray(instructorApiData)
                        ? instructorApiData
                        : []
                );

                setCourses(
                    Array.isArray(result) ? result : []
                );

            } catch (error) {
                console.error("Error fetching instructor data:", error);
            } finally {
                setLoading(false);
            }
        };

        getCourseDataWithStats();
    }, [token]);

    const totalAmount = instructorData.reduce(
        (acc, curr) =>
            acc + (Number(curr.totalAmountGenerated) || 0),
        0
    );

    const totalStudents = instructorData.reduce(
        (acc, curr) =>
            acc + (Number(curr.totalStudentsEnrolled) || 0),
        0
    );

    if (loading) {
        return (
            <div className="grid min-h-[300px] place-items-center text-white">
                Loading instructor dashboard...
            </div>
        );
    }

    return (
        <div className="text-white">

            {/* Welcome section */}
            <div className="mb-8">
                <h1 className="text-3xl font-semibold">
                    Hi {user?.firstName || "Instructor"} 👋
                </h1>

                <p className="mt-2 text-richblack-300">
                    Let's start something new
                </p>
            </div>

            {courses.length > 0 ? (
                <>
                    {/* Chart and statistics */}
                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">

                        <InstructorChart courses={instructorData} />

                        <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-6">
                            <h2 className="mb-6 text-xl font-semibold">
                                Statistics
                            </h2>

                            <div className="space-y-6">

                                <div>
                                    <p className="text-sm text-richblack-300">
                                        Total Courses
                                    </p>
                                    <p className="mt-1 text-3xl font-bold">
                                        {courses.length}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-richblack-300">
                                        Total Students
                                    </p>
                                    <p className="mt-1 text-3xl font-bold">
                                        {totalStudents}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-richblack-300">
                                        Estimated Course Revenue
                                    </p>
                                    <p className="mt-1 text-3xl font-bold">
                                        ₹{totalAmount.toLocaleString("en-IN")}
                                    </p>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Your courses */}
                    <div className="mt-8 rounded-xl border border-richblack-700 bg-richblack-800 p-6">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-semibold">
                                Your Courses
                            </h2>

                            <Link
                                to="/dashboard/my-courses"
                                className="text-sm font-semibold text-yellow-50 hover:underline"
                            >
                                View All
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                            {courses.slice(0, 3).map((course) => (
                                <div
                                    key={course._id}
                                    className="overflow-hidden rounded-lg border border-richblack-700 bg-richblack-900"
                                >
                                    <img
                                        src={course.thumbnail}
                                        alt={course.courseName}
                                        className="h-44 w-full object-cover"
                                    />

                                    <div className="p-4">
                                        <h3 className="line-clamp-2 font-semibold">
                                            {course.courseName}
                                        </h3>

                                        <div className="mt-3 flex items-center justify-between text-sm text-richblack-300">
                                            <span>
                                                {course.studentEnrolled?.length || 0} Students
                                            </span>

                                            <span>
                                                ₹{Number(course.price || 0).toLocaleString("en-IN")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                </>
            ) : (
                <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-8 text-center">
                    <p className="mb-4 text-richblack-200">
                        You have not created any courses yet.
                    </p>

                    <Link
                        to="/dashboard/addCourse"
                        className="inline-block rounded-lg bg-yellow-50 px-5 py-2 font-semibold text-richblack-900"
                    >
                        Create a Course
                    </Link>
                </div>
            )}

        </div>
    );
};

export default Instructor;
