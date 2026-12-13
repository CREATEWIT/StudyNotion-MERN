
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import IconBtn from "../../../../common/IconBtn.jsx";
import { IoAddCircleOutline } from "react-icons/io5";
import { FaArrowAltCircleRight } from "react-icons/fa";

import {
    setStep,
    setEditCourse,
    setCourse,
} from "../../../../../slices/courseSlice.js";

import { toast } from "react-hot-toast";

import {
    updateSection,
    createSection,
} from "../../../../../services/operations/courseDetailsAPI.js";

import NestedView from "./NestedView.jsx";

const CourseBuilderForm = () => {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm();

    const [editSectionName, setEditSectionName] = useState(null);
    const [loading, setLoading] = useState(false);

    const { course } = useSelector((state) => state.course);
    const { token } = useSelector((state) => state.auth);

    const dispatch = useDispatch();

    const onSubmit = async (data) => {
        const sectionName = data.sectionName?.trim();

        if (!sectionName) {
            toast.error("Section name is required");
            return;
        }

        if (!course?._id) {
            toast.error("Course not found");
            return;
        }

        try {
            setLoading(true);

            if (editSectionName) {
                // Update existing section
                const updatedSection = await updateSection(
                    {
                        sectionName,
                        sectionId: editSectionName,
                    },
                    token
                );

                if (!updatedSection) return;

                const updatedCourse = {
                    ...course,
                    courseContent: course.courseContent.map((section) =>
                        section._id === updatedSection._id
                            ? { ...section, ...updatedSection }
                            : section
                    ),
                };

                dispatch(setCourse(updatedCourse));

                toast.success("Section updated successfully");
                setEditSectionName(null);
                setValue("sectionName", "");
            } else {
                // Create new section
                const updatedCourse = await createSection(
                    {
                        sectionName,
                        courseId: course._id,
                    },
                    token
                );

                if (!updatedCourse) return;

                dispatch(setCourse(updatedCourse));
                setValue("sectionName", "");
            }
        } catch (error) {
            console.error("SECTION ERROR:", error);

            toast.error(
                error?.response?.data?.message ||
                error.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    const cancelEdit = () => {
        setEditSectionName(null);
        setValue("sectionName", "");
    };

    const handleChangeEditSectionName = (sectionId, sectionName) => {
        if (editSectionName === sectionId) {
            cancelEdit();
            return;
        }

        setEditSectionName(sectionId);
        setValue("sectionName", sectionName);
    };

    const goBack = () => {
        dispatch(setStep(1));
        dispatch(setEditCourse(true));
    };

    const goToNext = () => {
        if (!course?.courseContent?.length) {
            toast.error("Please add at least one section");
            return;
        }

        if (
            course.courseContent.some(
                (section) => !section.subSection?.length
            )
        ) {
            toast.error(
                "Please add at least one lecture in each section"
            );
            return;
        }

        dispatch(setStep(3));
    };

    return (
        <div className="text-white">
            <p>Course Builder</p>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="sectionName">
                        Section name <sup>*</sup>
                    </label>

                    <input
                        id="sectionName"
                        placeholder="Add section name"
                        disabled={loading}
                        {...register("sectionName", {
                            required: "Section name is required",
                            validate: (value) =>
                                value.trim().length > 0 ||
                                "Section name cannot be empty",
                        })}
                        className="w-full"
                    />

                    {errors.sectionName && (
                        <span className="text-red-500">
                            {errors.sectionName.message}
                        </span>
                    )}
                </div>

                <div className="mt-5 flex w-full items-center">
                    <IconBtn
                        type="submit"
                        text={
                            loading
                                ? "Please wait..."
                                : editSectionName
                                ? "Edit Section Name"
                                : "Create Section"
                        }
                        outline={true}
                        disabled={loading}
                    >
                        <IoAddCircleOutline />
                    </IconBtn>

                    {editSectionName && (
                        <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={loading}
                            className="ml-10 text-sm text-richblack-300 underline"
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>
            </form>

            {course?.courseContent?.length > 0 && (
                <NestedView
                    handleChangeEditSectionName={
                        handleChangeEditSectionName
                    }
                />
            )}

            <div className="mt-10 flex justify-end gap-x-3">
                <button
                    type="button"
                    onClick={goBack}
                    className="flex cursor-pointer items-center rounded-md"
                >
                    Back
                </button>

                <button
    type="button"
    onClick={goToNext}
    className="flex items-center gap-2 rounded-md bg-yellow-400 px-6 py-2 text-black"
>
    Next
    <FaArrowAltCircleRight />
</button>
            </div>
        </div>
    );
};

export default CourseBuilderForm;
