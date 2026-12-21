
import { useState, useEffect } from "react";
import {
    useNavigate,
    useParams,
    useLocation,
} from "react-router-dom";

import { useSelector } from "react-redux";

import { IoChevronBackCircleOutline } from "react-icons/io5";
import { FaChevronDown } from "react-icons/fa";

import IconBtn from "../../common/IconBtn.jsx";

const VideoDetailsSidebar = ({ setReviewModal }) => {
    const [activeStatus, setActiveStatus] = useState("");
    const [videoBarActive, setVideoBarActive] = useState("");

    const location = useLocation();
    const navigate = useNavigate();

    const { sectionId, subSectionId } = useParams();

    const {
        courseSectionData = [],
        courseEntireData,
        completedLectures = [],
        totalNoOfLectures = 0,
    } = useSelector((state) => state.viewCourse);

    useEffect(() => {
        if (!courseSectionData.length) return;

        const currentSection = courseSectionData.find(
            (section) => section._id === sectionId
        );

        if (!currentSection) return;

        const currentLecture = currentSection.subSection?.find(
            (lecture) => lecture._id === subSectionId
        );

        setActiveStatus(currentSection._id);
        setVideoBarActive(currentLecture?._id || "");

    }, [courseSectionData, sectionId, subSectionId, location.pathname]);

    const handleSectionClick = (id) => {
        setActiveStatus((previous) =>
            previous === id ? "" : id
        );
    };

    const handleLectureClick = (section, lecture) => {
        navigate(
            `/view-course/${courseEntireData?._id}/section/${section._id}/sub-section/${lecture._id}`
        );
    };

    return (
        <aside className="w-full flex-shrink-0 bg-richblack-900 md:min-h-screen md:w-[300px] md:border-r md:border-richblack-700">

            {/* Sidebar Header */}
            <div className="flex flex-col gap-5 border-b border-richblack-700 p-5">

                <div className="flex items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard/enrolled-courses")}
                        className="text-richblack-100"
                    >
                        <IoChevronBackCircleOutline className="size-[40px]" />
                    </button>

                    <button
    type="button"
    onClick={() => {
        console.log("Add Review clicked");
        setReviewModal(true);
    }}
    className="rounded-md bg-yellow-50 px-4 py-2 font-semibold text-richblack-900"
>
    Add Review
</button>
                </div>

                <div>
                    <p className="font-semibold text-richblack-5">
                        {courseEntireData?.courseName}
                    </p>

                    <p className="mt-1 text-sm text-richblack-300">
                        {completedLectures.length} / {totalNoOfLectures} Lectures Completed
                    </p>
                </div>
            </div>

            {/* Sections and Lectures */}
            <div className="max-h-[70vh] overflow-y-auto md:max-h-[calc(100vh-150px)]">

                {courseSectionData.map((section) => (
                    <div key={section._id}>

                        {/* Section */}
                        <button
                            type="button"
                            onClick={() => handleSectionClick(section._id)}
                            className="flex w-full items-center justify-between border-b border-richblack-700 px-5 py-4 text-left text-richblack-5"
                        >
                            <span className="font-semibold">
                                {section.sectionName}
                            </span>

                            <FaChevronDown
                                className={`transition-transform duration-200 ${
                                    activeStatus === section._id
                                        ? "rotate-180"
                                        : ""
                                }`}
                            />
                        </button>

                        {/* Lectures */}
                        {activeStatus === section._id && (
                            <div>
                                {section.subSection?.map((topic) => (
                                    <button
                                        type="button"
                                        key={topic._id}
                                        onClick={() =>
                                            handleLectureClick(section, topic)
                                        }
                                        className={`flex w-full items-center gap-3 px-5 py-3 text-left ${
                                            videoBarActive === topic._id
                                                ? "bg-yellow-200 text-richblack-900"
                                                : "bg-richblack-800 text-richblack-100"
                                        }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={completedLectures.includes(topic._id)}
                                            readOnly
                                            tabIndex={-1}
                                            className="pointer-events-none"
                                        />

                                        <span className="text-sm">
                                            {topic.title}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default VideoDetailsSidebar;
