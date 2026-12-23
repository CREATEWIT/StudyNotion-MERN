
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import RenderSteps from "../AddCourse/RenderSteps.jsx";

import {
    getFullInstructorDetailsOfCourse
} from "../../../../services/operations/courseDetailsAPI.js";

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
        let isMounted = true;

        const populateCourseDetails = async () => {
            try {
                setLoading(true);

                const result = await getFullInstructorDetailsOfCourse(
                    courseId,
                    token
                );

                console.log("EDIT COURSE DETAILS:", result);

                if (!isMounted) return;

                if (result && result._id) {
                    dispatch(setEditCourse(true));
                    dispatch(setCourse(result));
                } else {
                    dispatch(setCourse(null));
                }

            } catch (error) {
                console.error("POPULATE COURSE ERROR:", error);

                if (isMounted) {
                    dispatch(setCourse(null));
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        if (courseId && token) {
            populateCourseDetails();
        } else {
            setLoading(false);
            dispatch(setCourse(null));
        }

        return () => {
            isMounted = false;
        };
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
