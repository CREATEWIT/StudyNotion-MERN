
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import RenderSteps from "../AddCourse/RenderSteps.jsx";

import { getFullDetailsOfCourse } from "../../../../services/operations/courseDetailsAPI";

import {
    setCourse,
    setEditCourse
} from "../../../../slices/courseSlice.js";

const EditCourse = () => {
    const dispatch = useDispatch();

    const { courseId } = useParams();

    const { course } = useSelector((state) => state.course);
    const { token } = useSelector((state) => state.auth);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const populateCourseDetails = async () => {
            try {
                setLoading(true);

                const result = await getFullDetailsOfCourse(
                    courseId,
                    token
                );

                console.log("EDIT COURSE DETAILS:", result);

                if (result && result._id) {
                    dispatch(setEditCourse(true));
                    dispatch(setCourse(result));
                } else {
                    dispatch(setCourse(null));
                }

            } catch (error) {
                console.error("POPULATE COURSE ERROR:", error);
                dispatch(setCourse(null));
            } finally {
                setLoading(false);
            }
        };

        if (courseId && token) {
            populateCourseDetails();
        }
    }, [courseId, token, dispatch]);

    if (loading) {
        return <div>Loading course details...</div>;
    }

    return (
        <div>
            <h1>Edit Course</h1>

            <div>
                {course ? (
                    <RenderSteps />
                ) : (
                    <p>Course Not Found</p>
                )}
            </div>
        </div>
    );
};

export default EditCourse;
