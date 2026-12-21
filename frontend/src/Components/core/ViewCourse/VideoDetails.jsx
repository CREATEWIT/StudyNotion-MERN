
import {
    useRef,
    useState,
    useEffect,
    useMemo,
    useCallback,
} from "react";

import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { markLectureAsComplete } from "../../../services/operations/courseDetailsAPI.js";

import {
    setCompletedLectures,
} from "../../../slices/viewCourseSlice.js";

const VideoDetails = () => {
    const { courseId, sectionId, subSectionId } = useParams();

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const playerRef = useRef(null);

    const { token } = useSelector((state) => state.auth);

    const {
        courseSectionData = [],
        completedLectures = [],
    } = useSelector((state) => state.viewCourse);

    const [videoEnded, setVideoEnded] = useState(false);
    const [loading, setLoading] = useState(false);

    // Flatten sections into one ordered lecture list.
    const allLectures = useMemo(() => {
        return courseSectionData.flatMap((section) =>
            (section.subSection || []).map((lecture) => ({
                ...lecture,
                sectionId: section._id,
            }))
        );
    }, [courseSectionData]);

    // Find the selected lecture.
    const currentIndex = allLectures.findIndex(
        (lecture) =>
            lecture._id === subSectionId &&
            lecture.sectionId === sectionId
    );

    const currentLecture =
        currentIndex >= 0 ? allLectures[currentIndex] : null;

    // Reset ended state when the selected lecture changes.
    useEffect(() => {
        setVideoEnded(false);
    }, [subSectionId]);

    // Navigate to another lecture.
    const navigateToLecture = useCallback(
        (lecture) => {
            if (!lecture) return;

            navigate(
                `/view-course/${courseId}/section/${lecture.sectionId}/sub-section/${lecture._id}`
            );
        },
        [courseId, navigate]
    );

    const isFirstVideo = currentIndex === 0;
    const isLastVideo = currentIndex === allLectures.length - 1;

    const goToNextVideo = () => {
        if (currentIndex < 0 || isLastVideo) return;

        navigateToLecture(allLectures[currentIndex + 1]);
    };

    const goToPrevVideo = () => {
        if (currentIndex <= 0) return;

        navigateToLecture(allLectures[currentIndex - 1]);
    };

    // Mark the current lecture as completed.
    const handleLectureCompletion = async () => {
        if (!subSectionId || loading || completedLectures.includes(subSectionId)) {
            return;
        }

        try {
            setLoading(true);

            const response = await markLectureAsComplete(
                {
                    courseId,
                    subSectionId,
                },
                token
            );

            if (response) {
                const updatedLectures = [
                    ...new Set([...completedLectures, subSectionId]),
                ];

                dispatch(setCompletedLectures(updatedLectures));
            }

        } catch (error) {
            console.error("Lecture completion error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Restart the current video.
    const handleRewatch = () => {
        if (!playerRef.current) return;

        playerRef.current.currentTime = 0;

        playerRef.current.play().catch((error) => {
            console.error("Video playback error:", error);
        });

        setVideoEnded(false);
    };

    if (!courseSectionData.length) {
        return (
            <div className="p-6 text-white">
                Loading course content...
            </div>
        );
    }

    if (!currentLecture) {
        return (
            <div className="p-6 text-white">
                No lecture found. Please select a lecture from the sidebar.
            </div>
        );
    }

    const isCompleted = completedLectures.includes(subSectionId);

    return (
        <div className="w-full p-4 md:p-6">

            {/* Video Player */}
            <div className="relative w-full overflow-hidden rounded-lg bg-black">
                <video
                    ref={playerRef}
                    key={currentLecture._id}
                    src={currentLecture.videoUrl}
                    controls
                    playsInline
                    className="aspect-video w-full"
                    onEnded={() => setVideoEnded(true)}
                >
                    Your browser does not support video playback.
                </video>
            </div>

            {/* Lecture Information */}
            <div className="mt-4">
                <h1 className="text-2xl font-semibold text-richblack-5">
                    {currentLecture.title}
                </h1>

                <p className="mt-2 text-richblack-300">
                    {currentLecture.description}
                </p>
            </div>

            {/* Lecture Controls */}
            <div className="mt-6 flex flex-wrap items-center gap-3">

                {videoEnded && !isCompleted && (
                    <button
                        type="button"
                        disabled={loading}
                        onClick={handleLectureCompletion}
                        className="rounded-md bg-yellow-50 px-5 py-2 font-semibold text-richblack-900 disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Mark As Completed"}
                    </button>
                )}

                {isCompleted && (
                    <span className="font-semibold text-caribbeangreen-300">
                        Lecture Completed
                    </span>
                )}

                {videoEnded && (
                    <button
                        type="button"
                        onClick={handleRewatch}
                        className="rounded-md bg-richblack-700 px-5 py-2 font-semibold text-white"
                    >
                        Rewatch
                    </button>
                )}

                {!isFirstVideo && (
                    <button
                        type="button"
                        onClick={goToPrevVideo}
                        className="rounded-md bg-richblack-800 px-5 py-2 font-semibold text-white"
                    >
                        Previous
                    </button>
                )}

                {!isLastVideo && (
                    <button
                        type="button"
                        onClick={goToNextVideo}
                        className="rounded-md bg-richblack-800 px-5 py-2 font-semibold text-white"
                    >
                        Next
                    </button>
                )}
            </div>
        </div>
    );
};

export default VideoDetails;
