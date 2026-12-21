
import { Outlet, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { getFullDetailsOfCourse } from "../services/operations/courseDetailsAPI.js";

import {
    setCourseSectionData,
    setEntireCourseData,
    setCompletedLectures,
    setTotalNoOfLectures,
} from "../slices/viewCourseSlice.js";

import VideoCourseDetails from "../Components/core/ViewCourse/VideoDetailsSidebar";
import CourseReviewModal from "../Components/core/ViewCourse/CourseReviewModal";

export function ViewCourseDetails() {
    const [reviewModal, setReviewModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { courseId } = useParams();
    const { token } = useSelector((state) => state.auth);

    const dispatch = useDispatch();

    useEffect(() => {
        let isMounted = true;

        const fetchCourseDetails = async () => {
            try {
                setLoading(true);
                setError("");

                if (!courseId || !token) {
                    throw new Error("Course ID or authentication token is missing.");
                }

                const courseData = await getFullDetailsOfCourse(courseId, token);

                if (!courseData?.courseDetails) {
                    throw new Error("Unable to retrieve course details.");
                }

                const courseDetails = courseData.courseDetails;
                const courseContent = courseDetails.courseContent || [];
                const completedVideos = courseData.completedVideos || [];

                const totalLectures = courseContent.reduce(
                    (total, section) =>
                        total + (section.subSection?.length || 0),
                    0
                );

                if (!isMounted) return;

                dispatch(setCourseSectionData(courseContent));
                dispatch(setEntireCourseData(courseDetails));
                dispatch(setCompletedLectures(completedVideos));
                dispatch(setTotalNoOfLectures(totalLectures));

            } catch (err) {
                console.error("Fetching course details failed:", err);

                if (isMounted) {
                    setError(err.message || "Something went wrong.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchCourseDetails();

        return () => {
            isMounted = false;
        };

    }, [courseId, token, dispatch]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center text-white">
                Loading course...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center text-pink-200">
                {error}
            </div>
        );
    }

    return (
        <div className="flex min-h-screen w-full flex-col md:flex-row">
            <VideoCourseDetails setReviewModal={setReviewModal} />

            <main className="min-w-0 flex-1">
                <Outlet />
            </main>

            {reviewModal && (
                <CourseReviewModal
                    setReviewModal={setReviewModal}
                />
            )}
        </div>
    );
}
