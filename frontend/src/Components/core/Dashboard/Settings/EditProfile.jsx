
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { updateProfile } from "../../../../services/operations/SettingsAPI";
import IconBtn from "../../../common/IconBtn";

const genders = [
    "Male",
    "Female",
    "Non-Binary",
    "Prefer not to say",
    "Other",
];

const formatDateForInput = (value) => {
    if (!value) return "";

    if (
        typeof value === "string" &&
        /^\d{4}-\d{2}-\d{2}/.test(value)
    ) {
        return value.slice(0, 10);
    }

    const date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

export default function EditProfile() {
    const { user } = useSelector((state) => state.profile);
    const { token } = useSelector((state) => state.auth);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        if (!user) return;

        reset({
            firstName: user.firstName || "",
            lastName: user.lastName || "",
            dateOfBirth: formatDateForInput(
                user.additionalDetails?.dateOfBirth
            ),
            gender: user.additionalDetails?.gender || "",
            contactNumber: user.additionalDetails?.contactNumber || "",
            about: user.additionalDetails?.about || "",
        });
    }, [user, reset]);

    const submitProfileForm = async (data) => {
        if (loading) return;
        if (!token) return;

        try {
            setLoading(true);
            await dispatch(updateProfile(token, data));
        } catch (error) {
            console.error("UPDATE PROFILE ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(submitProfileForm)}
            className="w-full min-w-0"
        >
            <div className="my-6 sm:my-10 flex flex-col gap-y-6 rounded-md border border-richblack-700 bg-richblack-800 p-4 sm:p-6 lg:p-8">

                <h2 className="text-lg font-semibold text-richblack-5">
                    Profile Information
                </h2>

                {/* First Name and Last Name */}
                <div className="flex flex-col gap-5 lg:flex-row">

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="firstName" className="lable-style">
                            First Name
                        </label>

                        <input
                            type="text"
                            id="firstName"
                            placeholder="Enter first name"
                            className="form-style w-full min-w-0"
                            {...register("firstName", {
                                required: "Please enter your first name.",
                                minLength: {
                                    value: 2,
                                    message: "First name must contain at least 2 characters.",
                                },
                            })}
                        />

                        {errors.firstName && (
                            <span className="text-[12px] text-yellow-100">
                                {errors.firstName.message}
                            </span>
                        )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="lastName" className="lable-style">
                            Last Name
                        </label>

                        <input
                            type="text"
                            id="lastName"
                            placeholder="Enter last name"
                            className="form-style w-full min-w-0"
                            {...register("lastName", {
                                required: "Please enter your last name.",
                                minLength: {
                                    value: 2,
                                    message: "Last name must contain at least 2 characters.",
                                },
                            })}
                        />

                        {errors.lastName && (
                            <span className="text-[12px] text-yellow-100">
                                {errors.lastName.message}
                            </span>
                        )}
                    </div>
                </div>

                {/* Date of Birth and Gender */}
                <div className="flex flex-col gap-5 lg:flex-row">

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="dateOfBirth" className="lable-style">
                            Date of Birth
                        </label>

                        <input
                            type="date"
                            id="dateOfBirth"
                            className="form-style w-full min-w-0"
                            {...register("dateOfBirth", {
                                required: "Please enter your Date of Birth.",
                                validate: (value) => {
                                    if (!value) return true;

                                    const selectedDate = new Date(`${value}T00:00:00`);
                                    const today = new Date();
                                    today.setHours(23, 59, 59, 999);

                                    return (
                                        selectedDate <= today ||
                                        "Date of Birth cannot be in the future."
                                    );
                                },
                            })}
                        />

                        {errors.dateOfBirth && (
                            <span className="text-[12px] text-yellow-100">
                                {errors.dateOfBirth.message}
                            </span>
                        )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="gender" className="lable-style">
                            Gender
                        </label>

                        <select
                            id="gender"
                            className="form-style w-full min-w-0"
                            {...register("gender", {
                                required: "Please select your gender.",
                            })}
                        >
                            <option value="">Select Gender</option>

                            {genders.map((gender) => (
                                <option key={gender} value={gender}>
                                    {gender}
                                </option>
                            ))}
                        </select>

                        {errors.gender && (
                            <span className="text-[12px] text-yellow-100">
                                {errors.gender.message}
                            </span>
                        )}
                    </div>
                </div>

                {/* Contact Number and About */}
                <div className="flex flex-col gap-5 lg:flex-row">

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="contactNumber" className="lable-style">
                            Contact Number
                        </label>

                        <input
                            type="tel"
                            id="contactNumber"
                            placeholder="Enter Contact Number"
                            className="form-style w-full min-w-0"
                            {...register("contactNumber", {
                                required: "Please enter your Contact Number.",
                                pattern: {
                                    value: /^[0-9]{10,12}$/,
                                    message: "Enter a valid 10 to 12 digit number.",
                                },
                            })}
                        />

                        {errors.contactNumber && (
                            <span className="text-[12px] text-yellow-100">
                                {errors.contactNumber.message}
                            </span>
                        )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="about" className="lable-style">
                            About
                        </label>

                        <input
                            type="text"
                            id="about"
                            placeholder="Enter Bio Details"
                            className="form-style w-full min-w-0"
                            {...register("about", {
                                required: "Please enter your About details.",
                                maxLength: {
                                    value: 200,
                                    message: "About must not exceed 200 characters.",
                                },
                            })}
                        />

                        {errors.about && (
                            <span className="text-[12px] text-yellow-100">
                                {errors.about.message}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                    type="button"
                    onClick={() => navigate("/dashboard/my-profile")}
                    disabled={loading}
                    className="w-full sm:w-auto cursor-pointer rounded-md bg-richblack-700 px-5 py-2 font-semibold text-richblack-50 disabled:opacity-50"
                >
                    Cancel
                </button>

                <div className="w-full sm:w-auto">
                    <IconBtn
                        type="submit"
                        text={loading ? "Saving..." : "Save"}
                        disabled={loading}
                    />
                </div>

            </div>
        </form>
    );
}
