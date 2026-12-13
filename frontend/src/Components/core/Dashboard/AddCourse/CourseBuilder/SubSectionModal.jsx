
import { useSelector, useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

import {
    createSubSection,
    updateSubSection,
} from "../../../../../services/operations/courseDetailsAPI.js";

import { RxCross2 } from "react-icons/rx";
import { setCourse } from "../../../../../slices/courseSlice";

import Upload from "../Upload.jsx";
import IconBtn from "../../../../common/IconBtn.jsx";

const SubSectionModal = ({
    modalData,
    setModalData,
    add = false,
    view = false,
    edit = false,
}) => {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        getValues,
    } = useForm();

    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const { course } = useSelector((state) => state.course);
    const { token } = useSelector((state) => state.auth);

    // Populate existing lecture data
    useEffect(() => {
        if (view || edit) {
            setValue("lectureTitle", modalData.title || "");
            setValue("lectureDesc", modalData.description || "");
            setValue("timeDuration", modalData.timeDuration || "");
        }
    }, [view, edit, modalData, setValue]);

    // Check whether form has changed
    const isFormUpdated = () => {
        const currentValues = getValues();

        const hasNewVideo =
            typeof File !== "undefined" &&
            currentValues.lectureVideo instanceof File;

        return (
            currentValues.lectureTitle !== modalData.title ||
            currentValues.lectureDesc !== modalData.description ||
            Number(currentValues.timeDuration) !==
                Number(modalData.timeDuration) ||
            hasNewVideo
        );
    };

    // Update existing lecture
    const handleEditSubSection = async () => {
        try {
            setLoading(true);

            const currentValues = getValues();
            const formData = new FormData();

            formData.append("subSectionId", modalData._id);

            if (currentValues.lectureTitle !== modalData.title) {
                formData.append(
                    "title",
                    currentValues.lectureTitle.trim()
                );
            }

            if (currentValues.lectureDesc !== modalData.description) {
                formData.append(
                    "description",
                    currentValues.lectureDesc.trim()
                );
            }

            if (
                Number(currentValues.timeDuration) !==
                Number(modalData.timeDuration)
            ) {
                formData.append(
                    "timeDuration",
                    currentValues.timeDuration
                );
            }

            if (
                typeof File !== "undefined" &&
                currentValues.lectureVideo instanceof File
            ) {
                formData.append(
                    "fileVideo",
                    currentValues.lectureVideo
                );
            }

            const result = await updateSubSection(formData, token);
            console.log("UPDATED SUBSECTION RESULT:", result);

            if (!result) {
                throw new Error("SubSection update failed");
            }

            // Support either a subsection object or { subSection: object }
            const updatedSubSection = result.subSection || result;

            if (!updatedSubSection._id) {
                throw new Error(
                    "Updated lecture data was not returned by the API"
                );
            }

            const updatedCourse = {
                ...course,
                courseContent: course.courseContent.map((section) =>
                    section._id === modalData.sectionId
                        ? {
                              ...section,
                              subSection: section.subSection.map((sub) =>
                                  sub._id === modalData._id
                                      ? {
                                            ...sub,
                                            ...updatedSubSection,
                                        }
                                      : sub
                              ),
                          }
                        : section
                ),
            };

            dispatch(setCourse(updatedCourse));

            toast.success("Lecture updated successfully");
            setModalData(null);
        } catch (error) {
            console.error("UPDATE SUBSECTION ERROR:", error);
            console.error(
                "BACKEND RESPONSE:",
                error.response?.data
            );

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Failed to update lecture"
            );
        } finally {
            setLoading(false);
        }
    };

    // Create or update lecture
    const onSubmit = async (data) => {
        if (view || loading) return;

        if (edit) {
            if (!isFormUpdated()) {
                toast.error("No changes made to the form");
                return;
            }

            if (!data.lectureTitle?.trim()) {
                toast.error("Lecture title is required");
                return;
            }

            if (!data.lectureDesc?.trim()) {
                toast.error("Lecture description is required");
                return;
            }

            if (
                !data.timeDuration ||
                Number(data.timeDuration) <= 0
            ) {
                toast.error("Please enter a valid lecture duration");
                return;
            }

            await handleEditSubSection();
            return;
        }

        try {
            if (
                typeof File === "undefined" ||
                !(data.lectureVideo instanceof File)
            ) {
                toast.error("Please select a valid video file");
                return;
            }

            if (!data.lectureTitle?.trim()) {
                toast.error("Lecture title is required");
                return;
            }

            if (!data.lectureDesc?.trim()) {
                toast.error("Lecture description is required");
                return;
            }

            if (
                !data.timeDuration ||
                Number(data.timeDuration) <= 0
            ) {
                toast.error("Please enter a valid lecture duration");
                return;
            }

            setLoading(true);

            const formData = new FormData();

            formData.append("sectionId", modalData);
            formData.append("title", data.lectureTitle.trim());
            formData.append(
                "description",
                data.lectureDesc.trim()
            );
            formData.append("timeDuration", data.timeDuration);
            formData.append("fileVideo", data.lectureVideo);

            const result = await createSubSection(formData, token);

            if (!result?.subSection) {
                throw new Error(
                    "Updated section data was not returned by the API"
                );
            }

            const updatedCourse = {
                ...course,
                courseContent: course.courseContent.map((section) =>
                    section._id === modalData
                        ? {
                              ...section,
                              subSection: result.subSection,
                          }
                        : section
                ),
            };

            dispatch(setCourse(updatedCourse));

            toast.success("Lecture created successfully");
            setModalData(null);
        } catch (error) {
            console.error("CREATE SUBSECTION ERROR:", error);
            console.error(
                "BACKEND RESPONSE:",
                error.response?.data
            );

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Failed to create lecture"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[1000] grid place-items-center overflow-auto bg-black bg-opacity-50">
            <div className="w-11/12 max-w-[500px] rounded-lg border border-richblack-400 bg-richblack-800 p-6">

                {/* Modal Header */}
                <div className="mb-5 flex items-center justify-between">
                    <p className="text-xl font-semibold text-richblack-5">
                        {view && "Viewing"}
                        {add && "Adding"}
                        {edit && "Editing"} Lecture
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            !loading && setModalData(null)
                        }
                        disabled={loading}
                        className="text-richblack-5"
                    >
                        <RxCross2 size={24} />
                    </button>
                </div>

                {/* Lecture Form */}
                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* Video Upload */}
                    <Upload
                        name="lectureVideo"
                        label="Lecture Video"
                        register={register}
                        setValue={setValue}
                        errors={errors}
                        video={true}
                        viewData={view ? modalData.videoUrl : null}
                        editData={edit ? modalData.videoUrl : null}
                    />

                    {/* Lecture Title */}
                    <div className="mt-4">
                        <label className="mb-2 block text-sm text-richblack-5">
                            Lecture Title
                        </label>

                        <input
                            id="lectureTitle"
                            placeholder="Enter Lecture Title"
                            disabled={view || loading}
                            {...register("lectureTitle", {
                                required: "Lecture title is required",
                                validate: (value) =>
                                    value.trim() !== "" ||
                                    "Lecture title cannot be empty",
                            })}
                            className="w-full rounded-lg border border-richblack-400 bg-richblack-700 p-3 text-richblack-5"
                        />

                        {errors.lectureTitle && (
                            <span className="text-xs text-pink-200">
                                {errors.lectureTitle.message}
                            </span>
                        )}
                    </div>

                    {/* Lecture Description */}
                    <div className="mt-4">
                        <label className="mb-2 block text-sm text-richblack-5">
                            Lecture Description
                        </label>

                        <textarea
                            id="lectureDesc"
                            placeholder="Enter Lecture Description"
                            disabled={view || loading}
                            {...register("lectureDesc", {
                                required: "Lecture description is required",
                                validate: (value) =>
                                    value.trim() !== "" ||
                                    "Description cannot be empty",
                            })}
                            className="min-h-[130px] w-full rounded-lg border border-richblack-400 bg-richblack-700 p-3 text-richblack-5"
                        />

                        {errors.lectureDesc && (
                            <span className="text-xs text-pink-200">
                                {errors.lectureDesc.message}
                            </span>
                        )}
                    </div>

                    {/* Lecture Duration */}
                    <div className="mt-4">
                        <label className="mb-2 block text-sm text-richblack-5">
                            Lecture Duration (seconds)
                        </label>

                        <input
                            type="number"
                            placeholder="Enter duration in seconds"
                            disabled={view || loading}
                            {...register("timeDuration", {
                                required: "Duration is required",
                                min: {
                                    value: 1,
                                    message:
                                        "Duration must be greater than zero",
                                },
                                valueAsNumber: true,
                            })}
                            className="w-full rounded-lg border border-richblack-400 bg-richblack-700 p-3 text-richblack-5"
                        />

                        {errors.timeDuration && (
                            <span className="text-xs text-pink-200">
                                {errors.timeDuration.message}
                            </span>
                        )}
                    </div>

                    {/* Submit Button */}
                    {!view && (
                        <div className="mt-6 flex justify-end">
                            <IconBtn
                                type="submit"
                                text={
                                    loading
                                        ? "Loading..."
                                        : edit
                                        ? "Save Changes"
                                        : "Save"
                                }
                                disabled={loading}
                            />
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default SubSectionModal;
