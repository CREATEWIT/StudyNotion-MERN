
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { toast } from "react-hot-toast";

import {
  addCourseDetails,
  editCourseDetails,
  fetchCourseCategories,
} from "../../../../../services/operations/courseDetailsAPI.js";

import {
  setStep,
  setCourse,
} from "../../../../../slices/courseSlice.js";

import { COURSE_STATUS } from "../../../../../utils/constants";

import RequirementField from "./RequirementField.jsx";
import IconBtn from "../../../../common/IconBtn.jsx";

const CourseInformationForm = () => {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      courseTitle: "",
      courseShortDesc: "",
      coursePrice: "",
      courseBenefits: "",
      courseCategory: "",
      courseRequirements: [],
      thumbnailImage: null,
    },
  });

  const dispatch = useDispatch();

  const { token } = useSelector((state) => state.auth);

  const { course, editCourse } = useSelector(
    (state) => state.course
  );

  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [courseCategories, setCourseCategories] = useState([]);

  // Fetch categories
  useEffect(() => {
    const getCategories = async () => {
      try {
        setCategoriesLoading(true);

        const categories = await fetchCourseCategories();

        if (categories?.length > 0) {
          setCourseCategories(categories);
        }
      } catch (error) {
        console.error("Category fetching error:", error);
        toast.error("Unable to fetch categories");
      } finally {
        setCategoriesLoading(false);
      }
    };

    getCategories();
  }, []);

  // Populate form when editing
  useEffect(() => {
    if (!editCourse || !course) return;

    setValue("courseTitle", course.courseName || "");
    setValue("courseShortDesc", course.courseDetails || "");
    setValue("coursePrice", course.price ?? "");

    setValue(
      "courseBenefits",
      course.whatYouWillYouLearn || ""
    );

    setValue(
      "courseCategory",
      course.category?._id || course.category || ""
    );

    setValue(
      "courseRequirements",
      Array.isArray(course.instructions)
        ? course.instructions
        : []
    );
  }, [editCourse, course, setValue]);

  // Check whether the form has changed
  const isFormUpdated = (data) => {
    const existingRequirements = Array.isArray(course.instructions)
      ? course.instructions
      : [];

    const currentRequirements = data.courseRequirements || [];

    return (
      data.courseTitle !== course.courseName ||
      data.courseShortDesc !== course.courseDetails ||
      Number(data.coursePrice) !== Number(course.price) ||
      data.courseBenefits !== course.whatYouWillYouLearn ||
      data.courseCategory !==
        (course.category?._id || course.category) ||
      JSON.stringify(currentRequirements) !==
        JSON.stringify(existingRequirements) ||
      Boolean(data.thumbnailImage?.[0])
    );
  };

  // Handle form submission
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const formData = new FormData();

      // EDIT COURSE
      if (editCourse) {
        if (!course?._id) {
          toast.error("Course information not found");
          return;
        }

        if (!isFormUpdated(data)) {
          toast.error("No changes made so far");
          return;
        }

        formData.append("courseId", course._id);

        if (data.courseTitle !== course.courseName) {
          formData.append("courseName", data.courseTitle);
        }

        if (data.courseShortDesc !== course.courseDetails) {
          formData.append(
            "courseDetails",
            data.courseShortDesc
          );
        }

        if (Number(data.coursePrice) !== Number(course.price)) {
          formData.append("price", data.coursePrice);
        }

        if (
          data.courseBenefits !== course.whatYouWillYouLearn
        ) {
          formData.append(
            "whatYouWillYouLearn",
            data.courseBenefits
          );
        }

        if (
          data.courseCategory !==
          (course.category?._id || course.category)
        ) {
          formData.append("category", data.courseCategory);
        }

        if (
          JSON.stringify(data.courseRequirements || []) !==
          JSON.stringify(course.instructions || [])
        ) {
          formData.append(
            "instructions",
            JSON.stringify(data.courseRequirements || [])
          );
        }

        if (data.thumbnailImage?.[0]) {
          formData.append(
            "thumbnailImage",
            data.thumbnailImage[0]
          );
        }

        const result = await editCourseDetails(formData, token);

        if (result) {
          dispatch(setCourse(result));
          dispatch(setStep(2));
          toast.success("Course updated successfully");
        }

        return;
      }

      // CREATE COURSE
      if (!data.thumbnailImage?.[0]) {
        toast.error("Please upload a course thumbnail");
        return;
      }

      formData.append("courseName", data.courseTitle);

      formData.append(
        "courseDetails",
        data.courseShortDesc
      );

      formData.append(
        "whatYouWillYouLearn",
        data.courseBenefits
      );

      formData.append("price", data.coursePrice);
      formData.append("Category", data.courseCategory);

      formData.append(
        "instructions",
        JSON.stringify(data.courseRequirements || [])
      );

      formData.append("status", COURSE_STATUS.DRAFT);

      formData.append(
        "thumbnailImage",
        data.thumbnailImage[0]
      );

      const result = await addCourseDetails(formData, token);

      if (result) {
        dispatch(setCourse(result));
        dispatch(setStep(2));
        toast.success("Course created successfully");
      }

    } catch (error) {
      console.error("Course submission error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 rounded-md border border-richblack-700 bg-richblack-800 p-6"
    >

      {/* Course Title */}
      <div>
        <label htmlFor="courseTitle" className="text-richblack-5">
          Course Title <sup className="text-pink-200">*</sup>
        </label>

        <input
          id="courseTitle"
          type="text"
          placeholder="Enter Course Title"
          {...register("courseTitle", {
            required: "Course title is required",
          })}
          className="w-full"
        />

        {errors.courseTitle && (
          <span className="text-pink-200">
            {errors.courseTitle.message}
          </span>
        )}
      </div>

      {/* Course Description */}
      <div>
        <label
          htmlFor="courseShortDesc"
          className="text-richblack-5"
        >
          Course Description <sup className="text-pink-200">*</sup>
        </label>

        <textarea
          id="courseShortDesc"
          placeholder="Enter Course Description"
          {...register("courseShortDesc", {
            required: "Course description is required",
          })}
          className="min-h-[140px] w-full"
        />

        {errors.courseShortDesc && (
          <span className="text-pink-200">
            {errors.courseShortDesc.message}
          </span>
        )}
      </div>

      {/* Course Price */}
      <div className="relative">
        <label htmlFor="coursePrice" className="text-richblack-5">
          Course Price <sup className="text-pink-200">*</sup>
        </label>

        <input
          id="coursePrice"
          type="number"
          min="0"
          placeholder="Enter Course Price"
          {...register("coursePrice", {
            required: "Course price is required",
            valueAsNumber: true,
            min: {
              value: 0,
              message: "Price cannot be negative",
            },
          })}
          className="w-full"
        />

        <MdOutlineCurrencyRupee className="absolute right-3 top-10 text-richblack-400" />

        {errors.coursePrice && (
          <span className="text-pink-200">
            {errors.coursePrice.message}
          </span>
        )}
      </div>

      {/* Course Category */}
      <div>
        <label htmlFor="courseCategory" className="text-richblack-5">
          Course Category <sup className="text-pink-200">*</sup>
        </label>

        <select
          id="courseCategory"
          {...register("courseCategory", {
            required: "Please select a category",
          })}
          className="w-full"
          disabled={categoriesLoading}
        >
          <option value="">
            {categoriesLoading
              ? "Loading Categories..."
              : "Choose a Category"}
          </option>

          {courseCategories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        {errors.courseCategory && (
          <span className="text-pink-200">
            {errors.courseCategory.message}
          </span>
        )}
      </div>

      {/* Course Benefits */}
      <div>
        <label htmlFor="courseBenefits" className="text-richblack-5">
          Benefits of this course{" "}
          <sup className="text-pink-200">*</sup>
        </label>

        <textarea
          id="courseBenefits"
          placeholder="Enter the Benefits of the Course"
          {...register("courseBenefits", {
            required: "Course benefits are required",
          })}
          className="min-h-[130px] w-full"
        />

        {errors.courseBenefits && (
          <span className="text-pink-200">
            {errors.courseBenefits.message}
          </span>
        )}
      </div>

      {/* Course Requirements */}
      <RequirementField
        name="courseRequirements"
        label="Requirement / Instruction"
        register={register}
        errors={errors}
        setValue={setValue}
        getValues={getValues}
        control={control}
      />

      {/* Course Thumbnail */}
      <div>
        <label htmlFor="thumbnailImage" className="text-richblack-5">
          Course Thumbnail
          {!editCourse && (
            <sup className="text-pink-200">*</sup>
          )}
        </label>

        <input
          id="thumbnailImage"
          type="file"
          accept="image/*"
          {...register("thumbnailImage", {
            required: !editCourse
              ? "Course thumbnail is required"
              : false,
          })}
          className="w-full"
        />

        {editCourse && course?.thumbnail && (
          <p className="mt-2 text-sm text-richblack-300">
            A thumbnail already exists. Upload another image to replace it.
          </p>
        )}

        {errors.thumbnailImage && (
          <span className="text-pink-200">
            {errors.thumbnailImage.message}
          </span>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-4">

        {editCourse && (
          <button
            type="button"
            onClick={() => dispatch(setStep(2))}
            className="rounded-md bg-richblack-300 px-4 py-2"
          >
            Continue Without Saving
          </button>
        )}

        <IconBtn
          type="submit"
          text={
            loading
              ? "Processing..."
              : editCourse
                ? "Save Changes"
                : "Next"
          }
          disabled={loading || categoriesLoading}
        />

      </div>
    </form>
  );
};

export default CourseInformationForm;
