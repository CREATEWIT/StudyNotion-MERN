
import { useEffect } from "react";
import { ImCross } from "react-icons/im";

import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";

import IconBtn from "../../common/IconBtn.jsx";
import { createRating } from "../../../services/operations/courseDetailsAPI.js";

const CourseReviewModal = ({ setReviewModal }) => {
    const { user } = useSelector((state) => state.profile);
    const { token } = useSelector((state) => state.auth);

    const { courseEntireData } = useSelector(
        (state) => state.viewCourse
    );

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            courseExperience: "",
            courseRating: 0,
        },
    });

    const rating = watch("courseRating");

    useEffect(() => {
        setValue("courseExperience", "");
        setValue("courseRating", 0);
    }, [setValue]);

    const ratingChange = (newRating) => {
        setValue("courseRating", newRating, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const onSubmit = async (data) => {
        if (!courseEntireData?._id) {
            console.error("Course ID is missing.");
            return;
        }

        if (data.courseRating < 1 || data.courseRating > 5) {
            return;
        }

        try {
            await createRating(
                {
                    courseId: courseEntireData._id,
                    rating: data.courseRating,
                    review: data.courseExperience,
                },
                token
            );

            setReviewModal(false);

        } catch (error) {
            console.error("Review submission failed:", error);
        }
    };

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4">

            <div className="w-full max-w-[500px] rounded-xl bg-richblack-800 p-6">

                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-richblack-600 pb-4">
                    <h2 className="text-xl font-semibold text-richblack-5">
                        Add Review
                    </h2>

                    <button
                        type="button"
                        onClick={() => setReviewModal(false)}
                        className="text-richblack-100"
                    >
                        <ImCross />
                    </button>
                </div>

                {/* User Information */}
                <div className="mt-5 flex items-center gap-3">
                    <img
                        src={user?.image}
                        alt="User profile"
                        className="aspect-square w-[50px] rounded-full object-cover"
                    />

                    <div>
                        <p className="font-semibold text-richblack-5">
                            {user?.firstName} {user?.lastName}
                        </p>

                        <p className="text-sm text-richblack-300">
                            Posting Public
                        </p>
                    </div>
                </div>

                {/* Review Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="mt-6 flex flex-col gap-5"
                >
                    <input
                        type="hidden"
                        {...register("courseRating", {
                            required: true,
                            min: 1,
                            max: 5,
                        })}
                    />

                    {/* Star Rating */}
                    <div>
                        <p className="mb-2 text-sm text-richblack-5">
                            Rate your experience
                        </p>

                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => ratingChange(star)}
                                    className={`text-3xl ${
                                        star <= rating
                                            ? "text-yellow-400"
                                            : "text-richblack-500"
                                    }`}
                                    aria-label={`Rate ${star} out of 5`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>

                        {errors.courseRating && (
                            <p className="mt-1 text-sm text-pink-200">
                                Please select a rating.
                            </p>
                        )}
                    </div>

                    {/* Review Text */}
                    <div>
                        <label
                            htmlFor="courseExperience"
                            className="mb-2 block text-sm text-richblack-5"
                        >
                            Add Your Experience
                        </label>

                        <textarea
                            id="courseExperience"
                            placeholder="Share your learning experience..."
                            {...register("courseExperience", {
                                required: "Please add your experience.",
                                minLength: {
                                    value: 10,
                                    message: "Please write at least 10 characters.",
                                },
                            })}
                            className="form-style min-h-[130px] w-full"
                        />

                        {errors.courseExperience && (
                            <p className="mt-1 text-sm text-pink-200">
                                {errors.courseExperience.message}
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setReviewModal(false)}
                            className="rounded-md bg-richblack-700 px-4 py-2 text-white"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-md bg-yellow-50 px-5 py-2 font-semibold text-richblack-900 disabled:opacity-50"
                        >
                            {isSubmitting ? "Saving..." : "Save Review"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CourseReviewModal;
