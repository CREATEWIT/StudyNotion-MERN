
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    fetchInstructorCourses,
} from "../../../services/operations/courseDetailsAPI";

import IconBtn from "../../common/IconBtn.jsx";
import CoursesTable from "./InstructorCourses/CoursesTable.jsx";

const MyCourses = () => {
    const { token } = useSelector((state) => state.auth);

    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);

                const result = await fetchInstructorCourses(token);

                setCourses(result || []);

            } catch (error) {
                console.error("FETCH COURSES ERROR:", error);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchCourses();
        } else {
            setLoading(false);
        }

    }, [token]);

    return (
        <div className="w-full min-w-0 text-white">

            {/* Page Header */}
            <div className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <h1 className="text-2xl font-semibold">
                    My Courses
                </h1>

                <div className="w-fit">
                    <IconBtn
                        text="Add Course"
                        onClick={() =>
                            navigate("/dashboard/add-course")
                        }
                    />
                </div>

            </div>

            {/* Courses Content */}
            {loading ? (
                <div className="py-10 text-center">
                    Loading your courses...
                </div>
            ) : courses.length > 0 ? (
                <div className="w-full min-w-0">
                    <CoursesTable
                        courses={courses}
                        setCourses={setCourses}
                    />
                </div>
            ) : (
                <div className="rounded-lg border border-richblack-700 p-5 sm:p-10 text-center">
                    <p className="text-lg">
                        You haven't created any courses yet.
                    </p>

                    <p className="mt-2 text-sm text-richblack-300">
                        Start creating your first course.
                    </p>
                </div>
            )}

        </div>
    );
};

export default MyCourses;
