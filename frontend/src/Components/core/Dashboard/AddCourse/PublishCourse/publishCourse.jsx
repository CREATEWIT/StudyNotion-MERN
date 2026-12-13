
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import IconBtn from "../../../../common/IconBtn.jsx";

import {
    setStep,
    resetCourseState,
} from "../../../../../slices/courseSlice.js";

import {
    editCourseDetails,
} from "../../../../../services/operations/courseDetailsAPI.js";

import { COURSE_STATUS } from "../../../../../utils/constants.js";

const PublishCourse = () => {
    const {
        register,
        handleSubmit,
        setValue,
        getValues,
    } = useForm();

    const { course } = useSelector((state) => state.course);
    const { token } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    // Set checkbox according to current course status
    useEffect(() => {
        if (course?.status === COURSE_STATUS.PUBLISHED) {
            setValue("public", true);
        } else {
            setValue("public", false);
        }
    }, [course?.status, setValue]);

    const goBack = () => {
        dispatch(setStep(2));
    };

    const goToCourses = () => {
        dispatch(resetCourseState());
        // Add navigation here when your route is ready
        // navigate("/dashboard/my-courses");
    };

    const handleCoursePublish = async () => {
        if (!course?._id) {
            toast.error("Course not found");
            return;
        }

        const desiredStatus = getValues("public")
            ? COURSE_STATUS.PUBLISHED
            : COURSE_STATUS.DRAFT;

        // No changes in course status
        if (course.status === desiredStatus) {
            goToCourses();
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("courseId", course._id);
            formData.append("status", desiredStatus);

            const result = await editCourseDetails(formData, token);

            if (result) {
                toast.success(
                    desiredStatus === COURSE_STATUS.PUBLISHED
                        ? "Course published successfully"
                        : "Course saved as draft successfully"
                );

                goToCourses();
            }
        } catch (error) {
            console.error("COURSE PUBLISH ERROR:", error);

            toast.error(
                error?.response?.data?.message ||
                error.message ||
                "Unable to update course status"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rounded-md border border-richblack-700 bg-richblack-800 p-6 text-white">
            <p className="text-lg font-semibold">
                Publish Course
            </p>

            <form onSubmit={handleSubmit(handleCoursePublish)}>
                <div className="mt-6">
                    <label
                        htmlFor="public"
                        className="flex cursor-pointer items-center gap-3"
                    >
                        <input
                            type="checkbox"
                            id="public"
                            {...register("public")}
                            disabled={loading}
                            className="h-4 w-4 rounded"
                        />

                        <span>
                            Make this course public
                        </span>
                    </label>

                    <div className="mt-8 flex justify-end gap-x-3">
                        <button
                            disabled={loading}
                            type="button"
                            onClick={goBack}
                            className="rounded-md bg-richblack-300 p-4"
                        >
                            Back
                        </button>

                        <IconBtn
                            type="submit"
                            disabled={loading}
                            text={
                                loading
                                    ? "Saving..."
                                    : "Save Changes"
                            }
                        />
                    </div>
                </div>
            </form>
        </div>
    );
};

export default PublishCourse;
