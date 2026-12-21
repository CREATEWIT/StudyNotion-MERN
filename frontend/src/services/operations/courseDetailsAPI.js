
import { toast } from "react-hot-toast";
import { apiConnector } from "../apiConnector";
import { courseEndpoints } from "../apis";

const {
    COURSE_DETAILS_API,
    COURSE_CATEGORIES_API,
    GET_ALL_COURSE_API,
    CREATE_COURSE_API,
    EDIT_COURSE_API,
    CREATE_SECTION_API,
    CREATE_SUBSECTION_API,
    UPDATE_SECTION_API,
    UPDATE_SUBSECTION_API,
    DELETE_SECTION_API,
    DELETE_SUBSECTION_API,
    GET_ALL_INSTRUCTOR_COURSES_API,
    DELETE_COURSE_API,
    GET_INSTRUCTOR_COURSE_DETAILS_API,
    GET_FULL_COURSE_DETAILS_AUTHENTICATED,
    CREATE_RATING_API,
    LECTURE_COMPLETION_API,
} = courseEndpoints;


// Fetch all courses
export const getAllCourses = async () => {
    const toastId = toast.loading("Loading...");
    let result = [];

    try {
        const response = await apiConnector(
            "GET",
            GET_ALL_COURSE_API
        );

        if (!response?.data?.success) {
            throw new Error("Could Not Fetch Courses");
        }

        result = response?.data?.data || [];

    } catch (error) {
        console.error("GET_ALL_COURSE_API ERROR:", error);
        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Fetch public course details

export const fetchCourseDetails = async (courseId) => {
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "POST",
            COURSE_DETAILS_API,
            { courseId }
        );

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message || "Could not fetch course details"
            );
        }

        return response.data;

    } catch (error) {
        console.error("COURSE_DETAILS_API ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );

        throw error;

    } finally {
        toast.dismiss(toastId);
    }
};


// Fetch course categories
export const fetchCourseCategories = async () => {
    let result = [];

    try {
        const response = await apiConnector(
            "GET",
            COURSE_CATEGORIES_API
        );

        console.log("COURSE CATEGORIES API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Fetch Course Categories");
        }

        result = response?.data?.allCategory || [];

    } catch (error) {
        console.error("COURSE_CATEGORY_API ERROR:", error);
        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    return result;
};


// Create course
export const addCourseDetails = async (data, token) => {
    let result = null;
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "POST",
            CREATE_COURSE_API,
            data,
            {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("CREATE COURSE API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Add Course Details");
        }

        toast.success("Course Details Added Successfully");
        result = response?.data?.data;

    } catch (error) {
        console.error("CREATE COURSE API ERROR:", error);
        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Edit course details
export const editCourseDetails = async (data, token) => {
    let result = null;
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "POST",
            EDIT_COURSE_API,
            data,
            {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("EDIT COURSE API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Update Course Details");
        }

        toast.success("Course Details Updated Successfully");
        result = response?.data?.data;

    } catch (error) {
        console.error("EDIT COURSE API ERROR:", error);
        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Create a section
export const createSection = async (data, token) => {
    let result = null;
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "POST",
            CREATE_SECTION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("CREATE SECTION RESPONSE:", response.data);

        if (!response?.data?.success) {
            throw new Error("Could Not Create Section");
        }

        toast.success("Course Section Created");
        result = response?.data?.updatedCourseDetails;

    } catch (error) {
        console.error("CREATE SECTION API ERROR:", error);
        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Create a subsection
export const createSubSection = async (data, token) => {
    let result = null;
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "POST",
            CREATE_SUBSECTION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("CREATE SUBSECTION API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Add Lecture");
        }

        toast.success("Lecture Added");
        result = response?.data?.updatedSectionDetails;

    } catch (error) {
        console.error("CREATE SUBSECTION API ERROR:", error);
        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Update a section
export const updateSection = async (data, token) => {
    const toastId = toast.loading("Updating section...");

    try {
        const response = await apiConnector(
            "PUT",
            UPDATE_SECTION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("UPDATE SECTION API RESPONSE:", response.data);

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message || "Update failed"
            );
        }

        return response.data.section;

    } catch (error) {
        console.error("UPDATE SECTION ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );

        return null;

    } finally {
        toast.dismiss(toastId);
    }
};


// Update a subsection
export const updateSubSection = async (data, token) => {
    const toastId = toast.loading("Updating subsection...");

    try {
        const response = await apiConnector(
            "PUT",
            UPDATE_SUBSECTION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("UPDATE SUBSECTION RESPONSE:", response.data);

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message || "Could not update subsection"
            );
        }

        toast.success("Lecture Updated");

        return (
            response.data.updatedSubSection ||
            response.data.section ||
            response.data.data?.section ||
            response.data
        );

    } catch (error) {
        console.error("UPDATE SUBSECTION ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );

        return null;

    } finally {
        toast.dismiss(toastId);
    }
};


// Delete a section
export const deleteSection = async (data, token) => {
    let result = null;
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "DELETE",
            DELETE_SECTION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("DELETE SECTION API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Delete Section");
        }

        toast.success("Course Section Deleted");
        result = response.data;

    } catch (error) {
        console.error("DELETE SECTION API ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Delete a subsection
export const deleteSubSection = async (data, token) => {
    const toastId = toast.loading("Deleting subsection...");

    try {
        const response = await apiConnector(
            "DELETE",
            DELETE_SUBSECTION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("DELETE SUBSECTION RESPONSE:", response.data);

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message || "Could not delete subsection"
            );
        }

        toast.success("Lecture Deleted");
        return response.data;

    } catch (error) {
        console.error("DELETE SUBSECTION ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );

        return null;

    } finally {
        toast.dismiss(toastId);
    }
};


// Fetch instructor courses
export const fetchInstructorCourses = async (token) => {
    let result = [];
    const toastId = toast.loading("Loading...");

    try {
        const response = await apiConnector(
            "GET",
            GET_ALL_INSTRUCTOR_COURSES_API,
            null,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("INSTRUCTOR COURSES API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Fetch Instructor Courses");
        }

        result = response?.data?.data || [];

    } catch (error) {
        console.error("INSTRUCTOR COURSES API ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );
    }

    toast.dismiss(toastId);
    return result;
};


// Delete a course
export const deleteCourse = async (data, token) => {
    const toastId = toast.loading("Deleting course...");

    try {
        const response = await apiConnector(
            "DELETE",
            DELETE_COURSE_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message || "Could not delete course"
            );
        }

        toast.success("Course deleted successfully");
        return true;

    } catch (error) {
        console.error("DELETE COURSE ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );

        return false;

    } finally {
        toast.dismiss(toastId);
    }
};


// Get instructor course details for Edit Course page
export const getFullInstructorDetailsOfCourse = async (courseId, token) => {
    const toastId = toast.loading("Loading course details...");

    let result = null;

    try {
        const response = await apiConnector(
            "POST",
            GET_INSTRUCTOR_COURSE_DETAILS_API,
            {
                courseId,
            },
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log(
            "INSTRUCTOR COURSE DETAILS API RESPONSE:",
            response
        );

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message ||
                "Could not fetch instructor course details"
            );
        }

        result = response?.data?.data;

    } catch (error) {
        console.error(
            "INSTRUCTOR COURSE DETAILS API ERROR:",
            error
        );

        toast.error(
            error?.response?.data?.message || error.message
        );

        result = null;

    } finally {
        toast.dismiss(toastId);
    }

    return result;
};

// get full details of a course
export const getFullDetailsOfCourse = async (courseId, token) => {
  const toastId = toast.loading("Loading...")
  //   dispatch(setLoading(true));
  let result = null
  try {
    const response = await apiConnector(
      "POST",
      GET_FULL_COURSE_DETAILS_AUTHENTICATED,
      {
        courseId,
      },
      {
        Authorization: `Bearer ${token}`,
      }
    )
    console.log("COURSE_FULL_DETAILS_API API RESPONSE............", response)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    result = response?.data?.data
  } catch (error) {
    console.log("COURSE_FULL_DETAILS_API API ERROR............", error)
    result = error.response.data
    // toast.error(error.response.data.message);
  }
  toast.dismiss(toastId)
  //   dispatch(setLoading(false));
  return result
}


export const markLectureAsComplete = async (data, token) => {
    const toastId = toast.loading("Marking lecture as completed...");

    try {
        const response = await apiConnector(
            "POST",
            LECTURE_COMPLETION_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log(
            "MARK LECTURE AS COMPLETE API RESPONSE:",
            response.data
        );

        if (!response?.data?.success) {
            throw new Error(
                response?.data?.message || "Could not complete lecture"
            );
        }

        toast.success("Lecture completed successfully");

        return true;

    } catch (error) {
        console.error("MARK LECTURE AS COMPLETE ERROR:", error);

        toast.error(
            error?.response?.data?.message ||
            error.message ||
            "Failed to complete lecture"
        );

        return false;

    } finally {
        toast.dismiss(toastId);
    }
};



// Create a course rating
export const createRating = async (data, token) => {
    const toastId = toast.loading("Loading...");
    let success = false;

    try {
        const response = await apiConnector(
            "POST",
            CREATE_RATING_API,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );

        console.log("CREATE RATING API RESPONSE:", response);

        if (!response?.data?.success) {
            throw new Error("Could Not Create Rating");
        }

        toast.success("Rating Created");
        success = true;

    } catch (error) {
        console.error("CREATE RATING API ERROR:", error);

        toast.error(
            error?.response?.data?.message || error.message
        );

        success = false;

    } finally {
        toast.dismiss(toastId);
    }

    return success;
};
