
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import CourseDetailsCard from "../Components/core/Course/CourseDetailsCard.jsx";
import { fetchCourseDetails } from "../services/operations/courseDetailsAPI.js";
import { buyCourse } from "../services/operations/studentFeaturesAPI.js";
import GetAvgRating from "../utils/avgRating.js";

import Error from "./Error.jsx";
import ConfirmationModal from "../Components/common/ConfirmationModal";
import RatingStars from "../Components/common/RatingStars.jsx";

const CourseDetails = () => {
    // Redux state
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);

    // Local state
    const [courseData, setCourseData] = useState(null);
    const [courseLoading, setCourseLoading] = useState(true);
    const [courseError, setCourseError] = useState(false);
    const [confirmationModal, setConfirmationModal] = useState(null);
    const [isActive, setIsActive] = useState([]);

    // Hooks
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { courseId } = useParams();

    // Fetch course details
    useEffect(() => {
        let ignore = false;

        const getFullCourseDetails = async () => {
            if (!courseId) {
                setCourseError(true);
                setCourseLoading(false);
                return;
            }

            setCourseLoading(true);
            setCourseError(false);
            setCourseData(null);
            setIsActive([]);

            try {
                const result = await fetchCourseDetails(courseId);

                if (!ignore) {
                    if (!result?.success || !result?.data) {
                        setCourseError(true);
                    } else {
                        setCourseData(result);
                    }
                }
            } catch (error) {
                console.error("Course fetch failed:", error);

                if (!ignore) {
                    setCourseError(true);
                }
            } finally {
                if (!ignore) {
                    setCourseLoading(false);
                }
            }
        };

        getFullCourseDetails();

        return () => {
            ignore = true;
        };
    }, [courseId]);

    // Accordion handler
    const handleActive = (id) => {
        setIsActive((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    // Course object
    const course = courseData?.data;

    // Average rating
    const avgReviewCount = GetAvgRating(
        course?.ratingAndReview
    );

    // Total lectures
    const totalNoOfLecture =
        course?.courseContent?.reduce(
            (acc, section) =>
                acc + (section.subSection?.length || 0),
            0
        ) || 0;

    // Purchase handler
    const handleBuyCourse = () => {
        if (!token) {
            setConfirmationModal({
                text1: "You are not logged in",
                text2: "Please login to purchase the course",
                btn1Text: "Login",
                btn2Text: "Cancel",
                btn1Handler: () => {
                    setConfirmationModal(null);
                    navigate("/login");
                },
                btn2Handler: () => setConfirmationModal(null),
            });

            return;
        }

        if (!courseId) {
            console.error("Course ID is missing");
            return;
        }

        buyCourse(
            token,
            [courseId],
            user,
            navigate,
            dispatch
        );
    };

    // Loading state
    if (courseLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-richblack-900 text-white">
                Loading course details...
            </div>
        );
    }

    // Error state
    if (courseError || !courseData?.success || !course) {
        return <Error />;
    }

    // Course properties
    const {
        courseName,
        courseDetails,
        whatYouWillYouLearn,
        courseContent = [],
        ratingAndReview = [],
        courseInstructor = [],
        studentEnrolled = [],
        createdAt,
        totalDuration,
    } = course;

    const instructor = courseInstructor[0];

    return (
        <div className="min-h-screen bg-richblack-900 text-white">

            {/* Course Header */}
            <section className="bg-richblack-800 px-5 py-10 md:px-16">
                <div className="mx-auto max-w-7xl">

                    <p className="mb-4 text-sm text-richblack-300">
                        Home / Catalog / {courseName}
                    </p>

                    <h1 className="text-3xl font-bold md:text-4xl">
                        {courseName}
                    </h1>

                    <p className="mt-4 max-w-3xl leading-7 text-richblack-200">
                        {courseDetails}
                    </p>

                    {/* Rating and Enrollment */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">

                        <span className="font-bold text-yellow-100">
                            {avgReviewCount || "New"}
                        </span>

                        <RatingStars
                            Review_Count={avgReviewCount}
                            Star_Size={20}
                        />

                        <span className="text-sm text-richblack-300">
                            ({ratingAndReview.length} reviews)
                        </span>

                        <span className="text-sm text-richblack-300">
                            {studentEnrolled.length} students enrolled
                        </span>
                    </div>

                    {/* Instructor */}
                    <p className="mt-5 text-sm text-richblack-200">
                        Created By{" "}
                        <span className="text-yellow-50">
                            {instructor?.firstName} {instructor?.lastName}
                        </span>
                    </p>

                    {/* Date and Language */}
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-richblack-300">
                        <span>
                            Created at:{" "}
                            {createdAt
                                ? new Date(createdAt).toLocaleDateString()
                                : "Not available"}
                        </span>

                        <span>English</span>
                    </div>
                </div>
            </section>

            {/* Main Layout */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-16">

                {/* Left Content */}
                <div className="flex flex-col gap-10">

                    {/* What You Will Learn */}
                    <section className="border border-richblack-700 p-6 md:p-8">
                        <h2 className="text-2xl font-bold">
                            What you'll learn
                        </h2>

                        <p className="mt-4 leading-7 text-richblack-200">
                            {whatYouWillYouLearn}
                        </p>
                    </section>

                    {/* Course Content */}
                    <section>
                        <h2 className="text-2xl font-bold">
                            Course Content
                        </h2>

                        <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm text-richblack-300">
                            <span>
                                {courseContent.length} section(s)
                            </span>

                            <span>
                                {totalNoOfLecture} lecture(s)
                            </span>

                            <span>
                                {totalDuration || "Duration unavailable"}
                            </span>
                        </div>

                        {/* Accordion */}
                        <div className="mt-5 overflow-hidden border border-richblack-700">

                            {courseContent.map((section, index) => {
                                const sectionId = section._id || index;
                                const isOpen = isActive.includes(sectionId);

                                return (
                                    <div
                                        key={sectionId}
                                        className="border-b border-richblack-700 last:border-none"
                                    >
                                        <button
                                            onClick={() => handleActive(sectionId)}
                                            className="flex w-full items-center justify-between gap-4 bg-richblack-800 p-5 text-left transition hover:bg-richblack-700"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="text-richblack-300">
                                                    {isOpen ? "⌄" : "›"}
                                                </span>

                                                <span className="font-medium">
                                                    {section.sectionName}
                                                </span>
                                            </div>

                                            <span className="text-sm text-yellow-100">
                                                {section.subSection?.length || 0} lecture(s)
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div className="space-y-4 bg-richblack-900 p-5">
                                                {section.subSection?.map(
                                                    (lecture, lectureIndex) => (
                                                        <div
                                                            key={lecture._id || lectureIndex}
                                                            className="flex items-center justify-between gap-3 text-sm text-richblack-200"
                                                        >
                                                            <span>
                                                                {lecture.title}
                                                            </span>

                                                            <span className="text-richblack-400">
                                                                {lecture.timeDuration || ""}
                                                            </span>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Collapse All */}
                        <button
                            onClick={() => setIsActive([])}
                            className="mt-4 text-sm font-semibold text-yellow-100 hover:text-yellow-50"
                        >
                            Collapse all sections
                        </button>
                    </section>

                    {/* Author */}
                    <section>
                        <h2 className="text-2xl font-bold">
                            Author
                        </h2>

                        <div className="mt-6 flex items-center gap-4">
                            {instructor?.image && (
                                <img
                                    src={instructor.image}
                                    alt="Course instructor"
                                    className="h-14 w-14 rounded-full object-cover"
                                />
                            )}

                            <div>
                                <p className="font-semibold">
                                    {instructor?.firstName} {instructor?.lastName}
                                </p>

                                <p className="mt-1 text-sm text-richblack-300">
                                    Course Instructor
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 leading-7 text-richblack-300">
                            {instructor?.additionalDetails?.about || ""}
                        </p>
                    </section>
                </div>

                {/* Right Purchase Card */}
                <aside className="h-fit lg:sticky lg:top-24">
                    <CourseDetailsCard
                        course={course}
                        setConfirmationModal={setConfirmationModal}
                        handleBuyCourse={handleBuyCourse}
                    />
                </aside>
            </div>

            {/* Confirmation Modal */}
            {confirmationModal && (
                <ConfirmationModal
                    modalData={confirmationModal}
                />
            )}
        </div>
    );
};

export default CourseDetails;
